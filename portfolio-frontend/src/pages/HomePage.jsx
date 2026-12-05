import { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  CheckIcon,
  ClipboardDocumentIcon,
  DocumentArrowDownIcon,
  EnvelopeIcon,
} from '@heroicons/react/24/outline';
import { useReducedMotion } from 'framer-motion';
import { usePortfolio } from '../context/PortfolioContext';
import Reveal, { StaggerGroup, StaggerItem } from '../components/Reveal';
import MagneticButton from '../components/MagneticButton';
import SectionHeader from '../components/SectionHeader';
import ProjectCard from '../components/ProjectCard';
import ProjectModal from '../components/ProjectModal';
import SkillShowcase from '../components/SkillShowcase';
import TimelineItem from '../components/TimelineItem';
import { SkeletonCard, SkeletonHero } from '../components/Skeleton';

const parseTimelineYear = (value) => {
  if (!value) return null;
  const text = String(value).trim();
  if (/present|current|now/i.test(text)) return Number.MAX_SAFE_INTEGER;
  const yearMatch = text.match(/\b(19|20)\d{2}\b/);
  if (yearMatch) return Number.parseInt(yearMatch[0], 10);
  const parsed = Date.parse(text);
  return Number.isNaN(parsed) ? null : new Date(parsed).getFullYear();
};

const sortTimelinesSafely = (timelines = []) => {
  if (!Array.isArray(timelines)) return [];
  return [...timelines].sort((a, b) => {
    const aTo = parseTimelineYear(a?.timeline?.to);
    const bTo = parseTimelineYear(b?.timeline?.to);
    if (aTo !== null && bTo !== null && aTo !== bTo) {
      return bTo - aTo;
    }
    const aFrom = parseTimelineYear(a?.timeline?.from);
    const bFrom = parseTimelineYear(b?.timeline?.from);
    if (aFrom !== null && bFrom !== null && aFrom !== bFrom) {
      return bFrom - aFrom;
    }
    return 0;
  });
};

const getInitials = (fullName) => {
  if (!fullName || typeof fullName !== 'string') return 'DEV';
  const parts = fullName.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
};

