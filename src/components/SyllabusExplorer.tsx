import { useState, useMemo } from 'react';
import { SYLLABUS_DATA } from '../data/syllabusData';
import type { TabId } from './App';

interface SyllabusExplorerProps {
  isDark?: boolean;
  onNavigateTab?: (tab: TabId) => void;
}

export default function SyllabusExplorer({ isDark: _isDark = false, onNavigateTab }: SyllabusExplorerProps) {
  const [activeSubjectId, setActiveSubjectId] = useState<'all' | 'mathematics' | 'physics' | 'chemistry' | 'english'>('mathematics');
  const [searchQuery, setSearchQuery] = useState('');

  // Filter subjects and units based on selected tab and search query
  const displayedSubjects = useMemo(() => {
    let subjects = activeSubjectId === 'all' 
      ? SYLLABUS_DATA 
      : SYLLABUS_DATA.filter(s => s.id === activeSubjectId);

    const q = searchQuery.trim().toLowerCase();
    if (!q) return subjects;

    return subjects.map(subject => {
      const matchingUnits = subject.units.map(unit => {
        const matchesUnitName = unit.unitName.toLowerCase().includes(q);
        const matchingTopics = unit.topics.filter(t => t.toLowerCase().includes(q) || matchesUnitName);
        return {
          ...unit,
          topics: matchesUnitName ? unit.topics : matchingTopics
        };
      }).filter(unit => unit.topics.length > 0);

      return {
        ...subject,
        units: matchingUnits
      };
    }).filter(subject => subject.units.length > 0);
  }, [activeSubjectId, searchQuery]);

  // Overall syllabus stats
  const totalStats = useMemo(() => {
    let totalUnits = 0;
    let totalTopics = 0;
    SYLLABUS_DATA.forEach(sub => {
      totalUnits += sub.units.length;
      sub.units.forEach(u => {
        totalTopics += u.topics.length;
      });
    });
    return { totalUnits, totalTopics };
  }, []);

  return (
    <article className="animate-fadeIn space-y-8">
      <header className="max-w-3xl">
        <h1 className="text-3xl sm:text-4xl font-semibold text-slate-900 leading-tight tracking-[-0.01em] print:text-black">IOE syllabus: official entrance exam blueprint</h1>
        <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">The official 140-mark IOE syllabus for engineering entrance in Nepal, chapter by chapter: Mathematics (50), Physics (45), Chemistry (25) and English (20).</p>
        <p className="mt-3 text-sm text-slate-500 font-mono">{totalStats.totalUnits} units · {totalStats.totalTopics} topics · 140 marks</p>
      </header>

      {/* Subject Filter Tabs */}
      <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-2xl bg-slate-100 border border-slate-200/80">
        <button
          type="button"
          onClick={() => { setActiveSubjectId('all'); setSearchQuery(''); }}
          className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
            activeSubjectId === 'all'
              ? 'bg-white text-slate-900 shadow-2xs font-semibold'
              : 'text-slate-600 hover:text-slate-900 '
          }`}
        >
          All Subjects (140M)
        </button>

        {SYLLABUS_DATA.map(sub => {
          const isActive = activeSubjectId === sub.id;
          return (
            <button
              key={sub.id}
              type="button"
              onClick={() => { setActiveSubjectId(sub.id); setSearchQuery(''); }}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors flex items-center gap-1.5 cursor-pointer ${
                isActive
                  ? 'bg-white text-slate-900 shadow-2xs font-semibold ring-1 ring-slate-200 '
                  : 'text-slate-600 hover:text-slate-900 '
              }`}
            >
              <span className={`w-1.5 h-1.5 rounded-full ${sub.theme.indicator}`} />
              <span>{sub.name}</span>
              <span className={`text-xs font-semibold px-1.5 py-0.2 rounded-full ${sub.theme.badgeBg} ${sub.theme.badgeText}`}>
                {sub.totalMarks}M
              </span>
            </button>
          );
        })}
      </div>

      {/* Search Filter Input Bar */}
      <div className="relative">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Filter topics (e.g. Calculus, Matrix, Friction, Equilibrium, Optics, Prepositions)..."
          className="w-full text-xs py-2.5 pl-9 pr-8 rounded-xl border border-slate-200/90 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <svg className="w-4 h-4 text-slate-400 absolute left-3 top-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        {searchQuery && (
          <button
            type="button"
            onClick={() => setSearchQuery('')}
            className="absolute right-3 top-2.5 text-xs text-slate-400 hover:text-slate-600 cursor-pointer"
          >
            ✕
          </button>
        )}
      </div>

      {/* Main Topics Container */}
      <div className="space-y-8">
        {displayedSubjects.length === 0 ? (
          <div className="text-center py-12 p-6 rounded-2xl bg-white border border-slate-200 text-slate-500">
            <p className="text-sm font-semibold">No syllabus topics matching &ldquo;{searchQuery}&rdquo;</p>
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="mt-3 px-3 py-1.5 rounded-lg text-xs font-semibold bg-blue-50 text-blue-700 cursor-pointer"
            >
              Clear filter
            </button>
          </div>
        ) : (
          displayedSubjects.map(subject => (
            <section key={subject.id} className="space-y-3.5">
              {/* Subject Title Bar */}
              <div className="flex items-center justify-between pb-1.5 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <span className={`w-2.5 h-2.5 rounded-full ${subject.theme.indicator}`} />
                  <h2 className="text-base font-semibold text-slate-900 tracking-tight">
                    {subject.name}
                  </h2>
                  <span className="text-xs text-slate-400 font-medium">({subject.nepaliName})</span>
                </div>
                <div className="flex items-center gap-2 text-xs">
                  <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${subject.theme.badgeBg} ${subject.theme.badgeText}`}>
                    {subject.totalMarks} Marks • {subject.totalQuestions} Questions
                  </span>
                </div>
              </div>

              {/* Units Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {subject.units.map(unit => (
                  <div 
                    key={unit.id}
                    className="p-4 rounded-xl bg-white border border-slate-200/90 shadow-2xs hover:border-slate-300 transition-colors flex flex-col justify-between"
                  >
                    <div className="space-y-2.5">
                      {/* Unit Name & Topic Count */}
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-xs font-semibold text-slate-900 leading-snug">
                          {unit.unitName}
                        </h3>
                        <span className="text-xs font-semibold text-slate-400 shrink-0">
                          {unit.topics.length} topics
                        </span>
                      </div>

                      {/* Clean Topic Pills */}
                      <div className="flex flex-wrap gap-1.5">
                        {unit.topics.map(topic => (
                          <span
                            key={topic}
                            className="px-2.5 py-1 rounded-lg text-xs leading-tight font-medium bg-slate-50 text-slate-700 border border-slate-200/70 hover:border-slate-300 transition-colors"
                          >
                            {topic}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ))
        )}
      </div>

      {/* Quick Action Navigation Bar */}
      <div className="pt-4 border-t border-slate-200/90 flex flex-wrap items-center justify-between gap-3 text-xs">
        <p className="text-xs text-slate-500">
          Institute of Engineering (IOE), Tribhuvan University entrance examination curriculum.
        </p>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onNavigateTab?.('calculator')}
            className="px-3 py-1.5 rounded-xl border border-slate-200 bg-white text-slate-700 hover:border-blue-400 font-semibold cursor-pointer"
          >
            CBT Marks Calculator →
          </button>
          <button
            type="button"
            onClick={() => onNavigateTab?.('predictor')}
            className="px-3 py-1.5 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 cursor-pointer"
          >
            Predict Rank →
          </button>
        </div>
      </div>
    </article>
  );
}
