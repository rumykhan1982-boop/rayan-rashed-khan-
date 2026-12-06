import { useRef, useState } from 'react';
import { ArrowRight, Phone, Mail, Compass, ShieldCheck } from 'lucide-react';
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react';
import { Lang, PROFILE, UI_COPY } from '../data/portfolioData';
import { SiteProfileData } from '../services/portfolioFirestore';
import { AnimatedCounter } from './AnimatedCounter';

interface HeroSectionProps {
  lang: Lang;
  profile: SiteProfileData;
  onChangeLang: (lang: Lang) => void;
  onNavigate: (sectionId: string) => void;
  onOpenAdmin: () => void;
}

export function HeroSection({
  lang,
  profile,
  onChangeLang,
  onNavigate,
  onOpenAdmin,
}: HeroSectionProps) {
  const [imgError, setImgError] = useState(false);
  const heroRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const portraitY = useTransform(scrollYProgress, [0, 1], ['0%', '8%']);
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.09]);

  const marqueeList = UI_COPY.marqueeItems[lang];

  return (
    <section ref={heroRef} id="about" className="relative bg-drafting-grid border-b border-slate-200 overflow-x-clip">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-8 pb-12 lg:pt-14 lg:pb-16">
        {/* Top Hero Utility Row: Language Switcher + Admin Entry */}
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-wrap items-center justify-between gap-4 mb-8 pb-4 border-b border-slate-200/80"
        >
          <p className="text-xs sm:text-sm text-slate-600 font-medium">
            {UI_COPY.hero.kicker[lang]}
          </p>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onOpenAdmin}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[34px] text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:border-slate-300 hover:text-slate-950 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-[#2563EB]" />
              <span>{lang === 'bn' ? 'অ্যাডমিন প্যানেল' : 'Admin Panel'}</span>
            </button>

            <div
              role="group"
              aria-label="Language selector"
              className="inline-flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg"
            >
              {(['bn', 'en'] as const).map((code) => {
                const active = lang === code;
                return (
                  <button
                    key={code}
                    type="button"
                    onClick={() => onChangeLang(code)}
                    className={`relative px-3.5 py-1.5 min-h-[34px] text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active ? 'text-slate-950' : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="lang-switch-pill"
                        transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                        className="absolute inset-0 bg-white rounded-md shadow-sm"
                      />
                    )}
                    <span className="relative z-10">
                      {code === 'bn' ? 'বাংলা' : 'English'}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* Hero Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-between bg-white border border-slate-200 rounded-2xl p-6 sm:p-10"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={lang}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              >
                <p className="text-xs font-mono-tabular text-[#2563EB] font-medium mb-4">
                  {lang === 'bn' ? profile.educationBn : profile.educationEn}
                </p>

                <h1
                  className="font-display font-bold tracking-tight text-slate-950 leading-[1.15] mb-6"
                  style={{
                    fontSize: 'clamp(2.15rem, 3.8vw, 3.45rem)',
                    textWrap: 'balance',
                  }}
                >
                  {lang === 'bn' ? profile.heroHeadlineBn : profile.heroHeadlineEn}
                </h1>

                <p className="text-base sm:text-[17px] leading-[1.7] text-slate-600 max-w-2xl mb-8">
                  {lang === 'bn' ? profile.heroLeadBn : profile.heroLeadEn}
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="space-y-6 pt-4 border-t border-slate-100">
              <div className="flex flex-wrap items-center gap-4">
                <motion.button
                  type="button"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ duration: 0.15 }}
                  onClick={() => onNavigate('contact')}
                  className="group inline-flex items-center justify-center gap-2.5 px-6 py-3 min-h-[44px] text-sm font-semibold text-white bg-[#2563EB] hover:bg-blue-700 rounded-lg transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                >
                  <span>{UI_COPY.hero.primaryBtn[lang]}</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </motion.button>

                <motion.a
                  href={`tel:${profile.phone}`}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ duration: 0.15 }}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] text-sm font-medium text-slate-800 bg-slate-100 hover:bg-slate-200/80 rounded-lg transition-colors duration-200 whitespace-nowrap shrink-0 font-mono-tabular"
                >
                  <Phone className="w-4 h-4 text-[#2563EB]" />
                  <span>
                    {lang === 'bn' ? UI_COPY.hero.secondaryBtn.bn : `Call ${profile.phone}`}
                  </span>
                </motion.a>
              </div>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs sm:text-sm text-slate-500">
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-1.5 hover:text-slate-900 transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-slate-400" />
                  <span>{profile.email}</span>
                </a>
                <span aria-hidden="true">·</span>
                <span className="font-mono-tabular">{profile.phone}</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 relative rounded-2xl overflow-hidden border border-slate-200 bg-slate-900 min-h-[380px] lg:h-full flex flex-col justify-end group"
          >
            {!imgError ? (
              <motion.img
                src={PROFILE.photoUrl}
                alt={`${profile.name} — Civil Engineering Consultant`}
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                style={{ y: portraitY, scale: portraitScale }}
                className="absolute inset-0 w-full h-full object-cover object-top will-change-transform"
              />
            ) : (
              <div className="absolute inset-0 bg-gradient-to-br from-slate-800 via-slate-900 to-blue-950 flex flex-col items-center justify-center p-8 text-center">
                <Compass className="w-12 h-12 text-blue-400 mb-3" />
                <p className="font-display text-xl font-semibold text-white">{profile.name}</p>
                <p className="text-sm text-slate-300 mt-1">
                  {lang === 'bn' ? profile.educationBn : profile.educationEn}
                </p>
              </div>
            )}

            <svg
              aria-hidden="true"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-4 w-[calc(100%-2rem)] h-[calc(100%-2rem)] z-10"
              fill="none"
            >
              <motion.path
                d="M0 8 V0 H8 M92 0 H100 V8 M0 92 V100 H8 M92 100 H100 V92"
                stroke="rgba(255,255,255,0.45)"
                strokeWidth="0.6"
                vectorEffect="non-scaling-stroke"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.9, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
              />
            </svg>

            <div className="relative z-10 bg-gradient-to-t from-slate-950/92 via-slate-950/55 to-transparent p-6 pt-20">
              <p className="font-display text-base sm:text-lg font-semibold text-white">
                {lang === 'bn'
                  ? `${profile.nameBn} · সিভিল ইঞ্জিনিয়ারিং কনসালট্যান্ট`
                  : `${profile.name} · Civil Engineering Consultant`}
              </p>
              <p className="text-xs sm:text-sm text-slate-200 mt-1">
                {UI_COPY.hero.portraitSub[lang]}
              </p>
            </div>
          </motion.div>
        </div>

        {/* Full-Width 4-Column KPI Strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 bg-white border border-slate-200 rounded-2xl divide-y sm:divide-y-0 sm:divide-x divide-slate-200"
        >
          <div className="p-5 sm:p-6">
            <div className="font-display font-mono-tabular text-2xl sm:text-3xl font-bold text-slate-950 tracking-tight">
              <AnimatedCounter
                target={profile.experienceYears}
                suffix={lang === 'bn' ? '+ বছর' : '+ Years'}
                useBanglaDigits={lang === 'bn'}
              />
            </div>
            <div className="text-xs sm:text-sm text-slate-600 mt-1.5">
              {UI_COPY.metrics[0].label[lang]}
            </div>
          </div>

          <div className="p-5 sm:p-6">
            <div className="font-display font-mono-tabular text-2xl sm:text-3xl font-bold text-slate-950 tracking-tight">
              <AnimatedCounter
                target={profile.completedProjects}
                suffix={lang === 'bn' ? '+ প্রজেক্ট' : '+ Works'}
                useBanglaDigits={lang === 'bn'}
              />
            </div>
            <div className="text-xs sm:text-sm text-slate-600 mt-1.5">
              {UI_COPY.metrics[1].label[lang]}
            </div>
          </div>

          <div className="p-5 sm:p-6">
            <div className="font-display font-mono-tabular text-2xl sm:text-3xl font-bold text-slate-950 tracking-tight">
              <AnimatedCounter
                target={profile.onTimeRate}
                suffix="%"
                useBanglaDigits={lang === 'bn'}
              />
            </div>
            <div className="text-xs sm:text-sm text-slate-600 mt-1.5">
              {UI_COPY.metrics[2].label[lang]}
            </div>
          </div>

          <div className="p-5 sm:p-6">
            <div className="font-display font-mono-tabular text-2xl sm:text-3xl font-bold text-slate-950 tracking-tight">
              {profile.phone}
            </div>
            <div className="text-xs sm:text-sm text-slate-600 mt-1.5">
              {UI_COPY.metrics[3].label[lang]}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Marquee Ribbon Divider */}
      <div className="w-full overflow-hidden bg-slate-950 text-slate-300 border-t border-slate-800 py-3">
        <div className="flex w-max animate-marquee">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-6 px-3 shrink-0">
              {marqueeList.map((text, index) => (
                <div key={`${dup}-${index}`} className="flex items-center gap-6 whitespace-nowrap text-xs sm:text-sm font-medium tracking-wide">
                  <span>{text}</span>
                  <span aria-hidden="true" className="text-blue-400">·</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