const HomePage = () => {
  const { user, projects, skills, timelines, loading, error, refetch } = usePortfolio();
  const [selectedProject, setSelectedProject] = useState(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [spotlight, setSpotlight] = useState({ x: 50, y: 35, active: false });
  const heroRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const featuredProjects = useMemo(() => projects.slice(0, 4), [projects]);
  const sortedTimelines = useMemo(() => sortTimelinesSafely(timelines), [timelines]);

  const handleHeroMouseMove = (e) => {
    if (shouldReduceMotion || !heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setSpotlight({ x, y, active: true });
  };

  const handleCopyEmail = async () => {
    if (!user?.email) return;
    try {
      await navigator.clipboard.writeText(user.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      window.location.href = `mailto:${user.email}`;
    }
  };

  if (loading && !user && projects.length === 0) {
    return (
      <div className="bg-arch-grid">
        <SkeletonHero />
        <div className="container pb-24 grid grid-cols-1 md:grid-cols-3 gap-6">
          <SkeletonCard />
          <SkeletonCard />
          <SkeletonCard />
        </div>
      </div>
    );
  }

  if (error && !user && projects.length === 0) {
    return (
      <section className="container py-28">
        <div className="max-w-lg mx-auto rounded-2xl border border-line bg-surface-elevated p-8 text-center space-y-4">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
            Connection Issue
          </p>
          <h1 className="font-display text-2xl font-bold text-ink-primary">
            Unable to load portfolio
          </h1>
          <p className="text-sm text-ink-secondary">{error}</p>
          <button
            type="button"
            onClick={refetch}
            className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-zinc-950 hover:bg-accent-hover transition-colors"
          >
            Retry
          </button>
        </div>
      </section>
    );
  }

  const displayName = user?.fullName || 'Full Stack Developer';
  const leadCopy =
    user?.aboutMe ||
    'Building reliable full-stack web applications with clean architecture, thoughtful interfaces, and dependable backend systems.';

  return (
    <div className="relative">
      {/* 1. HERO SECTION */}
      <section
        id="hero"
        ref={heroRef}
        onMouseMove={handleHeroMouseMove}
        onMouseLeave={() => setSpotlight((prev) => ({ ...prev, active: false }))}
        className="relative overflow-hidden border-b border-line bg-arch-grid"
      >
        {/* Subtle interactive mouse-follow spotlight */}
        {!shouldReduceMotion && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-500"
            style={{
              opacity: spotlight.active ? 1 : 0.45,
              background: `radial-gradient(620px circle at ${spotlight.x}% ${spotlight.y}%, var(--accent-soft), transparent 65%)`,
            }}
          />
        )}

        <div className="container relative z-10 py-16 sm:py-24 lg:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Left Asymmetrical Editorial Column */}
            <div className="lg:col-span-7 space-y-7">
              <Reveal delay={0.04} y={14}>
                <div className="flex flex-wrap items-center gap-3">
                  {user?.email && (
                    <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface-elevated/90 px-3.5 py-1.5 backdrop-blur-sm">
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                      </span>
                      <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-secondary">
                        Available for opportunities
                      </span>
                    </span>
                  )}
                  <span className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
                    Full Stack Developer
                  </span>
                </div>
              </Reveal>

              <Reveal delay={0.1} y={18}>
                <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-ink-primary leading-[1.06]">
                  {displayName}
                </h1>
              </Reveal>

              <Reveal delay={0.16} y={18}>
                <p className="text-base sm:text-lg text-ink-secondary leading-relaxed max-w-2xl">
                  {leadCopy}
                </p>
              </Reveal>

              <Reveal delay={0.22} y={18}>
                <div className="flex flex-wrap items-center gap-3.5 pt-2">
                  <MagneticButton>
                    <Link
                      to="/projects"
                      className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-zinc-950 hover:bg-accent-hover transition-colors shadow-editorial"
                    >
                      View Projects
                      <ArrowRightIcon className="w-4 h-4" />
                    </Link>
                  </MagneticButton>

                  {user?.resume?.url && (
                    <a
                      href={user.resume.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg border border-line-strong bg-surface-elevated px-5 py-3 text-sm font-medium text-ink-primary hover:border-accent hover:text-accent transition-colors"
                    >
                      <DocumentArrowDownIcon className="w-4 h-4" />
                      Resume
                    </a>
                  )}

                  <div className="flex items-center gap-2 sm:pl-2">
                    {user?.githubURL && (
                      <a
                        href={user.githubURL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-lg border border-line bg-surface-elevated px-3.5 py-2.5 font-mono text-xs text-ink-secondary hover:border-line-strong hover:text-ink-primary transition-colors"
                      >
                        GitHub
                        <ArrowUpRightIcon className="w-3.5 h-3.5" />
                      </a>
                    )}
                    {user?.linkedInURL && (
                      <a
                        href={user.linkedInURL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-lg border border-line bg-surface-elevated px-3.5 py-2.5 font-mono text-xs text-ink-secondary hover:border-line-strong hover:text-ink-primary transition-colors"
                      >
                        LinkedIn
                        <ArrowUpRightIcon className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Right Framed Portrait */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <Reveal delay={0.18} y={20} className="w-full max-w-sm">
                <div className="relative rounded-2xl border border-line-strong bg-surface-elevated p-3 shadow-editorial-lg">
                  <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-surface-subtle">
                    {user?.avatar?.url ? (
                      <img
                        src={user.avatar.url}
                        alt={displayName}
                        className="w-full h-full object-cover object-top"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-grain">
                        <span className="font-display text-5xl font-bold text-accent">
                          {getInitials(user?.fullName)}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="mt-3 flex items-center justify-between px-1 py-1">
                    <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
                      Portfolio
                    </span>
                    <span className="font-mono text-[11px] text-ink-secondary">
                      MERN &amp; Web Systems
                    </span>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SELECTED PROJECTS SECTION */}
      <section id="projects" className="py-20 sm:py-24 border-b border-line">
        <div className="container space-y-12">
          <SectionHeader
            index="01 / Selected Work"
            title="Featured Projects"
            subtitle="Production applications and engineering builds with source code and live deployments."
            action={
              <Link
                to="/projects"
                className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.16em] text-ink-primary hover:text-accent transition-colors"
              >
                All Projects
                <ArrowRightIcon className="w-4 h-4" />
              </Link>
            }
          />

          {featuredProjects.length === 0 ? (
            <div className="rounded-xl border border-line bg-surface-elevated p-10 text-center">
              <p className="text-sm text-ink-secondary">
                No projects have been published yet.
              </p>
            </div>
          ) : (
            <div className="space-y-8">
              {/* First project as full-width editorial feature */}
              <Reveal>
                <ProjectCard
                  project={featuredProjects[0]}
                  variant="featured"
                  onSelect={setSelectedProject}
                />
              </Reveal>

              {/* Remaining 2-3 projects in balanced grid */}
              {featuredProjects.length > 1 && (
                <StaggerGroup className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {featuredProjects.slice(1).map((project) => (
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
      </section>

      {/* 3. ABOUT SECTION */}
      <section id="about" className="py-20 sm:py-24 border-b border-line bg-surface-elevated/40">
        <div className="container space-y-12">
          <SectionHeader
            index="02 / Profile"
            title="About & Approach"
            action={
              <Link
                to="/about"
                className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.16em] text-ink-primary hover:text-accent transition-colors"
              >
                More About Me
                <ArrowRightIcon className="w-4 h-4" />
              </Link>
            }
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <Reveal className="lg:col-span-7 space-y-4">
              <p className="text-base sm:text-lg text-ink-primary leading-relaxed whitespace-pre-line">
                {leadCopy}
              </p>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-5">
              <div className="rounded-xl border border-line bg-surface-elevated p-6 space-y-4">
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
                  How I Work
                </p>
                <ul className="space-y-3 text-sm text-ink-secondary leading-relaxed">
                  <li className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-accent shrink-0" />
                    <span>
                      End-to-end ownership from database schema and REST APIs to responsive UI.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-accent shrink-0" />
                    <span>
                      Clean, maintainable component architecture with attention to accessibility.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-accent shrink-0" />
                    <span>
                      Practical problem solving focused on reliability, clarity, and speed.
                    </span>
                  </li>
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 4. SKILLS SECTION */}
      <section id="skills" className="py-20 sm:py-24 border-b border-line">
        <div className="container space-y-12">
          <SectionHeader
            index="03 / Capabilities"
            title="Technical Stack"
            subtitle="Technologies and tools used across full-stack projects."
          />

          <SkillShowcase skills={skills} loading={loading} />
        </div>
      </section>

      {/* 5. EXPERIENCE & EDUCATION SECTION */}
      <section id="experience" className="py-20 sm:py-24 border-b border-line bg-surface-elevated/40">
        <div id="timeline" className="container space-y-12">
          <SectionHeader
            index="04 / Journey"
            title="Experience & Education"
            subtitle="Milestones across engineering roles, coursework, and continuous learning."
          />

          {sortedTimelines.length === 0 ? (
            <div className="rounded-xl border border-line bg-surface-elevated p-8 text-center">
              <p className="text-sm text-ink-secondary">
                No timeline entries have been published yet.
              </p>
            </div>
          ) : (
            <div className="rounded-2xl border border-line bg-surface-elevated px-6 sm:px-8">
              {sortedTimelines.map((item, index) => (
                <TimelineItem
                  key={item._id || `${item.title}-${index}`}
                  item={item}
                  index={index}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 6. CONTACT CTA SECTION */}
      <section id="contact" className="py-20 sm:py-24 bg-grain">
        <div className="container">
          <Reveal>
            <div className="rounded-2xl border border-line-strong bg-surface-elevated p-8 sm:p-12 shadow-editorial">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7 space-y-4">
                  <span className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
                    05 / Get In Touch
                  </span>
                  <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-ink-primary">
                    Let&apos;s build something solid together.
                  </h2>
                  <p className="text-sm sm:text-base text-ink-secondary leading-relaxed max-w-xl">
                    Open to full-stack engineering roles, freelance collaborations, and technical conversations.
                  </p>
                </div>

                <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end gap-3">
                  <MagneticButton>
                    <Link
                      to="/contact"
                      className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-zinc-950 hover:bg-accent-hover transition-colors"
                    >
                      <EnvelopeIcon className="w-4 h-4" />
                      Send a Message
                    </Link>
                  </MagneticButton>

                  {user?.email && (
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center justify-center gap-2 rounded-lg border border-line-strong bg-surface-ground px-4 py-2.5 font-mono text-xs text-ink-primary hover:border-accent hover:text-accent transition-colors"
                    >
                      {copiedEmail ? (
                        <>
                          <CheckIcon className="w-4 h-4 text-emerald-500" />
                          Copied {user.email}
                        </>
                      ) : (
                        <>
                          <ClipboardDocumentIcon className="w-4 h-4" />
                          {user.email}
                        </>
                      )}
                    </button>
                  )}

                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    {user?.githubURL && (
                      <a
                        href={user.githubURL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono text-xs text-ink-secondary hover:text-accent transition-colors px-2 py-1"
                      >
                        GitHub ↗
                      </a>
                    )}
                    {user?.linkedInURL && (
                      <a
                        href={user.linkedInURL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono text-xs text-ink-secondary hover:text-accent transition-colors px-2 py-1"
                      >
                        LinkedIn ↗
                      </a>
                    )}
                    {user?.twitterURL && (
                      <a
                        href={user.twitterURL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono text-xs text-ink-secondary hover:text-accent transition-colors px-2 py-1"
                      >
                        Twitter ↗
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Project Quick Preview Modal */}
      <ProjectModal
        project={selectedProject}
        isOpen={Boolean(selectedProject)}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
};

export default HomePage;
