import React from 'react';
import { Link } from 'react-router-dom';
import { Droplet } from 'lucide-react';
import { BLOOD_GROUPS } from '../../data/mockDonors';

/**
 * Seamless infinite horizontal marquee showcasing blood groups and availability.
 */
export function InfiniteMarquee({ donors = [] }) {
  const items = BLOOD_GROUPS.map((group) => {
    const availableCount = donors.filter(
      (d) => d.blood_group === group && d.availability
    ).length;
    return { group, availableCount };
  });

  // Duplicate list for seamless loop
  const track = [...items, ...items];

  return (
    <div className="overflow-hidden border-y border-[#E5E7EB]/80 bg-white py-3.5">
      <div className="animate-marquee items-center gap-4">
        {track.map((item, idx) => (
          <Link
            key={`${item.group}-${idx}`}
            to={`/donors?group=${encodeURIComponent(item.group)}`}
            className="inline-flex items-center gap-2.5 rounded-full border border-[#E5E7EB] bg-[#F8F9FB] px-4 py-1.5 text-xs font-semibold text-[#202431] transition-colors hover:border-[#D62839]/50 hover:bg-[#FFF1F2] hover:text-[#D62839]"
          >
            <Droplet className="h-3.5 w-3.5 fill-[#D62839] text-[#D62839]" />
            <span className="font-[var(--font-display)] font-extrabold text-[#D62839]">
              {item.group}
            </span>
            <span className="text-[#777777]">
              {item.availableCount} available
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
