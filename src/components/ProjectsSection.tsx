import { useEffect, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Lang,
  ProjectCategory,
  ProjectItem,
  UI_COPY,
} from '../data/portfolioData';
import { ProjectBlueprintCanvas } from './BlueprintGraphics';

interface ProjectsSectionProps {
  lang: Lang;
  projects: ProjectItem[];
  onInquireProject: (projectTitle: string) => void;
}

export function ProjectsSection({ lang, projects, onInquireProject }: ProjectsSectionProps) {
  const [filter, setFilter] = useState<ProjectCategory>('all');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const filterTabs: { id: ProjectCategory; label: string }[] = [
    { id: 'all', label: UI_COPY.projectsSection.filters.all[lang] },
    { id: 'residential', label: UI_COPY.projectsSection.filters.residential[lang] },
    { id: 'commercial', label: UI_COPY.projectsSection.filters.commercial[lang] },
    { id: 'cad', label: UI_COPY.projectsSection.filters.cad[lang] },
  ];

  const visibleProjects =
    filter === 'all' ? projects : projects.filter((p) => p.category === filter);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <section id="projects" className="py-16 lg:py-24 bg-white border-b border-slate-200">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12"
        >
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-medium text-[#2563EB] mb-2">
              {UI_COPY.projectsSection.kicker[lang]}
            </p>
            <h2
              className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-slate-950"
              style={{ textWrap: 'balance' }}
            >
              {UI_COPY.projectsSection.title[lang]}
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Project category filter"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg self-start lg:self-auto"
          >
            {filterTabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={filter === tab.id}
                onClick={() => setFilter(tab.id)}
                className={`relative px-3.5 py-2 min-h-[38px] text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  filter === tab.id
                    ? 'text-slate-950'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {filter === tab.id && (
                  <motion.span
                    layoutId="project-filter-active"
                    transition={{ type: 'spring', stiffness: 450, damping: 34 }}
                    className="absolute inset-0 bg-white rounded-md shadow-sm"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            ))}
          </div>
        </motion.div>

        <motion.div layout className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, idx) => {
              const isFeatured = filter === 'all' && idx === 0;
              return (
                <motion.article
                  layout
                  key={project.id}
                  initial={{ opacity: 0, scale: 0.97, y: 16 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: 8 }}
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className={`group rounded-2xl border border-slate-200 hover:border-blue-300 bg-[#F8F9FA] overflow-hidden flex flex-col justify-between transition-colors duration-200 ${
                    isFeatured ? 'lg:col-span-2 lg:grid lg:grid-cols-12' : ''
                  }`}
                >
                  <div className={isFeatured ? 'lg:col-span-7' : ''}>
                    <ProjectBlueprintCanvas
                      variant={project.blueprintVariant}
                      code={project.code}
                      area={project.area}
                      compact={!isFeatured}
                    />
                  </div>

                  <div
                    className={`p-6 sm:p-8 flex flex-col justify-between bg-white ${
                      isFeatured ? 'lg:col-span-5' : 'flex-1'
                    }`}
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 font-mono-tabular mb-3">
                        <span>{project.categoryLabel[lang]}</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.location[lang]}</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.year}</span>
                      </div>

                      <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-950 leading-snug mb-3">
                        {project.title[lang]}
                      </h3>

                      <p className="text-sm text-slate-600 leading-relaxed mb-6">
                        {project.summary[lang]}
                      </p>
                    </div>

                    <div>
                      <div className="grid grid-cols-2 gap-4 py-4 border-t border-b border-slate-100 mb-5">
                        {project.specs.slice(0, 2).map((spec, sIdx) => (
                          <div key={sIdx}>
                            <div className="text-xs text-slate-500">{spec.label[lang]}</div>
                            <div className="text-sm font-semibold font-mono-tabular text-slate-900 mt-0.5">
                              {spec.value}
                            </div>
                          </div>
                        ))}
                      </div>

                      <motion.button
                        type="button"
                        whileTap={{ scale: 0.96 }}
                        onClick={() => setActiveProject(project)}
                        className="inline-flex items-center gap-2 text-sm font-semibold text-[#2563EB] hover:text-blue-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer py-1"
                      >
                        <span>{UI_COPY.projectsSection.inspectBtn[lang]}</span>
                        <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </motion.button>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
            onClick={() => setActiveProject(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="modal-project-title"
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              transition={{ type: 'spring', stiffness: 360, damping: 30 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl bg-white rounded-2xl border border-slate-200 overflow-hidden my-auto max-h-[92vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-slate-200 sticky top-0 bg-white z-20">
                <div className="text-xs font-mono-tabular text-slate-500">
                  {activeProject.code} · {activeProject.categoryLabel[lang]} · {activeProject.year}
                </div>
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.92 }}
                  onClick={() => setActiveProject(null)}
                  aria-label="Close project detail"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </motion.button>
              </div>

              <ProjectBlueprintCanvas
                variant={activeProject.blueprintVariant}
                code={activeProject.code}
                area={activeProject.area}
              />

              <div className="p-6 sm:p-8 space-y-6">
                <div>
                  <h3
                    id="modal-project-title"
                    className="font-display text-2xl sm:text-3xl font-bold text-slate-950"
                  >
                    {activeProject.title[lang]}
                  </h3>
                  <p className="text-sm text-slate-500 mt-1">
                    {activeProject.location[lang]} · {activeProject.duration[lang]}
                  </p>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 bg-slate-50 border border-slate-200 rounded-xl">
                  {activeProject.specs.map((spec, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.28, delay: 0.08 + idx * 0.05 }}
                    >
                      <div className="text-xs text-slate-500">{spec.label[lang]}</div>
                      <div className="text-sm font-semibold font-mono-tabular text-slate-950 mt-1">
                        {spec.value}
                      </div>
                    </motion.div>
                  ))}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-display text-sm font-bold text-slate-900 mb-2">
                      {lang === 'bn' ? 'ইঞ্জিনিয়ারিং চ্যালেঞ্জ' : 'Engineering Challenge'}
                    </h4>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {activeProject.challenge[lang]}
                    </p>
                  </div>
                  <div>
                    <h4 className="font-display text-sm font-bold text-slate-900 mb-2">
                      {lang === 'bn' ? 'প্রদত্ত সমাধান' : 'Technical Solution'}
                    </h4>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {activeProject.solution[lang]}
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="text-xs sm:text-sm text-slate-600">
                    <span className="font-semibold text-slate-900">
                      {lang === 'bn' ? 'ডেলিভারেবলস: ' : 'Deliverables: '}
                    </span>
                    {activeProject.deliverables[lang].join(' · ')}
                  </div>

                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.97 }}
                    onClick={() => {
                      const title = activeProject.title[lang];
                      setActiveProject(null);
                      onInquireProject(title);
                    }}
                    className="inline-flex items-center justify-center px-5 py-2.5 min-h-[42px] text-sm font-semibold text-white bg-[#2563EB] hover:bg-blue-700 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {lang === 'bn' ? 'অনুরূপ প্রজেক্টের জন্য কথা বলুন' : 'Request Similar Scope'}
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
