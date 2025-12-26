import { NextRequest, NextResponse } from 'next/server';
import { getQuestionsByCategoryAndDifficulty, getQuestionCount } from '@/lib/database';
import { z } from 'zod';

const schema = z.object({
  category: z.string().min(1),
  difficulty: z.enum(['easy', 'medium', 'hard'])
});

export async function GET(request: NextRequest) {
  // Authentication
  const authHeader = request.headers.get('authorization');
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get('category');
    const difficulty = searchParams.get('difficulty');

    const parsed = schema.safeParse({ category, difficulty });
    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid input' }, { status: 400 });
    }

    const questions = getQuestionsByCategoryAndDifficulty(parsed.data.category, parsed.data.difficulty);
    const totalCount = getQuestionCount(parsed.data.category, parsed.data.difficulty);

    return NextResponse.json({
      questions,
      totalCount,
      category: parsed.data.category,
      difficulty: parsed.data.difficulty
    });
  } catch (error) {
    console.error('Error fetching questions:', error);
    return NextResponse.json(
      { error: 'Failed to fetch questions' },
      { status: 500 }
    );
  }
}
