import { motion } from "framer-motion";
import { Copy, Menu, Moon, Sun, X } from "lucide-react";
import { useEffect, useState } from "react";
import { navItems, portfolioData } from "../data/portfolioData";
import { useTheme } from "../context/ThemeContext";
import { useToast } from "../context/ToastContext";

export function Header() {
  const { theme, toggleTheme } = useTheme();
  const { showToast } = useToast();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolioData.contact.email);
      showToast("Email copied to clipboard");
    } catch {
      showToast(portfolioData.contact.email);
    }
  };

  return (
    <motion.header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
        scrolled
          ? "border-surface-border bg-white/85 shadow-sm shadow-slate-900/5 backdrop-blur-md dark:border-white/10 dark:bg-dark-bg/90 dark:shadow-none"
          : "border-transparent bg-transparent"
      }`}
      initial={{ y: -8, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
        <a
          href="#"
          className="font-sans text-lg font-bold tracking-tight text-ink-primary dark:text-white"
        >
          {portfolioData.brand}
        </a>

        <nav
          className="hidden items-center gap-8 md:flex"
          aria-label="Primary"
        >
          {navItems.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className="text-sm font-medium text-ink-secondary transition-colors hover:text-ink-primary dark:text-slate-400 dark:hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex min-w-0 shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={copyEmail}
            className="hidden items-center gap-1.5 rounded-lg border border-surface-border bg-surface-card px-3 py-2 font-mono text-xs text-ink-secondary transition hover:border-accent-teal/40 hover:text-ink-primary dark:border-white/10 dark:bg-dark-card dark:text-slate-400 dark:hover:text-white md:flex"
            aria-label="Copy email address"
          >
            <Copy className="h-3.5 w-3.5 shrink-0" aria-hidden />
            <span className="max-w-[140px] truncate lg:max-w-none">
              {portfolioData.contact.email}
            </span>
          </button>

          <button
            type="button"
            onClick={copyEmail}
            className="flex items-center justify-center rounded-lg border border-surface-border bg-surface-card p-2 text-ink-secondary transition hover:border-accent-teal/40 hover:text-ink-primary md:hidden dark:border-white/10 dark:bg-dark-card dark:text-slate-400 dark:hover:text-white"
            aria-label="Copy email address"
          >
            <Copy className="h-4 w-4" aria-hidden />
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            className="rounded-lg border border-surface-border bg-surface-card p-2 text-ink-secondary transition hover:text-ink-primary dark:border-white/10 dark:bg-dark-card dark:text-slate-400 dark:hover:text-white"
            aria-label={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
          >
            {theme === "light" ? (
              <Moon className="h-4 w-4" aria-hidden />
            ) : (
              <Sun className="h-4 w-4" aria-hidden />
            )}
          </button>

          <button
            type="button"
            className="rounded-lg border border-surface-border bg-surface-card p-2 md:hidden dark:border-white/10 dark:bg-dark-card"
            onClick={() => setMobileOpen((o) => !o)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            {mobileOpen ? (
              <X className="h-5 w-5 text-ink-primary dark:text-white" />
            ) : (
              <Menu className="h-5 w-5 text-ink-primary dark:text-white" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          className="border-t border-surface-border bg-surface-light px-4 py-4 md:hidden dark:border-white/10 dark:bg-dark-bg"
          aria-label="Mobile"
        >
          <ul className="flex flex-col gap-3">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={item.href}
                  className="block py-1 text-sm font-medium text-ink-primary dark:text-white"
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li className="pt-1">
              <button
                type="button"
                onClick={() => {
                  void copyEmail();
                  setMobileOpen(false);
                }}
                className="flex w-full min-w-0 items-center gap-2 rounded-lg border border-surface-border bg-surface-card px-3 py-2.5 font-mono text-xs text-ink-secondary transition hover:border-accent-teal/40 dark:border-white/10 dark:bg-dark-card dark:text-slate-400"
              >
                <Copy className="h-3.5 w-3.5 shrink-0 text-accent-teal dark:text-dark-teal" aria-hidden />
                <span className="truncate">{portfolioData.contact.email}</span>
              </button>
            </li>
          </ul>
        </nav>
      )}
    </motion.header>
  );
}