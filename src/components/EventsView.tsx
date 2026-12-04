import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Search, Film, Users, RotateCcw } from 'lucide-react';
import { EventScope, Movie } from '../types/mcu';
import { MCU_EVENTS } from '../data/mcuEvents';
import { MCU_MOVIES } from '../data/mcuMovies';
import { HERO_MAP } from '../data/mcuHeroes';

interface EventsViewProps {
  focusedEventId: string | null;
  onSelectEvent: (eventId: string) => void;
  onOpenMovie: (movie: Movie) => void;
  onSelectHero: (heroId: string) => void;
}

const MOVIE_MAP = new Map(MCU_MOVIES.map((m) => [m.id, m]));

const SCOPES: (EventScope | 'all')[] = [
  'all',
  '地球危机',
  '星际战争',
  '宇宙重构',
  '多元裂变',
];

export const EventsView: React.FC<EventsViewProps> = ({
  focusedEventId,
  onSelectEvent,
  onOpenMovie,
  onSelectHero,
}) => {
  const [scopeFilter, setScopeFilter] = useState<EventScope | 'all'>('all');
  const [query, setQuery] = useState('');

  const filteredEvents = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MCU_EVENTS.filter((ev) => {
      if (scopeFilter !== 'all' && ev.scope !== scopeFilter) return false;
      if (q) {
        const text = `${ev.title} ${ev.englishTitle} ${ev.summary} ${ev.cause} ${ev.process} ${ev.consequence}`.toLowerCase();
        if (!text.includes(q)) return false;
      }
      return true;
    });
  }, [scopeFilter, query]);

  const activeEvent = useMemo(() => {
    if (focusedEventId) {
      const exact = filteredEvents.find((e) => e.id === focusedEventId);
      if (exact) return exact;
    }
    return filteredEvents[0] ?? null;
  }, [filteredEvents, focusedEventId]);

  return (
    <div className="mx-auto max-w-[1400px] px-4 py-8 sm:px-6 lg:px-8 space-y-8">
      {/* Header */}
      <section className="flex flex-col gap-4 border-b border-white/[0.08] pb-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="space-y-2">
          <p className="text-xs tracking-[0.2em] text-[#C9A24D]">
            因果编年史 · Major Cosmic Events
          </p>
          <h1 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#F4EFE6]">
            漫威宇宙重大历史事件志
          </h1>
          <p className="max-w-2xl text-sm leading-6 text-[#9A958C]">
            跨越单部电影边界，系统拆解 12 场改写漫威宇宙格局的标志性事件前因后果，支持一键回溯关联电影与参战英雄档案。
          </p>
        </div>

        {/* Filter Controls */}
        <div className="flex flex-wrap items-center gap-3">
          <div
            role="group"
            aria-label="事件影响级别筛选"
            className="inline-flex flex-wrap rounded-sm border border-white/[0.1] bg-[#131319] p-1"
          >
            {SCOPES.map((sc) => (
              <button
                key={sc}
                type="button"
                onClick={() => setScopeFilter(sc)}
                className={`rounded-sm px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  scopeFilter === sc
                    ? 'bg-[#D91E2A] text-[#F4EFE6]'
                    : 'text-[#9A958C] hover:text-[#F4EFE6]'
                }`}
              >
                {sc === 'all' ? '全部级别' : sc}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-56">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[#9A958C]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="搜索大事件关键词..."
              aria-label="搜索重大事件"
              className="h-9 w-full rounded-sm border border-white/[0.1] bg-[#131319] pr-3 pl-8 text-xs text-[#F4EFE6] placeholder-[#78746C] focus:border-[#C9A24D] focus:outline-none"
            />
          </div>
        </div>
      </section>

      {filteredEvents.length === 0 ? (
        <div className="rounded-sm border border-white/[0.08] bg-[#131319] px-6 py-16 text-center">
          <p className="font-editorial text-xl text-[#F4EFE6]">
            未找到符合条件的宇宙事件
          </p>
          <button
            type="button"
            onClick={() => {
              setScopeFilter('all');
              setQuery('');
            }}
            className="mt-4 inline-flex items-center gap-1.5 rounded-sm bg-[#D91E2A] px-4 py-2 text-xs font-semibold text-[#F4EFE6] cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            重置筛选
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Event Index Column */}
          <aside className="lg:col-span-4 space-y-2">
            {filteredEvents.map((ev) => {
              const isSelected = activeEvent?.id === ev.id;
              return (
                <button
                  key={ev.id}
                  type="button"
                  onClick={() => onSelectEvent(ev.id)}
                  className={`w-full rounded-sm border p-4 text-left transition-colors cursor-pointer ${
                    isSelected
                      ? 'border-[#C9A24D] bg-[#1A1A24]'
                      : 'border-white/[0.07] bg-[#131319] hover:border-white/[0.18]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 font-mono tabular-nums text-[11px] text-[#9A958C]">
                    <span>
                      {String(ev.chronoIndex).padStart(2, '0')} · {ev.eraSpan}
                    </span>
                    <span className="font-sans text-[#C9A24D]">{ev.scope}</span>
                  </div>
                  <h2
                    className={`mt-1.5 font-editorial text-base font-semibold ${
                      isSelected ? 'text-[#F4EFE6]' : 'text-[#D6D1C8]'
                    }`}
                  >
                    {ev.title}
                  </h2>
                  <p className="mt-1 line-clamp-2 text-xs leading-5 text-[#9A958C]">
                    {ev.summary}
                  </p>
                </button>
              );
            })}
          </aside>

          {/* Right Detailed Event Dossier */}
          {activeEvent && (
            <article className="lg:col-span-8 rounded-sm border border-white/[0.09] bg-[#131319] p-6 sm:p-8 space-y-7">
              <header className="space-y-2.5 border-b border-white/[0.08] pb-6">
                <div className="flex flex-wrap items-center gap-2 font-mono tabular-nums text-xs text-[#9A958C]">
                  <span className="text-[#C9A24D]">
                    编年索引 #{String(activeEvent.chronoIndex).padStart(2, '0')}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>年代跨度 {activeEvent.eraSpan}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-sans text-[#D91E2A] font-medium">
                    {activeEvent.scope}
                  </span>
                </div>
                <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#F4EFE6]">
                  {activeEvent.title}
                </h2>
                <p className="text-xs text-[#9A958C]">{activeEvent.englishTitle}</p>

                <blockquote className="pt-3 font-editorial text-base italic text-[#E0C178]">
                  {activeEvent.keyQuote}
                </blockquote>
              </header>

              {/* Cause / Process / Consequence */}
              <div className="space-y-6">
                <div>
                  <h3 className="text-xs font-semibold tracking-wider text-[#C9A24D] mb-2">
                    01. 事件前因与背景导火索
                  </h3>
                  <p className="text-sm leading-7 text-[#D6D1C9] max-w-prose">
                    {activeEvent.cause}
                  </p>
                </div>

                <div className="border-t border-white/[0.06] pt-5">
                  <h3 className="text-xs font-semibold tracking-wider text-[#F4EFE6] mb-2">
                    02. 核心经过与关键战役
                  </h3>
                  <p className="text-sm leading-7 text-[#D6D1C9] max-w-prose">
                    {activeEvent.process}
                  </p>
                </div>

                <div className="border-t border-white/[0.06] pt-5">
                  <h3 className="text-xs font-semibold tracking-wider text-[#D91E2A] mb-2">
                    03. 宇宙深远影响与后续连锁反应
                  </h3>
                  <p className="text-sm leading-7 text-[#D6D1C9] max-w-prose">
                    {activeEvent.consequence}
                  </p>
                </div>
              </div>

              {/* Linked Movies & Series */}
              <section className="space-y-3 border-t border-white/[0.08] pt-6">
                <h3 className="flex items-center gap-2 text-sm font-semibold text-[#F4EFE6]">
                  <Film className="h-4 w-4 text-[#C9A24D]" />
                  涉及的核心影视作品（点击查阅完整档案）
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {activeEvent.movieIds.map((mId) => {
                    const m = MOVIE_MAP.get(mId);
                    if (!m) return null;
                    return (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => onOpenMovie(m)}
                        className="group flex items-center justify-between gap-3 rounded-sm border border-white/[0.08] bg-[#181822] px-4 py-3 text-left transition-colors hover:border-[#C9A24D]/60 cursor-pointer"
                      >
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-[#F4EFE6] group-hover:text-[#C9A24D] truncate">
                            {m.title}
                          </p>
                          <p className="mt-0.5 font-mono tabular-nums text-[11px] text-[#9A958C]">
                            <span
                              className={`font-sans ${
                                m.mediaType === 'series'
                                  ? 'text-[#7DD3FC]'
                                  : 'text-[#D6D1C8]'
                              }`}
                            >
                              {m.mediaType === 'series' ? '剧集' : '电影'}
                            </span>{' '}
                            · 剧情 {m.chronoYear} · {m.mediaType === 'series' ? '首播' : '上映'}{' '}
                            {m.releaseYear} · 第 {m.phase} 阶段
                          </p>
                        </div>
                        <ArrowUpRight className="h-4 w-4 text-[#9A958C] group-hover:text-[#C9A24D] shrink-0" />
                      </button>
                    );
                  })}
                </div>
              </section>

              {/* Linked Heroes */}
              <section className="space-y-3 border-t border-white/[0.08] pt-6">
                <h3 className="flex items-center gap-2 text-sm font-semibold text-[#F4EFE6]">
                  <Users className="h-4 w-4 text-[#D91E2A]" />
                  关键参战英雄（点击查看成长路径与实力评估）
                </h3>
                <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
                  {activeEvent.heroIds.map((hId) => {
                    const h = HERO_MAP.get(hId);
                    if (!h) return null;
                    return (
                      <button
                        key={h.id}
                        type="button"
                        onClick={() => onSelectHero(h.id)}
                        className="text-[#E6E0D6] underline decoration-white/25 underline-offset-4 transition-colors hover:text-[#D91E2A] hover:decoration-[#D91E2A] cursor-pointer whitespace-nowrap"
                      >
                        {h.name}
                      </button>
                    );
                  })}
                </div>
              </section>
            </article>
          )}
        </div>
      )}
    </div>
  );
};
