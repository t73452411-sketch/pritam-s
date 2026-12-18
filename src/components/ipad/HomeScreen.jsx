import { motion } from 'framer-motion';
import { AppIcon } from './AppIcon';

export function HomeScreen({ apps, activeAppId, onOpenApp }) {
  return (
    <motion.div
      key="home-screen"
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-10 flex-1 flex flex-col justify-between items-center px-4 sm:px-8 pt-6 sm:pt-8 pb-4 sm:pb-5 select-none"
    >
      {/* Centered 2x2 App Icon Grid */}
      <div className="flex-1 flex flex-col items-center justify-center w-full">
        <div className="grid grid-cols-2 gap-x-12 gap-y-8 sm:gap-x-16 sm:gap-y-10 justify-items-center">
          {apps.map((app, index) => (
            <motion.div
              key={app.id}
              initial={{ opacity: 0, y: 12, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{
                delay: 0.05 * index,
                duration: 0.35,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <AppIcon
                app={app}
                onOpen={onOpenApp}
                isActive={activeAppId === app.id}
                variant="grid"
              />
            </motion.div>
          ))}
        </div>

        {/* Subtle Home Page Indicator Dots */}
        <div className="mt-7 sm:mt-9 flex items-center gap-2" aria-hidden="true">
          <span className="w-1.5 h-1.5 rounded-full bg-white" />
          <span className="w-1.5 h-1.5 rounded-full bg-white/35" />
        </div>
      </div>

      {/* Wide Frosted Translucent Glass Dock */}
      <motion.nav
        aria-label="iPad Dock"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-[94%] sm:max-w-[92%] rounded-[22px] sm:rounded-[26px] bg-white/[0.1] backdrop-blur-2xl border border-white/[0.16] px-6 sm:px-14 py-3 sm:py-3.5 shadow-[0_18px_42px_rgba(0,0,0,0.45)] flex items-center justify-around"
      >
        {apps.map((app) => (
          <AppIcon
            key={`dock-${app.id}`}
            app={app}
            onOpen={onOpenApp}
            isActive={activeAppId === app.id}
            variant="dock"
          />
        ))}
      </motion.nav>
    </motion.div>
  );
}
