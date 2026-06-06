'use client';
import Link from 'next/link';
import { Brain } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="container navbar-inner">
        <Link href="/" className="navbar-brand">
          <div className="navbar-brand-icon">
            <Brain size={18} color="#fff" />
          </div>
          <span>PrepAI</span>
          <span className="navbar-tagline">MTech Entrance</span>
        </Link>
      </div>
    </nav>
  );
}
