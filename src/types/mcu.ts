export type ActiveView = 'timeline' | 'heroes' | 'events' | 'chronicle';

export type TimelineSortMode = 'chronological' | 'release';

export type SagaId = 'all' | 'infinity' | 'multiverse';

export type MediaType = 'movie' | 'series';

export type MediaTypeFilter = 'all' | MediaType;

export type PhaseNumber = 1 | 2 | 3 | 4 | 5 | 6;

export type WatchStatus = 'watched' | 'watchlist';

export type WatchStatusFilter = 'all' | 'watched' | 'watchlist' | 'unwatched';

export type TimelineViewMode = 'spine' | 'grid';

export interface ViewingTrack {
  id: string;
  title: string;
  subtitle: string;
  audience: string;
  accentColor: string;
  movieIds: string[];
}

export interface ArchiveBackupPayload {
  version: 1;
  exportedAt: string;
  watchStatusMap: Record<string, WatchStatus>;
  customHeroStats: Record<string, PowerStats>;
}

export interface ComicDifference {
  topic: string;
  mcu: string;
  comic: string;
}

export interface ActorWork {
  title: string;
  year: string;
  genre: string;
}

export interface ActorProfile {
  name: string;
  englishName: string;
  tenure: string;
  notableWorks: ActorWork[];
}

export type HeroGroup =
  | 'avengers'
  | 'mystic-next'
  | 'cosmic'
  | 'street-thunderbolts'
  | 'multiverse-f4';

export type HeroGroupFilter = 'all' | HeroGroup;

export interface Movie {
  id: string;
  mediaType: MediaType;
  title: string;
  englishTitle: string;
  saga: 'infinity' | 'multiverse';
  phase: PhaseNumber;
  chronoOrder: number;
  chronoYear: string;
  chronoEraLabel: string;
  releaseOrder: number;
  releaseDate: string;
  releaseYear: number;
  director: string;
  runtimeMinutes: number;
  episodes?: number;
  seasons?: number;
  tagline: string;
  synopsis: string;
  turningPoint: string;
  keyArtifacts: string[];
  heroIds: string[];
  eventIds: string[];
  accentColor: string;
  comicDifferences?: ComicDifference[];
}

export interface PowerStats {
  strength: number;      // 力量
  intelligence: number;  // 智力
  speed: number;         // 速度
  durability: number;    // 耐力
  energy: number;        // 能量投射
  combat: number;        // 战斗技巧
}

export type GrowthStage =
  | '起源觉醒'
  | '身份锻造'
  | '巅峰高光'
  | '危机低谷'
  | '终局蜕变'
  | '多元新章';

export interface GrowthNode {
  movieId: string;
  chronoYear: string;
  stage: GrowthStage;
  momentTitle: string;
  upgrade: string;
  transformation: string;
  powerScore: number; // 0-100 trajectory metric (reference only)
}

export type RelationshipType = 'ally' | 'mentor' | 'bond' | 'rival' | 'family';

export interface HeroRelationship {
  targetHeroId: string;
  type: RelationshipType;
  label: string;
  description: string;
}

export type HeroEmblemType =
  | 'arc-reactor'
  | 'vibranium-shield'
  | 'mjolnir-storm'
  | 'black-widow'
  | 'gamma-fist'
  | 'sanctum-seal'
  | 'spider-crest'
  | 'scarlet-crown'
  | 'loki-horns'
  | 'infinity-gauntlet'
  | 'panther-claw'
  | 'star-lord'
  | 'captain-star'
  | 'hawkeye-arrow'
  | 'vision-gem'
  | 'war-machine'
  | 'falcon-wings'
  | 'winter-star'
  | 'ant-helmet'
  | 'wasp-wings'
  | 'ten-rings'
  | 'rocket-gear'
  | 'groot-leaf'
  | 'gamora-blade'
  | 'nebula-cyber'
  | 'ms-bolt'
  | 'moon-crescent'
  | 'daredevil-horns'
  | 'sentry-sun'
  | 'deadpool-mask'
  | 'wolverine-claws'
  | 'fantastic-four';

export interface Hero {
  id: string;
  group: HeroGroup;
  name: string;
  englishName: string;
  realName: string;
  aliasTitle: string;
  affiliation: string;
  status: string;
  activeSpan: string;
  emblem: HeroEmblemType;
  themeColor: string;
  quote: string;
  quoteSource: string;
  bio: string;
  abilitySummary: string;
  abilityProfileTitle: string;
  powerAnalysis: string;
  debutLabel: string;
  peakLabel: string;
  debutStats: PowerStats;
  peakStats: PowerStats;
  growthPath: GrowthNode[];
  relationships: HeroRelationship[];
  comicDifferences: ComicDifference[];
  actor: ActorProfile;
}

export type EventScope = '地球危机' | '星际战争' | '宇宙重构' | '多元裂变';

export interface McuEvent {
  id: string;
  title: string;
  englishTitle: string;
  eraSpan: string;
  chronoIndex: number;
  scope: EventScope;
  summary: string;
  cause: string;
  process: string;
  consequence: string;
  keyQuote: string;
  movieIds: string[];
  heroIds: string[];
}

export type ChronicleLayout = 'long-poster' | 'portrait-card' | 'square-card';

export type ChronicleThemeId =
  | 'obsidian-gold'
  | 'marvel-crimson'
  | 'quantum-blue'
  | 'wakanda-vibranium';

export interface ChronicleConfig {
  heroId: string;
  layout: ChronicleLayout;
  theme: ChronicleThemeId;
  customTitle: string;
  fanSignature: string;
  fanNote: string;
  showRadar: boolean;
  showGrowthPath: boolean;
  showRelationships: boolean;
  showQuote: boolean;
  statEra: 'peak' | 'compare';
}
