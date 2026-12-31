import React, { useEffect, useRef, useState } from 'react';
import { Eye, Heart } from 'lucide-react';
import { Lang } from '../data/portfolioData';

interface LiveEngagementBarProps {
  lang: Lang;
}

interface BurstParticle {
  id: number;
  dx: number;
  dy: number;
  rot: number;
  scale: number;
}

const API_URL = '/api/stats.php';

const LiveEngagementBar: React.FC<LiveEngagementBarProps> = ({ lang }) => {
  const [visits, setVisits] = useState<number | null>(null);
  const [likes, setLikes] = useState<number | null>(null);
  const [liked, setLiked] = useState<boolean>(() => {
    try {
      return localStorage.getItem('aa_portfolio_liked') === '1';
    } catch {
      return false;
    }
  });
  const [isPopping, setIsPopping] = useState(false);
  const [particles, setParticles] = useState<BurstParticle[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const initializedRef = useRef(false);
  const particleIdRef = useRef(0);

  useEffect(() => {
    if (initializedRef.current) return;
    initializedRef.current = true;

    const loadStats = async () => {
      let alreadyVisited = false;
      try {
        alreadyVisited = sessionStorage.getItem('aa_visit_counted') === '1';
      } catch {
        alreadyVisited = false;
      }

      try {
        const res = await fetch(
          alreadyVisited ? API_URL : `${API_URL}?action=visit`,
          {
            method: alreadyVisited ? 'GET' : 'POST',
            headers: { Accept: 'application/json' },
            cache: 'no-store',
          }
        );

        if (!res.ok) return;
        const data = await res.json();
        if (typeof data.visits === 'number') setVisits(data.visits);
        if (typeof data.likes === 'number') setLikes(data.likes);

        if (!alreadyVisited) {
          try {
            sessionStorage.setItem('aa_visit_counted', '1');
          } catch {
            // ignore storage restrictions
          }
        }
      } catch {
        // Fallback silently if offline
      }
    };

    loadStats();
  }, []);

  const spawnBurst = () => {
    const next: BurstParticle[] = Array.from({ length: 6 }, (_, idx) => {
      particleIdRef.current += 1;
      const spread = (idx - 2.5) * 14 + (Math.random() * 6 - 3);
      return {
        id: particleIdRef.current,
        dx: Math.round(spread),
        dy: -(38 + Math.round(Math.random() * 26)),
        rot: Math.round(Math.random() * 44 - 22),
        scale: Number((0.75 + Math.random() * 0.45).toFixed(2)),
      };
    });

    setParticles((prev) => [...prev, ...next]);
    window.setTimeout(() => {
      setParticles((prev) => prev.filter((p) => !next.some((n) => n.id === p.id)));
    }, 850);
  };

  const handleToggleLike = async () => {
    if (isSubmitting) return;
    const nextLiked = !liked;
    setLiked(nextLiked);
    setLikes((prev) => (prev === null ? (nextLiked ? 1 : 0) : Math.max(0, prev + (nextLiked ? 1 : -1))));

    try {
      localStorage.setItem('aa_portfolio_liked', nextLiked ? '1' : '0');
    } catch {
      // ignore storage errors
    }

    if (nextLiked) {
      setIsPopping(true);
      spawnBurst();
      window.setTimeout(() => setIsPopping(false), 460);
    }

    setIsSubmitting(true);
    try {
      const action = nextLiked ? 'like' : 'unlike';
      const res = await fetch(`${API_URL}?action=${action}`, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        cache: 'no-store',
      });
      if (res.ok) {
        const data = await res.json();
        if (typeof data.visits === 'number') setVisits(data.visits);
        if (typeof data.likes === 'number') setLikes(data.likes);
      }
    } catch {
      // Keep optimistic UI state on transient network error
    } finally {
      setIsSubmitting(false);
    }
  };

  const formatNum = (val: number | null) => {
    if (val === null) return '—';
    return val.toLocaleString('en-US');
  };

  return (
    <div
      id="live-engagement-bar"
      className="engagement-bar"
      aria-label={lang === 'ar' ? 'إحصائيات الزوار والإعجاب' : 'Live visitor counter and appreciation'}
    >
      <div
        className="engagement-stat"
        title={lang === 'ar' ? 'عدد زيارات الصفحة' : 'Total page visits'}
      >
        <span className="engagement-live-dot" aria-hidden="true" />
        <Eye size={15} className="engagement-eye" />
        <span id="visitor-count" className="engagement-num">
          {formatNum(visits)}
        </span>
        <span className="engagement-label">
          {lang === 'ar' ? 'زيارة' : 'visits'}
        </span>
      </div>

      <span className="engagement-divider" aria-hidden="true" />

      <button
        id="heart-like-btn"
        type="button"
        onClick={handleToggleLike}
        aria-pressed={liked}
        data-cursor={lang === 'ar' ? 'أعجبني' : 'LOVE'}
        className={`heart-btn ${liked ? 'is-liked' : ''} ${isPopping ? 'is-popping' : ''}`}
        title={
          liked
            ? lang === 'ar'
              ? 'شكراً لإعجابك!'
              : 'Thanks for the love!'
            : lang === 'ar'
              ? 'أعجبني الموقع'
              : 'Show appreciation'
        }
      >
        <span className="heart-icon-wrap">
          <Heart
            size={16}
            className="heart-svg"
            fill={liked ? 'currentColor' : 'none'}
          />
          {particles.map((p) => (
            <span
              key={p.id}
              className="heart-particle"
              style={
                {
                  '--dx': `${p.dx}px`,
                  '--dy': `${p.dy}px`,
                  '--rot': `${p.rot}deg`,
                  '--sc': p.scale,
                } as React.CSSProperties
              }
              aria-hidden="true"
            >
              ♥
            </span>
          ))}
        </span>
        <span id="heart-count" className="engagement-num">
          {formatNum(likes)}
        </span>
      </button>
    </div>
  );
};

export default LiveEngagementBar;
