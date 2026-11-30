export default function SectionHeading({ number, title }) {
  return (
    <h2 className="flex items-center gap-4 text-2xl md:text-3xl font-bold mb-10 text-(--lightest-slate)">
      <span className="font-mono text-xl text-(--accent)">{number}.</span>
      {title}
      <span className="h-px flex-1 max-w-xs bg-(--light-navy)" />
    </h2>
  );
}