"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Navbar } from "@/components/navbar"
import { Button } from "@/components/ui/button"
import { Icon } from "@/components/ui/icon"
import { ALL_GENRES, DIFFICULTY_LEVELS } from "@/lib/genre-data"

export default function QuizSelectorPage() {
  const router = useRouter()
  const [selectedGenre, setSelectedGenre] = useState<string | null>(null)
  const [selectedDifficulty, setSelectedDifficulty] = useState<string | null>(null)

  const handleStartQuiz = () => {
    if (selectedGenre && selectedDifficulty) {
      router.push(`/quiz/browse/${selectedGenre}/${selectedDifficulty}`)
    }
  }

  const selectedGenreData = ALL_GENRES.find((g) => g.id === selectedGenre)

  return (
    <main className="min-h-screen">
      <Navbar />

      <section className="py-12 relative">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-secondary/10 blur-[120px]" />
          <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-accent/10 blur-[120px]" />
        </div>

        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">Start Your Quiz</h1>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              Choose your favorite genre and difficulty level to begin
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Genre Selection */}
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-6">Select a Genre</h2>
              <div className="grid grid-cols-2 gap-3 max-h-[700px] overflow-y-auto pr-4">
                {ALL_GENRES.map((genre) => (
                  <button
                    key={genre.id}
                    onClick={() => setSelectedGenre(genre.id)}
                    className={`glass rounded-xl p-4 text-left transition-all duration-300 ${
                      selectedGenre === genre.id
                        ? "ring-2 border-primary/50 bg-primary/10"
                        : "hover:border-primary/30 hover:bg-primary/5"
                    }`}
                  >
                    <div
                      className="inline-flex items-center justify-center w-10 h-10 rounded-lg mb-2"
                      style={{ backgroundColor: `${genre.color}20` }}
                    >
                      <Icon name={genre.icon} className={genre.color} size={20} />

                    </div>
                    <h3 className="font-semibold text-foreground text-sm">{genre.name}</h3>
                    <p className="text-xs text-muted-foreground mt-1">{genre.quizCount} quizzes</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Difficulty and Preview */}
            <div className="flex flex-col">
              <h2 className="text-2xl font-bold text-foreground mb-6">Select Difficulty</h2>

              <div className="grid grid-cols-1 gap-4 mb-8">
                {DIFFICULTY_LEVELS.map((level) => (
                  <button
                    key={level.id}
                    onClick={() => setSelectedDifficulty(level.id)}
                    className={`glass rounded-xl p-6 text-left transition-all duration-300 ${
                      selectedDifficulty === level.id
                        ? "ring-2 border-primary/50 bg-primary/10"
                        : "hover:border-primary/30 hover:bg-primary/5"
                    }`}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="text-lg font-bold text-foreground">{level.name}</h3>
                        <p className="text-sm text-muted-foreground">{level.description}</p>
                      </div>
                      <div
                        className="inline-flex items-center justify-center w-12 h-12 rounded-lg flex-shrink-0"
                        style={{ backgroundColor: `${level.color}20` }}
                      >
                        <Icon name={level.icon} color={level.color} size={24} />
                      </div>
                    </div>
                  </button>
                ))}
              </div>

              {/* Selected Genre Preview */}
              {selectedGenreData && (
                <div className="glass rounded-xl p-6 mt-auto">
                  <h3 className="font-semibold text-foreground mb-2">Selected Genre</h3>
                  <div className="flex items-center gap-4">
                    <div
                      className="inline-flex items-center justify-center w-16 h-16 rounded-lg"
                      style={{ backgroundColor: `${selectedGenreData.color}20` }}
                    >
                      <Icon name={selectedGenreData.icon} className={selectedGenreData.color || "text-purple-500"} size={32} />

                    </div>
                    <div>
                      <p className="text-lg font-bold text-foreground">{selectedGenreData.name}</p>
                      <p className="text-sm text-muted-foreground">{selectedGenreData.description}</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Start Button */}
              <Button
                onClick={handleStartQuiz}
                disabled={!selectedGenre || !selectedDifficulty}
                size="lg"
                className="w-full mt-8 bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                {selectedGenre && selectedDifficulty ? (
                  <>
                    <Icon name="play" size={20} className="mr-2" />
                    Start Quiz
                  </>
                ) : (
                  "Select Genre and Difficulty"
                )}
              </Button>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
