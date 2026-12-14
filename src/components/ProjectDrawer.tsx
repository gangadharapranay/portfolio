import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, X } from "lucide-react";
import { useEffect } from "react";
import type { Project } from "../types/portfolio";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { editorialEase, editorialTransition } from "../utils/motion";

interface ProjectDrawerProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectDrawer({ project, onClose }: ProjectDrawerProps) {
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <>
          <motion.button
            type="button"
            className="fixed inset-0 z-[60] bg-ink-primary/40 dark:bg-black/60"
            aria-label="Close project details"
            initial={reducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reducedMotion ? undefined : { opacity: 0 }}
            transition={editorialTransition}
            onClick={onClose}
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-labelledby="drawer-title"
            className={`fixed inset-y-0 right-0 z-[70] flex w-full flex-col border-l border-surface-border bg-surface-card shadow-2xl dark:border-white/10 dark:bg-dark-card ${
              project.screenshots?.length ? "max-w-xl" : "max-w-lg"
            }`}
            initial={reducedMotion ? false : { x: "100%" }}
            animate={{ x: 0 }}
            exit={reducedMotion ? undefined : { x: "100%" }}
            transition={{ duration: 0.4, ease: editorialEase }}
          >
            <div className="flex items-start justify-between gap-4 border-b border-surface-border p-5 dark:border-white/10 sm:p-6">
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-accent-teal dark:text-dark-teal">
                  System breakdown
                </p>
                <h2
                  id="drawer-title"
                  className="mt-1 text-xl font-semibold text-ink-primary dark:text-white"
                >
                  {project.title}
                </h2>
                <p className="mt-1 text-sm text-ink-secondary dark:text-slate-400">
                  {project.subtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg border border-surface-border p-2 text-ink-secondary hover:text-ink-primary dark:border-white/10 dark:hover:text-white"
                aria-label="Close"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 sm:p-6">
              {project.screenshots && project.screenshots.length > 0 && (
                <section className="mb-8">
                  <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-accent-amber dark:text-dark-amber">
                    Product views
                  </h3>
                  <ul className="mt-4 space-y-4">
                    {project.screenshots.map((shot) => (
                      <li key={shot.src}>
                        <figure className="overflow-hidden rounded-xl border border-surface-border dark:border-white/10">
                          <img
                            src={shot.src}
                            alt={shot.alt}
                            className="block w-full bg-surface-muted object-cover object-top dark:bg-dark-bg"
                            loading="lazy"
                            decoding="async"
                          />
                          <figcaption className="border-t border-surface-border px-3 py-2 font-mono text-[10px] text-ink-secondary dark:border-white/10 dark:text-slate-500">
                            {shot.caption}
                          </figcaption>
                        </figure>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              <section className="mb-8">
                <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-accent-amber dark:text-dark-amber">
                  Pipeline flow
                </h3>
                <ol className="mt-4 space-y-3">
                  {project.pipeline.map((step, i) => (
                    <li
                      key={step.step}
                      className="flex gap-3 rounded-lg border border-surface-border p-3 dark:border-white/10"
                    >
                      <span className="font-mono text-sm font-semibold text-accent-teal dark:text-dark-teal">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <p className="text-sm font-medium text-ink-primary dark:text-white">
                          {step.step}
                        </p>
                        <p className="mt-0.5 text-sm text-ink-secondary dark:text-slate-400">
                          {step.detail}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </section>

              <section className="mb-8">
                <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-accent-amber dark:text-dark-amber">
                  Reliability patterns
                </h3>
                <ul className="mt-4 space-y-2">
                  {project.reliability.map((r) => (
                    <li
                      key={r.name}
                      className="text-sm text-ink-secondary dark:text-slate-300"
                    >
                      <span className="font-medium text-ink-primary dark:text-white">
                        {r.name}
                      </span>
                      {" — "}
                      {r.description}
                    </li>
                  ))}
                </ul>
              </section>

              <section>
                <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-accent-amber dark:text-dark-amber">
                  Trade-offs
                </h3>
                <ul className="mt-4 space-y-3">
                  {project.tradeOffs.map((t) => (
                    <li
                      key={t.choice}
                      className="rounded-lg bg-surface-light p-3 text-sm dark:bg-dark-bg"
                    >
                      <p className="font-medium text-ink-primary dark:text-white">
                        {t.choice}
                      </p>
                      <p className="mt-1 text-ink-secondary dark:text-slate-400">
                        {t.rationale}
                      </p>
                    </li>
                  ))}
                </ul>
              </section>
            </div>

            <div className="border-t border-surface-border p-5 dark:border-white/10 sm:p-6">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-accent-teal hover:underline dark:text-dark-teal"
              >
                View on GitHub
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}