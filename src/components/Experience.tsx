import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";
import { portfolioData } from "../data/portfolioData";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { fadeUp, viewportOnce } from "../utils/motion";
import { SectionHeading } from "./SectionHeading";

export function Experience() {
  const reducedMotion = useReducedMotion();
  const [job] = portfolioData.experience;

  return (
    <section className="border-t border-surface-border py-16 dark:border-white/10 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          id="experience"
          label="Experience"
          title="Production impact at scale"
          description="Hands-on ownership of microservices, payments, messaging standards, and delivery pipelines."
        />

        <motion.article
          className="card-elevated rounded-2xl p-6 sm:p-8"
          variants={fadeUp}
          initial={reducedMotion ? false : "hidden"}
          whileInView="visible"
          viewport={viewportOnce}
        >
          <div className="flex flex-col gap-4 border-b border-surface-border pb-6 dark:border-white/10 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex gap-3">
              <div
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent-teal/10 text-accent-teal dark:bg-dark-teal/15 dark:text-dark-teal"
                aria-hidden
              >
                <Briefcase className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-ink-primary dark:text-white">
                  {job.role}
                </h3>
                <p className="mt-0.5 text-sm text-ink-secondary dark:text-slate-400">
                  {job.company} · {job.location}
                </p>
              </div>
            </div>
            <p className="font-mono text-xs font-medium text-accent-amber dark:text-dark-amber sm:text-sm">
              {job.period}
            </p>
          </div>

          <ul className="mt-6 space-y-4">
            {job.bullets.map((bullet) => (
              <li
                key={bullet.text}
                className="flex gap-3 text-sm leading-relaxed text-ink-secondary dark:text-slate-300"
              >
                <span
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-teal dark:bg-dark-teal"
                  aria-hidden
                />
                <span>
                  {bullet.text}
                  {bullet.metrics && bullet.metrics.length > 0 && (
                    <span className="mt-2 flex flex-wrap gap-2">
                      {bullet.metrics.map((m) => (
                        <span
                          key={m}
                          className="inline-flex rounded-md bg-surface-light px-2 py-0.5 font-mono text-[11px] font-semibold text-accent-teal dark:bg-dark-bg dark:text-dark-teal"
                        >
                          {m}
                        </span>
                      ))}
                    </span>
                  )}
                </span>
              </li>
            ))}
          </ul>
        </motion.article>
      </div>
    </section>
  );
}