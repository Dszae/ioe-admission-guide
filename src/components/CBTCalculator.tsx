import { useState, type SyntheticEvent } from 'react';
import { 
  calculateNetCbtScore, 
  calculateDetailedCbtScore,
  validateQuickCbtMarks,
  validateDetailedCbtQuestions 
} from '../utils/calculations';
import InfoDisclaimer from './common/InfoDisclaimer';
import RelatedTools from './common/RelatedTools';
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

export default function CBTCalculator({ isDark = false, onSendToEstimator, onNavigateTab }: CBTCalculatorProps) {
  const [mode, setMode] = useState<'quick' | 'detailed'>('quick');
  const [validationError, setValidationError] = useState<string | null>(null);
  
  // Quick mode state
  const [quickForm, setQuickForm] = useState({ correct: '', wrong: '' });
  const [quickResult, setQuickResult] = useState<QuickResult | null>(null);

  // Detailed mode state
  const [detailedForm, setDetailedForm] = useState({
    correct1: '',
    wrong1: '',
    correct2: '',
    wrong2: ''
  });
  const [detailedResult, setDetailedResult] = useState<DetailedCbtScoreResult | null>(null);

  const handleModeSwitch = (newMode: 'quick' | 'detailed') => {
    setMode(newMode);
    setValidationError(null);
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
      const isQualified = net >= 56;
      setQuickResult({ 
        net, 
        penalty, 
        attempted,
        unattempted,
        isQualified, 
        percentage: Number(((net / 140) * 100).toFixed(1)) 
      });
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Error calculating score.';
      setValidationError(msg);
      setQuickResult(null);
    }
  };

  const handleDetailedCalc = (e: SyntheticEvent) => {
    e.preventDefault();
    const validation = validateDetailedCbtQuestions({
      correct1: detailedForm.correct1,
      wrong1: detailedForm.wrong1,
      correct2: detailedForm.correct2,
      wrong2: detailedForm.wrong2
    });

    if (!validation.isValid) {
      setValidationError(validation.error || 'Invalid question numbers.');
      setDetailedResult(null);
      return;
    }

    setValidationError(null);
    try {
      const res = calculateDetailedCbtScore({
        correct1: detailedForm.correct1,
        wrong1: detailedForm.wrong1,
        correct2: detailedForm.correct2,
        wrong2: detailedForm.wrong2
      });
      setDetailedResult(res);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Error calculating score.';
      setValidationError(msg);
      setDetailedResult(null);
    }
  };

  // Quick mode real-time attempted sum indicator
  const quickCorrectNum = parseFloat(quickForm.correct) || 0;
  const quickWrongNum = parseFloat(quickForm.wrong) || 0;
  const quickTotalAttempted = Number((quickCorrectNum + quickWrongNum).toFixed(2));
  const isQuickOverflow = quickTotalAttempted > 140;

  // Detailed mode real-time counter indicators
  const dC1 = parseInt(detailedForm.correct1, 10) || 0;
  const dW1 = parseInt(detailedForm.wrong1, 10) || 0;
  const dC2 = parseInt(detailedForm.correct2, 10) || 0;
  const dW2 = parseInt(detailedForm.wrong2, 10) || 0;
  const sec1Total = dC1 + dW1;
  const sec2Total = dC2 + dW2;
  const totalQuestions = sec1Total + sec2Total;

  return (
    <div className="animate-fadeIn">
      
      <header className="mb-10 max-w-3xl">
        <h1 className="text-3xl sm:text-4xl font-semibold text-slate-900 leading-tight tracking-[-0.01em] print:text-black">CBT negative marking calculator</h1>
        <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">Work out your net score on the 140-mark IOE computer-based test after the 10% negative marking.</p>
      </header>

      {/* Mode Switch */}
      <div className="inline-flex p-1 rounded-xl bg-slate-100 border border-slate-200 mb-6" role="group" aria-label="Calculator Mode">
        <button
          type="button"
          onClick={() => handleModeSwitch('quick')}
          className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
            mode === 'quick'
              ? 'bg-white text-slate-900 shadow-xs'
              : 'text-slate-700 hover:text-slate-900 '
          }`}
        >
          Quick Marks Mode
        </button>
        <button
          type="button"
          onClick={() => handleModeSwitch('detailed')}
          className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
            mode === 'detailed'
              ? 'bg-white text-slate-900 shadow-xs'
              : 'text-slate-700 hover:text-slate-900 '
          }`}
        >
          1-Mark & 2-Mark Breakdown
        </button>
      </div>

      {/* Validation Error Alert */}
      {validationError && (
        <div className="mb-6 p-4 rounded-xl border border-rose-300 bg-rose-50 text-rose-800 text-xs sm:text-sm flex items-start gap-3 shadow-2xs animate-fadeIn" role="alert">
          <svg className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
          <div>
            <strong className="font-semibold block text-sm mb-0.5">Calculation Validation Error</strong>
            <span>{validationError}</span>
          </div>
        </div>
      )}

      {/* Quick Calculator Form */}
      {mode === 'quick' && (
        <form onSubmit={handleQuickCalc} className="grid sm:grid-cols-2 gap-4 sm:gap-5 print:hidden">
          <div>
            <label htmlFor="quick-correct" className="block text-xs font-semibold text-slate-700 mb-1.5">
              Positive Marks Scored (Max 140) <span className="text-rose-500">*</span>
            </label>
            <input
              id="quick-correct"
              type="number"
              step="any"
              min="0"
              max="140"
              inputMode="decimal"
              placeholder="e.g. 102"
              value={quickForm.correct}
              onChange={(e) => {
                setQuickForm({ ...quickForm, correct: e.target.value });
                if (validationError) setValidationError(null);
              }}
              required
              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-900 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-2xs"
            />
          </div>

          <div>
            <label htmlFor="quick-wrong" className="block text-xs font-semibold text-slate-700 mb-1.5">
              Incorrect Question Marks (Penalty Base) <span className="text-rose-500">*</span>
            </label>
            <input
              id="quick-wrong"
              type="number"
              step="any"
              min="0"
              max="140"
              inputMode="decimal"
              placeholder="e.g. 24"
              value={quickForm.wrong}
              onChange={(e) => {
                setQuickForm({ ...quickForm, wrong: e.target.value });
                if (validationError) setValidationError(null);
              }}
              required
              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-900 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-2xs"
            />
            <p className="text-xs text-slate-500 mt-1">Official 10% penalty (-0.1 per mark) subtracted from raw score.</p>
          </div>

          {/* Quick status bar */}
          {(quickForm.correct !== '' || quickForm.wrong !== '') && (
            <div className={`sm:col-span-2 px-3.5 py-2 rounded-lg text-xs font-medium flex items-center justify-between border ${
              isQuickOverflow 
                ? 'bg-rose-50 border-rose-300 text-rose-700 ' 
                : 'bg-slate-50 border-slate-200 text-slate-600 '
            }`}>
              <span>
                Total Attempted Marks: <strong>{quickTotalAttempted} / 140</strong>
                {isQuickOverflow && ' (over the 140 full marks)'}
              </span>
              <span>
                Unattempted: <strong>{isQuickOverflow ? 0 : Math.max(0, 140 - quickTotalAttempted)} marks</strong>
              </span>
            </div>
          )}

          <div className="sm:col-span-2">
            <button
              type="submit"
              className="w-full py-3 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-semibold text-xs rounded-xl transition-colors shadow-xs min-h-[44px]"
            >
              Calculate Net Score
            </button>
          </div>
        </form>
      )}

      {/* Detailed Calculator Form */}
      {mode === 'detailed' && (
        <form onSubmit={handleDetailedCalc} className="grid sm:grid-cols-2 gap-4 sm:gap-5 print:hidden">
          <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/50">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-xs font-semibold text-blue-700">
                Section A: 1-Mark Questions (MCQ)
              </h3>
              <span className={`text-xs font-mono px-2 py-0.5 rounded ${
                sec1Total > 60 
                  ? 'bg-rose-100 text-rose-800 font-semibold' 
                  : 'bg-slate-200 text-slate-700 '
              }`}>
                {sec1Total} / 60 Qs
              </span>
            </div>
            <div className="space-y-3">
              <div>
                <label htmlFor="detail-c1" className="block text-xs font-medium text-slate-700 mb-1">
                  Correct 1-Mark Answers (Max 60)
                </label>
                <input
                  id="detail-c1"
                  type="number"
                  min="0"
                  max="60"
                  inputMode="numeric"
                  placeholder="e.g. 45"
                  value={detailedForm.correct1}
                  onChange={(e) => {
                    setDetailedForm({ ...detailedForm, correct1: e.target.value });
                    if (validationError) setValidationError(null);
                  }}
                  className="w-full px-3.5 py-2 rounded-lg border border-slate-300 bg-white text-slate-900 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label htmlFor="detail-w1" className="block text-xs font-medium text-slate-700 mb-1">
                  Incorrect 1-Mark Answers (-0.1 penalty each)
                </label>
                <input
                  id="detail-w1"
                  type="number"
                  min="0"
                  max="60"
                  inputMode="numeric"
                  placeholder="e.g. 10"
                  value={detailedForm.wrong1}
                  onChange={(e) => {
                    setDetailedForm({ ...detailedForm, wrong1: e.target.value });
                    if (validationError) setValidationError(null);
                  }}
                  className="w-full px-3.5 py-2 rounded-lg border border-slate-300 bg-white text-slate-900 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
          </div>

          <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/50">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-xs font-semibold text-blue-700">
                Section B: 2-Mark Questions (MCQ)
              </h3>
              <span className={`text-xs font-mono px-2 py-0.5 rounded ${
                sec2Total > 40 
                  ? 'bg-rose-100 text-rose-800 font-semibold' 
                  : 'bg-slate-200 text-slate-700 '
              }`}>
                {sec2Total} / 40 Qs
              </span>
            </div>
            <div className="space-y-3">
              <div>
                <label htmlFor="detail-c2" className="block text-xs font-medium text-slate-700 mb-1">
                  Correct 2-Mark Answers (Max 40)
                </label>
                <input
                  id="detail-c2"
                  type="number"
                  min="0"
                  max="40"
                  inputMode="numeric"
                  placeholder="e.g. 25"
                  value={detailedForm.correct2}
                  onChange={(e) => {
                    setDetailedForm({ ...detailedForm, correct2: e.target.value });
                    if (validationError) setValidationError(null);
                  }}
                  className="w-full px-3.5 py-2 rounded-lg border border-slate-300 bg-white text-slate-900 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label htmlFor="detail-w2" className="block text-xs font-medium text-slate-700 mb-1">
                  Incorrect 2-Mark Answers (-0.2 penalty each)
                </label>
                <input
                  id="detail-w2"
                  type="number"
                  min="0"
                  max="40"
                  inputMode="numeric"
                  placeholder="e.g. 6"
                  value={detailedForm.wrong2}
                  onChange={(e) => {
                    setDetailedForm({ ...detailedForm, wrong2: e.target.value });
                    if (validationError) setValidationError(null);
                  }}
                  className="w-full px-3.5 py-2 rounded-lg border border-slate-300 bg-white text-slate-900 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
          </div>

          {/* Detailed status summary */}
          <div className="sm:col-span-2 px-3.5 py-2 rounded-lg text-xs font-medium flex items-center justify-between border bg-slate-50 border-slate-200 text-slate-600">
            <span>
              Total Attempted: <strong>{totalQuestions} / 100 Questions</strong>
              {totalQuestions > 100 && ' (over the 100 questions)'}
            </span>
            <span>
              Unattempted: <strong>{Math.max(0, 100 - totalQuestions)} Questions</strong>
            </span>
          </div>

          <div className="sm:col-span-2">
            <button
              type="submit"
              className="w-full py-3 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-semibold text-xs rounded-xl transition-colors shadow-xs min-h-[44px]"
            >
              Calculate Detailed CBT Score
            </button>
          </div>
        </form>
      )}

      {/* Result Display */}
      {((mode === 'quick' && quickResult) || (mode === 'detailed' && detailedResult)) && (
        (() => {
          const res = mode === 'quick' ? quickResult! : detailedResult!;
          const scoreValue = mode === 'quick' ? (res as QuickResult).net : (res as DetailedCbtScoreResult).totalNet;
          const penaltyValue = mode === 'quick' ? (res as QuickResult).penalty : (res as DetailedCbtScoreResult).totalPenalty;
          return (
            <div className="mt-6 p-5 sm:p-6 rounded-xl border border-slate-200 bg-slate-50 text-center animate-fadeIn shadow-2xs">
              <span className="text-xs font-medium text-slate-500 block mb-1">
                Your Calculated Net Score
              </span>
              <div className="text-3xl sm:text-5xl font-mono font-semibold text-slate-900 my-1">
                {scoreValue} <span className="text-lg text-slate-400 font-normal">/ 140</span>
              </div>
              
              <div className="flex justify-center items-center gap-3 text-xs font-medium text-slate-600 my-3 flex-wrap">
                <span>Penalty Deducted: <strong className="text-rose-600">-{penaltyValue}</strong></span>
                <span>•</span>
                <span>Score: <strong>{res.percentage}%</strong></span>
                <span>•</span>
                <span>
                  Eligibility (Pass 56):{' '}
                  <strong className={res.isQualified ? 'text-emerald-700 ' : 'text-rose-700 '}>
                    {res.isQualified ? 'Qualified (Eligible for Merit List)' : 'Below 40% Pass Mark'}
                  </strong>
                </span>
              </div>

              {/* Detailed Breakdown Grid */}
              <div className="mt-4 pt-3.5 border-t border-slate-200 grid grid-cols-2 sm:grid-cols-4 gap-2 text-center text-xs">
                {mode === 'quick' ? (
                  <>
                    <div className="p-2 rounded-lg bg-white border border-slate-200">
                      <span className="text-xs text-slate-500 block">Correct Marks</span>
                      <strong className="text-emerald-600 font-mono text-sm">+{quickForm.correct}</strong>
                    </div>
                    <div className="p-2 rounded-lg bg-white border border-slate-200">
                      <span className="text-xs text-slate-500 block">Incorrect Marks</span>
                      <strong className="text-rose-600 font-mono text-sm">{quickForm.wrong}</strong>
                    </div>
                    <div className="p-2 rounded-lg bg-white border border-slate-200">
                      <span className="text-xs text-slate-500 block">Total Attempted</span>
                      <strong className="text-slate-800 font-mono text-sm">{(res as QuickResult).attempted} / 140</strong>
                    </div>
                    <div className="p-2 rounded-lg bg-white border border-slate-200">
                      <span className="text-xs text-slate-500 block">Unattempted</span>
                      <strong className="text-slate-500 font-mono text-sm">{(res as QuickResult).unattempted} marks</strong>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="p-2 rounded-lg bg-white border border-slate-200">
                      <span className="text-xs text-slate-500 block">Section A Net (1-M)</span>
                      <strong className="text-blue-600 font-mono text-sm">{(res as DetailedCbtScoreResult).score1} / 60</strong>
                    </div>
                    <div className="p-2 rounded-lg bg-white border border-slate-200">
                      <span className="text-xs text-slate-500 block">Section B Net (2-M)</span>
                      <strong className="text-blue-600 font-mono text-sm">{(res as DetailedCbtScoreResult).score2} / 80</strong>
                    </div>
                    <div className="p-2 rounded-lg bg-white border border-slate-200">
                      <span className="text-xs text-slate-500 block">Attempted Qs</span>
                      <strong className="text-slate-800 font-mono text-sm">{(res as DetailedCbtScoreResult).totalAttempted} / 100</strong>
                    </div>
                    <div className="p-2 rounded-lg bg-white border border-slate-200">
                      <span className="text-xs text-slate-500 block">Unattempted Qs</span>
                      <strong className="text-slate-500 font-mono text-sm">{100 - (res as DetailedCbtScoreResult).totalAttempted} Qs</strong>
                    </div>
                  </>
                )}
              </div>

              {onSendToEstimator && (
                <button
                  onClick={() => onSendToEstimator(scoreValue)}
                  className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white border border-slate-300 text-slate-800 text-xs font-medium hover:bg-slate-100 transition-colors shadow-2xs"
                >
                  <span>Pass Score to Rank Curve Estimator</span>
                  <svg className="w-3.5 h-3.5 opacity-70" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </button>
              )}
            </div>
          );
        })()
      )}

      {/* Internal Sitelinks */}
      <RelatedTools onNavigate={onNavigateTab} items={[['predictor', 'Rank predictor'], ['estimator', 'Score-to-rank curve']]} />

      <InfoDisclaimer
        isDark={isDark}
        title="Official Negative Marking Rule"
        text="According to the IOE Entrance Examination Board regulations, incorrect MCQ answers carry a 10% penalty (-0.1 mark for 1-mark questions, and -0.2 mark for 2-mark questions). Unanswered questions carry zero penalty. A minimum of 40% (56 marks out of 140) is strictly required to qualify for rank ranking and seat allocation."
      />

    </div>
  );
}
