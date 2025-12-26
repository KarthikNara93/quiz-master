"use client"

import { use, useEffect } from "react"
import { useSearchParams, useRouter } from "next/navigation"
import Link from "next/link"
import { Navbar } from "@/components/navbar"
import { useQuiz } from "@/lib/quiz-context"
import { useAuth } from "@/lib/auth-context"
import { QuizPlayer } from "@/components/quiz/quiz-player"
import { Button } from "@/components/ui/button"
import { Icon } from "@/components/ui/icon"
import { Card, CardContent } from "@/components/ui/card"

export default function QuizPage({ params }: { params: Promise<{ quizId: string }> }) {
  const { quizId } = use(params)
  const searchParams = useSearchParams()
  const hotType = searchParams.get("hot") as "daily" | "weekly" | "monthly" | null
  const router = useRouter()

  const { getQuizById, hasAttemptedHotQuiz } = useQuiz()
  const { user, isLoading } = useAuth()

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/auth/signin")
    }
  }, [user, isLoading, router])

  if (isLoading) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
          <p className="mt-4 text-muted-foreground">Loading...</p>
        </div>
      </main>
    )
  }

  const quiz = getQuizById(quizId)

  if (!quiz) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground mb-4">Quiz not found</h1>
          <Link href="/genres">
            <Button>Browse Quizzes</Button>
          </Link>
        </div>
      </main>
    )
  }

  const isHotAttempt = !!hotType
  const alreadyAttempted = hotType && user && hasAttemptedHotQuiz(quiz.id, hotType)

  if (alreadyAttempted) {
    return (
      <main className="min-h-screen">
        <Navbar />
        <div className="pt-24 pb-12 flex items-center justify-center min-h-[80vh]">
          <Card className="glass-strong border-border max-w-md">
            <CardContent className="p-8 text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-orange-500/20 mb-6">
                <Icon name="flame" className="text-orange-400" size={32} />
              </div>
              <h2 className="text-2xl font-bold text-foreground mb-2">Already Attempted</h2>
              <p className="text-muted-foreground mb-6">
                {"You've already completed this"} {hotType} hot quiz. Come back{" "}
                {hotType === "daily" ? "tomorrow" : hotType === "weekly" ? "next week" : "next month"} for a new
                challenge!
              </p>
              <Link href="/dashboard">
                <Button className="bg-primary hover:bg-primary/90">
                  <Icon name="dashboard" className="mr-2" size={18} />
                  Go to Dashboard
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </main>
    )
  }

  if (!user) {
    return (
      <main className="min-h-screen">
        <Navbar />
        <div className="pt-24 pb-12 flex items-center justify-center min-h-[80vh]">
          <Card className="glass-strong border-border max-w-md">
            <CardContent className="p-8 text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/20 mb-6">
                <Icon name="user" className="text-primary" size={32} />
              </div>
              <h2 className="text-2xl font-bold text-foreground mb-2">Sign In Required</h2>
              <p className="text-muted-foreground mb-6">Please sign in to take quizzes and track your progress.</p>
              <Link href="/auth/signin">
                <Button className="bg-primary hover:bg-primary/90">
                  <Icon name="user" className="mr-2" size={18} />
                  Sign In
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen">
      <Navbar />

      <div className="pt-24 pb-12">
        {/* Background effects */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 -left-32 w-96 h-96 rounded-full bg-primary/20 blur-[120px]" />
          <div className="absolute bottom-1/4 -right-32 w-96 h-96 rounded-full bg-secondary/20 blur-[120px]" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <QuizPlayer quiz={quiz} isHotAttempt={isHotAttempt} hotType={hotType || undefined} />
        </div>
      </div>
    </main>
  )
}
