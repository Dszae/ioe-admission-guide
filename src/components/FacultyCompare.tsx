import { useState } from 'react';
import { FACULTY_DATA } from '../data/admissionData';
import InfoDisclaimer from './common/InfoDisclaimer';
import { PageHeader, Segmented, btn, field, h2, h3 } from './common/ui';
import type { FacultyInfo } from '../types';

export interface FacultyCompareProps {
  isDark?: boolean;
}

const COMMON_COMPARISONS = [
  { label: 'Computer vs Electronics', a: 'Computer Engineering', b: 'Electronics, Communication and Information Engineering' },
  { label: 'Mechanical vs Automobile', a: 'Mechanical Engineering', b: 'Automobile Engineering' },
  { label: 'Civil vs Architecture', a: 'Civil Engineering', b: 'Architecture' },
  { label: 'Electrical vs Electronics', a: 'Electrical Engineering', b: 'Electronics, Communication and Information Engineering' },
  { label: 'Civil vs Geomatics', a: 'Civil Engineering', b: 'Geomatics Engineering' },
  { label: 'Mechanical vs Industrial', a: 'Mechanical Engineering', b: 'Industrial Engineering' }
];

type View = 'all' | 'syllabus' | 'careers' | 'labs';
const VIEWS = [['all', 'All'], ['syllabus', 'Courses'], ['careers', 'Careers'], ['labs', 'Labs']] as const;

const EMPTY: FacultyInfo = { tags: [], description: '', careers: [], overlap: {} };
const PROGRAMS = Object.keys(FACULTY_DATA);

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="pt-5 mt-5 border-t border-slate-200">
      <h3 className={h3}>{title}</h3>
      <div className="mt-2 text-sm text-slate-600 leading-relaxed">{children}</div>
    </div>
  );
}

function Discipline({ name, info, view }: { name: string; info: FacultyInfo; view: View }) {
  const show = (v: View) => view === 'all' || view === v;
  return (
    <div className="min-w-0">
      <p className="text-sm text-slate-500">
        {info.degree || 'Bachelor of Engineering'}
        <span className="mx-2 text-slate-300">·</span>
        {info.duration || '4 years (8 semesters)'}
      </p>
      <h2 className={`${h2} mt-1`}>{name}</h2>
      <p className="mt-3 text-[15px] text-slate-700 leading-relaxed">{info.description}</p>
      {info.tags.length > 0 && <p className="mt-3 text-sm text-slate-500">{info.tags.join(' · ')}</p>}

      {show('syllabus') && info.coreSubjects && (
        <Block title="Core subjects">
          <ol className="space-y-1">
            {info.coreSubjects.map((sub, i) => (
              <li key={sub} className="flex gap-3">
                <span className="font-mono text-slate-400">{String(i + 1).padStart(2, '0')}</span>
                <span className="text-slate-800">{sub}</span>
              </li>
            ))}
          </ol>
        </Block>
      )}

      {show('careers') && (
        <>
          <Block title="Careers">
            <ul className="space-y-1 text-slate-800">
              {info.careers.map(c => <li key={c}>{c}</li>)}
            </ul>
          </Block>
          {info.industries && <Block title="Where graduates work">{info.industries.join(' · ')}</Block>}
        </>
      )}

      {show('labs') && (
        <>
          {info.labWorkshops && (
            <Block title="Labs and workshops">
              <ul className="space-y-1 text-slate-800">
                {info.labWorkshops.map(l => <li key={l}>{l}</li>)}
              </ul>
            </Block>
          )}
          {info.furtherStudies && <Block title="Further study">{info.furtherStudies.join(' · ')}</Block>}
        </>
      )}
    </div>
  );
}

