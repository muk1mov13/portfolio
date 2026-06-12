import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion, animate } from 'framer-motion';
import { config } from '../config';
import { fadeUp, staggerAfter, viewportOnce } from '../lib/motion';

// Counts from 0 up to `value` the first time it scrolls into view.
function CountUp({ value, suffix = '' }) {
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [display, setDisplay] = useState(reduce ? value : 0);

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setDisplay(value);
      return;
    }
    const controls = animate(0, value, {
      duration: 1.2,
      ease: 'easeOut',
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, value, reduce]);

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
}

function Stat({ icon, label, children, reduce }) {
  return (
    <motion.div
      variants={reduce ? undefined : fadeUp}
      className="flex flex-col items-center justify-center px-6 py-4 text-center md:flex-row md:gap-4 md:text-left"
    >
      <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-2xl bg-surface-2 text-accent shadow-sm md:mb-0">
        {icon}
      </div>
      <div>
        <p className="font-display text-2xl font-bold tracking-tight text-ink md:text-3xl">
          {children}
        </p>
        <p className="font-mono text-[10px] uppercase tracking-widest text-muted">
          {label}
        </p>
      </div>
    </motion.div>
  );
}

export default function Stats({ github, status }) {
  const reduce = useReducedMotion();
  const ready = status === 'ready';
  const num = (v, suffix = '') => (ready && typeof v === 'number' ? <CountUp value={v} suffix={suffix} /> : '—');

  const container = reduce
    ? {}
    : {
        variants: staggerAfter(0.05),
        initial: 'hidden',
        whileInView: 'visible',
        viewport: viewportOnce,
      };

  const icons = {
    repos: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
    stars: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.382-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
      </svg>
    ),
    followers: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    ),
    experience: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  };

  return (
    <section className="mx-auto max-w-5xl px-5 pb-24">
      <div className="relative">
        {/* Glow effect */}
        <div className="absolute -inset-1 rounded-[2.5rem] bg-gradient-to-r from-accent/20 to-sand/20 opacity-30 blur-2xl group-hover:opacity-50" />
        
        <motion.div
          {...container}
          className="relative grid grid-cols-2 divide-y divide-line overflow-hidden rounded-[2rem] border border-line bg-surface/80 backdrop-blur-xl md:grid-cols-4 md:divide-x md:divide-y-0"
        >
          <Stat label="Experience" icon={icons.experience} reduce={reduce}>
            {num(config.yearsExperience, '+')}
          </Stat>
          <Stat label="Total Stars" icon={icons.stars} reduce={reduce}>
            {num(github?.totalStars)}
          </Stat>
          <Stat label="Projects" icon={icons.repos} reduce={reduce}>
            {num(github?.publicRepos)}
          </Stat>
          <Stat label="Followers" icon={icons.followers} reduce={reduce}>
            {num(github?.followers)}
          </Stat>
        </motion.div>
      </div>
      {status === 'error' && (
        <p className="mt-4 text-center font-mono text-xs text-muted">
          <span className="mr-1 inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-red-500" />
          GitHub API unavailable — showing cached experience
        </p>
      )}
    </section>
  );
}
