"use client"

import { useState, useEffect, useCallback } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/auth-context"
import type { Question } from "@/lib/types"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Icon } from "@/components/ui/icon"
import { cn } from "@/lib/utils"
import { getAuth } from "firebase/auth"

interface QuizPlayerApiProps {
  category: string
  difficulty: string
}

type QuizState = "ready" | "playing" | "finished"

// Helper function to get auth headers
const getAuthHeaders = async (): Promise<Record<string, string>> => {
  const auth = getAuth()
  const user = auth.currentUser
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  }
  if (user) {
    const token = await user.getIdToken()
    headers['Authorization'] = `Bearer ${token}`
  }
  return headers
}

export function QuizPlayerApi({ category, difficulty }: QuizPlayerApiProps) {
  const { user } = useAuth()
  const router = useRouter()

  const [quizState, setQuizState] = useState<QuizState>("ready")
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [currentQuestion, setCurrentQuestion] = useState<Question | null>(null)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [answers, setAnswers] = useState<number[]>([])
  const [showFeedback, setShowFeedback] = useState(false)
  const [timeLeft, setTimeLeft] = useState(30)
  const [totalTimeSpent, setTotalTimeSpent] = useState(0)
  const [score, setScore] = useState(0)
  const [correctCount, setCorrectCount] = useState(0)
  const [wrongCount, setWrongCount] = useState(0)
  const [totalQuestions, setTotalQuestions] = useState(0)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [loadingCount, setLoadingCount] = useState(true)

  const progress = totalQuestions > 0 ? ((currentQuestionIndex + 1) / totalQuestions) * 100 : 0

  // Fetch question count on mount
  useEffect(() => {
    const fetchQuestionCount = async () => {
      setLoadingCount(true)
      setError(null)
      try {
        const headers = await getAuthHeaders()
        const response = await fetch(`/api/quiz/questions?category=${encodeURIComponent(category)}&difficulty=${encodeURIComponent(difficulty)}`, {
          headers
        })
        if (response.ok) {
          const data = await response.json()
          setTotalQuestions(data.totalCount)
        } else {
          console.error('Failed to fetch question count:', response.status, response.statusText)
          setTotalQuestions(0)
          setError(`Failed to load questions: ${response.statusText}`)
        }
      } catch (error) {
        console.error('Error fetching question count:', error)
        setTotalQuestions(0)
        setError('Failed to load questions. Please check your connection.')
      } finally {
        setLoadingCount(false)
      }
    }
    if (user) {
      fetchQuestionCount()
    }
  }, [category, difficulty, user])

  // Fetch current question
  const fetchQuestion = useCallback(async (index: number) => {
    setLoading(true)
    try {
      const headers = await getAuthHeaders()
      const response = await fetch(`/api/quiz/single-question?category=${encodeURIComponent(category)}&difficulty=${encodeURIComponent(difficulty)}&index=${index}`, {
        headers
      })
      if (response.ok) {
        const question = await response.json()
        setCurrentQuestion(question)
      } else {
        console.error('Failed to fetch question:', response.status, response.statusText)
        setCurrentQuestion(null)
      }
    } catch (error) {
      console.error('Error fetching question:', error)
      setCurrentQuestion(null)
    } finally {
      setLoading(false)
    }
  }, [category, difficulty])

  // Load first question when starting
  useEffect(() => {
    if (quizState === "playing" && currentQuestionIndex === 0 && !currentQuestion) {
      fetchQuestion(0)
    }
  }, [quizState, currentQuestionIndex, currentQuestion, fetchQuestion])

  const handleNextQuestion = useCallback(() => {
    // Record the answer
    const newAnswers = [...answers, selectedAnswer ?? -1]
    setAnswers(newAnswers)

    // Track correct/wrong counts
    if (selectedAnswer === currentQuestion?.correctAnswer) {
      setCorrectCount((prev) => prev + 1)
      const timeBonus = Math.round((timeLeft / 30) * 50)
      const questionPoints = currentQuestion.points + timeBonus
      setScore((prev) => prev + questionPoints)
    } else {
      setWrongCount((prev) => prev + 1)
    }

    // Move to next question or finish
    if (currentQuestionIndex < totalQuestions - 1) {
      setCurrentQuestionIndex((prev) => prev + 1)
      setSelectedAnswer(null)
      setShowFeedback(false)
      setTimeLeft(30)
      fetchQuestion(currentQuestionIndex + 1)
    } else {
      setQuizState("finished")
    }
  }, [answers, selectedAnswer, currentQuestion, currentQuestionIndex, totalQuestions, timeLeft, fetchQuestion])

  // Timer effect
  useEffect(() => {
    if (quizState !== "playing" || showFeedback || !currentQuestion) return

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
  }, [quizState, showFeedback, currentQuestion])

  const handleAnswerSelect = (answerIndex: number) => {
    if (showFeedback) return
    setSelectedAnswer(answerIndex)
  }

  const handleSubmitAnswer = () => {
    setShowFeedback(true)
  }

  const handleStartQuiz = () => {
    setQuizState("playing")
    setTimeLeft(30)
  }

  const handleFinishQuiz = () => {
    // TODO: Submit attempt to backend
    router.push("/dashboard")
  }

  if (quizState === "ready") {
    if (loadingCount) {
      return (
        <Card className="glass-strong border-border max-w-2xl mx-auto">
          <CardContent className="p-8 text-center">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary mb-4"></div>
            <p className="text-muted-foreground">Loading quiz...</p>
          </CardContent>
        </Card>
      )
    }

    if (error) {
      return (
        <Card className="glass-strong border-border max-w-2xl mx-auto">
          <CardContent className="p-8 text-center">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-destructive/20 mb-6">
              <Icon name="alert-triangle" className="text-destructive" size={40} />
            </div>
            <h2 className="text-2xl font-bold text-foreground mb-2">Quiz Unavailable</h2>
            <p className="text-muted-foreground mb-6">{error}</p>
            <Button size="lg" onClick={() => window.location.reload()} className="bg-primary hover:bg-primary/90">
              <Icon name="refresh" className="mr-2" size={20} />
              Retry
            </Button>
          </CardContent>
        </Card>
      )
    }

    if (totalQuestions === 0) {
      return (
        <Card className="glass-strong border-border max-w-2xl mx-auto">
          <CardContent className="p-8 text-center">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-muted/20 mb-6">
              <Icon name="book-x" className="text-muted-foreground" size={40} />
            </div>
            <h2 className="text-2xl font-bold text-foreground mb-2">No Questions Available</h2>
            <p className="text-muted-foreground mb-6">
              There are currently no {difficulty} questions available for {category}.
            </p>
            <Button size="lg" onClick={() => router.push('/quiz/browse')} className="bg-primary hover:bg-primary/90">
              <Icon name="arrow-left" className="mr-2" size={20} />
              Browse Other Quizzes
            </Button>
          </CardContent>
        </Card>
      )
    }

    return (
      <Card className="glass-strong border-border max-w-2xl mx-auto">
        <CardContent className="p-8 text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-primary/20 mb-6">
            <Icon name="brain" className="text-primary" size={40} />
          </div>
          <h2 className="text-2xl font-bold text-foreground mb-2">{category} - {difficulty}</h2>
          <p className="text-muted-foreground mb-6">Test your knowledge with {totalQuestions} questions</p>

          <div className="flex items-center justify-center gap-6 mb-8 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Icon name="book-open" size={16} />
              <span>{totalQuestions} Questions</span>
            </div>
            <div className="flex items-center gap-2">
              <Icon name="clock" size={16} />
              <span>30s per question</span>
            </div>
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
    const accuracy = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0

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
              <div className="text-3xl font-bold text-primary mb-1">{score}</div>
              <div className="text-sm text-muted-foreground">Points Earned</div>
            </div>
            <div className="glass rounded-xl p-4">
              <div className="text-3xl font-bold text-accent mb-1">{accuracy}%</div>
              <div className="text-sm text-muted-foreground">Accuracy</div>
            </div>
            <div className="glass rounded-xl p-4">
              <div className="text-3xl font-bold text-secondary mb-1">
                {correctCount}/{totalQuestions}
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

  if (loading || !currentQuestion) {
    return (
      <Card className="glass-strong border-border max-w-2xl mx-auto">
        <CardContent className="p-8 text-center">
          <p className="text-muted-foreground">Loading question...</p>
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
            Question {currentQuestionIndex + 1} of {totalQuestions}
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