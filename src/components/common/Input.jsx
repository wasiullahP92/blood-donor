import React, { useId } from 'react';

/**
 * Reusable Input field with label, icon support, helper text, and error state.
 */
export function Input({
  label,
  error,
  helperText,
  leftIcon: LeftIcon,
  rightIcon: RightIcon,
  className = '',
  id,
  required = false,
  ...props
}) {
  const generatedId = useId();
  const inputId = id || generatedId;

  return (
    <div className="w-full space-y-1.5">
      {label && (
        <label
          htmlFor={inputId}
          className="block text-sm font-medium text-[#111827]"
        >
          {label}
          {required && <span className="ml-1 text-[#DC2626]">*</span>}
        </label>
      )}

      <div className="relative">
        {LeftIcon && (
          <LeftIcon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B7280]" />
        )}

        <input
          id={inputId}
          required={required}
          className={`h-11 w-full rounded-xl border bg-white text-sm text-[#111827] placeholder:text-[#6B7280]/70 transition-all duration-200 focus:outline-none focus:ring-4 ${
            LeftIcon ? 'pl-10' : 'pl-3.5'
          } ${RightIcon ? 'pr-10' : 'pr-3.5'} ${
            error
              ? 'border-[#DC2626] focus:border-[#DC2626] focus:ring-[#DC2626]/15'
              : 'border-[#E5E7EB] hover:border-[#D1D5DB] focus:border-[#DC2626] focus:ring-[#DC2626]/15'
          } ${className}`}
          {...props}
        />

        {RightIcon && (
          <RightIcon className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B7280]" />
        )}
      </div>

      {error ? (
        <p className="text-xs font-medium text-[#DC2626]">{error}</p>
      ) : (
        helperText && <p className="text-xs text-[#6B7280]">{helperText}</p>
      )}
    </div>
  );
}
