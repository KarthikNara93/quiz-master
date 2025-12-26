"use client"

import { useEffect } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { useAuth } from "@/lib/auth-context"
import { useQuiz } from "@/lib/quiz-context"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Icon } from "@/components/ui/icon"

export default function DashboardPage() {
  const { user, isLoading } = useAuth()
  const { genres, getHotQuiz, getUserAttempts, hasAttemptedHotQuiz } = useQuiz()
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

  const userAttempts = getUserAttempts(user.id)
  const xpToNextLevel = 500
  const currentLevelXp = user.xp % xpToNextLevel
  const xpProgress = (currentLevelXp / xpToNextLevel) * 100

  const hotQuizzes = [
    { type: "daily" as const, quiz: getHotQuiz("daily"), label: "Daily Hot", icon: "flame", color: "text-orange-500" },
    {
      type: "weekly" as const,
      quiz: getHotQuiz("weekly"),
      label: "Weekly Hot",
      icon: "star",
      color: "text-yellow-500",
    },
    {
      type: "monthly" as const,
      quiz: getHotQuiz("monthly"),
      label: "Monthly Hot",
      icon: "crown",
      color: "text-purple-500",
    },
  ]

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
          {/* Welcome Section */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-2">Welcome back, {user.username}!</h1>
            <p className="text-muted-foreground">{"Here's"} an overview of your quiz journey</p>
          </div>

          {/* Stats Cards */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <Card className="glass border-border">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <Icon name="trophy" className="text-yellow-500" size={24} />
                  <Badge variant="outline" className="text-xs">
                    Total
                  </Badge>
                </div>
                <div className="text-3xl font-bold text-foreground mb-1">{user.totalPoints.toLocaleString()}</div>
                <p className="text-sm text-muted-foreground">Points Earned</p>
              </CardContent>
            </Card>

            <Card className="glass border-border">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <Icon name="zap" className="text-primary" size={24} />
                  <Badge variant="outline" className="text-xs">
                    Level {user.level}
                  </Badge>
                </div>
                <div className="text-3xl font-bold text-foreground mb-1">{user.xp.toLocaleString()}</div>
                <p className="text-sm text-muted-foreground">Experience Points</p>
                <Progress value={xpProgress} className="h-1.5 mt-2" />
              </CardContent>
            </Card>

            <Card className="glass border-border">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <Icon name="flame" className="text-orange-500" size={24} />
                  <Badge variant="outline" className="text-xs">
                    Streak
                  </Badge>
                </div>
                <div className="text-3xl font-bold text-foreground mb-1">{user.streak}</div>
                <p className="text-sm text-muted-foreground">Day Streak</p>
              </CardContent>
            </Card>

            <Card className="glass border-border">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <Icon name="target" className="text-accent" size={24} />
                  <Badge variant="outline" className="text-xs">
                    Completed
                  </Badge>
                </div>
                <div className="text-3xl font-bold text-foreground mb-1">{userAttempts.length}</div>
                <p className="text-sm text-muted-foreground">Quizzes Taken</p>
              </CardContent>
            </Card>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Hot Quizzes */}
            <div className="lg:col-span-2 space-y-4">
              <h2 className="text-xl font-semibold text-foreground">Hot Quizzes</h2>
              <div className="grid sm:grid-cols-3 gap-4">
                {hotQuizzes.map(({ type, quiz, label, icon, color }) => {
                  const attempted = quiz ? hasAttemptedHotQuiz(quiz.id, type) : false

                  return (
                    <Card key={type} className="glass border-border">
                      <CardContent className="p-4">
                        <div className="flex items-center gap-2 mb-3">
                          <Icon name={icon} className={color} size={18} />
                          <span className={`text-sm font-medium ${color}`}>{label}</span>
                        </div>
                        {quiz ? (
                          <>
                            <h3 className="font-medium text-foreground mb-2 line-clamp-1">{quiz.title}</h3>
                            {attempted ? (
                              <Badge className="bg-accent/20 text-accent border-accent/30">
                                <Icon name="check" className="mr-1" size={12} />
                                Completed
                              </Badge>
                            ) : (
                              <Link href={`/quiz/${quiz.id}?hot=${type}`}>
                                <Button size="sm" className="w-full bg-primary hover:bg-primary/90">
                                  Play Now
                                </Button>
                              </Link>
                            )}
                          </>
                        ) : (
                          <p className="text-sm text-muted-foreground">Coming soon</p>
                        )}
                      </CardContent>
                    </Card>
                  )
                })}
              </div>

              {/* Recent Activity */}
              <h2 className="text-xl font-semibold text-foreground mt-8">Recent Activity</h2>
              <Card className="glass border-border">
                <CardContent className="p-0">
                  {userAttempts.length > 0 ? (
                    <div className="divide-y divide-border">
                      {userAttempts
                        .slice(-5)
                        .reverse()
                        .map((attempt) => {
                          const genre = genres.find((g) => g.id === attempt.quizId.split("-")[0])

                          return (
                            <div key={attempt.id} className="flex items-center justify-between p-4">
                              <div className="flex items-center gap-3">
                                <div
                                  className="w-10 h-10 rounded-lg flex items-center justify-center"
                                  style={{
                                    backgroundColor: genre ? `${genre.color}20` : undefined,
                                  }}
                                >
                                  {/* <Icon name={genre?.icon || "book-open"} style={{ color: genre?.color }} size={20} /> */}
                                  <Icon name={genre?.icon || "book-open"} className="text-purple-500" size={20}
/>

                                </div>
                                <div>
                                  <p className="font-medium text-foreground">Quiz Completed</p>
                                  <p className="text-sm text-muted-foreground">
                                    {new Date(attempt.completedAt).toLocaleDateString()}
                                  </p>
                                </div>
                              </div>
                              <Badge className="bg-primary/20 text-primary border-primary/30">
                                +{attempt.score} pts
                              </Badge>
                            </div>
                          )
                        })}
                    </div>
                  ) : (
                    <div className="p-8 text-center text-muted-foreground">
                      <Icon name="book-open" className="mx-auto mb-2" size={32} />
                      <p>No quizzes taken yet</p>
                      <Link href="/genres" className="text-primary hover:underline text-sm">
                        Start your first quiz
                      </Link>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-4">
              {/* Quick Actions */}
              <Card className="glass border-border">
                <CardHeader>
                  <CardTitle className="text-lg">Quick Actions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <Link href="/genres" className="block">
                    <Button
                      variant="outline"
                      className="w-full justify-start border-border hover:bg-muted bg-transparent"
                    >
                      <Icon name="book-open" className="mr-2" size={18} />
                      Browse Genres
                    </Button>
                  </Link>
                  <Link href="/leaderboard" className="block">
                    <Button
                      variant="outline"
                      className="w-full justify-start border-border hover:bg-muted bg-transparent"
                    >
                      <Icon name="trophy" className="mr-2" size={18} />
                      View Leaderboard
                    </Button>
                  </Link>
                  <Link href="/profile" className="block">
                    <Button
                      variant="outline"
                      className="w-full justify-start border-border hover:bg-muted bg-transparent"
                    >
                      <Icon name="user" className="mr-2" size={18} />
                      Edit Profile
                    </Button>
                  </Link>
                </CardContent>
              </Card>

              {/* Badges */}
              <Card className="glass border-border">
                <CardHeader>
                  <CardTitle className="text-lg">Your Badges</CardTitle>
                  <CardDescription>Achievements unlocked</CardDescription>
                </CardHeader>
                <CardContent>
                  {user.badges.length > 0 ? (
                    <div className="flex flex-wrap gap-2">
                      {user.badges.map((badge) => (
                        <div
                          key={badge.id}
                          className="flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1"
                          title={badge.description}
                        >
                          <Icon name={badge.icon} className="text-primary" size={14} />
                          <span className="text-sm text-foreground">{badge.name}</span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-muted-foreground">Complete quizzes to earn badges!</p>
                  )}
                </CardContent>
              </Card>

              {/* Genres */}
              <Card className="glass border-border">
                <CardHeader>
                  <CardTitle className="text-lg">Explore Genres</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-3 gap-2">
                    {genres.slice(0, 6).map((genre) => (
                      <Link key={genre.id} href={`/genres/${genre.id}`}>
                        <div className="flex flex-col items-center p-3 rounded-lg hover:bg-muted transition-colors cursor-pointer">
                          <div
                            className="w-10 h-10 rounded-lg flex items-center justify-center mb-1"
                            style={{ backgroundColor: `${genre.color}20` }}
                          >
                            <Icon name={genre.icon} color={genre.color} size={20} />
                          </div>
                          <span className="text-xs text-muted-foreground text-center">{genre.name}</span>
                        </div>
                      </Link>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  )
}
