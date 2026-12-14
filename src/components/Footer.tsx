import { portfolioData } from "../data/portfolioData";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-surface-border py-8 dark:border-white/10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 text-center sm:flex-row sm:px-6 sm:text-left">
        <p className="font-mono text-xs text-ink-secondary dark:text-slate-500">
          {portfolioData.contact.email}
        </p>
        <p className="text-xs text-ink-secondary dark:text-slate-500">
          © {year} {portfolioData.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}