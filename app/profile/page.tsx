"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { useAuth } from "@/lib/auth-context"
import { useQuiz } from "@/lib/quiz-context"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import { Icon } from "@/components/ui/icon"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function ProfilePage() {
  const { user, isLoading, updateUser } = useAuth()
  const { getUserAttempts, quizzes, genres } = useQuiz()
  const router = useRouter()

  const [username, setUsername] = useState("")
  const [isSaving, setIsSaving] = useState(false)
  const [saveMessage, setSaveMessage] = useState("")

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/auth/signin")
    }
    if (user) {
      setUsername(user.username)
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

  // Calculate stats per genre
  const genreStats = genres
    .map((genre) => {
      const genreAttempts = userAttempts.filter((a) => a.quizId.startsWith(genre.id))
      const totalPoints = genreAttempts.reduce((acc, a) => acc + a.score, 0)
      return {
        ...genre,
        attempts: genreAttempts.length,
        points: totalPoints,
      }
    })
    .filter((g) => g.attempts > 0)

  const handleSave = async () => {
    setIsSaving(true)
    setSaveMessage("")

    // Simulate save delay
    await new Promise((resolve) => setTimeout(resolve, 500))

    updateUser({ username })
    setSaveMessage("Profile updated successfully!")
    setIsSaving(false)

    setTimeout(() => setSaveMessage(""), 3000)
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

        <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          {/* Profile Header */}
          <Card className="glass-strong border-border mb-8">
            <CardContent className="p-8">
              <div className="flex flex-col sm:flex-row items-center gap-6">
                <Avatar className="w-24 h-24 border-4 border-primary/30">
                  <AvatarImage src={user.avatar || "/placeholder.svg"} alt={user.username} />
                  <AvatarFallback className="bg-primary text-primary-foreground text-2xl">
                    {user.username.slice(0, 2).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <div className="text-center sm:text-left flex-1">
                  <h1 className="text-2xl font-bold text-foreground mb-1">{user.username}</h1>
                  <p className="text-muted-foreground mb-3">{user.email}</p>
                  <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                    <Badge className="bg-primary/20 text-primary border-primary/30">Level {user.level}</Badge>
                    <Badge variant="outline" className="border-border">
                      {user.role === "super_admin"
                        ? "Super Admin"
                        : user.role === "content_admin"
                          ? "Content Admin"
                          : "Player"}
                    </Badge>
                    {user.streak >= 7 && (
                      <Badge className="bg-orange-500/20 text-orange-400 border-orange-500/30">
                        <Icon name="flame" className="mr-1" size={12} />
                        {user.streak} Day Streak
                      </Badge>
                    )}
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary">{user.totalPoints.toLocaleString()}</div>
                  <p className="text-sm text-muted-foreground">Total Points</p>
                </div>
              </div>

              {/* XP Progress */}
              <div className="mt-6 pt-6 border-t border-border">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-muted-foreground">Level {user.level} Progress</span>
                  <span className="text-sm text-muted-foreground">
                    {currentLevelXp} / {xpToNextLevel} XP
                  </span>
                </div>
                <Progress value={xpProgress} className="h-2" />
              </div>
            </CardContent>
          </Card>

          <Tabs defaultValue="stats" className="space-y-6">
            <TabsList className="glass border-border">
              <TabsTrigger value="stats">Statistics</TabsTrigger>
              <TabsTrigger value="history">Quiz History</TabsTrigger>
              <TabsTrigger value="settings">Settings</TabsTrigger>
            </TabsList>

            <TabsContent value="stats" className="space-y-6">
              {/* Overall Stats */}
              <div className="grid sm:grid-cols-4 gap-4">
                <Card className="glass border-border">
                  <CardContent className="p-4 text-center">
                    <Icon name="target" className="mx-auto text-accent mb-2" size={24} />
                    <div className="text-2xl font-bold text-foreground">{userAttempts.length}</div>
                    <p className="text-sm text-muted-foreground">Quizzes Taken</p>
                  </CardContent>
                </Card>
                <Card className="glass border-border">
                  <CardContent className="p-4 text-center">
                    <Icon name="zap" className="mx-auto text-primary mb-2" size={24} />
                    <div className="text-2xl font-bold text-foreground">{user.xp.toLocaleString()}</div>
                    <p className="text-sm text-muted-foreground">Total XP</p>
                  </CardContent>
                </Card>
                <Card className="glass border-border">
                  <CardContent className="p-4 text-center">
                    <Icon name="flame" className="mx-auto text-orange-500 mb-2" size={24} />
                    <div className="text-2xl font-bold text-foreground">{user.streak}</div>
                    <p className="text-sm text-muted-foreground">Day Streak</p>
                  </CardContent>
                </Card>
                <Card className="glass border-border">
                  <CardContent className="p-4 text-center">
                    <Icon name="medal" className="mx-auto text-yellow-500 mb-2" size={24} />
                    <div className="text-2xl font-bold text-foreground">{user.badges.length}</div>
                    <p className="text-sm text-muted-foreground">Badges</p>
                  </CardContent>
                </Card>
              </div>

              {/* Genre Performance */}
              <Card className="glass border-border">
                <CardHeader>
                  <CardTitle>Genre Performance</CardTitle>
                  <CardDescription>Your scores across different topics</CardDescription>
                </CardHeader>
                <CardContent>
                  {genreStats.length > 0 ? (
                    <div className="space-y-4">
                      {genreStats.map((genre) => (
                        <div key={genre.id} className="flex items-center gap-4">
                          <div
                            className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
                            style={{ backgroundColor: `${genre.color}20` }}
                          >
                            <Icon name={genre.icon} color={genre.color} size={20} />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center justify-between mb-1">
                              <span className="font-medium text-foreground">{genre.name}</span>
                              <span className="text-sm text-muted-foreground">{genre.points.toLocaleString()} pts</span>
                            </div>
                            <Progress value={Math.min((genre.points / 1000) * 100, 100)} className="h-1.5" />
                          </div>
                          <Badge variant="outline" className="shrink-0">
                            {genre.attempts} quizzes
                          </Badge>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8 text-muted-foreground">
                      <Icon name="book-open" className="mx-auto mb-2" size={32} />
                      <p>Take some quizzes to see your genre performance!</p>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Badges */}
              <Card className="glass border-border">
                <CardHeader>
                  <CardTitle>Badges & Achievements</CardTitle>
                  <CardDescription>Your earned achievements</CardDescription>
                </CardHeader>
                <CardContent>
                  {user.badges.length > 0 ? (
                    <div className="grid sm:grid-cols-2 gap-4">
                      {user.badges.map((badge) => (
                        <div key={badge.id} className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                          <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                            <Icon name={badge.icon} className="text-primary" size={24} />
                          </div>
                          <div>
                            <p className="font-medium text-foreground">{badge.name}</p>
                            <p className="text-sm text-muted-foreground">{badge.description}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8 text-muted-foreground">
                      <Icon name="medal" className="mx-auto mb-2" size={32} />
                      <p>Complete challenges to earn badges!</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="history">
              <Card className="glass border-border">
                <CardHeader>
                  <CardTitle>Quiz History</CardTitle>
                  <CardDescription>Your completed quizzes</CardDescription>
                </CardHeader>
                <CardContent>
                  {userAttempts.length > 0 ? (
                    <div className="divide-y divide-border">
                      {userAttempts
                        .slice()
                        .reverse()
                        .map((attempt) => {
                          const quiz = quizzes.find((q) => q.id === attempt.quizId)
                          const genre = genres.find((g) => g.id === quiz?.genreId)

                          return (
                            <div key={attempt.id} className="flex items-center justify-between py-4">
                              <div className="flex items-center gap-3">
                                <div
                                  className="w-10 h-10 rounded-lg flex items-center justify-center"
                                  style={{
                                    backgroundColor: genre ? `${genre.color}20` : undefined,
                                  }}
                                >
                                  <Icon name={genre?.icon || "book-open"} className={genre?.color || "text-purple-500"} size={20} />

                                </div>
                                <div>
                                  <p className="font-medium text-foreground">{quiz?.title || "Unknown Quiz"}</p>
                                  <p className="text-sm text-muted-foreground">
                                    {new Date(attempt.completedAt).toLocaleDateString()} -{" "}
                                    {Math.floor(attempt.timeSpent / 60)}m {attempt.timeSpent % 60}s
                                  </p>
                                </div>
                              </div>
                              <div className="text-right">
                                <Badge className="bg-primary/20 text-primary border-primary/30">
                                  {attempt.score} pts
                                </Badge>
                                {attempt.isHotAttempt && (
                                  <Badge className="ml-2 bg-orange-500/20 text-orange-400 border-orange-500/30">
                                    <Icon name="flame" size={12} />
                                  </Badge>
                                )}
                              </div>
                            </div>
                          )
                        })}
                    </div>
                  ) : (
                    <div className="text-center py-8 text-muted-foreground">
                      <Icon name="book-open" className="mx-auto mb-2" size={32} />
                      <p>No quiz history yet. Start playing!</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="settings">
              <Card className="glass border-border">
                <CardHeader>
                  <CardTitle>Profile Settings</CardTitle>
                  <CardDescription>Update your profile information</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {saveMessage && (
                    <div className="p-3 rounded-lg bg-accent/10 border border-accent/30 text-accent text-sm">
                      {saveMessage}
                    </div>
                  )}

                  <div className="space-y-2">
                    <Label htmlFor="username" className="text-foreground">
                      Username
                    </Label>
                    <Input
                      id="username"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      className="bg-input border-border text-foreground"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-foreground">
                      Email
                    </Label>
                    <Input
                      id="email"
                      value={user.email}
                      disabled
                      className="bg-muted border-border text-muted-foreground"
                    />
                    <p className="text-xs text-muted-foreground">Email cannot be changed</p>
                  </div>

                  <Button onClick={handleSave} disabled={isSaving} className="bg-primary hover:bg-primary/90">
                    {isSaving ? "Saving..." : "Save Changes"}
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>

      <Footer />
    </main>
  )
}
