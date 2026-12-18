/**
 * GLOBAL PORTFOLIO & IPAD SHELL CONFIGURATION
 * -----------------------------------------------------------------------------
 * Replace `wallpaper.src` with your own image placed in `public/assets/`
 * (for example: `/assets/wallpaper.jpg`).
 * The wallpaper renders full-bleed inside the iPad screen with `object-cover`
 * so it will never be distorted.
 */
export const siteConfig = {
  lockScreen: {
    title: 'MUJHE KYA CHAHIYE?',
    unlockSubtitle: 'Swipe up or tap anywhere to step inside my game design world.',
    unlockActionLabel: 'UNLOCK',
  },
  wallpaper: {
    src: '/assets/placeholders/wallpaper-placeholder.svg',
    alt: 'iPad Home Screen Wallpaper',
    isPlaceholder: true,
  },
  device: {
    ownerLabel: 'Studio iPad',
    batteryPercent: 94,
  },
};
