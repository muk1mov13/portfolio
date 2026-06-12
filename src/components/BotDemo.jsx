import { useEffect, useRef, useState } from 'react';
import { config } from '../config';

// Hero'dagi imzo element: botning jonli suhbati o'z-o'zidan "yozilib" boradi.
export default function BotDemo() {
  const [messages, setMessages] = useState([]);
  const [typing, setTyping] = useState(false);
  const timers = useRef([]);
  const chatRef = useRef(null);

  // Balandlik qat'iy — yangi xabar kelganda chat o'zi pastga suriladi,
  // Hero balandligi esa hech qachon o'zgarmaydi.
  useEffect(() => {
    const el = chatRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, typing]);

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) {
      setMessages(config.botDemo);
      return;
    }

    const scheduled = timers.current;
    let delay = 600;
    config.botDemo.forEach((msg) => {
      if (msg.from === 'bot') {
        scheduled.push(setTimeout(() => setTyping(true), delay));
        delay += 1100;
      }
      scheduled.push(
        setTimeout(() => {
          setTyping(false);
          setMessages((prev) => [...prev, msg]);
        }, delay),
      );
      delay += msg.from === 'user' ? 900 : 1400;
    });

    return () => scheduled.forEach(clearTimeout);
  }, []);

  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-surface shadow-2xl shadow-accent/15">
      <div className="flex items-center gap-3 border-b border-line px-4 py-3">
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-accent-soft font-mono text-xs font-medium text-accent">
          AI
        </div>
        <div>
          <p className="text-sm font-medium">Support bot</p>
          <p className="font-mono text-xs text-accent">answers from your documents</p>
        </div>
        {/* "Onlayn" indikatori — imzo elementga jonlilik beradi */}
        <span aria-hidden="true" className="relative ml-auto flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:hidden" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
        </span>
      </div>
      <div
        ref={chatRef}
        aria-hidden="true"
        className="flex h-72 flex-col gap-3 overflow-y-auto overscroll-contain p-4"
      >
        {messages.map((msg, i) => (
          <div
            key={i}
            className={
              msg.from === 'user'
                ? 'message-in ml-auto max-w-[80%] rounded-2xl rounded-br-sm bg-accent px-4 py-2.5 text-sm text-bg'
                : 'message-in mr-auto max-w-[85%] rounded-2xl rounded-bl-sm bg-surface-2 px-4 py-2.5 text-sm text-ink'
            }
          >
            {msg.text}
          </div>
        ))}
        {typing && (
          <div className="message-in mr-auto rounded-2xl rounded-bl-sm bg-surface-2 px-4 py-3">
            <span className="inline-flex gap-1">
              <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-muted [animation-delay:0ms]" />
              <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-muted [animation-delay:150ms]" />
              <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-muted [animation-delay:300ms]" />
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
