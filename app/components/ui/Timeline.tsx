'use client';

import { CSSProperties, ReactNode } from 'react';

interface TimelineItem {
  year: string;
  title: string;
  company?: string;
  description?: string;
}

interface TimelineProps {
  items: TimelineItem[];
  className?: string;
}

export function Timeline({ items, className = '' }: TimelineProps) {
  return (
    <>
      <TimelineHorizontal items={items} className={className} />
      <TimelineVertical items={items} className={className} />
    </>
  );
}

function TimelineHorizontal({ items, className = '' }: TimelineProps) {
  const containerStyles: CSSProperties = {
    overflowX: 'auto',
    overflowY: 'hidden',
    padding: 'var(--ds-space-5) 0',
    scrollbarWidth: 'thin',
    scrollbarColor: 'rgba(255, 255, 255, 0.2) transparent',
  };

  const trackStyles: CSSProperties = {
    display: 'flex',
    minWidth: 'max-content',
    position: 'relative',
    padding: '60px var(--ds-space-5)',
  };

  const lineStyles: CSSProperties = {
    position: 'absolute',
    top: '60px',
    left: 0,
    right: 0,
    height: '1px',
    background: 'var(--ds-fg-15)',
  };

  const itemStyles: CSSProperties = {
    flex: '0 0 280px',
    position: 'relative',
    paddingTop: '30px',
    paddingRight: 'var(--ds-space-5)',
  };

  const dotStyles: CSSProperties = {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '12px',
    height: '12px',
    borderRadius: '50%',
    background: 'rgba(255, 255, 255, 0.25)',
    border: '2px solid rgba(255, 255, 255, 0.50)',
    transform: 'translateY(-50%)',
  };

  const yearStyles: CSSProperties = {
    fontFamily: 'var(--font-ubuntu)',
    fontWeight: 300,
    fontSize: '11px',
    letterSpacing: '0.15em',
    color: 'var(--ds-fg-30)',
    textTransform: 'uppercase',
    marginBottom: 'var(--ds-space-2)',
  };

  const titleStyles: CSSProperties = {
    fontFamily: 'var(--font-sora)',
    fontWeight: 600,
    fontSize: 'clamp(16px, 1.3vw, 20px)',
    color: 'var(--ds-fg-100)',
    margin: 0,
    marginBottom: 'var(--ds-space-1)',
  };

  const companyStyles: CSSProperties = {
    fontFamily: 'var(--font-ubuntu)',
    fontWeight: 400,
    fontSize: '14px',
    color: 'var(--ds-fg-60)',
    marginBottom: 'var(--ds-space-2)',
  };

  const descriptionStyles: CSSProperties = {
    fontFamily: 'var(--font-ubuntu)',
    fontWeight: 300,
    fontSize: '14px',
    lineHeight: 1.7,
    color: 'var(--ds-fg-45)',
    margin: 0,
    maxWidth: '240px',
  };

  return (
    <div className={`ds-timeline ds-timeline--horizontal ${className}`} style={containerStyles}>
      <div style={trackStyles}>
        <div style={lineStyles} />
        {items.map((item, index) => (
          <div key={index} style={itemStyles}>
            <div style={dotStyles} />
            <span style={yearStyles}>{item.year}</span>
            <h4 style={titleStyles}>{item.title}</h4>
            {item.company && <span style={companyStyles}>{item.company}</span>}
            {item.description && <p style={descriptionStyles}>{item.description}</p>}
          </div>
        ))}
      </div>
    </div>
  );
}

function TimelineVertical({ items, className = '' }: TimelineProps) {
  const containerStyles: CSSProperties = {
    position: 'relative',
    paddingLeft: 'var(--ds-space-4)',
  };

  const lineStyles: CSSProperties = {
    position: 'absolute',
    top: 0,
    left: '5px',
    width: '1px',
    height: '100%',
    background: 'var(--ds-fg-15)',
  };

  const itemStyles: CSSProperties = {
    position: 'relative',
    paddingBottom: 'var(--ds-space-6)',
    paddingLeft: 'var(--ds-space-2)',
  };

  const dotStyles: CSSProperties = {
    position: 'absolute',
    left: '-27px',
    top: '4px',
    width: '12px',
    height: '12px',
    borderRadius: '50%',
    background: 'rgba(255, 255, 255, 0.25)',
    border: '2px solid rgba(255, 255, 255, 0.50)',
  };

  const yearStyles: CSSProperties = {
    fontFamily: 'var(--font-ubuntu)',
    fontWeight: 300,
    fontSize: '11px',
    letterSpacing: '0.15em',
    color: 'var(--ds-fg-30)',
    textTransform: 'uppercase',
    marginBottom: 'var(--ds-space-2)',
    display: 'block',
  };

  const titleStyles: CSSProperties = {
    fontFamily: 'var(--font-sora)',
    fontWeight: 600,
    fontSize: '18px',
    color: 'var(--ds-fg-100)',
    margin: 0,
    marginBottom: 'var(--ds-space-1)',
  };

  const companyStyles: CSSProperties = {
    fontFamily: 'var(--font-ubuntu)',
    fontWeight: 400,
    fontSize: '14px',
    color: 'var(--ds-fg-60)',
    display: 'block',
    marginBottom: 'var(--ds-space-2)',
  };

  const descriptionStyles: CSSProperties = {
    fontFamily: 'var(--font-ubuntu)',
    fontWeight: 300,
    fontSize: '14px',
    lineHeight: 1.7,
    color: 'var(--ds-fg-45)',
    margin: 0,
  };

  return (
    <div className={`ds-timeline ds-timeline--vertical ${className}`} style={containerStyles}>
      <div style={lineStyles} />
      {items.map((item, index) => (
        <div key={index} style={itemStyles}>
          <div style={dotStyles} />
          <span style={yearStyles}>{item.year}</span>
          <h4 style={titleStyles}>{item.title}</h4>
          {item.company && <span style={companyStyles}>{item.company}</span>}
          {item.description && <p style={descriptionStyles}>{item.description}</p>}
        </div>
      ))}
    </div>
  );
}

export default Timeline;
