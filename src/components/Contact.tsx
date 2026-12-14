import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Phone } from "lucide-react";
import { FormEvent, useState } from "react";
import { portfolioData } from "../data/portfolioData";
import { useToast } from "../context/ToastContext";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { fadeUp, viewportOnce } from "../utils/motion";
import { SectionHeading } from "./SectionHeading";

interface FormState {
  name: string;
  email: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

function validate(values: FormState): FormErrors {
  const errors: FormErrors = {};
  if (!values.name.trim()) errors.name = "Name is required";
  if (!values.email.trim()) {
    errors.email = "Email is required";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = "Enter a valid email";
  }
  if (!values.message.trim()) errors.message = "Message is required";
  else if (values.message.trim().length < 20) {
    errors.message = "Please write at least 20 characters";
  }
  return errors;
}

export function Contact() {
  const reducedMotion = useReducedMotion();
  const { showToast } = useToast();
  const { contact } = portfolioData;
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors = validate(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const subject = encodeURIComponent(
      `Portfolio contact from ${form.name.trim()}`,
    );
    const body = encodeURIComponent(
      `From: ${form.name.trim()} <${form.email.trim()}>\n\n${form.message.trim()}`,
    );
    window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
    showToast("Opening your mail client…");
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      showToast("Email copied");
    } catch {
      showToast(contact.email);
    }
  };

  return (
    <section className="border-t border-surface-border py-16 dark:border-white/10 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          id="contact"
          label="Contact"
          title="Let’s build something reliable"
          description="Reach out for backend, distributed systems, or full-stack collaboration."
        />

        <motion.div
          className="grid gap-8 lg:grid-cols-2"
          variants={fadeUp}
          initial={reducedMotion ? false : "hidden"}
          whileInView="visible"
          viewport={viewportOnce}
        >
          <div className="space-y-4">
            <a
              href={`mailto:${contact.email}`}
              className="flex items-center gap-3 rounded-xl border border-surface-border bg-surface-card p-4 transition hover:border-accent-teal/40 dark:border-white/10 dark:bg-dark-card"
            >
              <Mail className="h-5 w-5 text-accent-teal dark:text-dark-teal" />
              <span className="font-mono text-sm text-ink-primary dark:text-white">
                {contact.email}
              </span>
            </a>
            <a
              href={`tel:${contact.phone.replace(/\s/g, "")}`}
              className="flex items-center gap-3 rounded-xl border border-surface-border bg-surface-card p-4 transition hover:border-accent-teal/40 dark:border-white/10 dark:bg-dark-card"
            >
              <Phone className="h-5 w-5 text-accent-teal dark:text-dark-teal" />
              <span className="font-mono text-sm text-ink-primary dark:text-white">
                {contact.phone}
              </span>
            </a>
            <div className="flex flex-wrap gap-3">
              <a
                href={contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-surface-border px-4 py-2.5 text-sm font-medium text-ink-primary dark:border-white/10 dark:text-white"
              >
                <Github className="h-4 w-4" />
                Repositories
              </a>
              <a
                href={contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-surface-border px-4 py-2.5 text-sm font-medium text-ink-primary dark:border-white/10 dark:text-white"
              >
                <Linkedin className="h-4 w-4" />
                LinkedIn
              </a>
              <button
                type="button"
                onClick={() => void copyEmail()}
                className="rounded-lg border border-dashed border-surface-border px-4 py-2.5 font-mono text-xs text-ink-secondary dark:border-white/10 dark:text-slate-400"
              >
                Copy email
              </button>
            </div>
          </div>

          <form
            onSubmit={onSubmit}
            className="rounded-2xl border border-surface-border bg-surface-card p-6 dark:border-white/10 dark:bg-dark-card"
            noValidate
          >
            <div className="space-y-4">
              <div>
                <label
                  htmlFor="name"
                  className="block font-mono text-xs text-ink-secondary dark:text-slate-500"
                >
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  value={form.name}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, name: e.target.value }))
                  }
                  className="mt-1 w-full rounded-lg border border-surface-border bg-surface-light px-3 py-2 text-sm text-ink-primary outline-none ring-accent-teal/30 focus:ring-2 dark:border-white/10 dark:bg-dark-bg dark:text-white"
                  autoComplete="name"
                />
                {errors.name && (
                  <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                    {errors.name}
                  </p>
                )}
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="block font-mono text-xs text-ink-secondary dark:text-slate-500"
                >
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, email: e.target.value }))
                  }
                  className="mt-1 w-full rounded-lg border border-surface-border bg-surface-light px-3 py-2 text-sm text-ink-primary outline-none ring-accent-teal/30 focus:ring-2 dark:border-white/10 dark:bg-dark-bg dark:text-white"
                  autoComplete="email"
                />
                {errors.email && (
                  <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                    {errors.email}
                  </p>
                )}
              </div>
              <div>
                <label
                  htmlFor="message"
                  className="block font-mono text-xs text-ink-secondary dark:text-slate-500"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, message: e.target.value }))
                  }
                  className="mt-1 w-full resize-y rounded-lg border border-surface-border bg-surface-light px-3 py-2 text-sm text-ink-primary outline-none ring-accent-teal/30 focus:ring-2 dark:border-white/10 dark:bg-dark-bg dark:text-white"
                />
                {errors.message && (
                  <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                    {errors.message}
                  </p>
                )}
              </div>
            </div>
            <button
              type="submit"
              className="mt-5 w-full rounded-lg bg-accent-teal py-2.5 text-sm font-semibold text-white transition hover:bg-cyan-800 dark:bg-dark-teal dark:text-dark-bg"
            >
              Send message
            </button>
            {submitted && (
              <p className="mt-3 text-center font-mono text-xs text-ink-secondary dark:text-slate-500">
                Prefer direct?{" "}
                <a
                  href={`mailto:${contact.email}`}
                  className="text-accent-teal underline dark:text-dark-teal"
                >
                  {contact.email}
                </a>
              </p>
            )}
          </form>
        </motion.div>
      </div>
    </section>
  );
}