import Reveal from "./Reveal";

export default function SectionHeading({ index, eyebrow, title, subtitle }) {
  return (
    <Reveal className="mb-14 max-w-2xl">
      <p className="mb-4 font-mono text-sm text-accent">
        <span className="text-slate-500">{index} /</span> {eyebrow}
      </p>
      <h2 className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">{title}</h2>
      {subtitle && <p className="mt-5 text-lg leading-relaxed text-slate-400">{subtitle}</p>}
    </Reveal>
  );
}
