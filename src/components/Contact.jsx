import { motion, useReducedMotion } from 'framer-motion';
import { config } from '../config';
import { fadeUp, hoverScale, staggerAfter, tapPress, viewportOnce } from '../lib/motion';
import contactProfile from '../assets/profile_3.png';
import ContactForm from './ContactForm';

export default function Contact() {
  const reduce = useReducedMotion();
  const container = reduce
    ? {}
    : {
        variants: staggerAfter(0.1),
        initial: 'hidden',
        whileInView: 'visible',
        viewport: viewportOnce,
      };
  const item = reduce ? {} : { variants: fadeUp };

  return (
    <section id="contact" className="relative mx-auto max-w-6xl scroll-mt-20 px-5 py-24">
      <div
        aria-hidden="true"
        className="glow-breathe pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[40rem] w-full -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/5 blur-[120px]"
      />

      <div className="grid gap-16 lg:grid-cols-2">
        <div className="flex flex-col gap-10">
          <motion.div {...container}>
            <motion.div {...item} className="inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent-soft px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-accent">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75"></span>
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent"></span>
              </span>
              Available for new projects
            </motion.div>

            <motion.h2 {...item} className="mt-6 text-balance font-display text-4xl font-bold tracking-tight md:text-5xl">
              Let's turn your idea into <span className="text-accent">reality.</span>
            </motion.h2>

            <motion.p {...item} className="mt-6 max-w-md text-pretty text-lg leading-relaxed text-muted">
              Have a question about AI bots or automation? Just want to say hi? I'm always open to discussing new projects and creative ideas.
            </motion.p>

            <motion.div {...item} className="mt-10 space-y-6">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-line bg-surface text-accent">
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-muted">Email me at</p>
                  <a href={config.links.email} className="font-display text-lg font-medium hover:text-accent">
                    {config.links.email.replace('mailto:', '')}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-line bg-surface text-accent">
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-muted">Telegram DM</p>
                  <a href={config.links.telegram} target="_blank" rel="noreferrer" className="font-display text-lg font-medium hover:text-accent">
                    @muk1mov_13
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>

          <motion.div {...item} className="rounded-[2rem] border border-line bg-surface/50 p-6 backdrop-blur-sm md:p-8">
            <ContactForm />
          </motion.div>
        </div>

        <motion.div {...item} className="relative flex items-center justify-center lg:mt-0">
          <div className="relative aspect-square w-full max-w-lg overflow-hidden rounded-[3rem] border border-line bg-surface-2 p-2 shadow-2xl">
            <img 
              src={contactProfile} 
              alt={config.name} 
              className="h-full w-full rounded-[2.5rem] object-cover shadow-inner transition-transform duration-500 hover:scale-105"
            />
            {/* Overlay glow */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg/20 to-transparent" />
          </div>
          
          {/* External decorative elements */}
          <div className="absolute -bottom-10 -right-10 h-40 w-40 rounded-full bg-accent/10 blur-3xl" />
          <div className="absolute -left-10 -top-10 h-40 w-40 rounded-full bg-sand/10 blur-3xl" />
        </motion.div>
      </div>


      <footer className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-line pt-6 sm:flex-row">
        <p className="font-mono text-xs text-muted">
          © {new Date().getFullYear()} {config.name} · Bukhara, Uzbekistan
        </p>
        <div className="flex gap-5 font-mono text-xs">
          <a
            href={config.links.github}
            target="_blank"
            rel="noreferrer"
            className="text-muted transition-colors hover:text-accent"
          >
            github
          </a>
          <a
            href={config.links.upwork}
            target="_blank"
            rel="noreferrer"
            className="text-muted transition-colors hover:text-accent"
          >
            upwork
          </a>
          <a
            href={config.links.telegram}
            target="_blank"
            rel="noreferrer"
            className="text-muted transition-colors hover:text-accent"
          >
            telegram
          </a>
        </div>
      </footer>
    </section>
  );
}
