import { motion } from 'framer-motion';
import { ChevronLeft, Home } from 'lucide-react';

const APP_ACCENT = {
  about: 'from-amber-400 to-rose-500',
  work: 'from-cyan-400 to-indigo-500',
  skills: 'from-emerald-400 to-teal-500',
  contact: 'from-fuchsia-400 to-violet-500',
};

export function AppWindow({
  appId,
  title,
  backLabel = 'Home',
  onBack,
  onHome,
  headerRight = null,
  children,
}) {
  const accentGradient = APP_ACCENT[appId] || 'from-cyan-400 to-indigo-500';

  return (
    <motion.section
      key={`app-window-${appId}`}
      initial={{ opacity: 0, scale: 0.92, y: 14 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.93, y: 12 }}
      transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
      aria-label={`${title} application`}
      className="absolute inset-0 z-20 flex flex-col bg-[#0c0f1a]/95 backdrop-blur-2xl text-slate-100"
    >
      {/* Top App Navigation Header */}
      <div className="relative flex items-center justify-between px-4 sm:px-6 py-3 border-b border-white/[0.08] bg-[#101424]/90 backdrop-blur-xl shrink-0">
        {/* Subtle vibrant top accent hairline */}
        <div
          aria-hidden="true"
          className={`absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r ${accentGradient} opacity-80`}
        />

        <div className="flex items-center gap-2 min-w-0">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1 rounded-full bg-white/[0.07] hover:bg-white/[0.15] active:scale-95 border border-white/10 px-3 py-1.5 text-xs font-medium text-white/90 transition cursor-pointer"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
            <span>{backLabel}</span>
          </button>
        </div>

        <div className="flex items-center gap-2 min-w-0 px-2">
          <span
            className={`w-2 h-2 rounded-full bg-gradient-to-r ${accentGradient} shrink-0`}
            aria-hidden="true"
          />
          <h2 className="text-xs sm:text-sm font-semibold tracking-wide text-white/95 truncate">
            {title}
          </h2>
        </div>

        <div className="flex items-center gap-2 min-w-[72px] justify-end">
          {headerRight}
          <button
            type="button"
            onClick={onHome}
            title="Return to Home Screen"
            aria-label="Return to iPad Home Screen"
            className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-white/[0.07] hover:bg-white/[0.15] active:scale-95 border border-white/10 text-white/85 transition cursor-pointer"
          >
            <Home className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Scrollable Application Body */}
      <div className="flex-1 overflow-y-auto ipad-scroll">{children}</div>

      {/* iPadOS Home Indicator Gesture Bar */}
      <div className="shrink-0 flex justify-center items-center py-2.5 bg-[#090c15]/95 border-t border-white/[0.05]">
        <motion.button
          type="button"
          onClick={onHome}
          drag="y"
          dragConstraints={{ top: -40, bottom: 0 }}
          dragElastic={0.2}
          dragSnapToOrigin
          onDragEnd={(_, info) => {
            if (info.offset.y < -18) onHome();
          }}
          whileHover={{ scaleX: 1.08 }}
          whileTap={{ scale: 0.96 }}
          aria-label="Swipe up or click to return to Home Screen"
          title="Return to Home Screen"
          className="group flex flex-col items-center gap-1 px-8 py-1 cursor-pointer focus:outline-none"
        >
          <span className="w-28 sm:w-36 h-1.5 rounded-full bg-white/45 group-hover:bg-white/85 transition-colors" />
        </motion.button>
      </div>
    </motion.section>
  );
}
