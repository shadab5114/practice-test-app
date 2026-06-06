import { NextRequest, NextResponse } from 'next/server';
import { geminiFlash } from '@/lib/gemini';
import { buildQuestionPrompt } from '@/lib/prompts';
import { Difficulty } from '@/lib/types';

export async function POST(req: NextRequest) {
  try {
    const { subtopic, module, difficulty = 'medium', previousQuestions = [] } = await req.json();

    if (!subtopic || !module) {
      return NextResponse.json({ error: 'subtopic and module are required' }, { status: 400 });
    }

    const prompt = buildQuestionPrompt(subtopic, module, difficulty as Difficulty, previousQuestions);
    const result = await geminiFlash.generateContent(prompt);
    const text = result.response.text().trim();

    // Strip possible markdown code fences
    const clean = text.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/i, '').trim();
    const parsed = JSON.parse(clean);

    return NextResponse.json({ question: parsed });
  } catch (err: unknown) {
    console.error('[generate-question]', err);

    // Detect Gemini rate-limit (429)
    const e = err as { status?: number; errorDetails?: { retryDelay?: string }[] };
    if (e?.status === 429) {
      // retryDelay comes as e.g. "49s"
      const retryDetail = e.errorDetails?.find((d) => d.retryDelay);
      const retryAfter = retryDetail?.retryDelay
        ? parseInt(retryDetail.retryDelay.replace('s', ''), 10)
        : 60;
      return NextResponse.json(
        { error: 'rate_limit', retryAfter },
        { status: 429 }
      );
    }

    return NextResponse.json({ error: 'Failed to generate question' }, { status: 500 });
  }
}
