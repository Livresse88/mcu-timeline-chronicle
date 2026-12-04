import React, { useRef, useState } from 'react';
import { Download, Upload, X, Check, AlertCircle, Trash2 } from 'lucide-react';
import { ArchiveBackupPayload, PowerStats, WatchStatus } from '../types/mcu';

interface DataBackupModalProps {
  isOpen: boolean;
  onClose: () => void;
  watchStatusMap: Record<string, WatchStatus>;
  customHeroStats: Record<string, PowerStats>;
  onImportBackup: (payload: ArchiveBackupPayload) => void;
  onClearWatchProgress: () => void;
}

export const DataBackupModal: React.FC<DataBackupModalProps> = ({
  isOpen,
  onClose,
  watchStatusMap,
  customHeroStats,
  onImportBackup,
  onClearWatchProgress,
}) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);
  const [confirmClear, setConfirmClear] = useState(false);

  if (!isOpen) return null;

  const watchedCount = Object.values(watchStatusMap).filter(
    (s) => s === 'watched'
  ).length;
  const watchlistCount = Object.values(watchStatusMap).filter(
    (s) => s === 'watchlist'
  ).length;
  const customRadarCount = Object.keys(customHeroStats).length;

  const handleExport = () => {
    const payload: ArchiveBackupPayload = {
      version: 1,
      exportedAt: new Date().toISOString(),
      watchStatusMap,
      customHeroStats,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    const stamp = new Date().toISOString().slice(0, 10);
    link.href = url;
    link.download = `mcu-chronicle-backup-${stamp}.json`;
    link.click();
    URL.revokeObjectURL(url);
    setFeedback({
      type: 'success',
      message: '已导出本地观影进度与自定义雷达备份文件（JSON）。',
    });
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setFeedback(null);

    try {
      const text = await file.text();
      const parsed = JSON.parse(text) as Partial<ArchiveBackupPayload>;

      if (!parsed || typeof parsed !== 'object') {
        throw new Error('备份文件格式无效');
      }

      const rawWatch = parsed.watchStatusMap;
      const sanitizedWatch: Record<string, WatchStatus> = {};
      if (rawWatch && typeof rawWatch === 'object') {
        for (const [k, v] of Object.entries(rawWatch)) {
          if (v === 'watched' || v === 'watchlist') {
            sanitizedWatch[k] = v;
          }
        }
      }

      const rawRadar = parsed.customHeroStats;
      const sanitizedRadar: Record<string, PowerStats> = {};
      if (rawRadar && typeof rawRadar === 'object') {
        for (const [heroId, stats] of Object.entries(rawRadar)) {
          if (
            stats &&
            typeof stats === 'object' &&
            typeof stats.strength === 'number' &&
            typeof stats.intelligence === 'number' &&
            typeof stats.speed === 'number' &&
            typeof stats.durability === 'number' &&
            typeof stats.energy === 'number' &&
            typeof stats.combat === 'number'
          ) {
            sanitizedRadar[heroId] = {
              strength: Math.max(10, Math.min(100, Math.round(stats.strength))),
              intelligence: Math.max(
                10,
                Math.min(100, Math.round(stats.intelligence))
              ),
              speed: Math.max(10, Math.min(100, Math.round(stats.speed))),
              durability: Math.max(
                10,
                Math.min(100, Math.round(stats.durability))
              ),
              energy: Math.max(10, Math.min(100, Math.round(stats.energy))),
              combat: Math.max(10, Math.min(100, Math.round(stats.combat))),
            };
          }
        }
      }

      if (
        Object.keys(sanitizedWatch).length === 0 &&
        Object.keys(sanitizedRadar).length === 0
      ) {
        throw new Error('文件中未找到有效的观影打卡或英雄自定义雷达记录');
      }

      onImportBackup({
        version: 1,
        exportedAt:
          typeof parsed.exportedAt === 'string'
            ? parsed.exportedAt
            : new Date().toISOString(),
        watchStatusMap: sanitizedWatch,
        customHeroStats: sanitizedRadar,
      });

      setFeedback({
        type: 'success',
        message: `恢复成功：已同步 ${Object.keys(sanitizedWatch).length} 条观影记录与 ${Object.keys(sanitizedRadar).length} 位英雄雷达微调。`,
      });
    } catch (err) {
      setFeedback({
        type: 'error',
        message:
          err instanceof Error
            ? `导入失败：${err.message}`
            : '导入失败：请确认选择的是本应用导出的 JSON 备份文件。',
      });
    } finally {
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="backup-modal-title"
    >
      <div
        className="w-full max-w-lg rounded-sm border border-white/[0.12] bg-[#121218] p-6 text-[#F4EFE6] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] pb-4">
          <div>
            <p className="text-xs tracking-wider text-[#C9A24D]">
              本地离线数据管理 · Local-First
            </p>
            <h3
              id="backup-modal-title"
              className="mt-1 font-editorial text-xl font-semibold text-[#F4EFE6]"
            >
              观影进度与档案备份恢复
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="关闭备份管理弹窗"
            className="flex h-8 w-8 items-center justify-center rounded-sm border border-white/[0.1] text-[#9A958C] transition-colors hover:border-white/25 hover:text-[#F4EFE6] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Local storage summary */}
        <dl className="mt-5 grid grid-cols-3 gap-4 border-b border-white/[0.08] pb-5 text-xs">
          <div>
            <dt className="text-[#9A958C]">已看作品</dt>
            <dd className="mt-1 font-mono tabular-nums text-lg font-semibold text-[#6EE7B7]">
              {watchedCount} <span className="font-sans text-xs font-normal text-[#9A958C]">部</span>
            </dd>
          </div>
          <div>
            <dt className="text-[#9A958C]">想看清单</dt>
            <dd className="mt-1 font-mono tabular-nums text-lg font-semibold text-[#E7CA7E]">
              {watchlistCount} <span className="font-sans text-xs font-normal text-[#9A958C]">部</span>
            </dd>
          </div>
          <div>
            <dt className="text-[#9A958C]">雷达自定义</dt>
            <dd className="mt-1 font-mono tabular-nums text-lg font-semibold text-[#F4EFE6]">
              {customRadarCount} <span className="font-sans text-xs font-normal text-[#9A958C]">位英雄</span>
            </dd>
          </div>
        </dl>

        <p className="mt-4 text-xs leading-6 text-[#B6B1A8]">
          您的观影打卡记录与英雄六维雷达微调均自动保存在本机浏览器离线存储中，无需登录账号。如需更换手机或电脑，可导出 JSON 文件并在新设备导入合并。
        </p>

        {/* Export / Import Controls */}
        <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button
            type="button"
            onClick={handleExport}
            className="inline-flex items-center justify-center gap-2 rounded-sm bg-[#D91E2A] px-4 py-2.5 text-xs font-semibold text-[#F4EFE6] transition-colors hover:bg-[#EE2936] cursor-pointer whitespace-nowrap"
          >
            <Download className="h-3.5 w-3.5" />
            导出本地备份（JSON）
          </button>

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center justify-center gap-2 rounded-sm border border-white/[0.14] bg-[#181822] px-4 py-2.5 text-xs font-medium text-[#F4EFE6] transition-colors hover:border-[#C9A24D]/60 cursor-pointer whitespace-nowrap"
          >
            <Upload className="h-3.5 w-3.5 text-[#C9A24D]" />
            导入备份文件恢复
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json,.json"
            onChange={handleFileChange}
            className="hidden"
          />
        </div>

        {/* Inline Status Feedback */}
        {feedback && (
          <div
            role="status"
            className={`mt-4 flex items-start gap-2 rounded-sm border px-3.5 py-2.5 text-xs leading-5 ${
              feedback.type === 'success'
                ? 'border-[#34D399]/35 bg-[#102921] text-[#A7F3D0]'
                : 'border-[#D91E2A]/45 bg-[#2A1217] text-[#FECACA]'
            }`}
          >
            {feedback.type === 'success' ? (
              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0" />
            ) : (
              <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
            )}
            <span>{feedback.message}</span>
          </div>
        )}

        {/* Danger Zone: Clear Watch Progress with inline confirmation */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-4 text-xs">
          {!confirmClear ? (
            <button
              type="button"
              disabled={watchedCount === 0 && watchlistCount === 0}
              onClick={() => setConfirmClear(true)}
              className="inline-flex items-center gap-1.5 text-[#9A958C] transition-colors hover:text-[#F87171] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              <Trash2 className="h-3.5 w-3.5" />
              清空本机观影打卡记录
            </button>
          ) : (
            <div className="flex items-center gap-2.5">
              <span className="text-[#FCA5A5]">确认清空所有观影打卡？</span>
              <button
                type="button"
                onClick={() => {
                  onClearWatchProgress();
                  setConfirmClear(false);
                  setFeedback({
                    type: 'success',
                    message: '已清空本机所有观影打卡记录。',
                  });
                }}
                className="rounded-sm bg-[#D91E2A] px-2.5 py-1 text-[11px] font-semibold text-[#F4EFE6] hover:bg-[#EE2936] cursor-pointer"
              >
                确认清空
              </button>
              <button
                type="button"
                onClick={() => setConfirmClear(false)}
                className="text-[#9A958C] hover:text-[#F4EFE6] cursor-pointer"
              >
                取消
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={onClose}
            className="text-[#9A958C] hover:text-[#F4EFE6] cursor-pointer"
          >
            完成关闭
          </button>
        </div>
      </div>
    </div>
  );
};
