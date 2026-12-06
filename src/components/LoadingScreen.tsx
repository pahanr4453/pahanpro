
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Sparkles, Code2, ShieldCheck } from 'lucide-react';

function SPMonogram({ size = 140 }: { size?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.7 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.9, ease: 'easeOut' }}
      className="relative flex items-center justify-center"
      style={{ width: size, height: size }}
    >
      <div className="absolute inset-[15%] rounded-full bg-blue-500/20 blur-2xl" />

      <svg viewBox="0 0 240 240" className="absolute inset-0 h-full w-full overflow-visible" fill="none">
        <defs>
          <linearGradient id="spSilver" x1="45" y1="35" x2="180" y2="190">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="25%" stopColor="#dce6f5" />
            <stop offset="52%" stopColor="#75869d" />
            <stop offset="72%" stopColor="#f8fbff" />
            <stop offset="100%" stopColor="#9aaac0" />
          </linearGradient>

          <linearGradient id="spBlue" x1="100" y1="40" x2="190" y2="190">
            <stop offset="0%" stopColor="#a5f3fc" />
            <stop offset="35%" stopColor="#38bdf8" />
            <stop offset="70%" stopColor="#2563eb" />
            <stop offset="100%" stopColor="#1e40af" />
          </linearGradient>

          <linearGradient id="spOrbit" x1="20" y1="170" x2="220" y2="50">
            <stop offset="0%" stopColor="#1d4ed8" />
            <stop offset="45%" stopColor="#67e8f9" />
            <stop offset="75%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#2563eb" />
          </linearGradient>

          <filter id="spGlow">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Rotating orbital ring */}
        <motion.g
          animate={{ rotate: 360 }}
          transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
          style={{ transformOrigin: '120px 120px' }}
        >
          <ellipse
            cx="120"
            cy="120"
            rx="103"
            ry="53"
            stroke="url(#spOrbit)"
            strokeWidth="2.3"
            transform="rotate(-37 120 120)"
            opacity="0.9"
          />

          <path
            d="M 35 157 C 68 201 166 194 211 91"
            stroke="url(#spOrbit)"
            strokeWidth="3"
            strokeLinecap="round"
            opacity="0.8"
            filter="url(#spGlow)"
          />

          <circle cx="210" cy="91" r="4" fill="#ffffff" filter="url(#spGlow)" />
          <circle cx="35" cy="157" r="3" fill="#38bdf8" />
        </motion.g>

        {/* Silver S */}
        <motion.path
          d="M 157 62 C 145 43 113 38 88 47 C 58 58 54 83 79 96 C 96 105 139 108 151 126 C 170 153 141 181 109 183 C 83 185 62 172 55 158"
          stroke="url(#spSilver)"
          strokeWidth="15"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#spGlow)"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.8, ease: 'easeInOut' }}
        />

        {/* Electric blue P */}
        <motion.path
          d="M 104 184 L 124 55 L 159 55 C 186 55 197 72 191 91 C 185 111 170 119 146 119 L 115 119"
          stroke="url(#spBlue)"
          strokeWidth="15"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#spGlow)"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.8, delay: 0.3, ease: 'easeInOut' }}
        />

        {/* Highlight */}
        <path
          d="M 124 55 L 159 55"
          stroke="white"
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.7"
        />

        {/* Sparkle */}
        <motion.path
          d="M 194 34 L 197 43 L 206 46 L 197 49 L 194 58 L 191 49 L 182 46 L 191 43 Z"
          fill="#e0f2fe"
          filter="url(#spGlow)"
          animate={{ opacity: [0.4, 1, 0.4], scale: [0.8, 1.15, 0.8] }}
          transition={{ duration: 2.2, repeat: Infinity }}
          style={{ transformOrigin: '194px 46px' }}
        />
      </svg>
    </motion.div>
  );
}

