"use client"

import { useEffect } from "react"
import { useParams, useRouter } from "next/navigation"
import { Navbar } from "@/components/navbar"
import { QuizPlayerApi } from "@/components/quiz/quiz-player-api"
import { useAuth } from "@/lib/auth-context"
import { ALL_GENRES, DIFFICULTY_LEVELS } from "@/lib/genre-data"

export default function QuizPage() {
  const params = useParams()
  const genre = params.genre as string
  const difficulty = params.difficulty as string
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

  const genreData = ALL_GENRES.find((g) => g.id === genre)
  const difficultyData = DIFFICULTY_LEVELS.find((d) => d.id === difficulty)

  return (
    <main className="min-h-screen">
      <Navbar />

      <section className="py-12 relative">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-secondary/10 blur-[120px]" />
          <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-accent/10 blur-[120px]" />
        </div>

        <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <QuizPlayerApi category={genre} difficulty={difficulty} />
        </div>
      </section>
    </main>
  )
}
