import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { config } from '../config';
import { fadeDown } from '../lib/motion';

function ThemeToggle() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'));

  function toggle() {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle('dark', next);
    localStorage.setItem('theme', next ? 'dark' : 'light');
    const themeColor = document.querySelector('meta[name="theme-color"]');
    if (themeColor) themeColor.setAttribute('content', next ? '#0b0e14' : '#f6f4ee');
  }

  return (
    <button
      onClick={toggle}
      aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
      className="flex h-9 w-9 items-center justify-center rounded-lg border border-line text-muted transition-colors hover:border-accent hover:text-accent"
    >
      {dark ? (
        <svg
          aria-hidden="true"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        >
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4m11.4-11.4 1.4-1.4" />
        </svg>
      ) : (
        <svg
          aria-hidden="true"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z" />
        </svg>
      )}
    </button>
  );
}

export default function Navbar() {
  const reduce = useReducedMotion();
  const entrance = reduce ? {} : { variants: fadeDown, initial: 'hidden', animate: 'visible' };

  return (
    <motion.header
      {...entrance}
      className="sticky top-0 z-50 border-b border-line bg-bg/85 backdrop-blur"
    >
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-5 py-4">
        <a href="#top" className="font-mono text-sm font-medium text-ink">
          <span className="text-accent">&lt;</span>
          {config.name.toLowerCase()}
          <span className="text-accent"> /&gt;</span>
        </a>
        <div className="flex items-center gap-6">
          <a
            href="#projects"
            className="hidden text-sm text-muted transition-colors hover:text-ink sm:block"
          >
            Projects
          </a>
          <a
            href="#services"
            className="hidden text-sm text-muted transition-colors hover:text-ink sm:block"
          >
            Services
          </a>
          <a
            href="#contact"
            className="rounded-lg bg-accent px-4 py-2 text-sm font-medium text-bg transition-opacity hover:opacity-85"
          >
            Hire me
          </a>
          <ThemeToggle />
        </div>
      </nav>
    </motion.header>
  );
}
