import { Movie, PhaseNumber, ViewingTrack, WatchStatus } from '../types/mcu';
import { MCU_MOVIES } from './mcuMovies';

export const VIEWING_TRACKS: ViewingTrack[] = [
  {
    id: 'all',
    title: '全宇宙完整编年',
    subtitle: '包含第一至第六阶段全部 49 部官方院线电影与漫威剧集，无遗漏体验漫威宇宙全景。',
    audience: '骨灰影迷 · 完整重刷',
    accentColor: '#C9A24D',
    movieIds: MCU_MOVIES.map((m) => m.id),
  },
  {
    id: 'infinity-essentials',
    title: '无限传奇速通主线',
    subtitle: '精选从《钢铁侠》到《终局之战》的 14 部核心关键电影，直奔六颗无限宝石与灭霸决战主轴。',
    audience: '新影迷入坑 · 高效补番',
    accentColor: '#D91E2A',
    movieIds: [
      'iron-man-1',
      'thor-1',
      'captain-america-1',
      'avengers-1',
      'captain-america-2',
      'guardians-1',
      'avengers-2',
      'captain-america-3',
      'doctor-strange-1',
      'thor-3',
      'black-panther-1',
      'avengers-3',
      'ant-man-2',
      'avengers-4',
    ],
  },
  {
    id: 'multiverse-core',
    title: '多元宇宙必看主线',
    subtitle: '衔接终局之后的时间线崩裂、时间变异管理局、多元奇异博士、死侍与神奇四侠的 11 部核心影剧。',
    audience: '备战秘密战争 · 主线梳理',
    accentColor: '#7DD3FC',
    movieIds: [
      'avengers-4',
      'wandavision',
      'loki-series',
      'what-if',
      'spider-man-3',
      'doctor-strange-2',
      'ant-man-3',
      'deadpool-wolverine',
      'thunderbolts',
      'fantastic-four',
      'spider-man-4',
    ],
  },
  {
    id: 'original-six',
    title: '初代复仇者六巨头线',
    subtitle: '聚焦钢铁侠、美国队长、雷神、浩克、黑寡妇与鹰眼的起源、内战分裂、终局告别与薪火传承。',
    audience: '情怀向 · 初代羁绊',
    accentColor: '#E0A44B',
    movieIds: [
      'iron-man-1',
      'incredible-hulk',
      'thor-1',
      'captain-america-1',
      'avengers-1',
      'iron-man-3',
      'captain-america-2',
      'avengers-2',
      'captain-america-3',
      'thor-3',
      'avengers-3',
      'avengers-4',
      'black-widow',
      'hawkeye-series',
      'thor-4',
    ],
  },
  {
    id: 'street-dark',
    title: '街头与黑暗防线',
    subtitle: '远离外星神明，聚焦纽约街头格斗、谍战阴谋、反英雄集结与神秘暗黑势力的冷峻片单。',
    audience: '硬核写实 · 谍战与街头',
    accentColor: '#E11D48',
    movieIds: [
      'captain-america-2',
      'black-widow',
      'falcon-winter-soldier',
      'shang-chi',
      'hawkeye-series',
      'moon-knight',
      'secret-invasion',
      'daredevil-born-again',
      'captain-america-4',
      'thunderbolts',
      'spider-man-4',
    ],
  },
  {
    id: 'cosmic-mythic',
    title: '宇宙与神域史诗',
    subtitle: '横跨阿斯加德、山达尔星、克里帝国、天神族创世与 828 宇宙的宏大星际冒险路线。',
    audience: '科幻史诗 · 星际探索',
    accentColor: '#A78BFA',
    movieIds: [
      'captain-marvel',
      'thor-1',
      'thor-2',
      'guardians-1',
      'guardians-2',
      'thor-3',
      'avengers-3',
      'eternals',
      'thor-4',
      'guardians-3',
      'the-marvels',
      'fantastic-four',
    ],
  },
];

export const VIEWING_TRACK_MAP = new Map<string, ViewingTrack>(
  VIEWING_TRACKS.map((track) => [track.id, track])
);

/**
 * Estimates total runtime in minutes for both theatrical films and TV series.
 * Series use runtimeMinutes (avg episode length) * episodes.
 */
export function getWorkEstimatedMinutes(movie: Movie): number {
  if (movie.mediaType === 'series') {
    const episodes = movie.episodes ?? 6;
    return movie.runtimeMinutes * episodes;
  }
  return movie.runtimeMinutes;
}

export function formatWatchHours(totalMinutes: number): string {
  if (totalMinutes <= 0) return '0 小时';
  const hours = totalMinutes / 60;
  if (hours < 10) {
    return `${hours.toFixed(1)} 小时`;
  }
  return `${Math.round(hours * 10) / 10} 小时`;
}

export interface WatchSummaryStats {
  totalWorks: number;
  watchedCount: number;
  watchlistCount: number;
  unwatchedCount: number;
  completionPercent: number;
  watchedMinutes: number;
  totalMinutes: number;
  byPhase: Record<PhaseNumber, { total: number; watched: number }>;
}

export function computeWatchSummary(
  movies: Movie[],
  watchStatusMap: Record<string, WatchStatus>
): WatchSummaryStats {
  let watchedCount = 0;
  let watchlistCount = 0;
  let watchedMinutes = 0;
  let totalMinutes = 0;

  const byPhase: Record<PhaseNumber, { total: number; watched: number }> = {
    1: { total: 0, watched: 0 },
    2: { total: 0, watched: 0 },
    3: { total: 0, watched: 0 },
    4: { total: 0, watched: 0 },
    5: { total: 0, watched: 0 },
    6: { total: 0, watched: 0 },
  };

  for (const movie of movies) {
    const mins = getWorkEstimatedMinutes(movie);
    totalMinutes += mins;
    byPhase[movie.phase].total += 1;

    const status = watchStatusMap[movie.id];
    if (status === 'watched') {
      watchedCount += 1;
      watchedMinutes += mins;
      byPhase[movie.phase].watched += 1;
    } else if (status === 'watchlist') {
      watchlistCount += 1;
    }
  }

  const totalWorks = movies.length;
  const completionPercent =
    totalWorks > 0 ? Math.round((watchedCount / totalWorks) * 100) : 0;

  return {
    totalWorks,
    watchedCount,
    watchlistCount,
    unwatchedCount: Math.max(0, totalWorks - watchedCount - watchlistCount),
    completionPercent,
    watchedMinutes,
    totalMinutes,
    byPhase,
  };
}
