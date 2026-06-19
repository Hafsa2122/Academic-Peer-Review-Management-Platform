import React from 'react';
import { motion } from 'framer-motion';

export const FloatingBlobs: React.FC = () => (
  <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
    <motion.div
      className="absolute w-[600px] h-[600px] rounded-full opacity-20 blur-3xl"
      style={{ background: 'linear-gradient(135deg, #4F46E5, #8B5CF6)' }}
      animate={{
        x: [0, 100, 0],
        y: [0, 50, 0],
        scale: [1, 1.2, 1],
      }}
      transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
    />
    <motion.div
      className="absolute top-1/3 right-0 w-[500px] h-[500px] rounded-full opacity-15 blur-3xl"
      style={{ background: 'linear-gradient(135deg, #06B6D4, #22C55E)' }}
      animate={{
        x: [0, -80, 0],
        y: [0, 100, 0],
        scale: [1.2, 1, 1.2],
      }}
      transition={{ duration: 25, repeat: Infinity, ease: 'easeInOut' }}
    />
    <motion.div
      className="absolute bottom-0 left-1/4 w-[400px] h-[400px] rounded-full opacity-10 blur-3xl"
      style={{ background: 'linear-gradient(135deg, #F59E0B, #EF4444)' }}
      animate={{
        x: [0, 60, 0],
        y: [0, -80, 0],
        scale: [1, 1.3, 1],
      }}
      transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
    />
  </div>
);

export const FloatingParticles: React.FC<{ count?: number }> = ({ count = 30 }) => {
  const particles = Array.from({ length: count }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 4 + 2,
    duration: Math.random() * 10 + 10,
    delay: Math.random() * 5,
  }));
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {particles.map(p => (
        <motion.div
          key={p.id}
          className="absolute rounded-full bg-gradient-to-br from-indigo-400 to-violet-400 opacity-30"
          style={{ width: p.size, height: p.size, left: `${p.x}%`, top: `${p.y}%` }}
          animate={{
            y: [0, -30, 0],
            opacity: [0.2, 0.5, 0.2],
          }}
          transition={{ duration: p.duration, delay: p.delay, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}
    </div>
  );
};

export const GradientWaves: React.FC = () => (
  <div className="fixed inset-0 pointer-events-none z-0">
    <svg className="absolute bottom-0 w-full h-[600px] opacity-[0.03]" preserveAspectRatio="none" viewBox="0 0 1440 600">
      <motion.path
        d="M0,300 C200,200 400,400 600,300 C800,200 1000,400 1200,300 C1400,200 1440,350 1440,350 L1440,600 L0,600 Z"
        fill="url(#wave1)"
        animate={{ d: [
          "M0,300 C200,200 400,400 600,300 C800,200 1000,400 1200,300 C1400,200 1440,350 1440,350 L1440,600 L0,600 Z",
          "M0,350 C200,400 400,200 600,350 C800,400 1000,200 1200,350 C1400,400 1440,300 1440,300 L1440,600 L0,600 Z",
          "M0,300 C200,200 400,400 600,300 C800,200 1000,400 1200,300 C1400,200 1440,350 1440,350 L1440,600 L0,600 Z",
        ]}}
        transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
      />
      <defs>
        <linearGradient id="wave1" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#4F46E5" />
          <stop offset="50%" stopColor="#8B5CF6" />
          <stop offset="100%" stopColor="#06B6D4" />
        </linearGradient>
      </defs>
    </svg>
  </div>
);

export const GridPattern: React.FC = () => (
  <div className="absolute inset-0 pointer-events-none" style={{
    backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(79, 70, 229, 0.08) 1px, transparent 0)',
    backgroundSize: '32px 32px',
  }} />
);
