import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { cardHover, fadeUp, staggerAfter, viewportOnce } from '../lib/motion';
import { getProjectDetails, getProjectStack } from '../lib/projects';
import ProjectModal from './ProjectModal';
import ProjectStack from './ProjectStack';

function ProjectCard({ repo, reduce, onOpen }) {
  const details = getProjectDetails(repo.name);
  const stack = getProjectStack(repo.name);

  return (
    <motion.article
      variants={reduce ? undefined : { ...fadeUp, ...cardHover }}
      whileHover={reduce ? undefined : 'hover'}
      className="group relative flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-line bg-surface p-6 transition-all duration-500 hover:border-accent/40"
      onClick={() => onOpen(repo)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onOpen(repo);
        }
      }}
      role="button"
      tabIndex={0}
      aria-label={`View details for ${repo.name}`}
    >
      {/* Decorative gradient background on hover */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_right,var(--accent-soft),transparent_70%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      
      <div className="flex items-center justify-between gap-4">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-line bg-surface-2 transition-colors group-hover:border-accent/30 group-hover:bg-accent-soft/30">
          <svg className="h-5 w-5 text-muted transition-colors group-hover:text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
          </svg>
        </div>
        <div className="flex shrink-0 items-center gap-1.5 rounded-full border border-line bg-surface-2 px-2 py-1 font-mono text-[10px] text-muted">
          <svg className="h-3 w-3 text-sand" aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.2 5.9 20.6l1.4-6.8L2.2 9.1l6.9-.8z" />
          </svg>
          {repo.stars}
        </div>
      </div>

      <div className="mt-5">
        <h3 className="font-display text-lg font-semibold tracking-tight text-ink decoration-accent/30 decoration-2 underline-offset-4 group-hover:underline group-hover:text-accent">
          {repo.name}
        </h3>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">
          {repo.description || 'Architecting automation systems and AI solutions with precision.'}
        </p>
      </div>

      <div className="mt-auto pt-6">
        <ProjectStack items={stack} />
        <div className="mt-6 flex items-center justify-between font-mono text-[11px] font-medium tracking-tight uppercase">
          <span className="flex items-center gap-1 text-accent transition-transform duration-300 group-hover:translate-x-1">
            {details ? 'Case Study' : 'Project Details'}
            <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </span>
          <a
            href={repo.url}
            target="_blank"
            rel="noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="text-muted hover:text-ink"
          >
            GitHub
          </a>
        </div>
      </div>
    </motion.article>
  );
}

function SkeletonCard() {
  return (
    <div className="shimmer rounded-2xl border border-line bg-surface p-5">
      <div className="h-4 w-2/3 rounded bg-surface-2" />
      <div className="mt-3 h-3 w-full rounded bg-surface-2" />
      <div className="mt-2 h-3 w-4/5 rounded bg-surface-2" />
      <div className="mt-5 flex gap-2">
        <div className="h-5 w-16 rounded-full bg-surface-2" />
        <div className="h-5 w-14 rounded-full bg-surface-2" />
      </div>
    </div>
  );
}

export default function Projects({ github, status }) {
  const reduce = useReducedMotion();
  const [activeRepo, setActiveRepo] = useState(null);
  const [isPaused, setIsPaused] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (status !== 'ready' || isPaused || reduce) return;

    const interval = setInterval(() => {
      if (scrollRef.current) {
        const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
        // Agar oxiriga yetsa, boshiga qaytadi
        if (scrollLeft + clientWidth >= scrollWidth - 10) {
          scrollRef.current.scrollTo({ left: 0, behavior: 'smooth' });
        } else {
          scrollRef.current.scrollBy({ left: 300, behavior: 'smooth' });
        }
      }
    }, 4000);

    return () => clearInterval(interval);
  }, [status, isPaused, reduce]);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollTo = direction === 'left' ? scrollLeft - clientWidth : scrollLeft + clientWidth;
      scrollRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  return (
    <section id="projects" className="relative mx-auto max-w-7xl scroll-mt-20 px-5 pb-24">
      <div
        aria-hidden="true"
        className="glow-breathe pointer-events-none absolute -top-16 right-0 -z-10 h-80 w-80 rounded-full bg-accent/10 blur-3xl"
      />
      
      <div className="flex items-end justify-between px-2">
        <div>
          <h2 className="font-display text-2xl font-bold tracking-tight md:text-3xl">Selected projects</h2>
          <p className="mt-1 font-mono text-[10px] uppercase tracking-widest text-muted">
            Live from GitHub • {github?.featured?.length || 0} projects
          </p>
        </div>
        
        <div className="hidden gap-2 md:flex">
          <button
            onClick={() => scroll('left')}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface transition-colors hover:border-accent hover:text-accent"
            aria-label="Previous projects"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            onClick={() => scroll('right')}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface transition-colors hover:border-accent hover:text-accent"
            aria-label="Next projects"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>

      {/* mt-8 o'rniga pt-12 beramiz, shunda hoverda yuqoriga ko'tarilgan karta kesilmaydi */}
      <div
        ref={scrollRef}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        className="no-scrollbar mt-2 flex snap-x snap-mandatory gap-6 overflow-x-auto pt-12 pb-8 outline-none"
        tabIndex={0}
      >
        {status === 'loading' && [1, 2, 3].map((i) => (
          <div key={i} className="w-[85vw] shrink-0 snap-center md:w-[calc(33.333%-16px)] md:snap-start">
            <SkeletonCard />
          </div>
        ))}
        
        {status === 'ready' &&
          github.featured.map((repo) => (
            <div key={repo.name} className="w-[85vw] shrink-0 snap-center md:w-[calc(33.333%-16px)] md:snap-start">
              <ProjectCard repo={repo} reduce={reduce} onOpen={setActiveRepo} />
            </div>
          ))}

        {status === 'ready' && github.featured.length === 0 && (
          <div className="w-full rounded-2xl border border-dashed border-line p-10 text-center">
            <p className="text-sm text-muted">No public projects — check back soon.</p>
          </div>
        )}
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}} />

      {activeRepo && (
        <ProjectModal
          repo={activeRepo}
          details={getProjectDetails(activeRepo.name)}
          onClose={() => setActiveRepo(null)}
        />
      )}
    </section>
  );
}
