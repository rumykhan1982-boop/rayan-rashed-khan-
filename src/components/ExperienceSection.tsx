import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  EXPERIENCE_MILESTONES,
  Lang,
  TESTIMONIALS,
  UI_COPY,
} from '../data/portfolioData';

interface ExperienceSectionProps {
  lang: Lang;
}

export function ExperienceSection({ lang }: ExperienceSectionProps) {
  const [activeId, setActiveId] = useState<string>(EXPERIENCE_MILESTONES[2].id);
  const currentMilestone =
    EXPERIENCE_MILESTONES.find((m) => m.id === activeId) ?? EXPERIENCE_MILESTONES[0];

  return (
    <section
      id="experience"
      className="py-16 lg:py-24 bg-[#0B1120] bg-blueprint-grid-dark text-slate-100 border-b border-slate-800"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl mb-12"
        >
          <p className="text-xs sm:text-sm font-medium text-blue-400 mb-2">
            {UI_COPY.experienceSection.kicker[lang]}
          </p>
          <h2
            className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-white"
            style={{ textWrap: 'balance' }}
          >
            {UI_COPY.experienceSection.title[lang]}
          </h2>
        </motion.div>

        {/* Interactive Timeline Selector + Detail Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 mb-16">
          {/* Left 4 cols: Milestone Stepper Tabs with layoutId active highlight */}
          <div className="lg:col-span-4 flex flex-col gap-2" role="tablist" aria-label="Experience milestones">
            {EXPERIENCE_MILESTONES.map((item) => {
              const isSelected = item.id === activeId;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveId(item.id)}
                  className={`relative text-left p-4 rounded-xl border transition-colors duration-200 cursor-pointer overflow-hidden ${
                    isSelected
                      ? 'border-blue-500/60 text-white'
                      : 'bg-slate-900/40 border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="experience-tab-bg"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-0 bg-slate-900 rounded-xl"
                    />
                  )}
                  <div className="relative z-10">
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono-tabular text-xs font-medium text-blue-400">
                        {item.period[lang]}
                      </span>
                      <span className="text-xs text-slate-400">{item.tag[lang]}</span>
                    </div>
                    <div className="font-display text-base font-semibold mt-1.5 text-inherit">
                      {item.title[lang]}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right 8 cols: Animated Detail Panel */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentMilestone.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="h-full bg-slate-900/85 border border-slate-800 rounded-2xl p-6 sm:p-10 flex flex-col justify-between"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-800">
                    <div>
                      <div className="text-xs font-mono-tabular text-blue-400 mb-1">
                        {currentMilestone.period[lang]} · {currentMilestone.tag[lang]}
                      </div>
                      <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                        {currentMilestone.title[lang]}
                      </h3>
                    </div>

                    <motion.div
                      initial={{ scale: 0.9, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ duration: 0.3, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                      className="text-left sm:text-right"
                    >
                      <div className="font-display font-mono-tabular text-3xl font-bold text-blue-400">
                        {currentMilestone.metricValue}
                      </div>
                      <div className="text-xs text-slate-400">
                        {currentMilestone.metricLabel[lang]}
                      </div>
                    </motion.div>
                  </div>

                  <p className="text-sm sm:text-base text-slate-300 leading-relaxed mt-6 mb-6">
                    {currentMilestone.summary[lang]}
                  </p>
                </div>

                <div className="space-y-3 pt-4 border-t border-slate-800">
                  {currentMilestone.highlights[lang].map((point, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.28, delay: 0.1 + idx * 0.06 }}
                      className="flex items-start gap-3 text-sm text-slate-200"
                    >
                      <span className="font-mono-tabular text-xs text-blue-400 mt-0.5">
                        0{idx + 1}
                      </span>
                      <span>{point}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Adjacent Client Outcomes & Testimonials */}
        <div className="pt-12 border-t border-slate-800">
          <h3 className="font-display text-xl sm:text-2xl font-bold text-white mb-8">
            {UI_COPY.experienceSection.testimonialsTitle[lang]}
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((item, idx) => (
              <motion.blockquote
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -4 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="bg-slate-900/75 border border-slate-800 hover:border-slate-700 rounded-2xl p-6 flex flex-col justify-between transition-colors duration-200"
              >
                <div>
                  <div className="text-xs font-mono-tabular text-blue-400 mb-3">
                    {item.outcome[lang]}
                  </div>
                  <p className="text-sm text-slate-300 leading-relaxed mb-6">
                    “{item.quote[lang]}”
                  </p>
                </div>

                <footer className="pt-4 border-t border-slate-800">
                  <div className="font-display text-sm font-semibold text-white">
                    {item.name}
                  </div>
                  <div className="text-xs text-slate-400 mt-0.5">
                    {item.role[lang]}
                  </div>
                  <div className="text-xs text-slate-500 mt-0.5">
                    {item.projectRef[lang]}
                  </div>
                </footer>
              </motion.blockquote>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
