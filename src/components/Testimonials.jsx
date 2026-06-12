import { motion, useReducedMotion } from 'framer-motion';
import { config } from '../config';
import { fadeUp, staggerAfter, viewportOnce } from '../lib/motion';

function QuoteIcon() {
  return (
    <svg
      aria-hidden="true"
      width="28"
      height="28"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="text-accent/40"
    >
      <path d="M4.6 17.2c0-2.9 1.8-5.2 4.6-6.8L8.2 7.4C4.1 9.6 1.6 13.4 1.6 17.8V20h5.4v-2.8H4.6zm11 0c0-2.9 1.8-5.2 4.6-6.8l-1-3c-4.1 2.2-6.6 6-6.6 10.4V20h5.4v-2.8h-2.4z" />
    </svg>
  );
}

function Stars() {
  return (
    <div aria-hidden="true" className="flex gap-0.5 text-sand">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.2 5.9 20.6l1.4-6.8L2.2 9.1l6.9-.8z" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  const reduce = useReducedMotion();
  const container = reduce
    ? {}
    : {
        variants: staggerAfter(0.12),
        initial: 'hidden',
        whileInView: 'visible',
        viewport: viewportOnce,
      };
  const item = reduce ? {} : { variants: fadeUp };

  if (!config.testimonials?.length) return null;

  return (
    <section id="testimonials" className="relative mx-auto max-w-5xl scroll-mt-20 px-5 pb-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-8 -z-10 h-48 w-full max-w-md -translate-x-1/2 rounded-full bg-accent/10 blur-3xl"
      />
      <div className="text-center">
        <p className="font-mono text-xs tracking-wide text-accent">client feedback</p>
        <h2 className="mt-2 font-display text-2xl font-bold tracking-tight md:text-3xl">
          What clients say
        </h2>
      </div>
      <motion.div {...container} className="mt-10 grid gap-5 sm:grid-cols-2">
        {config.testimonials.map((t) => (
          <motion.blockquote
            key={t.author}
            {...item}
            className="group relative overflow-hidden rounded-2xl border border-line bg-surface p-6 shadow-sm transition-[border-color,box-shadow] duration-300 hover:border-accent/50 hover:shadow-[0_12px_40px_-16px_var(--accent)] md:p-7"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full bg-gradient-to-br from-accent/15 to-sand/10 blur-2xl transition-opacity group-hover:opacity-100"
            />
            <div className="relative flex items-start justify-between gap-3">
              <QuoteIcon />
              <Stars />
            </div>
            <p className="relative mt-4 text-pretty text-sm leading-relaxed text-ink md:text-[0.95rem]">
              {t.quote}
            </p>
            <footer className="relative mt-6 flex items-center gap-3 border-t border-line pt-4">
              <div
                aria-hidden="true"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent-soft font-mono text-xs font-medium text-accent"
              >
                {t.author.charAt(0)}
              </div>
              <div className="min-w-0 text-left">
                <cite className="not-italic font-medium text-ink">{t.author}</cite>
                {t.role && <p className="truncate font-mono text-xs text-muted">{t.role}</p>}
              </div>
            </footer>
          </motion.blockquote>
        ))}
      </motion.div>
    </section>
  );
}
