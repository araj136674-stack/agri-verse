// Hallmark · motion tokens sourced from tokens.css — do not hand-roll new
// easings/durations in component files. Import from here so the landing
// page's motion vocabulary stays identical to the rest of the app.

// tokens.css: --ease-out: cubic-bezier(0.16, 1, 0.3, 1)
export const easeOut = [0.16, 1, 0.3, 1];
// tokens.css: --ease-in: cubic-bezier(0.7, 0, 0.84, 0)
export const easeIn = [0.7, 0, 0.84, 0];
// tokens.css: --ease-in-out: cubic-bezier(0.87, 0, 0.13, 1)
export const easeInOut = [0.87, 0, 0.13, 1];

// tokens.css durations, converted to seconds for Framer Motion
export const dur = {
  short: 0.22,  // --dur-short
  medium: 0.35, // --dur-medium
  long: 0.5,    // --dur-long
};

// Shared scroll-trigger config: fire once, a little before the element
// is fully in view. Re-firing on every scroll pass reads as noisy rather
// than as a signal, so `once: true` everywhere.
export const viewport = { once: true, margin: '-80px' };

/**
 * Section/element entrance. Full motion = fade + 16px rise, using the
 * locked --ease-out curve. Reduced motion collapses to an opacity-only
 * crossfade at <=150ms, matching the global `prefers-reduced-motion`
 * rule already in index.css — same visual contract, just re-declared
 * for Framer Motion's JS-driven animations (the CSS media query only
 * catches CSS transitions, not motion/react's inline styles).
 */
export function fadeRise(shouldReduceMotion, delay = 0) {
  if (shouldReduceMotion) {
    return {
      hidden: { opacity: 0 },
      visible: { opacity: 1, transition: { duration: 0.15, delay: 0 } },
    };
  }
  return {
    hidden: { opacity: 0, y: 16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: dur.medium, ease: easeOut, delay },
    },
  };
}

/** Stagger wrapper for a group of fadeRise children (bento tiles, nav links). */
export function staggerContainer(shouldReduceMotion, stagger = 0.08) {
  return {
    hidden: {},
    visible: {
      transition: shouldReduceMotion
        ? { staggerChildren: 0 }
        : { staggerChildren: stagger, delayChildren: 0.05 },
    },
  };
}

/** Hover/tap micro-interaction for cards and buttons — transform only, short duration. */
export function liftOnHover(shouldReduceMotion) {
  if (shouldReduceMotion) return {};
  return {
    whileHover: { y: -4, transition: { duration: dur.short, ease: easeOut } },
    whileTap: { y: 0, scale: 0.98, transition: { duration: 0.1, ease: easeOut } },
  };
}

/** Press feedback for buttons only (no lift, just a settle) — CTA voice stays put, doesn't float. */
export function pressOnly(shouldReduceMotion) {
  if (shouldReduceMotion) return {};
  return {
    whileHover: { scale: 1.02, transition: { duration: dur.short, ease: easeOut } },
    whileTap: { scale: 0.97, transition: { duration: 0.1, ease: easeOut } },
  };
}
