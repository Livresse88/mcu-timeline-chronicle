import React, { useEffect } from 'react';
import { X, ArrowUpRight, Film, Users, Compass, Sparkles } from 'lucide-react';
import { Movie, WatchStatus } from '../types/mcu';
import { MCU_HEROES } from '../data/mcuHeroes';
import { MCU_EVENTS } from '../data/mcuEvents';
import { HeroEmblem } from './HeroEmblem';
import { ComicComparisonAccordion } from './ComicComparisonAccordion';
import { WatchStatusControl } from './WatchStatusControl';

interface MovieDetailDrawerProps {
  movie: Movie | null;
  watchStatus?: WatchStatus;
  onToggleWatchStatus: (movieId: string, status: WatchStatus) => void;
  onClose: () => void;
  onSelectHero: (heroId: string) => void;
  onSelectEvent: (eventId: string) => void;
}

export const MovieDetailDrawer: React.FC<MovieDetailDrawerProps> = ({
  movie,
  watchStatus,
  onToggleWatchStatus,
  onClose,
  onSelectHero,
  onSelectEvent,
}) => {
  useEffect(() => {
    if (!movie) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [movie, onClose]);

  if (!movie) return null;

  const linkedHeroes = MCU_HEROES.filter((h) => movie.heroIds.includes(h.id));
  const linkedEvents = MCU_EVENTS.filter((e) => movie.eventIds.includes(e.id));

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="movie-drawer-title"
    >
      <div
        className="relative flex h-full w-full max-w-2xl flex-col overflow-y-auto border-l border-white/[0.1] bg-[#111117] text-[#F4EFE6]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar inside drawer */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-white/[0.08] bg-[#111117]/95 px-6 py-4 backdrop-blur-md">
          <div className="flex items-center gap-2 text-xs text-[#9A958C] font-mono tabular-nums">
            <span className="font-sans text-[#C9A24D]">
              {movie.mediaType === 'series' ? '漫威剧集' : '院线电影'}
            </span>
            <span aria-hidden="true">·</span>
            <span>剧情 #{String(movie.chronoOrder).padStart(2, '0')}</span>
            <span aria-hidden="true">/</span>
            <span>发行 #{String(movie.releaseOrder).padStart(2, '0')}</span>
            <span aria-hidden="true">·</span>
            <span>第 {movie.phase} 阶段</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="关闭作品档案"
            className="flex h-9 w-9 items-center justify-center rounded-sm border border-white/[0.1] text-[#9A958C] transition-colors hover:border-white/25 hover:text-[#F4EFE6] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Main archival content */}
        <div className="flex-1 space-y-8 px-6 py-7 sm:px-8">
          {/* Header block */}
          <div className="space-y-3 border-b border-white/[0.08] pb-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs tracking-wider text-[#C9A24D]">
                {movie.saga === 'infinity' ? '无限传奇 · The Infinity Saga' : '多元宇宙传奇 · The Multiverse Saga'}
              </p>
              <WatchStatusControl
                status={watchStatus}
                onToggle={(next) => onToggleWatchStatus(movie.id, next)}
                size="md"
              />
            </div>
            <h2
              id="movie-drawer-title"
              className="font-editorial text-2xl sm:text-3xl font-semibold text-[#F4EFE6]"
            >
              {movie.title}
            </h2>
            <p className="text-sm text-[#9A958C]">{movie.englishTitle}</p>

            {/* Unboxed archival metadata */}
            <dl className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 text-xs">
              <div>
                <dt className="text-[#9A958C]">剧情年代</dt>
                <dd className="mt-1 font-mono tabular-nums text-[#F4EFE6] font-medium">
                  {movie.chronoYear}
                </dd>
              </div>
              <div>
                <dt className="text-[#9A958C]">
                  {movie.mediaType === 'series' ? '剧集首播' : '院线上映'}
                </dt>
                <dd className="mt-1 font-mono tabular-nums text-[#F4EFE6] font-medium">
                  {movie.releaseDate}
                </dd>
              </div>
              <div>
                <dt className="text-[#9A958C]">
                  {movie.mediaType === 'series' ? '剧集规格' : '片长'}
                </dt>
                <dd className="mt-1 font-mono tabular-nums text-[#F4EFE6] font-medium">
                  {movie.mediaType === 'series'
                    ? `${movie.seasons ?? 1} 季 · ${movie.episodes ?? 6} 集`
                    : `${movie.runtimeMinutes} 分钟`}
                </dd>
              </div>
              <div>
                <dt className="text-[#9A958C]">
                  {movie.mediaType === 'series' ? '主创 / 导演' : '导演'}
                </dt>
                <dd className="mt-1 text-[#F4EFE6] font-medium">{movie.director}</dd>
              </div>
            </dl>
          </div>

          {/* Tagline & Synopsis */}
          <section className="space-y-4">
            <blockquote className="border-y border-white/[0.07] py-4 font-editorial text-base italic text-[#E0C178]">
              {movie.tagline}
            </blockquote>
            <div>
              <h3 className="flex items-center gap-2 text-sm font-semibold text-[#F4EFE6] mb-2">
                <Film className="h-4 w-4 text-[#C9A24D]" />
                剧情脉络与档案综述
              </h3>
              <p className="text-sm leading-7 text-[#D2CEC6]">{movie.synopsis}</p>
            </div>
            <div className="rounded-sm border border-white/[0.08] bg-[#17171F] p-4">
              <h4 className="text-xs font-semibold text-[#C9A24D] mb-1.5">
                宇宙时间线关键转折点
              </h4>
              <p className="text-sm leading-6 text-[#F4EFE6]">{movie.turningPoint}</p>
            </div>
          </section>

          {/* Key Artifacts */}
          <section className="space-y-3">
            <h3 className="flex items-center gap-2 text-sm font-semibold text-[#F4EFE6]">
              <Sparkles className="h-4 w-4 text-[#C9A24D]" />
              关键器物与线索要素
            </h3>
            <p className="text-sm text-[#D2CEC6]">
              {movie.keyArtifacts.join('  ·  ')}
            </p>
          </section>

          {/* Collapsible MCU vs Comics Comparison */}
          <ComicComparisonAccordion
            items={movie.comicDifferences}
            title="漫影设定对比（本片影视设定 vs 漫画原著）"
            subtitle="本工具以漫威影视宇宙（MCU）剧情为主轴，点击按需展开查看原著漫画差异"
          />

          {/* Linked Heroes */}
          <section className="space-y-3.5 border-t border-white/[0.08] pt-6">
            <div className="flex items-center justify-between">
              <h3 className="flex items-center gap-2 text-sm font-semibold text-[#F4EFE6]">
                <Users className="h-4 w-4 text-[#D91E2A]" />
                核心出场英雄（点击直达成长路径图谱）
              </h3>
              <span className="font-mono tabular-nums text-xs text-[#9A958C]">
                {linkedHeroes.length} 位角色
              </span>
            </div>

            {linkedHeroes.length === 0 ? (
              <p className="rounded-sm border border-white/[0.08] bg-[#16161E] px-4 py-3 text-xs text-[#9A958C]">
                本片以独立英雄团队（如永恒族十人组）为核心，暂未与现有 38 位独立英雄档案直接重叠。
              </p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {linkedHeroes.map((hero) => {
                  const milestone = hero.growthPath.find((g) => g.movieId === movie.id);
                  return (
                    <button
                      key={hero.id}
                      type="button"
                      onClick={() => {
                        onClose();
                        onSelectHero(hero.id);
                      }}
                      className="group flex items-start gap-3.5 rounded-sm border border-white/[0.08] bg-[#16161E] p-3.5 text-left transition-colors hover:border-[#C9A24D]/50 hover:bg-[#1C1C26] cursor-pointer"
                    >
                      <HeroEmblem type={hero.emblem} color={hero.themeColor} size={40} className="shrink-0" />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-semibold text-sm text-[#F4EFE6] group-hover:text-[#C9A24D] transition-colors truncate">
                            {hero.name}
                          </span>
                          <ArrowUpRight className="h-3.5 w-3.5 text-[#9A958C] group-hover:text-[#C9A24D] shrink-0" />
                        </div>
                        <p className="mt-0.5 text-xs text-[#9A958C] truncate">
                          {milestone ? milestone.momentTitle : hero.aliasTitle}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </section>

          {/* Linked Events */}
          <section className="space-y-3.5 border-t border-white/[0.08] pt-6 pb-4">
            <div className="flex items-center justify-between">
              <h3 className="flex items-center gap-2 text-sm font-semibold text-[#F4EFE6]">
                <Compass className="h-4 w-4 text-[#C9A24D]" />
                关联漫威宇宙大事件（点击查看因果全景）
              </h3>
              <span className="font-mono tabular-nums text-xs text-[#9A958C]">
                {linkedEvents.length} 项事件
              </span>
            </div>

            <div className="space-y-3">
              {linkedEvents.map((ev) => (
                <button
                  key={ev.id}
                  type="button"
                  onClick={() => {
                    onClose();
                    onSelectEvent(ev.id);
                  }}
                  className="group w-full rounded-sm border border-white/[0.08] bg-[#16161E] p-4 text-left transition-colors hover:border-[#D91E2A]/60 hover:bg-[#1C1C26] cursor-pointer"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-semibold text-sm text-[#F4EFE6] group-hover:text-[#F4EFE6]">
                      {ev.title}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-[#9A958C] group-hover:text-[#D91E2A] shrink-0" />
                  </div>
                  <div className="mt-1 flex items-center gap-2 text-xs text-[#9A958C] font-mono tabular-nums">
                    <span>{ev.eraSpan}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-sans text-[#C9A24D]">{ev.scope}</span>
                  </div>
                  <p className="mt-2 text-xs leading-5 text-[#C7C2B9]">{ev.summary}</p>
                </button>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
