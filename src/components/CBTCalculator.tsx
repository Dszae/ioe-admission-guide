import { useState, type SyntheticEvent } from 'react';
import {
  calculateNetCbtScore,
  calculateDetailedCbtScore,
  validateQuickCbtMarks,
  validateDetailedCbtQuestions
} from '../utils/calculations';
import InfoDisclaimer from './common/InfoDisclaimer';
import RelatedTools from './common/RelatedTools';
import { PageHeader, Segmented, Stat, Status, btn, card, field, h3 } from './common/ui';
import type { TabId } from './App';
import type { DetailedCbtScoreResult } from '../types';

export interface CBTCalculatorProps {
  isDark?: boolean;
  onSendToEstimator?: (score: number | string) => void;
  onNavigateTab?: (tab: TabId) => void;
}

interface QuickResult {
  net: number;
  penalty: number;
  attempted: number;
  unattempted: number;
  isQualified: boolean;
  percentage: number;
}

type Mode = 'quick' | 'detailed';
const MODES = [['quick', 'Total marks'], ['detailed', 'By section']] as const;
const PASS = 56;

// 0 to 140 with the pass mark ruled in ink, the same cut line used for closing ranks
function ScoreScale({ score }: { score: number }) {
  const pos = (v: number) => `${Math.min(100, Math.max(0, (v / 140) * 100))}%`;
  return (
    <div className="mt-6" aria-hidden="true">
      <div className="relative h-8">
        <div className="absolute inset-x-0 top-1/2 h-px bg-slate-200" />
        <div className="absolute top-1 bottom-1 w-0.5 bg-ink" style={{ left: pos(PASS) }} />
        <div
          className={`absolute top-1/2 w-3 h-3 -ml-1.5 -mt-1.5 rounded-full border-2 border-white ${score >= PASS ? 'bg-emerald-600' : 'bg-red-600'}`}
          style={{ left: pos(score) }}
        />
      </div>
      <div className="relative h-5 text-sm font-mono text-slate-400">
        <span className="absolute left-0">0</span>
        <span className="absolute -translate-x-1/2 text-ink" style={{ left: pos(PASS) }}>{PASS}</span>
        <span className="absolute right-0">140</span>
      </div>
    </div>
  );
}

function NumberField({ id, label, hint, value, onChange, max, step, placeholder }: {
  id: string; label: string; hint?: string; value: string; onChange: (v: string) => void; max: number; step?: string; placeholder: string;
}) {
  return (
    <div>
      <label htmlFor={id} className={field.label}>{label}</label>
      <input
        id={id}
        type="number"
        step={step}
        min="0"
        max={max}
        inputMode={step ? 'decimal' : 'numeric'}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`${field.input} font-mono`}
      />
      {hint && <p className={field.hint}>{hint}</p>}
    </div>
  );
}

