'use client';
import { useState, useRef, useEffect } from 'react';
import { ChatMessage, Question } from '@/lib/types';
import { Send, Bot } from 'lucide-react';
import MathText from './MathText';

interface Props {
  question: Question;
  subtopic: string;
  module: string;
}

export default function ChatBox({ question, subtopic, module }: Props) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'assistant',
      content: `Hi! I'm your AI tutor. Ask me anything about this question or the underlying concepts — I'm here to help you understand deeply.`,
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  async function send() {
    const text = input.trim();
    if (!text || loading) return;

    const userMsg: ChatMessage = { role: 'user', content: text };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userMessage: text,
          subtopic,
          module,
          question: question.question,
          correctAnswer: question.correctAnswers
            .map((i) => `${String.fromCharCode(65 + i)}) ${question.options[i]}`)
            .join(', '),
          explanation: question.explanation,
          chatHistory: messages.slice(1), // exclude initial greeting
        }),
      });
      const data = await res.json();
      setMessages((prev) => [...prev, { role: 'assistant', content: data.reply || 'Sorry, I could not respond.' }]);
    } catch {
      setMessages((prev) => [...prev, { role: 'assistant', content: 'Network error. Please try again.' }]);
    } finally {
      setLoading(false);
    }
  }

  function handleKey(e: React.KeyboardEvent) {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); }
  }

  return (
    <div className="chatbox">
      <div className="chatbox-header">
        <Bot size={15} />
        Ask a follow-up question
      </div>

      <div className="chatbox-messages">
        {messages.map((msg, i) => (
          <div key={i} className={`chat-bubble ${msg.role}`}>
            <MathText text={msg.content} />
          </div>
        ))}
        {loading && <div className="chat-bubble assistant typing">Thinking…</div>}
        <div ref={bottomRef} />
      </div>

      <div className="chatbox-input-row">
        <input
          id="chat-input"
          className="chatbox-input"
          placeholder="Ask about the concept, method, or intuition…"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKey}
          disabled={loading}
        />
        <button
          id="chat-send-btn"
          className="btn btn-primary"
          onClick={send}
          disabled={loading || !input.trim()}
          style={{ padding: '0.6rem 0.9rem' }}
        >
          <Send size={15} />
        </button>
      </div>
    </div>
  );
}