export default function FacultyCompare(_props: FacultyCompareProps) {
  const [compA, setCompA] = useState<string>('Computer Engineering');
  const [compB, setCompB] = useState<string>('Electronics, Communication and Information Engineering');
  const [activeView, setActiveView] = useState<View>('all');

  const facultyA = FACULTY_DATA[compA] || EMPTY;
  const facultyB = FACULTY_DATA[compB] || EMPTY;

  const overlapAB = facultyA.overlap?.[compB] || facultyB.overlap?.[compA] || '~ 20%';
  const overlapNumeric = parseInt(overlapAB.replace(/[^0-9]/g, ''), 10) || 20;

  const handleSwap = () => {
    setCompA(compB);
    setCompB(compA);
  };

  const programOptions = (other: string) => PROGRAMS.map(prog => (
    <option key={prog} value={prog} disabled={prog === other}>
      {prog}{prog === 'Architecture' ? ' (5 years)' : ''}
    </option>
  ));

  return (
    <div className="animate-fadeIn">
      <PageHeader title="Compare engineering disciplines">
        Core subjects, labs, overlap between fields and career paths for the 12 IOE engineering disciplines.
      </PageHeader>

      <div className="print:hidden">
        <p className="text-sm text-slate-500">Common pairs</p>
        <div className="mt-2 flex flex-wrap gap-x-5 gap-y-2">
          {COMMON_COMPARISONS.map(preset => {
            const isCurrent = (compA === preset.a && compB === preset.b) || (compA === preset.b && compB === preset.a);
            return (
              <button
                key={preset.label}
                type="button"
                onClick={() => { setCompA(preset.a); setCompB(preset.b); }}
                aria-pressed={isCurrent}
                className={`text-sm underline-offset-4 transition-colors ${
                  isCurrent ? 'text-slate-900 font-medium underline decoration-ink decoration-2' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {preset.label}
              </button>
            );
          })}
        </div>

        <div className="mt-6 grid sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] gap-3 sm:gap-4 items-end">
          <div>
            <label htmlFor="compare-a" className={field.label}>First discipline</label>
            <select id="compare-a" value={compA} onChange={(e) => setCompA(e.target.value)} className={`${field.input} cursor-pointer`}>
              {programOptions(compB)}
            </select>
          </div>
          <button type="button" onClick={handleSwap} className={`${btn.secondary} w-11 px-0 justify-self-center`} title="Swap the two disciplines">
            <svg className="w-[18px] h-[18px] rotate-90 sm:rotate-0" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M7 7h13m0 0-4-4m4 4-4 4M17 17H4m0 0 4 4m-4-4 4-4" />
            </svg>
            <span className="sr-only">Swap</span>
          </button>
          <div>
            <label htmlFor="compare-b" className={field.label}>Second discipline</label>
            <select id="compare-b" value={compB} onChange={(e) => setCompB(e.target.value)} className={`${field.input} cursor-pointer`}>
              {programOptions(compA)}
            </select>
          </div>
        </div>

        <Segmented className="mt-6 max-w-md" value={activeView} onChange={setActiveView} options={VIEWS} />
      </div>

      <section className="mt-10 py-6 border-y border-slate-200 grid md:grid-cols-[minmax(0,1fr)_240px] gap-x-12 gap-y-4 items-center" aria-label="Shared coursework">
        <div>
          <p className="text-sm text-slate-500">Shared coursework</p>
          <p className="mt-1 text-3xl font-medium font-mono text-slate-900">{overlapAB}</p>
          <p className="mt-2 text-sm text-slate-600 leading-relaxed max-w-xl">
            Every IOE B.E. program shares a first year of calculus, physics, chemistry, applied mechanics, basic electrical and C programming. The rest is each field's own work from semester 3 on.
          </p>
        </div>
        <div aria-hidden="true">
          <div className="h-2 rounded-sm bg-slate-200 overflow-hidden">
            <div className="h-full bg-ink origin-left transition-transform duration-500" style={{ transform: `scaleX(${overlapNumeric / 100})` }} />
          </div>
          <div className="mt-2 flex justify-between text-sm text-slate-500">
            <span>Shared</span>
            <span>Field-specific</span>
          </div>
        </div>
      </section>

      <div className="mt-10 grid md:grid-cols-2 gap-x-12 gap-y-12">
        <Discipline name={compA} info={facultyA} view={activeView} />
        <div className="md:pl-12 md:border-l border-slate-200 md:-ml-12">
          <Discipline name={compB} info={facultyB} view={activeView} />
        </div>
      </div>

      <InfoDisclaimer
        title="Where this comes from"
        text="Course lists, lab descriptions and overlap figures come from the official TU IOE curriculum. B.E. programs run 4 years (8 semesters). B.Arch. runs 5 years (10 semesters) and is accredited by the Nepal Engineering Council."
      />
    </div>
  );
}
