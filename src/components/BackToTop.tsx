'use client';
import { type FocusEvent, useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { ArrowUp } from 'lucide-react';

const RING_RADIUS = 26;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

export default function BackToTop() {
  const [percent, setPercent] = useState(0);
  const sentinelRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<SVGCircleElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const html = document.documentElement;
    const supportsScrollState = CSS.supports('container-type', 'scroll-state');
    const supportsScrollTimeline = CSS.supports('animation-timeline', 'scroll()');
    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    let observer: IntersectionObserver | null = null;
    if (!supportsScrollState && sentinelRef.current) {
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            html.classList.toggle('is-scrolled', !entry.isIntersecting);
          }
        },
        { root: null }
      );
      observer.observe(sentinelRef.current);
    }

    let rafId = 0;
    const updateProgress = () => {
      rafId = 0;
      const scrollable = html.scrollHeight - window.innerHeight;
      const scrolled = window.scrollY;

      let ratio = 0;
      let nextPercent = 0;
      if (scrollable > 0 && scrolled > 0) {
        if (scrolled >= scrollable - 1) {
          ratio = 1;
          nextPercent = 100;
        } else {
          ratio = Math.min(1, Math.max(0, scrolled / scrollable));
          nextPercent = Math.min(100, Math.max(1, Math.round(ratio * 100)));
        }
      }

      setPercent(nextPercent);

      if (ringRef.current) {
        if (!supportsScrollTimeline || reducedMotionQuery.matches) {
          ringRef.current.style.strokeDashoffset = String(RING_CIRCUMFERENCE * (1 - ratio));
        } else {
          ringRef.current.style.strokeDashoffset = '';
        }
      }
    };

    const scheduleUpdate = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });
    reducedMotionQuery.addEventListener('change', scheduleUpdate);

    const resizeObserver = new ResizeObserver(scheduleUpdate);
    resizeObserver.observe(html);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      reducedMotionQuery.removeEventListener('change', scheduleUpdate);
      resizeObserver.disconnect();
      observer?.disconnect();
      html.classList.remove('is-scrolled');
    };
  }, [pathname]);

  const handleBlur = (e: FocusEvent<HTMLButtonElement>) => {
    if (!e.relatedTarget && window.scrollY <= 1) {
      document.getElementById('main')?.focus({ preventScroll: true });
    }
  };

  return (
    <>
      <div ref={sentinelRef} className="scroll-sentinel" aria-hidden="true" />
      <div className="back-to-top">
        <span className="back-to-top-pulse pointer-events-none absolute inset-0 rounded-full border-2 border-brand/60" aria-hidden="true" />
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0 })}
          onBlur={handleBlur}
          aria-label="Back to top"
          title="Back to top"
          className="back-to-top-btn group relative inline-flex h-14 w-14 cursor-pointer flex-col items-center justify-center gap-0.5 rounded-full bg-transparent text-fg backdrop-blur-sm transition-colors hover:text-hover"
        >
          <svg viewBox="0 0 56 56" className="pointer-events-none absolute inset-0 h-full w-full -rotate-90" aria-hidden="true">
            <circle cx="28" cy="28" r={RING_RADIUS} fill="none" strokeWidth="2.5" className="stroke-brand/25" />
            <circle
              ref={ringRef}
              cx="28"
              cy="28"
              r={RING_RADIUS}
              fill="none"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray={RING_CIRCUMFERENCE}
              className="back-to-top-ring stroke-brand transition-colors group-hover:stroke-hover"
            />
          </svg>
          <ArrowUp size={16} strokeWidth={2.25} className="shrink-0 text-brand transition-colors group-hover:text-hover" aria-hidden="true" />
          <span className="font-display text-[11px] font-bold leading-none tabular-nums" aria-hidden="true">
            {percent}%
          </span>
        </button>
      </div>
    </>
  );
}
