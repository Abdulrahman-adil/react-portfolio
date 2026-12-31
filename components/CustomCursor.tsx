import React, { useEffect, useRef, useState } from 'react';

/**
 * Lusion & Hello Monday–inspired interactive cursor ring that morphs into
 * a contextual pill badge when hovering elements with `data-cursor="..."`.
 * Active only on fine-pointer (desktop mouse/trackpad) devices.
 */
const CustomCursor: React.FC = () => {
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string>('');
  const [isPressed, setIsPressed] = useState(false);
  const [isPointerHover, setIsPointerHover] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const isFine = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFine || reduced) return;

    let mx = -100;
    let my = -100;
    let rx = -100;
    let ry = -100;
    let rafId = 0;

    const tick = () => {
      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`;
      }
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mx}px, ${my}px, 0) translate(-50%, -50%)`;
      }

      if (Math.abs(mx - rx) > 0.2 || Math.abs(my - ry) > 0.2) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const onMove = (e: PointerEvent) => {
      mx = e.clientX;
      my = e.clientY;
      setVisible(true);

      const target = e.target as HTMLElement | null;
      const cursorEl = target?.closest<HTMLElement>('[data-cursor]');
      if (cursorEl) {
        setLabel(cursorEl.dataset.cursor || '');
        setIsPointerHover(true);
      } else {
        setLabel('');
        const interactive = target?.closest('a, button, input, select, textarea');
        setIsPointerHover(Boolean(interactive));
      }

      if (!rafId) rafId = window.requestAnimationFrame(tick);
    };

    const onDown = () => setIsPressed(true);
    const onUp = () => setIsPressed(false);
    const onLeave = () => {
      setVisible(false);
      setLabel('');
      setIsPointerHover(false);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  const hasLabel = label.length > 0;

  return (
    <>
      <div
        ref={ringRef}
        className={`custom-cursor-ring ${visible ? 'is-visible' : ''} ${
          hasLabel ? 'has-label' : ''
        } ${isPointerHover && !hasLabel ? 'is-hover' : ''} ${
          isPressed ? 'is-pressed' : ''
        }`}
        aria-hidden="true"
      >
        {hasLabel && <span className="custom-cursor-label">{label}</span>}
      </div>
      <div
        ref={dotRef}
        className={`custom-cursor-dot ${visible && !hasLabel ? 'is-visible' : ''} ${
          isPressed ? 'is-pressed' : ''
        }`}
        aria-hidden="true"
      />
    </>
  );
};

export default CustomCursor;
