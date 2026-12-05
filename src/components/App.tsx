import { useState, useEffect, lazy, Suspense } from 'react';
import Header from './Header';
import Footer from './Footer';
import RankPredictor from './RankPredictor';
import Faq from './common/Faq';

const CampusExplorer = lazy(() => import('./CampusExplorer'));
const NoticeTracker = lazy(() => import('./NoticeTracker'));
const PriorityGenerator = lazy(() => import('./PriorityGenerator'));
const StudentChecklist = lazy(() => import('./StudentChecklist'));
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
  | 'checklist'
  | 'notices'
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
  checklist: '/checklist/',
  notices: '/notices/',
  financials: '/financials/',
  syllabus: '/syllabus/'
};

const TAB_SEO: Record<TabId, [string, string]> = {
  predictor: ['IOE Predictor — TU Entrance Rank & Cutoff Intelligence', 'Calculate your TU IOE admission chances across Pulchowk, Thapathali, WRC, and ERC using verified historical closing ranks. Free rank predictor for IOE entrance.'],
  profile: ['Dipesh Sapkota — Creator of IOE Admission Hub', 'Dipesh Sapkota is the software developer and creator of IOE Admission Hub and IOE Predictor, building open-access engineering tools for students in Nepal.'],
  calculator: ['IOE CBT Marks Calculator & Question Pattern (140 Full Marks) | IOE Admission Hub', 'Calculate IOE CBT marks, duration, 40% pass threshold, and exact 10% negative-marking penalty rules on IOE Admission Hub.'],
  estimator: ['IOE Score-to-Rank Estimator & Merit Curves | IOE Admission Hub', 'Estimate historical IOE entrance merit-rank brackets from raw CBT exam scores using benchmark percentile curves on IOE Admission Hub.'],
  campuses: ['IOE Constituent Campuses & 2,040 Seat Matrix | IOE Admission Hub', 'IOE constituent campus profiles, programs, facilities, and 2,040 seat matrix capacities for Pulchowk, Thapathali, WRC, ERC, and Chitwan.'],
  affiliated: ['TU-Affiliated Engineering Colleges Directory & Fees | IOE Admission Hub', 'Comprehensive reference directory and fee comparisons for 10 TU-affiliated private engineering colleges in Nepal.'],
  compare: ['Compare IOE Engineering Disciplines & Career Scope | IOE Admission Hub', 'Compare IOE engineering discipline focus areas, curriculum overlap, and industry career directions on IOE Admission Hub.'],
  priority: ['IOE Priority Form Optimizer & Counseling Strategy | IOE Admission Hub', 'Build an algorithmic Reach, Target, and Safety IOE counseling preference sequence using historical cutoff data on IOE Admission Hub.'],
  guide: ['IOE Admission Guide & Counseling Handbook (2083/084) | IOE Admission Hub', 'Comprehensive IOE counseling handbook: merit-list rounds, auto-upgrade rules, physical document verification, and affirmative action quotas.'],
  checklist: ['IOE Admission Checklist & Document Verification | IOE Admission Hub', 'Track the complete IOE admission process from CBT registration through document verification with an interactive checklist.'],
  notices: ['IOE Admission Notices, Quota Circulars & Merit Lists | IOE Admission Hub', 'Browse authentic and source-linked IOE entrance and admission notices, circulars, and campus merit lists.'],
  financials: ['IOE Fee Structure & 4-Year Tuition Cost (Regular vs Full Fee) | IOE Admission Hub', 'Compare 4-year tuition costs between IOE Regular and Full Fee schemes, hostel expenses, and living cost estimates on IOE Admission Hub.'],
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
  checklist: 'Admission Checklist',
  notices: 'Admission Notices',
  financials: 'Fees and Living Costs',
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
          'guide', 'checklist', 'notices', 'financials', 'syllabus'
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

  const linkClass = 'text-blue-700 underline underline-offset-2 hover:text-blue-900';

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
                <h1 className="text-3xl sm:text-4xl font-semibold text-slate-900 leading-tight tracking-[-0.01em]">Dipesh Sapkota</h1>
                <p className="mt-2 text-base text-slate-600">Software developer and creator of IOE Predictor (IOE Admission Hub)</p>
                <p className="mt-1 text-sm text-slate-500">Kathmandu, Nepal</p>
              </div>
            </header>

            <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm" aria-label="Dipesh Sapkota profiles">
              {([
                ['Website', 'https://www.dipeshsapkota7.com.np/', 'noopener noreferrer author'],
                ['GitHub', 'https://github.com/Dszae', 'noopener noreferrer me'],
                ['LinkedIn', 'https://www.linkedin.com/in/dipeshsapkota7/', 'noopener noreferrer me'],
                ['Instagram', 'https://instagram.com/dsz.ae', 'noopener noreferrer me'],
                ['X', 'https://x.com/Dszae', 'noopener noreferrer me'],
                ['Wikidata', 'https://www.wikidata.org/wiki/Q141595522', 'noopener noreferrer me'],
                ['ORCID', 'https://orcid.org/0009-0001-7595-5114', 'noopener noreferrer me']
              ] as const).map(([label, href, rel]) => (
                <li key={label}>
                  <a href={href} target="_blank" rel={rel} className="font-medium text-slate-700 hover:text-blue-700 transition-colors">{label}</a>
                </li>
              ))}
            </ul>

            <section className="mt-12 space-y-4 text-[15px] text-slate-700 leading-relaxed" aria-labelledby="about-heading">
              <h2 id="about-heading" className="text-lg font-semibold text-slate-900">Why I built IOE Predictor</h2>
              <p>
                I'm Dipesh Sapkota, a software developer in Kathmandu. I built and maintain IOE Predictor (also called IOE Admission Hub), a free site for students sitting the Institute of Engineering entrance exam at Tribhuvan University.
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
                  a: <>The IOE Predictor and IOE Admission Hub platform were created and developed by Dipesh Sapkota, a software developer from Kathmandu, Nepal, to provide transparent cutoff analytics, CBT score calculators, and counseling intelligence for Tribhuvan University engineering applicants.</>
                },
                {
                  q: 'Who is Dipesh Sapkota?',
                  a: 'Dipesh Sapkota is a software engineer, web developer, and the creator of IOE Admission Hub (IOE Predictor). He specializes in building accessible, data-driven web tools for education and open-source applications in Nepal.'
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
              <h2 id="tools-heading" className="text-lg font-semibold text-slate-900 mb-4">Tools on this site</h2>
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
                        <span className="block text-[15px] font-medium text-slate-900 group-hover:text-blue-700 transition-colors">{label}</span>
                        <span className="block mt-0.5 text-sm text-slate-500">{desc}</span>
                      </span>
                      <span aria-hidden="true" className="text-slate-400 group-hover:text-blue-700 transition-colors">→</span>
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
          {activeTab === 'notices' && <NoticeTracker isDark={isDark} />}
          {activeTab === 'priority' && <PriorityGenerator isDark={isDark} onNavigateTab={setActiveTab} />}
          {activeTab === 'checklist' && <StudentChecklist isDark={isDark} />}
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
