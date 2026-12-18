import { motion } from 'framer-motion';
import { Award, Briefcase, Compass, GraduationCap, MapPin, Sparkles } from 'lucide-react';
import { aboutMeData } from '../../data';

const fadeUp = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
};

export function AboutApp() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-8 py-6 sm:py-8 space-y-6">
      {/* Editorial Profile Header */}
      <motion.div
        {...fadeUp}
        transition={{ duration: 0.4 }}
        className="rounded-3xl bg-white/[0.035] border border-white/[0.08] p-5 sm:p-7 flex flex-col sm:flex-row gap-6 items-start sm:items-center"
      >
        <div className="relative w-28 h-32 sm:w-36 sm:h-44 rounded-2xl overflow-hidden bg-[#181c24] border border-white/10 shrink-0 shadow-lg">
          <img
            src={aboutMeData.profileImage}
            alt={aboutMeData.name}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="flex-1 space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center rounded-full bg-white/10 border border-white/15 px-3 py-1 text-[11px] font-medium tracking-wide text-white">
              {aboutMeData.title}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-white/[0.04] border border-white/[0.08] px-2.5 py-1 text-[11px] text-slate-300">
              <MapPin className="w-3 h-3 text-slate-400" />
              {aboutMeData.location}
            </span>
          </div>

          <div>
            <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
              {aboutMeData.name}
            </h1>
            <p className="mt-1 text-xs text-slate-400">{aboutMeData.availability}</p>
          </div>

          <p className="text-sm sm:text-[15px] leading-relaxed text-slate-300">
            {aboutMeData.shortIntro}
          </p>
        </div>
      </motion.div>

      {/* Background & Design Philosophy */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
        <motion.article
          {...fadeUp}
          transition={{ delay: 0.08, duration: 0.4 }}
          className="rounded-2xl bg-white/[0.03] border border-white/[0.08] p-5 space-y-2.5"
        >
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">
            <Compass className="w-4 h-4 text-slate-300" />
            <span>Personal Background</span>
          </div>
          <p className="text-sm leading-relaxed text-slate-300">
            {aboutMeData.personalBackground}
          </p>
        </motion.article>

        <motion.article
          {...fadeUp}
          transition={{ delay: 0.14, duration: 0.4 }}
          className="rounded-2xl bg-white/[0.03] border border-white/[0.08] p-5 space-y-2.5"
        >
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">
            <Sparkles className="w-4 h-4 text-slate-300" />
            <span>Design Philosophy</span>
          </div>
          <p className="text-sm leading-relaxed text-slate-300">
            {aboutMeData.designPhilosophy}
          </p>
        </motion.article>
      </div>

      {/* Experience */}
      <motion.section
        {...fadeUp}
        transition={{ delay: 0.2, duration: 0.4 }}
        className="rounded-2xl bg-white/[0.03] border border-white/[0.08] p-5 sm:p-6 space-y-4"
      >
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">
          <Briefcase className="w-4 h-4 text-slate-300" />
          <span>Experience</span>
        </div>

        <div className="space-y-3">
          {aboutMeData.experience.map((item) => (
            <div
              key={item.id}
              className="rounded-xl bg-white/[0.025] border border-white/[0.06] p-4 space-y-1.5"
            >
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                <h3 className="text-sm sm:text-[15px] font-semibold text-white">
                  {item.role}
                </h3>
                <span className="text-xs text-slate-400 tabular-nums">
                  {item.duration}
                </span>
              </div>
              <p className="text-xs font-medium text-slate-400">{item.organization}</p>
              <p className="text-sm text-slate-300 leading-relaxed pt-1">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </motion.section>

      {/* Achievements & Optional Education */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
        <motion.section
          {...fadeUp}
          transition={{ delay: 0.25, duration: 0.4 }}
          className="rounded-2xl bg-white/[0.03] border border-white/[0.08] p-5 space-y-3"
        >
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">
            <Award className="w-4 h-4 text-slate-300" />
            <span>Achievements</span>
          </div>
          <ul className="space-y-2.5">
            {aboutMeData.achievements.map((achievement, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 text-sm text-slate-300 leading-relaxed"
              >
                <span className="mt-2 w-1.5 h-1.5 rounded-full bg-white/50 shrink-0" />
                <span>{achievement}</span>
              </li>
            ))}
          </ul>
        </motion.section>

        {aboutMeData.education && aboutMeData.education.length > 0 && (
          <motion.section
            {...fadeUp}
            transition={{ delay: 0.3, duration: 0.4 }}
            className="rounded-2xl bg-white/[0.03] border border-white/[0.08] p-5 space-y-3"
          >
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">
              <GraduationCap className="w-4 h-4 text-slate-300" />
              <span>Education</span>
            </div>
            <div className="space-y-3">
              {aboutMeData.education.map((edu) => (
                <div
                  key={edu.id}
                  className="rounded-xl bg-white/[0.025] border border-white/[0.06] p-3.5 space-y-1"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm font-semibold text-white">{edu.degree}</h3>
                    <span className="text-xs text-slate-400">{edu.year}</span>
                  </div>
                  <p className="text-xs text-slate-400">{edu.institution}</p>
                  {edu.notes && (
                    <p className="text-xs text-slate-300 pt-1">{edu.notes}</p>
                  )}
                </div>
              ))}
            </div>
          </motion.section>
        )}
      </div>
    </div>
  );
}
