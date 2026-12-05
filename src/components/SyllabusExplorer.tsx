import { useState, useMemo } from 'react';
import { SYLLABUS_DATA } from '../data/syllabusData';
import RelatedTools from './common/RelatedTools';
import Faq, { type FaqItem } from './common/Faq';
import { PageHeader, btn, field, h2 } from './common/ui';
import type { TabId } from './App';

interface SyllabusExplorerProps {
  isDark?: boolean;
  onNavigateTab?: (tab: TabId) => void;
}

type SubjectId = 'all' | 'mathematics' | 'physics' | 'chemistry' | 'english';

// Must match the isSyllabus FAQPage JSON-LD in Layout.astro word for word
const SYLLABUS_FAQ: FaqItem[] = [
  {
    q: 'What is the official IOE syllabus for engineering entrance examination?',
    a: 'The IOE entrance examination syllabus covers 4 subjects: Mathematics (50 marks, 36 questions), Physics (45 marks, 33 questions), Chemistry (25 marks, 17 questions), and English (20 marks, 14 questions). Total exam marks is 140 with 100 multiple choice questions.'
  },
  {
    q: 'How are questions and marks distributed in the IOE entrance CBT exam?',
    a: 'The 2-hour CBT exam has 100 questions divided into Section A (60 questions of 1 mark each with 0.1 negative mark) and Section B (40 questions of 2 marks each with 0.2 negative mark). Passing requires at least 40% (56 marks).'
  },
  {
    q: 'What topics are included in the IOE Mathematics syllabus?',
    a: 'Mathematics (50 marks) covers: Set, Relations & Functions, Complex Numbers, Quadratic Equations, Sequences & Series, Permutations & Combinations, Binomial Theorem, Matrices & Determinants, Trigonometry, 2D Coordinate Geometry, Vectors, 3D Geometry, and Differential & Integral Calculus.'
  },
  {
    q: 'What topics are included in the IOE Physics syllabus?',
    a: 'Physics (45 marks) covers: Units & Dimensions, Kinematics, Dynamics & Friction, Work & Energy, Gravitation, Rotational Dynamics, Oscillations (SHM), Fluid Mechanics, Heat & Thermodynamics, Optics, Wave Motion & Sound, Electrostatics, Current Electricity, Magnetism, AC Circuits, and Modern Physics.'
  },
  {
    q: 'What topics are included in the IOE Chemistry syllabus?',
    a: 'Chemistry (25 marks) covers Physical Chemistry (Stoichiometry, Atomic Structure, Bonding, States, Equilibrium, Kinetics, Thermodynamics), Inorganic Chemistry (Periodic Trends, Non-metals, Metallurgy, Transition Elements), and Organic Chemistry (Nomenclature, Isomerism, Hydrocarbons, Functional Groups, Polymers).'
  },
  {
    q: 'What topics are included in the IOE English syllabus?',
    a: 'English (20 marks) covers Grammar & Syntax (Tenses, Conditionals, Voice, Reported Speech, Subject-Verb Agreement, Prepositions), Vocabulary & Word Power (Synonyms, Antonyms, Idioms), and Reading Comprehension & Critical Analysis.'
  }
];

