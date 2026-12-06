import { FormEvent, useEffect, useMemo, useState } from 'react';
import { Check, Copy, Mail, Phone, Send } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { Lang, UI_COPY } from '../data/portfolioData';
import { SiteProfileData, submitClientInquiry } from '../services/portfolioFirestore';

interface EstimatorContactSectionProps {
  lang: Lang;
  profile: SiteProfileData;
  selectedServiceFromGrid: string | null;
  prefilledNote: string;
}

type BuildingType = 'residential' | 'commercial' | 'renovation' | 'boq_only';

export function EstimatorContactSection({
  lang,
  profile,
  selectedServiceFromGrid,
  prefilledNote,
}: EstimatorContactSectionProps) {
  const [buildingType, setBuildingType] = useState<BuildingType>('residential');
  const [areaSqFt, setAreaSqFt] = useState<number>(2200);
  const [selectedScopes, setSelectedScopes] = useState<string[]>([
    'cad-drafting',
    'boq-estimation',
  ]);

  const [clientName, setClientName] = useState('');
  const [clientContact, setClientContact] = useState('');
  const [projectMessage, setProjectMessage] = useState('');
  const [copiedField, setCopiedField] = useState<'phone' | 'email' | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submittedBrief, setSubmittedBrief] = useState<{
    refCode: string;
    summary: string;
  } | null>(null);

  useEffect(() => {
    if (selectedServiceFromGrid) {
      setSelectedScopes((prev) =>
        prev.includes(selectedServiceFromGrid) ? prev : [...prev, selectedServiceFromGrid]
      );
    }
  }, [selectedServiceFromGrid]);

  useEffect(() => {
    if (prefilledNote) {
      setProjectMessage(prefilledNote);
    }
  }, [prefilledNote]);

  const toggleScope = (scopeId: string) => {
    setSelectedScopes((prev) => {
      if (prev.includes(scopeId)) {
        return prev.length > 1 ? prev.filter((id) => id !== scopeId) : prev;
      }
      return [...prev, scopeId];
    });
  };

  const estimation = useMemo(() => {
    const baseDays =
      buildingType === 'commercial'
        ? 8
        : buildingType === 'residential'
        ? 6
        : buildingType === 'renovation'
        ? 5
        : 3;

    const areaFactor = Math.ceil(areaSqFt / 1200);
    const scopeDays = selectedScopes.length * 2;
    const minDays = baseDays + areaFactor + scopeDays - 2;
    const maxDays = minDays + 4;
    const sheetsCount =
      (selectedScopes.includes('cad-drafting') ? 6 : 0) +
      (selectedScopes.includes('boq-estimation') ? 3 : 0) +
      (selectedScopes.includes('elevation-planning') ? 2 : 0) +
      (selectedScopes.includes('site-supervision') ? 2 : 0);

    return { minDays, maxDays, sheetsCount };
  }, [buildingType, areaSqFt, selectedScopes]);

  const buildingOptions: { id: BuildingType; label: { bn: string; en: string } }[] = [
    { id: 'residential', label: { bn: 'আবাসিক ভবন', en: 'Residential' } },
    { id: 'commercial', label: { bn: 'বাণিজ্যিক', en: 'Commercial' } },
    { id: 'renovation', label: { bn: 'রেনোভেশন', en: 'Renovation' } },
    { id: 'boq_only', label: { bn: 'শুধু বিওকিউ', en: 'BOQ Only' } },
  ];

  const scopeOptions: { id: string; label: { bn: string; en: string } }[] = [
    { id: 'cad-drafting', label: { bn: '২ডি ক্যাড ও স্ট্রাকচারাল', en: '2D CAD & Structural' } },
    { id: 'boq-estimation', label: { bn: 'বিওকিউ ও রড হিসাব', en: 'BOQ & Rebar BBS' } },
    { id: 'site-supervision', label: { bn: 'সাইট সুপারভিশন', en: 'Site Supervision' } },
    { id: 'elevation-planning', label: { bn: '৩ডি এলিভেশন', en: '3D Elevation' } },
  ];

  const handleCopy = async (value: string, field: 'phone' | 'email') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 1800);
    } catch {
      setCopiedField(null);
    }
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `Civil Engineering Inquiry (${buildingType.toUpperCase()} · ${areaSqFt} sq ft)`
    );
    const body = encodeURIComponent(
      [
        `Client Name: ${clientName || 'Not specified'}`,
        `Client Contact: ${clientContact || 'Not specified'}`,
        `Building Type: ${buildingType}`,
        `Approximate Area: ${areaSqFt} sq ft`,
        `Selected Services: ${selectedScopes.join(', ')}`,
        `Estimated Turnaround: ${estimation.minDays}-${estimation.maxDays} Business Days`,
        '',
        `Project Notes:`,
        projectMessage || 'Looking to discuss drawings and cost estimation.',
      ].join('\n')
    );
    return `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmitBrief = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitError('');

    if (clientName.trim().length < 2 || clientContact.trim().length < 5) {
      setSubmitError(
        lang === 'bn'
          ? 'অনুগ্রহ করে সঠিক নাম এবং ফোন বা ইমেইল লিখুন।'
          : 'Please enter a valid name and contact number/email.'
      );
      return;
    }

    setSubmitting(true);
    try {
      const docId = await submitClientInquiry({
        clientName,
        clientContact,
        buildingType,
        areaSqFt,
        selectedScopes,
        estimatedTurnaround: `${estimation.minDays}-${estimation.maxDays} Days`,
        projectMessage,
      });

      setSubmittedBrief({
        refCode: `INQ-${docId.slice(0, 6).toUpperCase()}`,
        summary: `${areaSqFt} sq ft · ${estimation.minDays}–${estimation.maxDays} ${
          lang === 'bn' ? 'কার্যদিবস' : 'days'
        }`,
      });
    } catch (err) {
      console.error(err);
      setSubmitError(
        lang === 'bn'
          ? 'বার্তা সংরক্ষণ করতে সমস্যা হয়েছে। অনুগ্রহ করে সরাসরি ইমেইল বা কল করুন।'
          : 'Could not save inquiry right now. Please try emailing or calling directly.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-16 lg:py-24 bg-[#F8F9FA] border-b border-slate-200">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl mb-12"
        >
          <p className="text-xs sm:text-sm font-medium text-[#2563EB] mb-2">
            {UI_COPY.estimatorSection.kicker[lang]}
          </p>
          <h2
            className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-slate-950 mb-4"
            style={{ textWrap: 'balance' }}
          >
            {UI_COPY.estimatorSection.title[lang]}
          </h2>
          <p className="text-base text-slate-600 leading-relaxed">
            {UI_COPY.estimatorSection.subtitle[lang]}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left 7 Cols: Interactive Scope & Turnaround Estimator */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col justify-between space-y-6"
          >
            <div className="space-y-6">
              <div>
                <div className="text-sm font-semibold text-slate-900 mb-3">
                  {lang === 'bn' ? '০১. প্রজেক্টের ধরন নির্বাচন করুন' : '01. Select Building Type'}
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {buildingOptions.map((opt) => {
                    const active = buildingType === opt.id;
                    return (
                      <motion.button
                        key={opt.id}
                        type="button"
                        whileTap={{ scale: 0.96 }}
                        onClick={() => setBuildingType(opt.id)}
                        className={`relative px-3 py-2.5 min-h-[42px] text-xs sm:text-sm font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          active
                            ? 'text-white border-[#0F172A]'
                            : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="estimator-building-pill"
                            transition={{ type: 'spring', stiffness: 450, damping: 34 }}
                            className="absolute inset-0 bg-[#0F172A] rounded-lg"
                          />
                        )}
                        <span className="relative z-10">{opt.label[lang]}</span>
                      </motion.button>
                    );
                  })}
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between gap-4 mb-2">
                  <label htmlFor="area-slider" className="text-sm font-semibold text-slate-900">
                    {lang === 'bn' ? '০২. ফ্লোরের আনুমানিক আয়তন' : '02. Approximate Floor Area'}
                  </label>
                  <span className="font-mono-tabular text-sm font-bold text-[#2563EB]">
                    {areaSqFt.toLocaleString()} sq ft
                  </span>
                </div>
                <input
                  id="area-slider"
                  type="range"
                  min={800}
                  max={8000}
                  step={100}
                  value={areaSqFt}
                  onChange={(e) => setAreaSqFt(Number(e.target.value))}
                  className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#2563EB]"
                />
                <div className="flex justify-between text-xs font-mono-tabular text-slate-400 mt-1.5">
                  <span>800 sq ft</span>
                  <span>4,400 sq ft</span>
                  <span>8,000 sq ft</span>
                </div>
              </div>

              <div>
                <div className="text-sm font-semibold text-slate-900 mb-3">
                  {lang === 'bn' ? '০৩. প্রয়োজনীয় সেবাসমূহ' : '03. Required Engineering Scopes'}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {scopeOptions.map((scope) => {
                    const active = selectedScopes.includes(scope.id);
                    return (
                      <motion.button
                        key={scope.id}
                        type="button"
                        whileTap={{ scale: 0.97 }}
                        onClick={() => toggleScope(scope.id)}
                        className={`flex items-center justify-between px-4 py-2.5 min-h-[44px] text-sm font-medium rounded-lg border transition-colors cursor-pointer ${
                          active
                            ? 'bg-blue-50/80 border-[#2563EB] text-slate-950'
                            : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                        }`}
                      >
                        <span className="truncate">{scope.label[lang]}</span>
                        <span
                          className={`w-5 h-5 rounded flex items-center justify-center shrink-0 transition-colors ${
                            active ? 'bg-[#2563EB] text-white' : 'border border-slate-300'
                          }`}
                        >
                          {active && <Check className="w-3.5 h-3.5" />}
                        </span>
                      </motion.button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Live Estimator Readout Strip with animated number updates */}
            <div className="grid grid-cols-2 gap-4 p-4 sm:p-5 bg-slate-950 text-white rounded-xl">
              <div>
                <div className="text-xs text-slate-400">
                  {lang === 'bn' ? 'সম্ভাব্য ডেলিভারি সময়' : 'Estimated Turnaround'}
                </div>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`${estimation.minDays}-${estimation.maxDays}`}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.16 }}
                    className="font-display font-mono-tabular text-xl sm:text-2xl font-bold text-white mt-1"
                  >
                    {estimation.minDays}–{estimation.maxDays}{' '}
                    <span className="text-sm font-normal text-slate-300">
                      {lang === 'bn' ? 'কার্যদিবস' : 'Days'}
                    </span>
                  </motion.div>
                </AnimatePresence>
              </div>
              <div className="border-l border-slate-800 pl-4">
                <div className="text-xs text-slate-400">
                  {lang === 'bn' ? 'ডেলিভারেবল ড্রয়িং ও শিট' : 'Deliverable Sheet Package'}
                </div>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={estimation.sheetsCount}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.16 }}
                    className="font-display font-mono-tabular text-xl sm:text-2xl font-bold text-blue-400 mt-1"
                  >
                    {estimation.sheetsCount}+{' '}
                    <span className="text-sm font-normal text-slate-300">
                      {lang === 'bn' ? 'ক্যাড / বিওকিউ শিট' : 'CAD / BOQ Sheets'}
                    </span>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </motion.div>

          {/* Right 5 Cols: Direct Contact & Project Brief Form */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col justify-between space-y-6"
          >
            {/* Direct Contact Channels */}
            <div className="space-y-3 pb-6 border-b border-slate-200">
              <div className="text-sm font-semibold text-slate-900">
                {lang === 'bn' ? 'সরাসরি যোগাযোগ করুন' : 'Direct Engineering Desk'}
              </div>

              <div className="flex items-center justify-between gap-3 p-3 rounded-xl bg-slate-50 border border-slate-200">
                <a
                  href={`tel:${profile.phone}`}
                  className="flex items-center gap-3 text-sm font-mono-tabular font-semibold text-slate-900 hover:text-[#2563EB] transition-colors min-w-0"
                >
                  <Phone className="w-4 h-4 text-[#2563EB] shrink-0" />
                  <span className="truncate">{profile.phone}</span>
                </a>
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.94 }}
                  onClick={() => handleCopy(profile.phone, 'phone')}
                  aria-label="Copy phone number"
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-md hover:bg-slate-100 transition-colors cursor-pointer shrink-0"
                >
                  {copiedField === 'phone' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span>{lang === 'bn' ? 'কপি হয়েছে' : 'Copied'}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>{lang === 'bn' ? 'কপি' : 'Copy'}</span>
                    </>
                  )}
                </motion.button>
              </div>

              <div className="flex items-center justify-between gap-3 p-3 rounded-xl bg-slate-50 border border-slate-200">
                <a
                  href={`mailto:${profile.email}`}
                  className="flex items-center gap-3 text-sm font-medium text-slate-900 hover:text-[#2563EB] transition-colors min-w-0"
                >
                  <Mail className="w-4 h-4 text-[#2563EB] shrink-0" />
                  <span className="truncate">{profile.email}</span>
                </a>
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.94 }}
                  onClick={() => handleCopy(profile.email, 'email')}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-md hover:bg-slate-100 transition-colors cursor-pointer shrink-0"
                >
                  {copiedField === 'email' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span>{lang === 'bn' ? 'কপি হয়েছে' : 'Copied'}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>{lang === 'bn' ? 'কপি' : 'Copy'}</span>
                    </>
                  )}
                </motion.button>
              </div>
            </div>

            {/* Project Brief Form */}
            <AnimatePresence mode="wait">
              {submittedBrief ? (
                <motion.div
                  key="submitted"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-4"
                >
                  <div className="text-xs font-mono-tabular text-[#2563EB] font-semibold">
                    {submittedBrief.refCode} · {submittedBrief.summary}
                  </div>
                  <h3 className="font-display text-lg font-bold text-slate-950">
                    {lang === 'bn'
                      ? 'আপনার ইনকোয়ারি ডেটাবেসে সংরক্ষিত হয়েছে'
                      : 'Inquiry Saved to Our Desk'}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {lang === 'bn'
                      ? `ধন্যবাদ! আপনার বার্তাটি অ্যাডমিন ড্যাশবোর্ডে সংরক্ষিত হয়েছে। জরুরি প্রয়োজনে ${profile.phone} নম্বরে কল করুন।`
                      : `Thank you! Your brief is logged for Rayan’s review. You can also send a copy via email or call ${profile.phone}.`}
                  </p>
                  <div className="flex flex-wrap gap-3 pt-2">
                    <a
                      href={buildMailtoHref()}
                      className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[42px] text-sm font-semibold text-white bg-[#2563EB] hover:bg-blue-700 rounded-lg transition-colors"
                    >
                      <Mail className="w-4 h-4" />
                      <span>{lang === 'bn' ? 'ইমেইল কপি পাঠান' : 'Send Email Copy'}</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmittedBrief(null);
                        setClientName('');
                        setClientContact('');
                        setProjectMessage('');
                      }}
                      className="px-4 py-2.5 min-h-[42px] text-sm font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-100 cursor-pointer"
                    >
                      {lang === 'bn' ? 'নতুন বার্তা' : 'New Inquiry'}
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmitBrief}
                  className="space-y-4"
                >
                  {submitError && (
                    <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700">
                      {submitError}
                    </div>
                  )}

                  <div>
                    <label htmlFor="client-name" className="block text-xs font-medium text-slate-700 mb-1.5">
                      {lang === 'bn' ? 'আপনার নাম' : 'Your Name'}
                    </label>
                    <input
                      id="client-name"
                      type="text"
                      required
                      maxLength={120}
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      placeholder={lang === 'bn' ? 'যেমন: করিম আহমেদ' : 'e.g. Karim Ahmed'}
                      className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:border-[#2563EB] focus:bg-white transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="client-contact" className="block text-xs font-medium text-slate-700 mb-1.5">
                      {lang === 'bn' ? 'আপনার ফোন নম্বর বা ইমেইল' : 'Phone Number or Email'}
                    </label>
                    <input
                      id="client-contact"
                      type="text"
                      required
                      maxLength={160}
                      value={clientContact}
                      onChange={(e) => setClientContact(e.target.value)}
                      placeholder="01XXXXXXXXX"
                      className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:border-[#2563EB] focus:bg-white transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="project-notes" className="block text-xs font-medium text-slate-700 mb-1.5">
                      {lang === 'bn' ? 'প্রজেক্টের বিবরণ (অবস্থান / তলা সংখ্যা)' : 'Project Notes (Location / Stories)'}
                    </label>
                    <textarea
                      id="project-notes"
                      rows={3}
                      maxLength={1200}
                      value={projectMessage}
                      onChange={(e) => setProjectMessage(e.target.value)}
                      placeholder={
                        lang === 'bn'
                          ? 'যেমন: ৫ কাঠা জমিতে ৪ তলা বাড়ির প্ল্যান ও এস্টিমেট...'
                          : 'e.g. G+4 residential building plan & BOQ estimation...'
                      }
                      className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:border-[#2563EB] focus:bg-white transition-colors resize-none"
                    />
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <motion.button
                      type="submit"
                      disabled={submitting}
                      whileTap={{ scale: 0.97 }}
                      className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[44px] text-sm font-semibold text-white bg-[#2563EB] hover:bg-blue-700 rounded-lg transition-colors whitespace-nowrap cursor-pointer disabled:opacity-60"
                    >
                      <Send className="w-4 h-4" />
                      <span>
                        {submitting
                          ? lang === 'bn'
                            ? 'পাঠানো হচ্ছে...'
                            : 'Submitting...'
                          : lang === 'bn'
                          ? 'প্রজেক্ট ইনকোয়ারি পাঠান'
                          : 'Send Project Inquiry'}
                      </span>
                    </motion.button>

                    <a
                      href={buildMailtoHref()}
                      className="inline-flex items-center justify-center px-4 py-2.5 min-h-[44px] text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap"
                    >
                      {lang === 'bn' ? 'সরাসরি ইমেইল' : 'Direct Email'}
                    </a>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
