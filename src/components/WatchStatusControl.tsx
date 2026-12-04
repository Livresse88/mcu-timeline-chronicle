import React from 'react';
import { Check, Bookmark } from 'lucide-react';
import { WatchStatus } from '../types/mcu';

interface WatchStatusControlProps {
  status?: WatchStatus;
  onToggle: (nextStatus: WatchStatus) => void;
  size?: 'sm' | 'md';
}

export const WatchStatusControl: React.FC<WatchStatusControlProps> = ({
  status,
  onToggle,
  size = 'sm',
}) => {
  const isWatched = status === 'watched';
  const isWatchlist = status === 'watchlist';

  const btnPadding = size === 'md' ? 'px-3 py-1.5 text-xs' : 'px-2.5 py-1 text-[11px]';
  const iconSize = size === 'md' ? 'h-3.5 w-3.5' : 'h-3 w-3';

  return (
    <div
      role="group"
      aria-label="观影状态打卡"
      onClick={(e) => e.stopPropagation()}
      className="inline-flex items-center rounded-sm border border-white/[0.1] bg-[#0F0F15] p-0.5"
    >
      <button
        type="button"
        onClick={() => onToggle('watched')}
        aria-pressed={isWatched}
        className={`inline-flex items-center gap-1 rounded-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C9A24D] ${btnPadding} ${
          isWatched
            ? 'bg-[#10382B] text-[#6EE7B7]'
            : 'text-[#9A958C] hover:text-[#F4EFE6]'
        }`}
      >
        <Check className={iconSize} />
        <span>已看</span>
      </button>
      <button
        type="button"
        onClick={() => onToggle('watchlist')}
        aria-pressed={isWatchlist}
        className={`inline-flex items-center gap-1 rounded-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C9A24D] ${btnPadding} ${
          isWatchlist
            ? 'bg-[#332712] text-[#E7CA7E]'
            : 'text-[#9A958C] hover:text-[#F4EFE6]'
        }`}
      >
        <Bookmark className={iconSize} />
        <span>想看</span>
      </button>
    </div>
  );
};
