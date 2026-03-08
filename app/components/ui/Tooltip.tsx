'use client';

import { useState, ReactNode, CSSProperties, useRef, useEffect } from 'react';

type TooltipPosition = 'top' | 'bottom' | 'left' | 'right';

interface TooltipProps {
  content: string;
  position?: TooltipPosition;
  children: ReactNode;
  className?: string;
}

export function Tooltip({
  content,
  position = 'top',
  children,
  className = '',
}: TooltipProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [coords, setCoords] = useState({ top: 0, left: 0 });
  const triggerRef = useRef<HTMLDivElement>(null);
  const tooltipRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isVisible && triggerRef.current && tooltipRef.current) {
      const triggerRect = triggerRef.current.getBoundingClientRect();
      const tooltipRect = tooltipRef.current.getBoundingClientRect();

      let top = 0;
      let left = 0;

      switch (position) {
        case 'top':
          top = triggerRect.top - tooltipRect.height - 8;
          left = triggerRect.left + (triggerRect.width - tooltipRect.width) / 2;
          break;
        case 'bottom':
          top = triggerRect.bottom + 8;
          left = triggerRect.left + (triggerRect.width - tooltipRect.width) / 2;
          break;
        case 'left':
          top = triggerRect.top + (triggerRect.height - tooltipRect.height) / 2;
          left = triggerRect.left - tooltipRect.width - 8;
          break;
        case 'right':
          top = triggerRect.top + (triggerRect.height - tooltipRect.height) / 2;
          left = triggerRect.right + 8;
          break;
      }

      setCoords({ top, left });
    }
  }, [isVisible, position]);

  const triggerStyles: CSSProperties = {
    display: 'inline-block',
    cursor: 'default',
  };

  const tooltipStyles: CSSProperties = {
    position: 'fixed',
    top: coords.top,
    left: coords.left,
    zIndex: 1001,
    background: 'rgba(255, 255, 255, 0.95)',
    color: '#000000',
    padding: '8px 12px',
    borderRadius: 'var(--ds-radius-sm)',
    fontFamily: 'var(--font-ubuntu)',
    fontWeight: 400,
    fontSize: '13px',
    whiteSpace: 'nowrap',
    pointerEvents: 'none',
    opacity: isVisible ? 1 : 0,
    visibility: isVisible ? 'visible' : 'hidden',
    transition: 'opacity 0.15s ease, visibility 0.15s ease',
  };

  const getArrowStyles = (): CSSProperties => {
    const base: CSSProperties = {
      position: 'absolute',
      width: 0,
      height: 0,
      borderStyle: 'solid',
    };

    switch (position) {
      case 'top':
        return {
          ...base,
          bottom: '-6px',
          left: '50%',
          transform: 'translateX(-50%)',
          borderWidth: '6px 6px 0 6px',
          borderColor: 'rgba(255, 255, 255, 0.95) transparent transparent transparent',
        };
      case 'bottom':
        return {
          ...base,
          top: '-6px',
          left: '50%',
          transform: 'translateX(-50%)',
          borderWidth: '0 6px 6px 6px',
          borderColor: 'transparent transparent rgba(255, 255, 255, 0.95) transparent',
        };
      case 'left':
        return {
          ...base,
          right: '-6px',
          top: '50%',
          transform: 'translateY(-50%)',
          borderWidth: '6px 0 6px 6px',
          borderColor: 'transparent transparent transparent rgba(255, 255, 255, 0.95)',
        };
      case 'right':
        return {
          ...base,
          left: '-6px',
          top: '50%',
          transform: 'translateY(-50%)',
          borderWidth: '6px 6px 6px 0',
          borderColor: 'transparent rgba(255, 255, 255, 0.95) transparent transparent',
        };
      default:
        return base;
    }
  };

  return (
    <>
      <div
        ref={triggerRef}
        className={`ds-tooltip-trigger ${className}`}
        style={triggerStyles}
        onMouseEnter={() => setIsVisible(true)}
        onMouseLeave={() => setIsVisible(false)}
        onFocus={() => setIsVisible(true)}
        onBlur={() => setIsVisible(false)}
      >
        {children}
      </div>
      <div ref={tooltipRef} className="ds-tooltip" style={tooltipStyles} role="tooltip">
        {content}
        <span style={getArrowStyles()} />
      </div>
    </>
  );
}

export default Tooltip;
