import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Copy, Mail, Phone, Send } from "lucide-react";
import { profile } from "../data";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import Magnetic from "./Magnetic";
import { GithubIcon, LinkedinIcon } from "./Icons";

const channels = [
  { Icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}`, copy: true },
  { Icon: Phone, label: "Phone", value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, "")}` },
  { Icon: LinkedinIcon, label: "LinkedIn", value: "Connect with me", href: profile.linkedin },
  { Icon: GithubIcon, label: "GitHub", value: "View my repositories", href: profile.github },
];

function Field({ label, as = "input", ...props }) {
  const Tag = as;
  return (
    <label className="block">
      <span className="mb-2 block text-sm text-slate-400">{label}</span>
      <Tag
        {...props}
        className="w-full rounded-xl border border-line bg-ink/70 px-4 py-3 text-white placeholder-slate-600 outline-none transition focus:border-accent focus:ring-4 focus:ring-accent/15"
      />
    </label>
  );
}

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);

  const update = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  // No backend needed: opens the visitor's email app with the message filled in.
  const submit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio enquiry from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  const copyEmail = async (e) => {
    e.preventDefault();
    try { await navigator.clipboard.writeText(profile.email); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch {}
  };

  return (
    <section id="contact" className="relative overflow-hidden py-28 sm:py-36">
      <div className="absolute left-1/2 top-1/3 h-[500px] w-[700px] -translate-x-1/2 rounded-full bg-accent/10 blur-[140px]" />
      <div className="relative mx-auto max-w-6xl px-6">
        <SectionHeading
          index="05"
          eyebrow="Contact"
          title={<>Let's build something <span className="text-gradient">together.</span></>}
          subtitle="Have an opportunity, a project or just want to connect? My inbox is always open."
        />

        <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr]">
          <div className="space-y-4">
            {channels.map(({ Icon, label, value, href, copy }, i) => (
              <Reveal key={label} delay={i * 0.08}>
                <motion.a
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  whileHover={{ x: 6 }}
                  className="card group flex items-center gap-4 p-4 transition-colors hover:border-accent/50"
                >
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-accent/10 text-accent transition group-hover:bg-accent group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-xs uppercase tracking-wider text-slate-500">{label}</span>
                    <span className="block truncate text-slate-200">{value}</span>
                  </span>
                  {copy && (
                    <button onClick={copyEmail} aria-label="Copy email" className="rounded-lg p-2 text-slate-500 transition hover:bg-white/5 hover:text-white">
                      {copied ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
                    </button>
                  )}
                </motion.a>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.15}>
            <form onSubmit={submit} className="card space-y-5 p-6 sm:p-8">
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Your name" required value={form.name} onChange={update("name")} placeholder="Rahul Patil" />
                <Field label="Your email" type="email" required value={form.email} onChange={update("email")} placeholder="you@example.com" />
              </div>
              <Field label="Message" as="textarea" rows={5} required value={form.message} onChange={update("message")} placeholder="Tell me about your project or opportunity..." />
              <Magnetic strength={0.15}>
                <motion.button
                  type="submit"
                  whileTap={{ scale: 0.97 }}
                  className="relative inline-flex items-center gap-2 overflow-hidden rounded-xl bg-accent px-7 py-3.5 font-medium text-white shadow-lg shadow-accent/30"
                >
                  <AnimatePresence mode="wait" initial={false}>
                    {sent ? (
                      <motion.span key="ok" initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -20, opacity: 0 }} className="flex items-center gap-2">
                        <Check className="h-4 w-4" /> Opening your email app
                      </motion.span>
                    ) : (
                      <motion.span key="send" initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -20, opacity: 0 }} className="flex items-center gap-2">
                        Send message <Send className="h-4 w-4" />
                      </motion.span>
                    )}
                  </AnimatePresence>
                </motion.button>
              </Magnetic>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
