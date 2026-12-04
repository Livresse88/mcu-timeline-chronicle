import React, { useEffect, useMemo, useState } from 'react';
import {
  Search,
  ArrowUpRight,
  SlidersHorizontal,
  RotateCcw,
  Calendar,
  Clock,
  LayoutGrid,
  List,
  HardDriveDownload,
  CheckCheck,
} from 'lucide-react';
import {
  MediaTypeFilter,
  Movie,
  PhaseNumber,
  SagaId,
  TimelineSortMode,
  TimelineViewMode,
  WatchStatus,
  WatchStatusFilter,
} from '../types/mcu';
import { MCU_MOVIES } from '../data/mcuMovies';
import { HERO_GROUP_META, MCU_HEROES, HERO_MAP } from '../data/mcuHeroes';
import { MCU_EVENTS } from '../data/mcuEvents';
import {
  VIEWING_TRACK_MAP,
  computeWatchSummary,
  formatWatchHours,
} from '../data/viewingTracks';
import { VaultArchitectureArt } from './HeroEmblem';
import { PWAInstallButton } from './PWAInstallButton';
import { ViewingTracksPanel } from './ViewingTracksPanel';
import { PhaseJumpRail, PHASE_LABELS } from './PhaseJumpRail';
import { WatchStatusControl } from './WatchStatusControl';
import { CompactPosterCard } from './CompactPosterCard';

interface TimelineViewProps {
  sortMode: TimelineSortMode;
  onSortModeChange: (mode: TimelineSortMode) => void;
  watchStatusMap: Record<string, WatchStatus>;
  onToggleWatchStatus: (movieId: string, status: WatchStatus) => void;
  onBatchMarkWatched: (movieIds: string[], markWatched: boolean) => void;
  onOpenBackupModal: () => void;
  onOpenMovie: (movie: Movie) => void;
  onSelectHero: (heroId: string) => void;
  onSelectEvent: (eventId: string) => void;
  onNavigateHeroes: () => void;
}

const EVENT_MAP = new Map(MCU_EVENTS.map((e) => [e.id, e]));
const MOVIE_MAP = new Map(MCU_MOVIES.map((m) => [m.id, m]));
const VIEW_MODE_STORAGE_KEY = 'mcu_timeline_view_mode_v1';

function loadSavedViewMode(): TimelineViewMode {
  try {
    const saved = localStorage.getItem(VIEW_MODE_STORAGE_KEY);
    return saved === 'grid' ? 'grid' : 'spine';
  } catch {
    return 'spine';
  }
}

