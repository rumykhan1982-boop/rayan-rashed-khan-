import { FormEvent, useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Check,
  Database,
  FileText,
  FolderKanban,
  Inbox,
  LayoutDashboard,
  LogOut,
  Plus,
  Search,
  ShieldCheck,
  Trash2,
  UserCog,
  Wrench,
  X,
} from 'lucide-react';
import { signInWithPopup, signOut, User } from 'firebase/auth';
import { AnimatePresence, motion } from 'motion/react';
import { auth, googleProvider } from '../firebase';
import { Lang, ProjectItem, ServiceItem } from '../data/portfolioData';
import {
  ADMIN_EMAILS,
  deleteInquiry,
  deleteProject,
  deleteService,
  fetchInquiriesForAdmin,
  InquiryRecord,
  InquiryStatus,
  ProjectInput,
  saveProject,
  saveService,
  saveSiteProfile,
  seedDefaultPortfolioToFirestore,
  ServiceInput,
  SiteProfileData,
  updateInquiryStatus,
} from '../services/portfolioFirestore';

type AdminTab = 'overview' | 'inquiries' | 'projects' | 'services' | 'profile';

interface AdminDashboardProps {
  lang: Lang;
  onChangeLang: (lang: Lang) => void;
  user: User | null;
  authReady: boolean;
  isAdmin: boolean;
  isFromDatabase: boolean;
  profile: SiteProfileData;
  projects: ProjectItem[];
  services: ServiceItem[];
  onDataUpdated: () => Promise<void>;
  onExitAdmin: () => void;
}

