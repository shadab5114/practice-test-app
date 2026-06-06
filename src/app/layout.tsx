import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/Navbar';

export const metadata: Metadata = {
  title: 'PrepAI — MTech Entrance Exam Practice',
  description: 'AI-powered practice test app for MTech entrance exams. Master Linear Algebra, Statistics, Optimization, Regression, and ML Algorithms with instant feedback.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="page-wrapper">
          <Navbar />
          <main style={{ flex: 1 }}>{children}</main>
        </div>
      </body>
    </html>
  );
}
