import { Lock, Wifi } from 'lucide-react';
import { siteConfig } from '../../data';
import { useClock } from './useClock';

export function StatusBar({ isLocked, onLock, darkSurface = false }) {
  const { timeString, fullDate } = useClock();
  const battery = siteConfig.device.batteryPercent;

  return (
    <header
      className={`relative z-30 flex items-center justify-between px-5 sm:px-7 py-2.5 text-xs font-medium tracking-tight select-none transition-colors duration-300 ${
        darkSurface
          ? 'text-white/90 bg-[#0d1016]/85 backdrop-blur-md border-b border-white/[0.06]'
          : 'text-white/95 drop-shadow-[0_1px_3px_rgba(0,0,0,0.55)]'
      }`}
    >
      <div className="flex items-center gap-2.5">
        <span className="font-semibold tabular-nums">{timeString}</span>
        {isLocked && (
          <span className="text-white/80 font-normal hidden xs:inline sm:inline">
            {fullDate}
          </span>
        )}
      </div>

      <div className="flex items-center gap-3">
        {!isLocked && (
          <button
            type="button"
            onClick={onLock}
            title="Lock iPad"
            aria-label="Lock iPad screen"
            className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-white/[0.08] hover:bg-white/[0.18] active:scale-95 text-white/80 hover:text-white transition cursor-pointer"
          >
            <Lock className="w-3 h-3" />
          </button>
        )}

        <Wifi className="w-3.5 h-3.5 text-white/90" aria-label="Wi-Fi connected" />

        <div className="flex items-center gap-1" aria-label={`Battery ${battery}%`}>
          <div className="relative flex items-center">
            <div className="w-[22px] h-[11px] rounded-[3px] border border-white/75 p-[1.5px] flex items-center">
              <div
                className="h-full rounded-[1px] bg-white"
                style={{ width: `${Math.min(100, Math.max(12, battery))}%` }}
              />
            </div>
            <div className="w-[1.5px] h-[4.5px] bg-white/75 rounded-r-sm ml-[1px]" />
          </div>
        </div>
      </div>
    </header>
  );
}
