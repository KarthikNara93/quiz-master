"use client"

import { useState, useMemo, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { useAuth } from "@/lib/auth-context"
import { useQuiz } from "@/lib/quiz-context"
import { getFromStorage, STORAGE_KEYS } from "@/lib/storage"
import { MOCK_USERS } from "@/lib/mock-data"
import type { User } from "@/lib/types"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Icon } from "@/components/ui/icon"
import { cn } from "@/lib/utils"

export default function LeaderboardPage() {
  const { user, isLoading } = useAuth()
  const { genres, attempts } = useQuiz()
  const router = useRouter()
  const [selectedGenre, setSelectedGenre] = useState<string>("all")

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

  // Get all users from storage
  const allUsers = useMemo(() => {
    const storedUsers = getFromStorage<User[]>(STORAGE_KEYS.USERS, MOCK_USERS)
    return storedUsers
  }, [])

  // Calculate global leaderboard
  const globalLeaderboard = useMemo(() => {
    return [...allUsers]
      .sort((a, b) => b.totalPoints - a.totalPoints)
      .map((u, index) => ({
        ...u,
        rank: index + 1,
      }))
  }, [allUsers])

  // Calculate genre-specific leaderboard
  const genreLeaderboard = useMemo(() => {
    if (selectedGenre === "all") return globalLeaderboard

    // Calculate points per user for the selected genre
    const userGenrePoints: Record<string, number> = {}

    attempts
      .filter((a) => a.quizId.startsWith(selectedGenre))
      .forEach((a) => {
        userGenrePoints[a.userId] = (userGenrePoints[a.userId] || 0) + a.score
      })

    return allUsers
      .map((u) => ({
        ...u,
        genrePoints: userGenrePoints[u.id] || 0,
      }))
      .filter((u) => u.genrePoints > 0)
      .sort((a, b) => b.genrePoints - a.genrePoints)
      .map((u, index) => ({
        ...u,
        rank: index + 1,
        totalPoints: u.genrePoints,
      }))
  }, [selectedGenre, allUsers, attempts])

  // Calculate hot quiz leaderboards
  const hotQuizLeaderboard = useMemo(() => {
    const hotAttempts = attempts.filter((a) => a.isHotAttempt)

    const userHotPoints: Record<string, number> = {}
    hotAttempts.forEach((a) => {
      userHotPoints[a.userId] = (userHotPoints[a.userId] || 0) + a.score
    })

    return allUsers
      .map((u) => ({
        ...u,
        hotPoints: userHotPoints[u.id] || 0,
      }))
      .filter((u) => u.hotPoints > 0)
      .sort((a, b) => b.hotPoints - a.hotPoints)
      .map((u, index) => ({
        ...u,
        rank: index + 1,
        totalPoints: u.hotPoints,
      }))
  }, [allUsers, attempts])

  const getRankBadge = (rank: number) => {
    switch (rank) {
      case 1:
        return (
          <div className="flex items-center justify-center w-8 h-8 rounded-full bg-yellow-500/20">
            <Icon name="crown" className="text-yellow-500" size={18} />
          </div>
        )
      case 2:
        return (
          <div className="flex items-center justify-center w-8 h-8 rounded-full bg-gray-400/20">
            <Icon name="medal" className="text-gray-400" size={18} />
          </div>
        )
      case 3:
        return (
          <div className="flex items-center justify-center w-8 h-8 rounded-full bg-orange-600/20">
            <Icon name="medal" className="text-orange-600" size={18} />
          </div>
        )
      default:
        return (
          <div className="flex items-center justify-center w-8 h-8 rounded-full bg-muted">
            <span className="text-sm font-medium text-muted-foreground">{rank}</span>
          </div>
        )
    }
  }

  const LeaderboardTable = ({
    data,
    showGenrePoints = false,
  }: {
    data: (User & { rank: number })[]
    showGenrePoints?: boolean
  }) => (
    <div className="divide-y divide-border">
      {data.length > 0 ? (
        data.map((entry) => {
          const isCurrentUser = user?.id === entry.id

          return (
            <div
              key={entry.id}
              className={cn(
                "flex items-center gap-4 p-4 transition-colors",
                isCurrentUser && "bg-primary/5",
                entry.rank <= 3 && "bg-muted/30",
              )}
            >
              {getRankBadge(entry.rank)}

              <Avatar className="h-10 w-10">
                <AvatarImage src={entry.avatar || "/placeholder.svg"} alt={entry.username} />
                <AvatarFallback className="bg-primary text-primary-foreground">
                  {entry.username.slice(0, 2).toUpperCase()}
                </AvatarFallback>
              </Avatar>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p className="font-medium text-foreground truncate">{entry.username}</p>
                  {isCurrentUser && <Badge className="bg-primary/20 text-primary border-primary/30 text-xs">You</Badge>}
                </div>
                <p className="text-sm text-muted-foreground">Level {entry.level}</p>
              </div>

              <div className="text-right">
                <p className="text-lg font-bold text-primary">{entry.totalPoints.toLocaleString()}</p>
                <p className="text-xs text-muted-foreground">points</p>
              </div>
            </div>
          )
        })
      ) : (
        <div className="p-8 text-center text-muted-foreground">
          <Icon name="trophy" className="mx-auto mb-2" size={32} />
          <p>No rankings yet. Be the first to compete!</p>
        </div>
      )}
    </div>
  )

  // Find current user's rank
  const userGlobalRank = user ? globalLeaderboard.findIndex((u) => u.id === user.id) + 1 : null
  const userGenreRank = user ? genreLeaderboard.findIndex((u) => u.id === user.id) + 1 : null

  return (
    <main className="min-h-screen">
      <Navbar />

      <div className="pt-24 pb-12">
        {/* Background effects */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-32 -left-32 w-96 h-96 rounded-full bg-yellow-500/10 blur-[120px]" />
          <div className="absolute bottom-32 -right-32 w-96 h-96 rounded-full bg-primary/20 blur-[120px]" />
        </div>

        <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-8">
            <Badge className="mb-4 bg-yellow-500/20 text-yellow-400 border-yellow-500/30">
              <Icon name="trophy" className="mr-1" size={14} />
              Leaderboard
            </Badge>
            <h1 className="text-4xl font-bold text-foreground mb-4">Top Players</h1>
            <p className="text-muted-foreground">See how you stack up against other quiz masters</p>
          </div>

          {/* User's Current Rank */}
          {user && userGlobalRank && (
            <Card className="glass-strong border-border mb-8">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <Avatar className="h-12 w-12 border-2 border-primary/30">
                      <AvatarImage src={user.avatar || "/placeholder.svg"} alt={user.username} />
                      <AvatarFallback className="bg-primary text-primary-foreground">
                        {user.username.slice(0, 2).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium text-foreground">{user.username}</p>
                      <p className="text-sm text-muted-foreground">Your Global Ranking</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-3xl font-bold text-primary">#{userGlobalRank}</div>
                    <p className="text-sm text-muted-foreground">{user.totalPoints.toLocaleString()} points</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          <Tabs defaultValue="global" className="space-y-6">
            <TabsList className="glass border-border w-full justify-start overflow-x-auto">
              <TabsTrigger value="global" className="flex items-center gap-2">
                <Icon name="globe" size={16} />
                Global
              </TabsTrigger>
              <TabsTrigger value="genre" className="flex items-center gap-2">
                <Icon name="book-open" size={16} />
                By Genre
              </TabsTrigger>
              <TabsTrigger value="hot" className="flex items-center gap-2">
                <Icon name="flame" size={16} />
                Hot Quizzes
              </TabsTrigger>
            </TabsList>

            <TabsContent value="global">
              <Card className="glass border-border overflow-hidden">
                <CardHeader>
                  <CardTitle>Global Leaderboard</CardTitle>
                  <CardDescription>Rankings based on total accumulated points</CardDescription>
                </CardHeader>
                <CardContent className="p-0">
                  <LeaderboardTable data={globalLeaderboard} />
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="genre" className="space-y-4">
              {/* Genre Selector */}
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setSelectedGenre("all")}
                  className={cn(
                    "px-4 py-2 rounded-full text-sm font-medium transition-colors",
                    selectedGenre === "all" ? "bg-primary text-primary-foreground" : "glass hover:bg-muted",
                  )}
                >
                  All Genres
                </button>
                {genres.map((genre) => (
                  <button
                    key={genre.id}
                    onClick={() => setSelectedGenre(genre.id)}
                    className={cn(
                      "px-4 py-2 rounded-full text-sm font-medium transition-colors flex items-center gap-2",
                      selectedGenre === genre.id ? "bg-primary text-primary-foreground" : "glass hover:bg-muted",
                    )}
                  >
                    <Icon name={genre.icon} size={14} />
                    {genre.name}
                  </button>
                ))}
              </div>

              <Card className="glass border-border overflow-hidden">
                <CardHeader>
                  <CardTitle>
                    {selectedGenre === "all" ? "All Genres" : genres.find((g) => g.id === selectedGenre)?.name}{" "}
                    Leaderboard
                  </CardTitle>
                  <CardDescription>
                    {selectedGenre === "all"
                      ? "Rankings based on total points across all genres"
                      : `Rankings based on points in ${genres.find((g) => g.id === selectedGenre)?.name}`}
                  </CardDescription>
                </CardHeader>
                <CardContent className="p-0">
                  <LeaderboardTable data={genreLeaderboard} showGenrePoints />
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="hot">
              <Card className="glass border-border overflow-hidden">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Icon name="flame" className="text-orange-500" size={20} />
                    Hot Quiz Champions
                  </CardTitle>
                  <CardDescription>
                    Rankings based on points earned from daily, weekly, and monthly hot quizzes
                  </CardDescription>
                </CardHeader>
                <CardContent className="p-0">
                  <LeaderboardTable data={hotQuizLeaderboard} />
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