export function AdminDashboard({
  lang,
  onChangeLang,
  user,
  authReady,
  isAdmin,
  isFromDatabase,
  profile,
  projects,
  services,
  onDataUpdated,
  onExitAdmin,
}: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [authError, setAuthError] = useState<string>('');
  const [authBusy, setAuthBusy] = useState(false);

  // Inquiries state
  const [inquiries, setInquiries] = useState<InquiryRecord[]>([]);
  const [inquiriesLoading, setInquiriesLoading] = useState(false);
  const [inquirySearch, setInquirySearch] = useState('');
  const [inquiryFilter, setInquiryFilter] = useState<'all' | InquiryStatus>('all');
  const [selectedInquiry, setSelectedInquiry] = useState<InquiryRecord | null>(null);
  const [inquiryNotesDraft, setInquiryNotesDraft] = useState('');
  const [inquiryStatusDraft, setInquiryStatusDraft] = useState<InquiryStatus>('new');

  // Feedback banner
  const [actionStatus, setActionStatus] = useState<string>('');
  const [actionBusy, setActionBusy] = useState(false);

  // Profile form state
  const [profileDraft, setProfileDraft] = useState<SiteProfileData>(profile);

  // Project editor state
  const [editingProjectId, setEditingProjectId] = useState<string | null>(null);
  const [showProjectForm, setShowProjectForm] = useState(false);
  const [projectDraft, setProjectDraft] = useState<ProjectInput>({
    code: 'PRJ-06',
    category: 'residential',
    blueprintVariant: 'floorplan',
    titleBn: '',
    titleEn: '',
    locationBn: '',
    locationEn: '',
    area: '',
    year: '2026',
    durationBn: '',
    durationEn: '',
    summaryBn: '',
    summaryEn: '',
    challengeBn: '',
    challengeEn: '',
    solutionBn: '',
    solutionEn: '',
    spec1LabelBn: 'মোট আয়তন',
    spec1LabelEn: 'Built-Up Area',
    spec1Value: '',
    spec2LabelBn: 'স্ট্রাকচারাল সিস্টেম',
    spec2LabelEn: 'Structural System',
    spec2Value: 'RCC Frame',
    deliverablesBn: ['২ডি অটোক্যাড প্ল্যান', 'বিওকিউ ও এস্টিমেট'],
    deliverablesEn: ['2D AutoCAD Plan', 'BOQ & Estimation'],
    featured: false,
  });

  // Service editor state
  const [editingServiceId, setEditingServiceId] = useState<string | null>(null);
  const [showServiceForm, setShowServiceForm] = useState(false);
  const [serviceDraft, setServiceDraft] = useState<ServiceInput>({
    indexLabel: '05.',
    blueprintType: 'cad',
    titleBn: '',
    titleEn: '',
    subtitleBn: '',
    subtitleEn: '',
    descriptionBn: '',
    descriptionEn: '',
    deliverablesBn: ['ড্রয়িং ও কনসালটেন্সি'],
    deliverablesEn: ['Drafting & Consulting'],
    turnaroundBn: '৫–৭ কার্যদিবস',
    turnaroundEn: '5–7 Business Days',
    sortOrder: 5,
  });

  useEffect(() => {
    setProfileDraft(profile);
  }, [profile]);

  const showToast = (msg: string) => {
    setActionStatus(msg);
    setTimeout(() => setActionStatus(''), 3200);
  };

  const loadInquiries = useCallback(async () => {
    if (!isAdmin) return;
    setInquiriesLoading(true);
    try {
      const list = await fetchInquiriesForAdmin();
      setInquiries(list);
    } catch (err) {
      console.error(err);
      showToast(lang === 'bn' ? 'ইনকোয়ারি লোড করতে সমস্যা হয়েছে।' : 'Failed to load inquiries.');
    } finally {
      setInquiriesLoading(false);
    }
  }, [isAdmin, lang]);

  useEffect(() => {
    if (authReady && isAdmin) {
      void loadInquiries();
    }
  }, [authReady, isAdmin, loadInquiries]);

  const handleGoogleSignIn = async () => {
    setAuthError('');
    setAuthBusy(true);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Sign-in failed';
      setAuthError(msg);
    } finally {
      setAuthBusy(false);
    }
  };

  const handleSignOut = async () => {
    await signOut(auth);
  };

  const handleSeedDatabase = async () => {
    setActionBusy(true);
    try {
      await seedDefaultPortfolioToFirestore();
      await onDataUpdated();
      showToast(
        lang === 'bn'
          ? 'ডিফল্ট প্রজেক্ট, সেবা এবং প্রোফাইল ডেটাবেসে সংরক্ষণ হয়েছে।'
          : 'Default projects, services, and profile synced to database.'
      );
    } catch (err) {
      console.error(err);
      showToast(lang === 'bn' ? 'ডেটাবেস সিঙ্ক ব্যর্থ হয়েছে।' : 'Failed to seed database.');
    } finally {
      setActionBusy(false);
    }
  };

  const filteredInquiries = useMemo(() => {
    return inquiries.filter((inq) => {
      const matchesStatus = inquiryFilter === 'all' || inq.status === inquiryFilter;
      const q = inquirySearch.trim().toLowerCase();
      const matchesSearch =
        !q ||
        inq.clientName.toLowerCase().includes(q) ||
        inq.clientContact.toLowerCase().includes(q) ||
        inq.projectMessage.toLowerCase().includes(q);
      return matchesStatus && matchesSearch;
    });
  }, [inquiries, inquiryFilter, inquirySearch]);

  const newInquiriesCount = useMemo(
    () => inquiries.filter((i) => i.status === 'new').length,
    [inquiries]
  );

  const handleSaveProfile = async (e: FormEvent) => {
    e.preventDefault();
    setActionBusy(true);
    try {
      await saveSiteProfile(profileDraft);
      await onDataUpdated();
      showToast(lang === 'bn' ? 'প্রোফাইল তথ্য সফলভাবে আপডেট হয়েছে।' : 'Profile updated successfully.');
    } catch (err) {
      console.error(err);
      showToast(lang === 'bn' ? 'প্রোফাইল সেভ করা যায়নি।' : 'Failed to save profile.');
    } finally {
      setActionBusy(false);
    }
  };

  const openNewProjectModal = () => {
    setEditingProjectId(null);
    setProjectDraft({
      code: `PRJ-0${projects.length + 1}`,
      category: 'residential',
      blueprintVariant: 'floorplan',
      titleBn: '',
      titleEn: '',
      locationBn: '',
      locationEn: '',
      area: '2,400 sq ft',
      year: '2026',
      durationBn: '৪ সপ্তাহ',
      durationEn: '4 Weeks',
      summaryBn: '',
      summaryEn: '',
      challengeBn: '',
      challengeEn: '',
      solutionBn: '',
      solutionEn: '',
      spec1LabelBn: 'মোট আয়তন',
      spec1LabelEn: 'Built-Up Area',
      spec1Value: '2,400 sq ft',
      spec2LabelBn: 'স্ট্রাকচারাল সিস্টেম',
      spec2LabelEn: 'Structural System',
      spec2Value: 'RCC Frame',
      deliverablesBn: ['২ডি অটোক্যাড প্ল্যান', 'বিওকিউ শিট'],
      deliverablesEn: ['2D AutoCAD Plan', 'BOQ Workbook'],
      featured: false,
    });
    setShowProjectForm(true);
  };

  const openEditProjectModal = (proj: ProjectItem) => {
    setEditingProjectId(proj.id);
    setProjectDraft({
      code: proj.code,
      category: proj.category,
      blueprintVariant: proj.blueprintVariant,
      titleBn: proj.title.bn,
      titleEn: proj.title.en,
      locationBn: proj.location.bn,
      locationEn: proj.location.en,
      area: proj.area,
      year: proj.year,
      durationBn: proj.duration.bn,
      durationEn: proj.duration.en,
      summaryBn: proj.summary.bn,
      summaryEn: proj.summary.en,
      challengeBn: proj.challenge.bn,
      challengeEn: proj.challenge.en,
      solutionBn: proj.solution.bn,
      solutionEn: proj.solution.en,
      spec1LabelBn: proj.specs[0]?.label.bn ?? 'মোট আয়তন',
      spec1LabelEn: proj.specs[0]?.label.en ?? 'Built-Up Area',
      spec1Value: proj.specs[0]?.value ?? proj.area,
      spec2LabelBn: proj.specs[1]?.label.bn ?? 'স্ট্রাকচারাল সিস্টেম',
      spec2LabelEn: proj.specs[1]?.label.en ?? 'Structural System',
      spec2Value: proj.specs[1]?.value ?? 'RCC Frame',
      deliverablesBn: proj.deliverables.bn,
      deliverablesEn: proj.deliverables.en,
      featured: Boolean(proj.featured),
    });
    setShowProjectForm(true);
  };

  const handleSaveProject = async (e: FormEvent) => {
    e.preventDefault();
    setActionBusy(true);
    try {
      await saveProject(editingProjectId, projectDraft);
      await onDataUpdated();
      setShowProjectForm(false);
      showToast(lang === 'bn' ? 'প্রজেক্ট সংরক্ষণ হয়েছে।' : 'Project saved to database.');
    } catch (err) {
      console.error(err);
      showToast(lang === 'bn' ? 'প্রজেক্ট সেভ করতে ব্যর্থ।' : 'Failed to save project.');
    } finally {
      setActionBusy(false);
    }
  };

  const handleDeleteProject = async (id: string) => {
    setActionBusy(true);
    try {
      await deleteProject(id);
      await onDataUpdated();
      showToast(lang === 'bn' ? 'প্রজেক্ট ডিলিট করা হয়েছে।' : 'Project deleted.');
    } catch (err) {
      console.error(err);
      showToast(lang === 'bn' ? 'ডিলিট ব্যর্থ হয়েছে।' : 'Delete failed.');
    } finally {
      setActionBusy(false);
    }
  };

  const openNewServiceModal = () => {
    setEditingServiceId(null);
    setServiceDraft({
      indexLabel: `0${services.length + 1}.`,
      blueprintType: 'cad',
      titleBn: '',
      titleEn: '',
      subtitleBn: '',
      subtitleEn: '',
      descriptionBn: '',
      descriptionEn: '',
      deliverablesBn: ['ক্যাড ড্রয়িং ও কনসালটেন্সি'],
      deliverablesEn: ['CAD Drafting & Consulting'],
      turnaroundBn: '৫–৭ কার্যদিবস',
      turnaroundEn: '5–7 Business Days',
      sortOrder: services.length + 1,
    });
    setShowServiceForm(true);
  };

  const openEditServiceModal = (srv: ServiceItem, idx: number) => {
    setEditingServiceId(srv.id);
    setServiceDraft({
      indexLabel: srv.index,
      blueprintType: srv.blueprintType,
      titleBn: srv.title.bn,
      titleEn: srv.title.en,
      subtitleBn: srv.subtitle.bn,
      subtitleEn: srv.subtitle.en,
      descriptionBn: srv.description.bn,
      descriptionEn: srv.description.en,
      deliverablesBn: srv.deliverables.bn,
      deliverablesEn: srv.deliverables.en,
      turnaroundBn: srv.turnaround.bn,
      turnaroundEn: srv.turnaround.en,
      sortOrder: idx + 1,
    });
    setShowServiceForm(true);
  };

  const handleSaveService = async (e: FormEvent) => {
    e.preventDefault();
    setActionBusy(true);
    try {
      await saveService(editingServiceId, serviceDraft);
      await onDataUpdated();
      setShowServiceForm(false);
      showToast(lang === 'bn' ? 'সেবা সংরক্ষণ হয়েছে।' : 'Service saved.');
    } catch (err) {
      console.error(err);
      showToast(lang === 'bn' ? 'সেবা সেভ করা যায়নি।' : 'Failed to save service.');
    } finally {
      setActionBusy(false);
    }
  };

  const handleDeleteService = async (id: string) => {
    setActionBusy(true);
    try {
      await deleteService(id);
      await onDataUpdated();
      showToast(lang === 'bn' ? 'সেবা মুছে ফেলা হয়েছে।' : 'Service removed.');
    } catch (err) {
      console.error(err);
      showToast(lang === 'bn' ? 'মুছে ফেলা সম্ভব হয়নি।' : 'Delete failed.');
    } finally {
      setActionBusy(false);
    }
  };

  const handleSaveInquiryReview = async (e: FormEvent) => {
    e.preventDefault();
    if (!selectedInquiry) return;
    setActionBusy(true);
    try {
      await updateInquiryStatus(selectedInquiry.id, inquiryStatusDraft, inquiryNotesDraft);
      await loadInquiries();
      setSelectedInquiry(null);
      showToast(lang === 'bn' ? 'ইনকোয়ারি স্ট্যাটাস আপডেট হয়েছে।' : 'Inquiry updated.');
    } catch (err) {
      console.error(err);
      showToast(lang === 'bn' ? 'আপডেট ব্যর্থ হয়েছে।' : 'Update failed.');
    } finally {
      setActionBusy(false);
    }
  };

  const handleRemoveInquiry = async (id: string) => {
    setActionBusy(true);
    try {
      await deleteInquiry(id);
      if (selectedInquiry?.id === id) setSelectedInquiry(null);
      await loadInquiries();
      showToast(lang === 'bn' ? 'ইনকোয়ারি ডিলিট করা হয়েছে।' : 'Inquiry deleted.');
    } catch (err) {
      console.error(err);
    } finally {
      setActionBusy(false);
    }
  };

  const sidebarItems: { id: AdminTab; label: { bn: string; en: string }; icon: typeof LayoutDashboard; count?: number }[] = [
    { id: 'overview', label: { bn: 'ওভারভিউ', en: 'Overview' }, icon: LayoutDashboard },
    { id: 'inquiries', label: { bn: 'ক্লায়েন্ট ইনকোয়ারি', en: 'Inquiries' }, icon: Inbox, count: newInquiriesCount },
    { id: 'projects', label: { bn: 'প্রজেক্ট সমূহ', en: 'Projects' }, icon: FolderKanban, count: projects.length },
    { id: 'services', label: { bn: 'সেবা সমূহ', en: 'Services' }, icon: Wrench, count: services.length },
    { id: 'profile', label: { bn: 'প্রোফাইল ও তথ্য', en: 'Profile & Bio' }, icon: UserCog },
  ];

  // Auth Loading Gate
  if (!authReady) {
    return (
      <div className="min-h-screen bg-[#F8F9FA] flex items-center justify-center p-6">
        <div className="bg-white border border-slate-200 rounded-2xl p-8 w-full max-w-md space-y-4">
          <div className="h-5 w-40 bg-slate-200 rounded animate-pulse" />
          <div className="h-4 w-full bg-slate-100 rounded animate-pulse" />
          <div className="h-10 w-36 bg-slate-200 rounded-lg animate-pulse" />
        </div>
      </div>
    );
  }

  // Unauthenticated or Non-Admin Gate
  if (!user || !isAdmin) {
    return (
      <div className="min-h-screen bg-[#F8F9FA] bg-drafting-grid flex items-center justify-center p-4 sm:p-6">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="w-full max-w-md bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6"
        >
          <div className="flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={onExitAdmin}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-950 transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{lang === 'bn' ? 'পোর্টফোলিওতে ফিরুন' : 'Back to Portfolio'}</span>
            </button>

            <div className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
              {(['bn', 'en'] as const).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => onChangeLang(code)}
                  className={`px-2.5 py-1 text-xs font-medium rounded-md cursor-pointer ${
                    lang === code ? 'bg-white text-slate-950 shadow-sm' : 'text-slate-600'
                  }`}
                >
                  {code === 'bn' ? 'বাংলা' : 'EN'}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-mono-tabular text-[#2563EB] font-semibold">
              <ShieldCheck className="w-4 h-4" />
              <span>{lang === 'bn' ? 'অ্যাডমিন অ্যাক্সেস কন্ট্রোল' : 'Admin Access Control'}</span>
            </div>
            <h1 className="font-display text-2xl font-bold text-slate-950">
              {lang === 'bn' ? 'পোর্টফোলিও অ্যাডমিন প্যানেল' : 'Portfolio Admin Console'}
            </h1>
            <p className="text-sm text-slate-600 leading-relaxed">
              {lang === 'bn'
                ? 'ক্লায়েন্ট ইনকোয়ারি দেখতে এবং প্রজেক্ট, সেবা ও প্রোফাইল তথ্য পরিবর্তন করতে অনুমোদিত Google অ্যাকাউন্ট দিয়ে সাইন ইন করুন।'
                : 'Sign in with your authorized Google account to manage client inquiries, projects, services, and profile metrics.'}
            </p>
          </div>

          {user && !isAdmin && (
            <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-xs sm:text-sm text-amber-900 space-y-2">
              <p className="font-semibold">
                {lang === 'bn' ? 'এই অ্যাকাউন্টে অ্যাডমিন অনুমতি নেই:' : 'Unauthorized account:'}{' '}
                <span className="font-mono-tabular">{user.email}</span>
              </p>
              <p className="text-amber-800">
                {lang === 'bn'
                  ? `অনুমোদিত ইমেইল: ${ADMIN_EMAILS.join(', ')}`
                  : `Authorized emails: ${ADMIN_EMAILS.join(', ')}`}
              </p>
            </div>
          )}

          {authError && (
            <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700">
              {authError}
            </div>
          )}

          <div className="space-y-3 pt-2">
            {!user ? (
              <button
                type="button"
                disabled={authBusy}
                onClick={handleGoogleSignIn}
                className="w-full min-h-[44px] px-5 py-3 text-sm font-semibold text-white bg-[#0F172A] hover:bg-[#2563EB] rounded-lg transition-colors cursor-pointer disabled:opacity-60"
              >
                {authBusy
                  ? lang === 'bn'
                    ? 'সাইন ইন হচ্ছে...'
                    : 'Signing in...'
                  : lang === 'bn'
                  ? 'Google দিয়ে অ্যাডমিন সাইন ইন'
                  : 'Sign in with Google'}
              </button>
            ) : (
              <button
                type="button"
                onClick={handleSignOut}
                className="w-full min-h-[44px] px-5 py-3 text-sm font-semibold text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
              >
                {lang === 'bn' ? 'অ্যাকাউন্ট পরিবর্তন করুন (Sign Out)' : 'Switch Google Account'}
              </button>
            )}
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8F9FA] text-slate-900 flex flex-col lg:flex-row">
      {/* Sidebar Navigation (250px desktop) */}
      <aside className="lg:w-[260px] bg-white border-b lg:border-b-0 lg:border-r border-slate-200 shrink-0 flex flex-col justify-between">
        <div className="p-4 sm:p-6">
          <div className="flex items-center justify-between gap-2 mb-6">
            <div>
              <div className="font-display text-base font-bold text-slate-950">
                {profile.name}
              </div>
              <div className="text-xs text-slate-500">
                {lang === 'bn' ? 'অ্যাডমিন ওয়ার্কস্পেস' : 'Admin Workspace'}
              </div>
            </div>
          </div>

          <nav aria-label="Admin Navigation" className="flex lg:flex-col gap-1.5 overflow-x-auto pb-2 lg:pb-0">
            {sidebarItems.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center justify-between gap-3 px-3.5 py-2.5 min-h-[42px] rounded-lg text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#0F172A] text-white'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-950'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{item.label[lang]}</span>
                  </span>
                  {typeof item.count === 'number' && (
                    <span
                      className={`font-mono-tabular text-xs ${
                        active ? 'text-blue-300' : 'text-slate-400'
                      }`}
                    >
                      {item.count}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="hidden lg:block p-6 border-t border-slate-200 space-y-3">
          <div className="text-xs text-slate-500 truncate font-mono-tabular">
            {user.email}
          </div>
          <button
            type="button"
            onClick={handleSignOut}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 min-h-[40px] text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>{lang === 'bn' ? 'লগ আউট' : 'Sign Out'}</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Breadcrumb Bar */}
        <header className="bg-white border-b border-slate-200 px-4 sm:px-8 h-16 flex items-center justify-between gap-4">
          <div className="text-sm font-medium text-slate-600 truncate">
            <span>{lang === 'bn' ? 'অ্যাডমিন প্যানেল' : 'Admin Console'}</span>
            <span className="mx-2 text-slate-300">/</span>
            <span className="text-slate-950 font-semibold">
              {sidebarItems.find((s) => s.id === activeTab)?.label[lang]}
            </span>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <div className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
              {(['bn', 'en'] as const).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => onChangeLang(code)}
                  className={`px-2.5 py-1 text-xs font-medium rounded-md cursor-pointer ${
                    lang === code ? 'bg-white text-slate-950 shadow-sm' : 'text-slate-600'
                  }`}
                >
                  {code === 'bn' ? 'বাংলা' : 'EN'}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={onExitAdmin}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[38px] text-xs sm:text-sm font-medium text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{lang === 'bn' ? 'পোর্টফোলিও দেখুন' : 'View Site'}</span>
            </button>
          </div>
        </header>

        {/* Action Feedback Banner */}
        <AnimatePresence>
          {actionStatus && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="bg-[#0F172A] text-white px-4 sm:px-8 py-2.5 text-xs sm:text-sm flex items-center justify-between gap-4"
            >
              <span className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-400" />
                <span>{actionStatus}</span>
              </span>
              <button
                type="button"
                onClick={() => setActionStatus('')}
                className="text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main Tab Body */}
        <main className="flex-1 p-4 sm:p-8 max-w-[1160px] w-full mx-auto space-y-8">
          {/* TAB 1: OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              {/* 4-column KPI bar */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 bg-white border border-slate-200 rounded-2xl divide-y sm:divide-y-0 sm:divide-x divide-slate-200">
                <div className="p-5">
                  <div className="text-xs text-slate-500">
                    {lang === 'bn' ? 'নতুন ইনকোয়ারি' : 'New Inquiries'}
                  </div>
                  <div className="font-display font-mono-tabular text-3xl font-bold text-[#2563EB] mt-1">
                    {newInquiriesCount}
                  </div>
                </div>
                <div className="p-5">
                  <div className="text-xs text-slate-500">
                    {lang === 'bn' ? 'মোট ইনকোয়ারি' : 'Total Inquiries'}
                  </div>
                  <div className="font-display font-mono-tabular text-3xl font-bold text-slate-950 mt-1">
                    {inquiries.length}
                  </div>
                </div>
                <div className="p-5">
                  <div className="text-xs text-slate-500">
                    {lang === 'bn' ? 'প্রকাশিত প্রজেক্ট' : 'Active Projects'}
                  </div>
                  <div className="font-display font-mono-tabular text-3xl font-bold text-slate-950 mt-1">
                    {projects.length}
                  </div>
                </div>
                <div className="p-5">
                  <div className="text-xs text-slate-500">
                    {lang === 'bn' ? 'সক্রিয় সেবাসমূহ' : 'Active Services'}
                  </div>
                  <div className="font-display font-mono-tabular text-3xl font-bold text-slate-950 mt-1">
                    {services.length}
                  </div>
                </div>
              </div>

              {/* Database Sync Card */}
              <div className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-sm font-semibold text-slate-950">
                    <Database className="w-4 h-4 text-[#2563EB]" />
                    <span>
                      {isFromDatabase
                        ? lang === 'bn'
                          ? 'ক্লাউড ডেটাবেস সংযুক্ত ও সক্রিয়'
                          : 'Cloud Database Synced & Live'
                        : lang === 'bn'
                        ? 'প্রাথমিক ডেটাবেস সিঙ্ক প্রয়োজন'
                        : 'Initialize Cloud Portfolio Records'}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600">
                    {isFromDatabase
                      ? lang === 'bn'
                        ? 'আপনার পোর্টফোলিও প্রজেক্ট, সেবা ও প্রোফাইল Firestore থেকে লাইভ প্রদর্শিত হচ্ছে।'
                        : 'Your projects, services, and bio are served live from Cloud Firestore.'
                      : lang === 'bn'
                      ? 'প্রাথমিক ৫টি প্রজেক্ট, ৪টি সেবা ও প্রোফাইল তথ্য ডেটাবেসে সংরক্ষণ করতে বাটনে ক্লিক করুন।'
                      : 'Click to copy the default 5 projects, 4 services, and profile into Firestore so you can edit them anytime.'}
                  </p>
                </div>

                <button
                  type="button"
                  disabled={actionBusy}
                  onClick={handleSeedDatabase}
                  className="px-4 py-2.5 min-h-[42px] text-sm font-semibold text-white bg-[#2563EB] hover:bg-blue-700 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
                >
                  {actionBusy
                    ? lang === 'bn'
                      ? 'সংরক্ষণ হচ্ছে...'
                      : 'Syncing...'
                    : lang === 'bn'
                    ? 'ডিফল্ট ডেটা সিঙ্ক করুন'
                    : 'Sync Default Data'}
                </button>
              </div>

              {/* Recent Inquiries Preview */}
              <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
                <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
                  <h2 className="font-display text-base font-bold text-slate-950">
                    {lang === 'bn' ? 'সাম্প্রতিক ক্লায়েন্ট ইনকোয়ারি' : 'Recent Client Inquiries'}
                  </h2>
                  <button
                    type="button"
                    onClick={() => setActiveTab('inquiries')}
                    className="text-xs font-semibold text-[#2563EB] hover:text-blue-800 cursor-pointer"
                  >
                    {lang === 'bn' ? 'সবগুলো দেখুন' : 'View All'}
                  </button>
                </div>

                {inquiries.length === 0 ? (
                  <div className="p-8 text-center text-sm text-slate-500">
                    {lang === 'bn'
                      ? 'এখনো কোনো ক্লায়েন্ট ইনকোয়ারি জমা হয়নি।'
                      : 'No client inquiries submitted yet.'}
                  </div>
                ) : (
                  <div className="divide-y divide-slate-100">
                    {inquiries.slice(0, 4).map((inq) => (
                      <div
                        key={inq.id}
                        className="px-6 py-3.5 flex flex-wrap items-center justify-between gap-4 hover:bg-slate-50"
                      >
                        <div>
                          <div className="text-sm font-semibold text-slate-900">
                            {inq.clientName}
                          </div>
                          <div className="text-xs text-slate-500 font-mono-tabular">
                            {inq.clientContact} · {inq.areaSqFt.toLocaleString()} sq ft · {inq.buildingType}
                          </div>
                        </div>
                        <div className="flex items-center gap-4">
                          <span className="text-xs font-mono-tabular uppercase font-semibold text-[#2563EB]">
                            {inq.status}
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedInquiry(inq);
                              setInquiryStatusDraft(inq.status);
                              setInquiryNotesDraft(inq.adminNotes);
                              setActiveTab('inquiries');
                            }}
                            className="text-xs font-medium text-slate-700 hover:text-slate-950 underline cursor-pointer"
                          >
                            {lang === 'bn' ? 'দেখুন' : 'Review'}
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 2: INQUIRIES */}
          {activeTab === 'inquiries' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="relative flex-1 max-w-sm">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={inquirySearch}
                    onChange={(e) => setInquirySearch(e.target.value)}
                    placeholder={lang === 'bn' ? 'নাম বা ফোন দিয়ে খুঁজুন...' : 'Search client or contact...'}
                    className="w-full pl-10 pr-4 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-[#2563EB]"
                  />
                </div>

                <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 rounded-lg">
                  {(['all', 'new', 'contacted', 'quoted', 'archived'] as const).map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setInquiryFilter(st)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-md capitalize cursor-pointer ${
                        inquiryFilter === st
                          ? 'bg-white text-slate-950 shadow-sm'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
                {inquiriesLoading ? (
                  <div className="p-6 space-y-3">
                    {[0, 1, 2].map((r) => (
                      <div key={r} className="h-11 bg-slate-100 rounded-lg animate-pulse" />
                    ))}
                  </div>
                ) : filteredInquiries.length === 0 ? (
                  <div className="p-10 text-center space-y-2">
                    <FileText className="w-8 h-8 text-slate-300 mx-auto" />
                    <p className="text-sm font-medium text-slate-700">
                      {lang === 'bn' ? 'কোনো ইনকোয়ারি পাওয়া যায়নি' : 'No matching inquiries found'}
                    </p>
                    <p className="text-xs text-slate-500">
                      {lang === 'bn'
                        ? 'পোর্টফোলিওর এস্টিমেটর ফর্ম থেকে ক্লায়েন্টরা বার্তা পাঠালে এখানে দেখা যাবে।'
                        : 'Client submissions from the portfolio estimator form appear here.'}
                    </p>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-slate-200 text-xs text-slate-500 bg-slate-50">
                          <th className="py-3 px-4 font-medium">{lang === 'bn' ? 'ক্লায়েন্ট' : 'Client'}</th>
                          <th className="py-3 px-4 font-medium">{lang === 'bn' ? 'যোগাযোগ' : 'Contact'}</th>
                          <th className="py-3 px-4 font-medium text-right">{lang === 'bn' ? 'আয়তন' : 'Area'}</th>
                          <th className="py-3 px-4 font-medium">{lang === 'bn' ? 'ধরন' : 'Type'}</th>
                          <th className="py-3 px-4 font-medium">{lang === 'bn' ? 'অবস্থা' : 'Status'}</th>
                          <th className="py-3 px-4 font-medium text-right">{lang === 'bn' ? 'অ্যাকশন' : 'Actions'}</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 text-sm">
                        {filteredInquiries.map((inq) => (
                          <tr key={inq.id} className="hover:bg-slate-50/80 transition-colors">
                            <td className="py-3 px-4 font-medium text-slate-900">{inq.clientName}</td>
                            <td className="py-3 px-4 font-mono-tabular text-xs text-slate-600">{inq.clientContact}</td>
                            <td className="py-3 px-4 font-mono-tabular text-right text-slate-800">
                              {inq.areaSqFt.toLocaleString()} sq ft
                            </td>
                            <td className="py-3 px-4 text-xs text-slate-600 capitalize">{inq.buildingType}</td>
                            <td className="py-3 px-4 text-xs font-semibold">
                              <span
                                className={
                                  inq.status === 'quoted'
                                    ? 'text-emerald-700'
                                    : inq.status === 'new'
                                    ? 'text-amber-700'
                                    : inq.status === 'contacted'
                                    ? 'text-blue-700'
                                    : 'text-slate-500'
                                }
                              >
                                {inq.status.toUpperCase()}
                              </span>
                            </td>
                            <td className="py-3 px-4 text-right whitespace-nowrap">
                              <button
                                type="button"
                                onClick={() => {
                                  setSelectedInquiry(inq);
                                  setInquiryStatusDraft(inq.status);
                                  setInquiryNotesDraft(inq.adminNotes);
                                }}
                                className="text-xs font-semibold text-[#2563EB] hover:text-blue-800 mr-3 cursor-pointer"
                              >
                                {lang === 'bn' ? 'আপডেট' : 'Manage'}
                              </button>
                              <button
                                type="button"
                                onClick={() => handleRemoveInquiry(inq.id)}
                                aria-label="Delete inquiry"
                                className="text-xs text-red-600 hover:text-red-800 cursor-pointer"
                              >
                                {lang === 'bn' ? 'মুছুন' : 'Delete'}
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>

              {/* Inquiry Review Drawer / Card */}
              {selectedInquiry && (
                <form
                  onSubmit={handleSaveInquiryReview}
                  className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5"
                >
                  <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
                    <div>
                      <h3 className="font-display text-lg font-bold text-slate-950">
                        {selectedInquiry.clientName}
                      </h3>
                      <p className="text-xs font-mono-tabular text-slate-500 mt-0.5">
                        {selectedInquiry.clientContact} · {selectedInquiry.areaSqFt.toLocaleString()} sq ft · {selectedInquiry.estimatedTurnaround}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedInquiry(null)}
                      className="text-slate-400 hover:text-slate-700 cursor-pointer"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="text-sm text-slate-700 bg-slate-50 border border-slate-200 rounded-xl p-4">
                    <div className="text-xs font-semibold text-slate-500 mb-1">
                      {lang === 'bn' ? 'ক্লায়েন্টের বার্তা:' : 'Client Notes:'}
                    </div>
                    <p>{selectedInquiry.projectMessage || '—'}</p>
                    <div className="text-xs text-slate-500 mt-2 font-mono-tabular">
                      Scopes: {selectedInquiry.selectedScopes.join(' · ')}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1.5">
                        {lang === 'bn' ? 'স্ট্যাটাস পরিবর্তন' : 'Inquiry Status'}
                      </label>
                      <select
                        value={inquiryStatusDraft}
                        onChange={(e) => setInquiryStatusDraft(e.target.value as InquiryStatus)}
                        className="w-full px-3 py-2.5 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-[#2563EB]"
                      >
                        <option value="new">New</option>
                        <option value="contacted">Contacted</option>
                        <option value="quoted">Quoted</option>
                        <option value="archived">Archived</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1.5">
                        {lang === 'bn' ? 'অভ্যন্তরীণ নোট' : 'Internal Admin Notes'}
                      </label>
                      <input
                        type="text"
                        value={inquiryNotesDraft}
                        onChange={(e) => setInquiryNotesDraft(e.target.value)}
                        placeholder={lang === 'bn' ? 'যেমন: কোটেশন পাঠানো হয়েছে...' : 'e.g. Sent quote via phone...'}
                        className="w-full px-3 py-2.5 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-[#2563EB]"
                      />
                    </div>
                  </div>

                  <div className="flex justify-end gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedInquiry(null)}
                      className="px-4 py-2 text-sm font-medium text-slate-700 bg-slate-100 rounded-lg cursor-pointer"
                    >
                      {lang === 'bn' ? 'বাতিল' : 'Cancel'}
                    </button>
                    <button
                      type="submit"
                      disabled={actionBusy}
                      className="px-5 py-2 text-sm font-semibold text-white bg-[#2563EB] hover:bg-blue-700 rounded-lg cursor-pointer disabled:opacity-60"
                    >
                      {lang === 'bn' ? 'সেভ করুন' : 'Save Update'}
                    </button>
                  </div>
                </form>
              )}
            </div>
          )}

          {/* TAB 3: PROJECTS */}
          {activeTab === 'projects' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between gap-4">
                <p className="text-sm text-slate-600">
                  {lang === 'bn'
                    ? 'পোর্টফোলিওতে প্রদর্শিত প্রজেক্টগুলো যুক্ত, সম্পাদনা বা মুছে ফেলুন।'
                    : 'Add, edit, or remove engineering case studies shown on your portfolio.'}
                </p>
                <button
                  type="button"
                  onClick={openNewProjectModal}
                  className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[42px] text-sm font-semibold text-white bg-[#2563EB] hover:bg-blue-700 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>{lang === 'bn' ? 'নতুন প্রজেক্ট' : 'Add Project'}</span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {projects.map((proj) => (
                  <div
                    key={proj.id}
                    className="bg-white border border-slate-200 rounded-2xl p-5 flex flex-col justify-between gap-4"
                  >
                    <div>
                      <div className="text-xs font-mono-tabular text-[#2563EB] font-semibold">
                        {proj.code} · {proj.categoryLabel[lang]} · {proj.year}
                      </div>
                      <h3 className="font-display text-lg font-bold text-slate-950 mt-1">
                        {proj.title[lang]}
                      </h3>
                      <p className="text-xs text-slate-500 mt-1">
                        {proj.location[lang]} · {proj.area}
                      </p>
                      <p className="text-sm text-slate-600 mt-3 line-clamp-2">
                        {proj.summary[lang]}
                      </p>
                    </div>

                    <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100">
                      <button
                        type="button"
                        onClick={() => openEditProjectModal(proj)}
                        className="px-3 py-1.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-md cursor-pointer"
                      >
                        {lang === 'bn' ? 'এডিট' : 'Edit'}
                      </button>
                      <button
                        type="button"
                        disabled={actionBusy}
                        onClick={() => handleDeleteProject(proj.id)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-red-600 bg-red-50 hover:bg-red-100 rounded-md cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>{lang === 'bn' ? 'মুছুন' : 'Delete'}</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {showProjectForm && (
                <form
                  onSubmit={handleSaveProject}
                  className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5"
                >
                  <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                    <h3 className="font-display text-lg font-bold text-slate-950">
                      {editingProjectId
                        ? lang === 'bn'
                          ? 'প্রজেক্ট সম্পাদনা'
                          : 'Edit Project'
                        : lang === 'bn'
                        ? 'নতুন প্রজেক্ট যোগ করুন'
                        : 'New Project'}
                    </h3>
                    <button
                      type="button"
                      onClick={() => setShowProjectForm(false)}
                      className="text-slate-400 hover:text-slate-700 cursor-pointer"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">Code</label>
                      <input
                        type="text"
                        required
                        value={projectDraft.code}
                        onChange={(e) => setProjectDraft({ ...projectDraft, code: e.target.value })}
                        className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">Category</label>
                      <select
                        value={projectDraft.category}
                        onChange={(e) =>
                          setProjectDraft({
                            ...projectDraft,
                            category: e.target.value as 'residential' | 'commercial' | 'cad',
                          })
                        }
                        className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
                      >
                        <option value="residential">Residential</option>
                        <option value="commercial">Commercial</option>
                        <option value="cad">CAD & Estimation</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">Blueprint Style</label>
                      <select
                        value={projectDraft.blueprintVariant}
                        onChange={(e) =>
                          setProjectDraft({
                            ...projectDraft,
                            blueprintVariant: e.target.value as ProjectInput['blueprintVariant'],
                          })
                        }
                        className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
                      >
                        <option value="floorplan">Floorplan</option>
                        <option value="commercial">Commercial Bay</option>
                        <option value="elevation">3D Elevation</option>
                        <option value="foundation">Foundation & Piles</option>
                        <option value="rebar">Rebar BBS</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">Title (বাংলা)</label>
                      <input
                        type="text"
                        required
                        value={projectDraft.titleBn}
                        onChange={(e) => setProjectDraft({ ...projectDraft, titleBn: e.target.value })}
                        className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">Title (English)</label>
                      <input
                        type="text"
                        required
                        value={projectDraft.titleEn}
                        onChange={(e) => setProjectDraft({ ...projectDraft, titleEn: e.target.value })}
                        className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">Location (বাংলা)</label>
                      <input
                        type="text"
                        required
                        value={projectDraft.locationBn}
                        onChange={(e) => setProjectDraft({ ...projectDraft, locationBn: e.target.value })}
                        className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">Location (English)</label>
                      <input
                        type="text"
                        required
                        value={projectDraft.locationEn}
                        onChange={(e) => setProjectDraft({ ...projectDraft, locationEn: e.target.value })}
                        className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">Area (e.g. 2,500 sq ft)</label>
                      <input
                        type="text"
                        required
                        value={projectDraft.area}
                        onChange={(e) => setProjectDraft({ ...projectDraft, area: e.target.value, spec1Value: e.target.value })}
                        className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">Year</label>
                      <input
                        type="text"
                        required
                        value={projectDraft.year}
                        onChange={(e) => setProjectDraft({ ...projectDraft, year: e.target.value })}
                        className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">Duration (বাংলা)</label>
                      <input
                        type="text"
                        required
                        value={projectDraft.durationBn}
                        onChange={(e) => setProjectDraft({ ...projectDraft, durationBn: e.target.value })}
                        className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">Duration (English)</label>
                      <input
                        type="text"
                        required
                        value={projectDraft.durationEn}
                        onChange={(e) => setProjectDraft({ ...projectDraft, durationEn: e.target.value })}
                        className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">Summary (বাংলা)</label>
                      <textarea
                        rows={2}
                        required
                        value={projectDraft.summaryBn}
                        onChange={(e) => setProjectDraft({ ...projectDraft, summaryBn: e.target.value })}
                        className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">Summary (English)</label>
                      <textarea
                        rows={2}
                        required
                        value={projectDraft.summaryEn}
                        onChange={(e) => setProjectDraft({ ...projectDraft, summaryEn: e.target.value })}
                        className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">Challenge (বাংলা)</label>
                      <textarea
                        rows={2}
                        required
                        value={projectDraft.challengeBn}
                        onChange={(e) => setProjectDraft({ ...projectDraft, challengeBn: e.target.value })}
                        className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">Challenge (English)</label>
                      <textarea
                        rows={2}
                        required
                        value={projectDraft.challengeEn}
                        onChange={(e) => setProjectDraft({ ...projectDraft, challengeEn: e.target.value })}
                        className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">Solution (বাংলা)</label>
                      <textarea
                        rows={2}
                        required
                        value={projectDraft.solutionBn}
                        onChange={(e) => setProjectDraft({ ...projectDraft, solutionBn: e.target.value })}
                        className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">Solution (English)</label>
                      <textarea
                        rows={2}
                        required
                        value={projectDraft.solutionEn}
                        onChange={(e) => setProjectDraft({ ...projectDraft, solutionEn: e.target.value })}
                        className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
                      />
                    </div>
                  </div>

                  <div className="flex justify-end gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setShowProjectForm(false)}
                      className="px-4 py-2 text-sm font-medium text-slate-700 bg-slate-100 rounded-lg cursor-pointer"
                    >
                      {lang === 'bn' ? 'বাতিল' : 'Cancel'}
                    </button>
                    <button
                      type="submit"
                      disabled={actionBusy}
                      className="px-5 py-2 text-sm font-semibold text-white bg-[#2563EB] hover:bg-blue-700 rounded-lg cursor-pointer disabled:opacity-60"
                    >
                      {lang === 'bn' ? 'প্রজেক্ট সেভ করুন' : 'Save Project'}
                    </button>
                  </div>
                </form>
              )}
            </div>
          )}

          {/* TAB 4: SERVICES */}
          {activeTab === 'services' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between gap-4">
                <p className="text-sm text-slate-600">
                  {lang === 'bn'
                    ? 'আপনার প্রকৌশল সেবাসমূহ পরিচালনা করুন।'
                    : 'Manage your civil engineering service offerings.'}
                </p>
                <button
                  type="button"
                  onClick={openNewServiceModal}
                  className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[42px] text-sm font-semibold text-white bg-[#2563EB] hover:bg-blue-700 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>{lang === 'bn' ? 'নতুন সেবা' : 'Add Service'}</span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {services.map((srv, idx) => (
                  <div
                    key={srv.id}
                    className="bg-white border border-slate-200 rounded-2xl p-5 flex flex-col justify-between gap-4"
                  >
                    <div>
                      <div className="text-xs font-mono-tabular text-[#2563EB] font-semibold">
                        {srv.index} · {srv.turnaround[lang]}
                      </div>
                      <h3 className="font-display text-lg font-bold text-slate-950 mt-1">
                        {srv.title[lang]}
                      </h3>
                      <p className="text-xs text-slate-500 mt-1">{srv.subtitle[lang]}</p>
                      <p className="text-sm text-slate-600 mt-3 line-clamp-2">
                        {srv.description[lang]}
                      </p>
                    </div>

                    <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100">
                      <button
                        type="button"
                        onClick={() => openEditServiceModal(srv, idx)}
                        className="px-3 py-1.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-md cursor-pointer"
                      >
                        {lang === 'bn' ? 'এডিট' : 'Edit'}
                      </button>
                      <button
                        type="button"
                        disabled={actionBusy}
                        onClick={() => handleDeleteService(srv.id)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-red-600 bg-red-50 hover:bg-red-100 rounded-md cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>{lang === 'bn' ? 'মুছুন' : 'Delete'}</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {showServiceForm && (
                <form
                  onSubmit={handleSaveService}
                  className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5"
                >
                  <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                    <h3 className="font-display text-lg font-bold text-slate-950">
                      {editingServiceId
                        ? lang === 'bn'
                          ? 'সেবা সম্পাদনা'
                          : 'Edit Service'
                        : lang === 'bn'
                        ? 'নতুন সেবা যোগ করুন'
                        : 'New Service'}
                    </h3>
                    <button
                      type="button"
                      onClick={() => setShowServiceForm(false)}
                      className="text-slate-400 hover:text-slate-700 cursor-pointer"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">Index Label</label>
                      <input
                        type="text"
                        required
                        value={serviceDraft.indexLabel}
                        onChange={(e) => setServiceDraft({ ...serviceDraft, indexLabel: e.target.value })}
                        className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">Icon Style</label>
                      <select
                        value={serviceDraft.blueprintType}
                        onChange={(e) =>
                          setServiceDraft({
                            ...serviceDraft,
                            blueprintType: e.target.value as ServiceInput['blueprintType'],
                          })
                        }
                        className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
                      >
                        <option value="cad">CAD Plan</option>
                        <option value="boq">BOQ Chart</option>
                        <option value="site">Site Supervision</option>
                        <option value="elevation">3D Elevation</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">Sort Order</label>
                      <input
                        type="number"
                        min={1}
                        max={100}
                        value={serviceDraft.sortOrder}
                        onChange={(e) => setServiceDraft({ ...serviceDraft, sortOrder: Number(e.target.value) })}
                        className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">Title (বাংলা)</label>
                      <input
                        type="text"
                        required
                        value={serviceDraft.titleBn}
                        onChange={(e) => setServiceDraft({ ...serviceDraft, titleBn: e.target.value })}
                        className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">Title (English)</label>
                      <input
                        type="text"
                        required
                        value={serviceDraft.titleEn}
                        onChange={(e) => setServiceDraft({ ...serviceDraft, titleEn: e.target.value })}
                        className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">Subtitle (বাংলা)</label>
                      <input
                        type="text"
                        required
                        value={serviceDraft.subtitleBn}
                        onChange={(e) => setServiceDraft({ ...serviceDraft, subtitleBn: e.target.value })}
                        className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">Subtitle (English)</label>
                      <input
                        type="text"
                        required
                        value={serviceDraft.subtitleEn}
                        onChange={(e) => setServiceDraft({ ...serviceDraft, subtitleEn: e.target.value })}
                        className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">Description (বাংলা)</label>
                      <textarea
                        rows={2}
                        required
                        value={serviceDraft.descriptionBn}
                        onChange={(e) => setServiceDraft({ ...serviceDraft, descriptionBn: e.target.value })}
                        className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">Description (English)</label>
                      <textarea
                        rows={2}
                        required
                        value={serviceDraft.descriptionEn}
                        onChange={(e) => setServiceDraft({ ...serviceDraft, descriptionEn: e.target.value })}
                        className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">Turnaround (বাংলা)</label>
                      <input
                        type="text"
                        required
                        value={serviceDraft.turnaroundBn}
                        onChange={(e) => setServiceDraft({ ...serviceDraft, turnaroundBn: e.target.value })}
                        className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">Turnaround (English)</label>
                      <input
                        type="text"
                        required
                        value={serviceDraft.turnaroundEn}
                        onChange={(e) => setServiceDraft({ ...serviceDraft, turnaroundEn: e.target.value })}
                        className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
                      />
                    </div>
                  </div>

                  <div className="flex justify-end gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setShowServiceForm(false)}
                      className="px-4 py-2 text-sm font-medium text-slate-700 bg-slate-100 rounded-lg cursor-pointer"
                    >
                      {lang === 'bn' ? 'বাতিল' : 'Cancel'}
                    </button>
                    <button
                      type="submit"
                      disabled={actionBusy}
                      className="px-5 py-2 text-sm font-semibold text-white bg-[#2563EB] hover:bg-blue-700 rounded-lg cursor-pointer disabled:opacity-60"
                    >
                      {lang === 'bn' ? 'সেবা সেভ করুন' : 'Save Service'}
                    </button>
                  </div>
                </form>
              )}
            </div>
          )}

          {/* TAB 5: PROFILE & SETTINGS */}
          {activeTab === 'profile' && (
            <form
              onSubmit={handleSaveProfile}
              className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6"
            >
              <div>
                <h2 className="font-display text-xl font-bold text-slate-950">
                  {lang === 'bn' ? 'প্রোফাইল ও যোগাযোগের তথ্য' : 'Profile & Contact Settings'}
                </h2>
                <p className="text-sm text-slate-600 mt-1">
                  {lang === 'bn'
                    ? 'হিরো সেকশন, পরিসংখ্যান এবং যোগাযোগের নম্বর এখান থেকে পরিবর্তন করুন।'
                    : 'Update your hero bio, educational info, metrics, and business contact details.'}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Name (English)</label>
                  <input
                    type="text"
                    required
                    value={profileDraft.name}
                    onChange={(e) => setProfileDraft({ ...profileDraft, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Name (বাংলা)</label>
                  <input
                    type="text"
                    required
                    value={profileDraft.nameBn}
                    onChange={(e) => setProfileDraft({ ...profileDraft, nameBn: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Phone</label>
                  <input
                    type="text"
                    required
                    value={profileDraft.phone}
                    onChange={(e) => setProfileDraft({ ...profileDraft, phone: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-lg font-mono-tabular"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Business Email</label>
                  <input
                    type="email"
                    required
                    value={profileDraft.email}
                    onChange={(e) => setProfileDraft({ ...profileDraft, email: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Education (বাংলা)</label>
                  <input
                    type="text"
                    required
                    value={profileDraft.educationBn}
                    onChange={(e) => setProfileDraft({ ...profileDraft, educationBn: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Education (English)</label>
                  <input
                    type="text"
                    required
                    value={profileDraft.educationEn}
                    onChange={(e) => setProfileDraft({ ...profileDraft, educationEn: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-lg"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Experience (Years)</label>
                  <input
                    type="number"
                    min={0}
                    max={99}
                    value={profileDraft.experienceYears}
                    onChange={(e) =>
                      setProfileDraft({ ...profileDraft, experienceYears: Number(e.target.value) })
                    }
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-lg font-mono-tabular"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Completed Projects</label>
                  <input
                    type="number"
                    min={0}
                    max={9999}
                    value={profileDraft.completedProjects}
                    onChange={(e) =>
                      setProfileDraft({ ...profileDraft, completedProjects: Number(e.target.value) })
                    }
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-lg font-mono-tabular"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">On-Time Rate (%)</label>
                  <input
                    type="number"
                    min={0}
                    max={100}
                    value={profileDraft.onTimeRate}
                    onChange={(e) =>
                      setProfileDraft({ ...profileDraft, onTimeRate: Number(e.target.value) })
                    }
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-lg font-mono-tabular"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Hero Headline (বাংলা)</label>
                  <input
                    type="text"
                    required
                    value={profileDraft.heroHeadlineBn}
                    onChange={(e) => setProfileDraft({ ...profileDraft, heroHeadlineBn: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Hero Headline (English)</label>
                  <input
                    type="text"
                    required
                    value={profileDraft.heroHeadlineEn}
                    onChange={(e) => setProfileDraft({ ...profileDraft, heroHeadlineEn: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Hero Bio (বাংলা)</label>
                  <textarea
                    rows={3}
                    required
                    value={profileDraft.heroLeadBn}
                    onChange={(e) => setProfileDraft({ ...profileDraft, heroLeadBn: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Hero Bio (English)</label>
                  <textarea
                    rows={3}
                    required
                    value={profileDraft.heroLeadEn}
                    onChange={(e) => setProfileDraft({ ...profileDraft, heroLeadEn: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-lg"
                  />
                </div>
              </div>

              <div className="flex justify-end pt-2">
                <button
                  type="submit"
                  disabled={actionBusy}
                  className="px-6 py-2.5 min-h-[44px] text-sm font-semibold text-white bg-[#2563EB] hover:bg-blue-700 rounded-lg transition-colors cursor-pointer disabled:opacity-60"
                >
                  {actionBusy
                    ? lang === 'bn'
                      ? 'সেভ হচ্ছে...'
                      : 'Saving...'
                    : lang === 'bn'
                    ? 'প্রোফাইল আপডেট করুন'
                    : 'Save Profile Changes'}
                </button>
              </div>
            </form>
          )}
        </main>
      </div>
    </div>
  );
}
