import { useState, useEffect, useRef, type MouseEvent as ReactMouseEvent } from 'react';
import type { TabId } from './App';

interface NavItem {
  id: TabId;
  label: string;
  title?: string;
}

interface NavGroup {
  title: string;
  items: NavItem[];
}

const PRIMARY_TABS: NavItem[] = [
  { id: 'predictor', label: 'Predictor', title: 'IOE Predictor: admission chances by entrance rank' },
  { id: 'syllabus', label: 'Syllabus', title: 'IOE entrance syllabus and marks' },
  { id: 'calculator', label: 'Calculator', title: 'IOE CBT score calculator' },
  { id: 'campuses', label: 'Campuses', title: 'IOE constituent campuses and 2,040 seats' },
  { id: 'priority', label: 'Priority', title: 'IOE priority form optimizer' },
  { id: 'guide', label: 'Guide', title: 'IOE admission guide and counseling handbook' }
];

const SECONDARY_TABS: NavItem[] = [
  { id: 'estimator', label: 'Score-to-rank curve' },
  { id: 'affiliated', label: 'Affiliated colleges' },
  { id: 'compare', label: 'Compare disciplines' },
  { id: 'financials', label: 'Fees' },
  { id: 'checklist', label: 'Checklist' },
  { id: 'notices', label: 'Official notices' },
  { id: 'profile', label: 'Dipesh Sapkota' }
];

const NAV_GROUPS: NavGroup[] = [
  {
    title: 'Rank and exam',
    items: [
      { id: 'predictor', label: 'IOE Predictor' },
      { id: 'syllabus', label: 'Entrance syllabus' },
      { id: 'calculator', label: 'CBT marks calculator' },
      { id: 'estimator', label: 'Score-to-rank curve' }
    ]
  },
  {
    title: 'Campuses',
    items: [
      { id: 'campuses', label: 'Constituent campuses' },
      { id: 'affiliated', label: 'Affiliated colleges' },
      { id: 'compare', label: 'Compare disciplines' },
      { id: 'financials', label: 'Fees and living costs' }
    ]
  },
  {
    title: 'Counseling',
    items: [
      { id: 'priority', label: 'Priority optimizer' },
      { id: 'guide', label: 'Counseling handbook' },
      { id: 'checklist', label: 'Checklist' },
      { id: 'notices', label: 'Official notices' }
    ]
  },
  {
    title: 'About',
    items: [
      { id: 'profile', label: 'Dipesh Sapkota' }
    ]
  }
];

const tabHref = (tabId: TabId): string => `/${tabId}/`;

const navLink = (active: boolean) =>
  `h-8 px-3 inline-flex items-center whitespace-nowrap rounded-md text-sm font-medium transition-colors ${
    active ? 'bg-slate-100 text-slate-900' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
  }`;

export interface HeaderProps {
  activeTab?: TabId;
  setActiveTab?: (tab: TabId) => void;
}

