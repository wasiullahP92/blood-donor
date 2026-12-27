import React from 'react';

const cardVariants = {
  default: 'bg-white border border-[#E5E7EB]/85 shadow-[var(--shadow-card)]',
  interactive:
    'bg-white border border-[#E5E7EB]/85 shadow-[var(--shadow-card)] transition-all duration-200 ease-out hover:-translate-y-1 hover:shadow-[var(--shadow-card-hover)] hover:border-[#D62839]/30',
  tinted: 'bg-[#FFF1F2] border border-[#D62839]/15 shadow-xs',
  flat: 'bg-[#F8F9FB] border border-[#E5E7EB]/90',
};

/**
 * Reusable Card container with consistent radius, subtle shadows, and padding.
 */
export function Card({
  children,
  variant = 'default',
  padding = 'p-5 sm:p-6',
  className = '',
  ...props
}) {
  return (
    <div
      className={`rounded-2xl ${cardVariants[variant] || cardVariants.default} ${padding} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardHeader({ children, className = '' }) {
  return (
    <div className={`mb-4 flex items-start justify-between gap-3 ${className}`}>
      {children}
    </div>
  );
}

export function CardBody({ children, className = '' }) {
  return <div className={className}>{children}</div>;
}

export function CardFooter({ children, className = '' }) {
  return (
    <div
      className={`mt-5 flex items-center justify-between gap-3 border-t border-[#E5E7EB]/70 pt-4 ${className}`}
    >
      {children}
    </div>
  );
}
