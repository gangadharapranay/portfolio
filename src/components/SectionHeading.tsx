import { motion } from "framer-motion";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { fadeUp, viewportOnce } from "../utils/motion";

interface SectionHeadingProps {
  id?: string;
  label: string;
  title: string;
  description?: string;
}

export function SectionHeading({
  id,
  label,
  title,
  description,
}: SectionHeadingProps) {
  const reducedMotion = useReducedMotion();

  return (
    <motion.header
      id={id}
      className="mb-10 scroll-mt-28 md:mb-12"
      variants={fadeUp}
      initial={reducedMotion ? false : "hidden"}
      whileInView="visible"
      viewport={viewportOnce}
    >
      <p className="mb-2 font-mono text-xs font-medium uppercase tracking-widest text-accent-teal dark:text-dark-teal">
        {label}
      </p>
      <h2 className="text-2xl font-bold tracking-tight text-ink-primary dark:font-semibold dark:text-white sm:text-3xl">
        {title}
      </h2>
      {description && (
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink-secondary dark:text-slate-400">
          {description}
        </p>
      )}
    </motion.header>
  );
}