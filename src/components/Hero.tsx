import { motion } from "framer-motion";
import { ArrowDownRight, Github, Linkedin } from "lucide-react";
import { portfolioData } from "../data/portfolioData";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { editorialTransition, fadeUp, viewportOnce } from "../utils/motion";

export function Hero() {
  const reducedMotion = useReducedMotion();
  const { contact, architectureHighlights, metrics } = portfolioData;

  return (
    <section
      className="relative overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-20 dark:bg-transparent"
      aria-labelledby="hero-heading"
    >
      <div className="relative mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-start lg:gap-10">
        <motion.div
          variants={fadeUp}
          initial={reducedMotion ? false : "hidden"}
          animate="visible"
        >
          <span className="inline-flex items-center rounded-full border border-surface-border bg-white px-3 py-1 font-mono text-[11px] font-semibold text-ink-secondary shadow-sm dark:border-white/10 dark:bg-dark-card dark:font-medium dark:text-slate-400 dark:shadow-none sm:text-xs">
            {portfolioData.statusPill}
          </span>

          <h1
            id="hero-heading"
            className="hero-display mt-6 text-[1.75rem] sm:text-4xl lg:text-[2.55rem] dark:sm:text-4xl dark:lg:text-[2.65rem]"
          >
            {portfolioData.headline}
          </h1>

          <p className="mt-5 max-w-xl text-base font-medium leading-[1.65] text-ink-secondary dark:font-normal dark:leading-relaxed dark:text-slate-400 sm:text-lg">
            {portfolioData.subheadline}
          </p>

          <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {metrics.map((m) => (
              <li key={m.label} className="card-elevated rounded-xl p-3">
                <p className="font-mono text-lg font-bold text-accent-teal dark:font-semibold dark:text-dark-teal">
                  {m.value}
                </p>
                <p className="mt-1 text-[11px] font-medium leading-snug text-ink-secondary dark:font-normal dark:text-slate-500 sm:text-xs">
                  {m.label}
                </p>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg bg-accent-teal px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-cyan-800 dark:bg-dark-teal dark:text-dark-bg dark:hover:brightness-110"
            >
              View Architecture & Projects
              <ArrowDownRight className="h-4 w-4" aria-hidden />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center rounded-lg border border-surface-border bg-white px-4 py-2.5 text-sm font-semibold text-ink-primary shadow-sm transition hover:border-accent-teal/50 dark:border-white/15 dark:bg-dark-card dark:text-white dark:shadow-none"
            >
              Get in Touch
            </a>
            <a
              href={contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2.5 text-sm font-semibold text-ink-secondary transition hover:text-ink-primary dark:font-medium dark:text-slate-400 dark:hover:text-white"
              aria-label="GitHub repositories"
            >
              <Github className="h-4 w-4" />
              Repositories
            </a>
            <a
              href={contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2.5 text-sm font-semibold text-ink-secondary transition hover:text-ink-primary dark:font-medium dark:text-slate-400 dark:hover:text-white"
              aria-label="LinkedIn profile"
            >
              <Linkedin className="h-4 w-4" />
              LinkedIn
            </a>
          </div>
        </motion.div>

        <motion.aside
          className="card-elevated rounded-2xl p-6 sm:p-7"
          variants={fadeUp}
          initial={reducedMotion ? false : "hidden"}
          whileInView="visible"
          viewport={viewportOnce}
          transition={{ ...editorialTransition, delay: 0.08 }}
        >
          <p className="font-mono text-xs font-medium uppercase tracking-widest text-accent-amber dark:text-dark-amber">
            System highlights
          </p>
          <p className="mt-2 text-sm text-ink-secondary dark:text-slate-400">
            Core patterns across production services and portfolio systems.
          </p>
          <ul className="mt-6 space-y-4">
            {architectureHighlights.map((item) => (
              <li
                key={item.title}
                className="rounded-xl border border-slate-200/90 bg-surface-muted p-4 transition hover:border-accent-teal/40 dark:border-white/8 dark:bg-transparent dark:hover:border-dark-teal/40"
              >
                <motion.div
                  className="flex items-start justify-between gap-3"
                  whileHover={reducedMotion ? undefined : { y: -2 }}
                  transition={editorialTransition}
                >
                  <div>
                    <h3 className="text-sm font-semibold text-ink-primary dark:text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary dark:text-slate-400">
                      {item.description}
                    </p>
                  </div>
                  <span className="shrink-0 rounded-md bg-white px-2 py-1 font-mono text-[10px] font-semibold text-accent-teal shadow-sm dark:bg-dark-bg dark:font-medium dark:text-dark-teal dark:shadow-none">
                    {item.tag}
                  </span>
                </motion.div>
              </li>
            ))}
          </ul>
        </motion.aside>
      </div>
    </section>
  );
}