'use client';

import { forwardRef, ButtonHTMLAttributes, ReactNode } from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'icon' | 'icon-square';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: ReactNode;
  iconPosition?: 'left' | 'right';
  children?: ReactNode;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'primary',
      size = 'md',
      icon,
      iconPosition = 'left',
      children,
      className = '',
      style,
      ...props
    },
    ref
  ) => {
    const baseStyles: React.CSSProperties = {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '8px',
      fontFamily: 'var(--font-ubuntu)',
      fontWeight: 400,
      cursor: 'pointer',
      transition: 'all var(--ds-duration) var(--ds-ease)',
      border: 'none',
      outline: 'none',
      textDecoration: 'none',
    };

    const variantStyles: Record<ButtonVariant, React.CSSProperties> = {
      primary: {
        border: '1px solid rgba(255, 255, 255, 0.25)',
        background: 'transparent',
        color: 'rgba(255, 255, 255, 0.75)',
        borderRadius: 'var(--ds-radius-full)',
      },
      secondary: {
        border: '1px solid rgba(255, 255, 255, 0.25)',
        background: 'transparent',
        color: 'rgba(255, 255, 255, 0.75)',
        borderRadius: 'var(--ds-radius-sm)',
      },
      ghost: {
        border: 'none',
        background: 'transparent',
        color: 'var(--ds-fg-60)',
      },
      icon: {
        border: '1px solid rgba(255, 255, 255, 0.18)',
        background: 'transparent',
        color: 'var(--ds-fg-45)',
        borderRadius: '50%',
      },
      'icon-square': {
        border: '1px solid rgba(255, 255, 255, 0.18)',
        background: 'transparent',
        color: 'var(--ds-fg-45)',
        borderRadius: 'var(--ds-radius-sm)',
      },
    };

    const sizeStyles: Record<ButtonVariant, Record<ButtonSize, React.CSSProperties>> = {
      primary: {
        sm: { padding: '10px 20px', fontSize: '13px' },
        md: { padding: '14px 28px', fontSize: '14px' },
        lg: { padding: '18px 36px', fontSize: '16px' },
      },
      secondary: {
        sm: { padding: '10px 20px', fontSize: '13px' },
        md: { padding: '14px 28px', fontSize: '14px' },
        lg: { padding: '18px 36px', fontSize: '16px' },
      },
      ghost: {
        sm: { padding: '8px 12px', fontSize: '13px' },
        md: { padding: '10px 16px', fontSize: '14px' },
        lg: { padding: '12px 20px', fontSize: '16px' },
      },
      icon: {
        sm: { width: '32px', height: '32px', padding: '0' },
        md: { width: '40px', height: '40px', padding: '0' },
        lg: { width: '48px', height: '48px', padding: '0' },
      },
      'icon-square': {
        sm: { width: '32px', height: '32px', padding: '0' },
        md: { width: '40px', height: '40px', padding: '0' },
        lg: { width: '48px', height: '48px', padding: '0' },
      },
    };

    const combinedStyles: React.CSSProperties = {
      ...baseStyles,
      ...variantStyles[variant],
      ...sizeStyles[variant][size],
      ...style,
    };

    return (
      <button
        ref={ref}
        className={`ds-button ds-button--${variant} ds-button--${size} ${className}`}
        style={combinedStyles}
        {...props}
      >
        {icon && iconPosition === 'left' && <span className="ds-button__icon">{icon}</span>}
        {children}
        {icon && iconPosition === 'right' && <span className="ds-button__icon">{icon}</span>}
      </button>
    );
  }
);

Button.displayName = 'Button';

// Play icon component for feature cards
export const PlayIcon = ({ size = 12 }: { size?: number }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 12 12"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M2.5 1.5L10 6L2.5 10.5V1.5Z"
      fill="currentColor"
    />
  </svg>
);

export default Button;
