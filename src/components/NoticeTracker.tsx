import { useState } from 'react';
import { NOTICES_DATA, NOTICE_CATEGORIES } from '../data/noticesData';
import InfoDisclaimer from './common/InfoDisclaimer';
import { PageHeader, Status, Tabs, field, sentence, type Tone } from './common/ui';

export interface NoticeTrackerProps {
  isDark?: boolean;
}

const STATUS_TONE: Record<string, Tone> = {
  'Verified Official': 'good',
  'Active / Current Cycle': 'info'
};

export default function NoticeTracker(_props: NoticeTrackerProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const q = searchQuery.toLowerCase();
  const filteredNotices = NOTICES_DATA.filter(notice => {
    const matchesCategory = selectedCategory === 'All' || notice.category === selectedCategory;
    const matchesSearch = notice.title.toLowerCase().includes(q) ||
                          notice.summary.toLowerCase().includes(q) ||
                          notice.authority.toLowerCase().includes(q);
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="animate-fadeIn">
      <PageHeader title="Official admission notices and circulars">
        Circulars, merit lists, quota notices and entrance updates from the IOE Entrance Board and campus committees, each linked to its source.
      </PageHeader>

      <div className="max-w-md mb-6">
        <label htmlFor="search-notices" className="sr-only">Search notices</label>
        <input
          id="search-notices"
          type="search"
          placeholder="Search notices"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className={field.input}
        />
      </div>

      <Tabs
        label="Notice category"
        value={selectedCategory}
        onChange={setSelectedCategory}
        options={NOTICE_CATEGORIES.map(c => [c, sentence(c)] as const)}
      />

      <ul>
        {filteredNotices.map(notice => (
          <li key={notice.id} className="py-6 border-b border-slate-200">
            <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 text-sm">
              <span className="text-slate-500">
                {sentence(notice.category)}
                <span className="mx-2 text-slate-300">·</span>
                <span className="font-mono">{notice.academicYear}</span>
                <span className="mx-2 text-slate-300">·</span>
                {notice.publishedDate}
              </span>
              <Status tone={STATUS_TONE[notice.status] || 'none'}>{sentence(notice.status)}</Status>
            </div>
            <h2 className="mt-3 text-base font-medium text-slate-900 leading-snug">{notice.title}</h2>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed max-w-prose">{notice.summary}</p>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 text-sm">
              <span className="text-slate-500">{notice.authority}</span>
              <a
                href={notice.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-ink hover:text-ink-hover transition-colors"
              >
                Open the source <span aria-hidden="true">↗</span>
              </a>
            </div>
          </li>
        ))}
        {filteredNotices.length === 0 && (
          <li className="py-8 text-sm text-slate-500">
            No notices match{searchQuery ? ` “${searchQuery}”` : ''} in {selectedCategory === 'All' ? 'any category' : sentence(selectedCategory).toLowerCase()}.
          </li>
        )}
      </ul>

      <InfoDisclaimer
        title="Where these come from"
        text="Every notice links to the original on an IOE portal: ioe.tu.edu.np, entrance.ioe.edu.np or a constituent campus page. We don't host or edit copies. For anything official, go by the signed PDF on the university portal."
      />
    </div>
  );
}
