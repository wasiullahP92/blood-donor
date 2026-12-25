import React from 'react';
import { Loader2 } from 'lucide-react';

const variantClasses = {
  primary:
    'bg-[#D62839] text-white hover:bg-[#B81F2E] shadow-sm hover:shadow-md focus-visible:ring-[#D62839]/40',
  secondary:
    'bg-[#FFF1F2] text-[#D62839] hover:bg-[#FFE2E5] focus-visible:ring-[#D62839]/30',
  outline:
    'border border-[#E5E7EB] bg-white text-[#202431] hover:border-[#D62839]/40 hover:bg-[#FFF1F2]/50 focus-visible:ring-[#D62839]/25',
  ghost:
    'bg-transparent text-[#202431] hover:bg-[#F3F4F6] focus-visible:ring-[#202431]/20',
  dark:
    'bg-[#202431] text-white hover:bg-[#2F3547] shadow-sm focus-visible:ring-[#202431]/30',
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
