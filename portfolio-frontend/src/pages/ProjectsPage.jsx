import { useState, useMemo } from 'react';
import { MagnifyingGlassIcon, XMarkIcon } from '@heroicons/react/24/outline';
import { usePortfolio } from '../context/PortfolioContext';
import SectionHeader from '../components/SectionHeader';
import Reveal, { StaggerGroup, StaggerItem } from '../components/Reveal';
import { SkeletonCard } from '../components/Skeleton';
import ProjectCard from '../components/ProjectCard';
import ProjectModal from '../components/ProjectModal';

const parseTags = (project) => {
  const raw = [project?.stack, project?.technologies].filter(Boolean).join(',');
  if (!raw) return [];
  const seen = new Map();
  raw
    .split(',')
    .map((t) => t.trim())
    .filter(Boolean)
    .forEach((tag) => {
      const key = tag.toLowerCase();
      if (!seen.has(key)) {
        seen.set(key, tag);
      }
    });
  return Array.from(seen.values());
};

const ProjectsPage = () => {
  const { projects = [], loading, error, refetch } = usePortfolio();
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTag, setActiveTag] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);

  const uniqueTags = useMemo(() => {
    const tagMap = new Map();
    projects.forEach((project) => {
      parseTags(project).forEach((tag) => {
        const key = tag.toLowerCase();
        if (!tagMap.has(key)) {
          tagMap.set(key, tag);
        }
      });
    });
    return Array.from(tagMap.values());
  }, [projects]);

  const filteredProjects = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();

    return projects.filter((project) => {
      const matchesQuery =
        !query ||
        (project.title || '').toLowerCase().includes(query) ||
        (project.description || '').toLowerCase().includes(query) ||
        (project.stack || '').toLowerCase().includes(query) ||
        (project.technologies || '').toLowerCase().includes(query);

      if (!matchesQuery) return false;

      if (activeTag === 'all') return true;

      const projectTags = parseTags(project);
      return projectTags.some(
        (tag) => tag.toLowerCase() === activeTag.toLowerCase()
      );
    });
  }, [projects, searchTerm, activeTag]);

  const isUnfiltered = !searchTerm.trim() && activeTag === 'all';
  const featuredProject =
    isUnfiltered && filteredProjects.length > 0 ? filteredProjects[0] : null;
  const gridProjects = featuredProject
    ? filteredProjects.slice(1)
    : filteredProjects;

  const resetFilters = () => {
    setSearchTerm('');
    setActiveTag('all');
  };

  return (
    <div className="min-h-screen pt-24 pb-20 bg-surface-ground">
      <div className="container">
        <Reveal>
          <SectionHeader
            index="01 / Archive"
            title="Selected Works"
            subtitle="Production applications, architectural experiments, and full-stack builds crafted with an emphasis on clarity and performance."
            action={
              !loading && !error ? (
                <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface-elevated px-3.5 py-1.5 font-mono text-xs text-ink-secondary">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                  {filteredProjects.length}{' '}
                  {filteredProjects.length === 1 ? 'Project' : 'Projects'}
                </span>
              ) : null
            }
          />
        </Reveal>

        {/* Search & Tag Filter Bar */}
        <Reveal delay={0.05} className="mt-8 space-y-5">
          <div className="relative max-w-xl">
            <MagnifyingGlassIcon
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-muted"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by title, stack, or keyword..."
              aria-label="Search projects"
              className="w-full rounded-xl border border-line bg-surface-elevated pl-10 pr-10 py-2.5 text-sm text-ink-primary placeholder:text-ink-muted focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20 transition-colors"
            />
            {searchTerm && (
              <button
                type="button"
                onClick={() => setSearchTerm('')}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-ink-muted hover:text-ink-primary transition-colors"
              >
                <XMarkIcon className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>

          {uniqueTags.length > 0 && (
            <div
              className="flex flex-wrap items-center gap-2"
              role="group"
              aria-label="Filter projects by technology"
            >
              <button
                type="button"
                onClick={() => setActiveTag('all')}
                aria-pressed={activeTag === 'all'}
                className={`rounded-full px-3.5 py-1.5 font-mono text-xs transition-all border ${
                  activeTag === 'all'
                    ? 'border-accent bg-accent text-white dark:text-surface-ground font-medium'
                    : 'border-line bg-surface-elevated text-ink-secondary hover:border-line-strong hover:text-ink-primary'
                }`}
              >
                All
              </button>
              {uniqueTags.map((tag) => {
                const isSelected =
                  activeTag.toLowerCase() === tag.toLowerCase();
                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => setActiveTag(tag)}
                    aria-pressed={isSelected}
                    className={`rounded-full px-3.5 py-1.5 font-mono text-xs transition-all border ${
                      isSelected
                        ? 'border-accent bg-accent text-white dark:text-surface-ground font-medium'
                        : 'border-line bg-surface-elevated text-ink-secondary hover:border-line-strong hover:text-ink-primary'
                    }`}
                  >
                    {tag}
                  </button>
                );
              })}
            </div>
          )}
        </Reveal>

        {/* Content States */}
        <div className="mt-10">
          {loading && projects.length === 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: 6 }).map((_, idx) => (
                <SkeletonCard key={idx} />
              ))}
            </div>
          ) : error && projects.length === 0 ? (
            <div className="rounded-2xl border border-line bg-surface-elevated p-10 text-center max-w-lg mx-auto">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent mb-2">
                Unable to load
              </p>
              <h2 className="font-display text-xl font-semibold text-ink-primary mb-2">
                Failed to fetch projects
              </h2>
              <p className="text-sm text-ink-secondary mb-6">{error}</p>
              <button
                type="button"
                onClick={refetch}
                className="inline-flex items-center justify-center rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-white dark:text-surface-ground hover:bg-accent-hover transition-colors"
              >
                Try Again
              </button>
            </div>
          ) : filteredProjects.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-line-strong bg-surface-elevated/60 p-12 text-center max-w-lg mx-auto">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink-muted mb-2">
                No matches
              </p>
              <h2 className="font-display text-xl font-semibold text-ink-primary mb-2">
                No projects match your current filter
              </h2>
              <p className="text-sm text-ink-secondary mb-6">
                Try clearing your search query or selecting a different technology tag.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center justify-center rounded-lg border border-line-strong bg-surface-elevated px-5 py-2.5 text-sm font-medium text-ink-primary hover:border-accent hover:text-accent transition-colors"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="space-y-8">
              {featuredProject && (
                <Reveal>
                  <ProjectCard
                    project={featuredProject}
                    variant="featured"
                    onSelect={setSelectedProject}
                  />
                </Reveal>
              )}

              {gridProjects.length > 0 && (
                <StaggerGroup className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {gridProjects.map((project) => (
                    <StaggerItem key={project._id}>
                      <ProjectCard
                        project={project}
                        variant="default"
                        onSelect={setSelectedProject}
                      />
                    </StaggerItem>
                  ))}
                </StaggerGroup>
              )}
            </div>
          )}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        isOpen={Boolean(selectedProject)}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
};

export default ProjectsPage;
