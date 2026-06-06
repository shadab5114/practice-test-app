'use client';
import { useState } from 'react';
import Link from 'next/link';
import { WEEK_MODULES } from '@/lib/topics';
import { ChevronDown, Sparkles, Target, BookOpen } from 'lucide-react';

export default function HomePage() {
  const [openWeek, setOpenWeek] = useState<number | null>(1);

  return (
    <div className="container">
      {/* Hero */}
      <div className="home-hero">
        <div className="home-hero-badge">
          <Sparkles size={12} />
          AI-Powered Practice
        </div>
        <h1>Ace Your MTech Entrance</h1>
        <p>
          Generate unlimited practice questions on any topic, get instant AI feedback,
          and deepen your understanding through guided conversation.
        </p>

        <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', flexWrap: 'wrap', marginBottom: '0.5rem' }}>
          {[
            { icon: <Target size={16} />, label: '6 Modules' },
            { icon: <BookOpen size={16} />, label: '22 Sub-topics' },
            { icon: <Sparkles size={16} />, label: 'Gemini AI' },
          ].map((item, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
              <span style={{ color: 'var(--accent-light)' }}>{item.icon}</span>
              {item.label}
            </div>
          ))}
        </div>
      </div>

      {/* Week Cards */}
      <div className="weeks-grid">
        {WEEK_MODULES.map((mod) => {
          const isOpen = openWeek === mod.week;
          return (
            <div
              key={mod.week}
              className={`week-card${isOpen ? ' open' : ''}`}
            >
              <div
                className="week-card-header"
                onClick={() => setOpenWeek(isOpen ? null : mod.week)}
                role="button"
                aria-expanded={isOpen}
                id={`week-${mod.week}-header`}
                style={{ borderLeft: `3px solid ${mod.color}` }}
              >
                <div className="week-icon" style={{ background: `${mod.color}20`, color: mod.color }}>
                  {mod.icon}
                </div>
                <div className="week-meta">
                  <div className="week-label">Week {mod.week}</div>
                  <div className="week-title">{mod.title}</div>
                </div>
                <ChevronDown className="week-chevron" size={18} />
              </div>

              <div className="week-subtopics">
                {mod.subtopics.map((sub) => (
                  <Link
                    key={sub.id}
                    href={`/quiz/${sub.id}`}
                    className="subtopic-item"
                    id={`subtopic-${sub.id}`}
                  >
                    <div className="subtopic-dot" style={{ background: mod.color }} />
                    {sub.label}
                  </Link>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
