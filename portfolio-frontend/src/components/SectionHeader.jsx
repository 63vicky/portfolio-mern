const SectionHeader = ({
  index,
  title,
  subtitle,
  action,
  className = '',
}) => {
  return (
    <div
      className={`flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-line ${className}`}
    >
      <div className="space-y-2 max-w-2xl">
        {index && (
          <div className="flex items-center gap-2.5">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-accent font-medium">
              {index}
            </span>
            <span className="h-px w-8 bg-line-strong" aria-hidden="true" />
          </div>
        )}
        <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-ink-primary">
          {title}
        </h2>
        {subtitle && (
          <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
};

export default SectionHeader;
