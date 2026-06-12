import { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { fadeUp } from '../lib/motion';
import ProjectStack from './ProjectStack';

export default function ProjectModal({ repo, details, onClose }) {
  const reduce = useReducedMotion();
  const closeRef = useRef(null);

  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  const item = reduce ? {} : { variants: fadeUp, initial: 'hidden', animate: 'visible' };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-end justify-center p-4 sm:items-center"
      role="presentation"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-bg/80 backdrop-blur-sm" aria-hidden="true" />
      <motion.div
        {...item}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="relative m-0 max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-line bg-surface p-6 shadow-2xl"
      >
        <div className="flex items-start justify-between gap-3">
          <h3 id="project-modal-title" className="font-mono text-lg font-medium text-ink">
            {repo.name}
          </h3>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-line text-muted transition-colors hover:border-accent hover:text-accent"
          >
            <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>
        {repo.description && (
          <p className="mt-2 text-sm leading-relaxed text-muted">{repo.description}</p>
        )}
        {details?.stack?.length > 0 && (
          <div className="mt-4">
            <p className="font-mono text-xs tracking-wide text-accent">Technologies</p>
            <ProjectStack items={details.stack} className="mt-2" />
          </div>
        )}
        {details ? (
          <dl className="mt-5 space-y-4">
            {[
              ['Problem', details.problem],
              ['Solution', details.solution],
              ['Result', details.result],
            ].map(([label, text]) => (
              <div key={label}>
                <dt className="font-mono text-xs tracking-wide text-accent">{label}</dt>
                <dd className="mt-1 text-sm leading-relaxed text-ink">{text}</dd>
              </div>
            ))}
          </dl>
        ) : (
          <p className="mt-4 text-sm text-muted">
            Detailed case study coming soon — view the source repo for now.
          </p>
        )}
        <div className="mt-6 flex flex-wrap gap-3 border-t border-line pt-4 font-mono text-xs">
          <a
            href={repo.url}
            target="_blank"
            rel="noreferrer"
            className="text-accent transition-opacity hover:opacity-80"
          >
            source →
          </a>
          {repo.homepage && (
            <a
              href={repo.homepage}
              target="_blank"
              rel="noreferrer"
              className="text-muted transition-colors hover:text-accent"
            >
              live demo →
            </a>
          )}
        </div>
      </motion.div>
    </div>
  );
}
