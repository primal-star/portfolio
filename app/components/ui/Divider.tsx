'use client';

import { CSSProperties } from 'react';

interface DividerProps {
  orientation?: 'horizontal' | 'vertical';
  spacing?: number | string;
  color?: string;
  thickness?: number;
  className?: string;
}

export function Divider({
  orientation = 'horizontal',
  spacing,
  color = 'var(--ds-fg-15)',
  thickness = 1,
  className = '',
}: DividerProps) {
  const isHorizontal = orientation === 'horizontal';

  const styles: CSSProperties = isHorizontal
    ? {
        width: '100%',
        height: `${thickness}px`,
        background: color,
        margin: spacing ? `${spacing} 0` : undefined,
      }
    : {
        width: `${thickness}px`,
        height: '100%',
        background: color,
        margin: spacing ? `0 ${spacing}` : undefined,
        flexShrink: 0,
      };

  return (
    <div
      className={`ds-divider ds-divider--${orientation} ${className}`}
      style={styles}
      role="separator"
      aria-orientation={orientation}
    />
  );
}

// Convenience components
export function HorizontalDivider(props: Omit<DividerProps, 'orientation'>) {
  return <Divider orientation="horizontal" {...props} />;
}

export function VerticalDivider(props: Omit<DividerProps, 'orientation'>) {
  return <Divider orientation="vertical" {...props} />;
}

export default Divider;
