import React from 'react';
import { Link } from 'react-router-dom';
import { Droplet } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { BLOOD_GROUPS } from '../../data/mockDonors';
import { evaluateSmartAvailability } from '../../utils/donorUtils';

/**
 * Seamless infinite horizontal marquee showcasing blood groups and live availability.
 * Duplicate track is hidden from screen readers and keyboard focus.
 */
export function InfiniteMarquee({ donors = [] }) {
  const { t } = useLanguage();

  const items = BLOOD_GROUPS.map((group) => {
    const availableCount = donors.filter(
      (d) => d.blood_group === group && evaluateSmartAvailability(d).canDonate
    ).length;
    return { group, availableCount };
  });

  const renderChip = (item, key, isDuplicate = false) => (
    <Link
      key={key}
      to={`/donors?group=${encodeURIComponent(item.group)}`}
      tabIndex={isDuplicate ? -1 : undefined}
      aria-hidden={isDuplicate ? 'true' : undefined}
      className="inline-flex items-center gap-2.5 rounded-full border border-[#E5E7EB] bg-[#F9FAFB] px-4 py-1.5 text-xs font-semibold text-[#111827] transition-colors hover:border-[#DC2626]/50 hover:bg-[#FEF2F2] hover:text-[#DC2626]"
    >
      <Droplet className="h-3.5 w-3.5 fill-[#DC2626] text-[#DC2626]" />
      <span className="font-[var(--font-display)] font-extrabold text-[#DC2626]">
        {item.group}
      </span>
      <span className="text-[#6B7280]">
        {item.availableCount} {t('availableCountLabel')}
      </span>
    </Link>
  );

  return (
    <div dir="ltr" className="overflow-hidden border-y border-[#E5E7EB]/80 bg-white py-3.5">
      <div className="animate-marquee items-center gap-4">
        {items.map((item) => renderChip(item, `primary-${item.group}`, false))}
        <div aria-hidden="true" className="flex items-center gap-4">
          {items.map((item) => renderChip(item, `dup-${item.group}`, true))}
        </div>
      </div>
    </div>
  );
}
