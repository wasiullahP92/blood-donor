import React from 'react';

const headingSizes = {
  h1: 'text-3xl sm:text-4xl lg:text-[3rem] font-extrabold tracking-tight leading-[1.12]',
  h2: 'text-2xl sm:text-3xl font-bold tracking-tight leading-[1.2]',
  h3: 'text-xl sm:text-2xl font-bold tracking-tight leading-snug',
  h4: 'text-base sm:text-lg font-semibold leading-snug',
};

/**
 * Reusable Heading component for consistent display typography.
 */
export function Heading({ as = 'h2', size, className = '', children, ...props }) {
  const Tag = as;
  const resolvedSize = size || as;

  return (
    <Tag
      className={`font-[var(--font-display)] text-[#111827] ${
        headingSizes[resolvedSize] || headingSizes.h2
      } ${className}`}
      {...props}
    >
      {children}
    </Tag>
  );
}

const textVariants = {
  lead: 'text-[15px] sm:text-lg text-[#4B5563] leading-relaxed',
  body: 'text-sm sm:text-base text-[#111827] leading-relaxed',
  muted: 'text-sm text-[#6B7280] leading-relaxed',
  caption: 'text-xs text-[#6B7280] leading-normal',
};

/**
 * Reusable Text component for body copy, captions, and muted descriptions.
 */
export function Text({ as = 'p', variant = 'body', className = '', children, ...props }) {
  const Tag = as;

  return (
    <Tag
      className={`${textVariants[variant] || textVariants.body} ${className}`}
      {...props}
    >
      {children}
    </Tag>
  );
}

/**
 * Small uppercase/pill label used above section headings.
 */
export function Eyebrow({ className = '', children, icon: Icon }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border border-[#DC2626]/15 bg-[#FEF2F2] px-3 py-1 text-xs font-semibold tracking-wide text-[#DC2626] uppercase ${className}`}
    >
      {Icon && <Icon className="h-3.5 w-3.5" aria-hidden="true" />}
      {children}
    </span>
  );
}
