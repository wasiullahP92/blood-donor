import React, { useEffect, useState } from 'react';

/**
 * Subtle custom cursor ring & dot for desktop pointer devices.
 * Automatically disabled on touch screens and reduced-motion preferences.
 */
export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) return;

    setEnabled(true);

    const onMove = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
      const target = e.target.closest('a, button, input, select, textarea, [role="button"]');
      setHovering(Boolean(target));
    };

    const onLeave = () => {
      setPos({ x: -100, y: -100 });
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      {/* Outer Ring */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[90] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#D62839]/45 transition-[width,height,background-color,transform] duration-150 ease-out"
        style={{
          transform: `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%)`,
          width: hovering ? '40px' : '26px',
          height: hovering ? '40px' : '26px',
          backgroundColor: hovering ? 'rgba(214, 40, 57, 0.08)' : 'transparent',
        }}
      />
      {/* Inner Dot */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[90] h-1.5 w-1.5 rounded-full bg-[#D62839]"
        style={{
          transform: `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%)`,
        }}
      />
    </>
  );
}
