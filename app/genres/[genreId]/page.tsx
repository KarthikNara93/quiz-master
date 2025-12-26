"use client"

import { use, useEffect } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { useQuiz } from "@/lib/quiz-context"
import { useAuth } from "@/lib/auth-context"
import { Icon } from "@/components/ui/icon"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function GenreDetailPage({ params }: { params: Promise<{ genreId: string }> }) {
  const { genreId } = use(params)
  const { genres, getQuizzesByGenre, getUserAttempts } = useQuiz()
  const { user, isLoading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/auth/signin")
    }
  }, [user, isLoading, router])

  if (isLoading || !user) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
          <p className="mt-4 text-muted-foreground">Loading...</p>
        </div>
      </main>
    )
  }

  const genre = genres.find((g) => g.id === genreId)
  const quizzes = getQuizzesByGenre(genreId)
  const userAttempts = user ? getUserAttempts(user.id) : []

  if (!genre) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground mb-4">Genre not found</h1>
          <Link href="/genres">
            <Button>Back to Genres</Button>
          </Link>
        </div>
      </main>
    )
  }

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "easy":
        return "bg-green-500/20 text-green-400 border-green-500/30"
      case "medium":
        return "bg-yellow-500/20 text-yellow-400 border-yellow-500/30"
      case "hard":
        return "bg-red-500/20 text-red-400 border-red-500/30"
      default:
        return ""
    }
  }

  return (
    <main className="min-h-screen">
      <Navbar />

      <div className="pt-24 pb-12">
        {/* Background effects */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div
            className="absolute top-32 -left-32 w-96 h-96 rounded-full blur-[120px]"
            style={{ backgroundColor: `${genre.color}30` }}
          />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
            <Link href="/genres" className="hover:text-foreground transition-colors">
              Genres
            </Link>
            <Icon name="chevron-right" size={14} />
            <span className="text-foreground">{genre.name}</span>
          </div>

          {/* Header */}
          <div className="flex items-center gap-6 mb-12">
            <div
              className="flex items-center justify-center w-20 h-20 rounded-2xl"
              style={{ backgroundColor: `${genre.color}20` }}
            >
              <Icon name={genre.icon} color={genre.color} size={40} />
            </div>
            <div>
              <h1 className="text-4xl font-bold text-foreground mb-2">{genre.name}</h1>
              <p className="text-lg text-muted-foreground">{genre.description}</p>
            </div>
          </div>

          {/* Level Selection for all genres */}
          <div className="grid sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {["easy", "medium", "hard"].map((difficulty) => {
              const quiz = quizzes.find((q) => q.difficulty === difficulty)
              const attempt = quiz ? userAttempts.find((a) => a.quizId === quiz.id) : null
              const hasCompleted = !!attempt

              return (
                <Card
                  key={difficulty}
                  className="glass border-border overflow-hidden group hover:border-primary/50 transition-all duration-300"
                >
                  <CardHeader className="pb-4">
                    <div className="flex items-center justify-between mb-2">
                      <Badge className={getDifficultyColor(difficulty)}>{difficulty}</Badge>
                      {quiz?.isHot && (
                        <Badge className="bg-orange-500/20 text-orange-400 border-orange-500/30">
                          <Icon name="flame" className="mr-1" size={12} />
                          Hot
                        </Badge>
                      )}
                    </div>
                    <CardTitle className="text-xl text-foreground group-hover:text-primary transition-colors capitalize">
                      {difficulty} Level
                    </CardTitle>
                    <CardDescription>
                      {difficulty === "easy" && "Perfect for beginners"}
                      {difficulty === "medium" && "Challenge yourself"}
                      {difficulty === "hard" && "For the experts"}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Icon name="book-open" size={14} />
                          <span>Questions available</span>
                        </div>
                      </div>

                      {hasCompleted && (
                        <div className="flex items-center gap-2 text-sm">
                          <Icon name="check" className="text-accent" size={16} />
                          <span className="text-accent">Completed - {attempt.score} points</span>
                        </div>
                      )}

                      <Link href={`/quiz/browse/${genreId}/${difficulty}`}>
                        <Button className="w-full bg-primary hover:bg-primary/90 group-hover:glow-primary">
                          {hasCompleted ? "Play Again" : "Start Quiz"}
                          <Icon name="arrow-right" className="ml-2" size={16} />
                        </Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>

          {quizzes.length === 0 && (
            <div className="text-center py-16">
              <Icon name="book-open" className="mx-auto text-muted-foreground mb-4" size={48} />
              <h3 className="text-xl font-semibold text-foreground mb-2">No quizzes yet</h3>
              <p className="text-muted-foreground">Check back later for new quizzes in this genre.</p>
            </div>
          )}
        </div>
      </div>

      <Footer />
    </main>
  )
}
