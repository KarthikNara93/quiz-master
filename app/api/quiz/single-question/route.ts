import { NextRequest, NextResponse } from 'next/server';
import { getQuestionByIndex } from '@/lib/database';
import { z } from 'zod';

const schema = z.object({
  category: z.string().min(1),
  difficulty: z.enum(['easy', 'medium', 'hard']),
  index: z.number().int().min(0)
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
    const indexStr = searchParams.get('index');

    const index = indexStr ? parseInt(indexStr) : null;
    const parsed = schema.safeParse({ category, difficulty, index });
    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid input' }, { status: 400 });
    }

    const question = getQuestionByIndex(parsed.data.category, parsed.data.difficulty, parsed.data.index);

    if (!question) {
      return NextResponse.json(
        { error: 'Question not found' },
        { status: 404 }
      );
    }

    return NextResponse.json(question);
  } catch (error) {
    console.error('Error fetching single question:', error);
    return NextResponse.json(
      { error: 'Failed to fetch question' },
      { status: 500 }
    );
  }
}