export default function CBTCalculator({ onSendToEstimator, onNavigateTab }: CBTCalculatorProps) {
  const [mode, setMode] = useState<Mode>('quick');
  const [validationError, setValidationError] = useState<string | null>(null);

  const [quickForm, setQuickForm] = useState({ correct: '', wrong: '' });
  const [quickResult, setQuickResult] = useState<QuickResult | null>(null);

  const [detailedForm, setDetailedForm] = useState({ correct1: '', wrong1: '', correct2: '', wrong2: '' });
  const [detailedResult, setDetailedResult] = useState<DetailedCbtScoreResult | null>(null);

  const handleModeSwitch = (newMode: Mode) => {
    setMode(newMode);
    setValidationError(null);
  };

  const setQuick = (key: keyof typeof quickForm) => (v: string) => {
    setQuickForm(f => ({ ...f, [key]: v }));
    if (validationError) setValidationError(null);
  };
  const setDetailed = (key: keyof typeof detailedForm) => (v: string) => {
    setDetailedForm(f => ({ ...f, [key]: v }));
    if (validationError) setValidationError(null);
  };

  const handleQuickCalc = (e: SyntheticEvent) => {
    e.preventDefault();
    const validation = validateQuickCbtMarks(quickForm.correct, quickForm.wrong);
    if (!validation.isValid) {
      setValidationError(validation.error || 'Invalid marks entered.');
      setQuickResult(null);
      return;
    }

    setValidationError(null);
    const c = parseFloat(quickForm.correct);
    const w = parseFloat(quickForm.wrong);

    try {
      const net = calculateNetCbtScore(c, w);
      const penalty = Number((w * 0.1).toFixed(2));
      const attempted = Number((c + w).toFixed(2));
      const unattempted = Number(Math.max(0, 140 - attempted).toFixed(2));
      setQuickResult({
        net,
        penalty,
        attempted,
        unattempted,
        isQualified: net >= PASS,
        percentage: Number(((net / 140) * 100).toFixed(1))
      });
    } catch (err: unknown) {
      setValidationError(err instanceof Error ? err.message : 'Error calculating score.');
      setQuickResult(null);
    }
  };

  const handleDetailedCalc = (e: SyntheticEvent) => {
    e.preventDefault();
    const validation = validateDetailedCbtQuestions(detailedForm);
    if (!validation.isValid) {
      setValidationError(validation.error || 'Invalid question numbers.');
      setDetailedResult(null);
      return;
    }

    setValidationError(null);
    try {
      setDetailedResult(calculateDetailedCbtScore(detailedForm));
    } catch (err: unknown) {
      setValidationError(err instanceof Error ? err.message : 'Error calculating score.');
      setDetailedResult(null);
    }
  };

  const quickTotalAttempted = Number(((parseFloat(quickForm.correct) || 0) + (parseFloat(quickForm.wrong) || 0)).toFixed(2));
  const isQuickOverflow = quickTotalAttempted > 140;

  const sec1Total = (parseInt(detailedForm.correct1, 10) || 0) + (parseInt(detailedForm.wrong1, 10) || 0);
  const sec2Total = (parseInt(detailedForm.correct2, 10) || 0) + (parseInt(detailedForm.wrong2, 10) || 0);
  const totalQuestions = sec1Total + sec2Total;

  const result = mode === 'quick' ? quickResult : detailedResult;
  const scoreValue = mode === 'quick' ? quickResult?.net : detailedResult?.totalNet;
  const penaltyValue = mode === 'quick' ? quickResult?.penalty : detailedResult?.totalPenalty;

  return (
    <div className="animate-fadeIn max-w-3xl">
      <PageHeader title="CBT negative marking calculator">
        Work out your net score on the 140-mark IOE computer-based test after the 10% negative marking.
      </PageHeader>

      <Segmented className="max-w-sm print:hidden" label="Count by" value={mode} onChange={handleModeSwitch} options={MODES} />

      {mode === 'quick' && (
        <form onSubmit={handleQuickCalc} className={`${card} mt-6 p-5 sm:p-6 print:hidden`}>
          <div className="grid sm:grid-cols-2 gap-5">
            <NumberField id="quick-correct" label="Marks from correct answers" hint="Out of 140" step="any" max={140} placeholder="e.g. 102" value={quickForm.correct} onChange={setQuick('correct')} />
            <NumberField id="quick-wrong" label="Marks from wrong answers" hint="10% of this is taken off" step="any" max={140} placeholder="e.g. 24" value={quickForm.wrong} onChange={setQuick('wrong')} />
          </div>
          {(quickForm.correct !== '' || quickForm.wrong !== '') && (
            <p className={`mt-5 text-sm ${isQuickOverflow ? 'text-red-700' : 'text-slate-500'}`}>
              Attempted <span className="font-mono">{quickTotalAttempted}</span> of <span className="font-mono">140</span> marks
              {isQuickOverflow
                ? ', more than the paper has'
                : <>, <span className="font-mono">{Number(Math.max(0, 140 - quickTotalAttempted).toFixed(2))}</span> left blank</>}
            </p>
          )}
          <button type="submit" className={`${btn.primary} mt-5 w-full sm:w-auto`}>Calculate net score</button>
        </form>
      )}

      {mode === 'detailed' && (
        <form onSubmit={handleDetailedCalc} className={`${card} mt-6 p-5 sm:p-6 print:hidden`}>
          <div className="grid sm:grid-cols-2 gap-x-8 gap-y-8">
            {([
              { title: 'Section A, 1-mark questions', total: sec1Total, max: 60, c: 'correct1', w: 'wrong1', cId: 'detail-c1', wId: 'detail-w1', pen: '−0.1 each', ph: ['45', '10'] },
              { title: 'Section B, 2-mark questions', total: sec2Total, max: 40, c: 'correct2', w: 'wrong2', cId: 'detail-c2', wId: 'detail-w2', pen: '−0.2 each', ph: ['25', '6'] }
            ] as const).map(s => (
              <fieldset key={s.title}>
                <div className="flex items-baseline justify-between gap-4 mb-4">
                  <legend className={h3}>{s.title}</legend>
                  <span className={`font-mono text-sm ${s.total > s.max ? 'text-red-700' : 'text-slate-500'}`}>{s.total} / {s.max}</span>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <NumberField id={s.cId} label="Correct" max={s.max} placeholder={`e.g. ${s.ph[0]}`} value={detailedForm[s.c]} onChange={setDetailed(s.c)} />
                  <NumberField id={s.wId} label="Wrong" hint={s.pen} max={s.max} placeholder={`e.g. ${s.ph[1]}`} value={detailedForm[s.w]} onChange={setDetailed(s.w)} />
                </div>
              </fieldset>
            ))}
          </div>
          <p className={`mt-5 text-sm ${totalQuestions > 100 ? 'text-red-700' : 'text-slate-500'}`}>
            Attempted <span className="font-mono">{totalQuestions}</span> of <span className="font-mono">100</span> questions
            {totalQuestions > 100
              ? ', more than the paper has'
              : <>, <span className="font-mono">{Math.max(0, 100 - totalQuestions)}</span> left blank</>}
          </p>
          <button type="submit" className={`${btn.primary} mt-5 w-full sm:w-auto`}>Calculate net score</button>
        </form>
      )}

      {validationError && (
        <p className="mt-4 pl-4 border-l-2 border-red-600 text-sm text-red-700 animate-fadeIn" role="alert">{validationError}</p>
      )}

      {result && scoreValue !== undefined && (
        <section className={`${card} mt-6 p-5 sm:p-6 animate-fadeIn`} aria-label="Net score">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-sm text-slate-500">Net score</p>
              <p className="mt-1 font-mono text-4xl sm:text-5xl font-medium text-slate-900">
                {scoreValue}<span className="text-xl text-slate-400 font-normal"> / 140</span>
              </p>
            </div>
            <Status tone={result.isQualified ? 'good' : 'bad'}>
              {result.isQualified ? 'Passes the 56-mark line' : 'Below the 56-mark pass line'}
            </Status>
          </div>

          <ScoreScale score={scoreValue} />

          <dl className="mt-6 pt-5 border-t border-slate-200 grid grid-cols-2 sm:grid-cols-4 gap-6">
            <Stat label="Penalty" value={`−${penaltyValue}`} />
            <Stat label="Percentage" value={`${result.percentage}%`} />
            {mode === 'quick' && quickResult ? (
              <>
                <Stat label="Attempted" value={quickResult.attempted} sub="of 140 marks" />
                <Stat label="Left blank" value={quickResult.unattempted} sub="marks" />
              </>
            ) : detailedResult ? (
              <>
                <Stat label="Section A" value={detailedResult.score1} sub="of 60" />
                <Stat label="Section B" value={detailedResult.score2} sub="of 80" />
              </>
            ) : null}
          </dl>

          {onSendToEstimator && (
            <button type="button" onClick={() => onSendToEstimator(scoreValue)} className={`${btn.secondary} mt-6`}>
              Estimate my rank from this score <span aria-hidden="true">→</span>
            </button>
          )}
        </section>
      )}

      <RelatedTools onNavigate={onNavigateTab} items={[['predictor', 'Rank predictor'], ['estimator', 'Score-to-rank curve']]} />

      <InfoDisclaimer
        title="The marking rule"
        text="Under IOE Entrance Board rules, a wrong answer costs 10% of the question's marks: 0.1 for a 1-mark question and 0.2 for a 2-mark question. Blank answers cost nothing. You need at least 40%, 56 of 140, to get a rank and a seat."
      />
    </div>
  );
}