export default function LoadingScreen() {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    let current = 0;
    let timeout: ReturnType<typeof setTimeout>;

    const interval = setInterval(() => {
      const increment =
        current < 30 ? 0.7 :
        current < 60 ? 0.45 :
        current < 85 ? 0.3 : 0.18;

      current = Math.min(100, current + increment + Math.random() * 0.35);
      setProgress(Math.floor(current));

      if (current >= 100) {
        clearInterval(interval);
        setProgress(100);

        timeout = setTimeout(() => setDone(true), 900);
      }
    }, 20);

    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, []);

  const status =
    progress < 25 ? 'INITIALIZING EXPERIENCE' :
    progress < 55 ? 'LOADING DIGITAL ASSETS' :
    progress < 85 ? 'PREPARING INTERFACE' :
    progress < 100 ? 'FINALIZING EXPERIENCE' :
    'WELCOME TO MY WORLD';

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.04, filter: 'blur(12px)' }}
          transition={{ duration: 0.85, ease: 'easeInOut' }}
          className="fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden bg-[#010413] text-white"
        >
          {/* Background */}
          <div className="absolute inset-0">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(15,65,145,0.20),transparent_65%)]" />

            <motion.div
              animate={{ opacity: [0.25, 0.55, 0.25], scale: [1, 1.2, 1] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-600/10 blur-[120px]"
            />

            <motion.div
              animate={{ x: ['-100%', '100%'] }}
              transition={{ duration: 7, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-y-0 w-[35%] bg-gradient-to-r from-transparent via-blue-400/[0.035] to-transparent"
            />

            <div
              className="absolute inset-0 opacity-[0.035]"
              style={{
                backgroundImage: 'linear-gradient(rgba(100,160,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(100,160,255,0.5) 1px, transparent 1px)',
                backgroundSize: '55px 55px',
              }}
            />

            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_25%,#010413_100%)]" />
          </div>

          {/* Top details */}
          <div className="absolute left-7 top-7 flex items-center gap-3 sm:left-10 sm:top-9">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-500/10 text-xs font-bold text-cyan-300">
              SP
            </div>
            <div>
              <p className="text-[10px] font-semibold tracking-[0.25em] text-white/60">
                PERSONAL PORTFOLIO
              </p>
              <p className="mt-1 text-[9px] tracking-[0.2em] text-blue-300/50">
                DIGITAL EXPERIENCE
              </p>
            </div>
          </div>

          <div className="absolute right-7 top-9 hidden text-right sm:block">
            <p className="text-[10px] tracking-[0.25em] text-white/35">EST. 2006</p>
            <p className="mt-1 text-[9px] tracking-[0.2em] text-blue-300/40">VERSION 3.0</p>
          </div>

          {/* Main content */}
          <div className="relative z-10 flex w-full max-w-xl flex-col items-center px-6 text-center">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="mb-7 flex items-center gap-3"
            >
              <span className="h-px w-8 bg-gradient-to-r from-transparent to-blue-400/70" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.38em] text-blue-200/70">
                Welcome to my portfolio
              </span>
              <span className="h-px w-8 bg-gradient-to-l from-transparent to-blue-400/70" />
            </motion.div>

            {/* Custom SP Logo */}
            <div className="mb-5">
              <SPMonogram size={155} />
            </div>

            {/* Name */}
            <motion.div
              initial={{ opacity: 0, y: 25, filter: 'blur(10px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 1, delay: 0.2 }}
            >
              <h1 className="text-4xl font-black tracking-[0.12em] sm:text-5xl md:text-6xl">
                SENESH
                <span className="block bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-400 bg-clip-text text-transparent">
                  PAHAN
                </span>
              </h1>

              <div className="mx-auto mt-5 flex items-center justify-center gap-3">
                <span className="h-px w-8 bg-blue-400/40" />
                <p className="text-[10px] font-medium uppercase tracking-[0.35em] text-white/45">
                  Software Developer
                </p>
                <span className="h-px w-8 bg-blue-400/40" />
              </div>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 1 }}
              className="mt-5 text-sm italic tracking-wide text-blue-200/60"
              style={{ fontFamily: "'Brush Script MT', 'Segoe Script', cursive" }}
            >
              crafted with purpose.
            </motion.p>

            {/* Loading */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.8 }}
              className="mt-14 w-full max-w-sm"
            >
              <div className="mb-4 flex items-center justify-between">
                <motion.p
                  key={status}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-[9px] font-semibold tracking-[0.2em] text-blue-200/60"
                >
                  {status}
                </motion.p>

                <p className="font-mono text-sm font-semibold tabular-nums text-cyan-300">
                  {progress.toString().padStart(2, '0')}%
                </p>
              </div>

              <div className="relative h-[3px] w-full overflow-hidden rounded-full bg-white/[0.08]">
                <motion.div
                  className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-blue-600 via-blue-400 to-cyan-300 shadow-[0_0_15px_rgba(34,211,238,0.7)]"
                  style={{ width: `${progress}%` }}
                  transition={{ duration: 0.15, ease: 'linear' }}
                />

                <motion.div
                  animate={{ x: ['-100%', '400%'] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
                  className="absolute inset-y-0 w-20 bg-gradient-to-r from-transparent via-white/70 to-transparent blur-[2px]"
                />
              </div>

              <div className="mt-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <motion.span
                    animate={{ opacity: [0.3, 1, 0.3] }}
                    transition={{ duration: 1.3, repeat: Infinity }}
                    className="h-1.5 w-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee]"
                  />
                  <span className="text-[9px] tracking-[0.15em] text-white/30">
                    {progress === 100 ? 'READY TO EXPLORE' : 'PLEASE WAIT'}
                  </span>
                </div>

                <span className="text-[9px] tracking-[0.15em] text-white/25">
                  {progress === 100 ? 'COMPLETE' : 'LOADING'}
                </span>
              </div>
            </motion.div>
          </div>

          {/* Bottom details */}
          <div className="absolute bottom-7 flex w-full items-center justify-between px-7 sm:bottom-9 sm:px-10">
            <div className="flex items-center gap-2 text-white/30">
              <Code2 size={13} />
              <span className="text-[9px] tracking-[0.17em]">PORTFOLIO OS V3.0</span>
            </div>

            <div className="flex items-center gap-2 text-white/30">
              <ShieldCheck size={13} />
              <span className="text-[9px] tracking-[0.13em]">DESIGNED BY SENESH PAHAN</span>
            </div>
          </div>

          {/* Completion glow */}
          {progress === 100 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.3 }}
              animate={{ opacity: [0, 0.7, 0], scale: [0.3, 1.8, 2.5] }}
              transition={{ duration: 0.9 }}
              className="pointer-events-none absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-400/20 blur-[80px]"
            />
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
