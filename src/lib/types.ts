export type QuestionType = 'single' | 'multiple';
export type Difficulty = 'easy' | 'medium' | 'hard';

export interface Question {
  id: string;
  question: string;
  type: QuestionType;
  options: string[];
  correctAnswers: number[]; // indices
  explanation: string;
  topic: string;
  subtopic: string;
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

export interface SubTopic {
  id: string;
  label: string;
}

export interface WeekModule {
  week: number;
  title: string;
  icon: string;
  color: string;
  subtopics: SubTopic[];
}

export interface SessionStats {
  total: number;
  correct: number;
  incorrect: number;
}
