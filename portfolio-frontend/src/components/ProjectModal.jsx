import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Dialog,
  DialogBackdrop,
  DialogPanel,
  DialogTitle,
} from '@headlessui/react';
import {
  XMarkIcon,
  ArrowUpRightIcon,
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

const ProjectModal = ({ project, isOpen, onClose }) => {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [project?._id]);

  if (!project) return null;

  const bannerUrl = project.projectBanner?.url;
  const showFallback = !bannerUrl || imgError;
  const stackItems = parseStackItems(project.stack, project.technologies);

  return (
    <Dialog
      open={Boolean(isOpen && project)}
      onClose={onClose}
      className="relative z-50"
    >
      <DialogBackdrop
        transition
        className="fixed inset-0 bg-black/70 backdrop-blur-sm transition-opacity duration-200 data-[closed]:opacity-0"
      />

      <div className="fixed inset-0 z-10 overflow-y-auto p-4 sm:p-6 md:p-10">
        <div className="flex min-h-full items-center justify-center">
          <DialogPanel
            transition
            className="w-full max-w-3xl rounded-2xl border border-line-strong bg-surface-elevated shadow-editorial-lg overflow-hidden transition-all duration-200 data-[closed]:scale-95 data-[closed]:opacity-0"
          >
            {/* Header Bar */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-line">
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
                Project Preview
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project preview"
                className="inline-flex items-center justify-center w-8 h-8 rounded-lg border border-line text-ink-secondary hover:border-line-strong hover:text-ink-primary transition-colors"
              >
                <XMarkIcon className="w-4 h-4" />
              </button>
            </div>

            {/* Banner */}
            <div className="relative aspect-[16/9] w-full bg-surface-subtle overflow-hidden border-b border-line">
              {showFallback ? (
                <FallbackVisual
                  title={project.title}
                  stack={stackItems.slice(0, 3).join(' · ')}
                />
              ) : (
                <img
                  src={bannerUrl}
                  alt={project.title || 'Project preview'}
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover"
                />
              )}
            </div>

            {/* Body */}
            <div className="p-6 sm:p-8 space-y-6">
              <div className="space-y-3">
                <DialogTitle className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-ink-primary">
                  {project.title}
                </DialogTitle>
                <p className="text-sm sm:text-base text-ink-secondary leading-relaxed whitespace-pre-line">
                  {project.description}
                </p>
              </div>

              {stackItems.length > 0 && (
                <div className="space-y-2">
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
                    Technologies
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {stackItems.map((tech) => (
                      <span
                        key={tech}
                        className="inline-flex items-center rounded-md border border-line bg-surface-subtle px-2.5 py-1 font-mono text-xs text-ink-primary"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Actions */}
              <div className="pt-4 border-t border-line flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-3">
                  {project.projectLink && (
                    <a
                      href={project.projectLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-zinc-950 hover:bg-accent-hover transition-colors"
                    >
                      Live Demo
                      <ArrowUpRightIcon className="w-4 h-4" />
                    </a>
                  )}
                  {project.gitRepoLink && (
                    <a
                      href={project.gitRepoLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-line-strong px-4 py-2 text-sm font-medium text-ink-primary hover:border-accent hover:text-accent transition-colors"
                    >
                      <CodeBracketIcon className="w-4 h-4" />
                      Source Code
                    </a>
                  )}
                </div>

                <Link
                  to={`/projects/${project._id}`}
                  onClick={onClose}
                  className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.15em] text-ink-primary hover:text-accent transition-colors"
                >
                  Full Case Study
                  <ArrowUpRightIcon className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </DialogPanel>
        </div>
      </div>
    </Dialog>
  );
};

export default ProjectModal;
