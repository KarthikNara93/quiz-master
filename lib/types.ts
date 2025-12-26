// Core types for the Quiz App

export type UserRole = "user" | "content_admin" | "super_admin"

export interface User {
  id: string
  email: string
  username: string
  avatar?: string
  role: UserRole
  xp: number
  level: number
  totalPoints: number
  streak: number
  badges: Badge[]
  createdAt: Date
  lastActive: Date
}

export interface Badge {
  id: string
  name: string
  description: string
  icon: string
  earnedAt: Date
}

export interface Genre {
  id: string
  name: string
  description: string
  icon: string
  color: string
  quizCount: number
}

export interface Quiz {
  id: string
  title: string
  description: string
  genreId: string
  questions: Question[]
  difficulty: "easy" | "medium" | "hard"
  timeLimit?: number // seconds per question
  pointsMultiplier: number
  isHot: boolean
  hotType?: "daily" | "weekly" | "monthly"
  createdAt: Date
  createdBy: string
}

export interface Question {
  id: string
  text: string
  options: string[]
  correctAnswer: number // index of correct option
  explanation?: string
  timeLimit?: number
  points: number
}

export interface QuizAttempt {
  id: string
  quizId: string
  userId: string
  answers: number[]
  score: number
  timeSpent: number // seconds
  completedAt: Date
  isHotAttempt: boolean
}

export interface LeaderboardEntry {
  userId: string
  username: string
  avatar?: string
  totalPoints: number
  rank: number
  level: number
}

export interface HotQuizSchedule {
  daily: string | null // quiz id
  weekly: string | null
  monthly: string | null
  dailyUpdatedAt: Date
  weeklyUpdatedAt: Date
  monthlyUpdatedAt: Date
}
