import { ReactNode } from 'react';
import Navbar from './Navbar';
import FloatingButtons from './FloatingButtons';

type Props = { children: ReactNode };

export default function Shell({ children }: Props) {
  return (
    <div className="min-h-screen relative overflow-hidden text-slate-900">
      {/* Animated background (sponge-inspired, not a copyrighted character) */}
      <div className="sponge-bg" aria-hidden="true" />

      <Navbar />

      <main className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 py-10">
        {children}
      </main>

      <FloatingButtons />

      <footer className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 pb-10">
        <div className="rounded-2xl bg-white/60 backdrop-blur border border-white/30 shadow-soft px-5 py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <p className="text-sm text-slate-600">
            © {new Date().getFullYear()} SpongeBiz. All rights reserved.
          </p>
          <p className="text-sm text-slate-600">
            Built with React + TypeScript + Tailwind.
          </p>
        </div>
      </footer>
    </div>
  );
}
