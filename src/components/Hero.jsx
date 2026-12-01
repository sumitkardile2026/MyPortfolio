import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight, MapPin } from "lucide-react";
import { profile } from "../data";
import Magnetic from "./Magnetic";
import { GithubIcon, LinkedinIcon } from "./Icons";
import CodeWindow from "./CodeWindow";

const ease = [0.22, 1, 0.36, 1];

function RotatingRole() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % profile.roles.length), 2600);
    return () => clearInterval(t);
  }, []);
  return (
    <span className="relative inline-flex h-[1.3em] overflow-hidden align-bottom">
      <AnimatePresence mode="wait">
        <motion.span
          key={profile.roles[i]}
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.5, ease }}
          className="text-gradient whitespace-nowrap"
        >
          {profile.roles[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export default function Hero({ ready }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yText = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const yImg = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const words = profile.name.split(" ");
  const show = ready ? "show" : "hidden";
  const container = { hidden: {}, show: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } } };
  const item = { hidden: { y: 30, opacity: 0 }, show: { y: 0, opacity: 1, transition: { duration: 0.8, ease } } };

  return (
    <section id="home" ref={ref} className="relative flex min-h-screen items-center overflow-hidden pt-28">
      {/* Background */}
      <div className="grid-bg absolute inset-0" />
      <div className="absolute -left-40 top-20 h-[420px] w-[420px] animate-blob rounded-full bg-accent/20 blur-[110px]" />
      <div className="absolute -right-20 bottom-10 h-[380px] w-[380px] animate-blob rounded-full bg-cyan/10 blur-[110px] [animation-delay:-7s]" />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-14 px-6 lg:grid-cols-[1.25fr_1fr]">
        <motion.div style={{ y: yText, opacity: fade }} variants={container} initial="hidden" animate={show}>
          <motion.div variants={item} className="mb-8 inline-flex items-center gap-2 rounded-full border border-line bg-panel/70 px-4 py-1.5 text-sm text-slate-300 backdrop-blur">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Open to opportunities
          </motion.div>

          <h1 className="font-display text-5xl font-bold leading-[1.05] tracking-tight text-white sm:text-7xl">
            {words.map((w, wi) => (
              <span key={wi} className="mr-4 inline-block overflow-hidden pb-2">
                <motion.span
                  className="inline-block"
                  variants={{ hidden: { y: "110%" }, show: { y: 0, transition: { duration: 0.9, ease, delay: 0.15 + wi * 0.12 } } }}
                >
                  {w}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p variants={item} className="mt-5 font-display text-2xl font-medium text-slate-300 sm:text-3xl">
            <RotatingRole />
          </motion.p>

          <motion.p variants={item} className="mt-7 max-w-xl text-lg leading-relaxed text-slate-400">
            {profile.intro}
          </motion.p>

          <motion.div variants={item} className="mt-10 flex flex-wrap items-center gap-4">
            <Magnetic>
              <a href="#projects" className="group inline-flex items-center gap-2 rounded-xl bg-accent px-6 py-3.5 font-medium text-white shadow-lg shadow-accent/30 transition hover:shadow-accent/50">
                View my work
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </Magnetic>
            <Magnetic>
              <a href={profile.resume} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-line bg-panel/60 px-6 py-3.5 font-medium text-slate-200 backdrop-blur transition hover:border-accent/60 hover:text-white">
                Download resume
              </a>
            </Magnetic>
            <div className="flex items-center gap-2 pl-1">
              {[{ href: profile.github, Icon: GithubIcon, label: "GitHub" }, { href: profile.linkedin, Icon: LinkedinIcon, label: "LinkedIn" }].map(({ href, Icon, label }) => (
                <Magnetic key={label} strength={0.5}>
                  <a href={href} target="_blank" rel="noreferrer" aria-label={label} className="grid h-12 w-12 place-items-center rounded-xl border border-line text-slate-400 transition hover:border-accent/60 hover:text-white">
                    <Icon />
                  </a>
                </Magnetic>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* Animated code editor */}
        <motion.div
          style={{ y: yImg }}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={ready ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1.1, ease, delay: 0.4 }}
          className="relative mx-auto w-full max-w-md"
        >
          <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-accent/40 via-transparent to-cyan/30 blur-2xl" />
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            className="absolute -inset-[2px] rounded-[2rem] bg-[conic-gradient(from_0deg,#4f8cff,transparent_30%,#38e1d6_60%,transparent_80%,#4f8cff)] opacity-60"
          />
          <CodeWindow ready={ready} />

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={ready ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 1.1, duration: 0.7, ease }}
            className="card absolute -left-8 -top-6 hidden px-4 py-3 text-sm sm:block"
          >
            <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }} className="flex items-center gap-2 text-slate-200">
              <MapPin className="h-4 w-4 text-cyan" /> {profile.location}
            </motion.div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={ready ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 1.3, duration: 0.7, ease }}
            className="card absolute -right-6 bottom-20 hidden px-4 py-3 sm:block"
          >
            <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }} className="flex items-center gap-3">
              <span className="text-2xl">⚛️</span>
              <div>
                <p className="text-xs text-slate-500">Building with</p>
                <p className="text-sm font-medium text-white">React + AI</p>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        style={{ opacity: fade }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-xs uppercase tracking-[0.3em] text-slate-500 md:flex"
      >
        Scroll
        <motion.span animate={{ y: [0, 8, 0] }} transition={{ duration: 1.6, repeat: Infinity }}>
          <ArrowDown className="h-4 w-4" />
        </motion.span>
      </motion.a>
    </section>
  );
}
