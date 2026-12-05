import { useState, useEffect, lazy, Suspense } from 'react';
import Header from './Header';
import Footer from './Footer';
import RankPredictor from './RankPredictor';
import Faq from './common/Faq';

const CampusExplorer = lazy(() => import('./CampusExplorer'));
const PriorityGenerator = lazy(() => import('./PriorityGenerator'));
const CBTCalculator = lazy(() => import('./CBTCalculator'));
const ScoreEstimator = lazy(() => import('./ScoreEstimator'));
const AdmissionGuide = lazy(() => import('./AdmissionGuide'));
const FacultyCompare = lazy(() => import('./FacultyCompare'));
const AffiliatedColleges = lazy(() => import('./AffiliatedColleges'));
const FinancialsBreakdown = lazy(() => import('./FinancialsBreakdown'));
const SyllabusExplorer = lazy(() => import('./SyllabusExplorer'));

export type TabId = 
  | 'predictor'
  | 'profile'
  | 'calculator'
  | 'estimator'
  | 'campuses'
  | 'affiliated'
  | 'compare'
  | 'priority'
  | 'guide'
  | 'financials'
  | 'syllabus';

const SITE_ORIGIN = 'https://ioe-admission.dipeshsapkota7.com.np';

const TAB_PATHS: Record<TabId, string> = {
  predictor: '/predictor/',
  profile: '/profile/',
  calculator: '/calculator/',
  estimator: '/estimator/',
  campuses: '/campuses/',
  affiliated: '/affiliated/',
  compare: '/compare/',
  priority: '/priority/',
  guide: '/guide/',
  financials: '/financials/',
  syllabus: '/syllabus/'
};

const TAB_SEO: Record<TabId, [string, string]> = {
  predictor: ['IOE Predictor — TU Entrance Rank & Cutoff Intelligence', 'Calculate your TU IOE admission chances across Pulchowk, Thapathali, WRC, and ERC using verified historical closing ranks. Free rank predictor for IOE entrance.'],
  profile: ['Dipesh Sapkota — Creator of IOE Admission Hub', 'Dipesh Sapkota is a Computer Engineering student at IOE Thapathali Campus and the creator of IOE Admission Hub and IOE Predictor, building open-access engineering tools for students in Nepal.'],
  calculator: ['IOE CBT Marks Calculator & Question Pattern (140 Full Marks) | IOE Admission Hub', 'Calculate IOE CBT marks, duration, 40% pass threshold, and exact 10% negative-marking penalty rules on IOE Admission Hub.'],
  estimator: ['IOE Score-to-Rank Estimator & Merit Curves | IOE Admission Hub', 'Estimate historical IOE entrance merit-rank brackets from raw CBT exam scores using benchmark percentile curves on IOE Admission Hub.'],
  campuses: ['IOE Constituent Campuses & 2,040 Seat Matrix | IOE Admission Hub', 'IOE constituent campus profiles, programs, facilities, and 2,040 seat matrix capacities for Pulchowk, Thapathali, WRC, ERC, and Chitwan.'],
  affiliated: ['TU-Affiliated Engineering Colleges Directory & Fees | IOE Admission Hub', 'Comprehensive reference directory and fee comparisons for 10 TU-affiliated private engineering colleges in Nepal.'],
  compare: ['Compare IOE Engineering Disciplines & Career Scope | IOE Admission Hub', 'Compare IOE engineering discipline focus areas, curriculum overlap, and industry career directions on IOE Admission Hub.'],
  priority: ['IOE Priority Form Optimizer & Counseling Strategy | IOE Admission Hub', 'Build an algorithmic Reach, Target, and Safety IOE counseling preference sequence using historical cutoff data on IOE Admission Hub.'],
  guide: ['IOE Admission Guide & Counseling Handbook (2084/085) | IOE Admission Hub', 'Comprehensive IOE counseling handbook: merit-list rounds, auto-upgrade rules, physical document verification, and affirmative action quotas.'],
  financials: ['IOE Fee Structure & 4-Year Tuition Cost (Regular vs Full Fee) | IOE Admission Hub', 'Compare 4-year college tuition and fee structures between IOE Regular, Full Fee, and Foreign schemes on IOE Admission Hub.'],
  syllabus: ['IOE Syllabus — Official IOE Entrance Examination Syllabus & Blueprint | IOE Admission Hub', 'Official IOE syllabus: Complete chapter-wise curriculum for Mathematics (50 marks), Physics (45 marks), Chemistry (25 marks), and English (20 marks) with CBT question blueprint.']
};

