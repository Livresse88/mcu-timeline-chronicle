import React, { useState } from 'react';
import { BookOpen, ChevronDown } from 'lucide-react';
import { ComicDifference } from '../types/mcu';

interface ComicComparisonAccordionProps {
  items?: ComicDifference[];
  title?: string;
  subtitle?: string;
}

export const ComicComparisonAccordion: React.FC<ComicComparisonAccordionProps> = ({
  items,
  title = '漫影设定对比（影视宇宙 vs 漫画原著）',
  subtitle = '默认以漫威影视宇宙（MCU）剧情为基准，按需展开查看与原著漫画的关键差异',
}) => {
  const [isOpen, setIsOpen] = useState(false);

  if (!items || items.length === 0) return null;

  return (
    <section className="rounded-sm border border-white/[0.08] bg-[#14141C]">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-[#191924] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A24D]"
      >
        <div className="min-w-0">
          <div className="flex items-center gap-2 text-sm font-semibold text-[#F4EFE6]">
            <BookOpen className="h-4 w-4 text-[#C9A24D] shrink-0" />
            <span>{title}</span>
            <span className="font-mono tabular-nums text-xs font-normal text-[#9A958C]">
              · {items.length} 项差异
            </span>
          </div>
          <p className="mt-1 text-xs text-[#9A958C]">{subtitle}</p>
        </div>

        <span className="inline-flex items-center gap-1 text-xs font-medium text-[#C9A24D] shrink-0">
          <span>{isOpen ? '收起对比' : '展开对比'}</span>
          <ChevronDown
            className={`h-4 w-4 transition-transform duration-200 ${
              isOpen ? 'rotate-180' : ''
            }`}
          />
        </span>
      </button>

      {isOpen && (
        <div className="border-t border-white/[0.08] px-5 py-4 space-y-4">
          {items.map((diff, idx) => (
            <div
              key={`${diff.topic}-${idx}`}
              className={idx > 0 ? 'border-t border-white/[0.06] pt-4' : ''}
            >
              <p className="text-xs font-semibold text-[#C9A24D] mb-2.5">
                0{idx + 1}. {diff.topic}
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm leading-6">
                <div>
                  <p className="text-[11px] font-semibold tracking-wide text-[#F4EFE6] mb-1">
                    影视宇宙设定（MCU 正史）
                  </p>
                  <p className="text-[#D2CEC6]">{diff.mcu}</p>
                </div>
                <div className="border-t border-white/[0.06] pt-3 md:border-t-0 md:border-l md:pt-0 md:pl-4">
                  <p className="text-[11px] font-semibold tracking-wide text-[#9A958C] mb-1">
                    漫威原著漫画设定
                  </p>
                  <p className="text-[#B8B3AA]">{diff.comic}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};
