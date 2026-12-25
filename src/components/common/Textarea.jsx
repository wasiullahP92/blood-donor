import React, { useId } from 'react';

/**
 * Reusable Textarea component for notes, addresses, or medical eligibility remarks.
 */
export function Textarea({
  label,
  error,
  helperText,
  rows = 4,
  className = '',
  id,
  required = false,
  ...props
}) {
  const generatedId = useId();
  const textareaId = id || generatedId;

  return (
    <div className="w-full space-y-1.5">
      {label && (
        <label
          htmlFor={textareaId}
          className="block text-sm font-medium text-[#202431]"
        >
          {label}
          {required && <span className="ml-1 text-[#D62839]">*</span>}
        </label>
      )}

      <textarea
        id={textareaId}
        rows={rows}
        required={required}
        className={`w-full rounded-xl border bg-white p-3.5 text-sm text-[#202431] placeholder:text-[#777777]/70 transition-all duration-200 focus:outline-none focus:ring-4 ${
          error
            ? 'border-[#D62839] focus:border-[#D62839] focus:ring-[#D62839]/15'
            : 'border-[#E5E7EB] hover:border-[#D1D5DB] focus:border-[#D62839] focus:ring-[#D62839]/15'
        } ${className}`}
        {...props}
      />

      {error ? (
        <p className="text-xs font-medium text-[#D62839]">{error}</p>
      ) : (
        helperText && <p className="text-xs text-[#777777]">{helperText}</p>
      )}
    </div>
  );
}
