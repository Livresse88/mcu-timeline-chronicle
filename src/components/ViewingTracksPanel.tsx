import React from 'react';
import { Check, ArrowUpRight, CheckCheck, Compass } from 'lucide-react';
import { Movie, ViewingTrack, WatchStatus } from '../types/mcu';
import {
  VIEWING_TRACKS,
  formatWatchHours,
  getWorkEstimatedMinutes,
} from '../data/viewingTracks';

interface ViewingTracksPanelProps {
  activeTrackId: string;
  onSelectTrack: (trackId: string) => void;
  movieMap: Map<string, Movie>;
  watchStatusMap: Record<string, WatchStatus>;
  onOpenMovie: (movie: Movie) => void;
  onToggleWatchStatus: (movieId: string, status: WatchStatus) => void;
  onBatchMarkWatched: (movieIds: string[], markWatched: boolean) => void;
}

export const ViewingTracksPanel: React.FC<ViewingTracksPanelProps> = ({
  activeTrackId,
  onSelectTrack,
  movieMap,
  watchStatusMap,
  onOpenMovie,
  onToggleWatchStatus,
  onBatchMarkWatched,
}) => {
  const activeTrack: ViewingTrack =
    VIEWING_TRACKS.find((t) => t.id === activeTrackId) ?? VIEWING_TRACKS[0];

  const activeMovies = activeTrack.movieIds
    .map((id) => movieMap.get(id))
    .filter((m): m is Movie => Boolean(m));

  const activeWatchedCount = activeMovies.filter(
    (m) => watchStatusMap[m.id] === 'watched'
  ).length;
  const activeTotalMinutes = activeMovies.reduce(
    (acc, m) => acc + getWorkEstimatedMinutes(m),
    0
  );
  const nextUpMovie = activeMovies.find(
    (m) => watchStatusMap[m.id] !== 'watched'
  );
  const nextUpIndex = nextUpMovie
    ? activeMovies.findIndex((m) => m.id === nextUpMovie.id) + 1
    : activeMovies.length;
  const isTrackComplete =
    activeMovies.length > 0 && activeWatchedCount === activeMovies.length;

  return (
    <section
      aria-label="主题补番路线"
      className="border-b border-white/[0.08] py-6 space-y-4"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div className="flex items-center gap-2">
          <Compass className="h-4 w-4 text-[#C9A24D]" />
          <h2 className="font-editorial text-lg font-semibold text-[#F4EFE6]">
            主题补番路线
          </h2>
          <span className="text-xs text-[#9A958C]">
            · 选择适合自己的观影主线，自动追踪下一部待看
          </span>
        </div>
        {activeTrackId !== 'all' && (
          <button
            type="button"
            onClick={() => onSelectTrack('all')}
            className="text-xs text-[#C9A24D] hover:text-[#F4EFE6] transition-colors cursor-pointer whitespace-nowrap"
          >
            恢复全部 49 部作品
          </button>
        )}
      </div>

      {/* 6 Curated Track Selectors */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3">
        {VIEWING_TRACKS.map((track) => {
          const isSelected = track.id === activeTrack.id;
          const total = track.movieIds.length;
          const watched = track.movieIds.filter(
            (id) => watchStatusMap[id] === 'watched'
          ).length;
          const pct = total > 0 ? Math.round((watched / total) * 100) : 0;

          return (
            <button
              key={track.id}
              type="button"
              onClick={() => onSelectTrack(track.id)}
              aria-pressed={isSelected}
              className={`group flex flex-col justify-between rounded-sm border p-3.5 text-left transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A24D] ${
                isSelected
                  ? 'border-[#C9A24D]/75 bg-[#181822]'
                  : 'border-white/[0.08] bg-[#131319] hover:border-white/[0.2] hover:bg-[#16161F]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-[11px] font-mono tabular-nums">
                  <span
                    className="font-sans truncate"
                    style={{ color: isSelected ? track.accentColor : '#9A958C' }}
                  >
                    {track.audience.split('·')[0].trim()}
                  </span>
                  <span className={watched === total && total > 0 ? 'text-[#6EE7B7]' : 'text-[#C9A24D]'}>
                    {watched}/{total}
                  </span>
                </div>
                <p className="mt-1.5 font-semibold text-sm text-[#F4EFE6] group-hover:text-[#C9A24D] transition-colors">
                  {track.title}
                </p>
              </div>

              {/* Ultra-thin completion rail */}
              <div className="mt-3 h-[2px] w-full overflow-hidden bg-white/[0.08]">
                <div
                  className="h-full transition-all duration-200"
                  style={{
                    width: `${pct}%`,
                    backgroundColor:
                      watched === total && total > 0
                        ? '#34D399'
                        : track.accentColor,
                  }}
                />
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Track Brief + Next-Up Guide Ribbon */}
      <div className="flex flex-col gap-4 rounded-sm border border-white/[0.08] bg-[#131319] px-4 py-3.5 lg:flex-row lg:items-center lg:justify-between">
        <div className="space-y-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#9A958C] font-mono tabular-nums">
            <span className="font-sans font-semibold text-[#F4EFE6]">
              当前路线：{activeTrack.title}
            </span>
            <span aria-hidden="true">·</span>
            <span>
              已看 <strong className="text-[#6EE7B7]">{activeWatchedCount}</strong> /{' '}
              {activeMovies.length} 部
            </span>
            <span aria-hidden="true">·</span>
            <span>全程参考时长约 {formatWatchHours(activeTotalMinutes)}</span>
          </div>
          <p className="text-xs leading-5 text-[#A5A096]">
            {activeTrack.subtitle}
          </p>
        </div>

        {/* Right: Next Up Action or Complete State */}
        <div className="flex flex-wrap items-center gap-3 shrink-0 border-t border-white/[0.06] pt-3 lg:border-t-0 lg:pt-0">
          {nextUpMovie ? (
            <>
              <div className="text-xs">
                <span className="text-[#9A958C]">下一部待看 </span>
                <span className="font-mono tabular-nums text-[#C9A24D]">
                  #{String(nextUpIndex).padStart(2, '0')}
                </span>
                <span className="ml-1.5 font-semibold text-[#F4EFE6]">
                  {nextUpMovie.title}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onOpenMovie(nextUpMovie)}
                  className="inline-flex items-center gap-1 rounded-sm border border-white/[0.12] bg-[#181822] px-3 py-1.5 text-xs font-medium text-[#F4EFE6] transition-colors hover:border-[#C9A24D]/60 hover:text-[#C9A24D] cursor-pointer whitespace-nowrap"
                >
                  打开档案
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onToggleWatchStatus(nextUpMovie.id, 'watched')}
                  className="inline-flex items-center gap-1 rounded-sm bg-[#10382B] px-3 py-1.5 text-xs font-medium text-[#6EE7B7] transition-colors hover:bg-[#154A39] cursor-pointer whitespace-nowrap"
                >
                  <Check className="h-3.5 w-3.5" />
                  标记已看
                </button>
              </div>
            </>
          ) : isTrackComplete ? (
            <div className="flex items-center gap-3 text-xs">
              <span className="inline-flex items-center gap-1.5 font-medium text-[#6EE7B7]">
                <CheckCheck className="h-4 w-4" />
                本路线全部 {activeMovies.length} 部作品已完成打卡
              </span>
              <button
                type="button"
                onClick={() =>
                  onBatchMarkWatched(activeTrack.movieIds, false)
                }
                className="text-[#9A958C] hover:text-[#F4EFE6] underline underline-offset-4 cursor-pointer whitespace-nowrap"
              >
                重置本路线状态
              </button>
            </div>
          ) : null}

          {!isTrackComplete && activeTrackId !== 'all' && (
            <button
              type="button"
              onClick={() => onBatchMarkWatched(activeTrack.movieIds, true)}
              className="text-[11px] text-[#8E8980] hover:text-[#C9A24D] transition-colors cursor-pointer whitespace-nowrap"
            >
              全标已看
            </button>
          )}
        </div>
      </div>
    </section>
  );
};
