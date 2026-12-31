import { motion, type Variants } from 'motion/react';
import React from 'react';

export const EDITORIAL_EASE = [0.16, 1, 0.3, 1] as const;

export const pageTransitionVariants: Variants = {
  initial: { opacity: 0, y: 12 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.28, ease: EDITORIAL_EASE },
  },
  exit: {
    opacity: 0,
    y: -8,
    transition: { duration: 0.18, ease: EDITORIAL_EASE },
  },
};

export const staggerContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.045,
      delayChildren: 0.02,
    },
  },
};

export const staggerItemVariants: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.3, ease: EDITORIAL_EASE },
  },
};

interface InteractiveCardProps {
  children: React.ReactNode;
  className?: string;
}

export const InteractiveCard: React.FC<InteractiveCardProps> = ({ children, className = '' }) => {
  return (
    <motion.article
      variants={staggerItemVariants}
      whileHover={{ y: -2 }}
      transition={{ duration: 0.16, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </motion.article>
  );
};
