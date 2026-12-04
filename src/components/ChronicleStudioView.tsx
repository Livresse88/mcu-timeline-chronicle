import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Download, Check, Copy, RotateCcw } from 'lucide-react';
import {
  ChronicleConfig,
  ChronicleLayout,
  ChronicleThemeId,
  PowerStats,
} from '../types/mcu';
import { HERO_GROUP_META, MCU_HEROES } from '../data/mcuHeroes';
import {
  CHRONICLE_THEMES,
  LAYOUT_DIMENSIONS,
  renderChronicleToCanvas,
} from '../utils/chronicleRenderer';

interface ChronicleStudioViewProps {
  initialHeroId: string;
  onSelectHero: (heroId: string) => void;
  customStatsMap: Record<string, PowerStats>;
  onResetCustomStats: (heroId: string) => void;
}

const STORAGE_KEY = 'mcu_chronicle_prefs_v1';

const PRESET_NOTES = [
  '从阿富汗山洞到终局响指，谢谢你陪我们走过最闪耀的青春十年。',
  '无论时间线如何分岔，真正的英雄永远在至暗时刻挺身而出。',
  '致敬每一位在银幕上以凡躯与信念改写宇宙命运的传奇角色。',
];

export const ChronicleStudioView: React.FC<ChronicleStudioViewProps> = ({
  initialHeroId,
  onSelectHero,
  customStatsMap,
  onResetCustomStats,
}) => {
  const savedPrefs = useMemo(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }, []);

  const [config, setConfig] = useState<ChronicleConfig>({
    heroId: initialHeroId,
    layout: (savedPrefs.layout as ChronicleLayout) || 'long-poster',
    theme: (savedPrefs.theme as ChronicleThemeId) || 'obsidian-gold',
    customTitle: '',
    fanSignature: savedPrefs.fanSignature || '地球-616 漫威影迷收藏',
    fanNote:
      savedPrefs.fanNote ||
      '跨越十余年银幕史诗，每一次抉择与蜕变都值得被永久铭记。',
    showRadar: true,
    showGrowthPath: true,
    showRelationships: true,
    showQuote: true,
    statEra: 'compare',
  });

  const [downloadState, setDownloadState] = useState<'idle' | 'done'>('idle');
  const [copyState, setCopyState] = useState<'idle' | 'done'>('idle');
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Sync if user enters Studio from a different hero profile
  useEffect(() => {
    setConfig((prev) =>
      prev.heroId === initialHeroId
        ? prev
        : { ...prev, heroId: initialHeroId, customTitle: '' }
    );
  }, [initialHeroId]);

  // Persist user preferences cleanly
  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          layout: config.layout,
          theme: config.theme,
          fanSignature: config.fanSignature,
          fanNote: config.fanNote,
        })
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [config.layout, config.theme, config.fanSignature, config.fanNote]);

  const activeHero = useMemo(() => {
    return MCU_HEROES.find((h) => h.id === config.heroId) ?? MCU_HEROES[0];
  }, [config.heroId]);

  const activeCustomStats = customStatsMap[activeHero.id];

  // Live Canvas preview redraw
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    renderChronicleToCanvas(canvas, activeHero, config, activeCustomStats);
  }, [activeHero, config, activeCustomStats]);

  const handleDownloadPng = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    renderChronicleToCanvas(canvas, activeHero, config, activeCustomStats);
    const dataUrl = canvas.toDataURL('image/png', 1.0);
    const link = document.createElement('a');
    link.download = `mcu-chronicle-${activeHero.id}-${config.layout}.png`;
    link.href = dataUrl;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setDownloadState('done');
    window.setTimeout(() => setDownloadState('idle'), 2600);
  };

  const handleCopySummary = async () => {
    const summaryText = [
      `【${config.customTitle.trim() || `${activeHero.name}编年史档案`}】`,
      `${activeHero.name}（${activeHero.englishName}）· ${activeHero.aliasTitle}`,
      `活跃年代：${activeHero.activeSpan} ｜ 能力侧重：${activeHero.abilityProfileTitle}（仅供参考）`,
      `代表台词：${activeHero.quote}`,
      `关键成长历程：${activeHero.growthPath
        .map((g) => `${g.chronoYear} ${g.momentTitle}`)
        .join(' → ')}`,
      config.fanNote.trim() ? `影迷短评：${config.fanNote.trim()}` : '',
      config.fanSignature.trim() ? `—— ${config.fanSignature.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    try {
      await navigator.clipboard.writeText(summaryText);
      setCopyState('done');
      window.setTimeout(() => setCopyState('idle'), 2400);
    } catch {
      // Fallback ignored gracefully
    }
  };

  const resetCustomFields = () => {
    setConfig((prev) => ({
      ...prev,
      layout: 'long-poster',
      theme: 'obsidian-gold',
      customTitle: '',
      fanSignature: '地球-616 漫威影迷收藏',
      fanNote: '跨越十余年银幕史诗，每一次抉择与蜕变都值得被永久铭记。',
      showRadar: true,
      showGrowthPath: true,
      showRelationships: true,
      showQuote: true,
      statEra: 'compare',
    }));
  };

  const dims = LAYOUT_DIMENSIONS[config.layout];

  return (
    <div className="mx-auto max-w-[1400px] px-4 py-8 sm:px-6 lg:px-8 space-y-8">
      {/* Header */}
      <section className="flex flex-col gap-4 border-b border-white/[0.08] pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-2">
          <p className="text-xs tracking-[0.2em] text-[#C9A24D]">
            个性化导出工作室 · Hero Chronicle Exporter
          </p>
          <h1 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#F4EFE6]">
            定制并导出高清英雄编年史
          </h1>
          <p className="max-w-2xl text-sm leading-6 text-[#9A958C]">
            自由选择英雄、版式比例、典藏配色与个人影迷寄语，实时预览并以 2 倍视网膜超清分辨率导出 PNG 长图或分享卡片，一键分享给其他漫威影迷。
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handleCopySummary}
            className="inline-flex items-center gap-2 rounded-sm border border-white/[0.14] bg-[#15151E] px-4 py-2.5 text-xs font-medium text-[#F4EFE6] transition-colors hover:border-[#C9A24D] cursor-pointer whitespace-nowrap"
          >
            {copyState === 'done' ? (
              <>
                <Check className="h-3.5 w-3.5 text-[#C9A24D]" />
                已复制分享文案
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                复制配套分享文案
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleDownloadPng}
            className="inline-flex items-center gap-2 rounded-sm bg-[#D91E2A] px-5 py-2.5 text-xs font-semibold text-[#F4EFE6] transition-colors hover:bg-[#EE2936] cursor-pointer whitespace-nowrap"
          >
            {downloadState === 'done' ? (
              <>
                <Check className="h-4 w-4" />
                高清 PNG 已保存
              </>
            ) : (
              <>
                <Download className="h-4 w-4" />
                导出高清 PNG（{dims.width * 2}px）
              </>
            )}
          </button>
        </div>
      </section>

      {/* Main Studio Split: Controls Left + Live Canvas Preview Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Configuration Workbench */}
        <aside className="lg:col-span-5 space-y-6 rounded-sm border border-white/[0.08] bg-[#131319] p-6">
          {/* 1. Hero Selection */}
          <div className="space-y-2">
            <label
              htmlFor="chronicle-hero-select"
              className="block text-xs font-semibold text-[#C9A24D]"
            >
              01. 选择主角英雄
            </label>
            <select
              id="chronicle-hero-select"
              value={config.heroId}
              onChange={(e) => {
                const nextId = e.target.value;
                setConfig((prev) => ({
                  ...prev,
                  heroId: nextId,
                  customTitle: '',
                }));
                onSelectHero(nextId);
              }}
              className="h-10 w-full rounded-sm border border-white/[0.12] bg-[#0D0D13] px-3 text-sm text-[#F4EFE6] focus:border-[#C9A24D] focus:outline-none cursor-pointer"
            >
              {HERO_GROUP_META.map((grp) => (
                <optgroup key={grp.id} label={grp.label}>
                  {MCU_HEROES.filter((h) => h.group === grp.id).map((h) => (
                    <option key={h.id} value={h.id}>
                      {h.name}（{h.englishName}）
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
            {activeCustomStats && (
              <div className="flex items-center justify-between pt-1 text-[11px] text-[#C9A24D]">
                <span>已同步您在图谱中自定义的六维雷达参考值</span>
                <button
                  type="button"
                  onClick={() => onResetCustomStats(activeHero.id)}
                  className="underline decoration-[#C9A24D]/50 underline-offset-2 hover:text-[#F4EFE6] cursor-pointer"
                >
                  恢复默认
                </button>
              </div>
            )}
          </div>

          {/* 2. Export Layout Format */}
          <div className="space-y-2.5 border-t border-white/[0.07] pt-5">
            <p className="text-xs font-semibold text-[#C9A24D]">
              02. 选择编年史版式比例
            </p>
            <div className="grid grid-cols-1 gap-2">
              {(Object.keys(LAYOUT_DIMENSIONS) as ChronicleLayout[]).map(
                (layoutKey) => {
                  const meta = LAYOUT_DIMENSIONS[layoutKey];
                  const isActive = config.layout === layoutKey;
                  return (
                    <button
                      key={layoutKey}
                      type="button"
                      onClick={() =>
                        setConfig((prev) => ({ ...prev, layout: layoutKey }))
                      }
                      className={`flex items-center justify-between rounded-sm border px-3.5 py-2.5 text-left transition-colors cursor-pointer ${
                        isActive
                          ? 'border-[#C9A24D] bg-[#1B1B26]'
                          : 'border-white/[0.08] bg-[#0F0F15] hover:border-white/[0.2]'
                      }`}
                    >
                      <span className="text-xs font-semibold text-[#F4EFE6]">
                        {meta.label}
                      </span>
                      <span className="font-mono text-[11px] text-[#9A958C]">
                        {meta.desc}
                      </span>
                    </button>
                  );
                }
              )}
            </div>
          </div>

          {/* 3. Visual Collector Themes */}
          <div className="space-y-2.5 border-t border-white/[0.07] pt-5">
            <p className="text-xs font-semibold text-[#C9A24D]">
              03. 典藏视觉配色主题
            </p>
            <div className="grid grid-cols-2 gap-2.5">
              {(Object.keys(CHRONICLE_THEMES) as ChronicleThemeId[]).map(
                (themeKey) => {
                  const t = CHRONICLE_THEMES[themeKey];
                  const isActive = config.theme === themeKey;
                  return (
                    <button
                      key={themeKey}
                      type="button"
                      onClick={() =>
                        setConfig((prev) => ({ ...prev, theme: themeKey }))
                      }
                      className={`rounded-sm border p-3 text-left transition-colors cursor-pointer ${
                        isActive
                          ? 'border-[#C9A24D] bg-[#1B1B26]'
                          : 'border-white/[0.08] bg-[#0F0F15] hover:border-white/[0.2]'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <span
                          className="h-3.5 w-3.5 rounded-full border border-white/25"
                          style={{ backgroundColor: t.accent }}
                        />
                        <span className="text-xs font-semibold text-[#F4EFE6]">
                          {t.name}
                        </span>
                      </div>
                      <p className="mt-1 text-[11px] text-[#9A958C]">
                        {t.subtitle}
                      </p>
                    </button>
                  );
                }
              )}
            </div>
          </div>

          {/* 4. Content Modules Toggle */}
          <div className="space-y-3 border-t border-white/[0.07] pt-5">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold text-[#C9A24D]">
                04. 编年史展示模块配置
              </p>
              <div className="inline-flex rounded-sm border border-white/[0.1] bg-[#0D0D13] p-0.5 text-[11px]">
                <button
                  type="button"
                  onClick={() =>
                    setConfig((prev) => ({ ...prev, statEra: 'compare' }))
                  }
                  className={`rounded-sm px-2 py-0.5 cursor-pointer ${
                    config.statEra === 'compare'
                      ? 'bg-[#D91E2A] text-[#F4EFE6]'
                      : 'text-[#9A958C]'
                  }`}
                >
                  双时期雷达
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setConfig((prev) => ({ ...prev, statEra: 'peak' }))
                  }
                  className={`rounded-sm px-2 py-0.5 cursor-pointer ${
                    config.statEra === 'peak'
                      ? 'bg-[#D91E2A] text-[#F4EFE6]'
                      : 'text-[#9A958C]'
                  }`}
                >
                  仅巅峰战力
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5 text-xs">
              {(
                [
                  { key: 'showQuote', label: '角色代表台词' },
                  { key: 'showRadar', label: '六维参考雷达图' },
                  { key: 'showGrowthPath', label: '影视成长路径' },
                  { key: 'showRelationships', label: '核心角色关系' },
                ] as const
              ).map((mod) => (
                <label
                  key={mod.key}
                  className="flex items-center gap-2.5 rounded-sm border border-white/[0.08] bg-[#0F0F15] px-3 py-2.5 text-[#E6E0D6] cursor-pointer hover:border-white/[0.2]"
                >
                  <input
                    type="checkbox"
                    checked={config[mod.key]}
                    onChange={(e) =>
                      setConfig((prev) => ({
                        ...prev,
                        [mod.key]: e.target.checked,
                      }))
                    }
                    className="h-3.5 w-3.5 accent-[#D91E2A]"
                  />
                  <span>{mod.label}</span>
                </label>
              ))}
            </div>
          </div>

          {/* 5. Personalization Fields */}
          <div className="space-y-3.5 border-t border-white/[0.07] pt-5">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold text-[#C9A24D]">
                05. 个性化标题与影迷署名
              </p>
              <button
                type="button"
                onClick={resetCustomFields}
                className="inline-flex items-center gap-1 text-[11px] text-[#9A958C] hover:text-[#F4EFE6] cursor-pointer"
              >
                <RotateCcw className="h-3 w-3" />
                恢复默认
              </button>
            </div>

            <div>
              <label
                htmlFor="chronicle-title-input"
                className="block text-[11px] text-[#9A958C] mb-1"
              >
                自定义海报主标题（留空默认「{activeHero.name}编年史档案」）
              </label>
              <input
                id="chronicle-title-input"
                type="text"
                maxLength={20}
                value={config.customTitle}
                onChange={(e) =>
                  setConfig((prev) => ({ ...prev, customTitle: e.target.value }))
                }
                placeholder={`${activeHero.name}编年史档案`}
                className="h-9 w-full rounded-sm border border-white/[0.12] bg-[#0D0D13] px-3 text-xs text-[#F4EFE6] placeholder-[#6F6A62] focus:border-[#C9A24D] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="chronicle-sig-input"
                className="block text-[11px] text-[#9A958C] mb-1"
              >
                影迷收藏署名
              </label>
              <input
                id="chronicle-sig-input"
                type="text"
                maxLength={28}
                value={config.fanSignature}
                onChange={(e) =>
                  setConfig((prev) => ({
                    ...prev,
                    fanSignature: e.target.value,
                  }))
                }
                placeholder="输入你的昵称或漫威影迷署名"
                className="h-9 w-full rounded-sm border border-white/[0.12] bg-[#0D0D13] px-3 text-xs text-[#F4EFE6] placeholder-[#6F6A62] focus:border-[#C9A24D] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="chronicle-note-input"
                className="block text-[11px] text-[#9A958C] mb-1"
              >
                个人影迷短评 / 分享寄语
              </label>
              <textarea
                id="chronicle-note-input"
                rows={3}
                maxLength={90}
                value={config.fanNote}
                onChange={(e) =>
                  setConfig((prev) => ({ ...prev, fanNote: e.target.value }))
                }
                placeholder="写下你对这位英雄最难忘的一幕..."
                className="w-full rounded-sm border border-white/[0.12] bg-[#0D0D13] p-3 text-xs leading-5 text-[#F4EFE6] placeholder-[#6F6A62] focus:border-[#C9A24D] focus:outline-none resize-none"
              />

              <div className="mt-2 flex flex-wrap gap-2">
                {PRESET_NOTES.map((note, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() =>
                      setConfig((prev) => ({ ...prev, fanNote: note }))
                    }
                    className="rounded-sm border border-white/[0.08] bg-[#181822] px-2.5 py-1 text-[11px] text-[#9A958C] hover:border-[#C9A24D]/50 hover:text-[#F4EFE6] cursor-pointer"
                  >
                    选用寄语模板 {idx + 1}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </aside>

        {/* Right Live High-DPI Preview Stage */}
        <section className="lg:col-span-7 flex flex-col items-center rounded-sm border border-white/[0.08] bg-[#0E0E14] p-5 sm:p-8">
          <div className="mb-4 flex w-full items-center justify-between text-xs text-[#9A958C]">
            <span>实时高清海报预览（所见即所得）</span>
            <span className="font-mono tabular-nums">
              导出分辨率：{dims.width * 2} × {dims.height * 2} px (2x PNG)
            </span>
          </div>

          <div className="w-full flex justify-center">
            <canvas
              ref={canvasRef}
              aria-label={`${activeHero.name}个性化编年史高清预览`}
              className="h-auto w-full max-w-[540px] rounded-sm border border-white/[0.12] shadow-2xl"
              style={{
                aspectRatio: `${dims.width} / ${dims.height}`,
              }}
            />
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={handleDownloadPng}
              className="inline-flex items-center gap-2 rounded-sm bg-[#D91E2A] px-6 py-3 text-sm font-semibold text-[#F4EFE6] transition-colors hover:bg-[#EE2936] cursor-pointer"
            >
              {downloadState === 'done' ? (
                <>
                  <Check className="h-4 w-4" />
                  已导出至本地下载目录
                </>
              ) : (
                <>
                  <Download className="h-4 w-4" />
                  立即下载高清 PNG 编年史
                </>
              )}
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};
