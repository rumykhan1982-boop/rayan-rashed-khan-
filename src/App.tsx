/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { onAuthStateChanged, User } from 'firebase/auth';
import { MotionConfig } from 'motion/react';
import { auth } from './firebase';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { EstimatorContactSection } from './components/EstimatorContactSection';
import { Footer } from './components/Footer';
import { AdminDashboard } from './components/AdminDashboard';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Lang, ProjectItem, PROJECTS, ServiceItem, SERVICES } from './data/portfolioData';
import {
  checkIsAdminUser,
  DEFAULT_SITE_PROFILE,
  fetchPublicPortfolioData,
  SiteProfileData,
} from './services/portfolioFirestore';

export default function App() {
  const [lang, setLang] = useState<Lang>('bn');
  const [viewMode, setViewMode] = useState<'portfolio' | 'admin'>(() =>
    window.location.hash === '#admin' || window.location.pathname === '/admin'
      ? 'admin'
      : 'portfolio'
  );
  const [selectedServiceId, setSelectedServiceId] = useState<string | null>(null);
  const [prefilledNote, setPrefilledNote] = useState<string>('');

  // Firebase Auth state
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);

  // Portfolio live data state
  const [profile, setProfile] = useState<SiteProfileData>(DEFAULT_SITE_PROFILE);
  const [projects, setProjects] = useState<ProjectItem[]>(PROJECTS);
  const [services, setServices] = useState<ServiceItem[]>(SERVICES);
  const [isFromDatabase, setIsFromDatabase] = useState(false);

  const loadPortfolio = useCallback(async () => {
    const data = await fetchPublicPortfolioData();
    setProfile(data.profile);
    setProjects(data.projects);
    setServices(data.services);
    setIsFromDatabase(data.isFromDatabase);
  }, []);

  useEffect(() => {
    void loadPortfolio();
  }, [loadPortfolio]);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser);
      if (nextUser) {
        const adminOk = await checkIsAdminUser(
          nextUser.uid,
          nextUser.email,
          nextUser.emailVerified
        );
        setIsAdmin(adminOk);
      } else {
        setIsAdmin(false);
      }
      setAuthReady(true);
    });
    return unsubscribe;
  }, []);

  const handleOpenAdmin = () => {
    setViewMode('admin');
    window.history.replaceState(null, '', '#admin');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleExitAdmin = () => {
    setViewMode('portfolio');
    window.history.replaceState(null, '', '/');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigate = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectService = (serviceId: string) => {
    setSelectedServiceId(serviceId);
    handleNavigate('contact');
  };

  const handleInquireProject = (projectTitle: string) => {
    const prefix =
      lang === 'bn'
        ? `অনুরূপ প্রজেক্ট সম্পর্কে জানতে চাই: ${projectTitle}`
        : `Interested in a similar scope to: ${projectTitle}`;
    setPrefilledNote(prefix);
    handleNavigate('contact');
  };

  return (
    <ErrorBoundary>
      <MotionConfig reducedMotion="user">
        {viewMode === 'admin' ? (
          <AdminDashboard
            lang={lang}
            onChangeLang={setLang}
            user={user}
            authReady={authReady}
            isAdmin={isAdmin}
            isFromDatabase={isFromDatabase}
            profile={profile}
            projects={projects}
            services={services}
            onDataUpdated={loadPortfolio}
            onExitAdmin={handleExitAdmin}
          />
        ) : (
          <div className="min-h-screen flex flex-col bg-[#F8F9FA] text-[#0F172A]">
            <Navbar lang={lang} onNavigate={handleNavigate} />

            <main className="flex-1">
              <HeroSection
                lang={lang}
                profile={profile}
                onChangeLang={setLang}
                onNavigate={handleNavigate}
                onOpenAdmin={handleOpenAdmin}
              />

              <ServicesSection
                lang={lang}
                services={services}
                onSelectService={handleSelectService}
              />

              <ProjectsSection
                lang={lang}
                projects={projects}
                onInquireProject={handleInquireProject}
              />

              <ExperienceSection lang={lang} />

              <EstimatorContactSection
                lang={lang}
                profile={profile}
                selectedServiceFromGrid={selectedServiceId}
                prefilledNote={prefilledNote}
              />
            </main>

            <Footer
              lang={lang}
              profile={profile}
              onNavigate={handleNavigate}
              onOpenAdmin={handleOpenAdmin}
            />
          </div>
        )}
      </MotionConfig>
    </ErrorBoundary>
  );
}
