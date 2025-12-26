"use client"

import Link from "next/link"
import { useQuiz } from "@/lib/quiz-context"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Icon } from "@/components/ui/icon"
import { Badge } from "@/components/ui/badge"

export function HotQuizzesSection() {
  const { getHotQuiz, genres } = useQuiz()

  const hotQuizzes = [
    {
      type: "daily" as const,
      quiz: getHotQuiz("daily"),
      label: "Daily Hot",
      icon: "flame",
      color: "text-orange-500",
      bgColor: "bg-orange-500/10",
    },
    {
      type: "weekly" as const,
      quiz: getHotQuiz("weekly"),
      label: "Weekly Hot",
      icon: "star",
      color: "text-yellow-500",
      bgColor: "bg-yellow-500/10",
    },
    {
      type: "monthly" as const,
      quiz: getHotQuiz("monthly"),
      label: "Monthly Hot",
      icon: "crown",
      color: "text-purple-500",
      bgColor: "bg-purple-500/10",
    },
  ]

  return (
    <section className="py-24 relative">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-72 h-72 rounded-full bg-orange-500/10 blur-[100px]" />
        <div className="absolute bottom-0 right-1/4 w-72 h-72 rounded-full bg-yellow-500/10 blur-[100px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-orange-500/20 text-orange-400 border-orange-500/30">
            <Icon name="flame" className="mr-1" size={14} />
            Trending Now
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Hot Quizzes</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Special limited-time quizzes with bonus points. Complete them before they reset!
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {hotQuizzes.map(({ type, quiz, label, icon, color, bgColor }) => {
            const genre = quiz ? genres.find((g) => g.id === quiz.genreId) : null

            return (
              <Card
                key={type}
                className="glass border-border overflow-hidden group hover:border-primary/50 transition-all duration-300"
              >
                <CardHeader className="pb-4">
                  <div className="flex items-center justify-between mb-2">
                    <div className={`inline-flex items-center gap-2 rounded-full px-3 py-1 ${bgColor}`}>
                      <Icon name={icon} className={color} size={16} />
                      <span className={`text-sm font-medium ${color}`}>{label}</span>
                    </div>
                    {quiz && (
                      <Badge variant="outline" className="border-accent/50 text-accent">
                        {quiz.pointsMultiplier}x Points
                      </Badge>
                    )}
                  </div>
                  <CardTitle className="text-xl text-foreground group-hover:text-primary transition-colors">
                    {quiz?.title || "Coming Soon"}
                  </CardTitle>
                  <CardDescription>{quiz?.description || "Check back later for the next hot quiz!"}</CardDescription>
                </CardHeader>
                <CardContent>
                  {quiz ? (
                    <div className="space-y-4">
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Icon name="book-open" size={14} />
                          <span>{quiz.questions.length} Questions</span>
                        </div>
                        {quiz.timeLimit && (
                          <div className="flex items-center gap-1">
                            <Icon name="clock" size={14} />
                            <span>{quiz.timeLimit}s each</span>
                          </div>
                        )}
                        <Badge variant="secondary" className="capitalize">
                          {quiz.difficulty}
                        </Badge>
                      </div>
                      {genre && (
                        <div
                          className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm"
                          style={{ backgroundColor: `${genre.color}20`, color: genre.color }}
                        >
                          <Icon name={genre.icon} size={14} />
                          {genre.name}
                        </div>
                      )}
                      <Link href={`/quiz/${quiz.id}?hot=${type}`} className="block">
                        <Button className="w-full bg-primary hover:bg-primary/90 group-hover:glow-primary">
                          Play Now
                          <Icon name="arrow-right" className="ml-2" size={16} />
                        </Button>
                      </Link>
                    </div>
                  ) : (
                    <div className="h-24 flex items-center justify-center text-muted-foreground">
                      <Icon name="clock" className="mr-2" size={20} />
                      Coming Soon
                    </div>
                  )}
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
