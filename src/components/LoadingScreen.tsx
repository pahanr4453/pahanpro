
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Sparkles,
  Code2,
  ShieldCheck,
} from 'lucide-react';

export default function LoadingScreen() {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          window.clearInterval(timer);
          return 100;
        }

        if (prev < 40) return Math.min(prev + 4, 100);
        if (prev < 80) return Math.min(prev + 3, 100);

        return Math.min(prev + 2, 100);
      });
    }, 32);

    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (progress !== 100) return;

    const timeout = window.setTimeout(() => {
      setDone(true);
    }, 650);

    return () => window.clearTimeout(timeout);
  }, [progress]);

  const loadingStatus =
    progress < 35
      ? 'INITIALIZING EXPERIENCE'
      : progress < 75
      ? 'LOADING DIGITAL ASSETS'
      : progress < 100
      ? 'FINALIZING EXPERIENCE'
      : 'WELCOME TO MY WORLD';

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          key="loading-screen"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: 1.025,
            filter: 'blur(10px)',
          }}
          transition={{
            duration: 0.85,
            ease: [0.76, 0, 0.24, 1],
          }}
          className="
            fixed
            inset-0
            z-[9999]
            overflow-hidden
            bg-[#010413]
            text-white
          "
        >
          {/* =========================================
              BACKGROUND ATMOSPHERE
          ========================================= */}
          <div className="pointer-events-none absolute inset-0">

            {/* Main ambient glow */}
            <motion.div
              animate={{
                opacity: [0.10, 0.19, 0.10],
                scale: [1, 1.12, 1],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="
                absolute
                left-1/2
                top-1/2
                h-[420px]
                w-[420px]
                -translate-x-1/2
                -translate-y-1/2
                rounded-full
                bg-blue-600/20
                blur-[150px]
                sm:h-[650px]
                sm:w-[650px]
              "
            />

            {/* Secondary cyan glow */}
            <motion.div
              animate={{
                x: [0, 45, 0],
                y: [0, -25, 0],
                opacity: [0.03, 0.09, 0.03],
              }}
              transition={{
                duration: 9,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="
                absolute
                right-[10%]
                top-[15%]
                h-72
                w-72
                rounded-full
                bg-cyan-400/15
                blur-[120px]
              "
            />

            {/* Grid */}
            <div
              className="
                absolute
                inset-0
                bg-[linear-gradient(to_right,#64748b_1px,transparent_1px),linear-gradient(to_bottom,#64748b_1px,transparent_1px)]
                bg-[size:75px_75px]
                opacity-[0.025]
                [mask-image:radial-gradient(ellipse_at_center,black_15%,transparent_80%)]
              "
            />

            {/* Vignette */}
            <div
              className="
                absolute
                inset-0
                bg-[radial-gradient(ellipse_at_center,transparent_10%,rgba(1,4,19,0.55)_72%,#010413_100%)]
              "
            />

            {/* Cinematic moving light */}
            <motion.div
              initial={{ x: '-160%' }}
              animate={{ x: '170%' }}
              transition={{
                duration: 7,
                repeat: Infinity,
                repeatDelay: 2,
                ease: 'easeInOut',
              }}
              className="
                absolute
                -top-[25%]
                h-[150%]
                w-[140px]
                rotate-[12deg]
                bg-gradient-to-r
                from-transparent
                via-white/[0.025]
                to-transparent
                blur-2xl
              "
            />
          </div>

          {/* =========================================
              CORNER DETAILS
          ========================================= */}
          <div className="
            pointer-events-none
            absolute
            left-6
            top-6
            z-20
            flex
            items-center
            gap-2
            sm:left-10
            sm:top-9
          ">
            <span className="
              h-1.5
              w-1.5
              rounded-full
              bg-cyan-400
              shadow-[0_0_10px_rgba(34,211,238,0.8)]
            " />
            <span className="
              text-[7px]
              font-black
              uppercase
              tracking-[0.25em]
              text-slate-600
            ">
              SP / SYSTEM
            </span>
          </div>

          <div className="
            pointer-events-none
            absolute
            right-6
            top-6
            z-20
            text-[7px]
            font-bold
            tracking-[0.2em]
            text-slate-700
            sm:right-10
            sm:top-9
          ">
            EST. 2006
          </div>

          {/* =========================================
              MAIN CONTENT
          ========================================= */}
          <div
            className="
              relative
              z-10
              flex
              min-h-[100dvh]
              items-center
              justify-center
              px-5
              py-20
            "
          >
            <div
              className="
                flex
                w-full
                max-w-xl
                flex-col
                items-center
                text-center
              "
            >

              {/* WELCOME LABEL */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: 0.12,
                  duration: 0.7,
                }}
                className="
                  mb-7
                  flex
                  items-center
                  gap-3
                "
              >
                <span className="
                  h-px
                  w-7
                  bg-gradient-to-r
                  from-transparent
                  to-blue-400/60
                " />

                <span className="
                  text-[8px]
                  font-black
                  uppercase
                  tracking-[0.48em]
                  text-blue-400
                ">
                  Welcome to my portfolio
                </span>

                <span className="
                  h-px
                  w-7
                  bg-gradient-to-l
                  from-transparent
                  to-blue-400/60
                " />
              </motion.div>

              {/* =====================================
                  SP MONOGRAM
              ===================================== */}
              <motion.div
                initial={{
                  opacity: 0,
                  scale: 0.75,
                  y: 20,
                }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  y: 0,
                }}
                transition={{
                  duration: 1,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="relative mb-10"
              >
                {/* Outer glow */}
                <motion.div
                  animate={{
                    opacity: [0.12, 0.25, 0.12],
                    scale: [1, 1.12, 1],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  className="
                    absolute
                    inset-[-40px]
                    rounded-full
                    bg-blue-500/20
                    blur-[55px]
                  "
                />

                {/* Orbit ring */}
                <motion.div
                  animate={{
                    rotate: 360,
                  }}
                  transition={{
                    duration: 18,
                    repeat: Infinity,
                    ease: 'linear',
                  }}
                  className="
                    absolute
                    -inset-5
                    rounded-[2.3rem]
                    border
                    border-dashed
                    border-blue-400/[0.12]
                  "
                />

                {/* Second orbit */}
                <motion.div
                  animate={{
                    rotate: -360,
                  }}
                  transition={{
                    duration: 25,
                    repeat: Infinity,
                    ease: 'linear',
                  }}
                  className="
                    absolute
                    -inset-8
                    rounded-full
                    border
                    border-cyan-400/[0.06]
                  "
                />

                {/* Glass monogram */}
                <motion.div
                  animate={{
                    scale: [1, 1.025, 1],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  className="
                    relative
                    flex
                    h-[92px]
                    w-[92px]
                    items-center
                    justify-center
                    overflow-hidden
                    rounded-[1.8rem]
                    border
                    border-white/[0.12]
                    bg-gradient-to-br
                    from-white/[0.09]
                    via-white/[0.025]
                    to-blue-500/[0.05]
                    shadow-[0_25px_80px_rgba(0,0,0,0.55)]
                    backdrop-blur-2xl
                    sm:h-[104px]
                    sm:w-[104px]
                  "
                >
                  {/* Top reflection */}
                  <div className="
                    absolute
                    left-[18%]
                    right-[18%]
                    top-0
                    h-px
                    bg-gradient-to-r
                    from-transparent
                    via-white/50
                    to-transparent
                  " />

                  {/* Moving shine */}
                  <motion.div
                    initial={{ x: '-180%' }}
                    animate={{ x: '220%' }}
                    transition={{
                      duration: 2.5,
                      delay: 0.5,
                      repeat: Infinity,
                      repeatDelay: 3.5,
                      ease: 'easeInOut',
                    }}
                    className="
                      absolute
                      h-[150%]
                      w-9
                      rotate-[18deg]
                      bg-gradient-to-r
                      from-transparent
                      via-white/[0.09]
                      to-transparent
                      blur-md
                    "
                  />

                  <span className="
                    relative
                    z-10
                    bg-gradient-to-br
                    from-white
                    via-blue-100
                    to-blue-500
                    bg-clip-text
                    text-[33px]
                    font-black
                    tracking-[-0.11em]
                    text-transparent
                    sm:text-[37px]
                  ">
                    SP
                  </span>

                  {/* Small corner accent */}
                  <div className="
                    absolute
                    bottom-3
                    right-3
                    h-1
                    w-1
                    rounded-full
                    bg-cyan-300
                    shadow-[0_0_9px_rgba(103,232,249,0.9)]
                  " />
                </motion.div>

                {/* Orbit sparkle */}
                <motion.div
                  animate={{
                    rotate: 360,
                  }}
                  transition={{
                    duration: 7,
                    repeat: Infinity,
                    ease: 'linear',
                  }}
                  className="
                    absolute
                    inset-[-27px]
                  "
                >
                  <Sparkles
                    size={13}
                    className="
                      absolute
                      right-1
                      top-4
                      text-cyan-300/80
                    "
                  />
                </motion.div>
              </motion.div>

              {/* =====================================
                  NAME REVEAL
              ===================================== */}
              <div className="overflow-hidden pb-2">
                <motion.h1
                  initial={{
                    opacity: 0,
                    y: 45,
                    filter: 'blur(10px)',
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                    filter: 'blur(0px)',
                  }}
                  transition={{
                    delay: 0.3,
                    duration: 0.9,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="
                    whitespace-nowrap
                    text-[2.35rem]
                    font-black
                    uppercase
                    leading-none
                    tracking-[-0.075em]
                    text-white
                    sm:text-5xl
                    md:text-6xl
                  "
                >
                  SENESH{' '}
                  <span className="
                    bg-gradient-to-r
                    from-white
                    via-blue-100
                    to-blue-500
                    bg-clip-text
                    text-transparent
                  ">
                    PAHAN
                  </span>
                </motion.h1>
              </div>

              {/* Subtitle */}
              <motion.div
                initial={{
                  opacity: 0,
                  y: 12,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  delay: 0.55,
                  duration: 0.7,
                }}
                className="
                  mt-3
                  flex
                  items-center
                  justify-center
                  gap-2
                "
              >
                <Code2 size={11} className="text-blue-400/70" />

                <span className="
                  text-[8px]
                  font-bold
                  uppercase
                  tracking-[0.28em]
                  text-slate-500
                ">
                  Software Developer
                </span>

                <span className="text-blue-500/50">/</span>

                <ShieldCheck
                  size={11}
                  className="text-cyan-400/70"
                />

                <span className="
                  text-[8px]
                  font-bold
                  uppercase
                  tracking-[0.25em]
                  text-slate-500
                ">
                  Technology
                </span>
              </motion.div>

              {/* Signature line */}
              <motion.div
                initial={{
                  opacity: 0,
                  width: 0,
                }}
                animate={{
                  opacity: 1,
                  width: 'auto',
                }}
                transition={{
                  delay: 0.65,
                  duration: 0.8,
                }}
                className="
                  mt-5
                  flex
                  items-center
                  justify-center
                  gap-3
                  overflow-hidden
                  whitespace-nowrap
                "
              >
                <span className="
                  h-px
                  w-7
                  bg-blue-500/30
                " />

                <span
                  className="
                    text-[10px]
                    font-medium
                    italic
                    tracking-[0.15em]
                    text-slate-500
                  "
                  style={{
                    fontFamily: "'Brush Script MT', 'Segoe Script', cursive",
                  }}
                >
                  crafted with purpose
                </span>

                <span className="
                  h-px
                  w-7
                  bg-blue-500/30
                " />
              </motion.div>

              {/* =====================================
                  PROGRESS
              ===================================== */}
              <motion.div
                initial={{
                  opacity: 0,
                  y: 15,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  delay: 0.75,
                  duration: 0.65,
                }}
                className="
                  mt-12
                  w-full
                  max-w-[310px]
                "
              >
                {/* Status row */}
                <div className="
                  mb-4
                  flex
                  items-center
                  justify-between
                ">
                  <div className="flex items-center gap-2">
                    <motion.span
                      animate={{
                        opacity: [0.35, 1, 0.35],
                      }}
                      transition={{
                        duration: 1.3,
                        repeat: Infinity,
                      }}
                      className="
                        h-1.5
                        w-1.5
                        rounded-full
                        bg-cyan-400
                        shadow-[0_0_8px_rgba(34,211,238,0.8)]
                      "
                    />

                    <span className="
                      text-[7px]
                      font-black
                      uppercase
                      tracking-[0.23em]
                      text-slate-500
                    ">
                      {loadingStatus}
                    </span>
                  </div>

                  <span className="
                    text-[10px]
                    font-black
                    tabular-nums
                    tracking-wider
                    text-blue-300
                  ">
                    {progress.toString().padStart(2, '0')}%
                  </span>
                </div>

                {/* Progress track */}
                <div className="
                  relative
                  h-[3px]
                  w-full
                  overflow-hidden
                  rounded-full
                  bg-white/[0.07]
                ">
                  <motion.div
                    animate={{
                      width: `${progress}%`,
                    }}
                    transition={{
                      duration: 0.14,
                      ease: 'easeOut',
                    }}
                    className="
                      relative
                      h-full
                      rounded-full
                      bg-gradient-to-r
                      from-blue-700
                      via-blue-400
                      to-cyan-200
                      shadow-[0_0_12px_rgba(59,130,246,0.55)]
                    "
                  >
                    {/* Progress shine */}
                    <div className="
                      absolute
                      inset-0
                      bg-gradient-to-b
                      from-white/35
                      to-transparent
                    " />

                    {/* Glowing end point */}
                    <div className="
                      absolute
                      right-0
                      top-1/2
                      h-2
                      w-2
                      -translate-y-1/2
                      rounded-full
                      bg-white
                      shadow-[0_0_12px_rgba(165,243,252,1)]
                    " />
                  </motion.div>
                </div>

                {/* Bottom metadata */}
                <div className="
                  mt-3
                  flex
                  items-center
                  justify-between
                ">
                  <span className="
                    text-[6px]
                    font-bold
                    uppercase
                    tracking-[0.2em]
                    text-slate-700
                  ">
                    Personal Portfolio
                  </span>

                  <span className="
                    text-[6px]
                    font-bold
                    uppercase
                    tracking-[0.2em]
                    text-slate-700
                  ">
                    Please wait
                  </span>
                </div>
              </motion.div>
            </div>
          </div>

          {/* =========================================
              BOTTOM BRANDING
          ========================================= */}
          <motion.div
            initial={{
              opacity: 0,
              y: 8,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              delay: 0.85,
              duration: 0.7,
            }}
            className="
              absolute
              bottom-7
              left-1/2
              z-20
              -translate-x-1/2
              whitespace-nowrap
              text-center
              sm:bottom-9
            "
          >
            <p className="
              text-[7px]
              font-black
              uppercase
              tracking-[0.35em]
              text-slate-600
            ">
              Portfolio OS v3.0
            </p>

            <p className="
              mt-2
              text-[6px]
              font-bold
              uppercase
              tracking-[0.32em]
              text-slate-800
            ">
              Designed & Developed by Senesh Pahan
            </p>
          </motion.div>

          {/* =========================================
              CINEMATIC EXIT
          ========================================= */}
          <AnimatePresence>
            {progress >= 100 && (
              <>
                {/* Expanding glow */}
                <motion.div
                  initial={{
                    opacity: 0,
                    scale: 0.4,
                  }}
                  animate={{
                    opacity: [0, 0.32, 0],
                    scale: [0.4, 1.5, 2],
                  }}
                  transition={{
                    duration: 0.65,
                    ease: 'easeOut',
                  }}
                  className="
                    pointer-events-none
                    absolute
                    left-1/2
                    top-1/2
                    z-30
                    h-40
                    w-40
                    -translate-x-1/2
                    -translate-y-1/2
                    rounded-full
                    bg-blue-300/25
                    blur-[65px]
                  "
                />

                {/* Horizontal flash */}
                <motion.div
                  initial={{
                    opacity: 0,
                    scaleX: 0,
                  }}
                  animate={{
                    opacity: [0, 0.8, 0],
                    scaleX: [0, 1, 1.15],
                  }}
                  transition={{
                    duration: 0.6,
                    ease: 'easeOut',
                  }}
                  className="
                    pointer-events-none
                    absolute
                    left-1/2
                    top-1/2
                    z-30
                    h-px
                    w-[70%]
                    -translate-x-1/2
                    bg-gradient-to-r
                    from-transparent
                    via-cyan-100
                    to-transparent
                    shadow-[0_0_18px_rgba(147,197,253,0.7)]
                  "
                />
              </>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
