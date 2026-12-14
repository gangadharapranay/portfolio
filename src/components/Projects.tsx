import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, Layers } from "lucide-react";
import { useMemo, useState } from "react";
import { portfolioData, projectFilters } from "../data/portfolioData";
import type { Project, ProjectFilterId } from "../types/portfolio";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { editorialTransition, fadeUp, viewportOnce } from "../utils/motion";
import { ProjectDrawer } from "./ProjectDrawer";
import { SectionHeading } from "./SectionHeading";

export function Projects() {
  const reducedMotion = useReducedMotion();
  const [filter, setFilter] = useState<ProjectFilterId>("all");
  const [selected, setSelected] = useState<Project | null>(null);

  const filtered = useMemo(() => {
    if (filter === "all") return portfolioData.projects;
    return portfolioData.projects.filter((p) =>
      p.filterLabels.includes(filter),
    );
  }, [filter]);

  return (
    <section className="border-t border-surface-border py-16 dark:border-white/10 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          id="projects"
          label="Projects"
          title="Featured systems & case studies"
          description="Filter by domain — each card opens a structured breakdown of pipeline flow, reliability, and engineering trade-offs."
        />

        <div
          className="mb-8 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Project categories"
        >
          {projectFilters.map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(tab.id)}
                className={`rounded-full border px-4 py-2 font-mono text-xs font-medium transition ${
                  active
                    ? "border-accent-teal bg-accent-teal text-white dark:border-dark-teal dark:bg-dark-teal dark:text-dark-bg"
                    : "border-surface-border bg-surface-card text-ink-secondary hover:border-accent-teal/40 dark:border-white/10 dark:bg-dark-card dark:text-slate-400"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <motion.ul
          layout={!reducedMotion}
          className="grid gap-5 sm:grid-cols-2"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.li
                key={project.id}
                layout={!reducedMotion}
                variants={fadeUp}
                initial={reducedMotion ? false : "hidden"}
                animate="visible"
                exit={reducedMotion ? undefined : { opacity: 0, scale: 0.98 }}
                transition={editorialTransition}
                viewport={viewportOnce}
              >
                <article className="card-elevated flex h-full flex-col rounded-2xl p-5 transition hover:-translate-y-0.5 hover:border-accent-teal/30 dark:hover:border-dark-teal/35 sm:p-6">
                  <h3 className="text-lg font-semibold text-ink-primary dark:text-white">
                    {project.title}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-ink-secondary dark:text-slate-500">
                    {project.subtitle}
                  </p>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-secondary dark:text-slate-400">
                    {project.summary}
                  </p>

                  <motion.div
                    className="mt-4 rounded-lg border border-dashed border-surface-border p-3 dark:border-white/10"
                    initial={false}
                    whileHover={reducedMotion ? undefined : { borderColor: "rgba(14, 116, 144, 0.35)" }}
                  >
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-accent-amber dark:text-dark-amber">
                      Challenge → Solution
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary dark:text-slate-400">
                      <span className="text-ink-primary dark:text-slate-300">
                        {project.challenge}
                      </span>{" "}
                      → {project.solution}
                    </p>
                  </motion.div>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md bg-surface-light px-2 py-0.5 font-mono text-[10px] text-ink-secondary dark:bg-dark-bg dark:text-slate-400"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setSelected(project)}
                      className="inline-flex items-center gap-2 rounded-lg bg-ink-primary px-3 py-2 text-xs font-semibold text-white transition hover:bg-slate-800 dark:bg-white dark:text-dark-bg dark:hover:bg-slate-200"
                    >
                      <Layers className="h-3.5 w-3.5" />
                      System Breakdown
                    </button>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-accent-teal hover:underline dark:text-dark-teal"
                    >
                      GitHub
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </article>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </div>

      <ProjectDrawer project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}