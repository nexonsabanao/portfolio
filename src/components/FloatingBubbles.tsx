import React from 'react';
import { motion } from 'motion/react';

interface BubbleConfig {
  id: number;
  size: number;
  left: string;
  top: string;
  xDrift: number[];
  yDrift: number[];
  scaleRange: number[];
  duration: number;
  delay: number;
  variant: 'glow' | 'glass';
}

const BUBBLES: BubbleConfig[] = [
  {
    id: 1,
    size: 320,
    left: '-4%',
    top: '8%',
    xDrift: [0, 45, -20, 0],
    yDrift: [0, -35, 25, 0],
    scaleRange: [1, 1.08, 0.96, 1],
    duration: 22,
    delay: 0,
    variant: 'glow',
  },
  {
    id: 2,
    size: 260,
    left: '78%',
    top: '12%',
    xDrift: [0, -50, 20, 0],
    yDrift: [0, 40, -25, 0],
    scaleRange: [1, 0.94, 1.06, 1],
    duration: 26,
    delay: 1.5,
    variant: 'glow',
  },
  {
    id: 3,
    size: 220,
    left: '65%',
    top: '68%',
    xDrift: [0, -35, 30, 0],
    yDrift: [0, -45, 20, 0],
    scaleRange: [1, 1.1, 0.95, 1],
    duration: 24,
    delay: 0.8,
    variant: 'glow',
  },
  {
    id: 4,
    size: 180,
    left: '10%',
    top: '72%',
    xDrift: [0, 40, -25, 0],
    yDrift: [0, -30, 35, 0],
    scaleRange: [1, 1.05, 0.97, 1],
    duration: 20,
    delay: 2,
    variant: 'glow',
  },
  {
    id: 5,
    size: 72,
    left: '18%',
    top: '28%',
    xDrift: [0, 32, -18, 0],
    yDrift: [0, -48, 16, 0],
    scaleRange: [1, 1.12, 0.95, 1],
    duration: 14,
    delay: 0.4,
    variant: 'glass',
  },
  {
    id: 6,
    size: 46,
    left: '42%',
    top: '18%',
    xDrift: [0, -28, 24, 0],
    yDrift: [0, 36, -22, 0],
    scaleRange: [1, 0.92, 1.1, 1],
    duration: 16,
    delay: 1.2,
    variant: 'glass',
  },
  {
    id: 7,
    size: 92,
    left: '86%',
    top: '46%',
    xDrift: [0, -38, 15, 0],
    yDrift: [0, -42, 28, 0],
    scaleRange: [1, 1.08, 0.96, 1],
    duration: 18,
    delay: 0.6,
    variant: 'glass',
  },
  {
    id: 8,
    size: 56,
    left: '30%',
    top: '82%',
    xDrift: [0, 34, -22, 0],
    yDrift: [0, -52, 18, 0],
    scaleRange: [1, 1.1, 0.94, 1],
    duration: 15,
    delay: 1.8,
    variant: 'glass',
  },
  {
    id: 9,
    size: 38,
    left: '56%',
    top: '54%',
    xDrift: [0, 25, -30, 0],
    yDrift: [0, -34, 24, 0],
    scaleRange: [1, 1.15, 0.92, 1],
    duration: 13,
    delay: 2.4,
    variant: 'glass',
  },
  {
    id: 10,
    size: 64,
    left: '6%',
    top: '50%',
    xDrift: [0, 28, -14, 0],
    yDrift: [0, 38, -26, 0],
    scaleRange: [1, 1.06, 0.95, 1],
    duration: 17,
    delay: 0.9,
    variant: 'glass',
  },
  {
    id: 11,
    size: 32,
    left: '74%',
    top: '86%',
    xDrift: [0, -24, 20, 0],
    yDrift: [0, -40, 14, 0],
    scaleRange: [1, 1.12, 0.9, 1],
    duration: 12,
    delay: 1.4,
    variant: 'glass',
  },
];

export const FloatingBubbles: React.FC = () => {
  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden z-0 print:hidden"
      aria-hidden="true"
    >
      {BUBBLES.map((bubble) => (
        <motion.div
          key={bubble.id}
          style={{
            width: bubble.size,
            height: bubble.size,
            left: bubble.left,
            top: bubble.top,
          }}
          animate={{
            x: bubble.xDrift,
            y: bubble.yDrift,
            scale: bubble.scaleRange,
          }}
          transition={{
            duration: bubble.duration,
            delay: bubble.delay,
            repeat: Infinity,
            repeatType: 'mirror',
            ease: 'easeInOut',
          }}
          className={
            bubble.variant === 'glow'
              ? 'absolute rounded-full bg-emerald-400/18 dark:bg-emerald-500/14 blur-2xl'
              : 'absolute rounded-full bg-gradient-to-br from-emerald-300/25 via-emerald-400/12 to-teal-500/10 dark:from-emerald-400/18 dark:via-emerald-500/10 dark:to-teal-500/5 border border-emerald-500/25 dark:border-emerald-400/20 shadow-[inset_0_0_18px_rgba(16,185,129,0.16)] backdrop-blur-[1px]'
          }
        />
      ))}
    </div>
  );
};
