"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { useAuth } from "@/lib/auth-context"
import { useQuiz } from "@/lib/quiz-context"
import { Icon } from "@/components/ui/icon"
import { Badge } from "@/components/ui/badge"

export default function GenresPage() {
  const { user, isLoading } = useAuth()
  const { genres, getQuizzesByGenre } = useQuiz()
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

  return (
    <main className="min-h-screen">
      <Navbar />

      <div className="pt-24 pb-12">
        {/* Background effects */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-32 -left-32 w-96 h-96 rounded-full bg-primary/20 blur-[120px]" />
          <div className="absolute bottom-32 -right-32 w-96 h-96 rounded-full bg-secondary/20 blur-[120px]" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-primary/20 text-primary border-primary/30">
              <Icon name="book-open" className="mr-1" size={14} />
              Quiz Library
            </Badge>
            <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">Explore Genres</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Choose your favorite topic and challenge yourself with our curated quizzes.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {genres.map((genre) => {
              return (
                <Link key={genre.id} href={`/genres/${genre.id}`}>
                  <div className="glass rounded-2xl p-6 hover:border-primary/50 transition-all duration-300 group cursor-pointer h-full">
                    <div className="flex items-start justify-between mb-4">
                      <div
                        className="inline-flex items-center justify-center w-14 h-14 rounded-2xl group-hover:scale-110 transition-transform"
                        style={{ backgroundColor: `${genre.color}20` }}
                      >
                        <Icon name={genre.icon} color={genre.color} size={28} />
                      </div>
                      <Icon
                        name="chevron-right"
                        className="text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all"
                        size={20}
                      />
                    </div>
                    <h3 className="text-xl font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                      {genre.name}
                    </h3>
                    <p className="text-muted-foreground mb-4 line-clamp-2">{genre.description}</p>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Icon name="book-open" size={14} />
                        3 difficulty levels
                      </span>
                      <span className="flex items-center gap-1">
                        <Icon name="target" size={14} />
                        Questions available
                      </span>
                    </div>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </div>

      <Footer />
    </main>
  )
}
