import InfoDisclaimer from './common/InfoDisclaimer';
import { PageHeader, h2, h3 } from './common/ui';

export interface FinancialsBreakdownProps {
  isDark?: boolean;
}

// Figures in Nepali rupees from the IOE Booklet 2083. Affiliated colleges set their own fees.
const COLUMNS = ['Regular', 'Full fee', 'Foreign', 'Affiliated'];

const ROWS: { label: string; note?: string; values: string[]; total?: boolean }[] = [
  { label: 'Tuition per semester', values: ['2,862', '46,854', '1,34,754', 'Varies by college'] },
  { label: 'All charges per semester', values: ['6,974', '52,766', '1,47,166', 'Varies by college'] },
  { label: 'One-time campus fee', values: ['7,295', '1,23,704', '2,73,433', 'About 15,000–35,000'] },
  { label: 'Refundable deposit', values: ['3,400', '40,000', '1,15,000', 'About 10,000–30,000'] },
  { label: 'First payment', note: 'Semester 1, one-time fee and deposit', values: ['17,669', '2,16,470', '5,35,599', 'About 2–4 lakh'] },
  { label: 'Remaining 7 semesters', note: '7 × all charges per semester', values: ['48,818', '3,69,362', '10,30,162', 'Varies by college'] },
  { label: '4-year fees', note: '8 semesters and one-time fee, no deposit', values: ['63,087', '5,45,832', '14,50,761', 'About 10–16 lakh'] },
  { label: '4-year living', note: '48 months at about 10,000', values: ['≈ 4,80,000', '≈ 4,80,000', '≈ 4,80,000', '≈ 4,80,000'] },
  { label: '4-year total', note: 'Fees and living', values: ['≈ 5,43,087', '≈ 10,25,832', '≈ 19,30,761', '≈ 14.8–20.8 lakh'], total: true }
];

// Four-year totals for the bar comparison, smallest first; affiliated is a range
const TOTALS = [
  { label: 'Regular', low: 543087, high: 543087, text: '5,43,087' },
  { label: 'Full fee', low: 1025832, high: 1025832, text: '10,25,832' },
  { label: 'Affiliated', low: 1480000, high: 2080000, text: '14.8–20.8 lakh' },
  { label: 'Foreign', low: 1930761, high: 1930761, text: '19,30,761' }
];
const MAX = 2080000;

export default function FinancialsBreakdown(_props: FinancialsBreakdownProps) {
  return (
    <div className="animate-fadeIn">
      <PageHeader
        title="Fees and living costs over 4 years"
        meta={
          <>
            Source:{' '}
            <a href="https://ioe.tu.edu.np/downloads" target="_blank" rel="noopener noreferrer" className="text-ink hover:text-ink-hover transition-colors">
              IOE Booklet 2083 <span aria-hidden="true">↗</span>
            </a>{' '}
            (latest published — 2083/084 booklet)
          </>
        }
      >
        Tuition, one-time charges, refundable deposits, first payments and estimated living costs for each way of enrolling.
      </PageHeader>

      <section aria-labelledby="totals-heading" className="max-w-3xl">
        <h2 id="totals-heading" className={h2}>Four years, fees and living</h2>
        <p className="mt-1 text-sm text-slate-500">Nepali rupees, rounded estimates</p>
        <ul className="mt-6 space-y-4">
          {TOTALS.map(t => (
            <li key={t.label} className="grid grid-cols-[88px_minmax(0,1fr)] sm:grid-cols-[96px_minmax(0,1fr)_128px] items-center gap-x-4 gap-y-1">
              <span className="text-sm text-slate-700">{t.label}</span>
              <span className="relative h-2 rounded-sm bg-slate-100" aria-hidden="true">
                <span
                  className={`absolute inset-y-0 left-0 rounded-sm ${t.label === 'Regular' ? 'bg-ink' : 'bg-slate-400'}`}
                  style={{ width: `${(t.low / MAX) * 100}%` }}
                />
                {t.high > t.low && (
                  <span
                    className="absolute inset-y-0 rounded-r-sm bg-slate-300"
                    style={{ left: `${(t.low / MAX) * 100}%`, width: `${((t.high - t.low) / MAX) * 100}%` }}
                  />
                )}
              </span>
              <span className="col-start-2 sm:col-start-auto font-mono text-sm text-slate-900 sm:text-right">{t.text}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-12" aria-labelledby="breakdown-heading">
        <h2 id="breakdown-heading" className={h2}>Breakdown by route</h2>
        <p className="mt-1 text-sm text-slate-500">Nepali rupees. Regular, full fee and foreign are constituent campus seats.</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-sm min-w-[640px]">
            <thead>
              <tr className="text-left text-slate-500 border-b-2 border-slate-900">
                <th scope="col" className="sticky left-0 bg-white py-2 pr-4 font-normal min-w-[180px]">Item</th>
                {COLUMNS.map(c => (
                  <th key={c} scope="col" className="py-2 px-4 last:pr-0 font-normal text-right">{c}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ROWS.map(row => (
                <tr key={row.label} className={row.total ? 'border-t-2 border-slate-900' : 'border-b border-slate-200'}>
                  <th scope="row" className="sticky left-0 bg-white py-3 pr-4 text-left font-normal align-top">
                    <span className={`block ${row.total ? 'font-medium text-slate-900' : 'text-slate-900'}`}>{row.label}</span>
                    {row.note && <span className="block text-sm text-slate-500">{row.note}</span>}
                  </th>
                  {row.values.map((v, i) => {
                    const isNumber = /\d/.test(v.charAt(v.length - 1));
                    return (
                      <td
                        key={i}
                        className={`py-3 px-4 last:pr-0 text-right align-top whitespace-nowrap ${isNumber ? 'font-mono' : ''} ${
                          i === 3 ? 'text-slate-500' : row.total ? 'font-medium text-slate-900' : 'text-slate-700'
                        }`}
                      >
                        {v}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-12 grid md:grid-cols-2 gap-x-12 gap-y-8 max-w-4xl" aria-label="Payments and living">
        <div>
          <h3 className={h3}>How payments work</h3>
          <p className="mt-2 text-sm text-slate-600 leading-relaxed">
            You pay the first payment when you confirm admission, and it includes the refundable deposit. Semesters 2 to 8 are paid every 6 months, before each semester starts.
          </p>
        </div>
        <div>
          <h3 className={h3}>Hostel and living</h3>
          <p className="mt-2 text-sm text-slate-600 leading-relaxed">
            Hostel rooms are subsidized but limited, and each campus allots them by its own quota and entrance rank. Off campus, about Rs. 10,000 a month covers food and a shared room near Pulchowk, Thapathali, WRC or ERC.
          </p>
          <p className="mt-2 text-sm text-slate-600 leading-relaxed">
            Affiliated private colleges have to give full scholarships to 10% of their seats, awarded by IOE entrance rank.
          </p>
        </div>
      </section>

      <InfoDisclaimer
        title="How firm these numbers are"
        text="Constituent campus figures are from the latest published IOE B.E./B.Arch. Booklet 2083, carried as the baseline for 2084/085 until IOE issues an updated booklet. Living costs are rough and depend on where and how you live. Confirm affiliated college fees with each college."
      />
    </div>
  );
}
