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
          className="block text-sm font-medium text-[#202431]"
        >
          {label}
          {required && <span className="ml-1 text-[#D62839]">*</span>}
        </label>
      )}

      <div className="relative">
        {LeftIcon && (
          <LeftIcon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#777777]" />
        )}

        <input
          id={inputId}
          required={required}
          className={`h-11 w-full rounded-xl border bg-white text-sm text-[#202431] placeholder:text-[#777777]/70 transition-all duration-200 focus:outline-none focus:ring-4 ${
            LeftIcon ? 'pl-10' : 'pl-3.5'
          } ${RightIcon ? 'pr-10' : 'pr-3.5'} ${
            error
              ? 'border-[#D62839] focus:border-[#D62839] focus:ring-[#D62839]/15'
              : 'border-[#E5E7EB] hover:border-[#D1D5DB] focus:border-[#D62839] focus:ring-[#D62839]/15'
          } ${className}`}
          {...props}
        />

        {RightIcon && (
          <RightIcon className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#777777]" />
        )}
      </div>

      {error ? (
        <p className="text-xs font-medium text-[#D62839]">{error}</p>
      ) : (
        helperText && <p className="text-xs text-[#777777]">{helperText}</p>
      )}
    </div>
  );
}
