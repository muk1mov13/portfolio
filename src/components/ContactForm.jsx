import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { config } from '../config';
import { fadeUp, tapPress } from '../lib/motion';

export default function ContactForm() {
  const reduce = useReducedMotion();
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error
  const accessKey = config.contactForm?.accessKey || import.meta.env.VITE_CONTACT_FORM_KEY;

  async function handleSubmit(e) {
    e.preventDefault();
    if (!accessKey) return;

    const form = e.target;
    const data = Object.fromEntries(new FormData(form));
    setStatus('sending');

    try {
      const res = await fetch(config.contactForm.endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `Portfolio inquiry from ${data.name}`,
          ...data,
        }),
      });
      if (!res.ok) throw new Error('submit failed');
      form.reset();
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  }

  // accessKey bo'lmasa ham dizaynni ko'rish uchun formani ko'rsataveramiz.
  // if (!accessKey) return null;

  return (
    <motion.form
      variants={reduce ? undefined : fadeUp}
      onSubmit={handleSubmit}
      className="space-y-6"
    >
      <div className="grid gap-6 md:grid-cols-2">
        <div className="relative">
          <label htmlFor="contact-name" className="mb-2 block font-mono text-[10px] font-bold uppercase tracking-widest text-muted">
            Full Name
          </label>
          <input
            id="contact-name"
            name="name"
            required
            placeholder="John Doe"
            autoComplete="name"
            className="w-full rounded-2xl border border-line bg-surface-2/50 px-4 py-3 text-sm text-ink outline-none transition-all focus:border-accent/50 focus:bg-surface focus:ring-4 focus:ring-accent/5"
          />
        </div>
        <div className="relative">
          <label htmlFor="contact-email" className="mb-2 block font-mono text-[10px] font-bold uppercase tracking-widest text-muted">
            Email Address
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            placeholder="john@example.com"
            autoComplete="email"
            className="w-full rounded-2xl border border-line bg-surface-2/50 px-4 py-3 text-sm text-ink outline-none transition-all focus:border-accent/50 focus:bg-surface focus:ring-4 focus:ring-accent/5"
          />
        </div>
      </div>
      <div className="relative">
        <label htmlFor="contact-message" className="mb-2 block font-mono text-[10px] font-bold uppercase tracking-widest text-muted">
          Your Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={5}
          placeholder="I'd like to talk about..."
          className="w-full resize-none rounded-2xl border border-line bg-surface-2/50 px-4 py-3 text-sm text-ink outline-none transition-all focus:border-accent/50 focus:bg-surface focus:ring-4 focus:ring-accent/5"
        />
      </div>
      
      <motion.button
        type="submit"
        disabled={status === 'sending'}
        whileTap={reduce ? undefined : tapPress}
        className="group relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-2xl bg-ink px-6 py-4 text-sm font-bold text-bg transition-all hover:bg-accent disabled:opacity-60"
      >
        <span className="relative z-10">
          {status === 'sending' ? 'Sending Request...' : 'Send Message'}
        </span>
        {status !== 'sending' && (
          <svg className="relative z-10 h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        )}
      </motion.button>

      {status === 'sent' && (
        <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="text-center font-mono text-xs text-accent">
          ✓ Message received! I'll get back to you shortly.
        </motion.p>
      )}
      {status === 'error' && (
        <p className="text-center font-mono text-xs text-red-500">
          ✕ Something went wrong. Please try Telegram.
        </p>
      )}
    </motion.form>
  );
}