export default function SyllabusExplorer({ onNavigateTab }: SyllabusExplorerProps) {
  const [activeSubjectId, setActiveSubjectId] = useState<SubjectId>('mathematics');
  const [searchQuery, setSearchQuery] = useState('');

  const pick = (id: SubjectId) => { setActiveSubjectId(id); setSearchQuery(''); };

  const displayedSubjects = useMemo(() => {
    const subjects = activeSubjectId === 'all'
      ? SYLLABUS_DATA
      : SYLLABUS_DATA.filter(s => s.id === activeSubjectId);

    const q = searchQuery.trim().toLowerCase();
    if (!q) return subjects;

    return subjects.map(subject => ({
      ...subject,
      units: subject.units.map(unit => {
        const matchesUnitName = unit.unitName.toLowerCase().includes(q);
        return { ...unit, topics: matchesUnitName ? unit.topics : unit.topics.filter(t => t.toLowerCase().includes(q)) };
      }).filter(unit => unit.topics.length > 0)
    })).filter(subject => subject.units.length > 0);
  }, [activeSubjectId, searchQuery]);

  const totalStats = useMemo(() => {
    let totalUnits = 0;
    let totalTopics = 0;
    SYLLABUS_DATA.forEach(sub => {
      totalUnits += sub.units.length;
      sub.units.forEach(u => { totalTopics += u.topics.length; });
    });
    return { totalUnits, totalTopics };
  }, []);

  return (
    <article className="animate-fadeIn">
      <PageHeader
        title="IOE syllabus: official entrance exam blueprint"
        meta={<span className="font-mono">{totalStats.totalUnits} units · {totalStats.totalTopics} topics · 140 marks</span>}
      >
        The official 140-mark IOE syllabus for engineering entrance in Nepal, chapter by chapter: Mathematics (50), Physics (45), Chemistry (25) and English (20).
      </PageHeader>

      {/* The 140 marks split by subject; each slice is also the subject picker */}
      <div className="flex items-baseline justify-between gap-4">
        <span className="text-sm text-slate-500">Marks by subject, out of 140</span>
        <button
          type="button"
          onClick={() => pick('all')}
          aria-pressed={activeSubjectId === 'all'}
          className={`${btn.quiet} -mr-3 ${activeSubjectId === 'all' ? 'text-slate-900 font-medium' : ''}`}
        >
          All subjects
        </button>
      </div>
      <div
        role="group"
        aria-label="Subject"
        className="mt-2 grid gap-1"
        style={{ gridTemplateColumns: SYLLABUS_DATA.map(s => `${s.totalMarks}fr`).join(' ') }}
      >
        {SYLLABUS_DATA.map(s => {
          const isActive = activeSubjectId === s.id;
          const isLit = isActive || activeSubjectId === 'all';
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => pick(s.id as SubjectId)}
              aria-pressed={isActive}
              className="group min-w-0 text-left"
            >
              <span className={`block h-2 rounded-sm transition-colors ${isLit ? 'bg-ink' : 'bg-slate-200 group-hover:bg-slate-300'}`} />
              <span className={`mt-2 block text-xs sm:text-sm truncate transition-colors ${isActive ? 'text-slate-900 font-medium' : 'text-slate-500 group-hover:text-slate-900'}`}>
                {s.name}
              </span>
              <span className="block font-mono text-sm text-slate-900">{s.totalMarks}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-8 max-w-md">
        <label htmlFor="syllabus-filter" className="sr-only">Filter topics</label>
        <input
          id="syllabus-filter"
          type="search"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Filter topics, e.g. optics or matrices"
          className={field.input}
        />
      </div>

      {displayedSubjects.length === 0 ? (
        <p className="mt-8 text-sm text-slate-500">
          No topic matches “{searchQuery}”.{' '}
          <button type="button" onClick={() => setSearchQuery('')} className="text-ink underline underline-offset-2">Clear the filter</button>
        </p>
      ) : (
        displayedSubjects.map(subject => (
          <section key={subject.id} className="mt-10" aria-label={subject.name}>
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 pb-2 border-b-2 border-slate-900">
              <h2 className={h2}>
                {subject.name}
                <span className="ml-2 text-base font-normal text-slate-400">{subject.nepaliName}</span>
              </h2>
              <span className="text-sm text-slate-500">
                <span className="font-mono text-slate-900">{subject.totalMarks}</span> marks · <span className="font-mono text-slate-900">{subject.totalQuestions}</span> questions
              </span>
            </div>
            <ul>
              {subject.units.map(unit => (
                <li key={unit.id} className="py-4 border-b border-slate-200 grid md:grid-cols-[260px_minmax(0,1fr)] gap-x-8 gap-y-1">
                  <h3 className="text-[15px] font-medium text-slate-900 leading-snug">
                    {unit.unitName}
                    <span className="ml-2 font-mono text-sm font-normal text-slate-400">{unit.topics.length}</span>
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{unit.topics.join(' · ')}</p>
                </li>
              ))}
            </ul>
          </section>
        ))
      )}

      <RelatedTools onNavigate={onNavigateTab} items={[['calculator', 'CBT marks calculator'], ['predictor', 'Rank predictor']]} />

      <div className="max-w-3xl">
        <Faq id="syllabus-faq-heading" title="Common questions" items={SYLLABUS_FAQ} />
      </div>
    </article>
  );
}
