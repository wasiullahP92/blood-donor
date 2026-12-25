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

        <select
          id={selectId}
          required={required}
          className={`h-11 w-full appearance-none rounded-xl border bg-white text-sm text-[#202431] transition-all duration-200 focus:outline-none focus:ring-4 ${
            LeftIcon ? 'pl-10' : 'pl-3.5'
          } pr-10 ${
            error
              ? 'border-[#D62839] focus:border-[#D62839] focus:ring-[#D62839]/15'
              : 'border-[#E5E7EB] hover:border-[#D1D5DB] focus:border-[#D62839] focus:ring-[#D62839]/15'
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

        <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#777777]" />
      </div>

      {error ? (
        <p className="text-xs font-medium text-[#D62839]">{error}</p>
      ) : (
        helperText && <p className="text-xs text-[#777777]">{helperText}</p>
      )}
    </div>
  );
}
