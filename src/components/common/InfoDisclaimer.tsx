export interface InfoDisclaimerProps {
  title: string;
  text: string;
  isDark?: boolean;
  type?: 'info' | 'alert' | 'warning';
  headingLevel?: 'h2' | 'h3' | 'h4' | 'h5';
}

/**
 * Page-specific methodology note. Quiet by default; alerts get an amber rule.
 */
export default function InfoDisclaimer({
  title,
  text,
  type = 'info',
  headingLevel = 'h3'
}: InfoDisclaimerProps) {
  const isAlert = type === 'alert' || type === 'warning';
  const HeadingTag = headingLevel;

  return (
    <aside
      aria-label={title}
      className={`mt-12 pl-4 border-l-2 max-w-prose print:hidden ${isAlert ? 'border-amber-400' : 'border-slate-200'}`}
    >
      <HeadingTag className="text-sm font-medium text-slate-700 mb-1">{title}</HeadingTag>
      <p className="text-sm text-slate-500 leading-relaxed">{text}</p>
    </aside>
  );
}
