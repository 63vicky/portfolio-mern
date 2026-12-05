import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowDownTrayIcon,
  EnvelopeIcon,
  ArrowRightIcon,
} from '@heroicons/react/24/outline';
import { usePortfolio } from '../context/PortfolioContext';
import SectionHeader from '../components/SectionHeader';
import Reveal from '../components/Reveal';
import MagneticButton from '../components/MagneticButton';
import { SkeletonBlock } from '../components/Skeleton';
import SkillShowcase from '../components/SkillShowcase';
import TimelineItem from '../components/TimelineItem';

const parseTimelineDate = (value) => {
  if (!value) return 0;
  const ms = Date.parse(value);
  return Number.isNaN(ms) ? 0 : ms;
};

const getInitials = (name) => {
  if (!name || typeof name !== 'string') return 'DEV';
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || '')
    .join('');
};

const AboutPage = () => {
  const { user, skills = [], timelines = [], loading, error, refetch } = usePortfolio();
  const [avatarError, setAvatarError] = useState(false);

  const sortedTimeline = useMemo(() => {
    if (!Array.isArray(timelines)) return [];
    return [...timelines].sort(
      (a, b) =>
        parseTimelineDate(b?.timeline?.from) -
        parseTimelineDate(a?.timeline?.from)
    );
  }, [timelines]);

  const showAvatar = Boolean(user?.avatar?.url) && !avatarError;

  return (
    <div className="min-h-screen pt-24 pb-20 bg-surface-ground">
      <div className="container space-y-24">
        {/* Bio & Philosophy Section */}
        <section>
          <Reveal>
            <SectionHeader
              index="01 / Profile"
              title="About & Philosophy"
              subtitle="Background, engineering principles, and the tools I rely on to ship resilient software."
            />
          </Reveal>

          {loading && !user ? (
            <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <SkeletonBlock className="lg:col-span-4 aspect-square w-full max-w-sm rounded-2xl" />
              <div className="lg:col-span-8 space-y-4">
                <SkeletonBlock className="h-8 w-64" />
                <SkeletonBlock className="h-4 w-full" />
                <SkeletonBlock className="h-4 w-5/6" />
                <SkeletonBlock className="h-4 w-4/5" />
                <div className="flex gap-3 pt-4">
                  <SkeletonBlock className="h-11 w-40 rounded-lg" />
                  <SkeletonBlock className="h-11 w-36 rounded-lg" />
                </div>
              </div>
            </div>
          ) : error && !user ? (
            <div className="mt-10 rounded-2xl border border-line bg-surface-elevated p-10 text-center max-w-lg mx-auto">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent mb-2">
                Unable to load
              </p>
              <h2 className="font-display text-xl font-semibold text-ink-primary mb-2">
                Failed to load profile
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
          ) : (
            <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              {/* Portrait */}
              <Reveal delay={0.05} className="lg:col-span-4">
                <div className="relative overflow-hidden rounded-2xl border border-line bg-surface-elevated p-2 shadow-editorial max-w-sm">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-surface-subtle">
                    {showAvatar ? (
                      <img
                        src={user.avatar.url}
                        alt={user.fullName || 'Profile portrait'}
                        onError={() => setAvatarError(true)}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-arch-grid">
                        <span className="font-display text-5xl font-bold tracking-tight text-accent">
                          {getInitials(user?.fullName)}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </Reveal>

              {/* Editorial Bio */}
              <Reveal delay={0.1} className="lg:col-span-8 space-y-6">
                <div className="space-y-3">
                  {user?.fullName && (
                    <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink-primary">
                      {user.fullName}
                    </h2>
                  )}
                  <p className="text-base sm:text-lg text-ink-secondary leading-relaxed whitespace-pre-line">
                    {user?.aboutMe ||
                      'Full-stack engineer focused on building fast, accessible, and maintainable web applications.'}
                  </p>
                </div>

                {/* Engineering Philosophy Callout */}
                <div className="rounded-2xl border border-line bg-surface-elevated p-6 space-y-2">
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
                    Development Philosophy
                  </p>
                  <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
                    I prioritize clean architecture, predictable state, and interfaces that feel effortless. Every layer—from database schema to micro-interaction—is designed for longevity, accessibility, and real-world speed.
                  </p>
                </div>

                {/* Metadata & Actions */}
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  {user?.resume?.url && (
                    <MagneticButton>
                      <a
                        href={user.resume.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-white dark:text-surface-ground hover:bg-accent-hover transition-colors"
                      >
                        <ArrowDownTrayIcon className="h-4 w-4" aria-hidden="true" />
                        Download Resume
                      </a>
                    </MagneticButton>
                  )}
                  <MagneticButton>
                    <Link
                      to="/contact"
                      className="inline-flex items-center gap-2 rounded-lg border border-line-strong bg-surface-elevated px-5 py-2.5 text-sm font-medium text-ink-primary hover:border-accent hover:text-accent transition-colors"
                    >
                      <EnvelopeIcon className="h-4 w-4" aria-hidden="true" />
                      Get in Touch
                      <ArrowRightIcon className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </MagneticButton>
                </div>

                {/* Social Links */}
                {(user?.githubURL || user?.linkedinURL || user?.twitterURL) && (
                  <div className="flex flex-wrap items-center gap-5 pt-2 border-t border-line">
                    {user?.githubURL && (
                      <a
                        href={user.githubURL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono text-xs uppercase tracking-[0.16em] text-ink-secondary hover:text-accent transition-colors"
                      >
                        GitHub
                      </a>
                    )}
                    {user?.linkedinURL && (
                      <a
                        href={user.linkedinURL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono text-xs uppercase tracking-[0.16em] text-ink-secondary hover:text-accent transition-colors"
                      >
                        LinkedIn
                      </a>
                    )}
                    {user?.twitterURL && (
                      <a
                        href={user.twitterURL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono text-xs uppercase tracking-[0.16em] text-ink-secondary hover:text-accent transition-colors"
                      >
                        Twitter
                      </a>
                    )}
                  </div>
                )}
              </Reveal>
            </div>
          )}
        </section>

        {/* Skills Section */}
        <section>
          <Reveal>
            <SectionHeader
              index="02 / Capabilities"
              title="Technical Stack"
              subtitle="Core languages, frameworks, and infrastructure tools organized by domain."
              className="mb-10"
            />
          </Reveal>
          <SkillShowcase skills={skills} loading={loading} />
        </section>

        {/* Timeline Section */}
        <section>
          <Reveal>
            <SectionHeader
              index="03 / Journey"
              title="Experience & Education"
              subtitle="Milestones across engineering roles, education, and shipped systems."
              className="mb-10"
            />
          </Reveal>

          {loading && sortedTimeline.length === 0 ? (
            <div className="space-y-4">
              {Array.from({ length: 3 }).map((_, idx) => (
                <SkeletonBlock key={idx} className="h-28 w-full rounded-xl" />
              ))}
            </div>
          ) : sortedTimeline.length > 0 ? (
            <div className="rounded-2xl border border-line bg-surface-elevated px-6 sm:px-8">
              {sortedTimeline.map((item, index) => (
                <TimelineItem
                  key={item._id || `${item.title || 'timeline'}-${index}`}
                  item={item}
                  index={index}
                />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-line-strong bg-surface-elevated/60 p-10 text-center">
              <p className="text-sm text-ink-muted">
                No timeline entries available yet.
              </p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default AboutPage;
