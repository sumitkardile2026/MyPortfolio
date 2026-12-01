import { useEffect, useRef } from "react";
import { animate, motion, useInView, useScroll, useTransform } from "framer-motion";
import { GraduationCap, MapPin, Sparkles, Briefcase } from "lucide-react";
import { profile, stats } from "../data";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

function Counter({ value, suffix }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, value, {
      duration: 1.6,
      ease: "easeOut",
      onUpdate: (v) => { if (ref.current) ref.current.textContent = Math.round(v) + suffix; },
    });
    return () => c.stop();
  }, [inView, value, suffix]);
  return <span ref={ref}>0{suffix}</span>;
}

// Words light up one by one as you scroll through the paragraph.
function ScrollText({ text }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
  const words = text.split(" ");
  return (
    <p ref={ref} className="flex flex-wrap font-display text-2xl font-medium leading-snug sm:text-3xl">
      {words.map((w, i) => {
        const start = i / words.length;
        return <Word key={i} progress={scrollYProgress} range={[start, start + 1 / words.length]}>{w}</Word>;
      })}
    </p>
  );
}
function Word({ children, progress, range }) {
  const opacity = useTransform(progress, range, [0.15, 1]);
  return <motion.span style={{ opacity }} className="mr-[0.3em] text-white">{children}</motion.span>;
}

const facts = [
  { Icon: GraduationCap, label: "Education", value: "B.Sc. Computer Science" },
  { Icon: Briefcase, label: "Role", value: profile.role },
  { Icon: MapPin, label: "Based in", value: "Maharashtra, India" },
  { Icon: Sparkles, label: "Focus", value: "Full Stack + AI" },
];

export default function About() {
  return (
    <section id="about" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading index="01" eyebrow="About me" title="Turning ideas into working products." />

        <div className="grid gap-16 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <ScrollText text="I'm a Computer Science graduate who loves building things for the web. I care about clean code, smooth interfaces and solving real problems — whether that's a business website for a local client or a database-driven application." />
            <Reveal delay={0.1}>
              <p className="mt-8 max-w-xl leading-relaxed text-slate-400">
                Right now I'm deepening my skills in AI Full Stack Development at Learn Synaptic, Pune —
                combining modern frontend frameworks with backend logic and AI tools to build smarter applications.
              </p>
            </Reveal>
          </div>

          <div className="grid grid-cols-2 gap-4 self-start">
            {facts.map(({ Icon, label, value }, i) => (
              <Reveal key={label} delay={i * 0.08}>
                <div className="card h-full p-5 transition-colors hover:border-accent/40">
                  <Icon className="mb-4 h-5 w-5 text-accent" />
                  <p className="text-xs uppercase tracking-wider text-slate-500">{label}</p>
                  <p className="mt-1 font-medium text-white">{value}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="mt-20 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.1} className="bg-ink">
              <div className="p-8 text-center">
                <p className="font-display text-5xl font-bold text-gradient">
                  <Counter value={s.value} suffix={s.suffix} />
                </p>
                <p className="mt-2 text-sm text-slate-400">{s.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
