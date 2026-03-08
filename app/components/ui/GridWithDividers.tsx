'use client';

import { ReactNode, CSSProperties, Children } from 'react';
import { VerticalDivider } from './Divider';

interface GridWithDividersProps {
  children: ReactNode;
  columns?: 2 | 3 | 4;
  gap?: string;
  dividerColor?: string;
  columnPadding?: string;
  className?: string;
}

export function GridWithDividers({
  children,
  columns = 3,
  gap = 'var(--ds-space-6)',
  dividerColor = 'var(--ds-fg-15)',
  columnPadding = 'var(--ds-space-4)',
  className = '',
}: GridWithDividersProps) {
  const childArray = Children.toArray(children);

  const containerStyles: CSSProperties = {
    display: 'flex',
    flexWrap: 'wrap',
  };

  const columnStyles: CSSProperties = {
    flex: `1 1 ${100 / columns}%`,
    minWidth: '280px',
    padding: `0 ${columnPadding}`,
  };

  const firstColumnStyles: CSSProperties = {
    ...columnStyles,
    paddingLeft: 0,
  };

  const lastColumnStyles: CSSProperties = {
    ...columnStyles,
    paddingRight: 0,
  };

  return (
    <div className={`ds-grid-with-dividers ${className}`} style={containerStyles}>
      {childArray.map((child, index) => {
        const isFirst = index === 0;
        const isLast = index === childArray.length - 1;
        const showDivider = !isLast && index < childArray.length - 1;

        const style = isFirst
          ? firstColumnStyles
          : isLast
          ? lastColumnStyles
          : columnStyles;

        return (
          <div key={index} style={{ display: 'flex', flex: style.flex, minWidth: style.minWidth }}>
            <div style={{ flex: 1, padding: style.padding, paddingLeft: isFirst ? 0 : columnPadding, paddingRight: isLast ? 0 : columnPadding }}>
              {child}
            </div>
            {showDivider && (
              <VerticalDivider color={dividerColor} />
            )}
          </div>
        );
      })}
    </div>
  );
}

export default GridWithDividers;
