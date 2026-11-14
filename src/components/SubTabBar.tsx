import { useEffect, useRef } from 'react';
import { SUB_TABS, type SubTabId } from '../constants';
import { IS_EN, SUB_TAB_LABELS_EN } from '../i18n';

interface SubTabBarProps {
  activeTab: SubTabId;
  onChange: (id: SubTabId) => void;
  // Per-tab "has data in the currently loaded modes". Missing keys default
  // to `true` (fail-open) so callers can pass partial maps.
  availability: Partial<Record<SubTabId, boolean>>;
}

export function SubTabBar({ activeTab, onChange, availability }: SubTabBarProps) {
  const scrollerRef = useRef<HTMLDivElement>(null);

  // A deep-linked category (e.g. `category=gaming`) can sit past the right
  // edge, more so with the wider English labels. Keep the active pill visible
  // by scrolling only this strip, never the page.
  useEffect(() => {
    const scroller = scrollerRef.current;
    const pill = scroller?.querySelector<HTMLElement>(`[data-tab="${activeTab}"]`);
    if (!scroller || !pill) return;
    const box = scroller.getBoundingClientRect();
    const rect = pill.getBoundingClientRect();
    if (rect.left < box.left || rect.right > box.right) {
      const center = rect.left - box.left + scroller.scrollLeft - (box.width - rect.width) / 2;
      scroller.scrollTo({ left: Math.max(0, center) });
    }
  }, [activeTab]);

  return (
    <div
      ref={scrollerRef}
      className="overflow-x-auto no-scrollbar -mx-5 px-5 sticky top-0 z-20 -mt-4 pt-4 pb-2 backdrop-blur-md"
      style={{ backgroundColor: 'color-mix(in srgb, var(--bg-page) 80%, transparent)' }}
    >
      <div className="flex gap-2">
        {SUB_TABS.map((tab) => {
          const isActive = tab.id === activeTab;
          const hasData = availability[tab.id] ?? true;
          return (
            <button
              key={tab.id}
              data-tab={tab.id}
              type="button"
              onClick={() => onChange(tab.id)}
              className={`px-4 py-2 rounded-full text-[13px] whitespace-nowrap tap-depth transition-all ${
                isActive ? '' : 'pill-inactive'
              }`}
              style={
                isActive
                  ? {
                      background: 'var(--accent-primary)',
                      color: '#FFFFFF',
                      fontWeight: 600,
                    }
                  : {
                      color: 'var(--text-secondary)',
                      fontWeight: 500,
                      opacity: hasData ? 1 : 0.4,
                    }
              }
            >
              {IS_EN ? SUB_TAB_LABELS_EN[tab.id] ?? tab.label : tab.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
