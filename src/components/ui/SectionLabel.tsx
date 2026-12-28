export function SectionLabel({ index, children }: { index: string; children: string }) {
  return (
    <p className="mb-5 flex items-center gap-1 text-sm font-semibold uppercase lg:text-base">
      <span className="mr-2 h-px w-10 bg-red" aria-hidden />
      <span className="text-red">{index} /</span> {children}
    </p>
  );
}
