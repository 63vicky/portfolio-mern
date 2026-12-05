const LoadingSpinner = ({ label = 'Loading', fullScreen = false }) => {
  return (
    <div
      role="status"
      aria-live="polite"
      className={`flex flex-col items-center justify-center gap-3 ${
        fullScreen ? 'min-h-[60vh]' : 'py-16'
      }`}
    >
      <div className="relative h-9 w-9">
        <span className="absolute inset-0 rounded-full border-2 border-line" />
        <span className="absolute inset-0 rounded-full border-2 border-transparent border-t-accent animate-spin" />
      </div>
      <span className="font-mono text-xs uppercase tracking-[0.2em] text-ink-muted">
        {label}
      </span>
    </div>
  );
};

export default LoadingSpinner;
