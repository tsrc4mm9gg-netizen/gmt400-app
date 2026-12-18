'use client';
import { useEffect, useState } from 'react';

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    const frame = window.requestAnimationFrame(onScroll);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (visible) root.style.setProperty('--fab-stack-offset', '64px');
    else root.style.removeProperty('--fab-stack-offset');
    return () => { root.style.removeProperty('--fab-stack-offset'); };
  }, [visible]);

  if (!visible) return null;

  const scrollToTop = () => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'instant' : 'smooth' });
  };

  return (
    <button
      type="button"
      data-testid="back-to-top"
      onClick={scrollToTop}
      aria-label="Wróć na górę"
      title="Wróć na górę"
      style={{
        bottom: 'calc(16px + 46px + 18px + var(--tabbar-h, 0px) + env(safe-area-inset-bottom, 0px))',
      }}
      className="fixed right-4 z-40 flex h-12 w-12 items-center justify-center rounded-full border border-silver-500/50 bg-neutral-900/90 text-silver-300 shadow-lg backdrop-blur transition-colors motion-reduce:transition-none hover:border-silver-400 hover:bg-neutral-800 hover:text-white focus-visible:bg-neutral-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver-300"
    >
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 15l-6-6-6 6" />
      </svg>
    </button>
  );
}
