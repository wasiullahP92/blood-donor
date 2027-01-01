import React, { useState } from 'react';
import { CheckCircle2, Droplet, MapPin } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';
import { evaluateSmartAvailability } from '../../utils/donorUtils';

/**
 * Custom healthcare blood-bag & ECG pulse vector illustration with 3D mouse parallax.
 * Dynamically displays an available donor from the database, or Peshawar, Pakistan.
 */
export function BloodDonationIllustration() {
  const { donors } = useAppContext();
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const featured =
    donors.find((d) => evaluateSmartAvailability(d).canDonate) || null;
  const badgeGroup = featured?.blood_group || 'O+';
  const badgeCity = featured?.city || 'Peshawar, Pakistan';

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -10;
    setTilt({ x, y });
  };

  const resetTilt = () => setTilt({ x: 0, y: 0 });

  return (
    <div
      className="relative mx-auto w-full max-w-md lg:max-w-lg select-none perspective-1000"
      onMouseMove={handleMouseMove}
      onMouseLeave={resetTilt}
    >
      <div
        className="relative rounded-3xl bg-gradient-to-br from-[#DC2626] via-[#B91C1C] to-[#7F1D1D] p-6 sm:p-8 border border-[#DC2626]/20 shadow-[var(--shadow-card-hover)] transition-transform duration-200 ease-out"
        style={{
          transform: `rotateX(${tilt.y}deg) rotateY(${tilt.x}deg)`,
        }}
      >
        <svg
          viewBox="0 0 420 320"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-auto w-full"
          role="img"
          aria-label="Illustration of LifeDrop blood donor network"
        >
          {/* Subtle background glow */}
          <circle cx="235" cy="155" r="120" fill="#FFFFFF" fillOpacity="0.06" />
          <circle cx="145" cy="180" r="85" fill="#FFFFFF" fillOpacity="0.04" />

          {/* ECG Heartbeat Wave */}
          <path
            d="M16 250H108L128 212L148 278L168 232L184 250H265L282 222L298 268L312 250H404"
            stroke="#FCA5A5"
            strokeOpacity="0.45"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Floating Blood Drops */}
          <g className="animate-morph-drop">
            <path
              d="M96 96C96 96 76 120 76 134C76 145.046 84.954 154 96 154C107.046 154 116 145.046 116 134C116 120 96 96 96 96Z"
              fill="#FCA5A5"
              fillOpacity="0.7"
            />
            <path
              d="M336 136C336 136 322 153 322 163C322 170.732 328.268 177 336 177C343.732 177 350 170.732 350 163C350 153 336 136 336 136Z"
              fill="#FECACA"
              fillOpacity="0.6"
            />
          </g>

          {/* 3D-Styled Blood Bag */}
          <g transform="translate(135, 36) rotate(8 85 110)">
            {/* Top hanger port */}
            <rect x="66" y="0" width="38" height="22" rx="6" fill="#E5E7EB" />
            <rect x="78" y="6" width="14" height="8" rx="3" fill="#991B1B" />

            {/* Outer translucent bag */}
            <rect
              x="16"
              y="18"
              width="138"
              height="182"
              rx="26"
              fill="#F3F4F6"
              stroke="#FFFFFF"
              strokeWidth="4"
            />

            {/* Inner crimson blood fill */}
            <rect x="28" y="36" width="114" height="148" rx="18" fill="#DC2626" />
            <path
              d="M28 72C54 64 96 82 142 68V166C142 175.941 133.941 184 124 184H46C36.059 184 28 175.941 28 166V72Z"
              fill="#B91C1C"
            />

            {/* Medical Cross */}
            <rect x="77" y="88" width="16" height="48" rx="4" fill="#FFFFFF" />
            <rect x="61" y="104" width="48" height="16" rx="4" fill="#FFFFFF" />

            {/* Bag Gloss Highlight */}
            <path
              d="M42 52V156"
              stroke="#FFFFFF"
              strokeOpacity="0.32"
              strokeWidth="6"
              strokeLinecap="round"
            />

            {/* Bottom tube */}
            <path
              d="M85 200C85 224 72 238 42 242"
              stroke="#EF4444"
              strokeWidth="7"
              strokeLinecap="round"
            />
          </g>
        </svg>

        {/* Floating Mini Card 1 */}
        <div
          className="absolute -left-2 top-6 sm:-left-5 flex items-center gap-2.5 rounded-2xl border border-[#E5E7EB] bg-white px-3.5 py-2.5 shadow-[var(--shadow-card-hover)] transition-transform duration-200"
          style={{ transform: `translate3d(${tilt.x * 1.1}px, ${tilt.y * -1.1}px, 0)` }}
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FEF2F2] font-[var(--font-display)] text-sm font-extrabold text-[#DC2626]">
            {badgeGroup}
          </span>
          <div>
            <p className="text-xs font-bold text-[#111827]">Available Donor</p>
            <p className="flex items-center gap-1 text-[11px] text-[#6B7280]">
              <MapPin className="h-3 w-3 text-[#DC2626]" />
              {badgeCity}
            </p>
          </div>
        </div>

        {/* Floating Mini Card 2 */}
        <div
          className="absolute -right-2 bottom-6 sm:-right-5 flex items-center gap-2 rounded-2xl border border-[#E5E7EB] bg-white px-3.5 py-2.5 shadow-[var(--shadow-card-hover)] transition-transform duration-200"
          style={{ transform: `translate3d(${tilt.x * -1.1}px, ${tilt.y * 1.1}px, 0)` }}
        >
          <CheckCircle2 className="h-5 w-5 text-emerald-600" />
          <div>
            <p className="text-xs font-bold text-[#111827]">Verified Network</p>
            <p className="flex items-center gap-1 text-[11px] text-[#6B7280]">
              <Droplet className="h-3 w-3 text-[#DC2626]" />
              Live Availability
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
