import { useState, useEffect, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeftIcon,
  ArrowTopRightOnSquareIcon,
  ChevronRightIcon,
} from '@heroicons/react/24/outline';
import { getProjectById } from '../services/projectService';
import { usePortfolio } from '../context/PortfolioContext';
import Reveal, { StaggerGroup, StaggerItem } from '../components/Reveal';
import MagneticButton from '../components/MagneticButton';
import FallbackVisual from '../components/FallbackVisual';
import { SkeletonBlock } from '../components/Skeleton';
import ProjectCard from '../components/ProjectCard';
import ProjectModal from '../components/ProjectModal';

const ProjectDetailPage = () => {
  const { id } = useParams();
  const { projects = [] } = usePortfolio();

  const cachedProject = useMemo(
    () => projects.find((p) => p._id === id) || null,
    [projects, id]
  );

  const [project, setProject] = useState(cachedProject);
  const [loading, setLoading] = useState(!cachedProject);
  const [error, setError] = useState(null);
  const [imgError, setImgError] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    setImgError(false);
    setError(null);
    if (cachedProject) {
      setProject(cachedProject);
    }

    let isMounted = true;
    const fetchProject = async () => {
      try {
        if (!cachedProject) {
          setLoading(true);
        }
        const data = await getProjectById(id);
        if (isMounted && data) {
          setProject(data);
        }
      } catch (err) {
        console.error('Error fetching project:', err);
        if (isMounted && !cachedProject) {
          setError(
            err?.response?.data?.message ||
              'Failed to load project details. Please try again later.'
          );
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    if (id) {
      fetchProject();
    }

    return () => {
      isMounted = false;
    };
  }, [id, cachedProject]);

  const relatedProjects = useMemo(() => {
    if (!project || projects.length <= 1) return [];
    const others = projects.filter((p) => p._id !== project._id);
    const currentStack = (project.stack || '').toLowerCase();

    const prioritized = [...others].sort((a, b) => {
      const aMatch =
        currentStack &&
        (a.stack || '').toLowerCase().includes(currentStack.split(',')[0]?.trim() || '');
      const bMatch =
        currentStack &&
        (b.stack || '').toLowerCase().includes(currentStack.split(',')[0]?.trim() || '');
      return Number(bMatch) - Number(aMatch);
    });

    return prioritized.slice(0, 2);
  }, [project, projects]);

  const descriptionItems = useMemo(() => {
    const raw = typeof project?.description === 'string' ? project.description.trim() : '';
    if (!raw) return [];
    const byNewline = raw
      .split(/\n+/)
      .map((line) => line.trim())
      .filter(Boolean);
    if (byNewline.length > 1) return byNewline;
    return raw
      .split(/\.(?:\s+|$)/)
      .map((item) => item.trim())
      .filter(Boolean)
      .map((item) => (item.endsWith('.') ? item : `${item}.`));
  }, [project?.description]);

  const techTags = useMemo(() => {
    const raw = project?.technologies || '';
    if (typeof raw !== 'string') return [];
    return raw
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);
  }, [project?.technologies]);

  if (loading) {
    return (
      <div className="min-h-screen pt-24 pb-20 bg-surface-ground">
        <div className="container max-w-5xl space-y-8">
          <SkeletonBlock className="h-4 w-48" />
          <div className="space-y-4">
            <SkeletonBlock className="h-6 w-28 rounded-full" />
            <SkeletonBlock className="h-12 w-3/4" />
          </div>
          <SkeletonBlock className="h-72 sm:h-96 lg:h-[460px] w-full rounded-2xl" />
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-3">
              <SkeletonBlock className="h-4 w-full" />
              <SkeletonBlock className="h-4 w-5/6" />
              <SkeletonBlock className="h-4 w-4/5" />
            </div>
            <SkeletonBlock className="h-40 w-full rounded-xl" />
          </div>
        </div>
      </div>
    );
  }

  if (error || !project) {
    return (
      <div className="min-h-screen pt-28 pb-20 bg-surface-ground flex items-center">
        <div className="container max-w-lg text-center">
          <div className="rounded-2xl border border-line bg-surface-elevated p-10">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent mb-2">
              {error ? 'Error' : '404'}
            </p>
            <h1 className="font-display text-2xl font-bold text-ink-primary mb-3">
              {error ? 'Could not load case study' : 'Project not found'}
            </h1>
            <p className="text-sm text-ink-secondary mb-6">
              {error || 'The project you requested may have been removed or moved.'}
            </p>
            <MagneticButton>
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-white dark:text-surface-ground hover:bg-accent-hover transition-colors"
              >
                <ArrowLeftIcon className="h-4 w-4" aria-hidden="true" />
                Back to Projects
              </Link>
            </MagneticButton>
          </div>
        </div>
      </div>
    );
  }

  const bannerUrl = project.projectBanner?.url;
  const showBanner = Boolean(bannerUrl) && !imgError;

  return (
    <div className="min-h-screen pt-24 pb-20 bg-surface-ground">
      <article className="container max-w-5xl">
        {/* Breadcrumb */}
        <Reveal>
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs font-mono text-ink-muted mb-8"
          >
            <Link
              to="/projects"
              className="inline-flex items-center gap-1.5 text-ink-secondary hover:text-accent transition-colors"
            >
              <ArrowLeftIcon className="h-3.5 w-3.5" aria-hidden="true" />
              Projects
            </Link>
            <ChevronRightIcon className="h-3.5 w-3.5 text-ink-muted" aria-hidden="true" />
            <span className="text-ink-primary truncate max-w-[240px] sm:max-w-md">
              {project.title}
            </span>
          </nav>
        </Reveal>

        {/* Case Study Header */}
        <Reveal delay={0.04}>
          <header className="space-y-5 pb-8 border-b border-line">
            <div className="flex flex-wrap items-center gap-2.5">
              {project.stack && (
                <span className="inline-flex items-center rounded-full border border-accent/30 bg-accent-soft px-3 py-1 font-mono text-xs uppercase tracking-[0.14em] text-accent">
                  {project.stack}
                </span>
              )}
              {project.deployed && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface-elevated px-3 py-1 font-mono text-xs text-ink-secondary">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
                  {project.deployed}
                </span>
              )}
            </div>

            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-ink-primary leading-[1.1]">
              {project.title}
            </h1>

            {(project.projectLink || project.gitRepoLink) && (
              <div className="flex flex-wrap items-center gap-3 pt-2">
                {project.projectLink && (
                  <MagneticButton>
                    <a
                      href={project.projectLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-white dark:text-surface-ground hover:bg-accent-hover transition-colors"
                    >
                      Live Demo
                      <ArrowTopRightOnSquareIcon className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </MagneticButton>
                )}
                {project.gitRepoLink && (
                  <MagneticButton>
                    <a
                      href={project.gitRepoLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg border border-line-strong bg-surface-elevated px-5 py-2.5 text-sm font-medium text-ink-primary hover:border-accent hover:text-accent transition-colors"
                    >
                      <svg
                        className="h-4 w-4"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                      </svg>
                      GitHub Repository
                    </a>
                  </MagneticButton>
                )}
              </div>
            )}
          </header>
        </Reveal>

        {/* Hero Visual */}
        <Reveal delay={0.08} className="mt-8">
          <div className="relative overflow-hidden rounded-2xl border border-line bg-surface-elevated shadow-editorial aspect-[16/9]">
            {showBanner ? (
              <img
                src={bannerUrl}
                alt={project.title || 'Project preview'}
                onError={() => setImgError(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <FallbackVisual
                title={project.title}
                stack={project.stack}
                className="h-full w-full"
              />
            )}
          </div>
        </Reveal>

        {/* Editorial Body */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <Reveal delay={0.1} className="lg:col-span-8 space-y-6">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent mb-3">
                Overview & Highlights
              </p>
              {descriptionItems.length > 0 ? (
                <div className="space-y-4 text-base text-ink-secondary leading-relaxed">
                  {descriptionItems.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>
              ) : (
                <p className="text-base text-ink-muted italic">
                  No project description provided.
                </p>
              )}
            </div>
          </Reveal>

          <Reveal delay={0.14} className="lg:col-span-4">
            <aside className="rounded-2xl border border-line bg-surface-elevated p-6 space-y-6">
              {project.stack && (
                <div>
                  <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-ink-muted mb-2">
                    Architecture / Stack
                  </h2>
                  <p className="text-sm font-medium text-ink-primary">
                    {project.stack}
                  </p>
                </div>
              )}

              {techTags.length > 0 && (
                <div>
                  <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-ink-muted mb-3">
                    Technologies
                  </h2>
                  <div className="flex flex-wrap gap-2">
                    {techTags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-line bg-surface-subtle px-2.5 py-1 font-mono text-xs text-ink-secondary"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {project.deployed && (
                <div>
                  <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-ink-muted mb-2">
                    Status
                  </h2>
                  <p className="text-sm text-ink-primary">{project.deployed}</p>
                </div>
              )}
            </aside>
          </Reveal>
        </div>

        {/* Related Projects */}
        {relatedProjects.length > 0 && (
          <section className="mt-20 pt-12 border-t border-line">
            <Reveal>
              <div className="flex items-end justify-between gap-4 mb-8">
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent mb-2">
                    Continue Exploring
                  </p>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink-primary">
                    Related Projects
                  </h2>
                </div>
                <Link
                  to="/projects"
                  className="font-mono text-xs uppercase tracking-[0.16em] text-ink-secondary hover:text-accent transition-colors"
                >
                  View All
                </Link>
              </div>
            </Reveal>

            <StaggerGroup className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {relatedProjects.map((related) => (
                <StaggerItem key={related._id}>
                  <ProjectCard
                    project={related}
                    variant="default"
                    onSelect={setSelectedProject}
                  />
                </StaggerItem>
              ))}
            </StaggerGroup>
          </section>
        )}
      </article>

      <ProjectModal
        project={selectedProject}
        isOpen={Boolean(selectedProject)}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
};

export default ProjectDetailPage;
