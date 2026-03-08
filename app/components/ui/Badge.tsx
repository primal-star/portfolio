'use client';

import { ReactNode, CSSProperties } from 'react';

interface BadgeProps {
  children: ReactNode;
  variant?: 'default' | 'outline';
  className?: string;
}

export function Badge({
  children,
  variant = 'default',
  className = '',
}: BadgeProps) {
  const baseStyles: CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '6px 14px',
    borderRadius: 'var(--ds-radius-full)',
    fontFamily: 'var(--font-ubuntu)',
    fontWeight: 300,
    fontSize: '11px',
    letterSpacing: '0.12em',
    textTransform: 'uppercase',
  };

  const variantStyles: Record<string, CSSProperties> = {
    default: {
      background: 'var(--ds-fg-08)',
      color: 'rgba(255, 255, 255, 0.70)',
    },
    outline: {
      background: 'transparent',
      border: '1px solid var(--ds-fg-15)',
      color: 'var(--ds-fg-60)',
    },
  };

  const combinedStyles: CSSProperties = {
    ...baseStyles,
    ...variantStyles[variant],
  };

  return (
    <span className={`ds-badge ds-badge--${variant} ${className}`} style={combinedStyles}>
      {children}
    </span>
  );
}

export default Badge;
