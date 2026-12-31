import React, { useEffect, useState } from 'react';
import { Lang } from '../data/portfolioData';

interface PreloaderCurtainProps {
  lang: Lang;
}

/**
 * Lusion-inspired crisp editorial preloader curtain (00% -> 100%)
 * with smooth upward wipe reveal. Skips automatically on reduced motion.
 */
const PreloaderCurtain: React.FC<PreloaderCurtainProps> = ({ lang }) => {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<'counting' | 'exiting' | 'done'>(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return 'done';
    }
    return 'counting';
  });

  useEffect(() => {
    if (phase === 'done') return;

    const start = performance.now();
    const duration = 900;
    let rafId = 0;

    const step = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / duration);
      // Ease-out cubic curve for refined kinetic acceleration -> crisp settle at 100
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));

      if (t < 1) {
        rafId = window.requestAnimationFrame(step);
      } else {
        window.setTimeout(() => setPhase('exiting'), 120);
        window.setTimeout(() => setPhase('done'), 780);
      }
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  if (phase === 'done') return null;

  return (
    <div
      className={`preloader-curtain ${phase === 'exiting' ? 'is-exiting' : ''}`}
      aria-hidden="true"
    >
      <div className="preloader-inner">
        <div className="preloader-brand">
          <span className="preloader-monogram">AA</span>
          <span className="preloader-name">
            {lang === 'ar' ? 'عبدالرحمن عادل' : 'ABDULRAHMAN ADEL'}
          </span>
        </div>

        <div className="preloader-meter">
          <div className="preloader-bar-track">
            <div
              className="preloader-bar-fill"
              style={{ transform: `scaleX(${progress / 100})` }}
            />
          </div>
          <div className="preloader-meta">
            <span>
              {lang === 'ar' ? 'هندسة برمجيات · ذكاء اصطناعي' : 'SOFTWARE & AI ENGINEERING'}
            </span>
            <span className="preloader-percent">
              {String(progress).padStart(2, '0')}%
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PreloaderCurtain;
