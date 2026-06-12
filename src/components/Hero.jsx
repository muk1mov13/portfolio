import { motion, useReducedMotion } from 'framer-motion';
import { config } from '../config';
import { fadeUp, hoverScale, slideInRight, staggerContainer, tapPress } from '../lib/motion';
import BotDemo from './BotDemo';
import Typewriter from './Typewriter';
import profileImg from '../assets/profile_3.png';

// roleHighlight so'zini accent→sand gradient bilan bo'yaydi; topilmasa — oddiy matn.
function HighlightedRole() {
  const role = config.role.charAt(0).toUpperCase() + config.role.slice(1);
  const hl = config.roleHighlight;
  const i = hl ? role.toLowerCase().indexOf(hl.toLowerCase()) : -1;
  if (i === -1) return role;
  return (
    <>
      {role.slice(0, i)}
      <span className="bg-gradient-to-r from-accent to-sand bg-clip-text text-transparent">
        {role.slice(i, i + hl.length)}
      </span>
      {role.slice(i + hl.length)}
    </>
  );
}

export default function Hero() {
  const reduce = useReducedMotion();
  // When reduced motion is on: no stagger, no slide — render at final state instantly.
  const container = reduce
    ? {}
    : { variants: staggerContainer, initial: 'hidden', animate: 'visible' };
  const item = reduce ? {} : { variants: fadeUp };
  const panel = reduce ? {} : { variants: slideInRight, initial: 'hidden', animate: 'visible' };

  return (
    <section
      id="top"
      className="relative mx-auto grid max-w-5xl items-center gap-10 px-5 pb-16 pt-14 md:grid-cols-2 md:pt-20"
    >
      {!reduce && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 -top-24 -z-10 h-72 w-72 rounded-full bg-accent/20 blur-3xl"
          animate={{ x: [0, 40, 0], y: [0, -24, 0], scale: [1, 1.12, 1] }}
          transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
        />
      )}
      <motion.div {...container}>
        <motion.div {...item} className="flex items-center gap-3">
          <img
            src={profileImg}
            alt={config.name}
            width="44"
            height="44"
            loading="lazy"
            className="h-11 w-11 rounded-full border border-accent/40 object-cover"
          />
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1.5 font-mono text-xs tracking-wide text-muted">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
            available for new projects
          </span>
        </motion.div>
        <motion.h1
          {...item}
          className="mt-5 text-balance font-display text-[clamp(2.5rem,6vw,3.75rem)] font-bold leading-[1.05] tracking-[-0.03em]"
        >
          <HighlightedRole />
        </motion.h1>
        <motion.div {...item}>
          <Typewriter phrases={config.typedRoles} />
        </motion.div>
        <motion.p
          {...item}
          className="mt-5 max-w-md text-pretty text-base leading-relaxed text-muted"
        >
          {config.tagline}
        </motion.p>
        <motion.div {...item} className="mt-8 flex flex-wrap gap-3">
          <motion.a
            href="#projects"
            whileHover={reduce ? undefined : hoverScale}
            whileTap={reduce ? undefined : tapPress}
            className="rounded-lg bg-accent px-5 py-3 text-sm font-medium text-bg transition-shadow hover:shadow-[0_8px_24px_-8px_var(--accent)]"
          >
            View my work
          </motion.a>
          <motion.a
            href={config.links.upwork}
            target="_blank"
            rel="noreferrer"
            whileHover={reduce ? undefined : hoverScale}
            whileTap={reduce ? undefined : tapPress}
            className="rounded-lg border border-line px-5 py-3 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
          >
            Upwork profile
          </motion.a>
        </motion.div>
      </motion.div>

      <motion.div {...panel}>
        <BotDemo />
      </motion.div>
    </section>
  );
}
