import { motion } from 'framer-motion';
import { Gamepad2, Mail, Sparkles, User } from 'lucide-react';

const APP_STYLES = {
  about: {
    gradient: 'bg-gradient-to-br from-[#ff9f43] via-[#ff5e57] to-[#e11d48]',
    glow: 'shadow-[0_14px_30px_rgba(244,63,94,0.38)]',
    Icon: User,
  },
  work: {
    gradient: 'bg-gradient-to-br from-[#22d3ee] via-[#3b82f6] to-[#6366f1]',
    glow: 'shadow-[0_14px_30px_rgba(59,130,246,0.42)]',
    Icon: Gamepad2,
  },
  skills: {
    gradient: 'bg-gradient-to-br from-[#2dd4bf] via-[#10b981] to-[#059669]',
    glow: 'shadow-[0_14px_30px_rgba(16,185,129,0.38)]',
    Icon: Sparkles,
  },
  contact: {
    gradient: 'bg-gradient-to-br from-[#e879f9] via-[#a855f7] to-[#6366f1]',
    glow: 'shadow-[0_14px_30px_rgba(168,85,247,0.4)]',
    Icon: Mail,
  },
};

export function AppIcon({
  app,
  onOpen,
  isActive = false,
  variant = 'grid',
}) {
  const style = APP_STYLES[app.id] || APP_STYLES.about;
  const Icon = style.Icon;
  const isDock = variant === 'dock';

  return (
    <motion.button
      type="button"
      onClick={() => onOpen(app.id)}
      whileHover={{ scale: 1.07, y: -3 }}
      whileTap={{ scale: 0.92 }}
      transition={{ type: 'spring', stiffness: 420, damping: 24 }}
      aria-label={`Open ${app.label}`}
      className="group flex flex-col items-center gap-1.5 sm:gap-2 focus:outline-none cursor-pointer select-none"
    >
      <div
        className={`relative flex items-center justify-center overflow-hidden transition-all group-focus-visible:ring-2 group-focus-visible:ring-white ${
          isDock
            ? 'w-11 h-11 sm:w-12 sm:h-12 rounded-[14px] sm:rounded-[16px] bg-white/[0.09] hover:bg-white/[0.18] border border-white/[0.2] shadow-[0_6px_18px_rgba(0,0,0,0.35)] backdrop-blur-md'
            : `w-16 h-16 sm:w-[74px] sm:h-[74px] rounded-[18px] sm:rounded-[20px] ${style.gradient} ${style.glow} ring-1 ring-white/25`
        }`}
      >
        <Icon
          strokeWidth={1.9}
          className={`text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.28)] ${
            isDock ? 'w-5 h-5 sm:w-[22px] sm:h-[22px]' : 'w-7 h-7 sm:w-8 sm:h-8'
          }`}
        />
        {!isDock && (
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/25 via-transparent to-black/15" />
        )}
      </div>

      {!isDock && (
        <span className="text-[11px] sm:text-xs font-medium text-white/95 tracking-tight drop-shadow-[0_1px_4px_rgba(0,0,0,0.85)]">
          {app.label}
        </span>
      )}

      {isDock && isActive && (
        <span className="w-1.5 h-1.5 rounded-full bg-cyan-300 shadow-[0_0_8px_rgba(34,211,238,0.9)]" />
      )}
    </motion.button>
  );
}
