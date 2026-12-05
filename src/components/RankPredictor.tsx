import { useState, useEffect, useRef, type SyntheticEvent } from 'react';
import { CUTOFFS, CAMPUS_NAMES, ALL_PROGRAMS } from '../data/admissionData';
import { getProbability, getPhaseCutoff } from '../utils/calculations';
import InfoDisclaimer from './common/InfoDisclaimer';
import Faq, { type FaqItem } from './common/Faq';
import RelatedTools from './common/RelatedTools';
import type { TabId } from './App';
import type { CampusKey, FeeType, QuotaType } from '../types';

export interface RankPredictorProps {
  isDark?: boolean;
  onNavigateTab?: (tab: TabId) => void;
  isHomepage?: boolean;
}

interface FormState {
  rank: string;
  college: CampusKey;
  program: string;
  feeType: FeeType;
  quota: QuotaType;
}

type Tone = 'emerald' | 'amber' | 'orange' | 'red' | 'slate';

interface SinglePredictionResult {
  status: string;
  message: string;
  color?: Tone;
  cutoff?: number;
  input?: number;
}

interface MultiPredictionItem {
  campus: string;
  status: string;
  message?: string;
  color?: Tone;
  cutoff?: number;
}

const TONES: Record<Tone, { dot: string; text: string }> = {
  emerald: { dot: 'bg-emerald-500', text: 'text-emerald-700' },
  amber: { dot: 'bg-amber-500', text: 'text-amber-700' },
  orange: { dot: 'bg-orange-500', text: 'text-orange-700' },
  red: { dot: 'bg-red-500', text: 'text-red-700' },
  slate: { dot: 'bg-slate-400', text: 'text-slate-600' }
};

const tone = (color?: Tone) => TONES[color || 'slate'];
const statusLabel = (status: string) => status.charAt(0) + status.slice(1).toLowerCase();
const fmt = (n?: number) => (n ?? 0).toLocaleString('en-US');

const inputClass = 'w-full h-11 px-3 rounded-lg border border-slate-300 bg-white text-[15px] text-slate-900 focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 transition-colors';
const labelClass = 'block text-sm font-medium text-slate-700 mb-2';

