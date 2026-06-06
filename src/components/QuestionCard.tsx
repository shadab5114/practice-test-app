'use client';
import { Question } from '@/lib/types';
import { CheckCircle, Circle, CheckSquare, Square } from 'lucide-react';
import MathText from './MathText';

interface Props {
  question: Question;
  selected: number[];
  revealed: boolean;
  onToggle: (idx: number) => void;
}

export default function QuestionCard({ question, selected, revealed, onToggle }: Props) {
  const isMultiple = question.type === 'multiple';

  function getOptionClass(idx: number): string {
    const isSelected = selected.includes(idx);
    const isCorrect = question.correctAnswers.includes(idx);

    if (!revealed) {
      return isSelected ? 'option-item selected' : 'option-item';
    }
    if (isCorrect) return 'option-item correct-revealed disabled';
    if (isSelected && !isCorrect) return 'option-item wrong-revealed disabled';
    return 'option-item neutral-revealed disabled';
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem' }}>
        <span className="question-type-badge">
          {isMultiple ? '☑ Multiple Select' : '○ Single Choice'}
        </span>
      </div>

      <p className="question-text">
          <MathText text={question.question} />
        </p>

      <div className="options-list">
        {question.options.map((opt, idx) => {
          const isSelected = selected.includes(idx);
          const isCorrect = question.correctAnswers.includes(idx);
          const letter = String.fromCharCode(65 + idx); // A, B, C, D

          let markerContent: React.ReactNode = letter;
          if (revealed) {
            if (isCorrect) markerContent = '✓';
            else if (isSelected) markerContent = '✗';
          } else if (isSelected) {
            markerContent = isMultiple ? <CheckSquare size={13} /> : <CheckCircle size={13} />;
          }

          return (
            <div
              key={idx}
              className={getOptionClass(idx)}
              onClick={() => !revealed && onToggle(idx)}
              role={isMultiple ? 'checkbox' : 'radio'}
              aria-checked={isSelected}
              aria-label={`Option ${letter}`}
              id={`option-${idx}`}
              style={{ cursor: revealed ? 'default' : 'pointer' }}
            >
              <div className="option-marker">{markerContent}</div>
              <span className="option-text"><MathText text={opt} /></span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
