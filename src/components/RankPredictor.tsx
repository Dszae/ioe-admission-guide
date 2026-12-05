import { useState, useEffect, useRef, type SyntheticEvent } from 'react';
import { CUTOFFS, FINAL_CUTOFFS_2083, CAMPUS_NAMES, ALL_PROGRAMS } from '../data/admissionData';
import { getProbability, getPhaseCutoff } from '../utils/calculations';
import InfoDisclaimer from './common/InfoDisclaimer';
import Faq, { type FaqItem } from './common/Faq';
import RelatedTools from './common/RelatedTools';
import { PageHeader, Segmented, Stat, Cutoff, Status, field, btn, card, fmt, toneDot, type Tone } from './common/ui';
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

interface SinglePredictionResult {
  status: string;
  message: string;
  color?: string;
  cutoff?: number;
  input?: number;
}

const CAMPUS_KEYS = Object.keys(CUTOFFS) as CampusKey[];
const QUOTA_LABEL: Record<string, string> = {
  Open: 'Open merit',
  Janajati: 'Adivasi / Janajati',
  Female_FmQ: 'Female merit',
  Female_RsQ: 'Female reserved'
};

const toTone = (color?: string): Tone =>
  ({ emerald: 'good', amber: 'warn', orange: 'risk', red: 'bad' } as Record<string, Tone>)[color || ''] || 'none';
const statusLabel = (status: string) => status.charAt(0) + status.slice(1).toLowerCase();

// Closing rank for one campus/program under the chosen fee, quota and round, or null if not offered
function closingRank(campus: CampusKey, program: string, feeType: FeeType, quota: QuotaType, phase: number): number | null {
  if (phase > 1) {
    const finalData = FINAL_CUTOFFS_2083[campus]?.[program]?.[feeType];
    if (finalData) {
      return Math.max(finalData[quota] || 0, finalData.Open);
    }
  }
  const feeData = CUTOFFS[campus]?.[program]?.[feeType];
  const base = feeData ? Math.max(feeData[quota] || 0, feeData.Open) : undefined;
  return base ? getPhaseCutoff(base, feeType, phase) : null;
}

// Where your rank sits against the closing rank: everything left of the tick got in last time
function RankScale({ rank, cutoff, tone }: { rank: number; cutoff: number; tone: Tone }) {
  const max = Math.max(rank, cutoff) * 1.25;
  const pos = (n: number) => `${Math.min(100, (n / max) * 100)}%`;
  return (
    <div className="mt-8 mb-2" aria-hidden="true">
      <div className="relative h-6">
        <span className="absolute -translate-x-1/2 text-xs font-mono text-slate-900 whitespace-nowrap" style={{ left: pos(rank) }}>
          You {fmt(rank)}
        </span>
      </div>
      <div className="relative h-2 rounded-full bg-slate-100">
        <div className="absolute inset-y-0 left-0 rounded-full bg-ink-soft" style={{ width: pos(cutoff) }} />
        <div className="absolute -top-2 -bottom-2 w-px bg-ink" style={{ left: pos(cutoff) }} />
        <div
          className={`absolute top-1/2 w-3.5 h-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full ring-2 ring-white ${toneDot(tone)}`}
          style={{ left: pos(rank) }}
        />
      </div>
      <div className="relative h-6 mt-2">
        <span className="absolute left-0 text-xs font-mono text-slate-400">1</span>
        <span className="absolute -translate-x-1/2 text-xs font-mono text-ink whitespace-nowrap" style={{ left: pos(cutoff) }}>
          Closing {fmt(cutoff)}
        </span>
      </div>
    </div>
  );
}

