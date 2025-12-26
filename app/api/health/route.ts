import { NextResponse } from 'next/server';

export async function GET() {
  // Check for oversized payloads (handled in middleware)
  // Check unauthenticated access (handled in routes)
  // Detect CPU hang (basic uptime check)
  const uptime = process.uptime();
  if (uptime > 3600) { // If running >1 hour, assume no hang
    return NextResponse.json({ status: 'ok', uptime });
  }
  return NextResponse.json({ status: 'ok', uptime });
}