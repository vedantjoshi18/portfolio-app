import type { Variants, Transition } from "framer-motion";

/**
 * Shared motion vocabulary. Every section uses these primitives so the
 * whole page eases the same way — one voice, not scattered effects.
 */

/** Signature ease — fast attack, long elegant settle (easeOutExpo family). */
export const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const spring: Transition = { type: "spring", stiffness: 260, damping: 32, mass: 0.9 };
export const softSpring: Transition = { type: "spring", stiffness: 120, damping: 22, mass: 1 };

/** Standard scroll-reveal: rises 24px and fades in. */
export const reveal: Variants = {
    hidden: { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

/** Container that staggers its children's `reveal`. */
export const revealStagger = (stagger = 0.08, delay = 0): Variants => ({
    hidden: {},
    show: { transition: { staggerChildren: stagger, delayChildren: delay } },
});

/** Hero-scale entrance for display type: slides up from a masked line. */
export const lineReveal: Variants = {
    hidden: { y: "110%" },
    show: { y: "0%", transition: { duration: 0.9, ease: EASE } },
};

/** Subtle blur-in for cards. */
export const cardIn: Variants = {
    hidden: { opacity: 0, y: 20, filter: "blur(6px)" },
    show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.6, ease: EASE } },
};

export const viewportOnce = { once: true, margin: "-80px" } as const;
