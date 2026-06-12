import { motion, useReducedMotion } from 'framer-motion';
import { config } from '../config';
import { cardHover, fadeUp, staggerAfter, viewportOnce } from '../lib/motion';

const icons = {
  bot: (
    <svg
      aria-hidden="true"
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="4" y="8" width="16" height="11" rx="3" />
      <path d="M12 8V5m0 0a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z" />
      <circle cx="9" cy="13" r="1" fill="currentColor" stroke="none" />
      <circle cx="15" cy="13" r="1" fill="currentColor" stroke="none" />
    </svg>
  ),
  automation: (
    <svg
      aria-hidden="true"
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M13 3 4 14h6l-1 7 9-11h-6l1-7z" />
    </svg>
  ),
  app: (
    <svg
      aria-hidden="true"
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="7" y="2" width="10" height="20" rx="2.5" />
      <path d="M11 18.5h2" />
    </svg>
  ),
};

export default function Services() {
  const reduce = useReducedMotion();
  const container = reduce
    ? {}
    : {
        variants: staggerAfter(0.15),
        initial: 'hidden',
        whileInView: 'visible',
        viewport: viewportOnce,
      };

  return (
    <section
      id="services"
      className="relative scroll-mt-20 overflow-hidden border-y border-line bg-surface-2/30 py-24"
    >
      <div
        aria-hidden="true"
        className="glow-breathe pointer-events-none absolute -left-20 top-1/4 -z-10 h-[30rem] w-[30rem] rounded-full bg-accent/5 blur-[120px]"
      />
      
      <div className="mx-auto max-w-6xl px-5">
        <div className="mb-12 max-w-2xl">
          <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl">Expertise & Services</h2>
          <p className="mt-4 text-pretty text-base text-muted">
            I specialize in bridging the gap between complex AI capabilities and practical, automated business workflows.
          </p>
        </div>

        <motion.div {...container} className="grid gap-6 md:grid-cols-3">
          {config.services.map((service, idx) => (
            <motion.div
              key={service.title}
              variants={reduce ? undefined : { ...fadeUp, ...cardHover }}
              whileHover={reduce ? undefined : 'hover'}
              className="relative flex flex-col items-start overflow-hidden rounded-3xl border border-line bg-surface p-8 shadow-sm transition-all duration-300 hover:border-accent/30 hover:shadow-xl hover:shadow-accent/5"
            >
              {/* Index number/tag */}
              <span className="absolute right-6 top-6 font-mono text-[10px] uppercase tracking-widest text-muted/40">
                0{idx + 1}
              </span>

              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-surface-2 text-accent ring-1 ring-line transition-all group-hover:scale-110 group-hover:bg-accent-soft group-hover:ring-accent/20">
                {icons[service.icon]}
              </div>

              <h3 className="mt-8 font-display text-xl font-bold tracking-tight">{service.title}</h3>
              
              <div className="mt-4 h-0.5 w-8 bg-accent/20 transition-all group-hover:w-16 group-hover:bg-accent" />

              <p className="mt-4 flex-1 text-sm leading-relaxed text-muted">
                {service.description}
              </p>

              <div className="mt-8 flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-widest text-accent opacity-0 transition-opacity group-hover:opacity-100">
                Inquire now
                <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
