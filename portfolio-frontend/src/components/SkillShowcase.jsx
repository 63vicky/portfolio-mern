import { useMemo, useState } from 'react';
import { categorizeSkills } from '../utils/skillCategories';
import { SkeletonBlock } from './Skeleton';

const SkillTile = ({ skill }) => {
  const [imgError, setImgError] = useState(false);
  const rawProficiency = Number.parseInt(skill?.proficiency, 10);
  const hasProficiency = !Number.isNaN(rawProficiency) && rawProficiency > 0;
  const proficiency = hasProficiency ? Math.min(100, Math.max(0, rawProficiency)) : null;

  const monogram = (skill?.title || '?').trim().slice(0, 2).toUpperCase();

  return (
    <div className="group rounded-xl border border-line bg-surface-elevated p-4 transition-all duration-200 hover:border-line-strong hover:shadow-editorial">
      <div className="flex items-center gap-3.5">
        <div className="w-10 h-10 shrink-0 rounded-lg border border-line bg-surface-subtle flex items-center justify-center p-2 overflow-hidden">
          {skill?.svg?.url && !imgError ? (
            <img
              src={skill.svg.url}
              alt={skill.title || 'Technology icon'}
              loading="lazy"
              onError={() => setImgError(true)}
              className="w-full h-full object-contain"
            />
          ) : (
            <span className="font-mono text-xs font-semibold text-accent">
              {monogram}
            </span>
          )}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-baseline justify-between gap-2">
            <h4 className="font-sans text-sm font-semibold text-ink-primary truncate group-hover:text-accent transition-colors">
              {skill?.title}
            </h4>
            {proficiency !== null && (
              <span className="font-mono text-[11px] text-ink-muted shrink-0">
                {proficiency}%
              </span>
            )}
          </div>

          {proficiency !== null && (
            <div
              className="mt-2 h-1 w-full rounded-full bg-surface-subtle overflow-hidden"
              aria-label={`${skill.title} proficiency ${proficiency}%`}
            >
              <div
                className="h-full rounded-full bg-accent/80 group-hover:bg-accent transition-all duration-300"
                style={{ width: `${proficiency}%` }}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const SkillShowcase = ({ skills = [], loading = false }) => {
  const [activeCategory, setActiveCategory] = useState('All');

  const grouped = useMemo(() => categorizeSkills(skills), [skills]);

  const visibleGroups = useMemo(() => {
    if (activeCategory === 'All') return grouped;
    return grouped.filter((g) => g.category === activeCategory);
  }, [grouped, activeCategory]);

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="flex flex-wrap gap-2">
          {Array.from({ length: 4 }).map((_, i) => (
            <SkeletonBlock key={i} className="h-8 w-24 rounded-full" />
          ))}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <SkeletonBlock key={i} className="h-20 w-full rounded-xl" />
          ))}
        </div>
      </div>
    );
  }

  if (grouped.length === 0) {
    return (
      <div className="rounded-xl border border-line bg-surface-elevated p-8 text-center">
        <p className="text-sm text-ink-secondary">
          No technical skills have been published yet.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Category Filter Pills */}
      <div
        className="flex flex-wrap items-center gap-2"
        role="tablist"
        aria-label="Filter skills by category"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeCategory === 'All'}
          onClick={() => setActiveCategory('All')}
          className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono text-xs transition-colors ${
            activeCategory === 'All'
              ? 'border-accent bg-accent-soft text-accent font-medium'
              : 'border-line bg-surface-elevated text-ink-secondary hover:border-line-strong hover:text-ink-primary'
          }`}
        >
          All
          <span className="text-[11px] opacity-75">{skills.length}</span>
        </button>

        {grouped.map((group) => {
          const isActive = activeCategory === group.category;
          return (
            <button
              key={group.category}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveCategory(group.category)}
              className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono text-xs transition-colors ${
                isActive
                  ? 'border-accent bg-accent-soft text-accent font-medium'
                  : 'border-line bg-surface-elevated text-ink-secondary hover:border-line-strong hover:text-ink-primary'
              }`}
            >
              {group.category}
              <span className="text-[11px] opacity-75">{group.skills.length}</span>
            </button>
          );
        })}
      </div>

      {/* Grouped Skill Grid */}
      <div className="space-y-8">
        {visibleGroups.map((group) => (
          <div key={group.category} className="space-y-3.5">
            <div className="flex items-center gap-3">
              <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-ink-muted">
                {group.category}
              </h3>
              <span className="h-px flex-1 bg-line" aria-hidden="true" />
              <span className="font-mono text-[11px] text-ink-muted">
                {group.skills.length}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              {group.skills.map((skill) => (
                <SkillTile key={skill._id || skill.title} skill={skill} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SkillShowcase;
