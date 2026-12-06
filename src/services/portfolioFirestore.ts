import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  writeBatch,
} from 'firebase/firestore';
import { auth, db, handleFirestoreError, OperationType } from '../firebase';
import {
  PROFILE,
  ProjectCategory,
  ProjectItem,
  PROJECTS,
  ServiceItem,
  SERVICES,
  UI_COPY,
} from '../data/portfolioData';

export const ADMIN_EMAILS = ['rumykhan1982@gmail.com', 'rayanrashedkhan@gmail.com'];

export interface SiteProfileData {
  name: string;
  nameBn: string;
  phone: string;
  email: string;
  educationBn: string;
  educationEn: string;
  heroHeadlineBn: string;
  heroHeadlineEn: string;
  heroLeadBn: string;
  heroLeadEn: string;
  experienceYears: number;
  completedProjects: number;
  onTimeRate: number;
}

export type InquiryStatus = 'new' | 'contacted' | 'quoted' | 'archived';

export interface InquiryRecord {
  id: string;
  clientName: string;
  clientContact: string;
  buildingType: 'residential' | 'commercial' | 'renovation' | 'boq_only';
  areaSqFt: number;
  selectedScopes: string[];
  estimatedTurnaround: string;
  projectMessage: string;
  status: InquiryStatus;
  adminNotes: string;
  createdAtMs: number;
}

export const DEFAULT_SITE_PROFILE: SiteProfileData = {
  name: PROFILE.name,
  nameBn: PROFILE.nameBn,
  phone: PROFILE.phone,
  email: PROFILE.email,
  educationBn: PROFILE.education.bn,
  educationEn: PROFILE.education.en,
  heroHeadlineBn: UI_COPY.hero.headline.bn,
  heroHeadlineEn: UI_COPY.hero.headline.en,
  heroLeadBn: UI_COPY.hero.lead.bn,
  heroLeadEn: UI_COPY.hero.lead.en,
  experienceYears: 3,
  completedProjects: 28,
  onTimeRate: 100,
};

function clampString(value: string, maxLen: number): string {
  return value.trim().slice(0, maxLen);
}

function sanitizeId(raw: string): string {
  const cleaned = raw.replace(/[^a-zA-Z0-9_-]/g, '-').slice(0, 64);
  return cleaned || `item-${Date.now()}`;
}

export async function checkIsAdminUser(uid: string | undefined, email: string | null | undefined, emailVerified: boolean | undefined): Promise<boolean> {
  if (!uid || !emailVerified) return false;
  if (email && ADMIN_EMAILS.includes(email.toLowerCase())) {
    return true;
  }
  try {
    const adminSnap = await getDoc(doc(db, 'admins', uid));
    return adminSnap.exists();
  } catch {
    return false;
  }
}