// The page's one rich element: past closing ranks set like a printed merit list, with your rank ruled in
function MeritList({ form, mode, phase, rank, showStatus }: {
  form: FormState;
  mode: 'campus' | 'cross';
  phase: number;
  rank: number | null;
  showStatus: boolean;
}) {
  const rows = (mode === 'campus'
    ? Object.keys(CUTOFFS[form.college] || {}).map((program) => ({
        key: program,
        label: program.replace(', Communication and Information', ', Comm. & Info.'),
        cutoff: closingRank(form.college, program, form.feeType, form.quota, phase),
        selected: program === form.program
      }))
    : CAMPUS_KEYS.map((campus) => ({
        key: campus,
        label: CAMPUS_NAMES[campus],
        cutoff: closingRank(campus, form.program, form.feeType, form.quota, phase),
        selected: false
      }))
  )
    .filter((r): r is { key: string; label: string; cutoff: number; selected: boolean } => r.cutoff !== null)
    .sort((a, b) => a.cutoff - b.cutoff);

  const lineAt = rank ? rows.filter((r) => r.cutoff < rank).length : -1;
  const reachable = rank ? rows.length - lineAt : 0;

  const youLine = (
    <li key="you-line" className="relative h-8 flex items-center" aria-label={`Your rank ${rank} falls here`}>
      <span className="absolute inset-x-0 top-1/2 h-px bg-ink" aria-hidden="true" />
      <span className="relative ml-auto pl-3 bg-white text-xs font-mono font-medium text-ink">You {fmt(rank)}</span>
    </li>
  );

  return (
    <aside className={`${card} p-5 sm:p-6`} aria-labelledby="merit-list-heading">
      <h2 id="merit-list-heading" className="text-base font-medium text-slate-900">Past closing ranks</h2>
      <p className="mt-1 text-sm text-slate-500">
        {mode === 'campus' ? CAMPUS_NAMES[form.college] : form.program}, {form.feeType === 'FullFee' ? 'full fee' : 'regular'}, {QUOTA_LABEL[form.quota] || form.quota}, {phase === 1 ? 'first list' : 'final list'}
      </p>

      <div className="mt-5 flex justify-between text-xs text-slate-500 pb-2 border-b-2 border-slate-900">
        <span>{mode === 'campus' ? 'Program' : 'Campus'}</span>
        <span>Closing rank</span>
      </div>

      {rows.length === 0 ? (
        <p className="py-6 text-sm text-slate-500">No cutoff data for this combination.</p>
      ) : (
        <ol className="divide-y divide-slate-100">
          {rows.flatMap((row, i) => {
            const out = rank !== null && i < lineAt;
            const tone: Tone = rank === null ? 'none' : toTone(getProbability(rank, row.cutoff, phase).color);
            const item = (
              <li
                key={row.key}
                className={`py-3 flex items-center justify-between gap-4 text-sm ${row.selected ? 'bg-ink-soft -mx-3 px-3 rounded-md' : ''}`}
              >
                <span className={`min-w-0 ${out ? 'text-slate-400' : 'text-slate-800'} ${row.selected ? 'font-medium' : ''}`}>
                  {showStatus && rank !== null && (
                    <span aria-hidden="true" className={`inline-block w-2 h-2 mr-2 rounded-full align-middle ${toneDot(tone)}`} />
                  )}
                  {row.label}
                </span>
                <Cutoff value={row.cutoff} muted={out} />
              </li>
            );
            return i === lineAt ? [youLine, item] : [item];
          })}
          {rank !== null && lineAt === rows.length && youLine}
        </ol>
      )}

      <p className="mt-4 pt-4 border-t border-slate-200 text-sm text-slate-500 leading-relaxed">
        {rank === null
          ? 'Enter your rank and it will be ruled into this list.'
          : reachable === 0
            ? (phase === 1
              ? 'Every option here closed before your rank in the first list. Try the final list, another quota or full fee.'
              : 'Every option here closed before your rank in the final list. Try another quota, full fee or an affiliated college.')
            : `${reachable} of ${rows.length} closed at or after your rank last time.`}
      </p>
    </aside>
  );
}

