"use client"

import { useState, useEffect, useCallback } from "react"
import { useRouter } from "next/navigation"
import { useQuiz } from "@/lib/quiz-context"
import { useAuth } from "@/lib/auth-context"
import type { Quiz } from "@/lib/types"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Icon } from "@/components/ui/icon"
import { cn } from "@/lib/utils"

interface QuizPlayerProps {
  quiz: Quiz
  isHotAttempt?: boolean
  hotType?: "daily" | "weekly" | "monthly"
}

type QuizState = "ready" | "playing" | "finished"

export function QuizPlayer({ quiz, isHotAttempt = false, hotType }: QuizPlayerProps) {
  const { submitAttempt } = useQuiz()
  const { user } = useAuth()
  const router = useRouter()

  const [quizState, setQuizState] = useState<QuizState>("ready")
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [answers, setAnswers] = useState<number[]>([])
  const [showFeedback, setShowFeedback] = useState(false)
  const [timeLeft, setTimeLeft] = useState(quiz.timeLimit || 30)
  const [totalTimeSpent, setTotalTimeSpent] = useState(0)
  const [score, setScore] = useState(0)
  const [correctCount, setCorrectCount] = useState(0)
  const [wrongCount, setWrongCount] = useState(0)

  const currentQuestion = quiz.questions[currentQuestionIndex]
  const progress = ((currentQuestionIndex + 1) / quiz.questions.length) * 100

  const handleNextQuestion = useCallback(() => {
    // Record the answer
    const newAnswers = [...answers, selectedAnswer ?? -1]
    setAnswers(newAnswers)

    // Track correct/wrong counts
    if (selectedAnswer === currentQuestion.correctAnswer) {
      setCorrectCount((prev) => prev + 1)
      const timeBonus = Math.round((timeLeft / (quiz.timeLimit || 30)) * 50)
      const questionPoints = currentQuestion.points + timeBonus
      setScore((prev) => prev + questionPoints)
    } else {
      setWrongCount((prev) => prev + 1)
    }

    // Move to next question or finish
    if (currentQuestionIndex < quiz.questions.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1)
      setSelectedAnswer(null)
      setShowFeedback(false)
      setTimeLeft(quiz.timeLimit || 30)
    } else {
      setQuizState("finished")
    }
  }, [answers, selectedAnswer, currentQuestion, currentQuestionIndex, quiz, timeLeft])

  // Timer effect
  useEffect(() => {
    if (quizState !== "playing" || showFeedback) return

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setShowFeedback(true)
          return 0
        }
        return prev - 1
      })
      setTotalTimeSpent((prev) => prev + 1)
    }, 1000)

    return () => clearInterval(timer)
  }, [quizState, showFeedback])

  // No auto-advance for Art quiz - user clicks Next

  const handleAnswerSelect = (answerIndex: number) => {
    if (showFeedback) return
    setSelectedAnswer(answerIndex)
  }

  const handleSubmitAnswer = () => {
    setShowFeedback(true)
  }

  const handleStartQuiz = () => {
    setQuizState("playing")
    setTimeLeft(quiz.timeLimit || 30)
  }

  const handleFinishQuiz = () => {
    if (user) {
      submitAttempt({
        quizId: quiz.id,
        userId: user.id,
        answers,
        score: Math.round(score * quiz.pointsMultiplier),
        timeSpent: totalTimeSpent,
        completedAt: new Date(),
        isHotAttempt,
      })
    }
    router.push("/dashboard")
  }

  if (quizState === "ready") {
    return (
      <Card className="glass-strong border-border max-w-2xl mx-auto">
        <CardContent className="p-8 text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-primary/20 mb-6">
            <Icon name="brain" className="text-primary" size={40} />
          </div>
          <h2 className="text-2xl font-bold text-foreground mb-2">{quiz.title}</h2>
          <p className="text-muted-foreground mb-6">{quiz.description}</p>

          <div className="flex items-center justify-center gap-6 mb-8 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Icon name="book-open" size={16} />
              <span>{quiz.questions.length} Questions</span>
            </div>
            {quiz.timeLimit && (
              <div className="flex items-center gap-2">
                <Icon name="clock" size={16} />
                <span>{quiz.timeLimit}s per question</span>
              </div>
            )}
            {isHotAttempt && (
              <div className="flex items-center gap-2 text-orange-400">
                <Icon name="flame" size={16} />
                <span>{quiz.pointsMultiplier}x Points</span>
              </div>
            )}
          </div>

          <Button size="lg" onClick={handleStartQuiz} className="bg-primary hover:bg-primary/90 glow-primary">
            <Icon name="play" className="mr-2" size={20} />
            Start Quiz
          </Button>
        </CardContent>
      </Card>
    )
  }

  if (quizState === "finished") {
    const finalScore = Math.round(score * quiz.pointsMultiplier)
    const correctAnswers = answers.filter((a, i) => a === quiz.questions[i].correctAnswer).length
    const accuracy = Math.round((correctAnswers / quiz.questions.length) * 100)

    return (
      <Card className="glass-strong border-border max-w-2xl mx-auto">
        <CardContent className="p-8 text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-accent/20 mb-6">
            <Icon name="trophy" className="text-accent" size={40} />
          </div>
          <h2 className="text-2xl font-bold text-foreground mb-2">Quiz Complete!</h2>
          <p className="text-muted-foreground mb-8">Here's how you did:</p>

          <div className="grid grid-cols-3 gap-4 mb-8">
            <div className="glass rounded-xl p-4">
              <div className="text-3xl font-bold text-primary mb-1">{finalScore}</div>
              <div className="text-sm text-muted-foreground">Points Earned</div>
            </div>
            <div className="glass rounded-xl p-4">
              <div className="text-3xl font-bold text-accent mb-1">{accuracy}%</div>
              <div className="text-sm text-muted-foreground">Accuracy</div>
            </div>
            <div className="glass rounded-xl p-4">
              <div className="text-3xl font-bold text-secondary mb-1">
                {correctAnswers}/{quiz.questions.length}
              </div>
              <div className="text-sm text-muted-foreground">Correct</div>
            </div>
          </div>

          <div className="flex items-center justify-center gap-4">
            <Button size="lg" onClick={handleFinishQuiz} className="bg-primary hover:bg-primary/90">
              <Icon name="dashboard" className="mr-2" size={18} />
              Go to Dashboard
            </Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Progress Bar */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">
            Question {currentQuestionIndex + 1} of {quiz.questions.length}
          </span>
          <span className="text-muted-foreground">Score: {score}</span>
        </div>
        <Progress value={progress} className="h-2" />
      </div>

      {/* Timer */}
      <div className="flex items-center justify-center">
        <div
          className={cn(
            "inline-flex items-center gap-2 rounded-full px-4 py-2 text-lg font-semibold",
            timeLeft <= 10 ? "bg-destructive/20 text-destructive animate-pulse" : "glass text-foreground",
          )}
        >
          <Icon name="clock" size={20} />
          <span>{timeLeft}s</span>
        </div>
      </div>

      {/* Question Card */}
      <Card className="glass-strong border-border">
        <CardContent className="p-8">
          <h2 className="text-xl font-semibold text-foreground mb-8 text-center">{currentQuestion.text}</h2>

          <div className="grid gap-3">
            {currentQuestion.options.map((option, index) => {
              const isSelected = selectedAnswer === index
              const isCorrect = index === currentQuestion.correctAnswer
              const showCorrect = showFeedback && isCorrect
              const showWrong = showFeedback && isSelected && !isCorrect

              return (
                <button
                  key={index}
                  onClick={() => handleAnswerSelect(index)}
                  disabled={showFeedback}
                  className={cn(
                    "w-full p-4 rounded-xl text-left transition-all duration-200 border",
                    "hover:border-primary/50 hover:bg-primary/5",
                    isSelected && !showFeedback && "border-primary bg-primary/10",
                    showCorrect && "border-accent bg-accent/20 text-foreground",
                    showWrong && "border-destructive bg-destructive/20 text-foreground",
                    !isSelected && !showCorrect && !showWrong && "glass border-border",
                  )}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={cn(
                        "flex items-center justify-center w-8 h-8 rounded-full text-sm font-semibold",
                        isSelected && !showFeedback && "bg-primary text-primary-foreground",
                        showCorrect && "bg-accent text-accent-foreground",
                        showWrong && "bg-destructive text-destructive-foreground",
                        !isSelected && !showCorrect && !showWrong && "bg-muted text-muted-foreground",
                      )}
                    >
                      {showCorrect ? (
                        <Icon name="check" size={16} />
                      ) : showWrong ? (
                        <Icon name="x" size={16} />
                      ) : (
                        String.fromCharCode(65 + index)
                      )}
                    </div>
                    <span className="text-foreground">{option}</span>
                  </div>
                </button>
              )
            })}
          </div>

          {showFeedback && (
            <div className="mt-8 space-y-4">
              <div className="text-center">
                {selectedAnswer === currentQuestion.correctAnswer ? (
                  <div className="text-2xl font-bold text-green-500">Correct</div>
                ) : (
                  <div className="text-2xl font-bold text-red-500">Wrong</div>
                )}
              </div>
              {currentQuestion.explanation && (
                <div className="bg-muted/50 rounded-lg p-4">
                  <p className="text-sm text-muted-foreground">{currentQuestion.explanation}</p>
                </div>
              )}
              <div className="flex justify-center">
                <Button
                  size="lg"
                  onClick={handleNextQuestion}
                  className="bg-primary hover:bg-primary/90"
                >
                  Next
                  <Icon name="arrow-right" className="ml-2" size={18} />
                </Button>
              </div>
            </div>
          )}

          {!showFeedback && (
            <div className="mt-8 flex justify-center">
              <Button
                size="lg"
                onClick={handleSubmitAnswer}
                disabled={selectedAnswer === null}
                className="bg-primary hover:bg-primary/90"
              >
                Submit Answer
                <Icon name="arrow-right" className="ml-2" size={18} />
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
