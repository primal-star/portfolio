'use client';

import { forwardRef, InputHTMLAttributes, TextareaHTMLAttributes, CSSProperties } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, className = '', style, ...props }, ref) => {
    const containerStyles: CSSProperties = {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--ds-space-1)',
    };

    const labelStyles: CSSProperties = {
      fontFamily: 'var(--font-ubuntu)',
      fontWeight: 300,
      fontSize: '11px',
      letterSpacing: '0.12em',
      color: 'var(--ds-fg-30)',
      textTransform: 'uppercase',
    };

    const inputStyles: CSSProperties = {
      width: '100%',
      padding: 'var(--ds-space-2) 0',
      background: 'transparent',
      border: 'none',
      borderBottom: '1px solid var(--ds-fg-15)',
      fontFamily: 'var(--font-ubuntu)',
      fontWeight: 300,
      fontSize: '16px',
      color: 'var(--ds-fg-100)',
      outline: 'none',
      transition: 'border-color var(--ds-duration) var(--ds-ease)',
      ...style,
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
        <input
          ref={ref}
          className={`ds-input ${className}`}
          style={inputStyles}
          {...props}
        />
        {error && <span style={errorStyles}>{error}</span>}
      </div>
    );
  }
);

Input.displayName = 'Input';

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, error, className = '', style, ...props }, ref) => {
    const containerStyles: CSSProperties = {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--ds-space-1)',
    };

    const labelStyles: CSSProperties = {
      fontFamily: 'var(--font-ubuntu)',
      fontWeight: 300,
      fontSize: '11px',
      letterSpacing: '0.12em',
      color: 'var(--ds-fg-30)',
      textTransform: 'uppercase',
    };

    const textareaStyles: CSSProperties = {
      width: '100%',
      padding: 'var(--ds-space-2)',
      background: 'transparent',
      border: '1px solid var(--ds-fg-15)',
      borderRadius: 'var(--ds-radius-sm)',
      fontFamily: 'var(--font-ubuntu)',
      fontWeight: 300,
      fontSize: '16px',
      color: 'var(--ds-fg-100)',
      outline: 'none',
      resize: 'vertical',
      minHeight: '120px',
      transition: 'border-color var(--ds-duration) var(--ds-ease)',
      ...style,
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
        <textarea
          ref={ref}
          className={`ds-textarea ${className}`}
          style={textareaStyles}
          {...props}
        />
        {error && <span style={errorStyles}>{error}</span>}
      </div>
    );
  }
);

Textarea.displayName = 'Textarea';

export default Input;
