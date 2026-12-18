import { motion } from 'framer-motion';

export function IPadDevice({ screenAwake, isLocked, onPowerButton, children }) {
  return (
    <div className="relative w-full h-[100dvh] flex items-center justify-center overflow-hidden bg-[#06070f] sm:p-4 md:p-6">
      {/* Vibrant studio ambient radial lighting behind the iPad */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 28% 30%, rgba(236, 72, 153, 0.22) 0%, transparent 45%), radial-gradient(circle at 75% 28%, rgba(34, 211, 238, 0.2) 0%, transparent 44%), radial-gradient(circle at 52% 68%, rgba(124, 58, 237, 0.24) 0%, rgba(6, 7, 15, 1) 72%)',
        }}
      />

      {/* Soft floor / desk ambient shadow + subtle neon bounce underneath device */}
      <div
        aria-hidden="true"
        className="hidden sm:block pointer-events-none absolute bottom-[4%] w-[72%] max-w-[980px] h-16 rounded-full bg-gradient-to-r from-fuchsia-600/25 via-indigo-500/25 to-cyan-500/25 blur-2xl"
      />

      {/* iPad Hardware Entrance Container */}
      <motion.div
        initial={{ opacity: 0, y: 36, scale: 0.94 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full h-full sm:h-auto sm:w-[min(94vw,1160px,calc(88dvh*1.6))] sm:aspect-[16/10]"
      >
        {/* Physical Top Sleep/Wake Power Button */}
        <button
          type="button"
          onClick={onPowerButton}
          title={isLocked ? 'Wake / Unlock iPad' : 'Sleep / Lock iPad'}
          aria-label="Physical top power button"
          className="hidden sm:block absolute -top-[4px] right-10 z-0 h-[5px] w-11 rounded-t-md bg-gradient-to-b from-[#4c5361] to-[#232730] ring-1 ring-white/15 hover:brightness-125 active:translate-y-[1px] transition cursor-pointer"
        />

        {/* Physical Volume Rocker Buttons on Left Edge */}
        <div
          aria-hidden="true"
          className="hidden sm:flex flex-col gap-2 absolute top-14 -left-[4px] z-0"
        >
          <span className="w-[4px] h-9 rounded-l-md bg-gradient-to-r from-[#4a505e] to-[#232730] ring-1 ring-white/10" />
          <span className="w-[4px] h-9 rounded-l-md bg-gradient-to-r from-[#4a505e] to-[#232730] ring-1 ring-white/10" />
        </div>

        {/* Outer Metallic Aluminum Chassis */}
        <div className="relative z-10 w-full h-full sm:rounded-[30px] md:rounded-[34px] p-[3px] sm:p-[7px] md:p-[8px] ipad-chassis-frame">
          {/* Deep Black Glass Bezel */}
          <div className="relative w-full h-full rounded-[12px] sm:rounded-[23px] md:rounded-[26px] bg-[#040507] p-[5px] sm:p-[10px] md:p-[12px] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.06)]">
            {/* Landscape Front Camera Lens */}
            <div
              aria-hidden="true"
              className="hidden sm:flex items-center gap-2 absolute top-[3.5px] md:top-[4px] left-1/2 -translate-x-1/2 z-40"
            >
              <div className="relative w-2.5 h-2.5 rounded-full bg-[#090d16] ring-1 ring-white/15 flex items-center justify-center">
                <span className="w-1.5 h-1.5 rounded-full bg-[#1a2942]" />
                <span className="absolute top-[2px] left-[2px] w-[2px] h-[2px] rounded-full bg-white/55" />
              </div>
            </div>

            {/* Active iPad Display Screen */}
            <div className="relative w-full h-full rounded-[9px] sm:rounded-[15px] md:rounded-[17px] overflow-hidden bg-[#06080d] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)] flex flex-col">
              {/* Screen Power-On Animation Curtain */}
              <motion.div
                initial={{ opacity: 1 }}
                animate={{ opacity: screenAwake ? 0 : 1 }}
                transition={{ duration: 0.65, ease: 'easeOut' }}
                className="pointer-events-none absolute inset-0 z-50 bg-black"
              />

              {/* Subtle Glass Reflection Overlay */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-40 ipad-glass-reflection"
              />

              {children}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
