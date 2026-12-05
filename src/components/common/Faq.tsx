import type { ReactNode } from 'react';

export interface FaqItem {
  q: string;
  a: ReactNode;
}

export interface FaqProps {
  id?: string;
  title: string;
  items: FaqItem[];
}

// Question text must stay in sync with the FAQPage JSON-LD in Layout.astro
export default function Faq({ id = 'faq-heading', title, items }: FaqProps) {
  return (
    <section className="mt-16 print:hidden" aria-labelledby={id}>
      <h2 id={id} className="text-lg font-semibold text-slate-900 mb-4">{title}</h2>
      <div className="border-t border-slate-200">
        {items.map((item) => (
          <details key={item.q} className="group border-b border-slate-200">
            <summary className="py-4 cursor-pointer list-none flex items-start justify-between gap-4 text-[15px] font-medium text-slate-800 hover:text-slate-950 [&::-webkit-details-marker]:hidden">
              <span>{item.q}</span>
              <svg className="w-[18px] h-[18px] mt-0.5 text-slate-400 shrink-0 transition-transform duration-150 group-open:rotate-45" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 5v14M5 12h14" />
              </svg>
            </summary>
            <div className="pb-5 pr-8 text-sm text-slate-600 leading-relaxed max-w-prose">{item.a}</div>
          </details>
        ))}
      </div>
    </section>
  );
}
