'use client';

import { useState, ReactNode, CSSProperties } from 'react';

interface AccordionItem {
  id: string;
  title: string;
  content: ReactNode;
}

interface AccordionProps {
  items: AccordionItem[];
  allowMultiple?: boolean;
  defaultOpen?: string[];
  className?: string;
}

export function Accordion({
  items,
  allowMultiple = false,
  defaultOpen = [],
  className = '',
}: AccordionProps) {
  const [openItems, setOpenItems] = useState<string[]>(defaultOpen);

  const toggleItem = (itemId: string) => {
    if (allowMultiple) {
      setOpenItems((prev) =>
        prev.includes(itemId)
          ? prev.filter((id) => id !== itemId)
          : [...prev, itemId]
      );
    } else {
      setOpenItems((prev) =>
        prev.includes(itemId) ? [] : [itemId]
      );
    }
  };

  const containerStyles: CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
  };

  return (
    <div className={`ds-accordion ${className}`} style={containerStyles}>
      {items.map((item, index) => (
        <AccordionItemComponent
          key={item.id}
          item={item}
          isOpen={openItems.includes(item.id)}
          onToggle={() => toggleItem(item.id)}
          isLast={index === items.length - 1}
        />
      ))}
    </div>
  );
}

interface AccordionItemComponentProps {
  item: AccordionItem;
  isOpen: boolean;
  onToggle: () => void;
  isLast: boolean;
}

function AccordionItemComponent({
  item,
  isOpen,
  onToggle,
  isLast,
}: AccordionItemComponentProps) {
  const itemStyles: CSSProperties = {
    borderBottom: isLast ? 'none' : '1px solid var(--ds-fg-08)',
  };

  const headerStyles: CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 'var(--ds-space-3) 0',
    background: 'transparent',
    border: 'none',
    width: '100%',
    cursor: 'pointer',
    transition: 'color var(--ds-duration) var(--ds-ease)',
  };

  const titleStyles: CSSProperties = {
    fontFamily: 'var(--font-sora)',
    fontWeight: 600,
    fontSize: '16px',
    color: 'var(--ds-fg-100)',
    textAlign: 'left',
  };

  const iconStyles: CSSProperties = {
    color: 'var(--ds-fg-45)',
    transition: 'transform var(--ds-duration) var(--ds-ease)',
    transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)',
  };

  const contentStyles: CSSProperties = {
    overflow: 'hidden',
    maxHeight: isOpen ? '500px' : '0',
    opacity: isOpen ? 1 : 0,
    transition: 'max-height 0.3s ease, opacity 0.2s ease',
  };

  const contentInnerStyles: CSSProperties = {
    paddingBottom: 'var(--ds-space-4)',
    fontFamily: 'var(--font-ubuntu)',
    fontWeight: 300,
    fontSize: '15px',
    lineHeight: 1.7,
    color: 'var(--ds-fg-60)',
  };

  return (
    <div className="ds-accordion-item" style={itemStyles}>
      <button
        className="ds-accordion-header"
        style={headerStyles}
        onClick={onToggle}
        aria-expanded={isOpen}
      >
        <span style={titleStyles}>{item.title}</span>
        <span style={iconStyles}>
          <PlusIcon />
        </span>
      </button>
      <div style={contentStyles}>
        <div style={contentInnerStyles}>{item.content}</div>
      </div>
    </div>
  );
}

function PlusIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path
        d="M8 3V13M3 8H13"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default Accordion;
