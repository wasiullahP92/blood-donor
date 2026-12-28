import React, { useId } from 'react';
import { ChevronDown } from 'lucide-react';

/**
 * Reusable Select dropdown matching the Input field styling.
 */
export function Select({
  label,
  options = [],
  placeholder = 'Select an option',
  error,
  helperText,
  leftIcon: LeftIcon,
  className = '',
  id,
  required = false,
  ...props
}) {
  const generatedId = useId();
  const selectId = id || generatedId;

  return (
    <div className="w-full space-y-1.5">
      {label && (
        <label
          htmlFor={selectId}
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

        <select
          id={selectId}
          required={required}
          className={`h-11 w-full appearance-none rounded-xl border bg-white text-sm text-[#111827] transition-all duration-200 focus:outline-none focus:ring-4 ${
            LeftIcon ? 'pl-10' : 'pl-3.5'
          } pr-10 ${
            error
              ? 'border-[#DC2626] focus:border-[#DC2626] focus:ring-[#DC2626]/15'
              : 'border-[#E5E7EB] hover:border-[#D1D5DB] focus:border-[#DC2626] focus:ring-[#DC2626]/15'
          } ${className}`}
          {...props}
        >
          {placeholder && <option value="">{placeholder}</option>}
          {options.map((opt) => {
            const value = typeof opt === 'string' ? opt : opt.value;
            const text = typeof opt === 'string' ? opt : opt.label;
            return (
              <option key={value} value={value}>
                {text}
              </option>
            );
          })}
        </select>

        <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B7280]" />
      </div>

      {error ? (
        <p className="text-xs font-medium text-[#DC2626]">{error}</p>
      ) : (
        helperText && <p className="text-xs text-[#6B7280]">{helperText}</p>
      )}
    </div>
  );
}
