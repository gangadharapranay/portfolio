import type { Transition, Variants } from "framer-motion";

export const editorialEase = [0.22, 1, 0.36, 1] as const;

export const editorialTransition: Transition = {
  duration: 0.4,
  ease: editorialEase,
};

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: editorialTransition,
  },
};

export const viewportOnce = { once: true, amount: "some" as const };