/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import {
  ActiveView,
  ArchiveBackupPayload,
  Movie,
  PowerStats,
  TimelineSortMode,
  WatchStatus,
} from './types/mcu';
import { Header } from './components/Header';
import { TimelineView } from './components/TimelineView';
import { HeroProfileView } from './components/HeroProfileView';
import { EventsView } from './components/EventsView';
import { ChronicleStudioView } from './components/ChronicleStudioView';
import { MovieDetailDrawer } from './components/MovieDetailDrawer';
import { OfflineIndicator, PWAInstallButton } from './components/PWAInstallButton';
import { DataBackupModal } from './components/DataBackupModal';

const CUSTOM_RADAR_STORAGE_KEY = 'mcu_custom_radar_v1';
const WATCH_STATUS_STORAGE_KEY = 'mcu_watch_status_v1';

function loadSavedCustomStats(): Record<string, PowerStats> {
  try {
    const raw = localStorage.getItem(CUSTOM_RADAR_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function loadSavedWatchStatus(): Record<string, WatchStatus> {
  try {
    const raw = localStorage.getItem(WATCH_STATUS_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return {};
    const valid: Record<string, WatchStatus> = {};
    for (const [k, v] of Object.entries(parsed)) {
      if (v === 'watched' || v === 'watchlist') {
        valid[k] = v;
      }
    }
    return valid;
  } catch {
    return {};
  }
}

export default function App() {
  const [activeView, setActiveView] = useState<ActiveView>('timeline');
  const [sortMode, setSortMode] = useState<TimelineSortMode>('chronological');
  const [selectedHeroId, setSelectedHeroId] = useState<string>('iron-man');
  const [focusedEventId, setFocusedEventId] = useState<string | null>(
    'battle-of-new-york'
  );
  const [drawerMovie, setDrawerMovie] = useState<Movie | null>(null);
  const [isBackupModalOpen, setIsBackupModalOpen] = useState(false);

  const [customHeroStats, setCustomHeroStats] = useState<
    Record<string, PowerStats>
  >(loadSavedCustomStats);
  const [watchStatusMap, setWatchStatusMap] = useState<
    Record<string, WatchStatus>
  >(loadSavedWatchStatus);

  useEffect(() => {
    try {
      localStorage.setItem(
        CUSTOM_RADAR_STORAGE_KEY,
        JSON.stringify(customHeroStats)
      );
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [customHeroStats]);

  useEffect(() => {
    try {
      localStorage.setItem(
        WATCH_STATUS_STORAGE_KEY,
        JSON.stringify(watchStatusMap)
      );
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [watchStatusMap]);

  const handleToggleWatchStatus = useCallback(
    (movieId: string, nextStatus: WatchStatus) => {
      setWatchStatusMap((prev) => {
        const next = { ...prev };
        if (next[movieId] === nextStatus) {
          delete next[movieId];
        } else {
          next[movieId] = nextStatus;
        }
        return next;
      });
    },
    []
  );

  const handleBatchMarkWatched = useCallback(
    (movieIds: string[], markWatched: boolean) => {
      setWatchStatusMap((prev) => {
        const next = { ...prev };
        for (const id of movieIds) {
          if (markWatched) {
            next[id] = 'watched';
          } else if (next[id] === 'watched') {
            delete next[id];
          }
        }
        return next;
      });
    },
    []
  );

  const handleClearWatchProgress = useCallback(() => {
    setWatchStatusMap({});
  }, []);

  const handleImportBackup = useCallback((payload: ArchiveBackupPayload) => {
    setWatchStatusMap((prev) => ({
      ...prev,
      ...payload.watchStatusMap,
    }));
    setCustomHeroStats((prev) => ({
      ...prev,
      ...payload.customHeroStats,
    }));
  }, []);

  const handleUpdateCustomStats = useCallback(
    (heroId: string, stats: PowerStats) => {
      setCustomHeroStats((prev) => ({
        ...prev,
        [heroId]: stats,
      }));
    },
    []
  );

  const handleResetCustomStats = useCallback((heroId: string) => {
    setCustomHeroStats((prev) => {
      if (!(heroId in prev)) return prev;
      const next = { ...prev };
      delete next[heroId];
      return next;
    });
  }, []);

  const navigateTo = useCallback((view: ActiveView) => {
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleSelectHero = useCallback((heroId: string) => {
    setSelectedHeroId(heroId);
    setActiveView('heroes');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleSelectEvent = useCallback((eventId: string) => {
    setFocusedEventId(eventId);
    setActiveView('events');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleExportHeroChronicle = useCallback((heroId: string) => {
    setSelectedHeroId(heroId);
    setActiveView('chronicle');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-[#0B0B0E] text-[#F4EFE6]">
      <Header
        activeView={activeView}
        onNavigate={navigateTo}
        onOpenChronicle={() => navigateTo('chronicle')}
      />

      <main className="flex-1">
        {activeView === 'timeline' && (
          <TimelineView
            sortMode={sortMode}
            onSortModeChange={setSortMode}
            watchStatusMap={watchStatusMap}
            onToggleWatchStatus={handleToggleWatchStatus}
            onBatchMarkWatched={handleBatchMarkWatched}
            onOpenBackupModal={() => setIsBackupModalOpen(true)}
            onOpenMovie={setDrawerMovie}
            onSelectHero={handleSelectHero}
            onSelectEvent={handleSelectEvent}
            onNavigateHeroes={() => navigateTo('heroes')}
          />
        )}

        {activeView === 'heroes' && (
          <HeroProfileView
            selectedHeroId={selectedHeroId}
            onSelectHero={(heroId) => {
              setSelectedHeroId(heroId);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenMovie={setDrawerMovie}
            onExportHeroChronicle={handleExportHeroChronicle}
            customStatsMap={customHeroStats}
            onUpdateCustomStats={handleUpdateCustomStats}
            onResetCustomStats={handleResetCustomStats}
          />
        )}

        {activeView === 'events' && (
          <EventsView
            focusedEventId={focusedEventId}
            onSelectEvent={setFocusedEventId}
            onOpenMovie={setDrawerMovie}
            onSelectHero={handleSelectHero}
          />
        )}

        {activeView === 'chronicle' && (
          <ChronicleStudioView
            initialHeroId={selectedHeroId}
            onSelectHero={setSelectedHeroId}
            customStatsMap={customHeroStats}
            onResetCustomStats={handleResetCustomStats}
          />
        )}
      </main>

      <footer className="mt-16 border-t border-white/[0.08] bg-[#09090C]">
        <div className="mx-auto flex max-w-[1400px] flex-col gap-3 px-4 py-6 text-xs text-[#7F7A72] sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>漫威影视宇宙时间线与英雄编年史 · 支持离线安装与本地观影进度追踪</p>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => navigateTo('timeline')}
              className="hover:text-[#F4EFE6] cursor-pointer"
            >
              影视时间线
            </button>
            <button
              type="button"
              onClick={() => navigateTo('heroes')}
              className="hover:text-[#F4EFE6] cursor-pointer"
            >
              英雄图谱
            </button>
            <button
              type="button"
              onClick={() => navigateTo('events')}
              className="hover:text-[#F4EFE6] cursor-pointer"
            >
              重大事件
            </button>
            <button
              type="button"
              onClick={() => setIsBackupModalOpen(true)}
              className="hover:text-[#C9A24D] cursor-pointer"
            >
              备份/恢复
            </button>
            <PWAInstallButton variant="compact" />
          </div>
        </div>
      </footer>

      <MovieDetailDrawer
        movie={drawerMovie}
        watchStatus={drawerMovie ? watchStatusMap[drawerMovie.id] : undefined}
        onToggleWatchStatus={handleToggleWatchStatus}
        onClose={() => setDrawerMovie(null)}
        onSelectHero={handleSelectHero}
        onSelectEvent={handleSelectEvent}
      />

      <DataBackupModal
        isOpen={isBackupModalOpen}
        onClose={() => setIsBackupModalOpen(false)}
        watchStatusMap={watchStatusMap}
        customHeroStats={customHeroStats}
        onImportBackup={handleImportBackup}
        onClearWatchProgress={handleClearWatchProgress}
      />

      <OfflineIndicator />
    </div>
  );
}
