import React, { useState } from 'react';
import { CheckCircle2, Droplet, MapPin } from 'lucide-react';

/**
 * Custom brand-matched vector illustration with SVG morphing and 3D mouse parallax.
 */
export function BloodDonationIllustration() {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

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
        className="relative rounded-3xl bg-[#FFF1F2] p-6 sm:p-8 border border-[#D62839]/10 shadow-[var(--shadow-card)] transition-transform duration-200 ease-out"
        style={{
          transform: `rotateX(${tilt.y}deg) rotateY(${tilt.x}deg)`,
        }}
      >
        <svg
          viewBox="0 0 420 340"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-auto w-full"
          role="img"
          aria-label="Illustration of blood donor directory connection"
        >
          {/* Decorative background circles */}
          <circle cx="210" cy="170" r="132" fill="#FFFFFF" />
          <circle
            cx="210"
            cy="170"
            r="112"
            stroke="#D62839"
            strokeOpacity="0.14"
            strokeWidth="2"
            strokeDasharray="6 6"
          />

          {/* Connection arcs */}
          <path
            d="M84 128C122 92 162 84 210 96"
            stroke="#D62839"
            strokeOpacity="0.28"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            d="M210 246C262 254 304 236 334 198"
            stroke="#D62839"
            strokeOpacity="0.28"
            strokeWidth="2.5"
            strokeLinecap="round"
          />

          {/* Morphing Central Blood Drop */}
          <g className="animate-morph-drop">
            <path
              d="M210 66C210 66 146 142 146 188C146 223.346 174.654 252 210 252C245.346 252 274 223.346 274 188C274 142 210 66 210 66Z"
              fill="#D62839"
            />
            <path
              d="M174 186C174 166 188 140 198 124"
              stroke="#FFFFFF"
              strokeOpacity="0.35"
              strokeWidth="6"
              strokeLinecap="round"
            />
            <path
              d="M176 192H193L202 172L216 210L226 192H244"
              stroke="#FFFFFF"
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>

          <circle cx="96" cy="230" r="7" fill="#D62839" fillOpacity="0.22" />
          <circle cx="328" cy="108" r="9" fill="#D62839" fillOpacity="0.18" />
          <circle cx="308" cy="264" r="5" fill="#202431" fillOpacity="0.15" />
        </svg>

        {/* Floating Mini Card 1 */}
        <div
          className="absolute -left-2 top-6 sm:-left-5 flex items-center gap-2.5 rounded-2xl border border-[#E5E7EB] bg-white px-3.5 py-2.5 shadow-[var(--shadow-card-hover)] transition-transform duration-200"
          style={{ transform: `translate3d(${tilt.x * 1.1}px, ${tilt.y * -1.1}px, 0)` }}
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF1F2] font-[var(--font-display)] text-sm font-extrabold text-[#D62839]">
            O+
          </span>
          <div>
            <p className="text-xs font-bold text-[#202431]">Available Donor</p>
            <p className="flex items-center gap-1 text-[11px] text-[#777777]">
              <MapPin className="h-3 w-3 text-[#D62839]" />
              Austin, TX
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
            <p className="text-xs font-bold text-[#202431]">Verified Directory</p>
            <p className="flex items-center gap-1 text-[11px] text-[#777777]">
              <Droplet className="h-3 w-3 text-[#D62839]" />
              Updated Availability
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
