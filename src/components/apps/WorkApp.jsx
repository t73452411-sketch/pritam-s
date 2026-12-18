import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Clock, Film, Images } from 'lucide-react';
import { projectsData } from '../../data';
import { ProjectDetail } from './ProjectDetail';

export function WorkApp({ selectedProjectId, onSelectProject }) {
  const activeProject = projectsData.find((p) => p.id === selectedProjectId) || null;

  return (
    <AnimatePresence mode="wait">
      {activeProject ? (
        <ProjectDetail key={activeProject.id} project={activeProject} />
      ) : (
        <motion.div
          key="projects-grid"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-5xl mx-auto px-4 sm:px-8 py-6 sm:py-8 space-y-6"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-white/[0.08] pb-4">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400">
                Game Design Showcase
              </p>
              <h1 className="mt-1 text-2xl sm:text-3xl font-semibold tracking-tight text-white">
                Selected Projects
              </h1>
            </div>
            <p className="text-xs text-slate-400">
              {projectsData.length} projects — select any card to inspect full breakdown
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {projectsData.map((project, index) => (
              <motion.button
                key={project.id}
                type="button"
                onClick={() => onSelectProject(project.id)}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.06, duration: 0.35 }}
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.985 }}
                className="group text-left rounded-2xl overflow-hidden bg-white/[0.03] hover:bg-white/[0.055] border border-white/[0.08] hover:border-white/20 transition-all shadow-lg flex flex-col cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#131720]">
                  <img
                    src={project.coverImage}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0d1016]/85 via-transparent to-transparent" />
                  <span className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/50 backdrop-blur-md border border-white/15 flex items-center justify-center text-white/80 group-hover:bg-white group-hover:text-black transition-colors">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                  <div className="absolute bottom-2.5 left-3 flex items-center gap-2 text-[10px] font-medium text-slate-200/90">
                    <span className="inline-flex items-center gap-1 rounded-full bg-black/55 px-2 py-0.5 backdrop-blur-sm">
                      <Film className="w-3 h-3" /> Video
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-black/55 px-2 py-0.5 backdrop-blur-sm">
                      <Images className="w-3 h-3" /> {project.gallery?.length || 0}
                    </span>
                  </div>
                </div>

                <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                  <div className="space-y-1.5">
                    <p className="text-[11px] font-medium text-slate-400 truncate">
                      {project.role}
                    </p>
                    <h2 className="text-base font-semibold text-white group-hover:text-white tracking-tight">
                      {project.title}
                    </h2>
                    <p className="text-xs text-slate-300/85 line-clamp-2 leading-relaxed">
                      {project.cardSummary}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-white/[0.06] flex items-center justify-between gap-2">
                    <div className="flex flex-wrap gap-1 overflow-hidden">
                      {project.toolsUsed.map((tool) => (
                        <span
                          key={tool}
                          className="rounded-md bg-white/[0.06] px-2 py-0.5 text-[10px] text-slate-300"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                    <span className="inline-flex items-center gap-1 text-[11px] text-slate-400 shrink-0">
                      <Clock className="w-3 h-3" />
                      {project.duration}
                    </span>
                  </div>
                </div>
              </motion.button>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
