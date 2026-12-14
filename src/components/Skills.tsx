import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { portfolioData } from "../data/portfolioData";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { fadeUp, viewportOnce } from "../utils/motion";
import { SectionHeading } from "./SectionHeading";

export function Skills() {
  const reducedMotion = useReducedMotion();
  const { skillGroups, education } = portfolioData;

  return (
    <section className="border-t border-surface-border py-16 dark:border-white/10 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          id="skills"
          label="Skills & Education"
          title="Technical depth, grouped clearly"
          description="Backend-first engineering with full-stack delivery, observability, and standards-based integrations."
        />

        <div className="grid gap-5 lg:grid-cols-3">
          <motion.div
            className="lg:col-span-2"
            variants={fadeUp}
            initial={reducedMotion ? false : "hidden"}
            whileInView="visible"
            viewport={viewportOnce}
          >
            <div className="grid gap-4 sm:grid-cols-2">
              {skillGroups.map((group) => (
                <div
                  key={group.title}
                  className="card-elevated rounded-xl p-5"
                >
                  <h3 className="text-sm font-semibold text-ink-primary dark:text-white">
                    {group.title}
                  </h3>
                  <ul className="mt-3 flex flex-wrap gap-1.5">
                    {group.skills.map((skill) => (
                      <li
                        key={skill}
                        className="rounded-md border border-surface-border px-2 py-1 font-mono text-[10px] text-ink-secondary dark:border-white/10 dark:text-slate-400"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.article
            className="card-elevated rounded-2xl p-6"
            variants={fadeUp}
            initial={reducedMotion ? false : "hidden"}
            whileInView="visible"
            viewport={viewportOnce}
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-amber/15 text-accent-amber dark:bg-dark-amber/15 dark:text-dark-amber">
              <GraduationCap className="h-5 w-5" aria-hidden />
            </div>
            <h3 className="mt-4 text-base font-semibold text-ink-primary dark:text-white">
              {education.degree}
            </h3>
            <p className="mt-2 text-sm text-ink-secondary dark:text-slate-400">
              {education.institution}
            </p>
            <p className="mt-3 font-mono text-xs text-ink-secondary dark:text-slate-500">
              {education.period}
            </p>
            <p className="mt-4 inline-flex rounded-lg bg-surface-light px-3 py-2 font-mono text-sm font-semibold text-accent-teal dark:bg-dark-bg dark:text-dark-teal">
              CGPA: {education.cgpa}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-ink-secondary dark:text-slate-400">
              {education.highlight}
            </p>
          </motion.article>
        </div>
      </div>
    </section>
  );
}