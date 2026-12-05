import Reveal from './Reveal';

const TimelineItem = ({ item, index = 0 }) => {
  if (!item) return null;

  const from = item.timeline?.from || 'N/A';
  const to = item.timeline?.to || 'Present';
  const indexLabel = String(index + 1).padStart(2, '0');

  return (
    <Reveal delay={Math.min(index * 0.06, 0.3)}>
      <article className="group relative grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 py-7 border-b border-line last:border-b-0">
        {/* Left: Index & Date Range */}
        <div className="md:col-span-4 flex items-start gap-4">
          <span className="font-mono text-xs text-accent pt-0.5 shrink-0">
            {indexLabel}
          </span>
          <div className="space-y-1">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-ink-secondary">
              {from} — {to}
            </p>
          </div>
        </div>

        {/* Right: Role / Milestone & Description */}
        <div className="md:col-span-8 space-y-2">
          <h3 className="font-display text-xl font-bold tracking-tight text-ink-primary group-hover:text-accent transition-colors">
            {item.title}
          </h3>
          {item.description && (
            <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
              {item.description}
            </p>
          )}
        </div>
      </article>
    </Reveal>
  );
};

export default TimelineItem;
