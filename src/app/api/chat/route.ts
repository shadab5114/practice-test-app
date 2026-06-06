import { NextRequest, NextResponse } from 'next/server';
import { geminiFlash } from '@/lib/gemini';
import { buildChatSystemPrompt } from '@/lib/prompts';
import { ChatMessage } from '@/lib/types';

export async function POST(req: NextRequest) {
  try {
    const { userMessage, subtopic, module, question, correctAnswer, explanation, chatHistory = [] } =
      await req.json();

    if (!userMessage || !subtopic) {
      return NextResponse.json({ error: 'userMessage and subtopic are required' }, { status: 400 });
    }

    const systemPrompt = buildChatSystemPrompt(subtopic, module, question, correctAnswer, explanation);

    // Build chat history for multi-turn
    const history = (chatHistory as ChatMessage[]).map((msg) => ({
      role: msg.role === 'user' ? 'user' : 'model',
      parts: [{ text: msg.content }],
    }));

    const chat = geminiFlash.startChat({
      systemInstruction: systemPrompt,
      history,
      generationConfig: { temperature: 0.7, maxOutputTokens: 512 },
    });

    const result = await chat.sendMessage(userMessage);
    const reply = result.response.text();

    return NextResponse.json({ reply });
  } catch (err) {
    console.error('[chat]', err);
    return NextResponse.json({ error: 'Failed to get response' }, { status: 500 });
  }
}
