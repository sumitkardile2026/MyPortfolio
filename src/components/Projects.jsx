import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { projects } from "../data";
import SectionHeading from "./SectionHeading";
import TiltCard from "./TiltCard";
import { GithubIcon } from "./Icons";

export default function Projects() {
  return (
    <section id="projects" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          index="03"
          eyebrow="Selected work"
          title="Projects I've built."
          subtitle="A mix of client work, full stack applications and UI practice."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 70, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.8, delay: (i % 2) * 0.12, ease: [0.22, 1, 0.36, 1] }}
            >
              <TiltCard className="h-full">
                <article className="card relative flex h-full flex-col overflow-hidden">
                  {/* Visual header */}
                  <div className="relative h-52 overflow-hidden border-b border-line">
                    <div className={`absolute inset-0 bg-gradient-to-br ${p.gradient}`} />
                    <div className="grid-bg absolute inset-0 opacity-60" />
                    <motion.span
                      className="absolute -bottom-6 right-4 select-none font-display text-[9rem] font-bold leading-none text-white/[0.06]"
                      whileHover={{ scale: 1.05 }}
                    >
                      0{i + 1}
                    </motion.span>
                    <div className="absolute left-6 top-6 rounded-full border border-white/15 bg-ink/50 px-3 py-1 font-mono text-xs text-slate-200 backdrop-blur">
                      {p.tag}
                    </div>
                    <h3 className="absolute bottom-6 left-6 max-w-[75%] font-display text-2xl font-bold text-white transition-transform duration-500 group-hover:-translate-y-1 sm:text-3xl">
                      {p.title}
                    </h3>
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <p className="mb-6 leading-relaxed text-slate-400">{p.description}</p>
                    <div className="mb-6 flex flex-wrap gap-2">
                      {p.tech.map((t) => (
                        <span key={t} className="rounded-md bg-accent/10 px-2.5 py-1 font-mono text-xs text-accent">{t}</span>
                      ))}
                    </div>
                    <div className="relative z-20 mt-auto flex gap-3">
                      {p.github && (
                        <a href={p.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-lg border border-line px-4 py-2 text-sm text-slate-200 transition hover:border-accent/60 hover:text-white">
                          <GithubIcon className="h-4 w-4" /> Code
                        </a>
                      )}
                      {p.live && (
                        <a href={p.live} target="_blank" rel="noreferrer" className="group/btn inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white transition hover:bg-accent/90">
                          Live demo <ArrowUpRight className="h-4 w-4 transition-transform group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" />
                        </a>
                      )}
                      {!p.github && !p.live && <span className="font-mono text-xs text-slate-500">// links coming soon</span>}
                    </div>
                  </div>
                </article>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
