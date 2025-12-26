"use client"

import { createContext, useContext, useEffect, useState, type ReactNode } from "react"
import type { Quiz, QuizAttempt, HotQuizSchedule, Genre } from "./types"
import { MOCK_QUIZZES, MOCK_GENRES, INITIAL_HOT_SCHEDULE } from "./mock-data"
import { ALL_GENRES } from "./genre-data"
import { getFromStorage, setToStorage, STORAGE_KEYS } from "./storage"
import { useAuth } from "./auth-context"

interface QuizContextType {
  quizzes: Quiz[]
  genres: Genre[]
  attempts: QuizAttempt[]
  hotSchedule: HotQuizSchedule
  getQuizzesByGenre: (genreId: string) => Quiz[]
  getQuizById: (id: string) => Quiz | undefined
  getHotQuiz: (type: "daily" | "weekly" | "monthly") => Quiz | undefined
  submitAttempt: (attempt: Omit<QuizAttempt, "id">) => void
  hasAttemptedHotQuiz: (quizId: string, hotType: "daily" | "weekly" | "monthly") => boolean
  getUserAttempts: (userId: string) => QuizAttempt[]
  addQuiz: (quiz: Quiz) => void
  updateQuiz: (quiz: Quiz) => void
  deleteQuiz: (quizId: string) => void
  updateHotSchedule: (schedule: Partial<HotQuizSchedule>) => void
}

const QuizContext = createContext<QuizContextType | undefined>(undefined)

export function QuizProvider({ children }: { children: ReactNode }) {
  const [quizzes, setQuizzes] = useState<Quiz[]>([])
  const [genres, setGenres] = useState<Genre[]>(ALL_GENRES)
  const [attempts, setAttempts] = useState<QuizAttempt[]>([])
  const [hotSchedule, setHotSchedule] = useState<HotQuizSchedule>(INITIAL_HOT_SCHEDULE)
  const { user, updateUser } = useAuth()

  useEffect(() => {
    // Load quizzes from storage or use mock data
    const storedQuizzes = getFromStorage<Quiz[]>(STORAGE_KEYS.QUIZZES, [])
    if (storedQuizzes.length === 0) {
      setQuizzes(MOCK_QUIZZES)
      setToStorage(STORAGE_KEYS.QUIZZES, MOCK_QUIZZES)
    } else {
      setQuizzes(storedQuizzes)
    }

    // Load attempts
    const storedAttempts = getFromStorage<QuizAttempt[]>(STORAGE_KEYS.ATTEMPTS, [])
    setAttempts(storedAttempts)

    // Load hot schedule
    const storedSchedule = getFromStorage<HotQuizSchedule>(STORAGE_KEYS.HOT_SCHEDULE, INITIAL_HOT_SCHEDULE)
    setHotSchedule(storedSchedule)
  }, [])

  const getQuizzesByGenre = (genreId: string) => {
    return quizzes.filter((q) => q.genreId === genreId)
  }

  const getQuizById = (id: string) => {
    return quizzes.find((q) => q.id === id)
  }

  const getHotQuiz = (type: "daily" | "weekly" | "monthly") => {
    const quizId = hotSchedule[type]
    return quizId ? quizzes.find((q) => q.id === quizId) : undefined
  }

  const submitAttempt = (attemptData: Omit<QuizAttempt, "id">) => {
    const attempt: QuizAttempt = {
      ...attemptData,
      id: `attempt-${Date.now()}`,
    }

    const updatedAttempts = [...attempts, attempt]
    setAttempts(updatedAttempts)
    setToStorage(STORAGE_KEYS.ATTEMPTS, updatedAttempts)

    // Update user points and XP
    if (user) {
      const quiz = getQuizById(attemptData.quizId)
      const pointsEarned = Math.round(attemptData.score * (quiz?.pointsMultiplier || 1))
      const xpEarned = Math.round(pointsEarned * 0.1)

      updateUser({
        totalPoints: user.totalPoints + pointsEarned,
        xp: user.xp + xpEarned,
        level: Math.floor((user.xp + xpEarned) / 500) + 1,
        lastActive: new Date(),
      })
    }
  }

  const hasAttemptedHotQuiz = (quizId: string, hotType: "daily" | "weekly" | "monthly") => {
    if (!user) return false

    const userAttempts = attempts.filter((a) => a.userId === user.id && a.quizId === quizId && a.isHotAttempt)

    if (userAttempts.length === 0) return false

    const lastAttempt = userAttempts[userAttempts.length - 1]
    const attemptDate = new Date(lastAttempt.completedAt)
    const now = new Date()

    switch (hotType) {
      case "daily":
        return attemptDate.toDateString() === now.toDateString()
      case "weekly":
        const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000)
        return attemptDate > weekAgo
      case "monthly":
        const monthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000)
        return attemptDate > monthAgo
      default:
        return false
    }
  }

  const getUserAttempts = (userId: string) => {
    return attempts.filter((a) => a.userId === userId)
  }

  const addQuiz = (quiz: Quiz) => {
    const updatedQuizzes = [...quizzes, quiz]
    setQuizzes(updatedQuizzes)
    setToStorage(STORAGE_KEYS.QUIZZES, updatedQuizzes)
  }

  const updateQuiz = (quiz: Quiz) => {
    const updatedQuizzes = quizzes.map((q) => (q.id === quiz.id ? quiz : q))
    setQuizzes(updatedQuizzes)
    setToStorage(STORAGE_KEYS.QUIZZES, updatedQuizzes)
  }

  const deleteQuiz = (quizId: string) => {
    const updatedQuizzes = quizzes.filter((q) => q.id !== quizId)
    setQuizzes(updatedQuizzes)
    setToStorage(STORAGE_KEYS.QUIZZES, updatedQuizzes)
  }

  const updateHotSchedule = (schedule: Partial<HotQuizSchedule>) => {
    const updatedSchedule = { ...hotSchedule, ...schedule }
    setHotSchedule(updatedSchedule)
    setToStorage(STORAGE_KEYS.HOT_SCHEDULE, updatedSchedule)
  }

  return (
    <QuizContext.Provider
      value={{
        quizzes,
        genres,
        attempts,
        hotSchedule,
        getQuizzesByGenre,
        getQuizById,
        getHotQuiz,
        submitAttempt,
        hasAttemptedHotQuiz,
        getUserAttempts,
        addQuiz,
        updateQuiz,
        deleteQuiz,
        updateHotSchedule,
      }}
    >
      {children}
    </QuizContext.Provider>
  )
}

export function useQuiz() {
  const context = useContext(QuizContext)
  if (context === undefined) {
    throw new Error("useQuiz must be used within a QuizProvider")
  }
  return context
}
