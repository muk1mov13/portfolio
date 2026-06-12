import { motion, useReducedMotion } from 'framer-motion';
import { config } from '../config';
import { fadeUp, viewportOnce } from '../lib/motion';

// Bitta halqa: chiplar aylana bo'ylab teng taqsimlanadi; halqa aylanadi,
// chip ichidagi matn teskari aylanib doim tik qoladi.
function Ring({ items, radiusVar, duration, reverse }) {
  if (!items.length) return null;
  return (
    <div
      className={`orbit-ring absolute inset-0 ${reverse ? 'orbit-ring-reverse' : ''}`}
      style={{ '--orbit-duration': duration }}
    >
      {items.map((name, i) => {
        const angle = (360 / items.length) * i;
        return (
          <div
            key={name}
            className="absolute left-1/2 top-1/2"
            style={{
              transform: `rotate(${angle}deg) translateX(var(${radiusVar})) rotate(${-angle}deg)`,
            }}
          >
            <span
              className={`orbit-chip ${reverse ? 'orbit-chip-reverse' : ''} block -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full border border-line bg-surface px-3 py-1 font-mono text-xs text-muted shadow-sm`}
              style={{ '--orbit-duration': duration }}
            >
              {name}
            </span>
          </div>
        );
      })}
    </div>
  );
}

export default function TechOrbit() {
  const reduce = useReducedMotion();
  const reveal = reduce
    ? {}
    : { variants: fadeUp, initial: 'hidden', whileInView: 'visible', viewport: viewportOnce };
  const inner = config.techStack.slice(0, 3);
  const middle = config.techStack.slice(3, 6);
  const outer = config.techStack.slice(6);

  return (
    <section className="mx-auto max-w-5xl px-5 py-16 sm:py-24">
      <div>
        <motion.h2
          {...reveal}
          className="text-center font-display text-2xl font-bold tracking-tight"
        >
          Tools I work with
        </motion.h2>
        <motion.div {...reveal} className="mt-8 flex flex-wrap justify-center gap-2 sm:hidden">
          {config.techStack.map((name) => (
            <span
              key={name}
              className="rounded-full border border-line bg-surface px-3 py-1 font-mono text-xs text-muted"
            >
              {name}
            </span>
          ))}
        </motion.div>
        <motion.div
          {...reveal}
          className="orbit-pause relative mx-auto mt-10 hidden aspect-square w-full max-w-[36rem] [--r1:7.5rem] [--r2:12rem] [--r3:16.5rem] sm:block"
        >
          {/* 3 ta orbit chizig'i */}
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 h-[15rem] w-[15rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-line/80"
          />
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 h-[24rem] w-[24rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-line/55"
          />
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 h-[33rem] w-[33rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-line/35"
          />
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            <div
              aria-hidden="true"
              className="glow-breathe absolute -inset-6 rounded-full bg-accent/20 blur-2xl"
            />
            <div className="relative flex h-20 w-20 items-center justify-center rounded-full border border-line bg-surface font-mono text-sm font-medium shadow-xl shadow-accent/15">
              <span className="text-accent">&lt;</span>
              {config.name.toLowerCase()}
              <span className="text-accent">/&gt;</span>
            </div>
          </div>
          <Ring items={inner} radiusVar="--r1" duration="40s" reverse={false} />
          <Ring items={middle} radiusVar="--r2" duration="58s" reverse />
          <Ring items={outer} radiusVar="--r3" duration="76s" reverse={false} />
        </motion.div>
      </div>
    </section>
  );
}
