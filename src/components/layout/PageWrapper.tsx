import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

interface PageWrapperProps {
  children: ReactNode;
}

const pageVariants = {
  initial: {
    opacity: 0,
    y: 20,
    scale: 0.98,
    filter: 'blur(10px)',
  },
  in: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: 'blur(0px)',
  },
  out: {
    opacity: 0,
    y: -20,
    scale: 0.98,
    filter: 'blur(10px)',
  },
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const pageTransition: any = {
  type: 'tween',
  ease: [0.22, 1, 0.36, 1],
  duration: 0.7,
};

const PageWrapper = ({ children }: PageWrapperProps) => {
  return (
    <motion.div
      initial="initial"
      animate="in"
      exit="out"
      variants={pageVariants}
      transition={pageTransition}
      className="w-full h-full"
    >
      {children}
    </motion.div>
  );
};

export default PageWrapper;
