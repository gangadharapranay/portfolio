import { AnimatePresence, motion } from "framer-motion";
import { Bot, Brain, Search } from "lucide-react";
import { useMemo, useState, type ComponentType } from "react";
import { aiCapabilityTabs, portfolioData } from "../data/portfolioData";
import type { AiCapabilityId, AiCapabilityPillar } from "../types/portfolio";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { editorialTransition, fadeUp, viewportOnce } from "../utils/motion";
import { SectionHeading } from "./SectionHeading";

const pillarIcons: Record<
  AiCapabilityId,
  ComponentType<{ className?: string }>
> = {
  "context-engineering": Brain,
  "rag-search": Search,
  "agents-mcp": Bot,
};

function PillarPanel({ pillar }: { pillar: AiCapabilityPillar }) {
  const reducedMotion = useReducedMotion();
  const Icon = pillarIcons[pillar.id];

  return (
    <motion.div
      key={pillar.id}
      role="tabpanel"
      id={`ai-panel-${pillar.id}`}
      aria-labelledby={`ai-tab-${pillar.id}`}
      className="card-elevated rounded-2xl p-6 sm:p-8"
      initial={reducedMotion ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={reducedMotion ? undefined : { opacity: 0, y: 8 }}
      transition={editorialTransition}
    >
      <div className="border-b border-surface-border pb-6 dark:border-white/10">
        <div className="flex gap-3">
          <div
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent-teal/10 text-accent-teal dark:bg-dark-teal/15 dark:text-dark-teal"
            aria-hidden
          >
            <Icon className="h-5 w-5" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
              <h3 className="text-base font-semibold leading-snug text-ink-primary sm:text-lg dark:text-white">
                {pillar.title}
              </h3>
              <span className="font-mono text-[10px] font-semibold uppercase tracking-widest text-accent-amber dark:text-dark-amber">
                Capability
              </span>
            </div>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-secondary dark:text-slate-400">
              {pillar.summary}
            </p>
          </div>
        </div>
      </div>

      <ul className="mt-6 space-y-5">
        {pillar.topics.map((topic) => (
          <li
            key={topic.title}
            className="rounded-xl border border-surface-border bg-surface-muted p-4 dark:border-white/10 dark:bg-dark-bg/60 sm:p-5"
          >
            <h4 className="text-sm font-semibold text-ink-primary dark:text-white">
              {topic.title}
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-ink-secondary dark:text-slate-400">
              {topic.description}
            </p>
            <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Related technologies">
              {topic.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-md border border-surface-border bg-white px-2 py-0.5 font-mono text-[10px] text-ink-secondary dark:border-white/10 dark:bg-dark-card dark:text-slate-400"
                >
                  {tag}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

export function AppliedAI() {
  const reducedMotion = useReducedMotion();
  const { appliedAi } = portfolioData;
  const [activeId, setActiveId] = useState<AiCapabilityId>(
    appliedAi.pillars[0].id,
  );

  const activePillar = useMemo(
    () => appliedAi.pillars.find((p) => p.id === activeId) ?? appliedAi.pillars[0],
    [activeId, appliedAi.pillars],
  );

  return (
    <section className="border-t border-surface-border py-16 dark:border-white/10 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          id="applied-ai"
          label="Applied AI"
          title={appliedAi.title}
          description={appliedAi.description}
        />

        <motion.div
          variants={fadeUp}
          initial={reducedMotion ? false : "hidden"}
          whileInView="visible"
          viewport={viewportOnce}
        >
          <div
            className="-mx-1 mb-6 flex gap-2 overflow-x-auto px-1 pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            role="tablist"
            aria-label="Applied AI capability areas"
          >
            {aiCapabilityTabs.map((tab) => {
              const selected = activeId === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  id={`ai-tab-${tab.id}`}
                  aria-selected={selected}
                  aria-controls={`ai-panel-${tab.id}`}
                  onClick={() => setActiveId(tab.id)}
                  className={`shrink-0 rounded-full border px-4 py-2 font-mono text-xs font-medium transition ${
                    selected
                      ? "border-accent-teal bg-accent-teal text-white dark:border-dark-teal dark:bg-dark-teal dark:text-dark-bg"
                      : "border-surface-border bg-surface-card text-ink-secondary hover:border-accent-teal/40 dark:border-white/10 dark:bg-dark-card dark:text-slate-400"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <PillarPanel pillar={activePillar} />
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}