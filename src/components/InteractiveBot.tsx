import React, { useEffect, useRef, useState } from 'react';

interface InteractiveBotProps {
  activeQuoteIndex?: number;
  onBotClick?: () => void;
  compact?: boolean;
  scrollProgress?: number;
  scrollVelocity?: number;
  externalLean?: number;
  badgeLabel?: string;
  showCaption?: boolean;
  captionText?: string;
}

export const InteractiveBot: React.FC<InteractiveBotProps> = ({
  activeQuoteIndex = 0,
  onBotClick,
  compact = false,
  scrollProgress = 0,
  scrollVelocity = 0,
  externalLean = 0,
  badgeLabel,
  showCaption = true,
  captionText = 'Interactive Companion · Follows Cursor & Scroll',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [isBlinking, setIsBlinking] = useState(false);
  const [isWaving, setIsWaving] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = Math.max(-1, Math.min(1, (e.clientX - cx) / 360));
      const dy = Math.max(-1, Math.min(1, (e.clientY - cy) / 360));
      setTilt({ x: dx, y: dy });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    const blinkTimer = setInterval(() => {
      setIsBlinking(true);
      setTimeout(() => setIsBlinking(false), 150);
    }, 4200);
    return () => clearInterval(blinkTimer);
  }, []);

  // Periodic friendly greeting wave
  useEffect(() => {
    const waveInterval = setInterval(() => {
      setIsWaving(true);
      setTimeout(() => setIsWaving(false), 1800);
    }, 8500);
    return () => clearInterval(waveInterval);
  }, []);

  const handleInteract = () => {
    setIsWaving(true);
    setTimeout(() => setIsWaving(false), 1600);
    if (onBotClick) onBotClick();
  };

  // Cursor + Scroll-linked body glide, scale, and directional lean
  const clampedVelocity = Math.max(-18, Math.min(18, scrollVelocity));
  const clampedExternalLean = Math.max(-16, Math.min(16, externalLean));

  const cursorGlideX = compact ? 0 : tilt.x * 34;
  const cursorGlideY = compact ? 0 : tilt.y * 16;

  const bodyTranslateY = (compact ? clampedVelocity * 0.45 : scrollProgress * 38) + cursorGlideY;
  const bodyScale = compact ? 0.56 : 1 + scrollProgress * 0.12;
  const bodyRotateZ = compact
    ? clampedExternalLean * 0.9 + clampedVelocity * -0.2
    : tilt.x * 7 + scrollProgress * -2.5;

  const headRotateY = tilt.x * 18 + (scrollProgress - 0.2) * 14;
  const headRotateX = -tilt.y * 12 - clampedVelocity * 0.4;
  const headTransform = `perspective(900px) rotateY(${headRotateY}deg) rotateX(${headRotateX}deg)`;
  const eyeTransform = `translate(${tilt.x * 8}px, ${
    tilt.y * 6 + clampedVelocity * 0.15
  }px) scaleY(${isBlinking ? 0.15 : 1})`;

  // Articulated arm angles combining cursor direction + scroll velocity
  const leftArmAngle = 10 + tilt.y * 12 + tilt.x * 10 - clampedVelocity * 1.1;
  const rightArmAngle = -10 - tilt.y * 12 + tilt.x * 10 + clampedVelocity * 1.1;
  const chestBadge = badgeLabel ?? `NODE 0${activeQuoteIndex + 1}`;

  return (
    <div
      ref={containerRef}
      onClick={onBotClick ? handleInteract : undefined}
      onMouseEnter={() => setIsWaving(true)}
      onMouseLeave={() => setIsWaving(false)}
      role={onBotClick ? 'button' : undefined}
      tabIndex={onBotClick ? 0 : undefined}
      onKeyDown={
        onBotClick
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleInteract();
              }
            }
          : undefined
      }
      aria-label="Interactive AI engineering companion — moves toward your cursor and reacts to scroll"
      className={`group relative flex flex-col items-center justify-center select-none rounded-2xl ${
        onBotClick ? 'cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40' : ''
      } ${compact ? 'p-1' : 'p-4'}`}
    >
      {/* Ambient studio radial pool */}
      {!compact && (
        <>
          <div
            style={{ transform: `translate3d(${cursorGlideX * 0.8}px, 0, 0)` }}
            className="pointer-events-none absolute bottom-3 h-10 w-44 rounded-full bg-black/90 blur-md transition-transform duration-150 ease-out"
          />
          <div className="pointer-events-none absolute top-6 h-48 w-48 rounded-full bg-white/[0.04] blur-3xl transition-opacity duration-300 group-hover:opacity-100" />
        </>
      )}

      {/* 3D-Shaded Bot Assembly driven by Cursor + Scroll */}
      <div
        style={{
          transform: `translate3d(${cursorGlideX}px, ${bodyTranslateY}px, 0) scale(${bodyScale}) rotate(${bodyRotateZ}deg)`,
        }}
        className="relative flex flex-col items-center transition-transform duration-150 ease-out will-change-transform"
      >
        {/* Head + Ear Cups */}
        <div
          style={{ transform: headTransform }}
          className="relative z-10 transition-transform duration-150 ease-out"
        >
          {/* Left & Right Ear Headphone Cups */}
          <div className="absolute top-1/2 -left-3.5 h-16 w-4 -translate-y-1/2 rounded-l-lg border border-white/15 bg-gradient-to-b from-zinc-600 via-zinc-800 to-zinc-950 shadow-lg" />
          <div className="absolute top-1/2 -right-3.5 h-16 w-4 -translate-y-1/2 rounded-r-lg border border-white/15 bg-gradient-to-b from-zinc-600 via-zinc-800 to-zinc-950 shadow-lg" />

          {/* Top Antenna / Sensor Bridge */}
          <div className="mx-auto mb-1 flex w-14 items-center justify-center">
            <div className="h-2 w-12 rounded-t-md border-t border-x border-white/20 bg-gradient-to-b from-zinc-600 to-zinc-800" />
          </div>

          {/* Outer Ceramic Shell */}
          <div className="relative flex h-36 w-40 items-center justify-center rounded-[26px] border border-white/20 bg-gradient-to-br from-zinc-300 via-zinc-500 to-zinc-800 p-2.5 shadow-[0_20px_50px_rgba(0,0,0,0.85)]">
            {/* Prismatic Spectrum Bezel */}
            <div className="relative flex h-full w-full items-center justify-center rounded-[18px] prismatic-visor-ring p-[4px] shadow-[0_0_24px_rgba(249,115,22,0.18)]">
              {/* Deep Glass Visor Screen */}
              <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-[14px] bg-[#070709] shadow-inner">
                <div
                  className="pointer-events-none absolute inset-0 opacity-20"
                  style={{
                    backgroundImage:
                      'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.06) 2px, rgba(255,255,255,0.06) 3px)',
                  }}
                />

                {/* Expressive Tracking Eyes */}
                <div
                  style={{ transform: eyeTransform }}
                  className="relative z-10 flex items-center gap-6 transition-transform duration-100 ease-out"
                >
                  <span className="h-5 w-4 rounded-[5px] bg-white shadow-[0_0_14px_rgba(255,255,255,0.85)]" />
                  <span className="h-5 w-4 rounded-[5px] bg-white shadow-[0_0_14px_rgba(255,255,255,0.85)]" />
                </div>

                {/* Subtle visor corner reflection */}
                <div className="pointer-events-none absolute -top-6 -left-6 h-20 w-24 rotate-12 bg-gradient-to-br from-white/15 to-transparent blur-sm" />
              </div>
            </div>
          </div>
        </div>

        {/* Neck Connector */}
        <div className="h-2.5 w-10 border-x border-white/15 bg-zinc-900" />

        {/* Torso + Articulated Shoulder, Arm & Hand Assemblies */}
        <div className="relative flex items-start justify-center">
          {/* Left Articulated Arm + Pincer Hand */}
          <div
            style={{ transform: `rotate(${leftArmAngle}deg)` }}
            className="mt-1 mr-1 origin-top transition-transform duration-200 ease-out"
          >
            <div className="bot-arm-idle-left origin-top flex flex-col items-center">
              <div className="h-3.5 w-3.5 rounded-full border border-white/25 bg-zinc-700 shadow-inner" />
              <div className="-mt-0.5 h-8 w-4.5 rounded-full border border-white/15 bg-gradient-to-b from-zinc-400 via-zinc-600 to-zinc-800 shadow-md" />
              <div className="-mt-1 flex flex-col items-center">
                <div className="h-2.5 w-2.5 rounded-full border border-white/20 bg-zinc-800" />
                <div className="-mt-0.5 h-6 w-4 rounded-full border border-white/15 bg-gradient-to-b from-zinc-500 to-zinc-800" />
                <div className="-mt-0.5 flex items-start justify-center gap-1">
                  <span className="h-3 w-1.5 rounded-b-full border border-white/20 bg-zinc-300 -rotate-12" />
                  <span className="h-3 w-1.5 rounded-b-full border border-white/20 bg-zinc-300 rotate-12" />
                </div>
              </div>
            </div>
          </div>

          {/* Ceramic Chest Chassis */}
          <div className="relative z-10 flex h-20 w-24 flex-col items-center justify-between rounded-2xl border border-white/20 bg-gradient-to-br from-zinc-300 via-zinc-500 to-zinc-800 p-2.5 shadow-xl">
            <div className="flex w-full items-center justify-between px-1">
              <span className="font-mono text-[9px] font-bold tracking-widest text-zinc-900">
                RK·AI
              </span>
              <span className="h-1.5 w-4 rounded-full bg-zinc-900/70" />
            </div>

            <div className="h-1 w-14 rounded-full prismatic-hairline opacity-90" />

            <div className="w-full truncate rounded-md bg-zinc-900/85 px-1.5 py-1 text-center font-mono text-[8px] tracking-wider text-zinc-200 tabular-nums">
              {chestBadge}
            </div>
          </div>

          {/* Right Articulated Arm + Waving Hand */}
          <div
            style={{
              transform: isWaving ? undefined : `rotate(${rightArmAngle}deg)`,
            }}
            className="mt-1 ml-1 origin-top transition-transform duration-200 ease-out"
          >
            <div
              className={`origin-top flex flex-col items-center ${
                isWaving ? 'bot-arm-wave' : 'bot-arm-idle-right'
              }`}
            >
              <div className="h-3.5 w-3.5 rounded-full border border-white/25 bg-zinc-700 shadow-inner" />
              <div className="-mt-0.5 h-8 w-4.5 rounded-full border border-white/15 bg-gradient-to-b from-zinc-400 via-zinc-600 to-zinc-800 shadow-md" />
              <div className="-mt-1 flex flex-col items-center">
                <div className="h-2.5 w-2.5 rounded-full border border-white/20 bg-zinc-800" />
                <div className="-mt-0.5 h-6 w-4 rounded-full border border-white/15 bg-gradient-to-b from-zinc-500 to-zinc-800" />
                <div className="-mt-0.5 flex items-start justify-center gap-1">
                  <span className="h-3 w-1.5 rounded-b-full border border-white/20 bg-zinc-300 -rotate-12" />
                  <span className="h-3 w-1.5 rounded-b-full border border-white/20 bg-zinc-300 rotate-12" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Legs */}
        <div className="mt-0.5 flex items-start justify-center gap-4">
          <div className="flex flex-col items-center">
            <div className="h-7 w-6 rounded-b-lg border border-white/15 bg-gradient-to-b from-zinc-600 to-zinc-900" />
            <div className="h-2.5 w-8 rounded-t-md rounded-b-sm border border-white/20 bg-zinc-800 shadow-md" />
          </div>
          <div className="flex flex-col items-center">
            <div className="h-7 w-6 rounded-b-lg border border-white/15 bg-gradient-to-b from-zinc-600 to-zinc-900" />
            <div className="h-2.5 w-8 rounded-t-md rounded-b-sm border border-white/20 bg-zinc-800 shadow-md" />
          </div>
        </div>
      </div>

      {showCaption && (
        <span className="mt-4 font-mono text-[10px] tracking-widest uppercase text-zinc-500 transition-colors group-hover:text-zinc-300">
          {captionText}
        </span>
      )}
    </div>
  );
};
