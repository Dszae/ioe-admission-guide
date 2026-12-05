import { useState } from 'react';
import { AFFILIATED_COLLEGES } from '../data/admissionData';
import InfoDisclaimer from './common/InfoDisclaimer';
import { PageHeader, field } from './common/ui';

export interface AffiliatedCollegesProps {
  isDark?: boolean;
}

export default function AffiliatedColleges(_props: AffiliatedCollegesProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const q = searchQuery.toLowerCase();
  const filtered = AFFILIATED_COLLEGES.filter(col =>
    col.name.toLowerCase().includes(q) ||
    col.location.toLowerCase().includes(q) ||
    col.programs.toLowerCase().includes(q)
  );

  return (
    <div className="animate-fadeIn">
      <PageHeader title="TU-affiliated engineering colleges">
        Private engineering colleges in the Kathmandu Valley affiliated with Tribhuvan University, for ranks outside the constituent cutoffs.
      </PageHeader>

      <div className="max-w-md mb-8">
        <label htmlFor="search-affiliated" className="sr-only">Search affiliated colleges</label>
        <input
          id="search-affiliated"
          type="search"
          placeholder="Search by name, place or program"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className={field.input}
        />
      </div>

      <ul className="border-t border-slate-200">
        {filtered.map((col) => (
          <li key={col.name} className="py-6 border-b border-slate-200 grid md:grid-cols-[minmax(0,1fr)_200px_160px] gap-x-8 gap-y-4">
            <div className="min-w-0">
              <h2 className="text-base font-medium text-slate-900">
                {col.website ? (
                  <a href={col.website} target="_blank" rel="noopener noreferrer" className="hover:text-ink transition-colors">
                    {col.name}
                    <span aria-hidden="true" className="ml-1 text-slate-400">↗</span>
                  </a>
                ) : col.name}
              </h2>
              <p className="mt-1 text-sm text-slate-500">{col.location}</p>
              <p className="mt-3 text-sm text-slate-700 leading-relaxed">{col.programs}</p>
            </div>
            <div>
              <p className="text-sm text-slate-500">Approx. 4-year fee</p>
              <p className="mt-1 text-[15px] font-mono text-slate-900">{col.fee}</p>
            </div>
            <div>
              <p className="text-sm text-slate-500">Rough rank guide (unofficial)</p>
              <p className="mt-1 text-[15px] font-mono text-slate-900">{col.cutoff}</p>
            </div>
          </li>
        ))}
        {filtered.length === 0 && (
          <li className="py-8 text-sm text-slate-500">No college matches “{searchQuery}”.</li>
        )}
      </ul>

      <InfoDisclaimer
        title="How affiliated admissions work"
        text="Affiliated private colleges run their own admissions after the IOE CBT results are published. Fees, installments and scholarships (including the mandatory 10% quota scholarships) follow IOE guidelines for affiliated colleges. Check the details with each college. The rank guides are rough estimates, not closing ranks: these colleges do not publish official cutoffs, so ask the college what rank they admitted last year."
      />
    </div>
  );
}
