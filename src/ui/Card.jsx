export const Card = ({ className = '', ...props }) => (
  <div
    className={`rounded-card border-line bg-raised shadow-panel border ${className}`}
    {...props}
  />
);

export const CardHeader = ({ title, icon, action, description }) => (
  <div className="border-line flex items-start justify-between gap-3 border-b px-4 py-3 md:px-5 md:py-4">
    <div className="min-w-0">
      <h2 className="text-ink flex items-center gap-2 text-sm font-semibold tracking-tight md:text-base">
        {icon}
        {title}
      </h2>
      {description && (
        <p className="text-muted mt-0.5 text-xs">{description}</p>
      )}
    </div>
    {action}
  </div>
);
