import { useState, useEffect } from 'react';
import { ADMISSION_CHECKLIST_ITEMS } from '../data/checklistData';
import InfoDisclaimer from './common/InfoDisclaimer';
import { PageHeader, btn } from './common/ui';

const STORAGE_KEY = 'ioe_admission_hub_checklist_v1';

export interface StudentChecklistProps {
  isDark?: boolean;
}

// Steps grouped by phase, keeping their order and overall number
const PHASES = ADMISSION_CHECKLIST_ITEMS.reduce<{ phase: string; items: { item: typeof ADMISSION_CHECKLIST_ITEMS[number]; n: number }[] }[]>(
  (groups, item, i) => {
    const last = groups[groups.length - 1];
    if (last && last.phase === item.phase) last.items.push({ item, n: i + 1 });
    else groups.push({ phase: item.phase, items: [{ item, n: i + 1 }] });
    return groups;
  },
  []
);

export default function StudentChecklist(_props: StudentChecklistProps) {
  const [completedSteps, setCompletedSteps] = useState<Record<string, boolean>>(() => {
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem(STORAGE_KEY);
        return saved ? JSON.parse(saved) : {};
      } catch {
        return {};
      }
    }
    return {};
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(completedSteps));
    } catch (e) {
      console.warn('LocalStorage save failed:', e);
    }
  }, [completedSteps]);

  const toggleStep = (stepId: string) => {
    setCompletedSteps(prev => ({ ...prev, [stepId]: !prev[stepId] }));
  };

  const resetAll = () => {
    if (window.confirm('Clear all ticked steps?')) {
      setCompletedSteps({});
    }
  };

  const totalSteps = ADMISSION_CHECKLIST_ITEMS.length;
  const completedCount = ADMISSION_CHECKLIST_ITEMS.filter(i => completedSteps[i.id]).length;
  const progressPercent = Math.round((completedCount / totalSteps) * 100);

  return (
    <div className="animate-fadeIn max-w-3xl">
      <PageHeader title="Admission checklist">
        Track each step from the entrance application to campus enrollment. Your progress is saved on this device only.
      </PageHeader>

      <div className="flex items-end justify-between gap-4">
        <p className="text-sm text-slate-600">
          <span className="font-mono text-slate-900">{completedCount}</span> of <span className="font-mono">{totalSteps}</span> steps done
        </p>
        {completedCount > 0 && (
          <button type="button" onClick={resetAll} className={`${btn.quiet} -mr-3 print:hidden`}>Reset</button>
        )}
      </div>
      <div
        className="mt-3 h-1 rounded-full bg-slate-200 overflow-hidden"
        role="progressbar"
        aria-label="Checklist progress"
        aria-valuenow={progressPercent}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div className="h-full bg-ink origin-left transition-transform duration-300" style={{ transform: `scaleX(${progressPercent / 100})` }} />
      </div>

      {PHASES.map(({ phase, items }) => (
        <section key={phase} className="mt-10" aria-label={phase}>
          <h2 className="text-sm text-slate-500 pb-2 border-b border-slate-200">{phase}</h2>
          <ul>
            {items.map(({ item, n }) => {
              const isDone = !!completedSteps[item.id];
              return (
                <li key={item.id} className="border-b border-slate-200">
                  <label htmlFor={`chk-${item.id}`} className="py-5 flex items-start gap-4 cursor-pointer group">
                    <input
                      id={`chk-${item.id}`}
                      type="checkbox"
                      checked={isDone}
                      onChange={() => toggleStep(item.id)}
                      className="w-4 h-4 mt-1 shrink-0 accent-ink cursor-pointer"
                    />
                    <span className="flex-1 min-w-0">
                      <span className={`block text-[15px] font-medium leading-snug transition-colors ${isDone ? 'text-slate-400 line-through decoration-slate-300' : 'text-slate-900 group-hover:text-ink'}`}>
                        {item.title}
                      </span>
                      <span className={`mt-1 block text-sm leading-relaxed ${isDone ? 'text-slate-400' : 'text-slate-600'}`}>
                        {item.description}
                      </span>
                      {item.requiredDocs && item.requiredDocs.length > 0 && !isDone && (
                        <span className="mt-2 block text-sm text-slate-500">
                          Bring: {item.requiredDocs.join(', ')}
                        </span>
                      )}
                    </span>
                    <span className="font-mono text-sm text-slate-400 mt-0.5">{String(n).padStart(2, '0')}</span>
                  </label>
                </li>
              );
            })}
          </ul>
        </section>
      ))}

      <InfoDisclaimer
        title="Where your progress is kept"
        text="Ticked steps are saved in your browser's localStorage. Nothing about you or your progress is sent to a server."
      />
    </div>
  );
}
