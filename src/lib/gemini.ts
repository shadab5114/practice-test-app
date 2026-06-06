import { GoogleGenerativeAI } from '@google/generative-ai';

const apiKey = process.env.GEMINI_API_KEY;

if (!apiKey) {
  console.warn('GEMINI_API_KEY is not set. Add it to .env.local');
}

export const genAI = new GoogleGenerativeAI(apiKey || '');

export const geminiFlash = genAI.getGenerativeModel({
  model: 'gemini-3.1-flash-lite',
  generationConfig: {
    temperature: 0.8,
    topP: 0.95,
    maxOutputTokens: 8192,
  },
});
