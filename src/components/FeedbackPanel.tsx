'use client';
import { Question } from '@/lib/types';
import { CheckCircle2, XCircle, Lightbulb } from 'lucide-react';
import MathText from './MathText';

interface Props {
  question: Question;
  selectedAnswers: number[];
  isCorrect: boolean;
}

export default function FeedbackPanel({ question, selectedAnswers, isCorrect }: Props) {
  const correctLabels = question.correctAnswers
    .map((i) => `${String.fromCharCode(65 + i)}) ${question.options[i]}`)
    .join(', ');

  return (
    <div className={`feedback-panel ${isCorrect ? 'correct' : 'incorrect'}`}>
      <div className={`feedback-header ${isCorrect ? 'correct' : 'incorrect'}`}>
        {isCorrect
          ? <><CheckCircle2 size={18} /> Correct!</>
          : <><XCircle size={18} /> Incorrect</>
        }
      </div>

      {!isCorrect && (
        <p style={{ fontSize: '0.85rem', marginBottom: '0.75rem', color: 'var(--text-secondary)' }}>
          <strong style={{ color: 'var(--success)' }}>Correct answer{question.correctAnswers.length > 1 ? 's' : ''}:</strong>{' '}
          <MathText text={correctLabels} />
        </p>
      )}

      <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-start' }}>
        <Lightbulb size={16} style={{ color: 'var(--warning)', marginTop: '3px', flexShrink: 0 }} />
        <p className="feedback-explanation">
          <MathText text={question.explanation} />
        </p>
      </div>
    </div>
  );
}
