import fs from 'fs';
import path from 'path';
import type { Question } from './types';

const QUESTIONS_DIR = path.join(process.cwd(), 'app', 'Question_bank');

export function getQuestions(genre: string, difficulty: string): Question[] {
  // Normalize inputs
  const normalizedGenre = genre.trim();
  const normalizedDifficulty = difficulty.toLowerCase().trim();

  if (!['easy', 'medium', 'hard'].includes(normalizedDifficulty)) {
    return [];
  }

  const filePath = path.join(QUESTIONS_DIR, normalizedGenre, `${normalizedDifficulty}.txt`);

  if (!fs.existsSync(filePath)) {
    return [];
  }

  try {
    const content = fs.readFileSync(filePath, 'utf-8');
    const rawQuestions: any[] = JSON.parse(content);

    return rawQuestions.map((q, index) => {
      const correctAnswer = q.options.indexOf(q.answer);
      if (correctAnswer === -1) {
        console.error(`Question ${index} in ${normalizedGenre}/${normalizedDifficulty}: answer "${q.answer}" not found in options`);
        return null;
      }

      return {
        id: `${normalizedGenre}-${normalizedDifficulty}-${index}`,
        text: q.question,
        options: q.options,
        correctAnswer,
        explanation: q.explanation || undefined,
        points: normalizedDifficulty === 'easy' ? 100 : normalizedDifficulty === 'medium' ? 120 : 150,
      };
    }).filter(Boolean) as Question[];
  } catch (error) {
    console.error(`Error loading questions for ${normalizedGenre}/${normalizedDifficulty}:`, error);
    return [];
  }
}

export function getQuestionCount(genre: string, difficulty: string): number {
  return getQuestions(genre, difficulty).length;
}

export function getQuestionByIndex(genre: string, difficulty: string, index: number): Question | null {
  const questions = getQuestions(genre, difficulty);
  if (index < 0 || index >= questions.length) {
    return null;
  }
  return questions[index];
}