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
    ['/guide/', 'IOE admission guide'],
    ['/checklist/', 'Admission checklist'],
    ['/notices/', 'Official notices']
  ]],
  ['About', [
    ['/', 'IOE Admission Hub home'],
    ['/profile/', 'Dipesh Sapkota']
  ]]
];

const PROFILES: [string, string, string][] = [
  ['Website', 'https://www.dipeshsapkota7.com.np/', 'noopener noreferrer home author'],
  ['GitHub', 'https://github.com/Dszae', 'noopener noreferrer me'],
  ['LinkedIn', 'https://www.linkedin.com/in/dipeshsapkota7/', 'noopener noreferrer me'],
  ['Instagram', 'https://instagram.com/dsz.ae', 'noopener noreferrer me'],
  ['Wikidata', 'https://www.wikidata.org/wiki/Q141595522', 'noopener noreferrer me'],
  ['ORCID', 'https://orcid.org/0009-0001-7595-5114', 'noopener noreferrer me']
];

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
                <span className="block text-sm font-medium text-slate-800 group-hover:text-blue-700 transition-colors">{portal.name}</span>
                <span className="block mt-0.5 text-xs text-slate-500">{portal.authority}</span>
              </span>
              <svg className="w-4 h-4 mt-0.5 text-slate-400 group-hover:text-blue-700 shrink-0 transition-colors" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" aria-hidden="true">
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
            <h2 id="portals-heading" className="text-base font-semibold text-slate-900">Official IOE portals</h2>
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
          {' '}Fees and rules follow the IOE Booklet 2083 (2083/084 intake). Past cutoffs come from IOE archives.
        </p>

        <div className="mt-8 pt-6 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-sm">
          <p className="text-slate-500">
            © {new Date().getFullYear()} IOE Admission Hub. Built by{' '}
            <a href="/profile/" className="font-medium text-slate-700 hover:text-slate-900 transition-colors">Dipesh Sapkota</a>
          </p>
          <ul className="flex flex-wrap gap-x-4 gap-y-1" aria-label="Author profiles">
            {PROFILES.map(([label, href, rel]) => (
              <li key={label}>
                <a href={href} target="_blank" rel={rel} className="text-slate-500 hover:text-slate-900 transition-colors">{label}</a>
              </li>
            ))}
          </ul>
        </div>

      </div>
    </footer>
  );
}
