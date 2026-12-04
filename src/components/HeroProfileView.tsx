import React, { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Search,
  Sparkles,
  TrendingUp,
  Film,
  Clapperboard,
} from 'lucide-react';
import { Hero, HeroGroupFilter, Movie, PowerStats } from '../types/mcu';
import { HERO_GROUP_META, MCU_HEROES } from '../data/mcuHeroes';
import { MCU_MOVIES } from '../data/mcuMovies';
import { HeroEmblem } from './HeroEmblem';
import { PowerRadarChart } from './PowerRadarChart';
import { RelationshipGraph } from './RelationshipGraph';
import { ComicComparisonAccordion } from './ComicComparisonAccordion';

interface HeroProfileViewProps {
  selectedHeroId: string;
  onSelectHero: (heroId: string) => void;
  onOpenMovie: (movie: Movie) => void;
  onExportHeroChronicle: (heroId: string) => void;
  customStatsMap: Record<string, PowerStats>;
  onUpdateCustomStats: (heroId: string, stats: PowerStats) => void;
  onResetCustomStats: (heroId: string) => void;
}

const MOVIE_MAP = new Map(MCU_MOVIES.map((m) => [m.id, m]));

const STAGE_ACCENTS: Record<string, string> = {
  起源觉醒: '#C9A24D',
  身份锻造: '#38BDF8',
  巅峰高光: '#E0C178',
  危机低谷: '#9A958C',
  终局蜕变: '#D91E2A',
  多元新章: '#A855F7',
};

