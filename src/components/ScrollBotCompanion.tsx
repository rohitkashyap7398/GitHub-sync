import React, { useEffect, useRef, useState } from 'react';
import { InteractiveBot } from './InteractiveBot';

const SECTION_FLOW = [
  { id: 'top', badge: 'INTRO' },
  { id: 'capabilities', badge: 'BUILD' },
  { id: 'stack', badge: 'STACK' },
  { id: 'experience', badge: 'WORK' },
  { id: 'identity', badge: 'DEV ID' },
  { id: 'ai-market', badge: 'GRAPH' },
  { id: 'connect', badge: 'CONNECT' },
];

export const ScrollBotCompanion: React.FC = () => {
  const lastY = useRef(0);
  const targetPos = useRef({ x: 1080, y: 520 });
  const currentPos = useRef({ x: 1080, y: 520 });

  const [visible, setVisible] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [scrollVelocity, setScrollVelocity] = useState(0);
  const [renderPos, setRenderPos] = useState({ x: 1080, y: 520, leanX: 0 });

  // Track initial window size + cursor movement across the viewport
  useEffect(() => {
    const initX = Math.max(80, window.innerWidth - 150);
    const initY = Math.max(120, window.innerHeight - 190);
    targetPos.current = { x: initX, y: initY };
    currentPos.current = { x: initX, y: initY };
    setRenderPos({ x: initX, y: initY, leanX: 0 });

    const onMouseMove = (e: MouseEvent) => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      // Offset cleanly beside cursor so it travels with the pointer without ever blocking clicks
      const offsetX = e.clientX > vw * 0.72 ? -135 : 54;
      const offsetY = e.clientY > vh * 0.72 ? -155 : 22;

      const clampedX = Math.max(24, Math.min(vw - 140, e.clientX + offsetX));
      const clampedY = Math.max(76, Math.min(vh - 170, e.clientY + offsetY));
      targetPos.current = { x: clampedX, y: clampedY };
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMouseMove);
  }, []);

  // Smooth spring/lerp loop following the cursor
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let animId: number;
    const step = () => {
      const dx = targetPos.current.x - currentPos.current.x;
      const dy = targetPos.current.y - currentPos.current.y;

      if (prefersReduced) {
        currentPos.current.x = targetPos.current.x;
        currentPos.current.y = targetPos.current.y;
      } else {
        currentPos.current.x += dx * 0.085;
        currentPos.current.y += dy * 0.085;
      }

      if (Math.abs(dx) > 0.15 || Math.abs(dy) > 0.15) {
        setRenderPos({
          x: currentPos.current.x,
          y: currentPos.current.y,
          leanX: dx * 0.12,
        });
      } else {
        setRenderPos((prev) =>
          prev.leanX !== 0 ? { ...prev, leanX: 0 } : prev
        );
      }

      animId = window.requestAnimationFrame(step);
    };

    animId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(animId);
  }, []);

  // Track scroll progress & active section badge
  useEffect(() => {
    let rafId: number | null = null;
    let decayTimeout: ReturnType<typeof setTimeout> | null = null;

    const handleFrame = () => {
      const y = window.scrollY;
      const velocity = y - lastY.current;
      lastY.current = y;

      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      setScrollProgress(Math.max(0, Math.min(1, y / maxScroll)));
      setScrollVelocity(velocity);
      setVisible(y > 380);

      const mid = y + window.innerHeight * 0.35;
      let currentIdx = 0;
      SECTION_FLOW.forEach((sec, idx) => {
        const el = document.getElementById(sec.id);
        if (el && el.offsetTop <= mid) {
          currentIdx = idx;
        }
      });
      setActiveIndex(currentIdx);

      if (decayTimeout) clearTimeout(decayTimeout);
      decayTimeout = setTimeout(() => setScrollVelocity(0), 150);
      rafId = null;
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(handleFrame);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    handleFrame();

    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      if (decayTimeout) clearTimeout(decayTimeout);
    };
  }, []);

  const currentSection = SECTION_FLOW[activeIndex] ?? SECTION_FLOW[0];

  return (
    <div
      style={{
        transform: `translate3d(${renderPos.x}px, ${renderPos.y}px, 0)`,
        opacity: visible ? 1 : 0,
      }}
      className="pointer-events-none fixed top-0 left-0 z-30 hidden lg:block transition-opacity duration-300 ease-out will-change-transform"
    >
      <InteractiveBot
        compact
        showCaption={false}
        badgeLabel={currentSection.badge}
        scrollProgress={scrollProgress}
        scrollVelocity={scrollVelocity}
        externalLean={renderPos.leanX}
      />
    </div>
  );
};