export default function Header({
  activeTab = 'predictor',
  setActiveTab
}: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const moreRef = useRef<HTMLDivElement>(null);

  // Close More dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) {
        setMoreOpen(false);
      }
    };
    if (moreOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [moreOpen]);

  // Lock background scrolling while the drawer is open
  useEffect(() => {
    if (menuOpen) {
      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = originalOverflow;
      };
    }
  }, [menuOpen]);

  // Close menus on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (moreOpen) setMoreOpen(false);
        if (menuOpen) setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen, moreOpen]);

  const handleSelectTab = (tabId: TabId) => {
    if (setActiveTab) {
      setActiveTab(tabId);
    }
    setMenuOpen(false);
    setMoreOpen(false);
  };

  const handleTabLinkClick = (event: ReactMouseEvent<HTMLAnchorElement>, tabId: TabId) => {
    event.preventDefault();
    handleSelectTab(tabId);
  };

  const activeSecondary = SECONDARY_TABS.find(t => t.id === activeTab);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-60 focus:px-4 focus:py-2 focus:bg-slate-900 focus:text-white focus:rounded-lg focus:outline-none text-sm font-medium"
      >
        Skip to main content
      </a>

      <header className="fixed top-0 inset-x-0 z-40 h-14 bg-white border-b border-slate-200 print:hidden">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-full flex items-center justify-between gap-4">

          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              handleSelectTab('predictor');
            }}
            aria-label="IOE Admission Hub homepage"
            className="flex items-center gap-2 min-w-0 shrink-0 rounded-md"
          >
            <img
              src="/ioe-logo.webp"
              alt=""
              className="w-7 h-7 object-contain shrink-0"
              width="28"
              height="34"
              loading="eager"
              decoding="async"
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).src = "/ioe-logo.png";
              }}
            />
            <span className="text-[15px] font-medium text-slate-900 truncate">IOE Admission Hub</span>
            <span className="text-xs text-slate-500 hidden md:inline font-mono">2083/084</span>
          </a>

          <nav className="hidden lg:flex items-center gap-1" aria-label="Main">
            {PRIMARY_TABS.map(tab => (
              <a
                key={tab.id}
                href={tabHref(tab.id)}
                title={tab.title}
                aria-current={activeTab === tab.id ? 'page' : undefined}
                onClick={(event) => handleTabLinkClick(event, tab.id)}
                className={navLink(activeTab === tab.id)}
              >
                {tab.label}
              </a>
            ))}

            <div className="relative" ref={moreRef}>
              <button
                type="button"
                onClick={() => setMoreOpen(!moreOpen)}
                aria-expanded={moreOpen}
                aria-haspopup="true"
                className={`${navLink(!!activeSecondary)} gap-1`}
              >
                <span>{activeSecondary?.label || 'More'}</span>
                <svg className={`w-4 h-4 transition-transform duration-150 ${moreOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {moreOpen && (
                <div className="absolute right-0 top-full mt-2 w-56 p-1 bg-white border border-slate-200 rounded-xl shadow-[0_8px_24px_rgba(0,0,0,0.06)] z-50 animate-fadeIn">
                  {SECONDARY_TABS.map((tab) => (
                    <a
                      key={tab.id}
                      href={tabHref(tab.id)}
                      aria-current={activeTab === tab.id ? 'page' : undefined}
                      onClick={(event) => handleTabLinkClick(event, tab.id)}
                      className={`h-9 px-3 flex items-center rounded-lg text-sm transition-colors ${
                        activeTab === tab.id
                          ? 'bg-slate-100 text-slate-900 font-medium'
                          : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                      }`}
                    >
                      {tab.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          </nav>

          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={() => window.print()}
              aria-label="Print this page or save as PDF"
              title="Print or save as PDF"
              className="h-8 w-8 hidden sm:inline-flex items-center justify-center rounded-md text-slate-500 hover:text-slate-900 hover:bg-slate-50 transition-colors"
            >
              <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
              </svg>
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-dialog"
              className="lg:hidden h-9 px-3 inline-flex items-center gap-2 rounded-md border border-slate-200 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors"
            >
              <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
              Menu
            </button>
          </div>

        </div>
      </header>

      {menuOpen && (
        <>
          <div
            className="fixed inset-0 bg-slate-900/40 z-50 animate-fadeIn"
            onClick={() => setMenuOpen(false)}
            aria-hidden="true"
          />

          <div
            id="mobile-nav-dialog"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            className="fixed top-0 right-0 h-full w-full max-w-sm bg-white border-l border-slate-200 z-50 flex flex-col overflow-y-auto"
          >
            <div className="sticky top-0 z-10 h-14 px-4 border-b border-slate-200 bg-white flex items-center justify-between">
              <span className="text-[15px] font-medium text-slate-900">Menu</span>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
                className="h-9 w-9 inline-flex items-center justify-center rounded-md text-slate-500 hover:text-slate-900 hover:bg-slate-50 transition-colors"
              >
                <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <nav className="px-3 pb-8" aria-label="All sections">
              {NAV_GROUPS.map((group) => (
                <div key={group.title}>
                  <p className="px-3 pt-6 pb-2 text-xs text-slate-500">{group.title}</p>
                  {group.items.map((item) => (
                    <a
                      key={item.id}
                      href={tabHref(item.id)}
                      aria-current={activeTab === item.id ? 'page' : undefined}
                      onClick={(event) => handleTabLinkClick(event, item.id)}
                      className={`h-10 px-3 flex items-center rounded-lg text-[15px] transition-colors ${
                        activeTab === item.id
                          ? 'bg-slate-100 text-slate-900 font-medium'
                          : 'text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      {item.label}
                    </a>
                  ))}
                </div>
              ))}
            </nav>
          </div>
        </>
      )}
    </>
  );
}
