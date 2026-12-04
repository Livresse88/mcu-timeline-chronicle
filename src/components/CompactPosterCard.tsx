import React from 'react';
import { Check, Bookmark, Clock, ArrowUpRight } from 'lucide-react';
import { Movie, TimelineSortMode, WatchStatus } from '../types/mcu';
import { HERO_MAP } from '../data/mcuHeroes';
import { HeroEmblem } from './HeroEmblem';
import { WatchStatusControl } from './WatchStatusControl';

interface CompactPosterCardProps {
  movie: Movie;
  sortMode: TimelineSortMode;
  trackPosition?: number;
  watchStatus?: WatchStatus;
  isNextUp?: boolean;
  onToggleWatchStatus: (movieId: string, status: WatchStatus) => void;
  onOpenMovie: (movie: Movie) => void;
}

export const CompactPosterCard: React.FC<CompactPosterCardProps> = ({
  movie,
  sortMode,
  trackPosition,
  watchStatus,
  isNextUp = false,
  onToggleWatchStatus,
  onOpenMovie,
}) => {
  const orderNum =
    trackPosition !== undefined
      ? trackPosition
      : sortMode === 'chronological'
      ? movie.chronoOrder
      : movie.releaseOrder;

  const primaryHero = movie.heroIds
    .map((id) => HERO_MAP.get(id))
    .find(Boolean);

  const isSeries = movie.mediaType === 'series';
  const accent = isSeries ? '#7DD3FC' : movie.accentColor || '#C9A24D';
  const isWatched = watchStatus === 'watched';
  const isWatchlist = watchStatus === 'watchlist';

  return (
    <article
      onClick={() => onOpenMovie(movie)}
      className={`group relative flex flex-col overflow-hidden rounded-sm border bg-[#131319] transition-all duration-150 hover:-translate-y-0.5 cursor-pointer ${
        isNextUp
          ? 'border-[#C9A24D]/70 hover:border-[#C9A24D]'
          : isWatched
          ? 'border-[#34D399]/30 hover:border-[#34D399]/60'
          : 'border-white/[0.08] hover:border-white/[0.22]'
      }`}
    >
      {/* Procedural Archival Poster Canvas (100% offline vector aesthetic) */}
      <div
        className="relative flex aspect-[4/5] flex-col justify-between overflow-hidden border-b border-white/[0.08] p-4"
        style={{
          background: `radial-gradient(circle at 80% 18%, ${accent}26 0%, #14141D 52%, #0C0C11 100%)`,
        }}
      >
        {/* Subtle geometric framing lines */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-2.5 border border-white/[0.06]"
        />

        {/* Top Poster Metadata Row */}
        <div className="relative z-10 flex items-center justify-between gap-2 text-[11px] font-mono tabular-nums">
          <span className="font-semibold text-[#C9A24D]">
            {String(orderNum).padStart(2, '0')} · P{movie.phase}
          </span>
          <span className="flex items-center gap-1 font-sans">
            {isNextUp ? (
              <span className="text-[#E7CA7E] font-semibold">下一部待看</span>
            ) : isWatched ? (
              <span className="inline-flex items-center gap-1 text-[#6EE7B7] font-medium">
                <Check className="h-3 w-3" />
                已看
              </span>
            ) : isWatchlist ? (
              <span className="inline-flex items-center gap-1 text-[#E7CA7E] font-medium">
                <Bookmark className="h-3 w-3" />
                想看
              </span>
            ) : (
              <span className={isSeries ? 'text-[#7DD3FC]' : 'text-[#9A958C]'}>
                {isSeries ? '漫威剧集' : '院线电影'}
              </span>
            )}
          </span>
        </div>

        {/* Center Geometric Hero Emblem Motif */}
        <div className="relative z-10 my-auto flex flex-col items-center justify-center py-3">
          <div
            className="flex h-20 w-20 items-center justify-center rounded-full border border-white/[0.1] bg-[#0B0B0E]/65 transition-transform duration-200 group-hover:scale-105"
            style={{
              boxShadow: `0 0 32px ${accent}1F`,
            }}
          >
            {primaryHero ? (
              <HeroEmblem
                type={primaryHero.emblem}
                color={accent}
                size={46}
              />
            ) : (
              <span className="font-editorial text-2xl text-[#C9A24D]">M</span>
            )}
          </div>
          <span className="mt-3 font-mono tabular-nums text-[11px] tracking-[0.18em] text-[#9A958C]">
            {sortMode === 'chronological'
              ? `剧情 ${movie.chronoYear}`
              : `${isSeries ? '首播' : '上映'} ${movie.releaseYear}`}
          </span>
        </div>

        {/* Bottom Poster Title Lockup */}
        <div className="relative z-10 space-y-1">
          <h3 className="font-editorial text-base font-semibold leading-snug text-[#F4EFE6] line-clamp-2 transition-colors group-hover:text-[#C9A24D]">
            {movie.title}
          </h3>
          <p className="truncate text-[11px] text-[#8E8980]">
            {movie.englishTitle}
          </p>
        </div>
      </div>

      {/* Compact Archival Footer with Quick Watch Toggle */}
      <div className="flex flex-1 flex-col justify-between gap-3 p-3.5">
        <div className="flex items-center justify-between gap-2 text-[11px] text-[#9A958C] font-mono tabular-nums">
          <span className="inline-flex items-center gap-1 truncate">
            <Clock className="h-3 w-3 shrink-0" />
            {isSeries
              ? `${movie.seasons ?? 1}季${movie.episodes ?? 6}集`
              : `${movie.runtimeMinutes}m`}
            <span aria-hidden="true">·</span>
            <span>{movie.releaseYear}</span>
          </span>
          <span className="inline-flex items-center gap-0.5 font-sans text-[#C9A24D] opacity-80 group-hover:opacity-100 whitespace-nowrap">
            档案
            <ArrowUpRight className="h-3 w-3" />
          </span>
        </div>

        <div className="flex items-center justify-between gap-2 border-t border-white/[0.06] pt-2.5">
          <WatchStatusControl
            status={watchStatus}
            onToggle={(next) => onToggleWatchStatus(movie.id, next)}
            size="sm"
          />
          <span className="truncate text-[11px] text-[#7F7A72]">
            {movie.saga === 'infinity' ? '无限传奇' : '多元宇宙'}
          </span>
        </div>
      </div>
    </article>
  );
};
