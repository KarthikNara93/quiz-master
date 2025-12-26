import { NextRequest, NextResponse } from 'next/server'
import { getQuestionByIndex } from '@/lib/database'
import { z } from 'zod'

const schema = z.object({
  id: z.string().regex(/^\d+$/),
  category: z.string().min(1),
  difficulty: z.enum(['easy', 'medium', 'hard'])
})

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  // Authentication
  const authHeader = request.headers.get('authorization')
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const { id } = await context.params

  const { searchParams } = new URL(request.url)
  const category = searchParams.get('category')
  const difficulty = searchParams.get('difficulty')

  const parsed = schema.safeParse({ id, category, difficulty })
  if (!parsed.success) {
    return NextResponse.json({ error: 'Invalid input' }, { status: 400 })
  }

  const question = getQuestionByIndex(
    parsed.data.category,
    parsed.data.difficulty,
    parseInt(parsed.data.id)
  )

  if (!question) {
    return NextResponse.json(
      { error: 'Question not found' },
      { status: 404 }
    )
  }

  return NextResponse.json(question)
}
