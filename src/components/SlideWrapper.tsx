import React from 'react';
import { motion } from 'motion/react';
import clsx from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: (string | undefined | null | false)[]) {
  return twMerge(clsx(inputs));
}

interface SlideWrapperProps {
  children: React.ReactNode;
  className?: string;
  bgColor?: string;
  direction?: number;
}

const variants = {
  enter: (direction: number) => {
    return {
      x: direction > 0 ? '100%' : '-100%',
      y: direction > 0 ? '5%' : '-5%',
      rotate: direction > 0 ? 3 : -3,
      scale: 0.95,
      opacity: 0,
    };
  },
  center: {
    x: 0,
    y: 0,
    rotate: 0,
    scale: 1,
    opacity: 1,
    transition: {
      type: 'spring', stiffness: 400, damping: 30,
      opacity: { duration: 0.2 }
    }
  },
  exit: (direction: number) => {
    return {
      x: direction < 0 ? '100%' : '-100%',
      y: direction < 0 ? '5%' : '-5%',
      rotate: direction < 0 ? 3 : -3,
      scale: 0.95,
      opacity: 0,
      transition: {
        type: 'spring', stiffness: 400, damping: 30,
        opacity: { duration: 0.2 }
      }
    };
  }
};

export const SlideWrapper: React.FC<SlideWrapperProps> = ({ children, className, bgColor = 'bg-[#FFFF00]', direction = 1 }) => {
  return (
    <motion.div
      custom={direction}
      variants={variants}
      initial="enter"
      animate="center"
      exit="exit"
      className={cn(
        'w-full h-full flex flex-col items-center justify-center p-8 overflow-hidden absolute top-0 left-0',
        bgColor,
        className
      )}
    >
      <div className="w-full h-full max-w-7xl flex flex-col items-center justify-center">
        {children}
      </div>
    </motion.div>
  );
}
