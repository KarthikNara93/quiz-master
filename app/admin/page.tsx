"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { useAuth } from "@/lib/auth-context"
import { useQuiz } from "@/lib/quiz-context"
import type { Quiz, Question, User } from "@/lib/types"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Icon } from "@/components/ui/icon"
import { getFromStorage, setToStorage, STORAGE_KEYS } from "@/lib/storage"
import { MOCK_USERS } from "@/lib/mock-data"

export default function AdminPage() {
  const { user, isLoading } = useAuth()
  const { quizzes, genres, addQuiz, updateQuiz, deleteQuiz, hotSchedule, updateHotSchedule, attempts } = useQuiz()
  const router = useRouter()

  const [selectedQuiz, setSelectedQuiz] = useState<Quiz | null>(null)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const [isNewQuizDialogOpen, setIsNewQuizDialogOpen] = useState(false)
  const [allUsers, setAllUsers] = useState<User[]>([])

  useEffect(() => {
    if (!isLoading && (!user || (user.role !== "content_admin" && user.role !== "super_admin"))) {
      router.push("/dashboard")
    }
  }, [user, isLoading, router])

  useEffect(() => {
    const users = getFromStorage<User[]>(STORAGE_KEYS.USERS, MOCK_USERS)
    setAllUsers(users)
  }, [])

  if (isLoading || !user || (user.role !== "content_admin" && user.role !== "super_admin")) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
          <p className="mt-4 text-muted-foreground">Loading...</p>
        </div>
      </main>
    )
  }

  const isSuperAdmin = user.role === "super_admin"

  // Stats
  const totalQuizzes = quizzes.length
  const totalQuestions = quizzes.reduce((acc, q) => acc + q.questions.length, 0)
  const totalAttempts = attempts.length
  const totalUsers = allUsers.length

  const handleDeleteQuiz = (quizId: string) => {
    if (confirm("Are you sure you want to delete this quiz?")) {
      deleteQuiz(quizId)
    }
  }

  const handleUpdateHotQuiz = (type: "daily" | "weekly" | "monthly", quizId: string) => {
    updateHotSchedule({
      [type]: quizId || null,
      [`${type}UpdatedAt` as keyof typeof hotSchedule]: new Date(),
    })
  }

  const handleRoleChange = (userId: string, newRole: "user" | "content_admin" | "super_admin") => {
    const updatedUsers = allUsers.map((u) => (u.id === userId ? { ...u, role: newRole } : u))
    setAllUsers(updatedUsers)
    setToStorage(STORAGE_KEYS.USERS, updatedUsers)
  }

  return (
    <main className="min-h-screen">
      <Navbar />

      <div className="pt-24 pb-12">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-32 -left-32 w-96 h-96 rounded-full bg-primary/20 blur-[120px]" />
          <div className="absolute bottom-32 -right-32 w-96 h-96 rounded-full bg-secondary/20 blur-[120px]" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <Badge className="mb-4 bg-primary/20 text-primary border-primary/30">
              <Icon name="settings" className="mr-1" size={14} />
              Admin Panel
            </Badge>
            <h1 className="text-3xl font-bold text-foreground mb-2">Welcome, {user.username}</h1>
            <p className="text-muted-foreground">
              {isSuperAdmin ? "Full system access" : "Manage quizzes and content"}
            </p>
          </div>

          {/* Stats Overview */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <Card className="glass border-border">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <Icon name="book-open" className="text-primary" size={24} />
                </div>
                <div className="text-3xl font-bold text-foreground mb-1">{totalQuizzes}</div>
                <p className="text-sm text-muted-foreground">Total Quizzes</p>
              </CardContent>
            </Card>

            <Card className="glass border-border">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <Icon name="target" className="text-secondary" size={24} />
                </div>
                <div className="text-3xl font-bold text-foreground mb-1">{totalQuestions}</div>
                <p className="text-sm text-muted-foreground">Total Questions</p>
              </CardContent>
            </Card>

            <Card className="glass border-border">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <Icon name="zap" className="text-accent" size={24} />
                </div>
                <div className="text-3xl font-bold text-foreground mb-1">{totalAttempts}</div>
                <p className="text-sm text-muted-foreground">Quiz Attempts</p>
              </CardContent>
            </Card>

            <Card className="glass border-border">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <Icon name="users" className="text-orange-500" size={24} />
                </div>
                <div className="text-3xl font-bold text-foreground mb-1">{totalUsers}</div>
                <p className="text-sm text-muted-foreground">Registered Users</p>
              </CardContent>
            </Card>
          </div>

          <Tabs defaultValue="quizzes" className="space-y-6">
            <TabsList className="glass border-border">
              <TabsTrigger value="quizzes" className="flex items-center gap-2">
                <Icon name="book-open" size={16} />
                Quizzes
              </TabsTrigger>
              <TabsTrigger value="hot" className="flex items-center gap-2">
                <Icon name="flame" size={16} />
                Hot Schedule
              </TabsTrigger>
              {isSuperAdmin && (
                <TabsTrigger value="users" className="flex items-center gap-2">
                  <Icon name="users" size={16} />
                  Users
                </TabsTrigger>
              )}
            </TabsList>

            <TabsContent value="quizzes" className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold text-foreground">Manage Quizzes</h2>
                <NewQuizDialog
                  open={isNewQuizDialogOpen}
                  onOpenChange={setIsNewQuizDialogOpen}
                  genres={genres}
                  onSave={addQuiz}
                />
              </div>

              <Card className="glass border-border overflow-hidden">
                <CardContent className="p-0">
                  <div className="divide-y divide-border">
                    {quizzes.map((quiz) => {
                      const genre = genres.find((g) => g.id === quiz.genreId)
                      return (
                        <div key={quiz.id} className="flex items-center justify-between p-4">
                          <div className="flex items-center gap-4">
                            <div
                              className="w-10 h-10 rounded-lg flex items-center justify-center"
                              style={{ backgroundColor: genre ? `${genre.color}20` : undefined }}
                            >
                              <Icon name={genre?.icon || "book-open"} color={genre?.color} size={20} />
                            </div>
                            <div>
                              <p className="font-medium text-foreground">{quiz.title}</p>
                              <p className="text-sm text-muted-foreground">
                                {quiz.questions.length} questions - {quiz.difficulty}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            {quiz.isHot && (
                              <Badge className="bg-orange-500/20 text-orange-400 border-orange-500/30">
                                <Icon name="flame" size={12} className="mr-1" />
                                {quiz.hotType}
                              </Badge>
                            )}
                            <EditQuizDialog quiz={quiz} genres={genres} onSave={updateQuiz} />
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => handleDeleteQuiz(quiz.id)}
                              className="text-destructive hover:text-destructive hover:bg-destructive/10"
                            >
                              <Icon name="trash" size={16} />
                            </Button>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="hot" className="space-y-4">
              <h2 className="text-xl font-semibold text-foreground">Hot Quiz Schedule</h2>

              <div className="grid md:grid-cols-3 gap-6">
                {(["daily", "weekly", "monthly"] as const).map((type) => (
                  <Card key={type} className="glass border-border">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 capitalize">
                        <Icon
                          name={type === "daily" ? "flame" : type === "weekly" ? "star" : "crown"}
                          className={
                            type === "daily"
                              ? "text-orange-500"
                              : type === "weekly"
                                ? "text-yellow-500"
                                : "text-purple-500"
                          }
                          size={20}
                        />
                        {type} Hot Quiz
                      </CardTitle>
                      <CardDescription>Select the {type} featured quiz</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <Select
                        value={hotSchedule[type] || "none"}
                        onValueChange={(value) => handleUpdateHotQuiz(type, value)}
                      >
                        <SelectTrigger className="bg-input border-border">
                          <SelectValue placeholder="Select a quiz" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="none">None</SelectItem>
                          {quizzes.map((quiz) => (
                            <SelectItem key={quiz.id} value={quiz.id}>
                              {quiz.title}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {isSuperAdmin && (
              <TabsContent value="users" className="space-y-4">
                <h2 className="text-xl font-semibold text-foreground">User Management</h2>

                <Card className="glass border-border overflow-hidden">
                  <CardContent className="p-0">
                    <div className="divide-y divide-border">
                      {allUsers.map((u) => (
                        <div key={u.id} className="flex items-center justify-between p-4">
                          <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                              <span className="text-primary font-medium">{u.username.slice(0, 2).toUpperCase()}</span>
                            </div>
                            <div>
                              <p className="font-medium text-foreground">{u.username}</p>
                              <p className="text-sm text-muted-foreground">{u.email}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-4">
                            <div className="text-right text-sm text-muted-foreground">
                              <div>{u.totalPoints.toLocaleString()} pts</div>
                              <div>Level {u.level}</div>
                            </div>
                            <Select
                              value={u.role}
                              onValueChange={(value: "user" | "content_admin" | "super_admin") =>
                                handleRoleChange(u.id, value)
                              }
                            >
                              <SelectTrigger className="w-36 bg-input border-border">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="user">User</SelectItem>
                                <SelectItem value="content_admin">Content Admin</SelectItem>
                                <SelectItem value="super_admin">Super Admin</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            )}
          </Tabs>
        </div>
      </div>

      <Footer />
    </main>
  )
}

function NewQuizDialog({
  open,
  onOpenChange,
  genres,
  onSave,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  genres: typeof import("@/lib/mock-data").MOCK_GENRES
  onSave: (quiz: Quiz) => void
}) {
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [genreId, setGenreId] = useState("")
  const [difficulty, setDifficulty] = useState<"easy" | "medium" | "hard">("medium")
  const [timeLimit, setTimeLimit] = useState("30")
  const [questions, setQuestions] = useState<Question[]>([
    { id: "q1", text: "", options: ["", "", "", ""], correctAnswer: 0, points: 100 },
  ])

  const addQuestion = () => {
    setQuestions([
      ...questions,
      { id: `q${questions.length + 1}`, text: "", options: ["", "", "", ""], correctAnswer: 0, points: 100 },
    ])
  }

  const updateQuestion = (index: number, field: keyof Question, value: string | number | string[]) => {
    const updated = [...questions]
    updated[index] = { ...updated[index], [field]: value }
    setQuestions(updated)
  }

  const updateOption = (qIndex: number, oIndex: number, value: string) => {
    const updated = [...questions]
    updated[qIndex].options[oIndex] = value
    setQuestions(updated)
  }

  const handleSave = () => {
    const newQuiz: Quiz = {
      id: `quiz-${Date.now()}`,
      title,
      description,
      genreId,
      difficulty,
      timeLimit: Number.parseInt(timeLimit),
      pointsMultiplier: difficulty === "hard" ? 1.5 : difficulty === "medium" ? 1.2 : 1,
      isHot: false,
      createdAt: new Date(),
      createdBy: "admin",
      questions,
    }
    onSave(newQuiz)
    onOpenChange(false)
    // Reset form
    setTitle("")
    setDescription("")
    setGenreId("")
    setDifficulty("medium")
    setTimeLimit("30")
    setQuestions([{ id: "q1", text: "", options: ["", "", "", ""], correctAnswer: 0, points: 100 }])
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogTrigger asChild>
        <Button className="bg-primary hover:bg-primary/90">
          <Icon name="plus" className="mr-2" size={16} />
          New Quiz
        </Button>
      </DialogTrigger>
      <DialogContent className="glass-strong border-border max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-foreground">Create New Quiz</DialogTitle>
          <DialogDescription>Add a new quiz to the library</DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="title" className="text-foreground">
                Title
              </Label>
              <Input
                id="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="bg-input border-border text-foreground"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="genre" className="text-foreground">
                Genre
              </Label>
              <Select value={genreId} onValueChange={setGenreId}>
                <SelectTrigger className="bg-input border-border">
                  <SelectValue placeholder="Select genre" />
                </SelectTrigger>
                <SelectContent>
                  {genres.map((g) => (
                    <SelectItem key={g.id} value={g.id}>
                      {g.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="description" className="text-foreground">
              Description
            </Label>
            <Textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="bg-input border-border text-foreground"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="difficulty" className="text-foreground">
                Difficulty
              </Label>
              <Select value={difficulty} onValueChange={(v: "easy" | "medium" | "hard") => setDifficulty(v)}>
                <SelectTrigger className="bg-input border-border">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="easy">Easy</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="hard">Hard</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="timeLimit" className="text-foreground">
                Time per question (seconds)
              </Label>
              <Input
                id="timeLimit"
                type="number"
                value={timeLimit}
                onChange={(e) => setTimeLimit(e.target.value)}
                className="bg-input border-border text-foreground"
              />
            </div>
          </div>

          <div className="space-y-4 pt-4 border-t border-border">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-foreground">Questions</h3>
              <Button variant="outline" size="sm" onClick={addQuestion} className="bg-transparent border-border">
                <Icon name="plus" className="mr-1" size={14} />
                Add Question
              </Button>
            </div>
            {questions.map((q, qIndex) => (
              <Card key={q.id} className="glass border-border">
                <CardContent className="p-4 space-y-3">
                  <div className="space-y-2">
                    <Label className="text-foreground">Question {qIndex + 1}</Label>
                    <Input
                      value={q.text}
                      onChange={(e) => updateQuestion(qIndex, "text", e.target.value)}
                      placeholder="Enter question"
                      className="bg-input border-border text-foreground"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {q.options.map((opt, oIndex) => (
                      <div key={oIndex} className="flex items-center gap-2">
                        <input
                          type="radio"
                          name={`correct-${qIndex}`}
                          checked={q.correctAnswer === oIndex}
                          onChange={() => updateQuestion(qIndex, "correctAnswer", oIndex)}
                          className="text-primary"
                        />
                        <Input
                          value={opt}
                          onChange={(e) => updateOption(qIndex, oIndex, e.target.value)}
                          placeholder={`Option ${oIndex + 1}`}
                          className="bg-input border-border text-foreground flex-1"
                        />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <Button onClick={handleSave} className="w-full bg-primary hover:bg-primary/90">
            Create Quiz
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}

function EditQuizDialog({
  quiz,
  genres,
  onSave,
}: {
  quiz: Quiz
  genres: typeof import("@/lib/mock-data").MOCK_GENRES
  onSave: (quiz: Quiz) => void
}) {
  const [open, setOpen] = useState(false)
  const [title, setTitle] = useState(quiz.title)
  const [description, setDescription] = useState(quiz.description)
  const [genreId, setGenreId] = useState(quiz.genreId)
  const [difficulty, setDifficulty] = useState<"easy" | "medium" | "hard">(quiz.difficulty)
  const [timeLimit, setTimeLimit] = useState(String(quiz.timeLimit || 30))

  const handleSave = () => {
    onSave({
      ...quiz,
      title,
      description,
      genreId,
      difficulty,
      timeLimit: Number.parseInt(timeLimit),
      pointsMultiplier: difficulty === "hard" ? 1.5 : difficulty === "medium" ? 1.2 : 1,
    })
    setOpen(false)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="ghost" size="icon">
          <Icon name="edit" size={16} />
        </Button>
      </DialogTrigger>
      <DialogContent className="glass-strong border-border">
        <DialogHeader>
          <DialogTitle className="text-foreground">Edit Quiz</DialogTitle>
          <DialogDescription>Update quiz details</DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="edit-title" className="text-foreground">
              Title
            </Label>
            <Input
              id="edit-title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="bg-input border-border text-foreground"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="edit-description" className="text-foreground">
              Description
            </Label>
            <Textarea
              id="edit-description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="bg-input border-border text-foreground"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="edit-genre" className="text-foreground">
                Genre
              </Label>
              <Select value={genreId} onValueChange={setGenreId}>
                <SelectTrigger className="bg-input border-border">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {genres.map((g) => (
                    <SelectItem key={g.id} value={g.id}>
                      {g.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-difficulty" className="text-foreground">
                Difficulty
              </Label>
              <Select value={difficulty} onValueChange={(v: "easy" | "medium" | "hard") => setDifficulty(v)}>
                <SelectTrigger className="bg-input border-border">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="easy">Easy</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="hard">Hard</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="edit-time" className="text-foreground">
              Time per question (seconds)
            </Label>
            <Input
              id="edit-time"
              type="number"
              value={timeLimit}
              onChange={(e) => setTimeLimit(e.target.value)}
              className="bg-input border-border text-foreground"
            />
          </div>
          <Button onClick={handleSave} className="w-full bg-primary hover:bg-primary/90">
            Save Changes
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
