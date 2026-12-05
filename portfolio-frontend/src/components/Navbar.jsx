import { useState, useEffect, useMemo } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { usePortfolio } from '../context/PortfolioContext';
import ThemeToggle from './ThemeToggle';

const NAV_LINKS = [
  { name: 'Home', path: '/' },
  { name: 'Projects', path: '/projects' },
  { name: 'About', path: '/about' },
  { name: 'Contact', path: '/contact' },
];

const HOME_SECTIONS = [
  { id: 'projects', label: 'Work' },
  { id: 'skills', label: 'Skills' },
  { id: 'timeline', label: 'Experience' },
];

const getInitials = (fullName) => {
  if (!fullName || typeof fullName !== 'string') return 'PF';
  const parts = fullName.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
};

const Navbar = () => {
  const { user } = usePortfolio();
  const { pathname } = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  const initials = useMemo(() => getInitials(user?.fullName), [user?.fullName]);
  const displayName = user?.fullName || 'Portfolio';

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Scroll-spy for Home page sections when present in DOM
  useEffect(() => {
    if (pathname !== '/') {
      setActiveSection('');
      return;
    }

    const elements = HOME_SECTIONS.map((s) => document.getElementById(s.id)).filter(Boolean);
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: [0.1, 0.4] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  // Close mobile menu on Escape key
  useEffect(() => {
    if (!isMenuOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setIsMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isMenuOpen]);

  const isActiveRoute = (path) => {
    if (path === '/') return pathname === '/';
    return pathname === path || pathname.startsWith(`${path}/`);
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? 'bg-surface-ground/85 backdrop-blur-md border-b border-line'
          : 'bg-surface-ground/60 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="container flex h-16 items-center justify-between gap-4"
      >
        {/* Brand */}
        <Link
          to="/"
          className="group flex items-center gap-2.5 text-ink-primary hover:text-accent transition-colors"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-line-strong bg-surface-elevated font-mono text-xs font-semibold tracking-wider text-accent group-hover:border-accent transition-colors">
            {initials}
          </span>
          <span className="font-display text-base sm:text-lg font-bold tracking-tight truncate max-w-[160px] sm:max-w-xs">
            {displayName}
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-7">
          <div className="flex items-center gap-6">
            {NAV_LINKS.map((link) => {
              const active = isActiveRoute(link.path);
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  aria-current={active ? 'page' : undefined}
                  className={`relative py-1 text-sm font-medium transition-colors ${
                    active
                      ? 'text-ink-primary'
                      : 'text-ink-secondary hover:text-ink-primary'
                  }`}
                >
                  {link.name}
                  {active && (
                    <span className="absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-accent" />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Optional Home section quick-jump indicator */}
          {pathname === '/' && activeSection && (
            <span className="hidden lg:inline-flex items-center gap-1.5 rounded-full border border-line bg-surface-elevated px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-wider text-ink-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              {activeSection}
            </span>
          )}
        </div>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-2.5">
          {user?.resume?.url && (
            <a
              href={user.resume.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface-elevated px-3 py-1.5 font-mono text-xs font-medium text-ink-secondary hover:border-line-strong hover:text-ink-primary transition-colors"
            >
              Resume
              <svg
                className="h-3.5 w-3.5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                />
              </svg>
            </a>
          )}
          <ThemeToggle />
          <Link
            to="/contact"
            className="inline-flex items-center justify-center rounded-lg bg-accent px-4 py-2 text-xs font-semibold tracking-wide text-zinc-950 hover:bg-accent-hover transition-colors"
          >
            Let&apos;s Talk
          </Link>
        </div>

        {/* Mobile Controls */}
        <div className="flex md:hidden items-center gap-2">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-nav-menu"
            aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-surface-elevated text-ink-primary hover:border-line-strong transition-colors"
          >
            <svg
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              aria-hidden="true"
            >
              {isMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 7h16M4 12h16M4 17h16"
                />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            id="mobile-nav-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden overflow-hidden border-b border-line bg-surface-elevated/95 backdrop-blur-md"
          >
            <div className="container py-5 flex flex-col gap-3">
              {NAV_LINKS.map((link) => {
                const active = isActiveRoute(link.path);
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    aria-current={active ? 'page' : undefined}
                    onClick={() => setIsMenuOpen(false)}
                    className={`flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                      active
                        ? 'bg-accent-soft text-accent'
                        : 'text-ink-secondary hover:bg-surface-subtle hover:text-ink-primary'
                    }`}
                  >
                    <span>{link.name}</span>
                    {active && (
                      <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                    )}
                  </Link>
                );
              })}

              <div className="mt-2 pt-3 border-t border-line flex items-center gap-3">
                {user?.resume?.url && (
                  <a
                    href={user.resume.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center rounded-lg border border-line-strong px-4 py-2.5 font-mono text-xs font-medium text-ink-primary hover:border-accent transition-colors"
                  >
                    Resume
                  </a>
                )}
                <Link
                  to="/contact"
                  onClick={() => setIsMenuOpen(false)}
                  className="flex-1 inline-flex items-center justify-center rounded-lg bg-accent px-4 py-2.5 text-xs font-semibold text-zinc-950 hover:bg-accent-hover transition-colors"
                >
                  Let&apos;s Talk
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