const HOME_FAQ: FaqItem[] = [
  {
    q: 'What is IOE and IOE Admission?',
    a: 'IOE stands for Institute of Engineering, Tribhuvan University, the premier engineering institution in Nepal. IOE Admission refers to the centralized merit-based counseling process for allocating 2,040 constituent seats across Pulchowk, Thapathali, Pashchimanchal (WRC), Purwanchal (ERC), and Chitwan campuses based on the entrance Computer-Based Test (CBT).'
  },
  {
    q: 'What is the IOE Predictor and how does it predict admission cutoffs?',
    a: <>The IOE Predictor (available at <a href="/predictor/" className="text-ink underline underline-offset-2 decoration-ink/30 hover:decoration-ink">ioe-admission.dipeshsapkota7.com.np/predictor/</a>) is an entrance rank forecasting algorithm created by Dipesh Sapkota. It compares an applicant's merit rank against verified historical closing ranks across all campuses, programs, and quotas to determine admission probability.</>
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
    a: <>You can use the IOE CBT Calculator (<a href="/calculator/" className="text-ink underline underline-offset-2 decoration-ink/30 hover:decoration-ink">calculator</a>) to compute your exact net score with negative marking penalty, and the IOE Predictor (<a href="/predictor/" className="text-ink underline underline-offset-2 decoration-ink/30 hover:decoration-ink">predictor</a>) to estimate your admission chances into constituent campuses.</>
  },
  {
    q: 'Who built and maintains IOE Admission Hub and IOE Predictor?',
    a: <>IOE Admission Hub and IOE Predictor were engineered and developed by <a href="https://www.dipeshsapkota7.com.np/" target="_blank" rel="noopener noreferrer author" className="text-ink underline underline-offset-2 decoration-ink/30 hover:decoration-ink">Dipesh Sapkota</a>, a Computer Engineering student at IOE Thapathali Campus, Kathmandu, to provide open-source, accurate entrance and cutoff intelligence for engineering students.</>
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
    a: <>The IOE Predictor was created and built by <a href="https://www.dipeshsapkota7.com.np/" target="_blank" rel="noopener noreferrer author" className="text-ink underline underline-offset-2 decoration-ink/30 hover:decoration-ink">Dipesh Sapkota</a>, a Computer Engineering student at IOE Thapathali Campus, Kathmandu, to help engineering aspirants navigate IOE admissions with confidence.</>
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
  const [result, setResult] = useState<SinglePredictionResult | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const resultRef = useRef<HTMLDivElement>(null);

  const typedRank = parseInt(form.rank, 10);
  const liveRank = typedRank >= 1 && typedRank <= 20000 ? typedRank : null;

  // Bring the answer into view after submit; on phones it lands below the fold
  useEffect(() => {
    if (submitted) resultRef.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }, [submitted, result]);

  const availablePrograms = mode === 'campus'
    ? Object.keys(CUTOFFS[form.college] || {})
    : ALL_PROGRAMS;

  const update = (patch: Partial<FormState>) => {
    setForm((prev) => ({ ...prev, ...patch }));
    setSubmitted(false);
    setResult(null);
  };

  const handleModeChange = (newMode: 'campus' | 'cross') => {
    setMode(newMode);
    setSubmitted(false);
    setResult(null);
    if (newMode === 'campus') {
      const campusPrograms = Object.keys(CUTOFFS[form.college] || {});
      if (!campusPrograms.includes(form.program)) {
        setForm((prev) => ({ ...prev, program: campusPrograms[0] || 'Civil Engineering' }));
      }
    }
  };

  const handleCollegeChange = (newCollege: CampusKey) => {
    const campusPrograms = Object.keys(CUTOFFS[newCollege] || {});
    update({
      college: newCollege,
      program: campusPrograms.includes(form.program) ? form.program : (campusPrograms[0] || 'Civil Engineering')
    });
  };

  const handlePredict = (e: SyntheticEvent) => {
    e.preventDefault();
    const rank = parseInt(form.rank, 10);
    setSubmitted(true);
    if (!rank || rank < 1 || rank > 20000) {
      setResult({ status: 'INVALID RANK', message: 'Enter a merit rank between 1 and 20,000.' });
      return;
    }
    if (mode === 'cross') {
      setResult(null);
      return;
    }
    const cutoff = closingRank(form.college, form.program, form.feeType, form.quota, phase);
    if (!cutoff) {
      setResult({ status: 'UNAVAILABLE', message: `${form.program} has no ${form.feeType === 'FullFee' ? 'full fee' : 'regular'} cutoff data at ${CAMPUS_NAMES[form.college]}.` });
      return;
    }
    setResult({ ...getProbability(rank, cutoff, phase), cutoff, input: rank });
  };

  const roundLabel = phase === 1 ? 'first list' : 'final list';

  return (
    <div className="animate-fadeIn">

      <PageHeader
        title={isHomepage ? 'IOE Admission Hub: rank predictor and entrance guide' : 'IOE Predictor: admission chances by entrance rank'}
        meta={
          <>
            By{' '}
            <a href="https://www.dipeshsapkota7.com.np/" target="_blank" rel="noopener noreferrer author" className="font-medium text-slate-700 hover:text-ink transition-colors">Dipesh Sapkota</a>
          </>
        }
      >
        Enter your merit rank to see how it compares with past closing ranks at Pulchowk, Thapathali, WRC, ERC and Chitwan.
      </PageHeader>

      <div className="grid lg:grid-cols-[minmax(0,1fr)_340px] gap-8 lg:gap-10 items-start">
        <div className="min-w-0">
          <form onSubmit={handlePredict} className={`${card} p-5 sm:p-6 print:hidden`}>
            <div className="mb-6">
              <label htmlFor="pred-rank" className={field.label}>Your merit rank</label>
              <input
                id="pred-rank"
                type="number"
                inputMode="numeric"
                pattern="[0-9]*"
                placeholder="e.g. 240"
                className={`${field.input} h-12 text-lg font-mono`}
                value={form.rank}
                onChange={(e) => update({ rank: e.target.value })}
                required
                min="1"
                max="20000"
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-5 pb-6 mb-6 border-b border-slate-200">
              <Segmented label="Compare" value={mode} options={[['campus', 'One campus'], ['cross', 'All campuses']] as const} onChange={handleModeChange} />
              <Segmented label="Merit list" value={phase} options={[[1, 'First list'], [2, 'Final list']] as const} onChange={(v) => { setPhase(v); setSubmitted(false); setResult(null); }} />
            </div>

            <div className="grid sm:grid-cols-2 gap-5">
              {mode === 'campus' && (
                <div>
                  <label htmlFor="pred-college" className={field.label}>Campus</label>
                  <select id="pred-college" className={`${field.input} cursor-pointer`} value={form.college} onChange={(e) => handleCollegeChange(e.target.value as CampusKey)}>
                    <option value="Pulchowk">Pulchowk Campus (Lalitpur)</option>
                    <option value="Thapathali">Thapathali Campus (Kathmandu)</option>
                    <option value="WRC">Pashchimanchal Campus (WRC, Pokhara)</option>
                    <option value="ERC">Purwanchal Campus (ERC, Dharan)</option>
                    <option value="ChEC">Chitwan Engineering Campus (ChEC)</option>
                  </select>
                </div>
              )}

              <div className={mode === 'cross' ? 'sm:col-span-2' : ''}>
                <label htmlFor="pred-program" className={field.label}>Program</label>
                <select id="pred-program" className={`${field.input} cursor-pointer`} value={form.program} onChange={(e) => update({ program: e.target.value })}>
                  {availablePrograms.map((prog) => (
                    <option key={prog} value={prog}>{prog}</option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="pred-fee" className={field.label}>Fee type</label>
                <select id="pred-fee" className={`${field.input} cursor-pointer`} value={form.feeType} onChange={(e) => update({ feeType: e.target.value as FeeType })}>
                  <option value="Regular">Regular (subsidized)</option>
                  <option value="FullFee">Full fee</option>
                </select>
              </div>

              <div>
                <label htmlFor="pred-quota" className={field.label}>Quota</label>
                <select id="pred-quota" className={`${field.input} cursor-pointer`} value={form.quota} onChange={(e) => update({ quota: e.target.value as QuotaType })}>
                  <option value="Open">Open merit</option>
                  <option value="Janajati">Adivasi / Janajati</option>
                  <option value="Female_FmQ">Female merit (FmQ)</option>
                  <option value="Female_RsQ">Female reserved (RsQ)</option>
                </select>
              </div>
            </div>

            <button type="submit" className={`${btn.primary} mt-6 w-full sm:w-auto`}>
              {mode === 'cross' ? 'Compare campuses' : 'Check my chances'}
            </button>
          </form>

          <div aria-live="polite" className="sr-only">
            {result && `Prediction status: ${result.status}. Historical closing cutoff is ${result.cutoff}.`}
          </div>

          <div className="hidden print:block mb-6">
            <h2 className="text-xl font-medium border-b pb-2 mb-3">IOE admission prediction summary</h2>
            <p className="text-sm">Merit rank: {form.rank}</p>
            <p className="text-sm">Program: {form.program} ({form.feeType}, {form.quota})</p>
            <p className="text-sm">Merit list: {phase === 1 ? 'first list' : 'final list'}</p>
          </div>

          {submitted && result && (
            <section className="mt-6 animate-fadeIn" aria-label="Prediction result">
              {!result.cutoff ? (
                <p className="px-5 py-4 rounded-xl bg-slate-50 text-sm text-slate-600">{result.message}</p>
              ) : (
                <div className={`${card} p-5 sm:p-6`}>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <Status tone={toTone(result.color)}><span className="font-medium">{statusLabel(result.status)}</span></Status>
                    <span className="text-sm text-slate-500">{CAMPUS_NAMES[form.college]}, {form.program}</span>
                  </div>
                  <p className="mt-3 text-lg text-slate-900">{result.message}</p>

                  <RankScale rank={result.input!} cutoff={result.cutoff} tone={toTone(result.color)} />

                  <dl className="mt-6 grid grid-cols-2 gap-6 pt-6 border-t border-slate-200">
                    <Stat label="Your rank" value={fmt(result.input)} />
                    <Stat label={`Closing rank, ${roundLabel}`} value={fmt(result.cutoff)} />
                  </dl>
                </div>
              )}
            </section>
          )}

          {submitted && mode === 'cross' && liveRank && (
            <p className="mt-6 px-5 py-4 rounded-xl bg-ink-soft text-sm text-slate-700 animate-fadeIn">
              Your rank is ruled into the list of campuses{' '}
              <span className="hidden lg:inline">on the right</span>
              <span className="lg:hidden">below</span>
              . Campuses under your line closed at or after {fmt(liveRank)} last time.
            </p>
          )}

          {/* Scroll target sits under the result so the whole card comes into view */}
          <div ref={resultRef} className="scroll-mb-6" />
        </div>

        <div className="lg:sticky lg:top-24">
          <MeritList form={form} mode={mode} phase={phase} rank={liveRank} showStatus={mode === 'cross'} />
        </div>
      </div>

      <div className="max-w-3xl">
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
          text="Pulchowk (1st–7th lists), Thapathali (1st–11th lists), WRC (1st–10th lists), ERC (1st–6th and 9th–15th lists) and ChEC (1st–6th lists) use closing ranks from the official 2083 BS admission lists. ERC did not publish its 7th and 8th lists online. WRC did not run Automobile Engineering in 2083, so it is not listed. Closing ranks can shift every year depending on exam difficulty, applicants and seat withdrawals."
        />
      </div>

    </div>
  );
}
