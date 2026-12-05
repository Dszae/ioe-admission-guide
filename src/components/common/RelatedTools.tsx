import type { TabId } from '../App';

export interface RelatedToolsProps {
  items: [TabId, string][];
  onNavigate?: (tab: TabId) => void;
}

export default function RelatedTools({ items, onNavigate }: RelatedToolsProps) {
  if (!onNavigate) return null;
  return (
    <nav aria-label="Related tools" className="mt-12 pt-6 border-t border-slate-200 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm print:hidden">
      <span className="text-slate-500">Related</span>
      {items.map(([id, label]) => (
        <a
          key={id}
          href={`/${id}/`}
          onClick={(e) => { e.preventDefault(); onNavigate(id); }}
          className="group inline-flex items-center gap-1 font-medium text-slate-700 hover:text-blue-700 transition-colors"
        >
          {label}
          <span aria-hidden="true" className="text-slate-400 group-hover:text-blue-700 transition-colors">→</span>
        </a>
      ))}
    </nav>
  );
}
