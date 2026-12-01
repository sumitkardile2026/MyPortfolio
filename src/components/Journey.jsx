import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { journey } from "../data";
import SectionHeading from "./SectionHeading";

export default function Journey() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.75", "end 0.6"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 100, damping: 25 });

  return (
    <section id="journey" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading index="04" eyebrow="Journey" title="Where I've been learning." />

        <div ref={ref} className="relative ml-3 sm:ml-0">
          {/* Track + animated fill line */}
          <div className="absolute left-0 top-0 h-full w-px bg-line sm:left-1/2" />
          <motion.div style={{ scaleY }} className="absolute left-0 top-0 h-full w-px origin-top bg-gradient-to-b from-accent to-cyan sm:left-1/2" />

          <div className="space-y-14">
            {journey.map((j, i) => {
              const right = i % 2 === 1;
              return (
                <div key={j.title} className="relative grid sm:grid-cols-2">
                  <motion.span
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true, margin: "-120px" }}
                    transition={{ type: "spring", stiffness: 300, damping: 18 }}
                    className="absolute left-0 top-2 h-3.5 w-3.5 -translate-x-1/2 rounded-full bg-accent ring-4 ring-accent/20 sm:left-1/2"
                  />
                  <motion.div
                    initial={{ opacity: 0, x: right ? 60 : -60 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                    className={`pl-10 sm:pl-0 ${right ? "sm:col-start-2 sm:pl-14" : "sm:pr-14 sm:text-right"}`}
                  >
                    <p className="font-mono text-sm text-cyan">{j.period}</p>
                    <h3 className="mt-2 font-display text-2xl font-semibold text-white">{j.title}</h3>
                    <p className="mt-1 text-sm text-slate-500">{j.place}</p>
                    <p className="mt-4 leading-relaxed text-slate-400">{j.text}</p>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
