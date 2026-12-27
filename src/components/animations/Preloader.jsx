import React, { useEffect, useState } from 'react';
import { Droplet } from 'lucide-react';

/**
 * Brief website preloader displayed on initial page load.
 */
export function Preloader() {
  const [visible, setVisible] = useState(true);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const fadeTimer = setTimeout(() => setFading(true), 650);
    const hideTimer = setTimeout(() => setVisible(false), 1000);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-white transition-opacity duration-350 ${
        fading ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      <div className="flex flex-col items-center gap-4">
        <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#DC2626] text-white shadow-lg animate-[var(--animate-pulse-soft)]">
          <Droplet className="h-8 w-8 fill-current" />
        </span>

        <div className="text-center">
          <p className="font-[var(--font-display)] text-2xl font-extrabold tracking-tight text-[#111827]">
            Life<span className="text-[#DC2626]">Drop</span>
          </p>
          <p className="mt-0.5 text-xs font-medium text-[#6B7280]">
            Blood Donor Availability Directory
          </p>
        </div>

        <div className="h-1 w-36 overflow-hidden rounded-full bg-[#FEF2F2]">
          <div className="h-full w-full origin-left bg-[#DC2626] animate-[fadeIn_0.6s_ease-out]" />
        </div>
      </div>
    </div>
  );
}
