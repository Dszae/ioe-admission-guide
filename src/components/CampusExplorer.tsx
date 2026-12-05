import { useState } from 'react';
import { CAMPUS_DETAILS, CAMPUS_SEATS, CAMPUS_NAMES } from '../data/admissionData';
import InfoDisclaimer from './common/InfoDisclaimer';
import RelatedTools from './common/RelatedTools';
import { PageHeader, Stat, Tabs, field, h2 } from './common/ui';
import type { TabId } from './App';
import type { CampusKey } from '../types';

export interface CampusExplorerProps {
  isDark?: boolean;
  onNavigateTab?: (tab: TabId) => void;
}

export default function CampusExplorer({ onNavigateTab }: CampusExplorerProps) {
  const [selectedCampus, setSelectedCampus] = useState<CampusKey>('Pulchowk');
  const [searchQuery, setSearchQuery] = useState('');

  const campus = CAMPUS_DETAILS[selectedCampus];
  const seats = CAMPUS_SEATS[selectedCampus] || [];
  const filteredSeats = seats.filter(item => item.program.toLowerCase().includes(searchQuery.toLowerCase()));

  const totalRegular = seats.reduce((acc, curr) => acc + curr.regular, 0);
  const totalFullFee = seats.reduce((acc, curr) => acc + curr.fullFee, 0);

  return (
    <div className="animate-fadeIn">
      <PageHeader title="Constituent campuses and seat matrix">
        Seats, programs and campus details for the 5 constituent IOE campuses, 2,040 seats in total.
      </PageHeader>

      <Tabs
        label="Campus"
        value={selectedCampus}
        onChange={(c) => { setSelectedCampus(c); setSearchQuery(''); }}
        options={(Object.keys(CAMPUS_DETAILS) as CampusKey[]).map(c => [c, CAMPUS_NAMES[c]] as const)}
      />

      {campus && (
        <section className="mt-8 grid lg:grid-cols-[minmax(0,1fr)_320px] gap-x-12 gap-y-8" aria-label={campus.fullName}>
          <div className="min-w-0">
            <h2 className={h2}>{campus.fullName}</h2>
            <p className="mt-1 text-sm text-slate-500">
              {campus.type}
              <span className="mx-2 text-slate-300">·</span>
              Est. <span className="font-mono">{campus.established}</span>
              <span className="mx-2 text-slate-300">·</span>
              {campus.location}, {campus.district} district
            </p>
            <p className="mt-4 text-[15px] text-slate-700 leading-relaxed max-w-prose">{campus.description}</p>
            {campus.facilities && campus.facilities.length > 0 && (
              <p className="mt-4 text-sm text-slate-500 max-w-prose">
                Facilities: {campus.facilities.join(', ')}
              </p>
            )}
            <a
              href={campus.website}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block text-sm font-medium text-ink hover:text-ink-hover transition-colors"
            >
              Campus website <span aria-hidden="true">↗</span>
            </a>
          </div>

          <dl className="grid grid-cols-3 lg:grid-cols-1 gap-6 lg:gap-5 lg:pl-8 lg:border-l border-slate-200 self-start">
            <Stat label="Regular seats" value={totalRegular} />
            <Stat label="Full fee seats" value={totalFullFee} />
            <Stat label="Total intake" value={campus.totalSeats} />
          </dl>
        </section>
      )}

      <section className="mt-12" aria-labelledby="seats-heading">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <h2 id="seats-heading" className={h2}>Seats by program</h2>
          <div className="w-full sm:w-64">
            <label htmlFor="search-program" className="sr-only">Filter programs</label>
            <input
              id="search-program"
              type="search"
              placeholder="Filter programs"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={field.input}
            />
          </div>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-sm min-w-[440px]">
            <thead>
              <tr className="text-left text-slate-500 border-b-2 border-slate-900">
                <th scope="col" className="py-2 pr-4 font-normal">Program</th>
                <th scope="col" className="py-2 px-4 font-normal text-right">Regular</th>
                <th scope="col" className="py-2 px-4 font-normal text-right">Full fee</th>
                <th scope="col" className="py-2 pl-4 font-normal text-right">Total</th>
              </tr>
            </thead>
            <tbody>
              {filteredSeats.map((item) => (
                <tr key={item.program} className="border-b border-slate-200">
                  <td className="py-3 pr-4 text-slate-900">{item.program}</td>
                  <td className="py-3 px-4 text-right font-mono text-slate-700">{item.regular}</td>
                  <td className="py-3 px-4 text-right font-mono text-slate-700">{item.fullFee}</td>
                  <td className="py-3 pl-4 text-right font-mono text-slate-900">{item.total}</td>
                </tr>
              ))}
              {filteredSeats.length === 0 && (
                <tr>
                  <td colSpan={4} className="py-6 text-slate-500">
                    No program matches “{searchQuery}” at {CAMPUS_NAMES[selectedCampus]}.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      <RelatedTools onNavigate={onNavigateTab} items={[['predictor', 'Rank predictor'], ['priority', 'Priority optimizer']]} />

      <InfoDisclaimer
        title="About the seat numbers"
        text="Seat figures come from the official IOE admission guidelines. Regular seats are government subsidized; full fee seats pay the standard tuition in installments. Quota seats (female, Janajati, Dalit, remote districts and others) come out of each program's total, not on top of it."
      />
    </div>
  );
}