export async function fetchPublicPortfolioData(): Promise<{
  profile: SiteProfileData;
  projects: ProjectItem[];
  services: ServiceItem[];
  isFromDatabase: boolean;
}> {
  let profile = DEFAULT_SITE_PROFILE;
  let projects = PROJECTS;
  let services = SERVICES;
  let isFromDatabase = false;

  try {
    const profileSnap = await getDoc(doc(db, 'site_profile', 'main'));
    if (profileSnap.exists()) {
      const d = profileSnap.data();
      profile = {
        name: String(d.name ?? DEFAULT_SITE_PROFILE.name),
        nameBn: String(d.nameBn ?? DEFAULT_SITE_PROFILE.nameBn),
        phone: String(d.phone ?? DEFAULT_SITE_PROFILE.phone),
        email: String(d.email ?? DEFAULT_SITE_PROFILE.email),
        educationBn: String(d.educationBn ?? DEFAULT_SITE_PROFILE.educationBn),
        educationEn: String(d.educationEn ?? DEFAULT_SITE_PROFILE.educationEn),
        heroHeadlineBn: String(d.heroHeadlineBn ?? DEFAULT_SITE_PROFILE.heroHeadlineBn),
        heroHeadlineEn: String(d.heroHeadlineEn ?? DEFAULT_SITE_PROFILE.heroHeadlineEn),
        heroLeadBn: String(d.heroLeadBn ?? DEFAULT_SITE_PROFILE.heroLeadBn),
        heroLeadEn: String(d.heroLeadEn ?? DEFAULT_SITE_PROFILE.heroLeadEn),
        experienceYears: Number(d.experienceYears ?? DEFAULT_SITE_PROFILE.experienceYears),
        completedProjects: Number(d.completedProjects ?? DEFAULT_SITE_PROFILE.completedProjects),
        onTimeRate: Number(d.onTimeRate ?? DEFAULT_SITE_PROFILE.onTimeRate),
      };
      isFromDatabase = true;
    }
  } catch (error) {
    console.warn('Site profile read fallback:', error);
  }

  try {
    const projectsSnap = await getDocs(
      query(collection(db, 'projects'), orderBy('createdAt', 'desc'), limit(30))
    );
    if (!projectsSnap.empty) {
      projects = projectsSnap.docs.map((docSnap) => {
        const d = docSnap.data();
        const cat = (d.category as Exclude<ProjectCategory, 'all'>) || 'residential';
        const catLabels: Record<Exclude<ProjectCategory, 'all'>, { bn: string; en: string }> = {
          residential: { bn: 'আবাসিক ভবন', en: 'Residential' },
          commercial: { bn: 'বাণিজ্যিক ভবন', en: 'Commercial' },
          cad: { bn: 'ক্যাড ও এস্টিমেট', en: 'CAD & Estimation' },
        };
        return {
          id: docSnap.id,
          code: String(d.code ?? 'PRJ-01'),
          category: cat,
          categoryLabel: catLabels[cat] ?? catLabels.residential,
          blueprintVariant: d.blueprintVariant || 'floorplan',
          featured: Boolean(d.featured),
          title: { bn: String(d.titleBn ?? ''), en: String(d.titleEn ?? '') },
          location: { bn: String(d.locationBn ?? ''), en: String(d.locationEn ?? '') },
          area: String(d.area ?? ''),
          year: String(d.year ?? '2025'),
          duration: { bn: String(d.durationBn ?? ''), en: String(d.durationEn ?? '') },
          summary: { bn: String(d.summaryBn ?? ''), en: String(d.summaryEn ?? '') },
          challenge: { bn: String(d.challengeBn ?? ''), en: String(d.challengeEn ?? '') },
          solution: { bn: String(d.solutionBn ?? ''), en: String(d.solutionEn ?? '') },
          specs: [
            {
              label: { bn: String(d.spec1LabelBn ?? 'মোট আয়তন'), en: String(d.spec1LabelEn ?? 'Built-Up Area') },
              value: String(d.spec1Value ?? ''),
            },
            {
              label: { bn: String(d.spec2LabelBn ?? 'স্ট্রাকচার'), en: String(d.spec2LabelEn ?? 'Structure') },
              value: String(d.spec2Value ?? ''),
            },
          ],
          deliverables: {
            bn: Array.isArray(d.deliverablesBn) ? d.deliverablesBn.map(String) : ['২ডি ক্যাড প্ল্যান'],
            en: Array.isArray(d.deliverablesEn) ? d.deliverablesEn.map(String) : ['2D CAD Plan'],
          },
        } satisfies ProjectItem;
      });
      isFromDatabase = true;
    }
  } catch (error) {
    console.warn('Projects read fallback:', error);
  }

  try {
    const servicesSnap = await getDocs(
      query(collection(db, 'services'), orderBy('sortOrder', 'asc'), limit(20))
    );
    if (!servicesSnap.empty) {
      services = servicesSnap.docs.map((docSnap) => {
        const d = docSnap.data();
        return {
          id: docSnap.id,
          index: String(d.indexLabel ?? '01.'),
          blueprintType: d.blueprintType || 'cad',
          title: { bn: String(d.titleBn ?? ''), en: String(d.titleEn ?? '') },
          subtitle: { bn: String(d.subtitleBn ?? ''), en: String(d.subtitleEn ?? '') },
          description: { bn: String(d.descriptionBn ?? ''), en: String(d.descriptionEn ?? '') },
          deliverables: {
            bn: Array.isArray(d.deliverablesBn) ? d.deliverablesBn.map(String) : ['ড্রয়িং ও কনসালটেন্সি'],
            en: Array.isArray(d.deliverablesEn) ? d.deliverablesEn.map(String) : ['Drafting & Consulting'],
          },
          turnaround: { bn: String(d.turnaroundBn ?? ''), en: String(d.turnaroundEn ?? '') },
        } satisfies ServiceItem;
      });
      isFromDatabase = true;
    }
  } catch (error) {
    console.warn('Services read fallback:', error);
  }

  return { profile, projects, services, isFromDatabase };
}

