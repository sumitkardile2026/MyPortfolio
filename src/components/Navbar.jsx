import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { Menu, X } from "lucide-react";
import { profile } from "../data";

const links = ["Home", "About", "Skills", "Projects", "Journey", "Contact"];

export default function Navbar() {
  const [active, setActive] = useState("home");
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();

  // Hide on scroll down, show on scroll up.
  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(y > prev && y > 200 && !open);
    setScrolled(y > 20);
  });

  // Highlight the section currently in view.
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    links.forEach((l) => {
      const el = document.getElementById(l.toLowerCase());
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  return (
    <motion.header
      animate={{ y: hidden ? "-110%" : 0 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="fixed inset-x-0 top-0 z-50 px-4 pt-4"
    >
      <nav
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-2xl px-5 py-3 transition-all duration-300 ${
          scrolled ? "border border-line bg-ink/70 shadow-2xl shadow-black/40 backdrop-blur-xl" : "border border-transparent"
        }`}
      >
        <a href="#home" className="flex items-center gap-3">
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-gradient-to-br from-accent to-cyan font-display font-bold text-ink">
            {profile.initials}
          </span>
          <span className="font-display font-semibold text-white">{profile.name}</span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {links.map((l) => {
            const id = l.toLowerCase();
            return (
              <li key={l} className="relative">
                <a
                  href={`#${id}`}
                  className={`relative z-10 block px-4 py-2 text-sm transition-colors ${
                    active === id ? "text-white" : "text-slate-400 hover:text-white"
                  }`}
                >
                  {l}
                </a>
                {active === id && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-lg bg-white/[0.06] ring-1 ring-white/10"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </li>
            );
          })}
        </ul>

        <a
          href={profile.resume}
          target="_blank"
          rel="noreferrer"
          className="hidden rounded-lg bg-white px-4 py-2 text-sm font-medium text-ink transition hover:bg-accent hover:text-white md:block"
        >
          Resume
        </a>

        <button onClick={() => setOpen(!open)} className="text-slate-300 md:hidden" aria-label="Toggle menu">
          {open ? <X /> : <Menu />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            className="mx-auto mt-2 max-w-6xl overflow-hidden rounded-2xl border border-line bg-panel/95 p-3 backdrop-blur-xl md:hidden"
          >
            {[...links, "Resume"].map((l, i) => (
              <motion.li key={l} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.04 }}>
                <a
                  href={l === "Resume" ? profile.resume : `#${l.toLowerCase()}`}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-4 py-3 text-slate-300 hover:bg-white/5 hover:text-white"
                >
                  {l}
                </a>
              </motion.li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
