import type { ReactNode } from 'react';

// Shared class strings so every page uses the same controls, sizes and accent.
export const field = {
  label: 'block text-sm font-medium text-slate-700 mb-2',
  input: 'w-full h-11 px-3 rounded-lg border border-slate-300 bg-white text-[15px] text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-ink focus:ring-2 focus:ring-ink/20 transition-colors',
  hint: 'mt-2 text-sm text-slate-500',
  error: 'mt-2 text-sm text-red-700'
};

export const btn = {
  primary: 'h-11 px-5 inline-flex items-center justify-center gap-2 rounded-lg bg-ink hover:bg-ink-hover active:scale-[0.98] text-white text-[15px] font-medium transition-[background-color,transform] focus:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none',
  secondary: 'h-11 px-5 inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 active:scale-[0.98] text-[15px] font-medium text-slate-800 transition-[background-color,transform]',
  quiet: 'h-9 px-3 inline-flex items-center gap-2 rounded-md text-sm text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors'
};

export const card = 'rounded-2xl border border-slate-200 bg-white';
export const link = 'text-ink underline underline-offset-2 decoration-ink/30 hover:decoration-ink transition-colors';
export const h2 = 'text-xl font-medium text-slate-900';
export const h3 = 'text-base font-medium text-slate-900';

export function PageHeader({ title, children, meta }: { title: ReactNode; children?: ReactNode; meta?: ReactNode }) {
  return (
    <header className="mb-10 max-w-3xl">
      <h1 className="text-3xl sm:text-4xl font-medium text-slate-900 leading-tight tracking-[-0.015em] print:text-black">{title}</h1>
      {children && <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">{children}</p>}
      {meta && <div className="mt-4 text-sm text-slate-500">{meta}</div>}
    </header>
  );
}

// A small set of mutually exclusive options, like "One campus / All campuses"
export function Segmented<T extends string | number>({ label, value, options, onChange, className = '' }: {
  label?: string;
  value: T;
  options: readonly (readonly [T, string])[];
  onChange: (v: T) => void;
  className?: string;
}) {
  const id = label ? `seg-${label.toLowerCase().replace(/[^a-z0-9]+/g, '-')}` : undefined;
  return (
    <div className={className}>
      {label && <span id={id} className={field.label}>{label}</span>}
      <div
        className="grid p-1 rounded-lg bg-slate-100"
        style={{ gridTemplateColumns: `repeat(${options.length}, minmax(0, 1fr))` }}
        role="group"
        aria-labelledby={id}
      >
        {options.map(([v, text]) => (
          <button
            key={String(v)}
            type="button"
            onClick={() => onChange(v)}
            aria-pressed={value === v}
            className={`h-9 px-3 rounded-md text-sm truncate transition-colors ${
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

// Underlined tabs for switching between a handful of things, like campuses or subjects
export function Tabs<T extends string>({ value, options, onChange, label }: {
  value: T;
  options: readonly (readonly [T, ReactNode])[];
  onChange: (v: T) => void;
  label: string;
}) {
  return (
    <div className="border-b border-slate-200 overflow-x-auto no-scrollbar" role="group" aria-label={label}>
      <div className="flex gap-6 min-w-max">
        {options.map(([v, text]) => (
          <button
            key={v}
            type="button"
            onClick={() => onChange(v)}
            aria-pressed={value === v}
            className={`h-11 -mb-px border-b-2 text-[15px] whitespace-nowrap transition-colors ${
              value === v
                ? 'border-ink text-slate-900 font-medium'
                : 'border-transparent text-slate-500 hover:text-slate-900'
            }`}
          >
            {text}
          </button>
        ))}
      </div>
    </div>
  );
}

// One figure with its label, for results and summaries
export function Stat({ label, value, sub, className = '' }: { label: ReactNode; value: ReactNode; sub?: ReactNode; className?: string }) {
  return (
    <div className={className}>
      <dt className="text-sm text-slate-500">{label}</dt>
      <dd className="mt-1 text-2xl sm:text-3xl font-medium font-mono text-slate-900">{value}</dd>
      {sub && <dd className="mt-1 text-sm text-slate-500">{sub}</dd>}
    </div>
  );
}

export const fmt = (n?: number | null) => (n ?? 0).toLocaleString('en-US');

// For Title Case labels that come from data files; only safe on strings without acronyms
export const sentence = (s: string) => s.charAt(0) + s.slice(1).toLowerCase();

// The signature: a closing rank set as a ruled line in ink, like the cut on a printed merit list
export function Cutoff({ value, muted = false }: { value: number; muted?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-2 font-mono ${muted ? 'text-slate-400' : 'text-slate-900'}`}>
      <span aria-hidden="true" className={`w-3 h-px ${muted ? 'bg-slate-300' : 'bg-ink'}`} />
      {fmt(value)}
    </span>
  );
}

// Quiet status: a dot plus text, never a filled pill
export type Tone = 'good' | 'info' | 'warn' | 'risk' | 'bad' | 'none';
const TONE: Record<Tone, [string, string]> = {
  good: ['bg-emerald-600', 'text-emerald-700'],
  info: ['bg-ink', 'text-ink'],
  warn: ['bg-amber-500', 'text-amber-700'],
  risk: ['bg-orange-500', 'text-orange-700'],
  bad: ['bg-red-600', 'text-red-700'],
  none: ['bg-slate-300', 'text-slate-500']
};
export function Status({ tone, children }: { tone: Tone; children: ReactNode }) {
  return (
    <span className={`inline-flex items-center gap-2 text-sm ${TONE[tone][1]}`}>
      <span aria-hidden="true" className={`w-2 h-2 rounded-full ${TONE[tone][0]}`} />
      {children}
    </span>
  );
}
export const toneDot = (tone: Tone) => TONE[tone][0];
