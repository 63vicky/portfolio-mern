import { Link } from 'react-router-dom';
import { ArrowLeftIcon } from '@heroicons/react/24/outline';
import Reveal from '../components/Reveal';
import MagneticButton from '../components/MagneticButton';

const NotFoundPage = () => {
  return (
    <div className="min-h-[85vh] flex items-center justify-center px-4 py-24 bg-surface-ground bg-arch-grid">
      <div className="container max-w-2xl text-center">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-accent mb-4">
            Error 404
          </p>
          <h1 className="font-display text-7xl sm:text-9xl font-bold tracking-tight text-ink-primary leading-none">
            404
          </h1>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-ink-primary mt-6 mb-3">
            Page not found
          </h2>
          <p className="text-base text-ink-secondary max-w-md mx-auto mb-8 leading-relaxed">
            The route you requested does not exist or has been relocated. Let us get you back to the main index.
          </p>
          <MagneticButton>
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3 text-sm font-medium text-white dark:text-surface-ground hover:bg-accent-hover transition-colors"
            >
              <ArrowLeftIcon className="h-4 w-4" aria-hidden="true" />
              Back to Home
            </Link>
          </MagneticButton>
        </Reveal>
      </div>
    </div>
  );
};

export default NotFoundPage;
