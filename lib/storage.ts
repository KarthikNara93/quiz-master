// Local storage utilities for persistence

const STORAGE_KEYS = {
  USER: "quiz_app_user",
  USERS: "quiz_app_users",
  ATTEMPTS: "quiz_app_attempts",
  QUIZZES: "quiz_app_quizzes",
  HOT_SCHEDULE: "quiz_app_hot_schedule",
} as const

export function getFromStorage<T>(key: string, defaultValue: T): T {
  if (typeof window === "undefined") return defaultValue
  try {
    const item = localStorage.getItem(key)
    return item ? JSON.parse(item) : defaultValue
  } catch {
    return defaultValue
  }
}

export function setToStorage<T>(key: string, value: T): void {
  if (typeof window === "undefined") return
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch (error) {
    console.error("Failed to save to localStorage:", error)
  }
}

export function removeFromStorage(key: string): void {
  if (typeof window === "undefined") return
  try {
    localStorage.removeItem(key)
  } catch (error) {
    console.error("Failed to remove from localStorage:", error)
  }
}

export { STORAGE_KEYS }
