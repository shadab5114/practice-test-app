'use client';
import { useState, useEffect, useCallback, useRef } from 'react';
import { use } from 'react';
import Link from 'next/link';
import { getSubtopicById } from '@/lib/topics';
import { Question, Difficulty, SessionStats } from '@/lib/types';
import QuestionCard from '@/components/QuestionCard';
import FeedbackPanel from '@/components/FeedbackPanel';
import ChatBox from '@/components/ChatBox';
import ProgressBar from '@/components/ProgressBar';
import { ChevronRight, RefreshCw, Home, Zap, Clock } from 'lucide-react';

type Phase = 'loading' | 'question' | 'revealed' | 'error' | 'rate_limited';

export default function QuizPage({ params }: { params: Promise<{ topic: string }> }) {
  const { topic } = use(params);
  const meta = getSubtopicById(topic);

  const [difficulty, setDifficulty] = useState<Difficulty>('medium');
  const [phase, setPhase] = useState<Phase>('loading');
  const [question, setQuestion] = useState<Question | null>(null);
  const [selected, setSelected] = useState<number[]>([]);
  const [isCorrect, setIsCorrect] = useState(false);
  const [previousQuestions, setPreviousQuestions] = useState<string[]>([]);
  const [showChat, setShowChat] = useState(false);
  const [questionNum, setQuestionNum] = useState(1);
  const [stats, setStats] = useState<SessionStats>({ total: 0, correct: 0, incorrect: 0 });
  const [countdown, setCountdown] = useState(0);
  const [errorMsg, setErrorMsg] = useState('');
  const countdownRef = useRef<ReturnType<typeof setInterval> | null>(null);
  // Stable ref so the countdown timer can call fetchQuestion without stale closure
  const fetchRef = useRef<(diff: Difficulty) => Promise<void>>(async () => {});
  // Guard: ensure initial fetch fires exactly once
  const hasInitialized = useRef(false);

  const fetchQuestion = useCallback(async (diff: Difficulty) => {
    if (!meta) return;
    setPhase('loading');
    setSelected([]);
    setShowChat(false);
    setErrorMsg('');

    try {
      const res = await fetch('/api/generate-question', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          subtopic: meta.subtopic,
          module: meta.module,
          difficulty: diff,
          previousQuestions,
        }),
      });

      const data = await res.json();

      if (res.status === 429 && data.error === 'rate_limit') {
        // Add 10s buffer on top of server's suggested delay
        const seconds: number = (data.retryAfter ?? 60) + 10;
        setCountdown(seconds);
        setPhase('rate_limited');
        if (countdownRef.current) clearInterval(countdownRef.current);
        let remaining = seconds;
        countdownRef.current = setInterval(() => {
          remaining -= 1;
          setCountdown(remaining);
          if (remaining <= 0) {
            clearInterval(countdownRef.current!);
            // Do NOT auto-retry — let user click the button to avoid loop
          }
        }, 1000);
        return;
      }

      if (!res.ok) {
        setErrorMsg(data.error || 'Unknown error');
        setPhase('error');
        return;
      }

      const q: Question = {
        ...data.question,
        id: crypto.randomUUID(),
        topic: meta.module,
        subtopic: meta.subtopic,
      };
      setQuestion(q);
      setPhase('question');
    } catch {
      setErrorMsg('Network error — check your connection.');
      setPhase('error');
    }
  }, [meta, previousQuestions]);

  // Keep fetchRef current so countdown timer always calls the latest version
  useEffect(() => { fetchRef.current = fetchQuestion; }, [fetchQuestion]);

  // Initial fetch — fires once on mount
  useEffect(() => {
    if (hasInitialized.current) return;
    hasInitialized.current = true;
    fetchQuestion(difficulty);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function toggleOption(idx: number) {
    if (phase !== 'question') return;
    if (question?.type === 'single') {
      setSelected([idx]);
    } else {
      setSelected((prev) =>
        prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
      );
    }
  }

  function submitAnswer() {
    if (!question || selected.length === 0) return;

    const correct =
      selected.length === question.correctAnswers.length &&
      selected.every((i) => question.correctAnswers.includes(i));

    setIsCorrect(correct);
    setPhase('revealed');
    setStats((prev) => ({
      total: prev.total + 1,
      correct: prev.correct + (correct ? 1 : 0),
      incorrect: prev.incorrect + (correct ? 0 : 1),
    }));
    setPreviousQuestions((prev) => [...prev, question.question]);
  }

  function nextQuestion() {
    setQuestionNum((n) => n + 1);
    fetchQuestion(difficulty);
  }

  function changeDifficulty(d: Difficulty) {
    setDifficulty(d);
    setQuestionNum(1);
    setStats({ total: 0, correct: 0, incorrect: 0 });
    setPreviousQuestions([]);
    fetchQuestion(d);
  }

  if (!meta) {
    return (
      <div className="container" style={{ padding: '4rem 1rem', textAlign: 'center' }}>
        <h2 style={{ color: 'var(--error)' }}>Topic not found</h2>
        <Link href="/" className="btn btn-primary" style={{ display: 'inline-flex', marginTop: '1rem' }}>
          <Home size={16} /> Back to Home
        </Link>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="quiz-layout">

        {/* Top bar */}
        <div>
          <div className="quiz-top-bar">
            <div className="quiz-breadcrumb">
              <Link href="/" id="breadcrumb-home">Home</Link>
              <ChevronRight size={12} />
              <span style={{ color: 'var(--text-secondary)' }}>{meta.module}</span>
              <ChevronRight size={12} />
              <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{meta.subtopic}</span>
            </div>

            {/* Difficulty selector */}
            <div className="difficulty-selector">
              {(['easy', 'medium', 'hard'] as Difficulty[]).map((d) => (
                <button
                  key={d}
                  id={`difficulty-${d}`}
                  className={`difficulty-btn${difficulty === d ? ` active-${d}` : ''}`}
                  onClick={() => changeDifficulty(d)}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>

          <div style={{ marginTop: '0.8rem' }}>
            <ProgressBar stats={stats} questionNum={questionNum} />
          </div>
        </div>

        {/* Question card */}
        <div className="question-card">
          {phase === 'loading' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div className="skeleton" style={{ height: '20px', width: '120px' }} />
              <div className="skeleton" style={{ height: '60px' }} />
              {[1,2,3,4].map(i => (
                <div key={i} className="skeleton" style={{ height: '52px' }} />
              ))}
            </div>
          )}

          {phase === 'error' && (
            <div style={{ textAlign: 'center', padding: '2rem' }}>
              <p style={{ color: 'var(--error)', marginBottom: '0.5rem', fontWeight: 600 }}>Something went wrong</p>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '1.2rem' }}>
                {errorMsg || 'Unable to generate question. Check your API key.'}
              </p>
              <button id="retry-btn" className="btn btn-secondary" onClick={() => fetchQuestion(difficulty)}>
                <RefreshCw size={15} /> Retry
              </button>
            </div>
          )}

          {phase === 'rate_limited' && (
            <div style={{ textAlign: 'center', padding: '2rem' }}>
              <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>⏳</div>
              <p style={{ color: 'var(--warning)', fontWeight: 700, fontSize: '1rem', marginBottom: '0.4rem' }}>
                Rate limit reached
              </p>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', marginBottom: '1.2rem' }}>
                {countdown > 0
                  ? 'Too many requests. Please wait...'
                  : 'Ready! Click below to load your question.'}
              </p>

              {countdown > 0 ? (
                <div style={{
                  display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
                  background: 'rgba(245,158,11,0.1)', border: '1px solid rgba(245,158,11,0.3)',
                  borderRadius: '99px', padding: '0.5rem 1.2rem',
                  color: 'var(--warning)', fontWeight: 700, fontSize: '1.4rem'
                }}>
                  <Clock size={18} /> {countdown}s
                </div>
              ) : (
                <button
                  id="load-question-btn"
                  className="btn btn-primary"
                  onClick={() => fetchQuestion(difficulty)}
                >
                  <Zap size={15} /> Load Question
                </button>
              )}
            </div>
          )}

          {question && (phase === 'question' || phase === 'revealed') && (
            <>
              <QuestionCard
                question={question}
                selected={selected}
                revealed={phase === 'revealed'}
                onToggle={toggleOption}
              />

              <div className="question-actions">
                {phase === 'question' && (
                  <button
                    id="submit-btn"
                    className="btn btn-primary"
                    onClick={submitAnswer}
                    disabled={selected.length === 0}
                  >
                    <Zap size={15} /> Submit Answer
                  </button>
                )}

                {phase === 'revealed' && (
                  <button
                    id="next-question-btn"
                    className="btn btn-success"
                    onClick={nextQuestion}
                  >
                    Next Question <ChevronRight size={16} />
                  </button>
                )}
              </div>
            </>
          )}
        </div>

        {/* Feedback */}
        {phase === 'revealed' && question && (
          <FeedbackPanel
            question={question}
            selectedAnswers={selected}
            isCorrect={isCorrect}
          />
        )}

        {/* Chat toggle */}
        {phase === 'revealed' && question && (
          <div>
            {!showChat && (
              <button
                id="open-chat-btn"
                className="btn btn-secondary"
                onClick={() => setShowChat(true)}
                style={{ width: '100%', justifyContent: 'center' }}
              >
                💬 Ask a follow-up question
              </button>
            )}
            {showChat && (
              <ChatBox
                question={question}
                subtopic={meta.subtopic}
                module={meta.module}
              />
            )}
          </div>
        )}

      </div>
    </div>
  );
}
