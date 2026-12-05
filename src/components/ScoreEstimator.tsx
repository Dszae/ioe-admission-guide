import { useState, type SyntheticEvent } from 'react';
import { getScoreToRankEstimate } from '../utils/calculations';
import InfoDisclaimer from './common/InfoDisclaimer';
import { PageHeader, Status, field, btn, card, h2 } from './common/ui';
import type { ScoreToRankResult } from '../types';

export interface ScoreEstimatorProps {
  isDark?: boolean;
  initialScore?: string | number;
}

// Rough bands from past results; the score marks where you sit
const BANDS = [
  { marks: '120+', rank: 'Under 100', note: 'Top of the merit list' },
  { marks: '100 to 119', rank: '100 to 500', note: 'Pulchowk regular range' },
  { marks: '85 to 99', rank: '500 to 1,500', note: 'Full fee and regional campuses' },
  { marks: '56 to 84', rank: '1,500 to 5,000+', note: 'Regional and affiliated colleges' }
];

export default function ScoreEstimator({ initialScore = '' }: ScoreEstimatorProps) {
  const [scoreInput, setScoreInput] = useState<string>(initialScore ? String(initialScore) : '');
  const [estimateResult, setEstimateResult] = useState<ScoreToRankResult | null>(
    initialScore ? getScoreToRankEstimate(initialScore) : null
  );

  const handleEstimate = (e: SyntheticEvent) => {
    e.preventDefault();
    setEstimateResult(getScoreToRankEstimate(scoreInput));
  };

  const score = parseFloat(scoreInput);
  const activeBand = !estimateResult || isNaN(score) ? -1 : score >= 120 ? 0 : score >= 100 ? 1 : score >= 85 ? 2 : score >= 56 ? 3 : -1;

  return (
    <div className="animate-fadeIn max-w-3xl">
      <PageHeader title="Score-to-rank estimator">
        Get a likely merit rank range from your raw CBT score (out of 140) before the official rank list comes out.
      </PageHeader>

      <form onSubmit={handleEstimate} className={`${card} p-5 sm:p-6 print:hidden`}>
        <label htmlFor="score-input" className={field.label}>Your expected CBT score (out of 140)</label>
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            id="score-input"
            type="number"
            step="any"
            min="1"
            max="140"
            inputMode="decimal"
            placeholder="e.g. 104.5"
            value={scoreInput}
            onChange={(e) => setScoreInput(e.target.value)}
            required
            className={`${field.input} flex-1 font-mono`}
          />
          <button type="submit" className={btn.primary}>Estimate my rank</button>
        </div>
        <p className={field.hint}>You need at least 56 (40%) to qualify for the merit list.</p>
      </form>

      {estimateResult && (
        <section className={`${card} mt-6 p-5 sm:p-6 animate-fadeIn`} aria-label="Estimated rank">
          <p className="text-sm text-slate-500">Likely merit rank</p>
          <p className="mt-1 text-3xl sm:text-4xl font-medium font-mono text-slate-900">{estimateResult.range}</p>
          <p className="mt-3 text-[15px] text-slate-700">{estimateResult.msg}</p>
          <div className="mt-5 pt-4 border-t border-slate-200">
            <Status tone={estimateResult.isQualified ? 'good' : 'bad'}>
              {estimateResult.isQualified ? 'Meets the 56-mark pass line' : 'Below the 56-mark pass line'}
            </Status>
          </div>
        </section>
      )}

      <section className="mt-12" aria-labelledby="bands-heading">
        <h2 id="bands-heading" className={h2}>Past scores and ranks</h2>
        <table className="mt-4 w-full text-sm">
          <thead>
            <tr className="text-left text-slate-500 border-b-2 border-slate-900">
              <th className="py-2 font-normal">CBT marks</th>
              <th className="py-2 font-normal">Rank</th>
              <th className="py-2 font-normal hidden sm:table-cell">Where it usually lands</th>
            </tr>
          </thead>
          <tbody>
            {BANDS.map((b, i) => (
              <tr key={b.marks} className={`border-b border-slate-200 ${i === activeBand ? 'bg-ink-soft' : ''}`}>
                <td className="py-3 pr-4 font-mono text-slate-900">{b.marks}</td>
                <td className="py-3 pr-4 font-mono text-slate-900">{b.rank}</td>
                <td className="py-3 text-slate-600 hidden sm:table-cell">{b.note}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <InfoDisclaimer
        title="How rough this is"
        text="These conversions are estimates drawn from recent results and how candidates scored. The IOE CBT is scaled and each year's difficulty is different, so your real rank is only known when the Entrance Board publishes results."
      />
    </div>
  );
}
