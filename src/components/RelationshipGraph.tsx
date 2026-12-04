import React, { useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Hero, RelationshipType } from '../types/mcu';
import { HERO_MAP } from '../data/mcuHeroes';
import { HeroEmblem } from './HeroEmblem';

interface RelationshipGraphProps {
  hero: Hero;
  onSelectHero: (heroId: string) => void;
}

const RELATION_META: Record<
  RelationshipType,
  { label: string; color: string }
> = {
  ally: { label: '战友盟友', color: '#C9A24D' },
  mentor: { label: '导师传承', color: '#38BDF8' },
  bond: { label: '挚爱羁绊', color: '#EC4899' },
  rival: { label: '宿敌对抗', color: '#D91E2A' },
  family: { label: '血脉家族', color: '#34D399' },
};

export const RelationshipGraph: React.FC<RelationshipGraphProps> = ({
  hero,
  onSelectHero,
}) => {
  const [typeFilter, setTypeFilter] = useState<RelationshipType | 'all'>('all');
  const [activeTargetId, setActiveTargetId] = useState<string | null>(
    hero.relationships[0]?.targetHeroId ?? null
  );

  // Keep active target aligned when hero changes
  const filteredRelations = useMemo(() => {
    return hero.relationships.filter(
      (r) => typeFilter === 'all' || r.type === typeFilter
    );
  }, [hero, typeFilter]);

  const focusedRelation = useMemo(() => {
    const match = filteredRelations.find(
      (r) => r.targetHeroId === activeTargetId
    );
    return match ?? filteredRelations[0] ?? null;
  }, [filteredRelations, activeTargetId]);

  const focusedHero = focusedRelation
    ? HERO_MAP.get(focusedRelation.targetHeroId) ?? null
    : null;

  const availableTypes = useMemo(() => {
    const set = new Set<RelationshipType>(hero.relationships.map((r) => r.type));
    return Array.from(set);
  }, [hero]);

  const cx = 220;
  const cy = 158;
  const orbitR = 108;

  return (
    <div className="flex h-full flex-col justify-between rounded-sm border border-white/[0.08] bg-[#131319] p-6">
      <div>
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-white/[0.08] pb-4">
          <div>
            <p className="text-xs text-[#C9A24D]">交互式角色羁绊网络</p>
            <h3 className="mt-1 font-editorial text-xl font-semibold text-[#F4EFE6]">
              核心角色关系图谱
            </h3>
          </div>

          <div
            role="group"
            aria-label="关系类别筛选"
            className="flex flex-wrap items-center gap-1"
          >
            <button
              type="button"
              onClick={() => setTypeFilter('all')}
              className={`rounded-sm px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                typeFilter === 'all'
                  ? 'bg-[#252533] text-[#F4EFE6]'
                  : 'text-[#9A958C] hover:text-[#F4EFE6]'
              }`}
            >
              全部
            </button>
            {availableTypes.map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setTypeFilter(type)}
                className={`rounded-sm px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  typeFilter === type
                    ? 'bg-[#252533] text-[#C9A24D]'
                    : 'text-[#9A958C] hover:text-[#F4EFE6]'
                }`}
              >
                {RELATION_META[type].label}
              </button>
            ))}
          </div>
        </div>

        {/* SVG Star-Orbit Graph */}
        <div className="mt-4 flex flex-col items-center">
          <svg
            viewBox="0 0 440 316"
            className="w-full max-w-[440px]"
            role="img"
            aria-label={`${hero.name}交互式角色关系图`}
          >
            {/* Outer decorative orbit ring */}
            <circle
              cx={cx}
              cy={cy}
              r={orbitR}
              fill="none"
              stroke="#FFFFFF"
              strokeOpacity="0.08"
              strokeDasharray="3 5"
            />
            <circle
              cx={cx}
              cy={cy}
              r={54}
              fill="none"
              stroke="#C9A24D"
              strokeOpacity="0.16"
            />

            {/* Connecting links */}
            {filteredRelations.map((rel, idx) => {
              const total = filteredRelations.length;
              const angle = (Math.PI * 2 * idx) / total - Math.PI / 2;
              const nx = cx + Math.cos(angle) * orbitR;
              const ny = cy + Math.sin(angle) * orbitR;
              const meta = RELATION_META[rel.type];
              const isFocused = focusedRelation?.targetHeroId === rel.targetHeroId;

              const midX = (cx + nx) / 2;
              const midY = (cy + ny) / 2;

              return (
                <g key={`edge-${rel.targetHeroId}`}>
                  <line
                    x1={cx}
                    y1={cy}
                    x2={nx}
                    y2={ny}
                    stroke={meta.color}
                    strokeOpacity={isFocused ? 0.92 : 0.35}
                    strokeWidth={isFocused ? 2.2 : 1.3}
                    strokeDasharray={rel.type === 'rival' ? '5 3' : undefined}
                  />
                  {/* Relation type label at midpoint */}
                  <rect
                    x={midX - 24}
                    y={midY - 9}
                    width="48"
                    height="18"
                    rx="2"
                    fill="#101016"
                    stroke={meta.color}
                    strokeOpacity={isFocused ? 0.8 : 0.25}
                    strokeWidth="0.8"
                  />
                  <text
                    x={midX}
                    y={midY + 0.5}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    fill={isFocused ? meta.color : '#A39E95'}
                    fontSize="9.5"
                    fontWeight="500"
                  >
                    {meta.label.slice(0, 2)}
                  </text>
                </g>
              );
            })}

            {/* Center Hero Node */}
            <g>
              <circle
                cx={cx}
                cy={cy}
                r={32}
                fill="#181822"
                stroke="#C9A24D"
                strokeWidth="2"
              />
              <text
                x={cx}
                y={cy - 2}
                textAnchor="middle"
                dominantBaseline="middle"
                fill="#F4EFE6"
                fontSize="12.5"
                fontWeight="600"
              >
                {hero.name}
              </text>
              <text
                x={cx}
                y={cy + 14}
                textAnchor="middle"
                dominantBaseline="middle"
                fill="#C9A24D"
                fontSize="8.5"
                fontFamily="JetBrains Mono, monospace"
              >
                CORE
              </text>
            </g>

            {/* Satellite Hero Nodes (interactive click + hover) */}
            {filteredRelations.map((rel, idx) => {
              const target = HERO_MAP.get(rel.targetHeroId);
              if (!target) return null;
              const total = filteredRelations.length;
              const angle = (Math.PI * 2 * idx) / total - Math.PI / 2;
              const nx = cx + Math.cos(angle) * orbitR;
              const ny = cy + Math.sin(angle) * orbitR;
              const meta = RELATION_META[rel.type];
              const isFocused = focusedRelation?.targetHeroId === rel.targetHeroId;

              return (
                <g
                  key={rel.targetHeroId}
                  onMouseEnter={() => setActiveTargetId(rel.targetHeroId)}
                  onClick={() => onSelectHero(rel.targetHeroId)}
                  role="button"
                  tabIndex={0}
                  aria-label={`查看关联英雄 ${target.name}（${meta.label}）`}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectHero(rel.targetHeroId);
                    }
                  }}
                  className="cursor-pointer outline-none"
                >
                  <circle
                    cx={nx}
                    cy={ny}
                    r={isFocused ? 29 : 25}
                    fill={isFocused ? '#20202C' : '#14141C'}
                    stroke={isFocused ? meta.color : 'rgba(255,255,255,0.22)'}
                    strokeWidth={isFocused ? 2 : 1.2}
                  />
                  <text
                    x={nx}
                    y={ny - 2}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    fill="#F4EFE6"
                    fontSize="11"
                    fontWeight={isFocused ? '600' : '500'}
                  >
                    {target.name}
                  </text>
                  <text
                    x={nx}
                    y={ny + 12}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    fill={meta.color}
                    fontSize="8"
                  >
                    点击切换
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      </div>

      {/* Focused Relationship Dossier Footer */}
      {focusedRelation && focusedHero ? (
        <div className="mt-4 border-t border-white/[0.08] pt-4">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <HeroEmblem
                type={focusedHero.emblem}
                color={focusedHero.themeColor}
                size={36}
                className="shrink-0"
              />
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="font-semibold text-sm text-[#F4EFE6]">
                    {focusedHero.name}
                  </span>
                  <span aria-hidden="true" className="text-[#9A958C]">·</span>
                  <span
                    style={{ color: RELATION_META[focusedRelation.type].color }}
                    className="font-medium"
                  >
                    {RELATION_META[focusedRelation.type].label}
                  </span>
                  <span aria-hidden="true" className="text-[#9A958C]">·</span>
                  <span className="text-[#9A958C] truncate">
                    {focusedRelation.label}
                  </span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onSelectHero(focusedHero.id)}
              className="inline-flex items-center gap-1 rounded-sm border border-white/[0.12] px-3 py-1.5 text-xs font-medium text-[#C9A24D] transition-colors hover:border-[#C9A24D] hover:text-[#F4EFE6] whitespace-nowrap shrink-0 cursor-pointer"
            >
              进入档案
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>
          <p className="mt-2.5 text-xs sm:text-sm leading-6 text-[#C7C2B9]">
            {focusedRelation.description}
          </p>
        </div>
      ) : (
        <p className="mt-4 border-t border-white/[0.08] pt-4 text-xs text-[#9A958C]">
          当前筛选类别下暂无关联角色记录。
        </p>
      )}
    </div>
  );
};
