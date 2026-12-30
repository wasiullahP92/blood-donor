import React, { useEffect, useState } from 'react';
import { Droplet } from 'lucide-react';

/**
 * Short splash preloader shown only once per browser session on initial load.
 */
export function Preloader() {
  const [visible, setVisible] = useState(() => {
    try {
      return !sessionStorage.getItem('lifedrop_splash_shown');
    } catch {
      return false;
    }
  });
  const [fading, setFading] = useState(false);

  useEffect(() => {
    if (!visible) return;
    try {
      sessionStorage.setItem('lifedrop_splash_shown', '1');
    } catch {
      // Ignore storage errors
    }

    const fadeTimer = setTimeout(() => setFading(true), 400);
    const hideTimer = setTimeout(() => setVisible(false), 680);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(hideTimer);
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-white transition-opacity duration-300 ${
        fading ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      <div className="flex flex-col items-center gap-3">
        <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#DC2626] text-white shadow-lg animate-[var(--animate-pulse-soft)]">
          <Droplet className="h-7 w-7 fill-current" />
        </span>

        <div className="text-center">
          <p className="font-[var(--font-display)] text-xl font-extrabold tracking-tight text-[#111827]">
            Life<span className="text-[#DC2626]">Drop</span>
          </p>
          <p className="mt-0.5 text-xs font-medium text-[#6B7280]">
            Every Drop Counts
          </p>
        </div>
      </div>
    </div>
  );
}
