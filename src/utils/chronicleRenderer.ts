import {
  ChronicleConfig,
  ChronicleLayout,
  ChronicleThemeId,
  Hero,
  PowerStats,
} from '../types/mcu';
import { HERO_MAP } from '../data/mcuHeroes';
import { MCU_MOVIES } from '../data/mcuMovies';

const MOVIE_MAP = new Map(MCU_MOVIES.map((m) => [m.id, m]));

export interface ChronicleThemePalette {
  id: ChronicleThemeId;
  name: string;
  subtitle: string;
  bg: string;
  bgSecondary: string;
  surface: string;
  border: string;
  accent: string;
  accentSecondary: string;
  textPrimary: string;
  textMuted: string;
  radarFill: string;
  radarStroke: string;
}

export const CHRONICLE_THEMES: Record<ChronicleThemeId, ChronicleThemePalette> = {
  'obsidian-gold': {
    id: 'obsidian-gold',
    name: '暗黑档案金',
    subtitle: '黑曜石底色 · 烫金典藏边框',
    bg: '#0B0B0E',
    bgSecondary: '#14141B',
    surface: '#16161F',
    border: 'rgba(201, 162, 77, 0.38)',
    accent: '#C9A24D',
    accentSecondary: '#D91E2A',
    textPrimary: '#F4EFE6',
    textMuted: '#A49F96',
    radarFill: 'rgba(217, 30, 42, 0.25)',
    radarStroke: '#C9A24D',
  },
  'marvel-crimson': {
    id: 'marvel-crimson',
    name: '漫威经典红',
    subtitle: '深绯红幕布 · 史诗影院质感',
    bg: '#160709',
    bgSecondary: '#230A0E',
    surface: '#210D11',
    border: 'rgba(226, 35, 46, 0.45)',
    accent: '#E2232E',
    accentSecondary: '#E5C06E',
    textPrimary: '#F8F4EC',
    textMuted: '#C4AAA8',
    radarFill: 'rgba(229, 192, 110, 0.24)',
    radarStroke: '#E2232E',
  },
  'quantum-blue': {
    id: 'quantum-blue',
    name: '量子星域蓝',
    subtitle: '深空战术蓝 · 铂金星轨线条',
    bg: '#070E1A',
    bgSecondary: '#0E192D',
    surface: '#101D33',
    border: 'rgba(56, 189, 248, 0.36)',
    accent: '#38BDF8',
    accentSecondary: '#E0C178',
    textPrimary: '#F1F5F9',
    textMuted: '#94A3B8',
    radarFill: 'rgba(56, 189, 248, 0.22)',
    radarStroke: '#38BDF8',
  },
  'wakanda-vibranium': {
    id: 'wakanda-vibranium',
    name: '瓦坎达振金',
    subtitle: '玄黑振金底 · 动能紫金辉光',
    bg: '#0D0914',
    bgSecondary: '#171024',
    surface: '#1A1329',
    border: 'rgba(168, 85, 247, 0.42)',
    accent: '#C084FC',
    accentSecondary: '#D4AF37',
    textPrimary: '#F5F3FF',
    textMuted: '#A89FB8',
    radarFill: 'rgba(192, 132, 252, 0.24)',
    radarStroke: '#D4AF37',
  },
};

export const LAYOUT_DIMENSIONS: Record<
  ChronicleLayout,
  { width: number; height: number; label: string; desc: string }
> = {
  'long-poster': {
    width: 1080,
    height: 1960,
    label: '史诗编年史长图',
    desc: '1080 × 1960 · 适合深度分享与保存',
  },
  'portrait-card': {
    width: 1080,
    height: 1440,
    label: '竖版典藏海报卡',
    desc: '1080 × 1440 · 适合小红书 / 朋友圈',
  },
  'square-card': {
    width: 1080,
    height: 1080,
    label: '方形社交名片卡',
    desc: '1080 × 1080 · 适合微博 / 社群头像卡',
  },
};