export const TimelineView: React.FC<TimelineViewProps> = ({
  sortMode,
  onSortModeChange,
  watchStatusMap,
  onToggleWatchStatus,
  onBatchMarkWatched,
  onOpenBackupModal,
  onOpenMovie,
  onSelectHero,
  onSelectEvent,
  onNavigateHeroes,
}) => {
  const [viewMode, setViewMode] = useState<TimelineViewMode>(loadSavedViewMode);
  const [activeTrackId, setActiveTrackId] = useState<string>('all');
  const [watchFilter, setWatchFilter] = useState<WatchStatusFilter>('all');
  const [mediaFilter, setMediaFilter] = useState<MediaTypeFilter>('all');
  const [sagaFilter, setSagaFilter] = useState<SagaId>('all');
  const [phaseFilter, setPhaseFilter] = useState<PhaseNumber | 'all'>('all');
  const [heroFilter, setHeroFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activePhase, setActivePhase] = useState<PhaseNumber | null>(1);

  useEffect(() => {
    try {
      localStorage.setItem(VIEW_MODE_STORAGE_KEY, viewMode);
    } catch {
      // Ignore storage failures
    }
  }, [viewMode]);

  const movieCount = useMemo(
    () => MCU_MOVIES.filter((m) => m.mediaType === 'movie').length,
    []
  );
  const seriesCount = useMemo(
    () => MCU_MOVIES.filter((m) => m.mediaType === 'series').length,
    []
  );

  const globalWatchSummary = useMemo(
    () => computeWatchSummary(MCU_MOVIES, watchStatusMap),
    [watchStatusMap]
  );

  const activeTrack = useMemo(
    () => VIEWING_TRACK_MAP.get(activeTrackId),
    [activeTrackId]
  );

  const trackOrderIndex = useMemo(() => {
    if (!activeTrack || activeTrack.id === 'all') return null;
    return new Map<string, number>(
      activeTrack.movieIds.map((id, idx) => [id, idx + 1])
    );
  }, [activeTrack]);

  const filteredMovies = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = MCU_MOVIES.filter((movie) => {
      if (trackOrderIndex && !trackOrderIndex.has(movie.id)) return false;
      if (mediaFilter !== 'all' && movie.mediaType !== mediaFilter) return false;
      if (sagaFilter !== 'all' && movie.saga !== sagaFilter) return false;
      if (phaseFilter !== 'all' && movie.phase !== phaseFilter) return false;
      if (heroFilter !== 'all' && !movie.heroIds.includes(heroFilter)) {
        return false;
      }

      const status = watchStatusMap[movie.id];
      if (watchFilter === 'watched' && status !== 'watched') return false;
      if (watchFilter === 'watchlist' && status !== 'watchlist') return false;
      if (watchFilter === 'unwatched' && status === 'watched') return false;

      if (q) {
        const heroNames = movie.heroIds
          .map((id) => HERO_MAP.get(id)?.name ?? '')
          .join(' ')
          .toLowerCase();
        const eventTitles = movie.eventIds
          .map((id) => EVENT_MAP.get(id)?.title ?? '')
          .join(' ')
          .toLowerCase();
        const combined =
          `${movie.title} ${movie.englishTitle} ${movie.chronoYear} ${movie.releaseYear} ${movie.synopsis} ${movie.keyArtifacts.join(' ')} ${heroNames} ${eventTitles}`.toLowerCase();
        if (!combined.includes(q)) return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (trackOrderIndex) {
        return (
          (trackOrderIndex.get(a.id) ?? 999) -
          (trackOrderIndex.get(b.id) ?? 999)
        );
      }
      return sortMode === 'chronological'
        ? a.chronoOrder - b.chronoOrder
        : a.releaseOrder - b.releaseOrder;
    });
  }, [
    trackOrderIndex,
    mediaFilter,
    sagaFilter,
    phaseFilter,
    heroFilter,
    watchFilter,
    watchStatusMap,
    searchQuery,
    sortMode,
  ]);

  const filteredSummary = useMemo(
    () => computeWatchSummary(filteredMovies, watchStatusMap),
    [filteredMovies, watchStatusMap]
  );

  const nextUpMovieId = useMemo(() => {
    const firstUnwatched = filteredMovies.find(
      (m) => watchStatusMap[m.id] !== 'watched'
    );
    return firstUnwatched?.id ?? null;
  }, [filteredMovies, watchStatusMap]);

  // Whether we group cleanly into contiguous Phase 1..6 chapters with chapter banners
  const isPhaseGrouped =
    activeTrackId === 'all' &&
    sortMode === 'release' &&
    phaseFilter === 'all';

  const groupedByPhase = useMemo(() => {
    if (!isPhaseGrouped) return null;
    const phases: PhaseNumber[] = [1, 2, 3, 4, 5, 6];
    return phases
      .map((phase) => ({
        phase,
        movies: filteredMovies.filter((m) => m.phase === phase),
      }))
      .filter((g) => g.movies.length > 0);
  }, [isPhaseGrouped, filteredMovies]);

  // First movie ID per phase in non-grouped order so PhaseJumpRail works in EVERY mode
  const firstMovieIdByPhase = useMemo(() => {
    const map = new Map<PhaseNumber, string>();
    for (const m of filteredMovies) {
      if (!map.has(m.phase)) {
        map.set(m.phase, m.id);
      }
    }
    return map;
  }, [filteredMovies]);

  // Track currently visible phase as user scrolls
  useEffect(() => {
    const nodes = Array.from(
      document.querySelectorAll<HTMLElement>('[data-phase-section]')
    );
    if (nodes.length === 0) {
      setActivePhase(null);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              a.boundingClientRect.top - b.boundingClientRect.top
          );
        if (visible.length > 0) {
          const p = Number(
            visible[0].target.getAttribute('data-phase-section')
          ) as PhaseNumber;
          if (p >= 1 && p <= 6) {
            setActivePhase(p);
          }
        }
      },
      {
        rootMargin: '-140px 0px -65% 0px',
        threshold: 0,
      }
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [filteredMovies, viewMode, isPhaseGrouped]);

  const handleJumpToPhase = (phase: PhaseNumber) => {
    const el = document.getElementById(`phase-anchor-${phase}`);
    if (el) {
      setActivePhase(phase);
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const hasFilters =
    activeTrackId !== 'all' ||
    watchFilter !== 'all' ||
    mediaFilter !== 'all' ||
    sagaFilter !== 'all' ||
    phaseFilter !== 'all' ||
    heroFilter !== 'all' ||
    searchQuery.trim() !== '';

  const resetFilters = () => {
    setActiveTrackId('all');
    setWatchFilter('all');
    setMediaFilter('all');
    setSagaFilter('all');
    setPhaseFilter('all');
    setHeroFilter('all');
    setSearchQuery('');
  };

  const renderSpineCard = (
    movie: Movie,
    anchorPhase?: PhaseNumber
  ) => {
    const orderNum = trackOrderIndex
      ? trackOrderIndex.get(movie.id) ?? movie.chronoOrder
      : sortMode === 'chronological'
      ? movie.chronoOrder
      : movie.releaseOrder;
    const primaryTimeLabel =
      sortMode === 'chronological'
        ? movie.chronoYear
        : String(movie.releaseYear);
    const secondaryTimeLabel =
      sortMode === 'chronological'
        ? `${movie.mediaType === 'series' ? '首播' : '上映'} ${movie.releaseYear}`
        : `剧情 ${movie.chronoYear}`;
    const linkedHeroes = movie.heroIds
      .map((id) => HERO_MAP.get(id))
      .filter(Boolean);
    const linkedEvents = movie.eventIds
      .map((id) => EVENT_MAP.get(id))
      .filter(Boolean);
    const watchStatus = watchStatusMap[movie.id];
    const isWatched = watchStatus === 'watched';
    const isNextUp = movie.id === nextUpMovieId && activeTrackId !== 'all';

    return (
      <li
        key={movie.id}
        id={anchorPhase ? `phase-anchor-${anchorPhase}` : undefined}
        data-phase-section={anchorPhase ? String(anchorPhase) : undefined}
        className="relative grid grid-cols-1 sm:grid-cols-[110px_1fr] gap-3 sm:gap-9 pl-10 sm:pl-0 scroll-mt-44"
      >
        {/* Left Year Column (Desktop) */}
        <div className="hidden sm:flex flex-col items-end pt-5 pr-2 text-right">
          <span className="font-mono tabular-nums text-base font-semibold text-[#C9A24D]">
            {primaryTimeLabel}
          </span>
          <span className="mt-1 font-mono tabular-nums text-[11px] text-[#9A958C]">
            {secondaryTimeLabel}
          </span>
        </div>

        {/* Spine Marker Node */}
        <div
          aria-hidden="true"
          className={`absolute top-6 left-[12px] sm:left-[119px] flex h-[15px] w-[15px] items-center justify-center rounded-full border bg-[#0B0B0E] ${
            isWatched ? 'border-[#34D399]' : 'border-[#C9A24D]'
          }`}
        >
          <span
            className="h-[5px] w-[5px] rounded-full"
            style={{
              backgroundColor: isWatched
                ? '#34D399'
                : movie.mediaType === 'series'
                ? '#38BDF8'
                : movie.saga === 'multiverse'
                ? '#D91E2A'
                : '#C9A24D',
            }}
          />
        </div>

        {/* Movie / Series Archive Card */}
        <article
          className={`group rounded-sm border bg-[#131319] p-5 sm:p-6 transition-colors hover:bg-[#16161F] ${
            isNextUp
              ? 'border-[#C9A24D]/65 hover:border-[#C9A24D]'
              : isWatched
              ? 'border-[#34D399]/25 hover:border-[#34D399]/50'
              : 'border-white/[0.08] hover:border-white/[0.2]'
          }`}
        >
          {/* Quiet unboxed metadata line + Watch toggle */}
          <div className="flex flex-wrap items-center justify-between gap-2.5 text-xs text-[#9A958C]">
            <div className="flex flex-wrap items-center gap-2 font-mono tabular-nums">
              <span className="text-[#C9A24D] font-semibold">
                {String(orderNum).padStart(2, '0')}
              </span>
              <span aria-hidden="true">/</span>
              <span
                className={`font-sans font-medium ${
                  movie.mediaType === 'series'
                    ? 'text-[#7DD3FC]'
                    : 'text-[#D6D1C8]'
                }`}
              >
                {movie.mediaType === 'series' ? '漫威剧集' : '院线电影'}
              </span>
              <span aria-hidden="true">·</span>
              <span className="sm:hidden text-[#F4EFE6]">
                {primaryTimeLabel}
              </span>
              <span className="sm:hidden" aria-hidden="true">
                ·
              </span>
              <span className="font-sans">
                {movie.saga === 'infinity' ? '无限传奇' : '多元宇宙传奇'}
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-sans">第 {movie.phase} 阶段</span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3 w-3" />
                {movie.mediaType === 'series'
                  ? `${movie.seasons ?? 1}季${movie.episodes ?? 6}集`
                  : `${movie.runtimeMinutes}m`}
              </span>
              <span aria-hidden="true" className="hidden md:inline">
                ·
              </span>
              <span className="hidden md:inline items-center gap-1">
                <Calendar className="inline h-3 w-3 mr-1" />
                {movie.releaseDate}
              </span>
              {isNextUp && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="font-sans font-semibold text-[#E7CA7E]">
                    当前路线下一部待看
                  </span>
                </>
              )}
            </div>

            <div className="flex items-center gap-3">
              <WatchStatusControl
                status={watchStatus}
                onToggle={(next) => onToggleWatchStatus(movie.id, next)}
                size="sm"
              />
              <button
                type="button"
                onClick={() => onOpenMovie(movie)}
                className="inline-flex items-center gap-1 text-xs font-medium text-[#C9A24D] transition-colors hover:text-[#F4EFE6] cursor-pointer whitespace-nowrap"
              >
                查看档案
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* Title & Era */}
          <div className="mt-2.5 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
            <button
              type="button"
              onClick={() => onOpenMovie(movie)}
              className="text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A24D] rounded-sm"
            >
              <h2 className="font-editorial text-xl sm:text-2xl font-semibold text-[#F4EFE6] transition-colors group-hover:text-[#C9A24D]">
                {movie.title}
              </h2>
            </button>
            <span className="text-xs text-[#7F7A72]">{movie.englishTitle}</span>
          </div>

          {/* Synopsis & Turning Point */}
          <p className="mt-3 text-sm leading-6 text-[#C8C3BA] max-w-4xl">
            {movie.synopsis}
          </p>

          <p className="mt-2.5 text-xs leading-5 text-[#9A958C]">
            <span className="text-[#C9A24D] font-medium">关键转折：</span>
            {movie.turningPoint}
          </p>

          {/* Cross-Links Row: Heroes + Events */}
          <div className="mt-5 flex flex-col gap-3 border-t border-white/[0.06] pt-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs">
              <span className="text-[#7F7A72] shrink-0">核心英雄：</span>
              {linkedHeroes.length === 0 ? (
                <span className="text-[#9A958C]">独立英雄团队（详见档案综述）</span>
              ) : (
                <>
                  {linkedHeroes.slice(0, 6).map((hero) =>
                    hero ? (
                      <button
                        key={hero.id}
                        type="button"
                        onClick={() => onSelectHero(hero.id)}
                        className="text-[#E6E0D6] underline decoration-white/20 underline-offset-4 transition-colors hover:text-[#D91E2A] hover:decoration-[#D91E2A] cursor-pointer whitespace-nowrap"
                      >
                        {hero.name}
                      </button>
                    ) : null
                  )}
                  {linkedHeroes.length > 6 && (
                    <button
                      type="button"
                      onClick={() => onOpenMovie(movie)}
                      className="font-mono tabular-nums text-[#9A958C] hover:text-[#C9A24D] cursor-pointer"
                    >
                      +{linkedHeroes.length - 6} 位
                    </button>
                  )}
                </>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs">
              <span className="text-[#7F7A72] shrink-0">关联事件：</span>
              {linkedEvents.map((ev) =>
                ev ? (
                  <button
                    key={ev.id}
                    type="button"
                    onClick={() => onSelectEvent(ev.id)}
                    className="text-[#C9A24D] underline decoration-[#C9A24D]/35 underline-offset-4 transition-colors hover:text-[#F4EFE6] hover:decoration-[#F4EFE6] cursor-pointer whitespace-nowrap"
                  >
                    {ev.title}
                  </button>
                ) : null
              )}
            </div>
          </div>
        </article>
      </li>
    );
  };

  return (
    <div className="mx-auto max-w-[1400px] px-4 py-8 sm:px-6 lg:px-8">
      {/* Editorial Exhibition Hero Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch border-b border-white/[0.08] pb-10">
        <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <p className="text-xs tracking-[0.2em] text-[#C9A24D]">
              无限传奇至多元宇宙 · 全景编年档案与离线观影伴侣
            </p>
            <h1 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-semibold leading-[1.15] text-[#F4EFE6]">
              漫威影视宇宙时间线与英雄编年史
            </h1>
            <p className="max-w-2xl text-sm sm:text-base leading-7 text-[#B6B1A8]">
              收录从第一阶段至第六阶段的 {movieCount} 部官方院线电影与{' '}
              {seriesCount} 部漫威剧集，支持个人观影打卡进度、6 条精选主题补番路线、阶段快速定位与紧凑海报墙浏览，并可安装为可离线使用的独立应用。
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={onNavigateHeroes}
              className="rounded-sm bg-[#D91E2A] px-5 py-2.5 text-sm font-semibold text-[#F4EFE6] transition-colors hover:bg-[#EE2936] cursor-pointer whitespace-nowrap"
            >
              探索英雄成长路径图
            </button>
            <button
              type="button"
              onClick={() =>
                onSortModeChange(
                  sortMode === 'chronological' ? 'release' : 'chronological'
                )
              }
              className="rounded-sm border border-white/[0.14] bg-[#15151D] px-5 py-2.5 text-sm font-medium text-[#F4EFE6] transition-colors hover:border-[#C9A24D]/60 cursor-pointer whitespace-nowrap"
            >
              切换为
              {sortMode === 'chronological' ? '发行上映顺序' : '剧情编年顺序'}
            </button>
            <PWAInstallButton variant="hero" />
          </div>
        </div>

        <div className="lg:col-span-5 min-h-[220px] lg:min-h-[280px]">
          <VaultArchitectureArt />
        </div>
      </section>

      {/* Operational Archival & Personal Watch Progress Summary Strip */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-6 border-b border-white/[0.08] py-5">
        <div>
          <p className="text-xs text-[#9A958C]">收录官方影视</p>
          <p className="mt-1 font-mono tabular-nums text-2xl font-semibold text-[#F4EFE6]">
            {MCU_MOVIES.length}{' '}
            <span className="text-xs font-sans font-normal text-[#9A958C]">
              部（{movieCount} 电影 · {seriesCount} 剧集）
            </span>
          </p>
        </div>

        <div>
          <div className="flex items-center justify-between gap-2 text-xs text-[#9A958C]">
            <span>个人观影进度</span>
            <span className="font-mono tabular-nums text-[#6EE7B7]">
              {globalWatchSummary.completionPercent}%
            </span>
          </div>
          <p className="mt-1 font-mono tabular-nums text-2xl font-semibold text-[#6EE7B7]">
            {globalWatchSummary.watchedCount}
            <span className="text-sm font-normal text-[#9A958C]">
              {' '}
              / {globalWatchSummary.totalWorks} 部
            </span>
          </p>
          <div className="mt-2 h-[3px] w-full overflow-hidden bg-white/[0.08]">
            <div
              className="h-full bg-[#34D399] transition-all duration-200"
              style={{ width: `${globalWatchSummary.completionPercent}%` }}
            />
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between gap-2 text-xs text-[#9A958C]">
            <span>已看参考时长</span>
            <button
              type="button"
              onClick={onOpenBackupModal}
              className="inline-flex items-center gap-1 text-[#C9A24D] hover:text-[#F4EFE6] transition-colors cursor-pointer whitespace-nowrap"
            >
              <HardDriveDownload className="h-3 w-3" />
              备份/恢复
            </button>
          </div>
          <p className="mt-1 font-mono tabular-nums text-2xl font-semibold text-[#C9A24D]">
            {formatWatchHours(globalWatchSummary.watchedMinutes)}
          </p>
          <p className="mt-1 text-[11px] font-mono tabular-nums text-[#8E8980]">
            想看清单 {globalWatchSummary.watchlistCount} 部 · 全片单约{' '}
            {formatWatchHours(globalWatchSummary.totalMinutes)}
          </p>
        </div>

        <div>
          <p className="text-xs text-[#9A958C]">全阶段英雄与宇宙事件</p>
          <p className="mt-1 font-mono tabular-nums text-2xl font-semibold text-[#F4EFE6]">
            {MCU_HEROES.length}
            <span className="text-xs font-sans font-normal text-[#9A958C]">
              {' '}
              位英雄 · {MCU_EVENTS.length} 段因果编年
            </span>
          </p>
          <p className="mt-1 text-[11px] text-[#8E8980]">
            当前排序：
            {activeTrackId !== 'all'
              ? '补番路线推荐序'
              : sortMode === 'chronological'
              ? '漫威宇宙剧情编年'
              : '真实发行上映顺序'}
          </p>
        </div>
      </section>

      {/* Curated Viewing Tracks & Next-Up Guide */}
      <ViewingTracksPanel
        activeTrackId={activeTrackId}
        onSelectTrack={(trackId) => {
          setActiveTrackId(trackId);
          if (trackId !== 'all') {
            setPhaseFilter('all');
            setSagaFilter('all');
          }
        }}
        movieMap={MOVIE_MAP}
        watchStatusMap={watchStatusMap}
        onOpenMovie={onOpenMovie}
        onToggleWatchStatus={onToggleWatchStatus}
        onBatchMarkWatched={onBatchMarkWatched}
      />

      {/* Workspace Control Toolbar + Phase Quick-Jump Rail
          Note: md:sticky keeps mobile aggregate sticky height <= 15% of viewport */}
      <section
        aria-label="时间线视图、排序与筛选工具栏"
        className="md:sticky md:top-[57px] z-30 -mx-4 border-b border-white/[0.08] bg-[#0B0B0E]/95 px-4 py-3.5 backdrop-blur-md sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8"
      >
        <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
          {/* Left: View Mode Toggle + Sort Mode + Watch Status Filter */}
          <div className="flex flex-wrap items-center gap-2.5">
            {/* Dual View Mode Switch: Spine vs Compact Poster Grid */}
            <div
              role="group"
              aria-label="视图切换"
              className="inline-flex rounded-sm border border-white/[0.1] bg-[#131319] p-1"
            >
              <button
                type="button"
                onClick={() => setViewMode('spine')}
                className={`inline-flex items-center gap-1.5 rounded-sm px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  viewMode === 'spine'
                    ? 'bg-[#252532] text-[#F4EFE6]'
                    : 'text-[#9A958C] hover:text-[#F4EFE6]'
                }`}
              >
                <List className="h-3.5 w-3.5" />
                编年长轴
              </button>
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                className={`inline-flex items-center gap-1.5 rounded-sm px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  viewMode === 'grid'
                    ? 'bg-[#252532] text-[#C9A24D]'
                    : 'text-[#9A958C] hover:text-[#F4EFE6]'
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" />
                紧凑海报墙
              </button>
            </div>

            {/* Sort Order Switch */}
            <div
              role="group"
              aria-label="排序方式"
              className="inline-flex rounded-sm border border-white/[0.1] bg-[#131319] p-1"
            >
              <button
                type="button"
                onClick={() => {
                  setActiveTrackId('all');
                  onSortModeChange('chronological');
                }}
                className={`rounded-sm px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeTrackId === 'all' && sortMode === 'chronological'
                    ? 'bg-[#D91E2A] text-[#F4EFE6]'
                    : 'text-[#9A958C] hover:text-[#F4EFE6]'
                }`}
              >
                剧情编年
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveTrackId('all');
                  onSortModeChange('release');
                }}
                className={`rounded-sm px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeTrackId === 'all' && sortMode === 'release'
                    ? 'bg-[#D91E2A] text-[#F4EFE6]'
                    : 'text-[#9A958C] hover:text-[#F4EFE6]'
                }`}
              >
                发行上映
              </button>
            </div>

            {/* Watch Progress Filter */}
            <div
              role="group"
              aria-label="按观影状态筛选"
              className="inline-flex rounded-sm border border-white/[0.1] bg-[#131319] p-1"
            >
              {(
                [
                  { id: 'all', label: '全部状态' },
                  { id: 'unwatched', label: '待看' },
                  { id: 'watchlist', label: '想看' },
                  { id: 'watched', label: '已看' },
                ] as { id: WatchStatusFilter; label: string }[]
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setWatchFilter(tab.id)}
                  className={`rounded-sm px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    watchFilter === tab.id
                      ? tab.id === 'watched'
                        ? 'bg-[#10382B] text-[#6EE7B7]'
                        : tab.id === 'watchlist'
                        ? 'bg-[#332712] text-[#E7CA7E]'
                        : 'bg-[#252532] text-[#F4EFE6]'
                      : 'text-[#9A958C] hover:text-[#F4EFE6]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Media Type Filter */}
            <div
              role="group"
              aria-label="作品类型筛选"
              className="inline-flex rounded-sm border border-white/[0.1] bg-[#131319] p-1"
            >
              {(
                [
                  { id: 'all', label: '影剧' },
                  { id: 'movie', label: '电影' },
                  { id: 'series', label: '剧集' },
                ] as { id: MediaTypeFilter; label: string }[]
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setMediaFilter(tab.id)}
                  className={`rounded-sm px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    mediaFilter === tab.id
                      ? 'bg-[#252532] text-[#F4EFE6]'
                      : 'text-[#9A958C] hover:text-[#F4EFE6]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Right: Saga/Phase/Hero Selects + Search */}
          <div className="flex flex-wrap items-center gap-2">
            <SlidersHorizontal className="hidden sm:block h-3.5 w-3.5 text-[#9A958C]" />

            <select
              aria-label="按传奇筛选"
              value={sagaFilter}
              onChange={(e) => setSagaFilter(e.target.value as SagaId)}
              className="h-9 rounded-sm border border-white/[0.1] bg-[#131319] px-2.5 text-xs text-[#F4EFE6] focus:border-[#C9A24D] focus:outline-none cursor-pointer"
            >
              <option value="all">全部传奇</option>
              <option value="infinity">无限传奇（P1–P3）</option>
              <option value="multiverse">多元宇宙（P4–P6）</option>
            </select>

            <select
              aria-label="按阶段筛选"
              value={phaseFilter}
              onChange={(e) =>
                setPhaseFilter(
                  e.target.value === 'all'
                    ? 'all'
                    : (Number(e.target.value) as PhaseNumber)
                )
              }
              className="h-9 rounded-sm border border-white/[0.1] bg-[#131319] px-2.5 text-xs text-[#F4EFE6] focus:border-[#C9A24D] focus:outline-none cursor-pointer"
            >
              <option value="all">全部阶段（P1–P6）</option>
              <option value="1">第一阶段（Phase 1）</option>
              <option value="2">第二阶段（Phase 2）</option>
              <option value="3">第三阶段（Phase 3）</option>
              <option value="4">第四阶段（Phase 4）</option>
              <option value="5">第五阶段（Phase 5）</option>
              <option value="6">第六阶段（Phase 6）</option>
            </select>

            <select
              aria-label="按出场英雄筛选"
              value={heroFilter}
              onChange={(e) => setHeroFilter(e.target.value)}
              className="h-9 max-w-[175px] rounded-sm border border-white/[0.1] bg-[#131319] px-2.5 text-xs text-[#F4EFE6] focus:border-[#C9A24D] focus:outline-none cursor-pointer"
            >
              <option value="all">全部 {MCU_HEROES.length} 位英雄</option>
              {HERO_GROUP_META.map((grp) => (
                <optgroup key={grp.id} label={grp.label}>
                  {MCU_HEROES.filter((h) => h.group === grp.id).map((hero) => (
                    <option key={hero.id} value={hero.id}>
                      {hero.name}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>

            <div className="relative min-w-[180px] flex-1 sm:flex-none">
              <Search className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-[#9A958C]" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="搜索作品、角色、神器..."
                aria-label="搜索漫威影视时间线"
                className="h-9 w-full sm:w-48 rounded-sm border border-white/[0.1] bg-[#131319] pr-3 pl-8 text-xs text-[#F4EFE6] placeholder-[#78746C] focus:border-[#C9A24D] focus:outline-none"
              />
            </div>

            {hasFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex h-9 items-center gap-1 rounded-sm border border-white/[0.1] px-2.5 text-xs text-[#C9A24D] transition-colors hover:border-[#C9A24D]/50 hover:bg-[#191923] cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                重置
              </button>
            )}
          </div>
        </div>

        {/* Exhibition Chapter Rail: Phase 1–6 Quick Jump */}
        <PhaseJumpRail
          activePhase={activePhase}
          phaseCounts={filteredSummary.byPhase}
          onJumpToPhase={handleJumpToPhase}
        />
      </section>

      {/* Main Content Area: Spine View OR Compact Poster Grid View */}
      <section className="pt-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-2 text-xs text-[#9A958C]">
          <span>
            正在展示{' '}
            <strong className="font-mono tabular-nums text-[#F4EFE6]">
              {filteredMovies.length}
            </strong>{' '}
            部作品（其中已看{' '}
            <strong className="font-mono tabular-nums text-[#6EE7B7]">
              {filteredSummary.watchedCount}
            </strong>{' '}
            部）· 点击片目展开完整档案，或直接勾选「已看 / 想看」
          </span>
          <span className="hidden sm:inline font-mono tabular-nums">
            {activeTrackId !== 'all'
              ? `${activeTrack?.title ?? ''} · 推荐观影序`
              : sortMode === 'chronological'
              ? '1943 → 2027 剧情编年序'
              : '2008 → 2026 阶段发行序'}
          </span>
        </div>

        {filteredMovies.length === 0 ? (
          <div className="rounded-sm border border-white/[0.08] bg-[#131319] px-6 py-16 text-center">
            <p className="font-editorial text-xl text-[#F4EFE6]">
              {watchFilter === 'watched'
                ? '当前筛选条件下还没有标记「已看」的作品'
                : watchFilter === 'watchlist'
                ? '您的「想看」清单目前为空'
                : '未检索到匹配的漫威影视档案'}
            </p>
            <p className="mt-2 text-sm text-[#9A958C]">
              {watchFilter === 'watched' || watchFilter === 'watchlist'
                ? '可以在时间线卡片或紧凑海报墙中一键勾选已看与想看，也可以先从「无限传奇速通主线」开始补番。'
                : '请尝试放宽观影状态、作品类型、传奇阶段或英雄筛选条件，或更换关键词。'}
            </p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={resetFilters}
                className="rounded-sm bg-[#D91E2A] px-4 py-2 text-xs font-semibold text-[#F4EFE6] hover:bg-[#EE2936] cursor-pointer"
              >
                恢复全部 {MCU_MOVIES.length} 部影视时间线
              </button>
              <button
                type="button"
                onClick={() => {
                  resetFilters();
                  setActiveTrackId('infinity-essentials');
                }}
                className="rounded-sm border border-white/[0.14] bg-[#181822] px-4 py-2 text-xs font-medium text-[#E7CA7E] hover:border-[#C9A24D] cursor-pointer"
              >
                开启「无限传奇速通主线」
              </button>
            </div>
          </div>
        ) : viewMode === 'grid' ? (
          /* COMPACT POSTER GRID VIEW */
          groupedByPhase ? (
            <div className="space-y-10">
              {groupedByPhase.map(({ phase, movies }) => {
                const phaseIds = movies.map((m) => m.id);
                const phaseWatched = movies.filter(
                  (m) => watchStatusMap[m.id] === 'watched'
                ).length;
                const allPhaseWatched = phaseWatched === movies.length;

                return (
                  <div
                    key={phase}
                    id={`phase-anchor-${phase}`}
                    data-phase-section={String(phase)}
                    className="scroll-mt-44 space-y-4"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-white/[0.08] pb-3">
                      <div className="flex flex-wrap items-baseline gap-3">
                        <span className="font-mono tabular-nums text-xs font-semibold text-[#C9A24D]">
                          PHASE 0{phase}
                        </span>
                        <h2 className="font-editorial text-xl font-semibold text-[#F4EFE6]">
                          {PHASE_LABELS[phase].title}
                        </h2>
                        <span className="font-mono tabular-nums text-xs text-[#7F7A72]">
                          {PHASE_LABELS[phase].era}
                        </span>
                      </div>
                      <div className="flex items-center gap-4 text-xs">
                        <span className="font-mono tabular-nums text-[#9A958C]">
                          已看{' '}
                          <strong className="text-[#6EE7B7]">
                            {phaseWatched}
                          </strong>{' '}
                          / {movies.length}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            onBatchMarkWatched(phaseIds, !allPhaseWatched)
                          }
                          className="inline-flex items-center gap-1 text-[#C9A24D] hover:text-[#F4EFE6] transition-colors cursor-pointer whitespace-nowrap"
                        >
                          <CheckCheck className="h-3.5 w-3.5" />
                          {allPhaseWatched ? '取消本阶段已看' : '本阶段全标已看'}
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                      {movies.map((movie) => (
                        <CompactPosterCard
                          key={movie.id}
                          movie={movie}
                          sortMode={sortMode}
                          watchStatus={watchStatusMap[movie.id]}
                          isNextUp={movie.id === nextUpMovieId}
                          onToggleWatchStatus={onToggleWatchStatus}
                          onOpenMovie={onOpenMovie}
                        />
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
              {filteredMovies.map((movie) => {
                const isFirstOfPhase =
                  firstMovieIdByPhase.get(movie.phase) === movie.id;
                return (
                  <div
                    key={movie.id}
                    id={isFirstOfPhase ? `phase-anchor-${movie.phase}` : undefined}
                    data-phase-section={
                      isFirstOfPhase ? String(movie.phase) : undefined
                    }
                    className="scroll-mt-44"
                  >
                    <CompactPosterCard
                      movie={movie}
                      sortMode={sortMode}
                      trackPosition={trackOrderIndex?.get(movie.id)}
                      watchStatus={watchStatusMap[movie.id]}
                      isNextUp={
                        movie.id === nextUpMovieId && activeTrackId !== 'all'
                      }
                      onToggleWatchStatus={onToggleWatchStatus}
                      onOpenMovie={onOpenMovie}
                    />
                  </div>
                );
              })}
            </div>
          )
        ) : /* CHRONOLOGICAL / RELEASE SPINE VIEW */
        groupedByPhase ? (
          <div className="space-y-12">
            {groupedByPhase.map(({ phase, movies }) => {
              const phaseIds = movies.map((m) => m.id);
              const phaseWatched = movies.filter(
                (m) => watchStatusMap[m.id] === 'watched'
              ).length;
              const allPhaseWatched = phaseWatched === movies.length;

              return (
                <div
                  key={phase}
                  id={`phase-anchor-${phase}`}
                  data-phase-section={String(phase)}
                  className="scroll-mt-44 space-y-5"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-white/[0.08] pb-3">
                    <div className="flex flex-wrap items-baseline gap-3">
                      <span className="font-mono tabular-nums text-xs font-semibold text-[#C9A24D]">
                        PHASE 0{phase}
                      </span>
                      <h2 className="font-editorial text-xl font-semibold text-[#F4EFE6]">
                        {PHASE_LABELS[phase].title}
                      </h2>
                      <span className="font-mono tabular-nums text-xs text-[#7F7A72]">
                        {PHASE_LABELS[phase].era}
                      </span>
                    </div>
                    <div className="flex items-center gap-4 text-xs">
                      <span className="font-mono tabular-nums text-[#9A958C]">
                        已看{' '}
                        <strong className="text-[#6EE7B7]">
                          {phaseWatched}
                        </strong>{' '}
                        / {movies.length}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          onBatchMarkWatched(phaseIds, !allPhaseWatched)
                        }
                        className="inline-flex items-center gap-1 text-[#C9A24D] hover:text-[#F4EFE6] transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <CheckCheck className="h-3.5 w-3.5" />
                        {allPhaseWatched ? '取消本阶段已看' : '本阶段全标已看'}
                      </button>
                    </div>
                  </div>

                  <div className="relative">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute top-2 bottom-2 left-[19px] sm:left-[126px] w-px bg-gradient-to-b from-[#C9A24D]/60 via-white/[0.12] to-[#D91E2A]/60"
                    />
                    <ol className="space-y-5">
                      {movies.map((movie) => renderSpineCard(movie))}
                    </ol>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="relative">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-2 bottom-2 left-[19px] sm:left-[126px] w-px bg-gradient-to-b from-[#C9A24D]/60 via-white/[0.12] to-[#D91E2A]/60"
            />
            <ol className="space-y-5">
              {filteredMovies.map((movie) => {
                const isFirstOfPhase =
                  firstMovieIdByPhase.get(movie.phase) === movie.id;
                return renderSpineCard(
                  movie,
                  isFirstOfPhase ? movie.phase : undefined
                );
              })}
            </ol>
          </div>
        )}
      </section>
    </div>
  );
};
