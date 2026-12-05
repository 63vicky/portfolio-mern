import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRightIcon,
  EyeIcon,
  CodeBracketIcon,
} from '@heroicons/react/24/outline';
import FallbackVisual from './FallbackVisual';

const parseStackItems = (stack, technologies) => {
  const source = technologies && Array.isArray(technologies) && technologies.length > 0
    ? technologies
    : stack;

  if (!source) return [];
  if (Array.isArray(source)) {
    return source.map((item) => String(item).trim()).filter(Boolean);
  }
  return String(source)
    .split(/[,|/]/)
    .map((item) => item.trim())
    .filter(Boolean);
};

const ProjectCard = ({ project, variant = 'default', onSelect }) => {
  const [imgError, setImgError] = useState(false);

  if (!project) return null;

  const isFeatured = variant === 'featured';
  const bannerUrl = project.projectBanner?.url;
  const showFallback = !bannerUrl || imgError;
  const stackItems = parseStackItems(project.stack, project.technologies);
  const visibleTags = stackItems.slice(0, isFeatured ? 6 : 4);
  const remainingCount = stackItems.length - visibleTags.length;

  const deployedLabel =
    project.deployed &&
    String(project.deployed).toLowerCase() !== 'no' &&
    String(project.deployed).toLowerCase() !== 'false'
      ? String(project.deployed).toLowerCase() === 'yes' || project.deployed === true
        ? 'Live'
        : String(project.deployed)
      : null;

  return (
    <article
      className={`group relative rounded-xl border border-line bg-surface-elevated overflow-hidden transition-all duration-300 hover:border-line-strong hover:shadow-editorial-lg ${
        isFeatured ? 'grid grid-cols-1 lg:grid-cols-12' : 'flex flex-col h-full'
      }`}
    >
      {/* Visual / Banner */}
      <div
        className={`relative overflow-hidden bg-surface-subtle ${
          isFeatured ? 'lg:col-span-7 aspect-[16/10] lg:aspect-auto lg:min-h-[340px]' : 'aspect-[16/10]'
        }`}
      >
        {showFallback ? (
          <FallbackVisual
            title={project.title}
            stack={stackItems.slice(0, 3).join(' · ')}
            className="transition-transform duration-500 group-hover:scale-[1.02]"
          />
        ) : (
          <img
            src={bannerUrl}
            alt={project.title || 'Project preview'}
            loading="lazy"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        )}

        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          aria-hidden="true"
        />

        {deployedLabel && (
          <span className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 rounded-full border border-line bg-surface-elevated/90 backdrop-blur-sm px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-ink-primary">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            {deployedLabel}
          </span>
        )}

        {onSelect && (
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="absolute bottom-3.5 right-3.5 inline-flex items-center gap-1.5 rounded-lg border border-line-strong bg-surface-elevated/90 backdrop-blur-sm px-3 py-1.5 font-mono text-xs text-ink-primary opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 focus-visible:opacity-100 focus-visible:translate-y-0 transition-all duration-200 hover:border-accent hover:text-accent"
            aria-label={`Quick preview ${project.title}`}
          >
            <EyeIcon className="w-3.5 h-3.5" />
            Quick Preview
          </button>
        )}
      </div>

      {/* Content */}
      <div
        className={`flex flex-col justify-between p-6 ${
          isFeatured ? 'lg:col-span-5 lg:p-8' : 'flex-1'
        }`}
      >
        <div className="space-y-3.5">
          <div className="flex items-start justify-between gap-3">
            <h3
              className={`font-display font-bold tracking-tight text-ink-primary group-hover:text-accent transition-colors ${
                isFeatured ? 'text-2xl sm:text-3xl' : 'text-xl'
              }`}
            >
              <Link to={`/projects/${project._id}`} className="focus:outline-none">
                {project.title}
              </Link>
            </h3>
          </div>

          <p
            className={`text-sm text-ink-secondary leading-relaxed ${
              isFeatured ? 'line-clamp-4 sm:text-base' : 'line-clamp-3'
            }`}
          >
            {project.description}
          </p>

          {visibleTags.length > 0 && (
            <div className="flex flex-wrap gap-1.5 pt-1">
              {visibleTags.map((tech) => (
                <span
                  key={tech}
                  className="inline-flex items-center rounded-md border border-line bg-surface-subtle px-2 py-0.5 font-mono text-[11px] text-ink-secondary"
                >
                  {tech}
                </span>
              ))}
              {remainingCount > 0 && (
                <span className="inline-flex items-center rounded-md border border-line px-2 py-0.5 font-mono text-[11px] text-ink-muted">
                  +{remainingCount}
                </span>
              )}
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="mt-6 pt-4 border-t border-line flex items-center justify-between gap-3">
          <Link
            to={`/projects/${project._id}`}
            className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.14em] font-medium text-ink-primary hover:text-accent transition-colors"
          >
            Case Study
            <ArrowUpRightIcon className="w-3.5 h-3.5" />
          </Link>

          <div className="flex items-center gap-2">
            {onSelect && (
              <button
                type="button"
                onClick={() => onSelect(project)}
                className="inline-flex lg:hidden items-center gap-1 rounded-md border border-line px-2.5 py-1 font-mono text-[11px] text-ink-secondary hover:border-line-strong hover:text-ink-primary transition-colors"
              >
                <EyeIcon className="w-3.5 h-3.5" />
                Preview
              </button>
            )}

            {project.gitRepoLink && (
              <a
                href={project.gitRepoLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} GitHub repository`}
                title="GitHub Repository"
                className="inline-flex items-center justify-center w-8 h-8 rounded-md border border-line text-ink-secondary hover:border-line-strong hover:text-ink-primary transition-colors"
              >
                <CodeBracketIcon className="w-4 h-4" />
              </a>
            )}

            {project.projectLink && (
              <a
                href={project.projectLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} live demo`}
                title="Live Demo"
                className="inline-flex items-center gap-1 rounded-md border border-line bg-surface-subtle px-2.5 py-1.5 font-mono text-[11px] text-ink-primary hover:border-accent hover:text-accent transition-colors"
              >
                Live
                <ArrowUpRightIcon className="w-3 h-3" />
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
};

export default ProjectCard;