const AXES: { key: keyof PowerStats; label: string }[] = [
  { key: 'strength', label: '力量' },
  { key: 'intelligence', label: '智力' },
  { key: 'speed', label: '速度' },
  { key: 'durability', label: '耐力' },
  { key: 'energy', label: '能量' },
  { key: 'combat', label: '技巧' },
];

const REL_LABELS: Record<string, string> = {
  ally: '盟友',
  mentor: '导师',
  bond: '羁绊',
  rival: '宿敌',
  family: '家族',
};

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxLines?: number
): string[] {
  const lines: string[] = [];
  let current = '';

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (ch === '\n') {
      lines.push(current);
      current = '';
      continue;
    }
    const candidate = current + ch;
    if (ctx.measureText(candidate).width > maxWidth && current.length > 0) {
      lines.push(current);
      current = ch;
    } else {
      current = candidate;
    }
  }
  if (current) lines.push(current);

  if (maxLines && lines.length > maxLines) {
    const trimmed = lines.slice(0, maxLines);
    const last = trimmed[maxLines - 1];
    trimmed[maxLines - 1] =
      last.length > 2 ? `${last.slice(0, last.length - 1)}…` : last;
    return trimmed;
  }
  return lines;
}

function drawCornerFiligree(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  color: string
) {
  const len = 28;
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  // Top-left
  ctx.moveTo(x, y + len);
  ctx.lineTo(x, y);
  ctx.lineTo(x + len, y);
  // Top-right
  ctx.moveTo(x + w - len, y);
  ctx.lineTo(x + w, y);
  ctx.lineTo(x + w, y + len);
  // Bottom-left
  ctx.moveTo(x, y + h - len);
  ctx.lineTo(x, y + h);
  ctx.lineTo(x + len, y + h);
  // Bottom-right
  ctx.moveTo(x + w - len, y + h);
  ctx.lineTo(x + w, y + h);
  ctx.lineTo(x + w, y + h - len);
  ctx.stroke();
  ctx.restore();
}

