import { OFFICIAL_PORTALS } from '../data/admissionData';

export interface FooterProps {
  isDark?: boolean;
  showOfficialPortals?: boolean;
}

const SITE_LINKS: [string, [string, string][]][] = [
  ['Rank and exam', [
    ['/predictor/', 'IOE Predictor'],
    ['/syllabus/', 'IOE entrance syllabus'],
    ['/calculator/', 'IOE CBT calculator'],
    ['/estimator/', 'Score-to-rank curve']
  ]],
  ['Campuses', [
    ['/campuses/', 'IOE campuses and seats'],
    ['/affiliated/', 'TU-affiliated colleges'],
    ['/compare/', 'Compare disciplines'],
    ['/financials/', 'IOE fee structure']
  ]],
  ['Counseling', [
    ['/priority/', 'IOE priority optimizer'],
    ['/guide/', 'IOE admission guide']
  ]],
  ['About', [
    ['/', 'IOE Admission Hub home'],
    ['/profile/', 'Dipesh Sapkota']
  ]]
];

type ProfileKey = 'website' | 'github' | 'linkedin' | 'instagram';

const PROFILES: [ProfileKey, string, string, string][] = [
  ['website', 'Website', 'https://www.dipeshsapkota7.com.np/', 'noopener noreferrer home author'],
  ['github', 'GitHub', 'https://github.com/Dszae', 'noopener noreferrer me'],
  ['linkedin', 'LinkedIn', 'https://www.linkedin.com/in/dipeshsapkota7/', 'noopener noreferrer me'],
  ['instagram', 'Instagram', 'https://instagram.com/dsz.ae', 'noopener noreferrer me']
];

function ProfileIcon({ kind }: { kind: ProfileKey }) {
  const cls = 'w-[18px] h-[18px]';
  switch (kind) {
    case 'website':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" />
          <path d="M2.5 12h19" />
          <path d="M12 2.5a14 14 0 0 1 0 19 14 14 0 0 1 0-19Z" />
        </svg>
      );
    case 'github':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
        </svg>
      );
    case 'linkedin':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
        </svg>
      );
    case 'instagram':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="0.75" fill="currentColor" stroke="none" />
        </svg>
      );
  }
}

function PortalList({ title, portals }: { title: string; portals: typeof OFFICIAL_PORTALS }) {
  return (
    <div>
      <h3 className="text-sm text-slate-500 mb-2">{title}</h3>
      <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 border-t border-slate-200">
        {portals.map((portal) => (
          <li key={portal.name} className="border-b border-slate-200">
            <a
              href={portal.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group py-3 flex items-start justify-between gap-3"
            >
              <span className="min-w-0">
                <span className="block text-sm font-medium text-slate-800 group-hover:text-ink transition-colors">{portal.name}</span>
                <span className="block mt-0.5 text-xs text-slate-500">{portal.authority}</span>
              </span>
              <svg className="w-4 h-4 mt-0.5 text-slate-400 group-hover:text-ink shrink-0 transition-colors" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M9 7h8v8" />
              </svg>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer({ showOfficialPortals = false }: FooterProps) {
  return (
    <footer className="w-full border-t border-slate-200 bg-slate-50 print:hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 text-slate-600">

        {showOfficialPortals && (
          <section aria-labelledby="portals-heading" className="mb-12 space-y-8">
            <h2 id="portals-heading" className="text-base font-medium text-slate-900">Official IOE portals</h2>
            <PortalList title="Central and examination" portals={OFFICIAL_PORTALS.slice(0, 5)} />
            <PortalList title="Campus admission" portals={OFFICIAL_PORTALS.slice(5)} />
          </section>
        )}

        <nav aria-label="IOE Admission Hub sections" className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {SITE_LINKS.map(([group, links]) => (
            <div key={group}>
              <h2 className="text-sm font-medium text-slate-900 mb-3">{group}</h2>
              <ul className="space-y-2 text-sm">
                {links.map(([href, label]) => (
                  <li key={href}>
                    <a href={href} className="text-slate-600 hover:text-slate-900 transition-colors">{label}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <p className="mt-12 max-w-3xl text-sm text-slate-500 leading-relaxed">
          IOE Admission Hub is an independent project. It is not run by, affiliated with or endorsed by Tribhuvan University (TU) or the Institute of Engineering (IOE). Final cutoffs, schedules and procedures come from the IOE Entrance Examination Board, so check every announcement at{' '}
          <a href="https://entrance.ioe.edu.np" target="_blank" rel="noopener noreferrer" className="text-slate-700 underline underline-offset-2 hover:text-slate-900">entrance.ioe.edu.np</a>.
          {' '}Fees and rules follow the latest published IOE Booklet 2083. Past cutoffs come from IOE archives.
        </p>

        <div className="mt-8 pt-6 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-sm">
          <p className="text-slate-500">
            © {new Date().getFullYear()} IOE Admission Hub. Built by{' '}
            <a href="/profile/" className="font-medium text-slate-700 hover:text-slate-900 transition-colors">Dipesh Sapkota</a>
          </p>
          <ul className="flex flex-wrap items-center gap-2" aria-label="Author profiles">
            {PROFILES.map(([kind, label, href, rel]) => (
              <li key={kind}>
                <a
                  href={href}
                  target="_blank"
                  rel={rel}
                  aria-label={label}
                  title={label}
                  className="inline-flex items-center justify-center p-1.5 rounded-md text-slate-500 hover:text-slate-900 hover:bg-slate-200/60 transition-colors"
                >
                  <ProfileIcon kind={kind} />
                  <span className="sr-only">{label}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

      </div>
    </footer>
  );
}
