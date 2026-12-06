import { Lang, UI_COPY } from '../data/portfolioData';
import { SiteProfileData } from '../services/portfolioFirestore';

interface FooterProps {
  lang: Lang;
  profile: SiteProfileData;
  onNavigate: (sectionId: string) => void;
  onOpenAdmin: () => void;
}

export function Footer({ lang, profile, onNavigate, onOpenAdmin }: FooterProps) {
  return (
    <footer className="bg-white py-10">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <div className="font-display text-base font-bold text-slate-950">
            {profile.name}
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            {lang === 'bn' ? profile.educationBn : profile.educationEn} · © {new Date().getFullYear()}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-600">
          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('about');
            }}
            className="hover:text-slate-950 transition-colors"
          >
            {UI_COPY.nav.about[lang]}
          </a>
          <a
            href="#services"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('services');
            }}
            className="hover:text-slate-950 transition-colors"
          >
            {UI_COPY.nav.services[lang]}
          </a>
          <a
            href="#projects"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('projects');
            }}
            className="hover:text-slate-950 transition-colors"
          >
            {UI_COPY.nav.projects[lang]}
          </a>
          <a
            href={`tel:${profile.phone}`}
            className="font-mono-tabular text-slate-800 hover:text-[#2563EB] transition-colors"
          >
            {profile.phone}
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="text-slate-800 hover:text-[#2563EB] transition-colors"
          >
            {profile.email}
          </a>
          <button
            type="button"
            onClick={onOpenAdmin}
            className="text-slate-700 hover:text-[#2563EB] font-medium transition-colors cursor-pointer"
          >
            {lang === 'bn' ? 'অ্যাডমিন প্যানেল' : 'Admin Panel'}
          </button>
        </div>
      </div>
    </footer>
  );
}
