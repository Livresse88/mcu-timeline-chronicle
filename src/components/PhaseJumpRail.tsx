import React from 'react';
import { PhaseNumber } from '../types/mcu';

export const PHASE_LABELS: Record<
  PhaseNumber,
  { short: string; title: string; era: string }
> = {
  1: { short: '第 1 阶段', title: '第一阶段 · 复仇者集结', era: '2008 – 2012' },
  2: { short: '第 2 阶段', title: '第二阶段 · 暗潮与宇宙拓展', era: '2013 – 2015' },
  3: { short: '第 3 阶段', title: '第三阶段 · 无限传奇终章', era: '2016 – 2019' },
  4: { short: '第 4 阶段', title: '第四阶段 · 多元裂隙与剧集纪元', era: '2021 – 2022' },
  5: { short: '第 5 阶段', title: '第五阶段 · 量子风暴与新阵营', era: '2023 – 2025' },
  6: { short: '第 6 阶段', title: '第六阶段 · 828 宇宙与多元重启', era: '2025 – 2026' },
};

const ALL_PHASES: PhaseNumber[] = [1, 2, 3, 4, 5, 6];

interface PhaseJumpRailProps {
  activePhase: PhaseNumber | null;
  phaseCounts: Record<PhaseNumber, { total: number; watched: number }>;
  onJumpToPhase: (phase: PhaseNumber) => void;
}

export const PhaseJumpRail: React.FC<PhaseJumpRailProps> = ({
  activePhase,
  phaseCounts,
  onJumpToPhase,
}) => {
  return (
    <div
      aria-label="阶段快速跳转定位条"
      className="mt-3 flex items-center gap-1.5 overflow-x-auto border-t border-white/[0.06] pt-2.5 pb-0.5"
    >
      <span className="mr-1 text-[11px] text-[#7F7A72] whitespace-nowrap shrink-0">
        阶段定位：
      </span>
      {ALL_PHASES.map((phase) => {
        const stats = phaseCounts[phase];
        const hasItems = stats.total > 0;
        const isCurrent = activePhase === phase && hasItems;
        const isCompleted = hasItems && stats.watched === stats.total;

        return (
          <button
            key={phase}
            type="button"
            disabled={!hasItems}
            onClick={() => onJumpToPhase(phase)}
            className={`relative inline-flex items-center gap-1.5 rounded-sm px-2.5 py-1 text-xs transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C9A24D] ${
              !hasItems
                ? 'text-[#4B4843] cursor-not-allowed'
                : isCurrent
                ? 'bg-[#1D1C26] text-[#F4EFE6] font-medium cursor-pointer'
                : 'text-[#9A958C] hover:bg-[#15151E] hover:text-[#F4EFE6] cursor-pointer'
            }`}
          >
            <span>P{phase}</span>
            <span className="hidden sm:inline text-[11px] opacity-85">
              {PHASE_LABELS[phase].short}
            </span>
            <span
              className={`font-mono tabular-nums text-[11px] ${
                !hasItems
                  ? 'text-[#4B4843]'
                  : isCompleted
                  ? 'text-[#6EE7B7]'
                  : isCurrent
                  ? 'text-[#C9A24D]'
                  : 'text-[#7F7A72]'
              }`}
            >
              {stats.watched}/{stats.total}
            </span>
            {isCurrent && (
              <span className="absolute right-1.5 bottom-0 left-1.5 h-[1.5px] bg-[#C9A24D]" />
            )}
          </button>
        );
      })}
    </div>
  );
};
