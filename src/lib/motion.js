// Shared Framer Motion variants — keeps timing/easing consistent across the site.
// Each animated section reads useReducedMotion() and skips these when motion is off.

const EASE_OUT = [0.22, 1, 0.36, 1];

// Fade + rise. Used by individual items and as the child variant inside staggers.
export const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE_OUT } },
};

// Panel sliding in from the right (Hero BotDemo).
export const slideInRight = {
  hidden: { opacity: 0, x: 40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: EASE_OUT } },
};

// Orchestrates direct motion children: they animate in sequence.
export const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.05 } },
};

// Har bir seksiya uchun ozgina boshqacha kechikish — reveal'lar bir xil emas,
// "rejissyorlik qilingan" bo'lib tuyuladi.
export const staggerAfter = (delay = 0) => ({
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: delay } },
});

// Navbar bir marta yuqoridan ohista tushadi.
export const fadeDown = {
  hidden: { opacity: 0, y: -12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE_OUT } },
};

// Hover lift for cards (applied via whileHover="hover").
export const cardHover = {
  hover: { y: -6, transition: { type: 'spring', stiffness: 300, damping: 22 } },
};

// Press feedback for buttons (applied via whileTap).
export const tapPress = { scale: 0.96 };

// Tugmalar hover'da bilinar-bilinmas kattalashadi (applied via whileHover).
export const hoverScale = { scale: 1.02 };

// Viewport config for scroll-triggered reveals: fire once, a bit before fully visible.
export const viewportOnce = { once: true, amount: 0.2 };