const TAB_LABELS: Record<TabId, string> = {
  predictor: 'IOE Predictor',
  profile: 'Profile',
  calculator: 'CBT Calculator',
  estimator: 'Score-to-Rank Estimator',
  campuses: 'Campuses and Seat Matrix',
  affiliated: 'Affiliated Colleges',
  compare: 'Compare Disciplines',
  priority: 'Priority Optimizer',
  guide: 'Admission Guide',
  financials: 'College Fees',
  syllabus: 'Entrance Syllabus'
};

export interface AppProps {
  initialTab?: TabId;
  isHomepage?: boolean;
}

export default function App({ initialTab = 'predictor', isHomepage = false }: AppProps) {
  const isDark = false;

  useEffect(() => {
    try {
      const root = document.documentElement;
      const themeColorMeta = document.querySelector('meta[name="theme-color"]');
      root.classList.remove('dark');
      document.body.classList.remove('dark');
      root.style.colorScheme = 'light';
      if (themeColorMeta) themeColorMeta.setAttribute('content', '#1e40af');
      localStorage.removeItem('theme');
    } catch {}
  }, []);

  const [activeTab, setActiveTab] = useState<TabId>(() => {
    if (typeof window !== 'undefined') {
      try {
        const urlParams = new URLSearchParams(window.location.search);
        const tabParam = urlParams.get('tab') as TabId;
        const validTabs: TabId[] = [
          'predictor', 'profile', 'calculator', 'estimator', 
          'campuses', 'affiliated', 'compare', 
          'priority', 
          'guide', 'financials', 'syllabus'
        ];
        if (tabParam && validTabs.includes(tabParam)) {
          return tabParam;
        }
        const pathname = window.location.pathname;
        const pathTab = (Object.entries(TAB_PATHS) as [TabId, string][]).find(
          ([, path]) => path !== '/' && pathname === path
        )?.[0];
        if (pathTab) return pathTab;
      } catch {}
    }
    return initialTab;
  });

  const [estimatorPreScore, setEstimatorPreScore] = useState('');

  // Sync tab change with URL query parameter for shareable sitelinks
  useEffect(() => {
    try {
      const url = new URL(window.location.href);
      if (activeTab === 'predictor' && url.pathname === '/') return;
      url.pathname = TAB_PATHS[activeTab] || TAB_PATHS.predictor;
      url.search = '';
      window.history.replaceState({}, '', `${url.pathname}${url.hash}`);
    } catch {}
  }, [activeTab]);

  // Scroll window to top whenever active section changes
  useEffect(() => {
    if (typeof window !== 'undefined') {
      try {
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      } catch {
        window.scrollTo(0, 0);
      }
    }
  }, [activeTab]);

  const isCurrentHomepage = activeTab === 'predictor' && (isHomepage || (typeof window !== 'undefined' && (window.location.pathname === '/' || window.location.pathname === '')));

  useEffect(() => {
    const isHp = isCurrentHomepage;
    const [tabTitle, tabDesc] = TAB_SEO[activeTab] || TAB_SEO.predictor;
    const title = isHp
      ? 'IOE Admission Hub — TU IOE Entrance Portal & Guide'
      : tabTitle;
    const description = isHp
      ? 'Central TU IOE entrance portal for Nepal. Access official IOE syllabus, 2,040 seat matrix, CBT marks calculator, fee structures, and the IOE Predictor.'
      : tabDesc;
    const tabUrl = `${SITE_ORIGIN}${isHp ? '/' : (TAB_PATHS[activeTab] || TAB_PATHS.predictor)}`;
    const setMeta = (selector: string, value: string) => {
      const element = document.querySelector(selector);
      if (element) element.setAttribute('content', value);
    };

    document.title = title;
    setMeta('meta[name="description"]', description);
    setMeta('meta[property="og:title"]', title);
    setMeta('meta[property="og:description"]', description);
    setMeta('meta[property="og:url"]', tabUrl);
    setMeta('meta[property="twitter:title"]', title);
    setMeta('meta[property="twitter:description"]', description);
    setMeta('meta[property="twitter:url"]', tabUrl);

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', tabUrl);
  }, [activeTab]);

  const handleSendToEstimator = (score: string | number) => {
    setEstimatorPreScore(String(score));
    setActiveTab('estimator');
  };

  const linkClass = 'text-ink underline underline-offset-2 decoration-ink/30 hover:decoration-ink';

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900 font-sans print:text-black">

      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      <main id="main-content" tabIndex={-1} className="w-full max-w-5xl mx-auto flex-1 px-4 sm:px-6 pt-24 sm:pt-28 pb-16 min-w-0 focus:outline-none print:p-0">
        {activeTab === 'predictor' && <RankPredictor isDark={isDark} onNavigateTab={setActiveTab} isHomepage={isCurrentHomepage} />}

        {activeTab === 'profile' && (
          <article className="animate-fadeIn max-w-2xl">
            <nav aria-label="Breadcrumb" className="mb-8 text-sm text-slate-500">
              <ol className="flex flex-wrap items-center gap-2">
                <li><a href="/" className="hover:text-slate-900 transition-colors">IOE Admission Hub</a></li>
                <li aria-hidden="true" className="text-slate-300">/</li>
                <li aria-current="page" className="text-slate-900">Dipesh Sapkota</li>
              </ol>
            </nav>

            <header className="flex flex-col sm:flex-row sm:items-center gap-5">
              <img
                src="/dipesh-sapkota-profile.webp"
                alt="Dipesh Sapkota"
                width="88"
                height="88"
                decoding="async"
                className="w-[88px] h-[88px] rounded-2xl object-cover border border-slate-200 shrink-0"
              />
              <div className="min-w-0">
                <h1 className="text-3xl sm:text-4xl font-medium text-slate-900 leading-tight tracking-[-0.015em]">Dipesh Sapkota</h1>
                <p className="mt-2 text-base text-slate-600">Computer Engineering student at IOE Thapathali Campus. Creator of IOE Predictor (IOE Admission Hub)</p>
                <p className="mt-1 text-sm text-slate-500">Kathmandu, Nepal</p>
              </div>
            </header>

            <ul className="mt-6 flex flex-wrap gap-2" aria-label="Dipesh Sapkota profiles">
              {([
                ['Website', 'https://www.dipeshsapkota7.com.np/', 'noopener noreferrer author', <><circle cx="12" cy="12" r="10" /><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" /><path d="M2 12h20" /></>],
                ['GitHub', 'https://github.com/Dszae', 'noopener noreferrer me', <><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" /><path d="M9 18c-4.51 2-5-2-7-2" /></>],
                ['LinkedIn', 'https://www.linkedin.com/in/dipeshsapkota7/', 'noopener noreferrer me', <><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></>],
                ['Instagram', 'https://instagram.com/dsz.ae', 'noopener noreferrer me', <><rect x="2" y="2" width="20" height="20" rx="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><path d="M17.5 6.5h.01" /></>],
                ['X', 'https://x.com/Dszae', 'noopener noreferrer me', <path fill="currentColor" stroke="none" d="M18.9 1.15h3.68l-8.04 9.19L24 22.85h-7.41l-5.8-7.58-6.64 7.58H.47l8.6-9.83L0 1.15h7.59l5.24 6.93zM17.61 20.64h2.04L6.49 3.24H4.3z" />]
              ] as const).map(([label, href, rel, icon]) => (
                <li key={label}>
                  <a href={href} target="_blank" rel={rel} aria-label={label} title={label} className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-slate-600 hover:text-ink hover:border-slate-400 transition-colors">
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{icon}</svg>
                  </a>
                </li>
              ))}
            </ul>

            <section className="mt-12 space-y-4 text-[15px] text-slate-700 leading-relaxed" aria-labelledby="about-heading">
              <h2 id="about-heading" className="text-lg font-medium text-slate-900">Why I built IOE Predictor</h2>
              <p>
                I'm Dipesh Sapkota, a Computer Engineering student at IOE Thapathali Campus in Kathmandu. I built and maintain IOE Predictor (also called IOE Admission Hub), a free site for students sitting the Institute of Engineering entrance exam at Tribhuvan University.
              </p>
              <p>When I was preparing for the IOE entrance myself, three things were hard to find out:</p>
              <ul className="list-disc pl-5 space-y-2 text-slate-600">
                <li>How negative marking (a 10% penalty on 1-mark and 2-mark questions) changes your final score.</li>
                <li>How past closing ranks at Pulchowk, Thapathali, WRC (Paschimanchal), ERC (Purwanchal) and Chitwan relate to entrance marks.</li>
                <li>How the upward-only auto-upgrade works during counseling, and why a badly ordered priority form can keep you out of the program you wanted.</li>
              </ul>
              <p>
                So I built the CBT score calculator, the rank predictor and the priority optimizer. This is an independent project. I write and check every cutoff table and calculation myself.
              </p>
            </section>

            <Faq
              id="profile-faq-heading"
              title="Frequently asked questions about IOE Predictor and Dipesh Sapkota"
              items={[
                {
                  q: 'Who created the IOE Predictor?',
                  a: <>The IOE Predictor and IOE Admission Hub platform were created and developed by Dipesh Sapkota, a Computer Engineering student at IOE Thapathali Campus, Kathmandu, to provide transparent cutoff analytics, CBT score calculators, and counseling intelligence for Tribhuvan University engineering applicants.</>
                },
                {
                  q: 'Who is Dipesh Sapkota?',
                  a: 'Dipesh Sapkota is a Computer Engineering student at IOE Thapathali Campus and the creator of IOE Admission Hub (IOE Predictor). He builds free web tools for engineering applicants in Nepal.'
                },
                {
                  q: 'What tools has Dipesh Sapkota built for IOE applicants?',
                  a: 'Dipesh Sapkota developed the IOE Merit Rank Predictor, CBT Negative Marking Calculator (140-mark test engine), Priority Form Sequence Optimizer, Score-to-Rank Estimator, 2,040 Constituent Seat Matrix Explorer, and Fee Structure Breakdown.'
                },
                {
                  q: 'How can I connect with Dipesh Sapkota?',
                  a: <>You can connect with Dipesh Sapkota via his official website (<a href="https://www.dipeshsapkota7.com.np/" target="_blank" rel="noopener noreferrer author" className={linkClass}>dipeshsapkota7.com.np</a>), GitHub (<a href="https://github.com/Dszae" target="_blank" rel="noopener noreferrer" className={linkClass}>@Dszae</a>), LinkedIn (<a href="https://www.linkedin.com/in/dipeshsapkota7/" target="_blank" rel="noopener noreferrer" className={linkClass}>in/dipeshsapkota7</a>), Instagram (<a href="https://instagram.com/dsz.ae" target="_blank" rel="noopener noreferrer" className={linkClass}>@dsz.ae</a>), and X/Twitter (<a href="https://x.com/Dszae" target="_blank" rel="noopener noreferrer" className={linkClass}>@Dszae</a>).</>
                }
              ]}
            />

            <section className="mt-16" aria-labelledby="tools-heading">
              <h2 id="tools-heading" className="text-lg font-medium text-slate-900 mb-4">Tools on this site</h2>
              <ul className="border-t border-slate-200">
                {([
                  ['predictor', 'IOE Predictor', 'Your merit rank against past closing ranks'],
                  ['calculator', 'CBT score calculator', 'Net marks after the 10% negative marking'],
                  ['estimator', 'Score-to-rank curve', 'Map a CBT score to a likely rank range'],
                  ['priority', 'Priority optimizer', 'Order your counseling form by reach, target and safety'],
                  ['campuses', 'Campuses and seats', 'All 2,040 constituent seats by campus and program'],
                  ['guide', 'Admission guide', 'Counseling rounds, auto-upgrades and documents']
                ] as [TabId, string, string][]).map(([id, label, desc]) => (
                  <li key={id} className="border-b border-slate-200">
                    <a
                      href={`/${id}/`}
                      onClick={(e) => { e.preventDefault(); setActiveTab(id); }}
                      className="group py-4 flex items-baseline justify-between gap-4"
                    >
                      <span>
                        <span className="block text-[15px] font-medium text-slate-900 group-hover:text-ink transition-colors">{label}</span>
                        <span className="block mt-0.5 text-sm text-slate-500">{desc}</span>
                      </span>
                      <span aria-hidden="true" className="text-slate-400 group-hover:text-ink transition-colors">→</span>
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          </article>
        )}

        <Suspense fallback={
          <div className="py-24 flex items-center justify-center text-sm text-slate-500">Loading…</div>
        }>
          {activeTab === 'campuses' && <CampusExplorer isDark={isDark} onNavigateTab={setActiveTab} />}
          {activeTab === 'priority' && <PriorityGenerator isDark={isDark} onNavigateTab={setActiveTab} />}
          {activeTab === 'calculator' && <CBTCalculator isDark={isDark} onSendToEstimator={handleSendToEstimator} onNavigateTab={setActiveTab} />}
          {activeTab === 'estimator' && <ScoreEstimator isDark={isDark} initialScore={estimatorPreScore} />}
          {activeTab === 'guide' && <AdmissionGuide isDark={isDark} />}
          {activeTab === 'compare' && <FacultyCompare isDark={isDark} />}
          {activeTab === 'affiliated' && <AffiliatedColleges isDark={isDark} />}
          {activeTab === 'financials' && <FinancialsBreakdown isDark={isDark} />}
          {activeTab === 'syllabus' && <SyllabusExplorer isDark={isDark} onNavigateTab={setActiveTab} />}
        </Suspense>

        {activeTab !== 'profile' && !isCurrentHomepage && (
          <nav aria-label="Breadcrumb" className="mt-16 text-sm text-slate-500 print:hidden">
            <ol className="flex flex-wrap items-center gap-2">
              <li><a href="/" className="hover:text-slate-900 transition-colors">IOE Admission Hub</a></li>
              <li aria-hidden="true" className="text-slate-300">/</li>
              <li><a href="/profile/" className="hover:text-slate-900 transition-colors">Dipesh Sapkota</a></li>
              <li aria-hidden="true" className="text-slate-300">/</li>
              <li aria-current="page" className="text-slate-900">{TAB_LABELS[activeTab] || 'Admission tools'}</li>
            </ol>
          </nav>
        )}
      </main>

      <Footer isDark={isDark} showOfficialPortals={activeTab === 'predictor'} />

    </div>
  );
}
