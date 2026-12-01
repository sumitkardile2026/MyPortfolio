import { motion } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { profile } from "../data";
import { GithubIcon, LinkedinIcon } from "./Icons";

export default function Footer() {
  return (
    <footer className="relative border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-6 py-10 sm:flex-row">
        <div className="flex items-center gap-3">
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-gradient-to-br from-accent to-cyan font-display font-bold text-ink">{profile.initials}</span>
          <div>
            <p className="font-display font-semibold text-white">{profile.name}</p>
            <p className="text-sm text-slate-500">© {new Date().getFullYear()} · Built with React & Framer Motion</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="rounded-lg p-2 text-slate-400 transition hover:text-white"><GithubIcon /></a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="rounded-lg p-2 text-slate-400 transition hover:text-white"><LinkedinIcon /></a>
          <motion.a
            href="#home"
            whileHover={{ y: -4 }}
            aria-label="Back to top"
            className="ml-2 grid h-10 w-10 place-items-center rounded-xl border border-line text-slate-300 transition-colors hover:border-accent hover:text-white"
          >
            <ArrowUp className="h-4 w-4" />
          </motion.a>
        </div>
      </div>
    </footer>
  );
}