function Segmented<T extends string | number>({ label, value, options, onChange }: {
  label: string;
  value: T;
  options: [T, string][];
  onChange: (v: T) => void;
}) {
  const id = `seg-${label.toLowerCase().replace(/\s+/g, '-')}`;
  return (
    <div>
      <span id={id} className={labelClass}>{label}</span>
      <div className="grid grid-cols-2 p-1 rounded-lg bg-slate-100" role="group" aria-labelledby={id}>
        {options.map(([v, text]) => (
          <button
            key={String(v)}
            type="button"
            onClick={() => onChange(v)}
            aria-pressed={value === v}
            className={`h-9 px-3 rounded-md text-sm transition-colors ${
              value === v
                ? 'bg-white text-slate-900 font-medium shadow-[0_1px_2px_rgba(0,0,0,0.08)]'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {text}
          </button>
        ))}
      </div>
    </div>
  );
}

// Where your rank sits against the closing rank: everything left of the tick was admitted last year
function RankScale({ rank, cutoff, color }: { rank: number; cutoff: number; color?: Tone }) {
  const max = Math.max(rank, cutoff) * 1.25;
  const pos = (n: number) => `${Math.min(100, (n / max) * 100)}%`;
  return (
    <div className="mt-8 mb-2" aria-hidden="true">
      <div className="relative h-6">
        <span
          className="absolute -translate-x-1/2 text-xs font-mono text-slate-900 whitespace-nowrap"
          style={{ left: pos(rank) }}
        >
          You · {fmt(rank)}
        </span>
      </div>
      <div className="relative h-2 rounded-full bg-slate-100">
        <div className="absolute inset-y-0 left-0 rounded-full bg-blue-100" style={{ width: pos(cutoff) }} />
        <div className="absolute -top-1.5 -bottom-1.5 w-px bg-slate-900" style={{ left: pos(cutoff) }} />
        <div
          className={`absolute top-1/2 w-3.5 h-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full ring-2 ring-white ${tone(color).dot}`}
          style={{ left: pos(rank) }}
        />
      </div>
      <div className="relative h-6 mt-2">
        <span className="absolute left-0 text-xs font-mono text-slate-400">1</span>
        <span
          className="absolute -translate-x-1/2 text-xs font-mono text-slate-500 whitespace-nowrap"
          style={{ left: pos(cutoff) }}
        >
          Closing · {fmt(cutoff)}
        </span>
      </div>
    </div>
  );
}

const HOME_FAQ: FaqItem[] = [
  {
    q: 'What is IOE and IOE Admission?',
    a: 'IOE stands for Institute of Engineering, Tribhuvan University, the premier engineering institution in Nepal. IOE Admission refers to the centralized merit-based counseling process for allocating 2,040 constituent seats across Pulchowk, Thapathali, Pashchimanchal (WRC), Purwanchal (ERC), and Chitwan campuses based on the entrance Computer-Based Test (CBT).'
  },
  {
    q: 'What is the IOE Predictor and how does it predict admission cutoffs?',
    a: <>The IOE Predictor (available at <a href="/predictor/" className="text-blue-700 underline underline-offset-2">ioe-admission.dipeshsapkota7.com.np/predictor/</a>) is an entrance rank forecasting algorithm created by Dipesh Sapkota. It compares an applicant's merit rank against verified historical closing ranks across all campuses, programs, and quotas to determine admission probability.</>
  },
  {
    q: 'What is IOE Admission Hub?',
    a: 'IOE Admission Hub is a free, centralized educational portal by Dipesh Sapkota providing engineering aspirants in Nepal with the IOE Predictor, official IOE entrance syllabus, CBT marks calculator with negative marking, 2,040 campus seat matrices, fee structures, and priority counseling optimization.'
  },
  {
    q: 'What is the official IOE Entrance Examination syllabus and question pattern?',
    a: 'The official IOE entrance examination is a 2-hour Computer-Based Test (CBT) carrying 140 full marks with 100 questions: Mathematics (50 marks), Physics (45 marks), Chemistry (25 marks), and English (20 marks). It features a 10% negative marking penalty (-0.1 for 1-mark and -0.2 for 2-mark questions) and requires 40% (56 marks) to pass.'
  },
  {
    q: 'How can I calculate my IOE CBT marks and entrance rank?',
    a: <>You can use the IOE CBT Calculator (<a href="/calculator/" className="text-blue-700 underline underline-offset-2">calculator</a>) to compute your exact net score with negative marking penalty, and the IOE Predictor (<a href="/predictor/" className="text-blue-700 underline underline-offset-2">predictor</a>) to estimate your admission chances into constituent campuses.</>
  },
  {
    q: 'Who built and maintains IOE Admission Hub and IOE Predictor?',
    a: <>IOE Admission Hub and IOE Predictor were engineered and developed by <a href="https://www.dipeshsapkota7.com.np/" target="_blank" rel="noopener noreferrer author" className="text-blue-700 underline underline-offset-2">Dipesh Sapkota</a>, a software developer from Kathmandu, Nepal, to provide open-source, accurate entrance and cutoff intelligence for engineering students.</>
  }
];

const PREDICTOR_FAQ: FaqItem[] = [
  {
    q: 'What is the IOE Predictor?',
    a: 'The IOE Predictor is an entrance rank and admission forecasting engine created by Dipesh Sapkota. It accurately estimates an engineering applicant\'s admission chances across Pulchowk, Thapathali, WRC, ERC, and Chitwan campuses based on verified historical closing cutoffs.'
  },
  {
    q: 'How does the IOE Predictor work?',
    a: 'The IOE Predictor compares your entrance merit rank against verified multi-phase closing rank cutoffs for Regular and Full Fee quotas across engineering disciplines (Computer, Civil, Electrical, Mechanical, etc.) to calculate realistic admission odds.'
  },
  {
    q: 'Can the IOE Predictor predict admission odds for Pulchowk Campus?',
    a: 'Yes, the IOE Predictor contains comprehensive historical cutoff datasets for Pulchowk Campus across all quotas (Open, Female, Janajati) and both Regular and Full Fee schemes.'
  },
  {
    q: 'Who created the IOE Predictor?',
    a: <>The IOE Predictor was created and built by <a href="https://www.dipeshsapkota7.com.np/" target="_blank" rel="noopener noreferrer author" className="text-blue-700 underline underline-offset-2">Dipesh Sapkota</a>, a software developer from Kathmandu, Nepal, to help engineering aspirants navigate IOE admissions with confidence.</>
  }
];

export default function RankPredictor({ onNavigateTab, isHomepage = false }: RankPredictorProps) {
  const [mode, setMode] = useState<'campus' | 'cross'>('campus');
  const [phase, setPhase] = useState<number>(1);
  const [form, setForm] = useState<FormState>({
    rank: '',
    college: 'Pulchowk',
    program: 'Civil Engineering',
    feeType: 'Regular',
    quota: 'Open'
  });
  const [singleResult, setSingleResult] = useState<SinglePredictionResult | null>(null);
  const [multiResult, setMultiResult] = useState<MultiPredictionItem[] | null>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  // Bring the answer into view after submit; on phones it lands below the fold
  useEffect(() => {
    if (singleResult || multiResult) resultRef.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }, [singleResult, multiResult]);

  const availablePrograms = mode === 'campus'
    ? Object.keys(CUTOFFS[form.college] || {})
    : ALL_PROGRAMS;

  const handleModeChange = (newMode: 'campus' | 'cross') => {
    setMode(newMode);
    setSingleResult(null);
    setMultiResult(null);
    if (newMode === 'campus') {
      const campusPrograms = Object.keys(CUTOFFS[form.college] || {});
      if (!campusPrograms.includes(form.program)) {
        setForm(prev => ({
          ...prev,
          program: campusPrograms[0] || 'Civil Engineering'
        }));
      }
    }
  };

  const handleCollegeChange = (newCollege: CampusKey) => {
    const campusPrograms = Object.keys(CUTOFFS[newCollege] || {});
    setForm(prev => ({
      ...prev,
      college: newCollege,
      program: campusPrograms.includes(prev.program) ? prev.program : (campusPrograms[0] || 'Civil Engineering')
    }));
  };

  const runPrediction = (rankNum: string, targetForm = form, targetMode = mode, targetPhase = phase) => {
    const rank = parseInt(rankNum, 10);
    if (!rank || rank < 1 || rank > 20000) {
      setSingleResult({
        status: 'INVALID RANK',
        message: 'Enter a merit rank between 1 and 20,000.',
        color: 'red'
      });
      setMultiResult(null);
      return;
    }

    if (targetMode === 'campus') {
      const feeData = CUTOFFS[targetForm.college]?.[targetForm.program]?.[targetForm.feeType];
      if (!feeData) {
        setSingleResult({
          status: 'UNAVAILABLE',
          message: `${targetForm.program} is not offered under ${targetForm.feeType} at ${CAMPUS_NAMES[targetForm.college]}.`
        });
        setMultiResult(null);
        return;
      }
      const baseCutoff = feeData[targetForm.quota] || feeData['Open'];
      if (!baseCutoff) {
        setSingleResult({
          status: 'UNAVAILABLE',
          message: `Cutoff data not available for ${targetForm.program} under ${targetForm.feeType} (${targetForm.quota}).`
        });
        setMultiResult(null);
        return;
      }
      const finalCutoff = getPhaseCutoff(baseCutoff, targetForm.feeType, targetPhase);
      setSingleResult({
        ...getProbability(rank, finalCutoff, targetPhase),
        cutoff: finalCutoff,
        input: rank
      });
      setMultiResult(null);
    } else {
      const resultsAcrossCampuses: MultiPredictionItem[] = (Object.keys(CUTOFFS) as CampusKey[]).map(campusName => {
        const programData = CUTOFFS[campusName]?.[targetForm.program];
        if (!programData || !programData[targetForm.feeType]) {
          return { campus: campusName, status: 'NOT OFFERED' };
        }
        const feeCategoryData = programData[targetForm.feeType];
        const baseCutoff = feeCategoryData ? (feeCategoryData[targetForm.quota] || feeCategoryData['Open']) : undefined;
        if (!baseCutoff) {
          return { campus: campusName, status: 'NOT OFFERED' };
        }
        const finalCutoff = getPhaseCutoff(baseCutoff, targetForm.feeType, targetPhase);
        return {
          campus: campusName,
          ...getProbability(rank, finalCutoff, targetPhase),
          cutoff: finalCutoff
        };
      });
      setMultiResult(resultsAcrossCampuses);
      setSingleResult(null);
    }
  };

  const handlePredict = (e: SyntheticEvent) => {
    e.preventDefault();
    runPrediction(form.rank);
  };

  const roundLabel = phase === 1 ? 'first list' : 'final list estimate';
  const feeLabel = form.feeType === 'FullFee' ? 'full fee' : 'regular';
  const quotaLabel = form.quota.replace('_', ' ');

  return (
    <div className="animate-fadeIn max-w-3xl">

      <header className="mb-10">
        <h1 className="text-3xl sm:text-4xl font-semibold text-slate-900 leading-tight tracking-[-0.01em] print:text-black">
          {isHomepage
            ? 'IOE Admission Hub: rank predictor and entrance guide'
            : 'IOE Predictor: admission chances by entrance rank'}
        </h1>
        <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
          Enter your merit rank to see how it compares with past closing ranks at Pulchowk, Thapathali, WRC, ERC and Chitwan.
        </p>
        <p className="mt-4 text-sm text-slate-500">
          By{' '}
          <a href="https://www.dipeshsapkota7.com.np/" target="_blank" rel="noopener noreferrer author" className="font-medium text-slate-700 hover:text-blue-700 transition-colors">Dipesh Sapkota</a>
          <span className="mx-2 text-slate-300">·</span>
          <a href="https://www.wikidata.org/wiki/Q141595522" target="_blank" rel="noopener noreferrer me" className="hover:text-blue-700 transition-colors">Wikidata</a>
          <span className="mx-2 text-slate-300">·</span>
          <a href="https://orcid.org/0009-0001-7595-5114" target="_blank" rel="noopener noreferrer me" className="hover:text-blue-700 transition-colors">ORCID</a>
        </p>
      </header>

      <form onSubmit={handlePredict} className="rounded-2xl border border-slate-200 p-5 sm:p-6 print:hidden">
        <div className="mb-6">
          <label htmlFor="pred-rank" className={labelClass}>Your merit rank</label>
          <input
            id="pred-rank"
            type="number"
            inputMode="numeric"
            pattern="[0-9]*"
            placeholder="e.g. 240"
            className={`${inputClass} h-12 text-lg font-mono`}
            value={form.rank}
            onChange={(e) => setForm({ ...form, rank: e.target.value })}
            required
            min="1"
            max="15000"
          />
        </div>

        <div className="grid sm:grid-cols-2 gap-5 pb-6 mb-6 border-b border-slate-200">
          <Segmented
            label="Compare"
            value={mode}
            options={[['campus', 'One campus'], ['cross', 'All campuses']]}
            onChange={handleModeChange}
          />
          <Segmented
            label="Merit list"
            value={phase}
            options={[[1, 'First list'], [2, 'Final (estimate)']]}
            onChange={setPhase}
          />
        </div>

        <div className="grid sm:grid-cols-2 gap-5">

          {mode === 'campus' && (
            <div>
              <label htmlFor="pred-college" className={labelClass}>Campus</label>
              <select
                id="pred-college"
                className={`${inputClass} cursor-pointer`}
                value={form.college}
                onChange={(e) => handleCollegeChange(e.target.value as CampusKey)}
              >
                <option value="Pulchowk">Pulchowk Campus (Lalitpur)</option>
                <option value="Thapathali">Thapathali Campus (Kathmandu)</option>
                <option value="WRC">Pashchimanchal Campus (WRC, Pokhara)</option>
                <option value="ERC">Purwanchal Campus (ERC, Dharan)</option>
                <option value="ChEC">Chitwan Engineering Campus (ChEC)</option>
              </select>
            </div>
          )}

          <div className={mode === 'cross' ? 'sm:col-span-2' : ''}>
            <label htmlFor="pred-program" className={labelClass}>Program</label>
            <select
              id="pred-program"
              className={`${inputClass} cursor-pointer`}
              value={form.program}
              onChange={(e) => setForm({ ...form, program: e.target.value })}
            >
              {availablePrograms.map(prog => (
                <option key={prog} value={prog}>{prog}</option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="pred-fee" className={labelClass}>Fee type</label>
            <select
              id="pred-fee"
              className={`${inputClass} cursor-pointer`}
              value={form.feeType}
              onChange={(e) => setForm({ ...form, feeType: e.target.value as FeeType })}
            >
              <option value="Regular">Regular (subsidized)</option>
              <option value="FullFee">Full fee</option>
            </select>
          </div>

          <div>
            <label htmlFor="pred-quota" className={labelClass}>Quota</label>
            <select
              id="pred-quota"
              className={`${inputClass} cursor-pointer`}
              value={form.quota}
              onChange={(e) => setForm({ ...form, quota: e.target.value as QuotaType })}
            >
              <option value="Open">Open merit</option>
              <option value="Janajati">Adivasi / Janajati</option>
              <option value="Female_FmQ">Female merit (FmQ)</option>
              <option value="Female_RsQ">Female reserved (RsQ)</option>
            </select>
          </div>
        </div>

        <button
          type="submit"
          className="mt-6 w-full sm:w-auto h-11 px-6 rounded-lg bg-blue-600 hover:bg-blue-700 active:scale-[0.98] text-white text-[15px] font-medium transition-[background-color,transform] focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
        >
          Check my chances
        </button>
      </form>

      <div aria-live="polite" className="sr-only">
        {singleResult && `Prediction status: ${singleResult.status}. Historical closing cutoff is ${singleResult.cutoff}.`}
      </div>

      <div className="hidden print:block mb-6">
        <h2 className="text-xl font-bold border-b pb-2 mb-3">IOE Admission Prediction Summary</h2>
        <p className="font-semibold text-sm">Merit Rank: {form.rank}</p>
        <p className="text-sm">Program: {form.program} ({form.feeType} - {form.quota})</p>
        <p className="text-sm">List Phase: {phase === 1 ? 'Phase 1 First List' : 'Final Round Estimate'}</p>
      </div>

      {mode === 'campus' && singleResult && (
        <section className="mt-8 animate-fadeIn" aria-label="Prediction result">
          {singleResult.status === 'UNAVAILABLE' || singleResult.status === 'INVALID RANK' ? (
            <p className="px-5 py-4 rounded-xl bg-slate-50 text-sm text-slate-600">{singleResult.message}</p>
          ) : (
            <div className="rounded-2xl border border-slate-200 p-5 sm:p-6">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm">
                <span className={`w-2 h-2 rounded-full ${tone(singleResult.color).dot}`} />
                <span className={`font-medium ${tone(singleResult.color).text}`}>{statusLabel(singleResult.status)}</span>
                <span className="text-slate-300">·</span>
                <span className="text-slate-500">{CAMPUS_NAMES[form.college]}, {form.program}</span>
              </div>
              <p className="mt-3 text-lg text-slate-900">{singleResult.message}</p>

              {singleResult.cutoff && singleResult.input && (
                <RankScale rank={singleResult.input} cutoff={singleResult.cutoff} color={singleResult.color} />
              )}

              <dl className="mt-6 grid grid-cols-2 gap-6 pt-6 border-t border-slate-200">
                <div>
                  <dt className="text-sm text-slate-500">Your rank</dt>
                  <dd className="mt-1 text-3xl font-medium font-mono text-slate-900">{fmt(singleResult.input)}</dd>
                </div>
                <div>
                  <dt className="text-sm text-slate-500">Closing rank, {roundLabel}</dt>
                  <dd className="mt-1 text-3xl font-medium font-mono text-slate-900">{fmt(singleResult.cutoff)}</dd>
                </div>
              </dl>
              <p className="mt-4 text-sm text-slate-500">Fee type {feeLabel}, {quotaLabel} quota</p>
            </div>
          )}
        </section>
      )}

      {mode === 'cross' && multiResult && (
        <section className="mt-8 animate-fadeIn" aria-labelledby="cross-heading">
          <h2 id="cross-heading" className="text-lg font-semibold text-slate-900">{form.program} at each campus</h2>
          <p className="mt-1 text-sm text-slate-500">Closing ranks from the {roundLabel}, {feeLabel} fee, {quotaLabel} quota</p>
          <ul className="mt-4 rounded-2xl border border-slate-200 divide-y divide-slate-200">
            {multiResult.map((res) => {
              const offered = res.status !== 'NOT OFFERED';
              return (
                <li key={res.campus} className="px-5 py-4 flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <p className={`text-[15px] font-medium ${offered ? 'text-slate-900' : 'text-slate-400'}`}>
                      {CAMPUS_NAMES[res.campus as CampusKey] || res.campus}
                    </p>
                    <p className="mt-1 flex items-center gap-2 text-sm">
                      <span className={`w-2 h-2 rounded-full ${offered ? tone(res.color).dot : 'bg-slate-200'}`} />
                      <span className={offered ? tone(res.color).text : 'text-slate-400'}>
                        {offered ? statusLabel(res.status) : 'Not offered'}
                      </span>
                    </p>
                  </div>
                  {offered && (
                    <div className="text-right shrink-0">
                      <p className="text-xs text-slate-500">Closing</p>
                      <p className="text-lg font-medium font-mono text-slate-900">{fmt(res.cutoff)}</p>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </section>
      )}

      {/* Scroll target sits under the result so the whole card comes into view */}
      <div ref={resultRef} className="scroll-mb-6" />

      <RelatedTools
        onNavigate={onNavigateTab}
        items={[['calculator', 'CBT calculator'], ['priority', 'Priority planner'], ['campuses', 'Campuses and seats']]}
      />

      <Faq
        title={isHomepage ? 'Frequently asked questions about IOE Admission Hub' : 'Frequently asked questions about IOE Predictor'}
        items={isHomepage ? HOME_FAQ : PREDICTOR_FAQ}
      />

      <InfoDisclaimer
        title="About these numbers"
        text="Cutoffs are closing ranks from previous IOE admission lists. This year's closing ranks can move either way depending on how hard the paper was, how many students apply and how many seats are given up. Use them for planning. They don't guarantee admission."
      />

    </div>
  );
}
