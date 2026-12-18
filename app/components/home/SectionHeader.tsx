export function SectionHeader({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="mb-10">
      <div className="flex items-center gap-4">
        <h2 className="text-2xl font-bold text-text-main shrink-0">{title}</h2>
        <div className="h-px grow bg-border-subtle" />
      </div>
      {subtitle && (
        <p className="mt-2 text-sm text-text-sub">{subtitle}</p>
      )}
    </div>
  );
}
