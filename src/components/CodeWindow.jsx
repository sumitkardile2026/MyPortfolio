import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { profile } from "../data";

// Each line is a list of [text, colorClass] tokens.
const lines = [
  [["const ", "text-cyan"], ["developer", "text-white"], [" = {", "text-slate-400"]],
  [["  name: ", "text-slate-400"], [`"${profile.name}"`, "text-amber-300"], [",", "text-slate-400"]],
  [["  role: ", "text-slate-400"], [`"${profile.role}"`, "text-amber-300"], [",", "text-slate-400"]],
  [["  location: ", "text-slate-400"], ['"Maharashtra, India"', "text-amber-300"], [",", "text-slate-400"]],
  [["  stack: ", "text-slate-400"], ["[", "text-slate-400"], ['"React"', "text-amber-300"], [", ", "text-slate-400"], ['"Python"', "text-amber-300"], [", ", "text-slate-400"], ['"Java"', "text-amber-300"], ["],", "text-slate-400"]],
  [["  database: ", "text-slate-400"], ['"MySQL"', "text-amber-300"], [",", "text-slate-400"]],
  [["  learning: ", "text-slate-400"], ['"AI Full Stack"', "text-amber-300"], [",", "text-slate-400"]],
  [["  openToWork: ", "text-slate-400"], ["true", "text-violet-400"], [",", "text-slate-400"]],
  [["};", "text-slate-400"]],
  [["", ""]],
  [["developer", "text-white"], [".", "text-slate-400"], ["build", "text-accent"], ["(", "text-slate-400"], ['"something great"', "text-amber-300"], [");", "text-slate-400"]],
];

const totalChars = lines.reduce((n, l) => n + l.reduce((m, [t]) => m + t.length, 0) + 1, 0);

// Animated code editor that "types" out a developer profile.
export default function CodeWindow({ ready }) {
  const [typed, setTyped] = useState(0);

  useEffect(() => {
    if (!ready) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) { setTyped(totalChars); return; }
    const t = setInterval(() => {
      setTyped((v) => {
        if (v >= totalChars) { clearInterval(t); return v; }
        return v + 2;
      });
    }, 22);
    return () => clearInterval(t);
  }, [ready]);

  let budget = typed;
  let cursorLine = 0;

  return (
    <div className="relative overflow-hidden rounded-[2rem] border border-line bg-panel/95 shadow-2xl shadow-black/50 backdrop-blur">
      {/* Title bar */}
      <div className="flex items-center gap-2 border-b border-line px-5 py-4">
        <span className="h-3 w-3 rounded-full bg-rose-500/80" />
        <span className="h-3 w-3 rounded-full bg-amber-400/80" />
        <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
        <span className="ml-3 rounded-md bg-white/5 px-3 py-1 font-mono text-xs text-slate-400">developer.js</span>
      </div>

      {/* Code */}
      <pre className="min-h-[340px] overflow-x-auto px-5 py-5 font-mono text-[13px] leading-7 sm:text-sm">
        {lines.map((tokens, li) => {
          if (budget <= 0) return null;
          cursorLine = li;
          const out = tokens.map(([text, cls], ti) => {
            if (budget <= 0) return null;
            const part = text.slice(0, budget);
            budget -= text.length;
            return <span key={ti} className={cls}>{part}</span>;
          });
          budget -= 1; // newline
          return (
            <div key={li} className="flex">
              <span className="mr-5 w-5 select-none text-right text-slate-600">{li + 1}</span>
              <span className="whitespace-pre">
                {out}
                {li === cursorLine && (budget <= 0 || li === lines.length - 1) && (
                  <motion.span
                    animate={{ opacity: [1, 0, 1] }}
                    transition={{ duration: 1, repeat: Infinity }}
                    className="ml-0.5 inline-block h-4 w-2 translate-y-0.5 bg-accent"
                  />
                )}
              </span>
            </div>
          );
        })}
      </pre>
    </div>
  );
}
