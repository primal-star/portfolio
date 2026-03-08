'use client';

import { forwardRef, SelectHTMLAttributes, CSSProperties } from 'react';

interface SelectOption {
  value: string;
  label: string;
}

interface SelectProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'children'> {
  label?: string;
  options: SelectOption[];
  placeholder?: string;
  error?: string;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ label, options, placeholder, error, className = '', style, ...props }, ref) => {
    const containerStyles: CSSProperties = {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--ds-space-1)',
      position: 'relative',
    };

    const labelStyles: CSSProperties = {
      fontFamily: 'var(--font-ubuntu)',
      fontWeight: 300,
      fontSize: '11px',
      letterSpacing: '0.12em',
      color: 'var(--ds-fg-30)',
      textTransform: 'uppercase',
    };

    const selectWrapperStyles: CSSProperties = {
      position: 'relative',
    };

    const selectStyles: CSSProperties = {
      width: '100%',
      padding: 'var(--ds-space-2) var(--ds-space-4) var(--ds-space-2) 0',
      background: 'transparent',
      border: 'none',
      borderBottom: '1px solid var(--ds-fg-15)',
      fontFamily: 'var(--font-ubuntu)',
      fontWeight: 300,
      fontSize: '16px',
      color: 'var(--ds-fg-100)',
      outline: 'none',
      appearance: 'none',
      cursor: 'pointer',
      transition: 'border-color var(--ds-duration) var(--ds-ease)',
      ...style,
    };

    const arrowStyles: CSSProperties = {
      position: 'absolute',
      right: 0,
      top: '50%',
      transform: 'translateY(-50%)',
      pointerEvents: 'none',
      color: 'var(--ds-fg-45)',
    };

    const errorStyles: CSSProperties = {
      fontFamily: 'var(--font-ubuntu)',
      fontWeight: 300,
      fontSize: '12px',
      color: '#ff6b6b',
      marginTop: '4px',
    };

    return (
      <div style={containerStyles}>
        {label && <label style={labelStyles}>{label}</label>}
        <div style={selectWrapperStyles}>
          <select
            ref={ref}
            className={`ds-select ${className}`}
            style={selectStyles}
            {...props}
          >
            {placeholder && (
              <option value="" disabled>
                {placeholder}
              </option>
            )}
            {options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <span style={arrowStyles}>
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path
                d="M3 4.5L6 7.5L9 4.5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </div>
        {error && <span style={errorStyles}>{error}</span>}
      </div>
    );
  }
);

Select.displayName = 'Select';

export default Select;
