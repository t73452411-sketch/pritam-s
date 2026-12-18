import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Layers, Sparkles, Wrench, X } from 'lucide-react';
import { projectsData, skillsData } from '../../data';

function SoftwareBadge({ skill, large = false }) {
  const [imageFailed, setImageFailed] = useState(false);

  if (skill.iconSrc && !imageFailed) {
    return (
      <img
        src={skill.iconSrc}
        alt={skill.name}
        onError={() => setImageFailed(true)}
        className={`object-contain brightness-0 invert ${
          large ? 'w-10 h-10' : 'w-8 h-8'
        }`}
      />
    );
  }

  return (
    <div
      className={`rounded-2xl bg-gradient-to-br from-white/15 to-white/[0.03] border border-white/15 flex items-center justify-center font-semibold tracking-tight text-white shadow-inner ${
        large ? 'w-14 h-14 text-lg' : 'w-14 h-14 text-base'
      }`}
    >
      {skill.shortBadge}
    </div>
  );
}

export function SkillsApp({ onOpenProject }) {
  const [selectedSkill, setSelectedSkill] = useState(null);

  useEffect(() => {
    if (!selectedSkill) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        setSelectedSkill(null);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [selectedSkill]);

  const relatedProjects = selectedSkill
    ? projectsData.filter((p) => selectedSkill.relatedProjectIds?.includes(p.id))
    : [];

  return (
    <div className="relative max-w-4xl mx-auto px-4 sm:px-8 py-6 sm:py-8 space-y-6">
      <div className="border-b border-white/[0.08] pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400">
            Software &amp; Toolset
          </p>
          <h1 className="mt-1 text-2xl sm:text-3xl font-semibold tracking-tight text-white">
            Interactive Skills
          </h1>
        </div>
        <p className="text-xs text-slate-400">
          Select any software icon to inspect capabilities &amp; project usage
        </p>
      </div>

      {/* Interactive Software Icons Grid (No skill bars or percentages) */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-5">
        {skillsData.map((skill, index) => (
          <motion.button
            key={skill.id}
            type="button"
            onClick={() => setSelectedSkill(skill)}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05, duration: 0.35 }}
            whileHover={{ y: -4, scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            className="group rounded-2xl bg-white/[0.035] hover:bg-white/[0.07] border border-white/[0.08] hover:border-white/25 p-5 flex flex-col items-center text-center gap-3 transition-all shadow-md cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
          >
            <div className="transition-transform duration-300 group-hover:scale-105">
              <SoftwareBadge skill={skill} />
            </div>

            <div className="space-y-1">
              <h2 className="text-sm sm:text-[15px] font-semibold text-white">
                {skill.name}
              </h2>
              <p className="text-[11px] text-slate-400">{skill.category}</p>
            </div>

            <span className="inline-flex items-center gap-1 rounded-full bg-white/[0.06] group-hover:bg-white/15 px-2.5 py-0.5 text-[10px] font-medium text-slate-300 transition-colors">
              View Details <ArrowUpRight className="w-3 h-3" />
            </span>
          </motion.button>
        ))}
      </div>

      {/* Software Detail Popup Modal inside the iPad */}
      <AnimatePresence>
        {selectedSkill && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedSkill(null)}
            className="fixed inset-0 z-40 bg-black/70 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="skill-modal-title"
              initial={{ opacity: 0, scale: 0.92, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 10 }}
              transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-3xl bg-[#12161f] border border-white/15 shadow-2xl overflow-hidden"
            >
              {/* Modal Header */}
              <div className="flex items-start justify-between gap-4 p-5 sm:p-6 border-b border-white/[0.08] bg-white/[0.02]">
                <div className="flex items-center gap-4">
                  <SoftwareBadge skill={selectedSkill} large />
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                      {selectedSkill.category}
                    </p>
                    <h3
                      id="skill-modal-title"
                      className="text-lg sm:text-xl font-semibold text-white"
                    >
                      {selectedSkill.name}
                    </h3>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedSkill(null)}
                  aria-label="Close software details"
                  className="w-8 h-8 rounded-full bg-white/[0.08] hover:bg-white/[0.16] flex items-center justify-center text-slate-200 transition cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Modal Content */}
              <div className="p-5 sm:p-6 space-y-5 max-h-[60vh] overflow-y-auto ipad-scroll">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    <Wrench className="w-3.5 h-3.5" />
                    <span>What I Can Do</span>
                  </div>
                  <p className="text-sm leading-relaxed text-slate-200">
                    {selectedSkill.whatICanDo}
                  </p>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Relevant Skills</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {selectedSkill.relevantSkills.map((item, idx) => (
                      <span
                        key={idx}
                        className="rounded-xl bg-white/[0.06] border border-white/10 px-3 py-1.5 text-xs text-slate-200"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    <Layers className="w-3.5 h-3.5" />
                    <span>Practical Experience</span>
                  </div>
                  <p className="text-sm leading-relaxed text-slate-300">
                    {selectedSkill.practicalExperience}
                  </p>
                </div>

                {relatedProjects.length > 0 && (
                  <div className="space-y-2 pt-2 border-t border-white/[0.08]">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                      Projects Using {selectedSkill.name}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {relatedProjects.map((project) => (
                        <button
                          key={project.id}
                          type="button"
                          onClick={() => {
                            setSelectedSkill(null);
                            onOpenProject?.(project.id);
                          }}
                          className="inline-flex items-center gap-1.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 px-3 py-1.5 text-xs font-medium text-white transition cursor-pointer"
                        >
                          <span>{project.title}</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
