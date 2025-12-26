import { getQuestions, getQuestionCount as getLocalQuestionCount, getQuestionByIndex as getLocalQuestionByIndex } from './questions';
import type { Question } from './types';

// Note: Now using local file-based storage instead of Firestore

export function getCategories(): string[] {
  // For now, return static list; could be dynamic if needed
  return [
    "General Knowledge", "Science", "Mathematics", "Computer Science", "Biology", "Physics", "Chemistry",
    "History", "Geography", "Sports", "Literature", "Art", "Music", "Economics", "Business", "Finance",
    "Politics", "Environment", "Astronomy", "Medicine", "Law", "Psychology", "Sociology", "Philosophy",
    "Current Affairs"
  ];
}

export function getQuestionsByCategoryAndDifficulty(category: string, difficulty: string): Question[] {
  return getQuestions(category, difficulty);
}

export function getQuestionCount(category: string, difficulty: string): number {
  return getLocalQuestionCount(category, difficulty);
}

export function getQuestionByIndex(category: string, difficulty: string, index: number): Question | null {
  return getLocalQuestionByIndex(category, difficulty, index);
}
