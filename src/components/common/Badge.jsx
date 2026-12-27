import React from 'react';

const badgeStyles = {
  primary: 'bg-[#FEF2F2] text-[#DC2626] border-[#DC2626]/15',
  solid: 'bg-[#DC2626] text-white border-[#DC2626]',
  success: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  warning: 'bg-amber-50 text-amber-700 border-amber-200',
  neutral: 'bg-[#F3F4F6] text-[#6B7280] border-[#E5E7EB]',
};

/**
 * Reusable Badge component for blood types, availability, and status tags.
 */
export function Badge({
  children,
  variant = 'primary',
  dot = false,
  className = '',
}) {
  const dotColor =
    variant === 'success'
      ? 'bg-emerald-500'
      : variant === 'warning'
        ? 'bg-amber-500'
        : variant === 'neutral'
          ? 'bg-[#6B7280]'
          : variant === 'solid'
            ? 'bg-white'
            : 'bg-[#DC2626]';

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${
        badgeStyles[variant] || badgeStyles.primary
      } ${className}`}
    >
      {dot && <span className={`h-1.5 w-1.5 rounded-full ${dotColor}`} />}
      {children}
    </span>
  );
}
