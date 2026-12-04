import React, { useState } from 'react';
import { SlidersHorizontal, RotateCcw } from 'lucide-react';
import { Hero, PowerStats } from '../types/mcu';

interface PowerRadarChartProps {
  hero: Hero;
  customStats?: PowerStats;
  onChangeCustomStats: (stats: PowerStats) => void;
  onResetCustomStats: () => void;
}

const AXES: { key: keyof PowerStats; label: string }[] = [
  { key: 'strength', label: '力量' },
  { key: 'intelligence', label: '智力' },
  { key: 'speed', label: '速度' },
  { key: 'durability', label: '耐力' },
  { key: 'energy', label: '能量' },
  { key: 'combat', label: '技巧' },
];

type CompareMode = 'compare' | 'peak' | 'debut';

function getPoint(cx: number, cy: number, radius: number, index: number, total = 6) {
  const angle = (Math.PI * 2 * index) / total - Math.PI / 2;
  return {
    x: cx + Math.cos(angle) * radius,
    y: cy + Math.sin(angle) * radius,
  };
}

function buildPolygonPoints(stats: PowerStats, cx: number, cy: number, maxRadius: number) {
  return AXES.map((axis, i) => {
    const ratio = Math.max(0, Math.min(100, stats[axis.key])) / 100;
    const pt = getPoint(cx, cy, maxRadius * ratio, i);
    return `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`;
  }).join(' ');
}

