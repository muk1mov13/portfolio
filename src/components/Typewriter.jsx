import { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

const TYPE_MS = 70;
const DELETE_MS = 40;
const HOLD_MS = 1600;

// Terminal uslubidagi yozilib-o'chiriluvchi qator. Reduced motion: birinchi matn statik.
export default function Typewriter({ phrases }) {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [len, setLen] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reduce || phrases.length === 0) return;
    const current = phrases[index];
    let t;
    if (!deleting) {
      if (len < current.length) t = setTimeout(() => setLen(len + 1), TYPE_MS);
      else t = setTimeout(() => setDeleting(true), HOLD_MS);
    } else if (len > 0) {
      t = setTimeout(() => setLen(len - 1), DELETE_MS);
    } else {
      setDeleting(false);
      setIndex((index + 1) % phrases.length);
    }
    return () => clearTimeout(t);
  }, [phrases, index, len, deleting, reduce]);

  if (phrases.length === 0) return null;
  const text = reduce ? phrases[0] : phrases[index].slice(0, len);

  return (
    <p className="mt-4 min-h-6 font-mono text-sm tracking-wide text-accent">
      <span aria-hidden="true" className="text-muted">
        &gt;{' '}
      </span>
      <span aria-hidden={reduce ? undefined : true}>{text}</span>
      {!reduce && <span className="sr-only">{phrases[0]}</span>}
      <span aria-hidden="true" className={reduce ? '' : 'animate-pulse'}>
        _
      </span>
    </p>
  );
}
