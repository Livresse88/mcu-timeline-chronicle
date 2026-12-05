import React, { useState } from 'react';
import {
  Download,
  Smartphone,
  WifiOff,
  X,
  Share,
  PlusSquare,
  Monitor,
  Compass,
} from 'lucide-react';
import { useOnlineStatus, usePWAInstall } from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  variant?: 'hero' | 'compact';
  showFallbackInUnsupported?: boolean;
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({
  variant = 'hero',
  showFallbackInUnsupported = true,
}) => {
  const { isInstallable, isInstalled, isIOS, isMacSafari, install } =
    usePWAInstall();
  const [showGuideModal, setShowGuideModal] = useState(false);

  // Automatically suppress when already running as an installed standalone PWA
  if (isInstalled) {
    return null;
  }

  const canRender = isInstallable || isIOS || showFallbackInUnsupported;
  if (!canRender) {
    return null;
  }

  const handleClick = async () => {
    if (isInstallable) {
      await install();
      return;
    }
    setShowGuideModal(true);
  };

  const buttonClasses =
    variant === 'hero'
      ? 'inline-flex items-center gap-2 rounded-sm border border-[#C9A24D]/45 bg-[#15151D] px-4 py-2.5 text-sm font-medium text-[#E7CA7E] transition-colors hover:border-[#C9A24D] hover:bg-[#1C1B24] cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A24D]'
      : 'inline-flex items-center gap-1.5 rounded-sm border border-white/[0.12] bg-[#131319] px-3 py-1.5 text-xs font-medium text-[#E7CA7E] transition-colors hover:border-[#C9A24D]/60 hover:text-[#F4EFE6] cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A24D]';

  return (
    <>
      <button type="button" onClick={handleClick} className={buttonClasses}>
        {isIOS ? (
          <Smartphone className={variant === 'hero' ? 'h-4 w-4' : 'h-3.5 w-3.5'} />
        ) : (
          <Download className={variant === 'hero' ? 'h-4 w-4' : 'h-3.5 w-3.5'} />
        )}
        <span>{isIOS ? '添加到主屏幕' : '安装离线应用'}</span>
      </button>

      {showGuideModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
          onClick={() => setShowGuideModal(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="pwa-guide-title"
        >
          <div
            className="w-full max-w-md rounded-sm border border-white/[0.12] bg-[#121218] p-6 text-[#F4EFE6] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] pb-4">
              <div>
                <p className="text-xs tracking-wider text-[#C9A24D]">
                  离线渐进式应用 · PWA
                </p>
                <h3
                  id="pwa-guide-title"
                  className="mt-1 font-editorial text-xl font-semibold text-[#F4EFE6]"
                >
                  {isIOS
                    ? '在 iPhone / iPad 安装漫威编年史'
                    : isMacSafari
                    ? '在 Mac Safari 添加到程序坞'
                    : '手动安装漫威编年史到桌面'}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowGuideModal(false)}
                aria-label="关闭安装说明"
                className="flex h-8 w-8 items-center justify-center rounded-sm border border-white/[0.1] text-[#9A958C] transition-colors hover:border-white/25 hover:text-[#F4EFE6] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 space-y-4 text-sm leading-6 text-[#C8C3BA]">
              <p>
                安装为独立应用后，全部 49 部影剧时间线、38 位英雄图谱与本地观影打卡进度均支持断网离线浏览。
              </p>

              {isIOS ? (
                <ol className="space-y-3 rounded-sm border border-white/[0.08] bg-[#181822] p-4 text-xs leading-5 text-[#E6E0D6]">
                  <li className="flex items-start gap-2.5">
                    <Share className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A24D]" />
                    <span>
                      1. 请在 Safari 浏览器底部或顶部工具栏点击
                      <strong className="text-[#F4EFE6]">「分享」</strong>按钮。
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <PlusSquare className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A24D]" />
                    <span>
                      2. 向下滑动菜单，选择
                      <strong className="text-[#F4EFE6]">「添加到主屏幕」</strong>
                      并确认名称为「漫威编年史」。
                    </span>
                  </li>
                </ol>
              ) : isMacSafari ? (
                <ol className="space-y-3 rounded-sm border border-white/[0.08] bg-[#181822] p-4 text-xs leading-5 text-[#E6E0D6]">
                  <li className="flex items-start gap-2.5">
                    <Compass className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A24D]" />
                    <span>
                      1. 点击 Mac 屏幕左上角 Safari 菜单栏的
                      <strong className="text-[#F4EFE6]">「文件（File）」</strong>
                      （或地址栏右侧「分享」图标）。
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <PlusSquare className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A24D]" />
                    <span>
                      2. 选择
                      <strong className="text-[#F4EFE6]">「添加到程序坞（Add to Dock）」</strong>
                      即可生成独立桌面应用图标。
                    </span>
                  </li>
                </ol>
              ) : (
                <ol className="space-y-3 rounded-sm border border-white/[0.08] bg-[#181822] p-4 text-xs leading-5 text-[#E6E0D6]">
                  <li className="flex items-start gap-2.5">
                    <Monitor className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A24D]" />
                    <span>
                      1. 请确认未处于<strong className="text-[#F4EFE6]">无痕/隐私模式</strong>，并使用 Chrome 或 Edge 浏览器打开正式 HTTPS 网址。
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Download className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A24D]" />
                    <span>
                      2. 点击地址栏右侧的<strong className="text-[#F4EFE6]">「安装」</strong>图标，或在浏览器右上角菜单选择
                      <strong className="text-[#F4EFE6]">「应用 / 投放、保存和分享 → 将此站点作为应用安装」</strong>。
                    </span>
                  </li>
                </ol>
              )}
            </div>

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setShowGuideModal(false)}
                className="rounded-sm bg-[#D91E2A] px-4 py-2 text-xs font-semibold text-[#F4EFE6] transition-colors hover:bg-[#EE2936] cursor-pointer"
              >
                我知道了
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-4 left-4 z-50 flex items-center gap-2.5 rounded-sm border border-[#C9A24D]/50 bg-[#14141C]/95 px-3.5 py-2 text-xs font-medium text-[#F4EFE6] shadow-xl backdrop-blur-md"
    >
      <WifiOff className="h-3.5 w-3.5 shrink-0 text-[#C9A24D]" />
      <span>当前处于离线档案模式 · 本地资料与观影打卡可正常使用</span>
    </div>
  );
};
