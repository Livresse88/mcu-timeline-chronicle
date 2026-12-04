import React from 'react';
import { ActiveView } from '../types/mcu';

interface HeaderProps {
  activeView: ActiveView;
  onNavigate: (view: ActiveView) => void;
  onOpenChronicle: () => void;
}

const NAV_ITEMS: { id: ActiveView; label: string }[] = [
  { id: 'timeline', label: '影视时间线' },
  { id: 'heroes', label: '英雄成长图谱' },
  { id: 'events', label: '重大事件志' },
  { id: 'chronicle', label: '编年史导出' },
];

export const Header: React.FC<HeaderProps> = ({
  activeView,
  onNavigate,
  onOpenChronicle,
}) => {
  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-[#0B0B0E]/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-8 px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line brand wordmark */}
        <button
          type="button"
          onClick={() => onNavigate('timeline')}
          className="font-editorial text-lg font-semibold tracking-wider text-[#F4EFE6] transition-colors hover:text-[#C9A24D] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A24D] rounded-sm"
        >
          漫威编年档案
        </button>

        {/* Zone 2: Clean single-line text navigation links */}
        <nav aria-label="主导航" className="hidden md:flex items-center gap-7">
          {NAV_ITEMS.map((item) => {
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`relative py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A24D] rounded-sm ${
                  isActive
                    ? 'text-[#F4EFE6]'
                    : 'text-[#9A958C] hover:text-[#F4EFE6]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute right-0 bottom-0 left-0 h-[1.5px] bg-[#D91E2A]" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="shrink-0">
          <button
            type="button"
            onClick={onOpenChronicle}
            className="rounded-sm bg-[#D91E2A] px-4 py-2 text-xs font-semibold tracking-wide text-[#F4EFE6] transition-colors hover:bg-[#EE2936] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A24D] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0B0E]"
          >
            生成英雄编年史
          </button>
        </div>
      </div>

      {/* Compact mobile navigation row keeping aggregate sticky height restrained */}
      <nav
        aria-label="移动端主导航"
        className="flex md:hidden items-center gap-5 overflow-x-auto border-t border-white/[0.06] px-4 py-2"
      >
        {NAV_ITEMS.map((item) => {
          const isActive = activeView === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className={`text-xs font-medium whitespace-nowrap shrink-0 py-1 cursor-pointer ${
                isActive ? 'text-[#D91E2A]' : 'text-[#9A958C]'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>
    </header>
  );
};
