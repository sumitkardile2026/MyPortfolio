import { motion } from "framer-motion";
import * as Icons from "lucide-react";
import { marquee, skills } from "../data";
import SectionHeading from "./SectionHeading";
import TiltCard from "./TiltCard";

const grid = { hidden: {}, show: { transition: { staggerChildren: 0.12 } } };
const card = { hidden: { opacity: 0, y: 50 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } } };
const chips = { hidden: {}, show: { transition: { staggerChildren: 0.05, delayChildren: 0.3 } } };
const chip = { hidden: { opacity: 0, scale: 0.6 }, show: { opacity: 1, scale: 1, transition: { type: "spring", stiffness: 300, damping: 20 } } };

export default function Skills() {
  return (
    <section id="skills" className="relative overflow-hidden py-28 sm:py-36">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          index="02"
          eyebrow="Skills"
          title="My toolkit."
          subtitle="Technologies I use to design, build and ship applications end to end."
        />

        <motion.div variants={grid} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }} className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((s) => {
            const Icon = Icons[s.icon] ?? Icons.Code2;
            return (
              <motion.div key={s.title} variants={card}>
                <TiltCard className="h-full">
                  <div className="card relative h-full overflow-hidden p-6">
                    <div className="mb-6 grid h-12 w-12 place-items-center rounded-xl bg-accent/10 text-accent ring-1 ring-accent/20">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="mb-5 font-display text-xl font-semibold text-white">{s.title}</h3>
                    <motion.div variants={chips} className="flex flex-wrap gap-2">
                      {s.items.map((it) => (
                        <motion.span key={it} variants={chip} className="rounded-full border border-line bg-white/[0.03] px-3 py-1 text-sm text-slate-300">
                          {it}
                        </motion.span>
                      ))}
                    </motion.div>
                  </div>
                </TiltCard>
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      {/* Infinite marquee */}
      <div className="relative mt-24 -rotate-2 border-y border-line bg-panel/60 py-5 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <div className="flex w-max animate-marquee gap-12 hover:[animation-play-state:paused]">
          {[...marquee, ...marquee].map((t, i) => (
            <span key={i} className="flex items-center gap-12 font-display text-2xl font-semibold text-slate-500 transition-colors hover:text-white">
              {t} <span className="text-accent">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