export const PowerRadarChart: React.FC<PowerRadarChartProps> = ({
  hero,
  customStats,
  onChangeCustomStats,
  onResetCustomStats,
}) => {
  const [mode, setMode] = useState<CompareMode>('compare');
  const [isEditing, setIsEditing] = useState(false);

  const effectivePeak = customStats ?? hero.peakStats;
  const isCustomized = Boolean(customStats);

  const cx = 170;
  const cy = 152;
  const maxR = 104;
  const rings = [25, 50, 75, 100];

  const activeStats = mode === 'debut' ? hero.debutStats : effectivePeak;

  const handleSliderChange = (key: keyof PowerStats, value: number) => {
    onChangeCustomStats({
      ...effectivePeak,
      [key]: value,
    });
  };

  return (
    <div className="flex h-full flex-col justify-between rounded-sm border border-white/[0.08] bg-[#131319] p-6">
      <div>
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/[0.08] pb-4">
          <div>
            <p className="text-xs text-[#C9A24D]">
              六维能力侧重图谱（仅供参考）
              {isCustomized && (
                <span className="ml-2 text-[#D91E2A]">· 影迷自定义</span>
              )}
            </p>
            <h3 className="mt-1 font-editorial text-xl font-semibold text-[#F4EFE6]">
              能力侧重与成长对比
            </h3>
            <p className="mt-1 text-[11px] text-[#9A958C]">
              不设绝对战力排名，仅作影视表现参考，支持按个人理解自行微调并同步导出
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div
              role="group"
              aria-label="时期切换"
              className="inline-flex rounded-sm border border-white/[0.1] bg-[#0E0E13] p-0.5"
            >
              {(
                [
                  { id: 'compare', label: '双时期对比' },
                  { id: 'peak', label: '当前/巅峰' },
                  { id: 'debut', label: '初登场' },
                ] as { id: CompareMode; label: string }[]
              ).map((btn) => (
                <button
                  key={btn.id}
                  type="button"
                  onClick={() => setMode(btn.id)}
                  className={`rounded-sm px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                    mode === btn.id
                      ? 'bg-[#D91E2A] text-[#F4EFE6]'
                      : 'text-[#9A958C] hover:text-[#F4EFE6]'
                  }`}
                >
                  {btn.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => {
                setIsEditing((prev) => !prev);
                if (mode === 'debut') setMode('compare');
              }}
              className={`inline-flex items-center gap-1.5 rounded-sm border px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                isEditing
                  ? 'border-[#C9A24D] bg-[#1E1C16] text-[#C9A24D]'
                  : 'border-white/[0.1] bg-[#0E0E13] text-[#C7C2B9] hover:border-white/25 hover:text-[#F4EFE6]'
              }`}
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
              {isEditing ? '完成微调' : '自定义微调'}
            </button>
          </div>
        </div>

        {/* Radar Chart + Profile Breakdown */}
        <div className="mt-5 grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
          <div className="md:col-span-7 flex flex-col items-center">
            <svg
              viewBox="0 0 340 304"
              className="w-full max-w-[330px]"
              role="img"
              aria-label={`${hero.name}六维能力侧重雷达图（仅供参考）`}
            >
              {rings.map((level) => {
                const pts = AXES.map((_, i) => {
                  const pt = getPoint(cx, cy, (maxR * level) / 100, i);
                  return `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`;
                }).join(' ');
                return (
                  <polygon
                    key={level}
                    points={pts}
                    fill="none"
                    stroke="#FFFFFF"
                    strokeOpacity={level === 100 ? 0.16 : 0.08}
                    strokeWidth="1"
                  />
                );
              })}

              {AXES.map((axis, i) => {
                const outer = getPoint(cx, cy, maxR, i);
                const labelPt = getPoint(cx, cy, maxR + 24, i);
                return (
                  <g key={axis.key}>
                    <line
                      x1={cx}
                      y1={cy}
                      x2={outer.x}
                      y2={outer.y}
                      stroke="#FFFFFF"
                      strokeOpacity="0.09"
                      strokeWidth="1"
                    />
                    <text
                      x={labelPt.x}
                      y={labelPt.y}
                      textAnchor="middle"
                      dominantBaseline="middle"
                      fill="#D6D1C9"
                      fontSize="12"
                      fontWeight="500"
                    >
                      {axis.label}
                    </text>
                  </g>
                );
              })}

              {(mode === 'compare' || mode === 'debut') && (
                <polygon
                  points={buildPolygonPoints(hero.debutStats, cx, cy, maxR)}
                  fill="#9A958C"
                  fillOpacity={mode === 'debut' ? 0.28 : 0.15}
                  stroke="#B8B3AA"
                  strokeWidth={mode === 'debut' ? 2 : 1.5}
                  strokeDasharray={mode === 'compare' ? '4 3' : undefined}
                />
              )}

              {(mode === 'compare' || mode === 'peak') && (
                <polygon
                  points={buildPolygonPoints(effectivePeak, cx, cy, maxR)}
                  fill="#D91E2A"
                  fillOpacity="0.22"
                  stroke="#C9A24D"
                  strokeWidth="2.2"
                />
              )}

              {AXES.map((axis, i) => {
                const val = activeStats[axis.key];
                const pt = getPoint(cx, cy, (maxR * val) / 100, i);
                return (
                  <circle
                    key={axis.key}
                    cx={pt.x}
                    cy={pt.y}
                    r="3.8"
                    fill={mode === 'debut' ? '#B8B3AA' : '#C9A24D'}
                    stroke="#0B0B0E"
                    strokeWidth="1.4"
                  />
                );
              })}
            </svg>

            <div className="mt-1 flex flex-wrap items-center justify-center gap-5 text-xs text-[#9A958C]">
              {(mode === 'compare' || mode === 'peak') && (
                <span className="inline-flex items-center gap-2">
                  <span className="h-[2px] w-4 bg-[#C9A24D]" />
                  <span>
                    {isCustomized ? `${hero.peakLabel}（已微调）` : hero.peakLabel}
                  </span>
                </span>
              )}
              {(mode === 'compare' || mode === 'debut') && (
                <span className="inline-flex items-center gap-2">
                  <span className="h-[2px] w-4 border-t border-dashed border-[#B8B3AA]" />
                  <span>{hero.debutLabel}</span>
                </span>
              )}
            </div>
          </div>

          {/* Neutral Ability Profile & Interactive Tuning */}
          <div className="md:col-span-5 space-y-4">
            <div className="border-b border-white/[0.08] pb-3">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs text-[#9A958C]">能力侧重定位</p>
                {isCustomized && (
                  <button
                    type="button"
                    onClick={onResetCustomStats}
                    className="inline-flex items-center gap-1 text-[11px] text-[#C9A24D] hover:text-[#F4EFE6] cursor-pointer"
                  >
                    <RotateCcw className="h-3 w-3" />
                    恢复默认参考值
                  </button>
                )}
              </div>
              <p className="mt-1.5 text-sm font-semibold text-[#F4EFE6]">
                {hero.abilityProfileTitle}
              </p>
              <p className="mt-1 text-[11px] text-[#9A958C]">
                {isCustomized
                  ? '当前为影迷自定义数值（仅作个人参考，自动保存在本地）'
                  : '以下六维数值基于影视剧情表现整理，仅供参考'}
              </p>
            </div>

            <dl className="space-y-2.5 text-xs">
              {AXES.map((axis) => {
                const d = hero.debutStats[axis.key];
                const p = effectivePeak[axis.key];
                const diff = p - d;
                const displayVal = mode === 'debut' ? d : p;
                return (
                  <div key={axis.key} className="space-y-1">
                    <div className="flex items-center justify-between">
                      <dt className="text-[#C7C2B9]">{axis.label}</dt>
                      <dd className="flex items-center gap-2 font-mono tabular-nums">
                        <span className="font-semibold text-[#F4EFE6]">
                          {displayVal}
                        </span>
                        {mode === 'compare' && diff !== 0 && (
                          <span
                            className={
                              diff > 0 ? 'text-[#C9A24D]' : 'text-[#9A958C]'
                            }
                          >
                            {diff > 0 ? `+${diff}` : diff}
                          </span>
                        )}
                      </dd>
                    </div>
                    {isEditing && mode !== 'debut' ? (
                      <input
                        type="range"
                        min={10}
                        max={100}
                        value={p}
                        aria-label={`微调${hero.name}${axis.label}参考数值`}
                        onChange={(e) =>
                          handleSliderChange(axis.key, Number(e.target.value))
                        }
                        className="h-1.5 w-full cursor-pointer accent-[#C9A24D]"
                      />
                    ) : (
                      <div className="h-1 w-full overflow-hidden bg-white/[0.07]">
                        <div
                          className="h-full transition-all duration-200"
                          style={{
                            width: `${displayVal}%`,
                            backgroundColor:
                              mode === 'debut' ? '#9A958C' : '#C9A24D',
                          }}
                        />
                      </div>
                    )}
                  </div>
                );
              })}
            </dl>
          </div>
        </div>
      </div>

      {/* Neutral Ability Overview */}
      <div className="mt-6 border-t border-white/[0.08] pt-4">
        <p className="text-xs font-medium text-[#C9A24D] mb-1.5">
          影视表现与能力综述（仅供参考）
        </p>
        <p className="text-xs sm:text-sm leading-6 text-[#C7C2B9]">
          {hero.powerAnalysis}
        </p>
      </div>
    </div>
  );
};
