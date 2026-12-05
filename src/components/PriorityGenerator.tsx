import { useState, type SyntheticEvent } from 'react';
import { CUTOFFS, CAMPUS_NAMES, ALL_PROGRAMS, AFFILIATED_COLLEGES } from '../data/admissionData';
import { getPhaseCutoff } from '../utils/calculations';
import InfoDisclaimer from './common/InfoDisclaimer';
import RelatedTools from './common/RelatedTools';
import { Cutoff, PageHeader, btn, card, field, h2 } from './common/ui';
import type { TabId } from './App';
import type { CampusKey, FeeType, PriorityOption, PriorityLists } from '../types';

export interface PriorityGeneratorProps {
  isDark?: boolean;
  onNavigateTab?: (tab: TabId) => void;
}

const campusLabel = (o: PriorityOption) =>
  o.campus === 'Affiliated' ? o.campusName : (CAMPUS_NAMES[o.campus as CampusKey] || o.campusName);
const feeLabel = (o: PriorityOption) =>
  o.fee === 'FullFee' ? 'Full fee' : o.fee === 'Regular' ? 'Regular' : 'Affiliated private';

const TIERS = [
  { key: 'ambitious', title: 'Reach', hint: 'Put these first. Their past cutoffs are a little ahead of your rank, and the auto-upgrade moves you here if seats open in later rounds.' },
  { key: 'match', title: 'Target', hint: 'Put these in the middle. Past cutoffs sit close to your rank.' },
  { key: 'safety', title: 'Safety', hint: 'Put these last. Past cutoffs closed well after your rank.' }
] as const;

/**
 * Builds the universe of admission options from historical constituent cutoffs and affiliated benchmarks
 */
function getAllPriorityOptions(): PriorityOption[] {
  const options: PriorityOption[] = [];

  // 1. Constituent Campuses (Pulchowk, Thapathali, WRC, ERC, ChEC)
  (Object.keys(CUTOFFS) as CampusKey[]).forEach(campus => {
    Object.keys(CUTOFFS[campus]).forEach(prog => {
      (['Regular', 'FullFee'] as FeeType[]).forEach(fee => {
        const openCutoff = CUTOFFS[campus][prog]?.[fee]?.['Open'];
        if (openCutoff) {
          options.push({
            campus,
            campusName: CAMPUS_NAMES[campus],
            prog,
            fee,
            cutoff: getPhaseCutoff(openCutoff, fee, 1)
          });
        }
      });
    });
  });

  // 2. TU Affiliated Benchmark Colleges
  AFFILIATED_COLLEGES.forEach(col => {
    const cutoffNum = parseInt(col.cutoff.replace(/[^0-9]/g, ''), 10) || 4500;
    const progs = col.programs.split(',').map(p => p.trim());
    progs.forEach(shortP => {
      let fullProg = shortP;
      if (shortP === 'Civil') fullProg = 'Civil Engineering';
      else if (shortP === 'Computer') fullProg = 'Computer Engineering';
      else if (shortP === 'Electrical') fullProg = 'Electrical Engineering';
      else if (shortP === 'Electronics') fullProg = 'Electronics, Communication and Information Engineering';

      options.push({
        campus: 'Affiliated',
        campusName: col.name,
        prog: fullProg,
        fee: 'Affiliated',
        cutoff: cutoffNum,
        notes: `${col.location}, approx. ${col.fee}`
      });
    });
  });

  return options;
}

