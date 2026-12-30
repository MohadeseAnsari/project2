import type { Transition, Variants } from "motion/react";

/** Mirrors docs/phase-0/design-tokens.json → motion */
export const DURATION = {
  instant: 0.09,
  fast: 0.14,
  base: 0.2,
  moderate: 0.28,
  slow: 0.42,
  scene: 0.7,
  cinematic: 1.8,
} as const;

export const EASE = {
  standard: [0.2, 0, 0, 1],
  enter: [0.22, 1, 0.36, 1],
  exit: [0.4, 0, 1, 1],
} as const;

export const SPRING_UI: Transition = { type: "spring", stiffness: 320, damping: 34, mass: 0.8 };
export const SPRING_PANEL: Transition = { type: "spring", stiffness: 260, damping: 32, mass: 0.9 };

export const TRANSITION_ENTER: Transition = { duration: DURATION.base, ease: EASE.enter };
export const TRANSITION_EXIT: Transition = { duration: DURATION.fast, ease: EASE.exit };

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: TRANSITION_ENTER },
  exit: { opacity: 0, transition: TRANSITION_EXIT },
};

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 8 },
  visible: { opacity: 1, y: 0, transition: TRANSITION_ENTER },
  exit: { opacity: 0, y: 4, transition: TRANSITION_EXIT },
};

export const megaMenuMotion: Variants = {
  hidden: { opacity: 0, y: 8, scale: 0.985 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: DURATION.base, ease: EASE.enter, staggerChildren: 0.03, delayChildren: 0.02 },
  },
  exit: { opacity: 0, y: 4, transition: { duration: 0.12, ease: EASE.exit } },
};

export const megaMenuItemMotion: Variants = {
  hidden: { opacity: 0, y: 6 },
  visible: { opacity: 1, y: 0, transition: { duration: DURATION.base, ease: EASE.enter } },
};

export const drawerMotion: Variants = {
  hidden: { x: "100%" },
  visible: { x: 0, transition: SPRING_PANEL },
  exit: { x: "100%", transition: { duration: DURATION.base, ease: EASE.exit } },
};

export const messageMotion: Variants = {
  hidden: { opacity: 0, y: 6 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.16, ease: EASE.enter } },
};

export const collapseMotion: Variants = {
  hidden: { opacity: 0, y: 6 },
  visible: { opacity: 1, y: 0, transition: { duration: DURATION.fast, ease: EASE.enter } },
  exit: { opacity: 0, y: 4, transition: { duration: 0.1, ease: EASE.exit } },
};