export const HeroProfileView: React.FC<HeroProfileViewProps> = ({
  selectedHeroId,
  onSelectHero,
  onOpenMovie,
  onExportHeroChronicle,
  customStatsMap,
  onUpdateCustomStats,
  onResetCustomStats,
}) => {
  const [heroSearch, setHeroSearch] = useState('');
  const [groupFilter, setGroupFilter] = useState<HeroGroupFilter>('all');

  const hero: Hero = useMemo(() => {
    return MCU_HEROES.find((h) => h.id === selectedHeroId) ?? MCU_HEROES[0];
  }, [selectedHeroId]);

  const filteredDirectory = useMemo(() => {
    const q = heroSearch.trim().toLowerCase();
    return MCU_HEROES.filter((h) => {
      if (groupFilter !== 'all' && h.group !== groupFilter) return false;
      if (!q) return true;
      return `${h.name} ${h.englishName} ${h.realName} ${h.affiliation} ${h.actor.name} ${h.actor.englishName}`
        .toLowerCase()
        .includes(q);
    });
  }, [heroSearch, groupFilter]);

  // SVG Growth Trajectory curve geometry
  const curveWidth = 680;
  const curveHeight = 148;
  const padX = 48;
  const padY = 26;
  const growthNodes = hero.growthPath;

  const curvePoints = growthNodes.map((node, i) => {
    const x =
      growthNodes.length === 1
        ? curveWidth / 2
        : padX + (i / (growthNodes.length - 1)) * (curveWidth - padX * 2);
    const y =
      curveHeight -
      padY -
      ((node.powerScore - 40) / 65) * (curveHeight - padY * 2);
    return { x, y: Math.max(18, Math.min(curveHeight - 24, y)), node };
  });

  const polylineStr = curvePoints
    .map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`)
    .join(' ');

  return (
    <div className="mx-auto max-w-[1400px] px-4 py-8 sm:px-6 lg:px-8 space-y-10">
      {/* Hero Directory Switcher with Faction Grouping & Actor Search */}
      <section aria-label="漫威英雄快速选择名录" className="space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs tracking-[0.18em] text-[#C9A24D]">
              全阶段英雄成长图谱 · {MCU_HEROES.length} 位漫威宇宙角色
            </p>
            <h1 className="mt-1 font-editorial text-2xl sm:text-3xl font-semibold text-[#F4EFE6]">
              选择英雄，探索跨影视成长路径与关系图谱
            </h1>
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[#9A958C]" />
            <input
              type="search"
              value={heroSearch}
              onChange={(e) => setHeroSearch(e.target.value)}
              placeholder="搜索英雄名、阵营或饰演演员..."
              aria-label="搜索英雄或演员"
              className="h-9 w-full rounded-sm border border-white/[0.1] bg-[#131319] pr-3 pl-8 text-xs text-[#F4EFE6] placeholder-[#78746C] focus:border-[#C9A24D] focus:outline-none"
            />
          </div>
        </div>

        {/* 5-Group Faction Filter Tabs */}
        <div
          role="group"
          aria-label="按阵营筛选英雄"
          className="flex flex-wrap items-center gap-2 border-b border-white/[0.08] pb-3"
        >
          <button
            type="button"
            onClick={() => setGroupFilter('all')}
            className={`rounded-sm px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
              groupFilter === 'all'
                ? 'bg-[#D91E2A] text-[#F4EFE6]'
                : 'border border-white/[0.08] bg-[#131319] text-[#9A958C] hover:text-[#F4EFE6]'
            }`}
          >
            全部英雄（{MCU_HEROES.length}）
          </button>
          {HERO_GROUP_META.map((grp) => {
            const count = MCU_HEROES.filter((h) => h.group === grp.id).length;
            const isActive = groupFilter === grp.id;
            return (
              <button
                key={grp.id}
                type="button"
                onClick={() => setGroupFilter(grp.id)}
                className={`rounded-sm px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  isActive
                    ? 'bg-[#252532] text-[#C9A24D] border border-[#C9A24D]/50'
                    : 'border border-white/[0.08] bg-[#131319] text-[#9A958C] hover:text-[#F4EFE6]'
                }`}
              >
                {grp.shortLabel}（{count}）
              </button>
            );
          })}
        </div>

        {/* Horizontal Directory Strip */}
        {filteredDirectory.length === 0 ? (
          <div className="rounded-sm border border-white/[0.08] bg-[#131319] px-5 py-6 text-xs text-[#9A958C] flex items-center justify-between">
            <span>未找到匹配的英雄或饰演演员，请尝试切换阵营或清空搜索词。</span>
            <button
              type="button"
              onClick={() => {
                setHeroSearch('');
                setGroupFilter('all');
              }}
              className="text-[#C9A24D] hover:text-[#F4EFE6] cursor-pointer"
            >
              显示全部英雄
            </button>
          </div>
        ) : (
          <div className="flex gap-2.5 overflow-x-auto pb-2">
            {filteredDirectory.map((item) => {
              const isSelected = item.id === hero.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectHero(item.id)}
                  className={`flex items-center gap-2.5 rounded-sm border px-3.5 py-2.5 text-left transition-colors shrink-0 cursor-pointer ${
                    isSelected
                      ? 'border-[#C9A24D] bg-[#1B1B25]'
                      : 'border-white/[0.08] bg-[#131319] hover:border-white/[0.22]'
                  }`}
                >
                  <HeroEmblem
                    type={item.emblem}
                    color={item.themeColor}
                    size={30}
                    className="shrink-0"
                  />
                  <div className="min-w-0">
                    <p
                      className={`text-xs font-semibold whitespace-nowrap ${
                        isSelected ? 'text-[#F4EFE6]' : 'text-[#D2CEC6]'
                      }`}
                    >
                      {item.name}
                    </p>
                    <p className="font-mono text-[10px] text-[#9A958C] whitespace-nowrap">
                      {item.englishName}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </section>

      {/* Hero Archival Dossier Masthead */}
      <section className="rounded-sm border border-white/[0.09] bg-[#131319] p-6 sm:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Emblem + Core Identity */}
          <div className="lg:col-span-8 flex flex-col sm:flex-row gap-6 items-start">
            <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-sm border border-white/[0.1] bg-[#0D0D13]">
              <HeroEmblem type={hero.emblem} color={hero.themeColor} size={74} />
            </div>

            <div className="space-y-3 min-w-0">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#9A958C]">
                <span className="text-[#C9A24D] font-medium">{hero.affiliation}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">活跃年代 {hero.activeSpan}</span>
                <span aria-hidden="true">·</span>
                <span>{hero.status}</span>
              </div>

              <div>
                <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#F4EFE6]">
                  {hero.name}
                  <span className="ml-3 text-base sm:text-lg font-normal text-[#9A958C]">
                    {hero.englishName}
                  </span>
                </h2>
                <p className="mt-1 text-sm text-[#C9A24D]">
                  {hero.realName} — {hero.aliasTitle}
                </p>
              </div>

              <p className="text-sm leading-7 text-[#D2CEC6] max-w-3xl">
                {hero.bio}
              </p>

              <p className="text-xs leading-6 text-[#9A958C]">
                <span className="text-[#F4EFE6] font-medium">核心能力构成：</span>
                {hero.abilitySummary}
              </p>
            </div>
          </div>

          {/* Right Quote + Direct Export CTA */}
          <div className="lg:col-span-4 flex flex-col justify-between space-y-5 border-t border-white/[0.08] pt-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-7">
            <div>
              <p className="text-xs text-[#9A958C] mb-2">角色代表台词</p>
              <blockquote className="font-editorial text-lg italic leading-relaxed text-[#E0C178]">
                {hero.quote}
              </blockquote>
              <p className="mt-2 text-xs text-[#9A958C]">{hero.quoteSource}</p>
            </div>

            <div className="space-y-2.5 pt-2">
              <button
                type="button"
                onClick={() => onExportHeroChronicle(hero.id)}
                className="w-full inline-flex items-center justify-center gap-2 rounded-sm bg-[#D91E2A] px-4 py-2.5 text-xs font-semibold tracking-wide text-[#F4EFE6] transition-colors hover:bg-[#EE2936] cursor-pointer"
              >
                <Sparkles className="h-3.5 w-3.5" />
                定制并导出 {hero.name} 个性化编年史（PNG）
              </button>
              <p className="text-center font-mono tabular-nums text-[11px] text-[#9A958C]">
                包含 {hero.growthPath.length} 个成长里程碑 · 6 维参考雷达 ·{' '}
                {hero.relationships.length} 条核心羁绊
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Collapsible MCU vs Comics Comparison for this Hero */}
      <ComicComparisonAccordion
        key={hero.id}
        items={hero.comicDifferences}
        title={`漫影设定对比（${hero.name}影视正史 vs 漫画原著）`}
        subtitle="当前档案以漫威影视宇宙（MCU）设定为准，按需展开查阅角色与原著漫画的关键差异"
      />

      {/* Growth Path Visualization Section */}
      <section className="space-y-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between border-b border-white/[0.08] pb-4">
          <div>
            <p className="text-xs text-[#C9A24D]">
              跨影视角色弧光 · Character Growth Path
            </p>
            <h3 className="mt-1 font-editorial text-2xl font-semibold text-[#F4EFE6]">
              {hero.name} 成长路径图与关键转变
            </h3>
          </div>
          <p className="text-xs text-[#9A958C]">
            点击任意作品里程碑节点，可直接打开该片完整档案
          </p>
        </div>

        {/* Inline Arc Trajectory Chart */}
        <div className="rounded-sm border border-white/[0.08] bg-[#131319] p-5">
          <div className="mb-3 flex items-center justify-between text-xs">
            <span className="inline-flex items-center gap-2 font-medium text-[#F4EFE6]">
              <TrendingUp className="h-4 w-4 text-[#C9A24D]" />
              跨影视成长与能力演进参考轨迹
            </span>
            <span className="font-mono tabular-nums text-[#9A958C]">
              阶段参考指数（仅供参考 · 0–100）
            </span>
          </div>

          <div className="overflow-x-auto">
            <svg
              viewBox={`0 0 ${curveWidth} ${curveHeight}`}
              className="w-full min-w-[560px] h-[148px]"
              role="img"
              aria-label={`${hero.name}跨影视成长参考轨迹`}
            >
              {[30, 74, 118].map((yLine) => (
                <line
                  key={yLine}
                  x1={padX - 18}
                  y1={yLine}
                  x2={curveWidth - padX + 18}
                  y2={yLine}
                  stroke="#FFFFFF"
                  strokeOpacity="0.06"
                  strokeDasharray="3 4"
                />
              ))}

              {curvePoints.length > 1 && (
                <polyline
                  points={polylineStr}
                  fill="none"
                  stroke="#C9A24D"
                  strokeWidth="2.2"
                />
              )}

              {curvePoints.map(({ x, y, node }) => {
                const movie = MOVIE_MAP.get(node.movieId);
                const dotColor = STAGE_ACCENTS[node.stage] ?? '#C9A24D';
                return (
                  <g
                    key={`${node.movieId}-${node.momentTitle}`}
                    onClick={() => movie && onOpenMovie(movie)}
                    className="cursor-pointer"
                  >
                    <circle
                      cx={x}
                      cy={y}
                      r="5.5"
                      fill={dotColor}
                      stroke="#0B0B0E"
                      strokeWidth="2"
                    />
                    <text
                      x={x}
                      y={y - 12}
                      textAnchor="middle"
                      fill="#F4EFE6"
                      fontSize="10"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      {node.powerScore}
                    </text>
                    <text
                      x={x}
                      y={curveHeight - 6}
                      textAnchor="middle"
                      fill="#9A958C"
                      fontSize="10"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      {node.chronoYear}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        {/* Chronological Growth Milestones List */}
        <ol className="relative space-y-4">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-4 bottom-4 left-4 w-px bg-gradient-to-b from-[#C9A24D]/70 via-white/[0.12] to-[#D91E2A]/70"
          />

          {growthNodes.map((node, index) => {
            const movie = MOVIE_MAP.get(node.movieId);
            const stageColor = STAGE_ACCENTS[node.stage] ?? '#C9A24D';

            return (
              <li
                key={`${node.movieId}-${index}`}
                className="relative pl-11"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-6 left-[9px] h-[15px] w-[15px] rounded-full border-2 border-[#0B0B0E]"
                  style={{ backgroundColor: stageColor }}
                />

                <div className="rounded-sm border border-white/[0.08] bg-[#131319] p-5 transition-colors hover:border-white/[0.2]">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <div className="flex flex-wrap items-center gap-2 font-mono tabular-nums">
                      <span className="text-[#C9A24D] font-semibold">
                        0{index + 1}
                      </span>
                      <span aria-hidden="true" className="text-[#78746C]">/</span>
                      <span className="text-[#F4EFE6]">{node.chronoYear}</span>
                      <span aria-hidden="true" className="text-[#78746C]">·</span>
                      <span
                        className="font-sans font-medium"
                        style={{ color: stageColor }}
                      >
                        {node.stage}
                      </span>
                      <span aria-hidden="true" className="text-[#78746C]">·</span>
                      <span className="text-[#9A958C]">
                        参考指数 {node.powerScore}
                      </span>
                    </div>

                    {movie && (
                      <button
                        type="button"
                        onClick={() => onOpenMovie(movie)}
                        className="inline-flex items-center gap-1.5 text-xs text-[#C9A24D] transition-colors hover:text-[#F4EFE6] cursor-pointer whitespace-nowrap"
                      >
                        <Film className="h-3.5 w-3.5" />
                        <span>
                          {movie.mediaType === 'series' ? '剧集 ' : ''}《{movie.title}》
                        </span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>

                  <h4 className="mt-2.5 font-editorial text-lg font-semibold text-[#F4EFE6]">
                    {node.momentTitle}
                  </h4>

                  <div className="mt-3.5 grid grid-cols-1 md:grid-cols-2 gap-4 border-t border-white/[0.06] pt-3.5 text-xs sm:text-sm">
                    <div>
                      <p className="text-xs font-medium text-[#C9A24D] mb-1">
                        装备与能力演进
                      </p>
                      <p className="leading-6 text-[#D2CEC6]">{node.upgrade}</p>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-[#D91E2A] mb-1">
                        人物心境与身份转变
                      </p>
                      <p className="leading-6 text-[#D2CEC6]">
                        {node.transformation}
                      </p>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </section>

      {/* Two-Column Deep Analytics: Customizable Reference Radar + Relationship Graph */}
      <section className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-stretch">
        <div className="xl:col-span-6">
          <PowerRadarChart
            hero={hero}
            customStats={customStatsMap[hero.id]}
            onChangeCustomStats={(stats) => onUpdateCustomStats(hero.id, stats)}
            onResetCustomStats={() => onResetCustomStats(hero.id)}
          />
        </div>
        <div className="xl:col-span-6">
          <RelationshipGraph hero={hero} onSelectHero={onSelectHero} />
        </div>
      </section>

      {/* Lightweight Actor & Classic Filmography Extension Card */}
      <section
        aria-label="饰演演员与经典代表作"
        className="rounded-sm border border-white/[0.08] bg-[#131319] p-6"
      >
        <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between border-b border-white/[0.08] pb-4">
          <div className="flex items-center gap-2.5">
            <Clapperboard className="h-4 w-4 text-[#C9A24D] shrink-0" />
            <h3 className="font-editorial text-lg font-semibold text-[#F4EFE6]">
              饰演演员与漫威之外经典代表作
            </h3>
          </div>
          <p className="text-xs text-[#9A958C]">
            延伸观影参考 · 漫威之外的银幕风采
          </p>
        </div>

        <div className="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Actor Identity */}
          <div className="lg:col-span-4 space-y-1.5">
            <p className="text-xs text-[#C9A24D]">饰演演员</p>
            <p className="font-editorial text-xl font-semibold text-[#F4EFE6]">
              {hero.actor.name}
            </p>
            <p className="text-xs text-[#9A958C]">{hero.actor.englishName}</p>
            <p className="pt-2 text-xs text-[#B8B3AA]">
              <span className="text-[#7F7A72]">漫威出演历程：</span>
              {hero.actor.tenure}
            </p>
          </div>

          {/* 3-4 Classic Notable Works */}
          <div className="lg:col-span-8 border-t border-white/[0.06] pt-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6">
            <p className="text-xs text-[#9A958C] mb-3">
              经典影视代表作精选（{hero.actor.notableWorks.length} 部）
            </p>
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3.5">
              {hero.actor.notableWorks.map((work) => (
                <div
                  key={`${work.title}-${work.year}`}
                  className="border-b border-white/[0.06] pb-2.5"
                >
                  <dt className="flex items-baseline justify-between gap-2">
                    <span className="text-sm font-medium text-[#F4EFE6]">
                      《{work.title}》
                    </span>
                    <span className="font-mono tabular-nums text-xs text-[#C9A24D] shrink-0">
                      {work.year}
                    </span>
                  </dt>
                  <dd className="mt-0.5 text-xs text-[#9A958C]">{work.genre}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>
    </div>
  );
};