export async function submitClientInquiry(input: {
  clientName: string;
  clientContact: string;
  buildingType: 'residential' | 'commercial' | 'renovation' | 'boq_only';
  areaSqFt: number;
  selectedScopes: string[];
  estimatedTurnaround: string;
  projectMessage: string;
}): Promise<string> {
  const newDocRef = doc(collection(db, 'inquiries'));
  const payload = {
    clientName: clampString(input.clientName, 120),
    clientContact: clampString(input.clientContact, 160),
    buildingType: input.buildingType,
    areaSqFt: Math.max(100, Math.min(100000, Number(input.areaSqFt) || 1000)),
    selectedScopes: input.selectedScopes.slice(0, 6).map((s) => clampString(s, 60)),
    estimatedTurnaround: clampString(input.estimatedTurnaround, 60),
    projectMessage: clampString(input.projectMessage, 1200),
    status: 'new' as const,
    adminNotes: '',
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  try {
    await setDoc(newDocRef, payload);
    return newDocRef.id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `inquiries/${newDocRef.id}`);
  }
}

export async function fetchInquiriesForAdmin(): Promise<InquiryRecord[]> {
  if (!auth.currentUser) return [];
  const path = 'inquiries';
  try {
    const q = query(collection(db, path), orderBy('createdAt', 'desc'), limit(100));
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      const createdTs = data.createdAt instanceof Timestamp ? data.createdAt.toMillis() : Date.now();
      return {
        id: d.id,
        clientName: String(data.clientName ?? ''),
        clientContact: String(data.clientContact ?? ''),
        buildingType: data.buildingType || 'residential',
        areaSqFt: Number(data.areaSqFt ?? 0),
        selectedScopes: Array.isArray(data.selectedScopes) ? data.selectedScopes.map(String) : [],
        estimatedTurnaround: String(data.estimatedTurnaround ?? ''),
        projectMessage: String(data.projectMessage ?? ''),
        status: (data.status as InquiryStatus) || 'new',
        adminNotes: String(data.adminNotes ?? ''),
        createdAtMs: createdTs,
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function updateInquiryStatus(
  inquiryId: string,
  status: InquiryStatus,
  adminNotes: string
): Promise<void> {
  const path = `inquiries/${inquiryId}`;
  try {
    await updateDoc(doc(db, 'inquiries', inquiryId), {
      status,
      adminNotes: clampString(adminNotes, 1000),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteInquiry(inquiryId: string): Promise<void> {
  const path = `inquiries/${inquiryId}`;
  try {
    await deleteDoc(doc(db, 'inquiries', inquiryId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function saveSiteProfile(profile: SiteProfileData): Promise<void> {
  const path = 'site_profile/main';
  try {
    await setDoc(doc(db, 'site_profile', 'main'), {
      name: clampString(profile.name, 100),
      nameBn: clampString(profile.nameBn, 120),
      phone: clampString(profile.phone, 30),
      email: clampString(profile.email, 160),
      educationBn: clampString(profile.educationBn, 200),
      educationEn: clampString(profile.educationEn, 200),
      heroHeadlineBn: clampString(profile.heroHeadlineBn, 220),
      heroHeadlineEn: clampString(profile.heroHeadlineEn, 220),
      heroLeadBn: clampString(profile.heroLeadBn, 700),
      heroLeadEn: clampString(profile.heroLeadEn, 700),
      experienceYears: Math.max(0, Math.min(99, Number(profile.experienceYears) || 0)),
      completedProjects: Math.max(0, Math.min(9999, Number(profile.completedProjects) || 0)),
      onTimeRate: Math.max(0, Math.min(100, Number(profile.onTimeRate) || 0)),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export interface ProjectInput {
  code: string;
  category: 'residential' | 'commercial' | 'cad';
  blueprintVariant: 'floorplan' | 'elevation' | 'foundation' | 'commercial' | 'rebar';
  titleBn: string;
  titleEn: string;
  locationBn: string;
  locationEn: string;
  area: string;
  year: string;
  durationBn: string;
  durationEn: string;
  summaryBn: string;
  summaryEn: string;
  challengeBn: string;
  challengeEn: string;
  solutionBn: string;
  solutionEn: string;
  spec1LabelBn: string;
  spec1LabelEn: string;
  spec1Value: string;
  spec2LabelBn: string;
  spec2LabelEn: string;
  spec2Value: string;
  deliverablesBn: string[];
  deliverablesEn: string[];
  featured: boolean;
}

export async function saveProject(projectId: string | null, input: ProjectInput): Promise<string> {
  const targetId = projectId ? sanitizeId(projectId) : sanitizeId(input.code || `prj-${Date.now()}`);
  const path = `projects/${targetId}`;
  const docRef = doc(db, 'projects', targetId);

  const sanitizedDeliverablesBn = input.deliverablesBn.filter((s) => s.trim()).slice(0, 6);
  const sanitizedDeliverablesEn = input.deliverablesEn.filter((s) => s.trim()).slice(0, 6);

  const basePayload = {
    code: clampString(input.code.replace(/[^A-Za-z0-9_-]/g, ''), 24) || 'PRJ-NEW',
    category: input.category,
    blueprintVariant: input.blueprintVariant,
    titleBn: clampString(input.titleBn, 200),
    titleEn: clampString(input.titleEn, 200),
    locationBn: clampString(input.locationBn, 120),
    locationEn: clampString(input.locationEn, 120),
    area: clampString(input.area, 60),
    year: clampString(input.year, 12),
    durationBn: clampString(input.durationBn, 120),
    durationEn: clampString(input.durationEn, 120),
    summaryBn: clampString(input.summaryBn, 500),
    summaryEn: clampString(input.summaryEn, 500),
    challengeBn: clampString(input.challengeBn, 600),
    challengeEn: clampString(input.challengeEn, 600),
    solutionBn: clampString(input.solutionBn, 600),
    solutionEn: clampString(input.solutionEn, 600),
    spec1LabelBn: clampString(input.spec1LabelBn, 80),
    spec1LabelEn: clampString(input.spec1LabelEn, 80),
    spec1Value: clampString(input.spec1Value, 80),
    spec2LabelBn: clampString(input.spec2LabelBn, 80),
    spec2LabelEn: clampString(input.spec2LabelEn, 80),
    spec2Value: clampString(input.spec2Value, 80),
    deliverablesBn: sanitizedDeliverablesBn.length ? sanitizedDeliverablesBn : ['২ডি ক্যাড প্ল্যান'],
    deliverablesEn: sanitizedDeliverablesEn.length ? sanitizedDeliverablesEn : ['2D CAD Plan'],
    featured: Boolean(input.featured),
    updatedAt: serverTimestamp(),
  };

  try {
    const existingSnap = await getDoc(docRef);
    if (existingSnap.exists()) {
      await updateDoc(docRef, basePayload);
    } else {
      await setDoc(docRef, {
        ...basePayload,
        createdAt: serverTimestamp(),
      });
    }
    return targetId;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function deleteProject(projectId: string): Promise<void> {
  const path = `projects/${projectId}`;
  try {
    await deleteDoc(doc(db, 'projects', projectId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export interface ServiceInput {
  indexLabel: string;
  blueprintType: 'cad' | 'boq' | 'site' | 'elevation';
  titleBn: string;
  titleEn: string;
  subtitleBn: string;
  subtitleEn: string;
  descriptionBn: string;
  descriptionEn: string;
  deliverablesBn: string[];
  deliverablesEn: string[];
  turnaroundBn: string;
  turnaroundEn: string;
  sortOrder: number;
}

export async function saveService(serviceId: string | null, input: ServiceInput): Promise<string> {
  const targetId = serviceId ? sanitizeId(serviceId) : `srv-${Date.now()}`;
  const path = `services/${targetId}`;
  const docRef = doc(db, 'services', targetId);

  const sanitizedBn = input.deliverablesBn.filter((s) => s.trim()).slice(0, 6);
  const sanitizedEn = input.deliverablesEn.filter((s) => s.trim()).slice(0, 6);

  const basePayload = {
    indexLabel: clampString(input.indexLabel, 12) || '01.',
    blueprintType: input.blueprintType,
    titleBn: clampString(input.titleBn, 180),
    titleEn: clampString(input.titleEn, 180),
    subtitleBn: clampString(input.subtitleBn, 200),
    subtitleEn: clampString(input.subtitleEn, 200),
    descriptionBn: clampString(input.descriptionBn, 600),
    descriptionEn: clampString(input.descriptionEn, 600),
    deliverablesBn: sanitizedBn.length ? sanitizedBn : ['ড্রয়িং ও কনসালটেন্সি'],
    deliverablesEn: sanitizedEn.length ? sanitizedEn : ['Drafting & Consulting'],
    turnaroundBn: clampString(input.turnaroundBn, 80),
    turnaroundEn: clampString(input.turnaroundEn, 80),
    sortOrder: Math.max(0, Math.min(100, Number(input.sortOrder) || 1)),
    updatedAt: serverTimestamp(),
  };

  try {
    const existingSnap = await getDoc(docRef);
    if (existingSnap.exists()) {
      await updateDoc(docRef, basePayload);
    } else {
      await setDoc(docRef, {
        ...basePayload,
        createdAt: serverTimestamp(),
      });
    }
    return targetId;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function deleteService(serviceId: string): Promise<void> {
  const path = `services/${serviceId}`;
  try {
    await deleteDoc(doc(db, 'services', serviceId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function seedDefaultPortfolioToFirestore(): Promise<void> {
  try {
    const batch = writeBatch(db);

    batch.set(doc(db, 'site_profile', 'main'), {
      ...DEFAULT_SITE_PROFILE,
      updatedAt: serverTimestamp(),
    });

    PROJECTS.forEach((p) => {
      batch.set(doc(db, 'projects', p.id), {
        code: p.code,
        category: p.category,
        blueprintVariant: p.blueprintVariant,
        titleBn: p.title.bn,
        titleEn: p.title.en,
        locationBn: p.location.bn,
        locationEn: p.location.en,
        area: p.area,
        year: p.year,
        durationBn: p.duration.bn,
        durationEn: p.duration.en,
        summaryBn: p.summary.bn,
        summaryEn: p.summary.en,
        challengeBn: p.challenge.bn,
        challengeEn: p.challenge.en,
        solutionBn: p.solution.bn,
        solutionEn: p.solution.en,
        spec1LabelBn: p.specs[0]?.label.bn ?? 'মোট আয়তন',
        spec1LabelEn: p.specs[0]?.label.en ?? 'Built-Up Area',
        spec1Value: p.specs[0]?.value ?? p.area,
        spec2LabelBn: p.specs[1]?.label.bn ?? 'স্ট্রাকচারাল সিস্টেম',
        spec2LabelEn: p.specs[1]?.label.en ?? 'Structural System',
        spec2Value: p.specs[1]?.value ?? 'RCC Frame',
        deliverablesBn: p.deliverables.bn.slice(0, 6),
        deliverablesEn: p.deliverables.en.slice(0, 6),
        featured: Boolean(p.featured),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    });

    SERVICES.forEach((s, idx) => {
      batch.set(doc(db, 'services', s.id), {
        indexLabel: s.index,
        blueprintType: s.blueprintType,
        titleBn: s.title.bn,
        titleEn: s.title.en,
        subtitleBn: s.subtitle.bn,
        subtitleEn: s.subtitle.en,
        descriptionBn: s.description.bn,
        descriptionEn: s.description.en,
        deliverablesBn: s.deliverables.bn.slice(0, 6),
        deliverablesEn: s.deliverables.en.slice(0, 6),
        turnaroundBn: s.turnaround.bn,
        turnaroundEn: s.turnaround.en,
        sortOrder: idx + 1,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    });

    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'batch_seed');
  }
}
