import { useState } from 'react';
import { NOTICES_DATA, NOTICE_CATEGORIES } from '../data/noticesData';
import InfoDisclaimer from './common/InfoDisclaimer';

export interface NoticeTrackerProps {
  isDark?: boolean;
}

export default function NoticeTracker({ isDark = false }: NoticeTrackerProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredNotices = NOTICES_DATA.filter(notice => {
    const matchesCategory = selectedCategory === 'All' || notice.category === selectedCategory;
    const matchesSearch = notice.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          notice.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          notice.authority.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="animate-fadeIn">
      
      <header className="mb-10 max-w-3xl">
        <h1 className="text-3xl sm:text-4xl font-semibold text-slate-900 leading-tight tracking-[-0.01em] print:text-black">Official admission notices and circulars</h1>
        <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">Circulars, merit lists, quota notices and entrance updates from the IOE Entrance Board and campus committees, each linked to its source.</p>
      </header>

      {/* Filter Categories and Search */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="flex-1">
          <label htmlFor="search-notices" className="sr-only">Search notices</label>
          <input
            id="search-notices"
            type="search"
            placeholder="Search circulars by keyword or authority..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-xs sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-2xs"
          />
        </div>

        <div className="flex gap-1.5 overflow-x-auto no-scrollbar pb-1" role="group" aria-label="Notice category filter">
          {NOTICE_CATEGORIES.map(cat => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors border flex-shrink-0 min-h-[36px] ${
                selectedCategory === cat
                  ? 'bg-blue-600 text-white border-blue-600 shadow-2xs'
                  : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Notices List */}
      <div className="space-y-3.5">
        {filteredNotices.length > 0 ? (
          filteredNotices.map(notice => {
            const isHistorical = notice.category === 'Historical Benchmark';
            return (
              <article
                key={notice.id}
                className="p-4 sm:p-5 rounded-xl border border-slate-200 bg-white shadow-2xs transition-colors hover:border-slate-300"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className={`text-xs font-medium px-2 py-0.5 rounded-md ${
                      isHistorical 
                        ? 'bg-slate-100 text-slate-700 ' 
                        : 'bg-blue-50 text-blue-700 border border-blue-200/60 '
                    }`}>
                      {notice.category}
                    </span>
                    <span className="text-xs text-slate-500">
                      {notice.academicYear} • {notice.publishedDate}
                    </span>
                  </div>

                  <span className={`text-xs font-medium px-2 py-0.5 rounded ${
                    notice.status === 'Verified Official'
                      ? 'bg-emerald-50 text-emerald-800 border border-emerald-200 '
                      : notice.status === 'Active / Current Cycle'
                      ? 'bg-blue-50 text-blue-800 border border-blue-200 '
                      : 'bg-slate-100 text-slate-600 '
                  }`}>
                    {notice.status}
                  </span>
                </div>

                <h3 className="text-sm sm:text-base font-semibold text-slate-900 leading-snug mb-1.5">
                  {notice.title}
                </h3>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-3.5">
                  {notice.summary}
                </p>

                <div className="flex items-center justify-between pt-3 border-t border-slate-100 text-xs">
                  <span className="text-xs text-slate-500 font-medium">
                    Authority: <strong className="text-slate-700">{notice.authority}</strong>
                  </span>
                  <a
                    href={notice.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-blue-600 hover:underline"
                  >
                    <span>View Circular</span>
                    <svg className="w-3 h-3 opacity-60" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </a>
                </div>
              </article>
            );
          })
        ) : (
          <div className="p-8 text-center rounded-xl border border-slate-200 bg-white text-slate-500 text-xs sm:text-sm">
            No notices found matching "{searchQuery}" in category "{selectedCategory}".
          </div>
        )}
      </div>

      <InfoDisclaimer
        isDark={isDark}
        title="Official Source Verification Policy"
        text="All notices link directly to authentic IOE portals (ioe.tu.edu.np, entrance.ioe.edu.np, or constituent campus pages). We do not host modified copies or re-publish altered circulars. For legal and administrative actions, always rely exclusively on the original signed PDF on the official university portal."
      />

    </div>
  );
}
