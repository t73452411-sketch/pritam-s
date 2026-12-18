import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Cpu,
  Layers,
  ShieldAlert,
  UserCheck,
  Wrench,
  X,
} from 'lucide-react';
import { GameplayVideoPlayer } from './GameplayVideoPlayer';

export function ProjectDetail({ project }) {
  const gallery = project.gallery || [];
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const activeImage = gallery[activeImageIdx];

  const handlePrevImage = () => {
    setActiveImageIdx((prev) => (prev - 1 + gallery.length) % gallery.length);
  };

  const handleNextImage = () => {
    setActiveImageIdx((prev) => (prev + 1) % gallery.length);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 10 }}
      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
      className="max-w-4xl mx-auto px-4 sm:px-8 py-6 sm:py-8 space-y-6"
    >
      {/* Cover Image & Project Header */}
      <div className="rounded-3xl overflow-hidden bg-white/[0.03] border border-white/[0.08]">
        <div className="relative aspect-[16/9] sm:aspect-[21/9] w-full bg-[#131720] overflow-hidden">
          <img
            src={project.coverImage}
            alt={project.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0d1016] via-[#0d1016]/30 to-transparent" />
          <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6">
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-slate-300/90">
              {project.tagline}
            </p>
            <h1 className="mt-1 text-xl sm:text-3xl font-semibold tracking-tight text-white">
              {project.title}
            </h1>
          </div>
        </div>

        {/* Metadata Bar: Role, Duration, Tools */}
        <div className="p-4 sm:p-6 grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-white/[0.06] bg-white/[0.02]">
          <div className="space-y-1">
            <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              <UserCheck className="w-3.5 h-3.5" />
              <span>My Role</span>
            </div>
            <p className="text-sm text-white/90 font-medium">{project.role}</p>
          </div>

          <div className="space-y-1">
            <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              <Clock className="w-3.5 h-3.5" />
              <span>Project Duration</span>
            </div>
            <p className="text-sm text-white/90 font-medium">{project.duration}</p>
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              <Wrench className="w-3.5 h-3.5" />
              <span>Tools &amp; Software</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {project.toolsUsed.map((tool) => (
                <span
                  key={tool}
                  className="rounded-full bg-white/[0.07] border border-white/10 px-2.5 py-0.5 text-[11px] font-medium text-slate-200"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Project Description */}
      <section className="rounded-2xl bg-white/[0.03] border border-white/[0.08] p-5 sm:p-6 space-y-2">
        <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">
          Project Overview
        </h2>
        <p className="text-sm sm:text-[15px] leading-relaxed text-slate-200">
          {project.description}
        </p>
      </section>

      {/* Gameplay Video (Plays Inside iPad) */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">
            Gameplay Footage
          </h2>
          <span className="text-[11px] text-slate-400">In-App Player</span>
        </div>
        <GameplayVideoPlayer
          video={project.gameplayVideo}
          projectTitle={project.title}
        />
      </section>

      {/* Interactive Image Gallery */}
      {gallery.length > 0 && (
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">
              Image Gallery ({activeImageIdx + 1} / {gallery.length})
            </h2>
            <span className="text-[11px] text-slate-400">Click image to expand</span>
          </div>

          <div className="rounded-2xl bg-white/[0.03] border border-white/[0.08] p-3 sm:p-4 space-y-3">
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              className="group relative block w-full aspect-[16/10] rounded-xl overflow-hidden bg-[#131720] border border-white/[0.06] cursor-zoom-in focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
            >
              <img
                src={activeImage.src}
                alt={activeImage.caption}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
              />
              {activeImage.caption && (
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent px-4 py-3 text-left">
                  <p className="text-xs text-white/90">{activeImage.caption}</p>
                </div>
              )}
            </button>

            <div className="flex items-center gap-2.5 overflow-x-auto pb-1">
              {gallery.map((item, idx) => (
                <button
                  key={`${item.src}-${idx}`}
                  type="button"
                  onClick={() => setActiveImageIdx(idx)}
                  aria-label={`View gallery image ${idx + 1}`}
                  className={`relative w-24 sm:w-28 aspect-[16/10] rounded-lg overflow-hidden shrink-0 border transition cursor-pointer ${
                    idx === activeImageIdx
                      ? 'border-white ring-2 ring-white/30'
                      : 'border-white/10 opacity-65 hover:opacity-100'
                  }`}
                >
                  <img
                    src={item.src}
                    alt={item.caption || `Thumbnail ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Design Process, Challenges, Contribution, Outcome */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <article className="rounded-2xl bg-white/[0.03] border border-white/[0.08] p-5 space-y-2.5">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">
            <Layers className="w-4 h-4 text-slate-300" />
            <span>Design Process</span>
          </div>
          <p className="text-sm leading-relaxed text-slate-300">
            {project.designProcess}
          </p>
        </article>

        <article className="rounded-2xl bg-white/[0.03] border border-white/[0.08] p-5 space-y-2.5">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">
            <ShieldAlert className="w-4 h-4 text-slate-300" />
            <span>Challenges Faced</span>
          </div>
          <p className="text-sm leading-relaxed text-slate-300">
            {project.challengesFaced}
          </p>
        </article>

        <article className="rounded-2xl bg-white/[0.03] border border-white/[0.08] p-5 space-y-2.5">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">
            <Cpu className="w-4 h-4 text-slate-300" />
            <span>My Contribution</span>
          </div>
          <p className="text-sm leading-relaxed text-slate-300">
            {project.myContribution}
          </p>
        </article>

        <article className="rounded-2xl bg-white/[0.03] border border-white/[0.08] p-5 space-y-2.5">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">
            <CheckCircle2 className="w-4 h-4 text-slate-300" />
            <span>Final Outcome &amp; Experience Gained</span>
          </div>
          <p className="text-sm leading-relaxed text-slate-300">
            {project.finalOutcome}
          </p>
        </article>
      </section>

      {/* In-iPad Lightbox Overlay */}
      <AnimatePresence>
        {lightboxOpen && activeImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-lg flex flex-col items-center justify-center p-4 sm:p-8"
            onClick={() => setLightboxOpen(false)}
          >
            <div
              className="relative w-full max-w-3xl rounded-2xl overflow-hidden bg-[#0f131b] border border-white/15 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label="Close gallery lightbox"
                className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-black/60 hover:bg-black/80 border border-white/15 flex items-center justify-center text-white transition cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="relative aspect-[16/10] bg-black">
                <img
                  src={activeImage.src}
                  alt={activeImage.caption}
                  className="w-full h-full object-contain"
                />
                {gallery.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={handlePrevImage}
                      aria-label="Previous image"
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/60 hover:bg-black/85 border border-white/15 flex items-center justify-center text-white transition cursor-pointer"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNextImage}
                      aria-label="Next image"
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/60 hover:bg-black/85 border border-white/15 flex items-center justify-center text-white transition cursor-pointer"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </>
                )}
              </div>

              <div className="px-4 py-3 flex items-center justify-between text-xs text-slate-300 border-t border-white/10">
                <span>{activeImage.caption}</span>
                <span className="tabular-nums text-slate-400">
                  {activeImageIdx + 1} / {gallery.length}
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
