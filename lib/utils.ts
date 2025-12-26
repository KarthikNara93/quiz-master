import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'
import type { Question } from "./types"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export async function loadQuestionsFromFile(genre: string, difficulty: string): Promise<Question[]> {
  try {
    const response = await fetch(`/Question_bank/${genre}/${difficulty}.txt`)
    if (!response.ok) {
      throw new Error(`Failed to load questions: ${response.statusText}`)
    }
    const data = await response.json()

    return data.map((q: any, index: number) => ({
      id: `q${index + 1}`,
      text: q.question,
      options: q.options,
      correctAnswer: q.options.indexOf(q.answer),
      explanation: q.explanation,
      points: 100,
    }))
  } catch (error) {
    console.error(`Error loading questions for ${genre}/${difficulty}:`, error)
    return []
  }
}
