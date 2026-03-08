'use client';

import { ReactNode, CSSProperties, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import Button from './Button';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: ReactNode;
  className?: string;
}

export function Modal({
  isOpen,
  onClose,
  title,
  children,
  className = '',
}: ModalProps) {
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    },
    [onClose]
  );

  useEffect(() => {
    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, handleKeyDown]);

  if (!isOpen) return null;

  const overlayStyles: CSSProperties = {
    position: 'fixed',
    inset: 0,
    zIndex: 1000,
    background: 'rgba(0, 0, 0, 0.85)',
    backdropFilter: 'blur(16px)',
    WebkitBackdropFilter: 'blur(16px)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 'var(--ds-space-4)',
  };

  const modalStyles: CSSProperties = {
    position: 'relative',
    background: 'var(--ds-bg)',
    border: '1px solid var(--ds-fg-08)',
    borderRadius: 'var(--ds-radius-lg)',
    padding: 'var(--ds-space-6)',
    maxWidth: '560px',
    width: '100%',
    maxHeight: '90vh',
    overflowY: 'auto',
  };

  const closeButtonStyles: CSSProperties = {
    position: 'absolute',
    top: 'var(--ds-space-3)',
    right: 'var(--ds-space-3)',
  };

  const titleStyles: CSSProperties = {
    fontFamily: 'var(--font-sora)',
    fontWeight: 600,
    fontSize: 'clamp(20px, 2vw, 28px)',
    color: 'var(--ds-fg-100)',
    margin: 0,
    marginBottom: 'var(--ds-space-4)',
    paddingRight: 'var(--ds-space-5)',
  };

  const contentStyles: CSSProperties = {
    fontFamily: 'var(--font-ubuntu)',
    fontWeight: 300,
    fontSize: '15px',
    lineHeight: 1.7,
    color: 'var(--ds-fg-60)',
  };

  const modalContent = (
    <div
      className="ds-modal-overlay"
      style={overlayStyles}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className={`ds-modal ${className}`} style={modalStyles} role="dialog" aria-modal="true">
        <div style={closeButtonStyles}>
          <Button
            variant="icon"
            size="sm"
            onClick={onClose}
            aria-label="Close modal"
          >
            <CloseIcon />
          </Button>
        </div>
        {title && <h2 style={titleStyles}>{title}</h2>}
        <div style={contentStyles}>{children}</div>
      </div>
    </div>
  );

  if (typeof document === 'undefined') return null;

  return createPortal(modalContent, document.body);
}

function CloseIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
      <path
        d="M1 1L13 13M1 13L13 1"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default Modal;