export default function PriorityGenerator({ onNavigateTab }: PriorityGeneratorProps) {
  const [priorityRank, setPriorityRank] = useState('');
  const [selectedFaculty, setSelectedFaculty] = useState('ALL');
  const [priorityLists, setPriorityLists] = useState<PriorityLists | null>(null);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const calculatePriorities = (rankInput: string, facultyFilter = selectedFaculty) => {
    const r = parseInt(rankInput, 10);
    if (!r || r < 1 || r > 15000) {
      setValidationError('Enter a merit rank between 1 and 15,000.');
      setPriorityLists(null);
      return;
    }
    setValidationError(null);

    const allOptions = getAllPriorityOptions();

    // Filter by faculty if not "ALL"
    const filteredOptions = facultyFilter === 'ALL'
      ? allOptions
      : allOptions.filter(o => o.prog.toLowerCase() === facultyFilter.toLowerCase());

    if (filteredOptions.length === 0) {
      setPriorityLists({ ambitious: [], match: [], safety: [] });
      return;
    }

    // Sort by student trend and competitiveness: lowest closing cutoff rank first
    filteredOptions.sort((a, b) => {
      if (a.cutoff !== b.cutoff) return a.cutoff - b.cutoff;
      if (a.campus !== 'Affiliated' && b.campus === 'Affiliated') return -1;
      if (a.campus === 'Affiliated' && b.campus !== 'Affiliated') return 1;
      if (a.fee === 'Regular' && b.fee !== 'Regular') return -1;
      if (a.fee !== 'Regular' && b.fee === 'Regular') return 1;
      return 0;
    });

    let ambitious: PriorityOption[] = [];
    let match: PriorityOption[] = [];
    let safety: PriorityOption[] = [];

    if (r <= 80) {
      // Top Rankers (Rank 1 - 80)
      // Tier 1: Absolute highest-demand dream seats in Nepal
      ambitious = filteredOptions.slice(0, 4);
      // Tier 2: Premier target matches
      match = filteredOptions.slice(4, 8);
      // Tier 3: Guaranteed backup seats
      safety = filteredOptions.slice(8, 12);
    } else if (r <= 500) {
      // High Rankers (Rank 81 - 500)
      ambitious = filteredOptions.filter(o => o.cutoff < r).slice(0, 4);
      if (ambitious.length < 3) ambitious = filteredOptions.slice(0, 4);

      match = filteredOptions.filter(o => o.cutoff >= r && o.cutoff <= r * 1.6).slice(0, 4);
      if (match.length < 3) match = filteredOptions.filter(o => o.cutoff >= r).slice(0, 4);

      safety = filteredOptions.filter(o => o.cutoff > r * 1.6).slice(0, 4);
      if (safety.length < 3) safety = filteredOptions.slice(-4);
    } else if (r <= 2500) {
      // Mid Rankers (Rank 501 - 2500)
      ambitious = filteredOptions.filter(o => o.cutoff < r && o.cutoff >= r * 0.35).slice(0, 4);
      if (ambitious.length < 3) ambitious = filteredOptions.filter(o => o.cutoff < r).slice(-4);

      match = filteredOptions.filter(o => o.cutoff >= r && o.cutoff <= r * 1.45).slice(0, 4);
      if (match.length < 3) match = filteredOptions.filter(o => o.cutoff >= r).slice(0, 4);

      safety = filteredOptions.filter(o => o.cutoff > r * 1.45).slice(0, 4);
      if (safety.length < 3) safety = filteredOptions.filter(o => o.cutoff > r).slice(-4);
    } else if (r <= 4500) {
      // Competitive Passing Ranks (Rank 2501 - 4500)
      ambitious = filteredOptions.filter(o => o.cutoff < r && o.cutoff >= 1200).slice(0, 4);
      if (ambitious.length < 3) ambitious = filteredOptions.filter(o => o.cutoff < r).slice(-4);

      match = filteredOptions.filter(o => o.cutoff >= r && o.cutoff <= 4800).slice(0, 4);
      if (match.length < 3) match = filteredOptions.filter(o => o.cutoff >= r).slice(0, 4);

      safety = filteredOptions.filter(o => o.cutoff > 4000).slice(0, 4);
      if (safety.length < 3) safety = filteredOptions.slice(-4);
    } else {
      // Higher Passing Ranks (Rank 4501 - 15000)
      // Tier 1: Constituent late-round potential reach
      ambitious = filteredOptions.filter(o => o.campus !== 'Affiliated' && o.cutoff >= 2800).slice(0, 4);
      if (ambitious.length < 2) ambitious = filteredOptions.filter(o => o.campus !== 'Affiliated').slice(-4);

      // Tier 2: Premier TU Affiliated Colleges (competitive cutoff benchmarks)
      match = filteredOptions.filter(o => o.campus === 'Affiliated' && o.cutoff <= 4600).slice(0, 4);
      if (match.length < 3) match = filteredOptions.filter(o => o.cutoff <= 5000).slice(-4);

      // Tier 3: Confirmed admission TU Affiliated Colleges for pass candidates
      safety = filteredOptions.filter(o => o.campus === 'Affiliated' && o.cutoff >= 4700).slice(0, 4);
      if (safety.length < 3) safety = filteredOptions.filter(o => o.campus === 'Affiliated').slice(-4);
      if (safety.length === 0) safety = filteredOptions.slice(-4);
    }

    // Deduplicate choices across tiers
    const usedKeys = new Set<string>();
    const keyOf = (o: PriorityOption) => `${o.campusName || o.campus}-${o.prog}-${o.fee}`;

    const cleanAmbitious = ambitious.filter(o => {
      const k = keyOf(o);
      if (usedKeys.has(k)) return false;
      usedKeys.add(k);
      return true;
    });

    const cleanMatch = match.filter(o => {
      const k = keyOf(o);
      if (usedKeys.has(k)) return false;
      usedKeys.add(k);
      return true;
    });

    const cleanSafety = safety.filter(o => {
      const k = keyOf(o);
      if (usedKeys.has(k)) return false;
      usedKeys.add(k);
      return true;
    });

    setPriorityLists({
      ambitious: cleanAmbitious.length > 0 ? cleanAmbitious : filteredOptions.slice(0, 4),
      match: cleanMatch.length > 0 ? cleanMatch : filteredOptions.slice(4, 8),
      safety: cleanSafety.length > 0 ? cleanSafety : filteredOptions.slice(8, 12)
    });
  };

  const generatePriority = (e: SyntheticEvent) => {
    e.preventDefault();
    calculatePriorities(priorityRank, selectedFaculty);
  };

  const copyToClipboard = () => {
    if (!priorityLists) return;
    let text = `IOE priority form order\n`;
    text += `Rank: ${priorityRank}\n`;
    text += `Discipline: ${selectedFaculty === 'ALL' ? 'All disciplines' : selectedFaculty}\n`;
    text += `Order follows past closing ranks and demand. Put what you actually want to study first: IOE only moves you up your list, never down.\n`;

    let index = 1;
    TIERS.forEach(t => {
      const list = priorityLists[t.key];
      if (!list.length) return;
      text += `\n${t.title}\n`;
      list.forEach(o => {
        text += `${index++}. ${campusLabel(o)} - ${o.prog} (${feeLabel(o)}), past cutoff about ${o.cutoff}\n`;
      });
    });

    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    });
  };

  return (
    <div className="animate-fadeIn max-w-3xl">
      <PageHeader title="Priority form optimizer">
        Build a reach, target and safety order for your counseling form from your rank, past cutoffs and the IOE auto-upgrade rule.
      </PageHeader>

      <form onSubmit={generatePriority} className={`${card} p-5 sm:p-6 print:hidden`}>
        <div className="grid sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="priority-rank-input" className={field.label}>Your merit rank</label>
            <input
              id="priority-rank-input"
              type="number"
              inputMode="numeric"
              pattern="[0-9]*"
              placeholder="e.g. 1450"
              className={`${field.input} font-mono`}
              value={priorityRank}
              onChange={(e) => {
                setPriorityRank(e.target.value);
                if (validationError) setValidationError(null);
              }}
              required
              min="1"
              max="15000"
            />
            <p className={field.hint}>Any rank from 1 to 15,000</p>
          </div>
          <div>
            <label htmlFor="priority-faculty-filter" className={field.label}>Discipline</label>
            <select
              id="priority-faculty-filter"
              value={selectedFaculty}
              onChange={(e) => {
                setSelectedFaculty(e.target.value);
                if (priorityRank) calculatePriorities(priorityRank, e.target.value);
              }}
              className={`${field.input} cursor-pointer`}
            >
              <option value="ALL">All disciplines</option>
              {ALL_PROGRAMS.map((prog) => (
                <option key={prog} value={prog}>{prog}</option>
              ))}
            </select>
            <p className={field.hint}>Pick one, or keep all to follow overall demand</p>
          </div>
        </div>
        <button type="submit" className={`${btn.primary} mt-6 w-full sm:w-auto`}>Build my order</button>
        {validationError && (
          <p className={field.error} role="alert">{validationError}</p>
        )}
      </form>

      {priorityLists && (
        <section className="mt-10 animate-fadeIn" aria-labelledby="order-heading">
          <p className="pl-4 border-l-2 border-amber-500 text-sm text-slate-700 leading-relaxed">
            This order follows past closing ranks and what most students pick, not what suits you. IOE only moves you up your list, never down, so put the program and campus you actually want first, even above a more popular one.
          </p>

          <div className="mt-8 flex flex-wrap items-end justify-between gap-4 pb-2 border-b-2 border-slate-900">
            <div>
              <h2 id="order-heading" className={h2}>
                Suggested order for rank <span className="font-mono">{priorityRank}</span>
              </h2>
              <p className="mt-1 text-sm text-slate-500">{selectedFaculty === 'ALL' ? 'All disciplines' : selectedFaculty}</p>
            </div>
            <button type="button" onClick={copyToClipboard} className={`${btn.quiet} -mr-3 print:hidden`} aria-live="polite">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" aria-hidden="true">
                {copied
                  ? <path strokeLinecap="round" strokeLinejoin="round" d="m5 13 4 4L19 7" />
                  : <path strokeLinecap="round" strokeLinejoin="round" d="M8 8V5a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1h-3M5 8h10a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1Z" />}
              </svg>
              {copied ? 'Copied' : 'Copy the list'}
            </button>
          </div>

          {TIERS.map((t, ti) => {
            const list = priorityLists[t.key];
            // Numbering runs across the tiers, like the rows of the real form
            const offset = TIERS.slice(0, ti).reduce((n, x) => n + priorityLists[x.key].length, 0);
            return (
              <div key={t.key} className="mt-8">
                <h3 className="text-[15px] font-medium text-slate-900">{t.title}</h3>
                <p className="mt-1 text-sm text-slate-500">{t.hint}</p>
                {list.length ? (
                  <ol className="mt-3 border-t border-slate-200">
                    {list.map((o, i) => {
                      return (
                        <li key={`${o.campusName}-${o.prog}-${o.fee}`} className="py-3 border-b border-slate-200 grid grid-cols-[32px_minmax(0,1fr)_auto] gap-x-4 items-baseline">
                          <span className="font-mono text-sm text-slate-400">{String(offset + i + 1).padStart(2, '0')}</span>
                          <span className="min-w-0">
                            <span className="block text-[15px] text-slate-900">{campusLabel(o)}</span>
                            <span className="block text-sm text-slate-500">
                              {o.prog}
                              <span className="mx-2 text-slate-300">·</span>
                              {feeLabel(o)}
                              {o.notes && <><span className="mx-2 text-slate-300">·</span>{o.notes}</>}
                            </span>
                          </span>
                          <span className="text-sm" title="Past closing rank">
                            <Cutoff value={o.cutoff} />
                          </span>
                        </li>
                      );
                    })}
                  </ol>
                ) : (
                  <p className="mt-3 text-sm text-slate-500">Nothing fits here for this rank.</p>
                )}
              </div>
            );
          })}
        </section>
      )}

      <RelatedTools onNavigate={onNavigateTab} items={[['financials', 'College fees'], ['guide', 'Admission guide']]} />

      <InfoDisclaimer
        title="How the order is built"
        text="Constituent options are sorted by their first-round closing ranks for the open quota; affiliated colleges use rough unofficial estimates, since they do not publish closing ranks. Cutoffs move every year, so treat this as a starting point for your own form, not a promise of a seat."
      />
    </div>
  );
}
