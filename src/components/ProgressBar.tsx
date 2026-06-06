'use client';
import { SessionStats } from '@/lib/types';

interface Props {
  stats: SessionStats;
  questionNum: number;
}

export default function ProgressBar({ stats, questionNum }: Props) {
  const accuracy = stats.total > 0 ? Math.round((stats.correct / stats.total) * 100) : 0;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
          Question #{questionNum}
        </span>
        <div className="stats-row">
          <span className="stat-chip total">📋 {stats.total} answered</span>
          <span className="stat-chip correct">✓ {stats.correct}</span>
          <span className="stat-chip incorrect">✗ {stats.incorrect}</span>
          {stats.total > 0 && (
            <span className="stat-chip" style={{ color: 'var(--accent-light)', borderColor: 'rgba(108,99,255,0.3)' }}>
              {accuracy}% accuracy
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
