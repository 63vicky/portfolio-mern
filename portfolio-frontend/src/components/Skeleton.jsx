export const SkeletonBlock = ({ className = '' }) => (
  <div
    aria-hidden="true"
    className={`skeleton-shimmer rounded-md ${className}`}
  />
);

export const SkeletonCard = ({ className = '' }) => (
  <div
    aria-hidden="true"
    className={`rounded-xl border border-line bg-surface-elevated p-5 space-y-4 ${className}`}
  >
    <SkeletonBlock className="h-44 w-full rounded-lg" />
    <div className="space-y-2.5">
      <SkeletonBlock className="h-3 w-20" />
      <SkeletonBlock className="h-5 w-3/4" />
      <SkeletonBlock className="h-4 w-full" />
      <SkeletonBlock className="h-4 w-5/6" />
    </div>
    <div className="flex gap-2 pt-1">
      <SkeletonBlock className="h-6 w-16 rounded-full" />
      <SkeletonBlock className="h-6 w-16 rounded-full" />
      <SkeletonBlock className="h-6 w-14 rounded-full" />
    </div>
  </div>
);

export const SkeletonHero = ({ className = '' }) => (
  <div
    aria-hidden="true"
    className={`container py-20 md:py-28 space-y-8 ${className}`}
  >
    <SkeletonBlock className="h-4 w-40" />
    <div className="space-y-4 max-w-3xl">
      <SkeletonBlock className="h-12 sm:h-16 w-4/5" />
      <SkeletonBlock className="h-12 sm:h-16 w-3/5" />
    </div>
    <div className="space-y-2.5 max-w-xl">
      <SkeletonBlock className="h-4 w-full" />
      <SkeletonBlock className="h-4 w-4/5" />
    </div>
    <div className="flex gap-3 pt-2">
      <SkeletonBlock className="h-11 w-36 rounded-lg" />
      <SkeletonBlock className="h-11 w-32 rounded-lg" />
    </div>
  </div>
);

export default SkeletonBlock;
