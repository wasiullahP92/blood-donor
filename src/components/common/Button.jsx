import React from 'react';
import { Loader2 } from 'lucide-react';

const variantClasses = {
  primary:
    'bg-[#DC2626] text-white hover:bg-[#B91C1C] shadow-sm hover:shadow-md focus-visible:ring-[#DC2626]/35',
  secondary:
    'bg-[#FEF2F2] text-[#DC2626] hover:bg-[#FEE2E2] focus-visible:ring-[#DC2626]/25',
  outline:
    'border border-[#E5E7EB] bg-white text-[#111827] hover:border-[#DC2626]/40 hover:bg-[#FEF2F2]/60 focus-visible:ring-[#DC2626]/20',
  ghost:
    'bg-transparent text-[#111827] hover:bg-[#F3F4F6] focus-visible:ring-[#111827]/15',
  dark:
    'bg-[#111827] text-white hover:bg-[#1F2937] shadow-sm focus-visible:ring-[#111827]/30',
};

const sizeClasses = {
  sm: 'h-9 px-3.5 text-xs rounded-lg gap-1.5',
  md: 'h-11 px-5 text-sm rounded-xl gap-2',
  lg: 'h-12 px-6 text-base rounded-xl gap-2.5',
};

/**
 * Reusable Button component with variants, sizes, icon slots, and loading state.
 */
export function Button({
  children,
  variant = 'primary',
  size = 'md',
  type = 'button',
  fullWidth = false,
  loading = false,
  disabled = false,
  leftIcon: LeftIcon,
  rightIcon: RightIcon,
  className = '',
  ...props
}) {
  const isDisabled = disabled || loading;

  return (
    <button
      type={type}
      disabled={isDisabled}
      className={`inline-flex items-center justify-center font-semibold transition-all duration-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-4 disabled:pointer-events-none disabled:opacity-55 cursor-pointer ${
        variantClasses[variant] || variantClasses.primary
      } ${sizeClasses[size] || sizeClasses.md} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...props}
    >
      {loading ? (
        <Loader2 className="h-4 w-4 animate-spin" />
      ) : (
        LeftIcon && <LeftIcon className="h-4 w-4 shrink-0" />
      )}
      <span>{children}</span>
      {!loading && RightIcon && <RightIcon className="h-4 w-4 shrink-0" />}
    </button>
  );
}
