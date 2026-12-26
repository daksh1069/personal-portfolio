export function ChartBlock({ title, children }: { title?: string; children: React.ReactNode }) {
  return (
    <div>
      {title ? <h3 className="mb-4 text-sm font-semibold tracking-tight">{title}</h3> : null}
      {children}
    </div>
  );
}
