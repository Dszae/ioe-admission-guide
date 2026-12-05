import { useState, useEffect } from 'react';
import { ADMISSION_CHECKLIST_ITEMS } from '../data/checklistData';
import InfoDisclaimer from './common/InfoDisclaimer';

const STORAGE_KEY = 'ioe_admission_hub_checklist_v1';

export interface StudentChecklistProps {
  isDark?: boolean;
}

export default function StudentChecklist({ isDark = false }: StudentChecklistProps) {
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
    setCompletedSteps(prev => ({
      ...prev,
      [stepId]: !prev[stepId]
    }));
  };

  const resetAll = () => {
    if (window.confirm("Are you sure you want to reset your checklist progress?")) {
      setCompletedSteps({});
    }
  };

  const totalSteps = ADMISSION_CHECKLIST_ITEMS.length;
  const completedCount = Object.values(completedSteps).filter(Boolean).length;
  const progressPercent = Math.round((completedCount / totalSteps) * 100);

  return (
    <div className="animate-fadeIn">
      
      <header className="mb-10 max-w-3xl">
        <h1 className="text-3xl sm:text-4xl font-semibold text-slate-900 leading-tight tracking-[-0.01em] print:text-black">Admission checklist</h1>
        <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">Track each step from the entrance application to campus enrollment. Your progress is saved on this device only.</p>
        <button type="button" onClick={resetAll} className="mt-3 text-sm text-slate-500 underline underline-offset-2 hover:text-slate-900 transition-colors">Reset progress</button>
      </header>

      {/* Progress Bar Card */}
      <div className="p-4 sm:p-5 rounded-xl border border-slate-200 bg-white shadow-2xs mb-6">
        <div className="flex justify-between items-center mb-2 text-xs font-semibold">
          <span className="text-slate-700">Admission Readiness Progress</span>
          <span className="text-blue-600 font-mono">{completedCount} of {totalSteps} Completed ({progressPercent}%)</span>
        </div>
        <div className="w-full h-2.5 rounded-full bg-slate-100 overflow-hidden">
          <div 
            className="h-full bg-blue-600 transition-colors duration-300 ease-out rounded-full"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Checklist Steps */}
      <div className="space-y-3">
        {ADMISSION_CHECKLIST_ITEMS.map((item, index) => {
          const isDone = !!completedSteps[item.id];
          return (
            <div
              key={item.id}
              onClick={() => toggleStep(item.id)}
              className={`p-3.5 sm:p-4 rounded-xl border transition-colors cursor-pointer ${
                isDone
                  ? isDark 
                    ? 'bg-emerald-950/20 border-emerald-900/40 opacity-80' 
                    : 'bg-emerald-50/60 border-emerald-200'
                  : 'bg-white border-slate-200 hover:border-slate-300 shadow-2xs'
              }`}
            >
              <div className="flex items-start gap-3">
                
                <input
                  id={`chk-${item.id}`}
                  type="checkbox"
                  checked={isDone}
                  onChange={(e) => {
                    e.stopPropagation();
                    toggleStep(item.id);
                  }}
                  className="w-4 h-4 mt-1 rounded border-slate-300 text-blue-600 focus:ring-blue-500 cursor-pointer flex-shrink-0"
                />

                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                    <span className="text-xs font-medium text-slate-500">
                      Step {index + 1} • {item.phase}
                    </span>
                  </div>

                  <label
                    htmlFor={`chk-${item.id}`}
                    onClick={(e) => e.stopPropagation()}
                    className={`text-xs sm:text-sm font-semibold cursor-pointer block leading-snug ${
                      isDone 
                        ? 'line-through text-slate-500 ' 
                        : 'text-slate-900 '
                    }`}
                  >
                    {item.title}
                  </label>

                  <p className="text-xs text-slate-600 leading-relaxed mt-1">
                    {item.description}
                  </p>

                  {item.requiredDocs && item.requiredDocs.length > 0 && (
                    <div className="mt-2.5 pt-2 border-t border-slate-100 flex flex-wrap items-center gap-1.5 text-xs">
                      <span className="text-slate-500 font-medium">Required:</span>
                      {item.requiredDocs.map((doc, dIdx) => (
                        <span key={dIdx} className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700">
                          {doc}
                        </span>
                      ))}
                    </div>
                  )}

                </div>

              </div>
            </div>
          );
        })}
      </div>

      <InfoDisclaimer
        isDark={isDark}
        title="Privacy & Storage Notice"
        text="Your checklist progress is saved exclusively inside your browser's private localStorage. No personal identifier, device data, or progress information is sent to or stored on external servers."
      />

    </div>
  );
}
