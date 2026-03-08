'use client';

import { useState, ReactNode, CSSProperties } from 'react';

interface Tab {
  id: string;
  label: string;
  content: ReactNode;
}

interface TabsProps {
  tabs: Tab[];
  defaultTab?: string;
  onChange?: (tabId: string) => void;
  className?: string;
}

export function Tabs({
  tabs,
  defaultTab,
  onChange,
  className = '',
}: TabsProps) {
  const [activeTab, setActiveTab] = useState(defaultTab || tabs[0]?.id);

  const handleTabClick = (tabId: string) => {
    setActiveTab(tabId);
    onChange?.(tabId);
  };

  const containerStyles: CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    gap: 'var(--ds-space-4)',
  };

  const tabListStyles: CSSProperties = {
    display: 'flex',
    gap: 'var(--ds-space-4)',
    borderBottom: '1px solid var(--ds-fg-08)',
    paddingBottom: 'var(--ds-space-2)',
  };

  const getTabStyles = (isActive: boolean): CSSProperties => ({
    padding: '0 0 var(--ds-space-2) 0',
    background: 'transparent',
    border: 'none',
    fontFamily: 'var(--font-ubuntu)',
    fontWeight: 400,
    fontSize: '14px',
    color: isActive ? 'var(--ds-fg-100)' : 'var(--ds-fg-45)',
    cursor: 'pointer',
    position: 'relative',
    transition: 'color var(--ds-duration) var(--ds-ease)',
  });

  const activeIndicatorStyles: CSSProperties = {
    position: 'absolute',
    bottom: '-1px',
    left: 0,
    right: 0,
    height: '2px',
    background: 'var(--ds-fg-100)',
  };

  const contentStyles: CSSProperties = {
    paddingTop: 'var(--ds-space-2)',
  };

  const activeContent = tabs.find((tab) => tab.id === activeTab)?.content;

  return (
    <div className={`ds-tabs ${className}`} style={containerStyles}>
      <div style={tabListStyles} role="tablist">
        {tabs.map((tab) => {
          const isActive = tab.id === activeTab;
          return (
            <button
              key={tab.id}
              className={`ds-tab ${isActive ? 'ds-tab--active' : ''}`}
              style={getTabStyles(isActive)}
              onClick={() => handleTabClick(tab.id)}
              role="tab"
              aria-selected={isActive}
            >
              {tab.label}
              {isActive && <span style={activeIndicatorStyles} />}
            </button>
          );
        })}
      </div>
      <div style={contentStyles} role="tabpanel">
        {activeContent}
      </div>
    </div>
  );
}

export default Tabs;
