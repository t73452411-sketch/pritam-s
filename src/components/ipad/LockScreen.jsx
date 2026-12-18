import { motion, useMotionValue, useTransform } from 'framer-motion';
import { ChevronUp } from 'lucide-react';
import { siteConfig } from '../../data';
import { useClock } from './useClock';

export function LockScreen({ onUnlock }) {
  const { fullDate } = useClock();
  const dragY = useMotionValue(0);
  const contentOpacity = useTransform(dragY, [-180, 0], [0.15, 1]);

  const handleDragEnd = (_, info) => {
    if (info.offset.y < -55 || info.velocity.y < -300) {
      onUnlock();
    }
  };

  const handleKeyDown = (event) => {
    if (event.key === 'Enter' || event.key === ' ' || event.key === 'ArrowUp') {
      event.preventDefault();
      onUnlock();
    }
  };

  return (
    <motion.div
      key="lock-screen"
      role="button"
      tabIndex={0}
      aria-label="Unlock iPad portfolio"
      onClick={onUnlock}
      onKeyDown={handleKeyDown}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{
        y: '-100%',
        opacity: 0,
        transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
      }}
      drag="y"
      dragConstraints={{ top: -220, bottom: 0 }}
      dragElastic={{ top: 0.15, bottom: 0.05 }}
      dragSnapToOrigin
      onDragEnd={handleDragEnd}
      style={{ y: dragY, opacity: contentOpacity }}
      className="absolute inset-0 z-20 flex flex-col justify-between items-center px-6 pt-8 pb-3 sm:pt-12 sm:pb-4 cursor-pointer select-none overflow-hidden focus:outline-none"
    >
      {/* Subtle radial contrast vignette so lock screen text stays crisp over any wallpaper */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/25 via-black/15 to-black/40"
      />

      {/* Top spacer so centerpiece sits balanced vertically */}
      <div className="h-4 sm:h-6 shrink-0" />

      {/* Centerpiece Identity & Introduction */}
      <motion.div
        initial={{ opacity: 0, y: 14, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ delay: 0.2, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 flex flex-col items-center text-center max-w-2xl px-4"
      >
        <p className="text-[11px] sm:text-xs font-medium uppercase tracking-[0.28em] text-white/80 drop-shadow-[0_1px_6px_rgba(0,0,0,0.65)]">
          {fullDate}
        </p>

        <h1 className="mt-3 sm:mt-4 text-3xl sm:text-5xl md:text-[3.4rem] font-bold tracking-tight text-white leading-none drop-shadow-[0_4px_24px_rgba(0,0,0,0.5)]">
          {siteConfig.lockScreen.title}
        </h1>

        <p className="mt-4 sm:mt-5 max-w-sm sm:max-w-md text-xs sm:text-sm leading-relaxed text-white/75 font-normal drop-shadow-[0_1px_8px_rgba(0,0,0,0.65)]">
          {siteConfig.lockScreen.unlockSubtitle}
        </p>
      </motion.div>

      {/* Bottom Unlock Affordance & Home Indicator */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.36, duration: 0.45 }}
        className="relative z-10 flex flex-col items-center gap-3 sm:gap-4"
      >
        <div className="flex flex-col items-center gap-1.5 text-white/85">
          <motion.span
            animate={{ y: [0, -3, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
            className="text-white/90"
          >
            <ChevronUp className="w-4 h-4" />
          </motion.span>
          <span className="text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.26em] text-white/80">
            {siteConfig.lockScreen.unlockActionLabel}
          </span>
        </div>

        <span className="w-28 sm:w-32 h-1 rounded-full bg-white/45" />
      </motion.div>
    </motion.div>
  );
}
