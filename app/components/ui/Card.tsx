'use client';

import { ReactNode, CSSProperties } from 'react';
import Button, { PlayIcon } from './Button';

interface FeatureCardProps {
  visual?: ReactNode;
  visualHeight?: number | string;
  title: string;
  subtitle?: string;
  description?: string;
  buttonText?: string;
  onButtonClick?: () => void;
  className?: string;
}

export function FeatureCard({
  visual,
  visualHeight = 280,
  title,
  subtitle,
  description,
  buttonText = 'Learn more',
  onButtonClick,
  className = '',
}: FeatureCardProps) {
  const containerStyles: CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    gap: 'var(--ds-space-3)',
  };

  const visualAreaStyles: CSSProperties = {
    position: 'relative',
    height: typeof visualHeight === 'number' ? `${visualHeight}px` : visualHeight,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'transparent',
  };

  const buttonWrapperStyles: CSSProperties = {
    position: 'absolute',
    bottom: 'var(--ds-space-4)',
    left: '50%',
    transform: 'translateX(-50%)',
  };

  const textAreaStyles: CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    gap: 'var(--ds-space-1)',
  };

  const titleStyles: CSSProperties = {
    fontFamily: 'var(--font-sora)',
    fontWeight: 600,
    fontSize: 'clamp(18px, 1.5vw, 24px)',
    color: 'var(--ds-fg-100)',
    margin: 0,
    display: 'flex',
    alignItems: 'center',
    gap: 'var(--ds-space-1)',
  };

  const subtitleStyles: CSSProperties = {
    fontFamily: 'var(--font-ubuntu)',
    fontWeight: 300,
    fontSize: 'clamp(13px, 1vw, 15px)',
    color: 'var(--ds-fg-45)',
  };

  const descriptionStyles: CSSProperties = {
    fontFamily: 'var(--font-ubuntu)',
    fontWeight: 300,
    fontSize: 'clamp(13px, 1vw, 15px)',
    lineHeight: 1.7,
    color: 'var(--ds-fg-60)',
    marginTop: 'var(--ds-space-1)',
  };

  return (
    <div className={`ds-feature-card ${className}`} style={containerStyles}>
      <div style={visualAreaStyles}>
        {visual}
        {buttonText && (
          <div style={buttonWrapperStyles}>
            <Button
              variant="primary"
              icon={<PlayIcon />}
              onClick={onButtonClick}
            >
              {buttonText}
            </Button>
          </div>
        )}
      </div>
      <div style={textAreaStyles}>
        <h3 style={titleStyles}>
          {title}
          {subtitle && <span style={subtitleStyles}> — {subtitle}</span>}
        </h3>
        {description && <p style={descriptionStyles}>{description}</p>}
      </div>
    </div>
  );
}

interface InfoCardProps {
  title?: string;
  description?: string;
  icon?: ReactNode;
  children?: ReactNode;
  className?: string;
}

export function InfoCard({
  title,
  description,
  icon,
  children,
  className = '',
}: InfoCardProps) {
  const containerStyles: CSSProperties = {
    padding: 'var(--ds-space-4)',
    background: 'transparent',
    border: '1px solid var(--ds-fg-08)',
    borderRadius: 'var(--ds-radius-lg)',
    transition: 'all var(--ds-duration) var(--ds-ease)',
  };

  const iconStyles: CSSProperties = {
    width: '44px',
    height: '44px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 'var(--ds-radius-md)',
    background: 'var(--ds-fg-04)',
    border: '1px solid var(--ds-fg-08)',
    color: 'var(--ds-fg-60)',
    marginBottom: 'var(--ds-space-3)',
  };

  const titleStyles: CSSProperties = {
    fontFamily: 'var(--font-sora)',
    fontWeight: 600,
    fontSize: 'clamp(16px, 1.3vw, 20px)',
    color: 'var(--ds-fg-100)',
    margin: 0,
    marginBottom: 'var(--ds-space-2)',
  };

  const descriptionStyles: CSSProperties = {
    fontFamily: 'var(--font-ubuntu)',
    fontWeight: 300,
    fontSize: 'clamp(14px, 1.1vw, 16px)',
    lineHeight: 1.7,
    color: 'var(--ds-fg-60)',
    margin: 0,
  };

  return (
    <div className={`ds-info-card ${className}`} style={containerStyles}>
      {icon && <div style={iconStyles}>{icon}</div>}
      {title && <h4 style={titleStyles}>{title}</h4>}
      {description && <p style={descriptionStyles}>{description}</p>}
      {children}
    </div>
  );
}

// Abstract visual placeholder for feature cards
export function AbstractVisual({ variant = 1 }: { variant?: 1 | 2 | 3 }) {
  const colors = {
    1: ['#4a4a4a', '#2a2a2a', '#1a1a1a'],
    2: ['#3a3a5a', '#2a2a3a', '#1a1a2a'],
    3: ['#5a4a3a', '#3a2a2a', '#2a1a1a'],
  };

  const gradientId = `abstract-gradient-${variant}`;
  const [c1, c2, c3] = colors[variant];

  return (
    <svg
      width="100%"
      height="100%"
      viewBox="0 0 400 280"
      preserveAspectRatio="xMidYMid slice"
      style={{ position: 'absolute', inset: 0 }}
    >
      <defs>
        <radialGradient id={gradientId} cx="50%" cy="50%" r="70%">
          <stop offset="0%" stopColor={c1} />
          <stop offset="50%" stopColor={c2} />
          <stop offset="100%" stopColor={c3} />
        </radialGradient>
      </defs>
      <rect width="400" height="280" fill={`url(#${gradientId})`} />
      <circle cx="200" cy="140" r="80" fill="rgba(255,255,255,0.03)" />
      <circle cx="200" cy="140" r="120" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
    </svg>
  );
}
