import React, { useEffect, useRef, useState } from 'react';
import { Lang } from '../data/portfolioData';

interface ScrollManifestoProps {
  lang: Lang;
}

interface ManifestoToken {
  text: string;
  accent?: boolean;
}

const MANIFESTO_TOKENS: Record<Lang, ManifestoToken[]> = {
  en: [
    { text: 'Most' },
    { text: 'software' },
    { text: 'just' },
    { text: 'runs.' },
    { text: 'Great' },
    { text: 'software', accent: true },
    { text: 'thinks,' },
    { text: 'scales,' },
    { text: 'and' },
    { text: 'turns' },
    { text: 'complex' },
    { text: 'operations' },
    { text: 'into' },
    { text: 'effortless' },
    { text: 'clarity', accent: true },
    { text: '—' },
    { text: 'from' },
    { text: '.NET' },
    { text: 'ERP' },
    { text: 'engines' },
    { text: 'to' },
    { text: 'production' },
    { text: 'AI' },
    { text: 'agents.', accent: true },
  ],
  ar: [
    { text: 'معظم' },
    { text: 'البرمجيات' },
    { text: 'تعمل' },
    { text: 'فقط.' },
    { text: 'لكن' },
    { text: 'البرمجيات' },
    { text: 'العظيمة', accent: true },
    { text: 'تفكّر،' },
    { text: 'تتوسّع،' },
    { text: 'وتحوّل' },
    { text: 'أعقد' },
    { text: 'العمليات' },
    { text: 'إلى' },
    { text: 'تجربة' },
    { text: 'بسيطة' },
    { text: 'ومتقنة', accent: true },
    { text: '—' },
    { text: 'من' },
    { text: 'أنظمة' },
    { text: 'ERP' },
    { text: 'والمحاسبة' },
    { text: 'وحتى' },
    { text: 'وكلاء' },
    { text: 'الذكاء' },
    { text: 'الاصطناعي.', accent: true },
  ],
};

/**
 * Scroll-driven editorial manifesto whose words illuminate sequentially
 * from muted ink to crisp full brightness as you scroll through the section.
 */
const ScrollManifesto: React.FC<ScrollManifestoProps> = ({ lang }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0.2);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setProgress(1);
      return;
    }

    let rafId = 0;

    const update = () => {
      const el = sectionRef.current;
      if (el) {
        const rect = el.getBoundingClientRect();
        const vh = window.innerHeight || 800;
        // Start illuminating when top enters 85% of viewport; finish when top hits 22%
        const startY = vh * 0.88;
        const endY = vh * 0.2;
        const raw = (startY - rect.top) / (startY - endY + rect.height * 0.35);
        const clamped = Math.max(0.08, Math.min(1, raw));
        setProgress(clamped);
      }
      rafId = 0;
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const tokens = MANIFESTO_TOKENS[lang];
  const litCount = Math.round(progress * tokens.length);

  return (
    <section ref={sectionRef} className="manifesto-section" aria-label={lang === 'ar' ? 'فلسفة العمل' : 'Engineering philosophy'}>
      <div className="container">
        <div className="manifesto-eyebrow">
          {lang === 'ar' ? 'فلسفة الهندسة والتصميم' : 'ENGINEERING PHILOSOPHY'}
        </div>
        <p className="manifesto-text">
          {tokens.map((token, idx) => {
            const isLit = idx < litCount;
            return (
              <span
                key={`${lang}-${idx}`}
                className={`manifesto-word ${isLit ? 'is-lit' : ''} ${
                  token.accent ? 'is-accent' : ''
                }`}
              >
                {token.text}{' '}
              </span>
            );
          })}
        </p>
      </div>
    </section>
  );
};

export default ScrollManifesto;
