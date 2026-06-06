import { Difficulty } from './types';

export function buildQuestionPrompt(
  subtopic: string,
  module: string,
  difficulty: Difficulty,
  previousQuestions: string[]
): string {
  const avoidClause =
    previousQuestions.length > 0
      ? `Avoid repeating these questions: ${previousQuestions.slice(-5).map((q, i) => `${i + 1}. "${q}"`).join('; ')}.`
      : '';

  return `You are an expert tutor for MTech and Data Science entrance exams.
Generate one exam-level question on the subtopic: "${subtopic}" (module: "${module}").
Difficulty: ${difficulty}.

Rules:
- Exactly 4 options labeled as strings (not A/B/C/D prefixed).
- Type must be "single" (one correct) or "multiple" (two or more correct).
- correctAnswers is an array of 0-indexed integers.
- explanation must be 3-5 sentences, covering why the correct answer is right and why the others are wrong.
- Use plain text. For math expressions use LaTeX notation wrapped in $...$ for inline or $$...$$ for block.
${avoidClause}

Respond ONLY with valid JSON, no markdown, no code fences:
{
  "question": "...",
  "type": "single" | "multiple",
  "options": ["...", "...", "...", "..."],
  "correctAnswers": [0],
  "explanation": "..."
}`;
}

export function buildChatSystemPrompt(
  subtopic: string,
  module: string,
  question: string,
  correctAnswer: string,
  explanation: string
): string {
  return `You are a concise, expert tutor helping a student prepare for MTech entrance exams.
Current topic: "${subtopic}" (module: "${module}").
The student just answered this question:
Q: ${question}
Correct Answer: ${correctAnswer}
Explanation: ${explanation}

Answer the student's follow-up questions clearly. Use examples and LaTeX math ($...$) where helpful. Keep responses concise (3-6 sentences max unless more depth is needed).`;
}
