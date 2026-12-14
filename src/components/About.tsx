import { motion } from "framer-motion";
import { portfolioData } from "../data/portfolioData";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { fadeUp, viewportOnce } from "../utils/motion";
import { SectionHeading } from "./SectionHeading";

export function About() {
  const reducedMotion = useReducedMotion();

  return (
    <section className="border-t border-surface-border py-16 dark:border-white/10 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          id="about"
          label="About"
          title={portfolioData.name}
          description={portfolioData.about}
        />
        <motion.div
          className="grid gap-4 sm:grid-cols-3"
          variants={fadeUp}
          initial={reducedMotion ? false : "hidden"}
          whileInView="visible"
          viewport={viewportOnce}
        >
          {[
            {
              title: "Focus",
              body: "Distributed backends, event pipelines, and UIs that reflect real API contracts.",
            },
            {
              title: "Approach",
              body: "Measure first — latency, throughput, deployment cadence — then design for failure modes.",
            },
            {
              title: "Stack bias",
              body: "Java/Spring Boot at the core; React + Redux when the product needs a crisp surface.",
            },
          ].map((card) => (
            <article
              key={card.title}
              className="card-elevated rounded-xl p-5 transition hover:-translate-y-0.5 hover:border-accent-teal/25 dark:hover:border-dark-teal/30"
            >
              <h3 className="text-sm font-semibold text-ink-primary dark:text-white">
                {card.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-secondary dark:text-slate-400">
                {card.body}
              </p>
            </article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}