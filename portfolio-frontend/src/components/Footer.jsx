import { Link } from 'react-router-dom';
import { usePortfolio } from '../context/PortfolioContext';

const QUICK_LINKS = [
  { name: 'Home', path: '/' },
  { name: 'Projects', path: '/projects' },
  { name: 'About', path: '/about' },
  { name: 'Contact', path: '/contact' },
];

const Footer = () => {
  const { user } = usePortfolio();
  const displayName = user?.fullName || 'Portfolio';
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-surface-elevated/60">
      <div className="container py-14 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8">
          {/* Identity & Availability */}
          <div className="md:col-span-5 space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-line bg-surface-ground px-3 py-1">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-secondary">
                Available for opportunities
              </span>
            </div>

            <h3 className="font-display text-2xl font-bold tracking-tight text-ink-primary">
              {displayName}
            </h3>

            <p className="text-sm text-ink-secondary leading-relaxed max-w-md">
              {user?.aboutMe
                ? user.aboutMe.length > 160
                  ? `${user.aboutMe.slice(0, 160).trim()}…`
                  : user.aboutMe
                : 'Engineering reliable full-stack systems, thoughtful interfaces, and clean software architecture.'}
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="font-mono text-xs uppercase tracking-[0.18em] text-ink-muted">
              Navigation
            </h4>
            <ul className="space-y-2.5">
              {QUICK_LINKS.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm text-ink-secondary hover:text-accent transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="font-mono text-xs uppercase tracking-[0.18em] text-ink-muted">
              Connect
            </h4>
            <div className="space-y-3">
              {user?.email && (
                <a
                  href={`mailto:${user.email}`}
                  className="block font-mono text-sm text-ink-primary hover:text-accent transition-colors break-all"
                >
                  {user.email}
                </a>
              )}

              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                {user?.githubURL && (
                  <a
                    href={user.githubURL}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub profile"
                    className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface-ground px-3 py-2 text-xs font-medium text-ink-secondary hover:border-accent hover:text-accent transition-colors"
                  >
                    <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.385-1.335-1.755-1.335-1.755-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.295 24 12c0-6.63-5.37-12-12-12z" />
                    </svg>
                    GitHub
                  </a>
                )}

                {user?.linkedinURL && (
                  <a
                    href={user.linkedinURL}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn profile"
                    className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface-ground px-3 py-2 text-xs font-medium text-ink-secondary hover:border-accent hover:text-accent transition-colors"
                  >
                    <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                    </svg>
                    LinkedIn
                  </a>
                )}

                {user?.twitterURL && (
                  <a
                    href={user.twitterURL}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Twitter / X profile"
                    className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface-ground px-3 py-2 text-xs font-medium text-ink-secondary hover:border-accent hover:text-accent transition-colors"
                  >
                    Twitter
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-line flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-ink-muted">
          <p className="font-mono">
            &copy; {year} {displayName}. All rights reserved.
          </p>
          <p className="font-mono">
            Built with React, Tailwind &amp; Framer Motion
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