function drawCanvasCrest(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  r: number,
  hero: Hero,
  accent: string,
  secondary: string
) {
  ctx.save();
  // Outer halo rings
  ctx.strokeStyle = accent;
  ctx.globalAlpha = 0.35;
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.stroke();

  ctx.globalAlpha = 0.85;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(cx, cy, r * 0.84, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = secondary;
  ctx.globalAlpha = 0.14;
  ctx.beginPath();
  ctx.arc(cx, cy, r * 0.78, 0, Math.PI * 2);
  ctx.fill();

  // Inner geometric diamond / star mark
  ctx.globalAlpha = 1;
  ctx.strokeStyle = accent;
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  for (let i = 0; i < 6; i++) {
    const a = (Math.PI * 2 * i) / 6 - Math.PI / 2;
    const px = cx + Math.cos(a) * r * 0.56;
    const py = cy + Math.sin(a) * r * 0.56;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.stroke();

  // Hero Initials Monogram inside crest (neutral, no rank tiers)
  const initials = hero.englishName
    .replace(/\(.*?\)/g, '')
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? '')
    .join('');

  ctx.fillStyle = '#F4EFE6';
  ctx.font = `700 ${Math.round(r * 0.42)}px "Cinzel", "Noto Serif SC", serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(initials || 'M', cx, cy + 2);
  ctx.restore();
}

function drawCanvasRadar(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  radius: number,
  hero: Hero,
  peakStats: PowerStats,
  theme: ChronicleThemePalette,
  compareDebut: boolean
) {
  ctx.save();
  const rings = [0.25, 0.5, 0.75, 1];
  rings.forEach((ratio) => {
    ctx.beginPath();
    AXES.forEach((_, i) => {
      const a = (Math.PI * 2 * i) / 6 - Math.PI / 2;
      const px = cx + Math.cos(a) * radius * ratio;
      const py = cy + Math.sin(a) * radius * ratio;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    });
    ctx.closePath();
    ctx.strokeStyle = 'rgba(255,255,255,0.12)';
    ctx.lineWidth = ratio === 1 ? 1.5 : 1;
    ctx.stroke();
  });

  // Radial lines + labels
  AXES.forEach((axis, i) => {
    const a = (Math.PI * 2 * i) / 6 - Math.PI / 2;
    const ox = cx + Math.cos(a) * radius;
    const oy = cy + Math.sin(a) * radius;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(ox, oy);
    ctx.strokeStyle = 'rgba(255,255,255,0.1)';
    ctx.lineWidth = 1;
    ctx.stroke();

    const lx = cx + Math.cos(a) * (radius + 28);
    const ly = cy + Math.sin(a) * (radius + 24);
    ctx.fillStyle = theme.textPrimary;
    ctx.font = '500 18px "Plus Jakarta Sans", "Noto Sans SC", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(`${axis.label} ${peakStats[axis.key]}`, lx, ly);
  });

  // Optional Debut overlay
  if (compareDebut) {
    ctx.beginPath();
    AXES.forEach((axis, i) => {
      const a = (Math.PI * 2 * i) / 6 - Math.PI / 2;
      const r = (radius * hero.debutStats[axis.key]) / 100;
      const px = cx + Math.cos(a) * r;
      const py = cy + Math.sin(a) * r;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    });
    ctx.closePath();
    ctx.fillStyle = 'rgba(180, 180, 190, 0.14)';
    ctx.fill();
    ctx.setLineDash([6, 4]);
    ctx.strokeStyle = 'rgba(220, 220, 220, 0.55)';
    ctx.lineWidth = 1.6;
    ctx.stroke();
    ctx.setLineDash([]);
  }

  // Peak / custom polygon
  ctx.beginPath();
  AXES.forEach((axis, i) => {
    const a = (Math.PI * 2 * i) / 6 - Math.PI / 2;
    const r = (radius * peakStats[axis.key]) / 100;
    const px = cx + Math.cos(a) * r;
    const py = cy + Math.sin(a) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  });
  ctx.closePath();
  ctx.fillStyle = theme.radarFill;
  ctx.fill();
  ctx.strokeStyle = theme.radarStroke;
  ctx.lineWidth = 2.6;
  ctx.stroke();

  // Vertex dots
  AXES.forEach((axis, i) => {
    const a = (Math.PI * 2 * i) / 6 - Math.PI / 2;
    const r = (radius * peakStats[axis.key]) / 100;
    const px = cx + Math.cos(a) * r;
    const py = cy + Math.sin(a) * r;
    ctx.beginPath();
    ctx.arc(px, py, 4.8, 0, Math.PI * 2);
    ctx.fillStyle = theme.accent;
    ctx.fill();
  });

  ctx.restore();
}

export function renderChronicleToCanvas(
  canvas: HTMLCanvasElement,
  hero: Hero,
  config: ChronicleConfig,
  customPeakStats?: PowerStats
): void {
  const effectivePeak = customPeakStats ?? hero.peakStats;
  const isCustomStats = Boolean(customPeakStats);
  const dims = LAYOUT_DIMENSIONS[config.layout];
  const theme = CHRONICLE_THEMES[config.theme];
  const dpr = 2; // Crisp 2x high-DPI output

  canvas.width = dims.width * dpr;
  canvas.height = dims.height * dpr;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  ctx.save();
  ctx.scale(dpr, dpr);

  const W = dims.width;
  const H = dims.height;

  // 1. Background gradient + subtle ambient glow
  const bgGrad = ctx.createLinearGradient(0, 0, 0, H);
  bgGrad.addColorStop(0, theme.bg);
  bgGrad.addColorStop(0.55, theme.bgSecondary);
  bgGrad.addColorStop(1, theme.bg);
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, W, H);

  const radial = ctx.createRadialGradient(W * 0.8, 160, 20, W * 0.8, 160, 520);
  radial.addColorStop(0, `${theme.accent}24`);
  radial.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = radial;
  ctx.fillRect(0, 0, W, H);

  // Subtle architectural grid lines
  ctx.strokeStyle = 'rgba(255,255,255,0.03)';
  ctx.lineWidth = 1;
  for (let gx = 90; gx < W; gx += 180) {
    ctx.beginPath();
    ctx.moveTo(gx, 0);
    ctx.lineTo(gx, H);
    ctx.stroke();
  }

  // Outer museum frame + filigree corners
  const pad = 42;
  ctx.strokeStyle = theme.border;
  ctx.lineWidth = 1.4;
  ctx.strokeRect(pad, pad, W - pad * 2, H - pad * 2);
  drawCornerFiligree(ctx, pad - 6, pad - 6, W - (pad - 6) * 2, H - (pad - 6) * 2, theme.accent);

  const contentX = 82;
  const contentW = W - contentX * 2;
  let y = 96;

  // 2. Archival Top Kicker
  ctx.fillStyle = theme.accent;
  ctx.font = '600 17px "JetBrains Mono", "Noto Sans SC", monospace';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  ctx.fillText(
    `MARVEL ARCHIVE CHRONICLE  ·  ${hero.activeSpan}  ·  ${hero.affiliation}`,
    contentX,
    y
  );
  y += 38;

  // 3. Hero Title Block + Geometric Crest
  const displayTitle = config.customTitle.trim() || `${hero.name}编年史档案`;
  ctx.fillStyle = theme.textPrimary;
  ctx.font = '700 54px "Cinzel", "Noto Serif SC", serif';
  ctx.fillText(displayTitle, contentX, y);

  // Draw crest on top right
  drawCanvasCrest(ctx, W - 142, y + 48, 58, hero, theme.accent, theme.accentSecondary);

  y += 72;
  ctx.fillStyle = theme.textMuted;
  ctx.font = '500 22px "Plus Jakarta Sans", "Noto Sans SC", sans-serif';
  ctx.fillText(`${hero.englishName.toUpperCase()}  /  ${hero.realName}`, contentX, y);

  y += 36;
  ctx.fillStyle = theme.accent;
  ctx.font = '500 19px "Plus Jakarta Sans", "Noto Sans SC", sans-serif';
  ctx.fillText(`${hero.aliasTitle}  ·  ${hero.abilityProfileTitle}`, contentX, y);

  y += 42;
  ctx.strokeStyle = 'rgba(255,255,255,0.12)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(contentX, y);
  ctx.lineTo(contentX + contentW, y);
  ctx.stroke();
  y += 28;

  // 4. Quote block (optional)
  if (config.showQuote) {
    ctx.fillStyle = theme.accentSecondary === '#D91E2A' ? '#E5C67E' : theme.accent;
    ctx.font = 'italic 600 25px "Cinzel", "Noto Serif SC", serif';
    const quoteLines = wrapText(ctx, hero.quote, contentW, 2);
    quoteLines.forEach((line) => {
      ctx.fillText(line, contentX, y);
      y += 36;
    });
    ctx.fillStyle = theme.textMuted;
    ctx.font = '400 16px "Plus Jakarta Sans", "Noto Sans SC", sans-serif';
    ctx.fillText(`—— ${hero.quoteSource}`, contentX, y);
    y += 40;
  }

  // Layout-adaptive sections
  const isSquare = config.layout === 'square-card';
  const isPortrait = config.layout === 'portrait-card';
  const footerReserved = config.fanNote.trim() ? 195 : 120;
  const maxBodyY = H - footerReserved;

  // 5. Power Radar + Bio / Summary Split
  if (config.showRadar && y + 290 < maxBodyY) {
    const boxH = isSquare ? 286 : 316;
    ctx.fillStyle = theme.surface;
    ctx.fillRect(contentX, y, contentW, boxH);
    ctx.strokeStyle = 'rgba(255,255,255,0.08)';
    ctx.lineWidth = 1;
    ctx.strokeRect(contentX, y, contentW, boxH);

    // Radar on left
    const radarR = isSquare ? 88 : 100;
    drawCanvasRadar(
      ctx,
      contentX + 215,
      y + boxH / 2 + 4,
      radarR,
      hero,
      effectivePeak,
      theme,
      config.statEra === 'compare'
    );

    // Textual ability overview on right
    const rightX = contentX + 435;
    const rightW = contentW - 465;
    let ry = y + 28;

    ctx.fillStyle = theme.accent;
    ctx.font = '600 17px "Plus Jakarta Sans", "Noto Sans SC", sans-serif';
    ctx.fillText(
      isCustomStats
        ? '影迷自定义六维雷达（仅供参考）'
        : '六维能力侧重图谱（仅供参考）',
      rightX,
      ry
    );
    ry += 30;

    ctx.fillStyle = theme.textPrimary;
    ctx.font = '600 22px "Cinzel", "Noto Serif SC", serif';
    ctx.fillText(hero.abilityProfileTitle, rightX, ry);
    ry += 34;

    ctx.fillStyle = theme.textMuted;
    ctx.font = '400 17px "Plus Jakarta Sans", "Noto Sans SC", sans-serif';
    const bioLines = wrapText(ctx, hero.powerAnalysis, rightW, isSquare ? 4 : 5);
    bioLines.forEach((line) => {
      ctx.fillText(line, rightX, ry);
      ry += 26;
    });

    ry += 10;
    ctx.fillStyle = theme.accent;
    ctx.font = '500 15px "JetBrains Mono", "Noto Sans SC", monospace';
    ctx.fillText(
      config.statEra === 'compare'
        ? `虚线：${hero.debutLabel}  /  实线：${hero.peakLabel}`
        : `参考时期：${hero.peakLabel}`,
      rightX,
      Math.min(ry, y + boxH - 26)
    );

    y += boxH + 30;
  }

  // 6. Growth Path Milestones
  if (config.showGrowthPath && y + 140 < maxBodyY) {
    ctx.fillStyle = theme.accent;
    ctx.font = '600 19px "Plus Jakarta Sans", "Noto Sans SC", sans-serif';
    ctx.fillText('电影成长路径与关键蜕变', contentX, y);

    ctx.fillStyle = theme.textMuted;
    ctx.font = '500 15px "JetBrains Mono", monospace';
    ctx.textAlign = 'right';
    ctx.fillText(
      `MILESTONES · ${hero.growthPath.length} KEY CHAPTERS`,
      contentX + contentW,
      y + 2
    );
    ctx.textAlign = 'left';
    y += 38;

    const maxNodes = isSquare ? 2 : isPortrait ? 4 : hero.growthPath.length;
    const displayNodes =
      hero.growthPath.length <= maxNodes
        ? hero.growthPath
        : isSquare
        ? [hero.growthPath[0], hero.growthPath[hero.growthPath.length - 1]]
        : hero.growthPath.slice(0, maxNodes);

    const spineX = contentX + 14;
    const spineStartY = y + 10;
    let spineEndY = y + 10;

    for (let i = 0; i < displayNodes.length; i++) {
      const node = displayNodes[i];
      const estimatedRowH = isSquare ? 96 : 112;
      if (y + estimatedRowH > maxBodyY) break;

      const movie = MOVIE_MAP.get(node.movieId);
      spineEndY = y + 12;

      // Node dot
      ctx.beginPath();
      ctx.arc(spineX, y + 12, 6, 0, Math.PI * 2);
      ctx.fillStyle = i === displayNodes.length - 1 ? theme.accentSecondary : theme.accent;
      ctx.fill();

      // Header line: Year · Stage · Movie
      ctx.fillStyle = theme.accent;
      ctx.font = '600 16px "JetBrains Mono", "Noto Sans SC", monospace';
      const metaStr = `${node.chronoYear}  ·  ${node.stage}  ·  《${movie?.title ?? ''}》`;
      ctx.fillText(metaStr, contentX + 38, y);

      // Moment title
      ctx.fillStyle = theme.textPrimary;
      ctx.font = '600 22px "Plus Jakarta Sans", "Noto Sans SC", sans-serif';
      ctx.fillText(node.momentTitle, contentX + 38, y + 26);

      // Transformation summary
      ctx.fillStyle = theme.textMuted;
      ctx.font = '400 16.5px "Plus Jakarta Sans", "Noto Sans SC", sans-serif';
      const transLines = wrapText(
        ctx,
        `${node.upgrade}；${node.transformation}`,
        contentW - 44,
        2
      );
      transLines.forEach((line, li) => {
        ctx.fillText(line, contentX + 38, y + 58 + li * 23);
      });

      y += 58 + transLines.length * 23 + 22;
    }

    // Draw connecting spine line behind nodes
    if (spineEndY > spineStartY) {
      ctx.save();
      ctx.strokeStyle = `${theme.accent}66`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(spineX, spineStartY + 8);
      ctx.lineTo(spineX, spineEndY - 8);
      ctx.stroke();
      ctx.restore();
    }

    y += 10;
  }

  // 7. Relationships Grid (if enabled and space permits)
  if (config.showRelationships && y + 135 < maxBodyY) {
    ctx.fillStyle = theme.accent;
    ctx.font = '600 19px "Plus Jakarta Sans", "Noto Sans SC", sans-serif';
    ctx.fillText('核心角色关系图谱摘要', contentX, y);
    y += 34;

    const rels = hero.relationships.slice(0, isSquare ? 2 : 4);
    const colW = (contentW - 22) / 2;

    rels.forEach((rel, idx) => {
      const target = HERO_MAP.get(rel.targetHeroId);
      if (!target) return;
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const rx = contentX + col * (colW + 22);
      const ry = y + row * 94;
      if (ry + 84 > maxBodyY) return;

      ctx.fillStyle = theme.surface;
      ctx.fillRect(rx, ry, colW, 82);
      ctx.strokeStyle = 'rgba(255,255,255,0.08)';
      ctx.strokeRect(rx, ry, colW, 82);

      ctx.fillStyle = theme.textPrimary;
      ctx.font = '600 19px "Plus Jakarta Sans", "Noto Sans SC", sans-serif';
      ctx.fillText(
        `${target.name}  ·  ${REL_LABELS[rel.type] ?? rel.type}`,
        rx + 18,
        ry + 16
      );

      ctx.fillStyle = theme.textMuted;
      ctx.font = '400 15px "Plus Jakarta Sans", "Noto Sans SC", sans-serif';
      const rLines = wrapText(ctx, rel.label, colW - 36, 1);
      ctx.fillText(rLines[0] ?? '', rx + 18, ry + 48);
    });
  }

  // 8. Footer: Fan Note + Signature + Archival Stamp
  const footerTop = H - footerReserved + 16;
  ctx.strokeStyle = theme.border;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(contentX, footerTop);
  ctx.lineTo(contentX + contentW, footerTop);
  ctx.stroke();

  let fy = footerTop + 22;
  if (config.fanNote.trim()) {
    ctx.fillStyle = theme.accent;
    ctx.font = '600 15px "Plus Jakarta Sans", "Noto Sans SC", sans-serif';
    ctx.fillText('影迷典藏寄语', contentX, fy);
    fy += 26;

    ctx.fillStyle = theme.textPrimary;
    ctx.font = '400 18px "Plus Jakarta Sans", "Noto Sans SC", sans-serif';
    const noteLines = wrapText(ctx, config.fanNote.trim(), contentW, 2);
    noteLines.forEach((line) => {
      ctx.fillText(line, contentX, fy);
      fy += 27;
    });
    fy += 10;
  }

  const bottomLineY = H - 82;
  ctx.fillStyle = theme.textMuted;
  ctx.font = '500 16px "Plus Jakarta Sans", "Noto Sans SC", sans-serif';
  const sigText = config.fanSignature.trim()
    ? `收藏署名：${config.fanSignature.trim()}`
    : '漫威影视宇宙时间线与英雄编年史 · 典藏版';
  ctx.fillText(sigText, contentX, bottomLineY);

  ctx.textAlign = 'right';
  ctx.fillStyle = theme.accent;
  ctx.font = '600 15px "JetBrains Mono", monospace';
  ctx.fillText(
    `MCU ARCHIVE · ${new Date().toISOString().slice(0, 10)}`,
    contentX + contentW,
    bottomLineY + 1
  );

  ctx.restore();
}
