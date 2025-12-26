"use client"

import Link from "next/link"
import { useQuiz } from "@/lib/quiz-context"
import { Icon } from "@/components/ui/icon"
import { Button } from "@/components/ui/button"

export function GenresPreview() {
  const { genres } = useQuiz()

  return (
    <section className="py-24 relative">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-secondary/10 blur-[120px]" />
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-accent/10 blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Explore Quiz Genres</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Pick your favorite topic and start testing your knowledge today.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {genres.map((genre) => (
            <Link key={genre.id} href={`/genres/${genre.id}`}>
              <div
                className="glass rounded-2xl p-6 text-center hover:border-primary/50 transition-all duration-300 group cursor-pointer h-full"
                style={{ ["--genre-color" as string]: genre.color }}
              >
                <div
                  className="inline-flex items-center justify-center w-14 h-14 rounded-2xl mb-4 group-hover:scale-110 transition-transform"
                  style={{ backgroundColor: `${genre.color}20` }}
                >
                  <Icon name={genre.icon} className={genre.color || "text-purple-500"} size={28} />

                </div>
                <h3 className="font-semibold text-foreground mb-1">{genre.name}</h3>
                <p className="text-sm text-muted-foreground">{genre.quizCount} quizzes</p>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link href="/genres">
            <Button
              size="lg"
              variant="outline"
              className="border-primary/50 text-foreground hover:bg-primary/10 bg-transparent"
            >
              View All Genres
              <Icon name="arrow-right" className="ml-2" size={18} />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
