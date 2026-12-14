import { About } from "./components/About";
import { AppliedAI } from "./components/AppliedAI";
import { Contact } from "./components/Contact";
import { Experience } from "./components/Experience";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Projects } from "./components/Projects";
import { Skills } from "./components/Skills";
import { ThemeProvider } from "./context/ThemeContext";
import { ToastProvider } from "./context/ToastContext";

export default function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <div className="min-h-screen bg-surface-light text-ink-primary antialiased dark:bg-dark-bg dark:text-white">
          <Header />
          <main>
            <Hero />
            <About />
            <Experience />
            <Projects />
            <AppliedAI />
            <Skills />
            <Contact />
          </main>
          <Footer />
        </div>
      </ToastProvider>
    </ThemeProvider>
  );
}