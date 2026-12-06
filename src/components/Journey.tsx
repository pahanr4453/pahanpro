
import { useState } from "react";

import {
  GraduationCap,
  Trophy,
  Award,
  BookOpen,
  Star,
  ArrowRight,
  Palette,
  Sparkles,
  Camera,
  ChevronDown,
  Medal,
  Code2,
  ShieldCheck,
  Crown,
  Zap
} from "lucide-react";

import {
  motion,
  AnimatePresence,
  useReducedMotion
} from "framer-motion";

/* =========================================
   ANIMATION PRESETS
========================================= */

const reveal = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1]
    }
  }
};

const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12
    }
  }
};

/* =========================================
   JOURNEY COMPONENT
========================================= */

const Journey = () => {
  const [showAllEducation, setShowAllEducation] = useState(false);
  const reduceMotion = useReducedMotion();

  /* =========================================
     EDUCATION DATA
  ========================================= */

  const education = [
    {
      title: "Secondary Education",
      institution: "Mahinda Rajapaksha College, Matara",
      duration: "2016 – 2025",
      category: "EDUCATION",
      description:
        "Built a strong academic foundation while developing an early passion for technology, innovation, and creative problem-solving.",
      icon: GraduationCap,
      certificateUrl: null
    },
    {
      title: "Higher Education",
      institution: "Sri Lanka Institute of Information Technology",
      duration: "Future Goal",
      category: "HIGHER EDUCATION",
      description:
        "Aspiring to pursue a BSc (Hons) in Information Technology, with a strong interest in software development, cybersecurity, and emerging technologies.",
      icon: BookOpen,
      certificateUrl: null
    },
    {
      title: "English Diploma",
      institution: "British Way English Academy",
      duration: "2026",
      category: "DIPLOMA",
      description:
        "Completed English language studies focused on improving communication, grammar, vocabulary, and practical English skills. Developed greater confidence in speaking, writing, and using English in everyday and academic environments.",
      icon: GraduationCap,
      certificateUrl: null
    },
    {
      title: "C Programming Certification",
      institution: "DP Education IT Campus",
      duration: "May 2026",
      category: "CERTIFICATION",
      description:
        "Completed foundational training in C programming, covering programming structures, procedural logic, problem-solving, and fundamental algorithms.",
      icon: Code2,
      certificateUrl: "/Certificate.pdf"
    },
    {
      title: "Java Programming Fundamentals",
      institution: "Alison",
      duration: "December 2026",
      category: "CERTIFICATION",
      description:
        "Successfully completed foundational training in Java programming, covering basic syntax, program structure, and essential programming concepts.",
      icon: Award,
      certificateUrl: "/cetificate1.pdf"
    },
    {
      title: "Graphic Design & UI/UX",
      institution: "Self-Directed Learning & Coursework",
      duration: "Ongoing Development",
      category: "CREATIVE SKILLS",
      description:
        "Developing practical skills in visual communication, user interface design, layout composition, branding, and modern digital aesthetics.",
      icon: Palette,
      certificateUrl: null
    },
    {
      title: "Professional Communication & Skills",
      institution: "British Council, Sun Vision English Academy & SNIT",
      duration: "Professional Development",
      category: "SKILL DEVELOPMENT",
      description:
        "Developing English communication, professional language skills, and mathematical problem-solving abilities through structured learning.",
      icon: ShieldCheck,
      certificateUrl: null
    }
  ];

  /* =========================================
     SPORTS DATA
  ========================================= */

  const sports = [
    {
      name: "Cricket",
      icon: "🏏",
      color: "from-blue-500/20",
      glow: "rgba(59,130,246,0.3)"
    },
    {
      name: "Volleyball",
      icon: "🏐",
      color: "from-orange-500/20",
      glow: "rgba(249,115,22,0.3)"
    },
    {
      name: "Karate",
      icon: "🥋",
      color: "from-red-500/20",
      glow: "rgba(239,68,68,0.3)"
    },
    {
      name: "Football",
      icon: "⚽",
      color: "from-sky-500/20",
      glow: "rgba(14,165,233,0.3)"
    },
    {
      name: "Throwball",
      icon: "🏐",
      color: "from-green-500/20",
      glow: "rgba(34,197,94,0.3)"
    },
    {
      name: "Chess",
      icon: "♟️",
      color: "from-purple-500/20",
      glow: "rgba(168,85,247,0.3)"
    }
  ];

  const visibleEducation = showAllEducation
    ? education
    : education.slice(0, 3);

  /* =========================================
     MOTION HELPER
  ========================================= */

  const motionProps = (delay = 0) => ({
    initial: reduceMotion ? false : "hidden",
    whileInView: "visible",
    viewport: {
      once: true,
      amount: 0.15
    },
    variants: {
      hidden: {
        opacity: 0,
        y: reduceMotion ? 0 : 30
      },
      visible: {
        opacity: 1,
        y: 0,
        transition: {
          duration: reduceMotion ? 0 : 0.7,
          delay,
          ease: [0.22, 1, 0.36, 1]
        }
      }
    }
  });

  return (
    <section
      id="journey"
      className="
        relative isolate overflow-hidden
        bg-[#02040d]
        px-5 py-24
        sm:px-6 md:px-8 lg:px-10
        lg:py-32
      "
    >
      {/* =====================================
          BACKGROUND EFFECTS
      ===================================== */}

      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">

        <motion.div
          animate={
            reduceMotion
              ? {}
              : {
                  x: [0, 100, -40, 0],
                  y: [0, 60, 120, 0],
                  scale: [1, 1.2, 0.9, 1]
                }
          }
          transition={{
            duration: 24,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="
            absolute -left-40 top-0
            h-[500px] w-[500px]
            rounded-full bg-blue-600/[0.10]
            blur-[150px]
          "
        />

        <motion.div
          animate={
            reduceMotion
              ? {}
              : {
                  x: [0, -80, 40, 0],
                  y: [0, -50, 70, 0],
                  scale: [1, 0.85, 1.15, 1]
                }
          }
          transition={{
            duration: 29,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="
            absolute -right-40 top-[25%]
            h-[550px] w-[550px]
            rounded-full bg-purple-600/[0.09]
            blur-[170px]
          "
        />

        <motion.div
          animate={
            reduceMotion
              ? {}
              : {
                  x: [0, 70, -50, 0],
                  y: [0, 80, -30, 0]
                }
          }
          transition={{
            duration: 32,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="
            absolute bottom-0 left-[30%]
            h-[400px] w-[400px]
            rounded-full bg-cyan-500/[0.06]
            blur-[150px]
          "
        />

        <div
          className="
            absolute inset-0
            bg-[linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)]
            bg-[size:70px_70px]
            opacity-30
          "
        />

        {[...Array(18)].map((_, i) => (
          <motion.div
            key={i}
            animate={
              reduceMotion
                ? {}
                : {
                    y: [0, -35 - (i % 4) * 10, 0],
                    x: [0, i % 2 === 0 ? 15 : -15, 0],
                    opacity: [0.08, 0.65, 0.08],
                    scale: [0.7, 1.3, 0.7]
                  }
            }
            transition={{
              duration: 8 + (i % 5) * 2,
              repeat: Infinity,
              delay: i * 0.35,
              ease: "easeInOut"
            }}
            className={`
              absolute h-1 w-1 rounded-full
              ${
                i % 3 === 0
                  ? "bg-purple-400"
                  : i % 3 === 1
                  ? "bg-cyan-400"
                  : "bg-blue-400"
              }
            `}
            style={{
              left: `${(i * 17 + 5) % 100}%`,
              top: `${(i * 23 + 8) % 100}%`
            }}
          />
        ))}

      </div>

      <div className="container relative z-10 mx-auto max-w-7xl">

        {/* =====================================
            MAIN HEADER
        ===================================== */}

        <div
          className="
            mb-20 flex flex-col
            items-center text-center
            lg:mb-28
          "
        >
          <motion.div
            {...motionProps()}
            className="
              mb-8 inline-flex items-center gap-3
              rounded-full border border-cyan-400/20
              bg-cyan-400/[0.06]
              px-5 py-2.5
              shadow-[0_0_30px_rgba(34,211,238,0.06)]
              backdrop-blur-xl
            "
          >
            <motion.span
              animate={
                reduceMotion
                  ? {}
                  : {
                      scale: [1, 1.5, 1],
                      opacity: [1, 0.5, 1]
                    }
              }
              transition={{
                duration: 2,
                repeat: Infinity
              }}
              className="
                h-2 w-2 rounded-full
                bg-cyan-400
                shadow-[0_0_12px_rgba(34,211,238,0.8)]
              "
            />

            <span
              className="
                text-[9px] font-black uppercase
                tracking-[0.32em] text-cyan-300
                sm:text-[10px]
              "
            >
              My Journey · My Evolution
            </span>

            <Sparkles size={13} className="text-cyan-400" />
          </motion.div>

          <motion.h2
            {...motionProps(0.1)}
            className="
              text-4xl font-black uppercase
              leading-[1.05] tracking-[-0.065em]
              text-white sm:text-5xl
              md:text-6xl lg:text-7xl
            "
          >
            STORY &{" "}
            <span
              className="
                bg-gradient-to-r
                from-blue-400 via-cyan-300
                to-purple-500
                bg-clip-text italic text-transparent
              "
            >
              ACHIEVEMENTS
            </span>
          </motion.h2>

          <motion.p
            {...motionProps(0.2)}
            className="
              mt-7 max-w-2xl
              text-sm font-medium
              leading-8 text-slate-400
              sm:text-base
            "
          >
            A journey shaped by education, creativity, determination,
            and the constant pursuit of excellence.
          </motion.p>

          <div
            className="
              relative mt-9 h-[2px] w-32
              overflow-hidden rounded-full bg-white/10
            "
          >
            <motion.div
              animate={
                reduceMotion
                  ? {}
                  : {
                      x: [-130, 130]
                    }
              }
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "linear"
              }}
              className="
                absolute inset-y-0 w-1/2
                bg-gradient-to-r
                from-transparent via-cyan-400
                to-transparent
              "
            />
          </div>
        </div>

        {/* =====================================
            CONTENT GRID
        ===================================== */}

        <div
          className="
            grid items-start gap-16
            lg:grid-cols-[1.08fr_0.92fr]
            lg:gap-20
          "
        >

          {/* =====================================
              ACADEMIC JOURNEY
          ===================================== */}

          <div className="relative min-w-0">

            <div
              className="
                pointer-events-none absolute
                -left-20 top-20 -z-10
                h-72 w-72 rounded-full
                bg-blue-500/[0.07] blur-[100px]
              "
            />

            <div
              className="
                pointer-events-none absolute
                -right-16 bottom-20 -z-10
                h-64 w-64 rounded-full
                bg-purple-500/[0.07] blur-[100px]
              "
            />

            {/* ACADEMIC HEADER */}

            <motion.div
              {...motionProps()}
              className="relative mb-12"
            >
              <div className="flex items-center gap-4">

                <motion.div
                  whileHover={{
                    rotate: 8,
                    scale: 1.08
                  }}
                  className="
                    relative flex h-14 w-14
                    flex-shrink-0 items-center
                    justify-center overflow-hidden
                    rounded-2xl border
                    border-cyan-400/25
                    bg-gradient-to-br
                    from-blue-500/20
                    via-cyan-500/10
                    to-purple-500/20
                    shadow-[0_0_35px_rgba(34,211,238,0.12)]
                  "
                >
                  <motion.div
                    animate={
                      reduceMotion
                        ? {}
                        : {
                            rotate: 360
                          }
                    }
                    transition={{
                      duration: 18,
                      repeat: Infinity,
                      ease: "linear"
                    }}
                    className="
                      absolute inset-[-50%]
                      bg-[conic-gradient(from_0deg,transparent,rgba(34,211,238,0.3),transparent)]
                    "
                  />

                  <GraduationCap
                    size={27}
                    className="relative z-10 text-cyan-300"
                  />
                </motion.div>

                <div className="min-w-0 flex-1">

                  <div className="mb-1.5 flex items-center gap-2">
                    <span
                      className="
                        text-[8px] font-black uppercase
                        tracking-[0.32em] text-cyan-400
                      "
                    >
                      Knowledge & Growth
                    </span>

                    <span className="h-px w-8 bg-cyan-400/40" />

                    <Sparkles
                      size={11}
                      className="text-cyan-400"
                    />
                  </div>

                  <h3
                    className="
                      text-lg font-black uppercase
                      tracking-[0.10em] text-white
                      sm:text-xl md:text-2xl
                    "
                  >
                    Academic Journey
                  </h3>

                  <p
                    className="
                      mt-1 text-[9px] font-bold
                      uppercase tracking-[0.17em]
                      text-slate-500
                    "
                  >
                    Education & Qualifications
                  </p>
                </div>
              </div>

              <p
                className="
                  mt-7 max-w-lg text-xs
                  font-medium leading-7
                  text-slate-400 sm:text-[13px]
                "
              >
                A continuous journey of learning, discovery, and personal
                development. Every qualification represents a milestone
                in building knowledge, strengthening skills, and preparing
                for the opportunities of tomorrow.
              </p>

              <div
                className="
                  relative mt-7 h-px w-full
                  overflow-hidden bg-white/[0.08]
                "
              >
                <motion.div
                  animate={
                    reduceMotion
                      ? {}
                      : {
                          x: ["-100%", "300%"]
                        }
                  }
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "linear"
                  }}
                  className="
                    absolute inset-y-0 w-1/3
                    bg-gradient-to-r
                    from-transparent via-cyan-400
                    to-transparent
                  "
                />
              </div>
            </motion.div>

            {/* ACADEMIC TIMELINE */}

            <div
              className="
                relative ml-3 border-l
                border-cyan-400/20
                pl-7 sm:ml-5 sm:pl-10
              "
            >
              <motion.div
                initial={{ height: 0 }}
                whileInView={{ height: "100%" }}
                viewport={{ once: true }}
                transition={{
                  duration: 2.4,
                  ease: "easeInOut"
                }}
                className="
                  absolute left-[-1px] top-0
                  w-[2px]
                  bg-gradient-to-b
                  from-blue-500 via-cyan-300
                  to-purple-500
                  shadow-[0_0_16px_rgba(34,211,238,0.4)]
                "
              />

              <AnimatePresence initial={false}>
                {visibleEducation.map((item, index) => {
                  const Icon = item.icon;

                  return (
                    <motion.div
                      key={item.title}
                      initial={{
                        opacity: 0,
                        x: -30,
                        y: 20
                      }}
                      animate={{
                        opacity: 1,
                        x: 0,
                        y: 0
                      }}
                      exit={{
                        opacity: 0,
                        x: -20,
                        y: -10
                      }}
                      transition={{
                        duration: 0.7,
                        delay: index * 0.1,
                        ease: [0.22, 1, 0.36, 1]
                      }}
                      className="group relative pb-9 last:pb-0"
                    >

                      {/* TIMELINE NODE */}

                      <motion.div
                        whileHover={{ scale: 1.5 }}
                        className="
                          absolute -left-[35px] top-9
                          z-20 flex h-4 w-4
                          items-center justify-center
                          rounded-full border
                          border-cyan-300/80
                          bg-[#02040d]
                          shadow-[0_0_18px_rgba(34,211,238,0.5)]
                          sm:-left-[48px]
                        "
                      >
                        <span
                          className="
                            h-1.5 w-1.5 rounded-full
                            bg-cyan-300
                          "
                        />
                      </motion.div>

                      {/* PREMIUM CARD */}

                      <motion.div
                        whileHover={{
                          y: -6,
                          scale: 1.008
                        }}
                        transition={{
                          type: "spring",
                          stiffness: 230,
                          damping: 22
                        }}
                        className="
                          relative isolate overflow-hidden
                          rounded-[1.8rem]
                          border border-white/[0.08]
                          bg-gradient-to-br
                          from-slate-800/75
                          via-slate-900/80
                          to-[#070b17]
                          p-5
                          shadow-[0_18px_50px_rgba(0,0,0,0.25)]
                          backdrop-blur-2xl
                          transition-all duration-500
                          hover:border-cyan-400/35
                          hover:shadow-[0_20px_55px_rgba(34,211,238,0.09)]
                          sm:p-6
                        "
                      >
                        <div
                          className="
                            absolute inset-x-8 top-0
                            h-px
                            bg-gradient-to-r
                            from-transparent
                            via-cyan-300/60
                            to-transparent
                          "
                        />

                        <motion.div
                          initial={{ opacity: 0 }}
                          whileHover={{ opacity: 1 }}
                          className="
                            pointer-events-none
                            absolute -right-20 -top-24
                            h-60 w-60 rounded-full
                            bg-cyan-400/[0.10]
                            blur-[80px]
                          "
                        />

                        <motion.div
                          initial={{ opacity: 0 }}
                          whileHover={{ opacity: 1 }}
                          className="
                            pointer-events-none
                            absolute -bottom-24 -left-20
                            h-48 w-48 rounded-full
                            bg-blue-500/[0.08]
                            blur-[75px]
                          "
                        />

                        <div className="relative z-10">

                          {/* TOP INFORMATION */}

                          <div
                            className="
                              mb-6 flex flex-wrap
                              items-center justify-between gap-3
                            "
                          >
                            <div className="flex items-center gap-2">

                              <span
                                className="
                                  rounded-full border
                                  border-cyan-400/25
                                  bg-cyan-400/[0.08]
                                  px-3 py-1.5
                                  text-[8px] font-black
                                  uppercase tracking-[0.18em]
                                  text-cyan-300
                                "
                              >
                                {item.category}
                              </span>

                              <span
                                className="
                                  text-[8px] font-black
                                  tracking-widest text-slate-600
                                "
                              >
                                {String(index + 1).padStart(2, "0")}
                              </span>
                            </div>

                            <div
                              className="
                                flex items-center gap-2
                                rounded-full border
                                border-white/[0.07]
                                bg-white/[0.03]
                                px-3 py-1.5
                              "
                            >
                              <span
                                className="
                                  h-1.5 w-1.5 rounded-full
                                  bg-cyan-400
                                  shadow-[0_0_8px_rgba(34,211,238,0.7)]
                                "
                              />

                              <span
                                className="
                                  text-[8px] font-bold
                                  tracking-wider text-slate-400
                                "
                              >
                                {item.duration}
                              </span>
                            </div>
                          </div>

                          {/* TITLE */}

                          <div className="flex items-start gap-4">

                            <motion.div
                              whileHover={{
                                rotate: 10,
                                scale: 1.1
                              }}
                              transition={{
                                type: "spring",
                                stiffness: 300
                              }}
                              className="
                                flex h-12 w-12
                                flex-shrink-0
                                items-center justify-center
                                rounded-2xl border
                                border-cyan-400/20
                                bg-gradient-to-br
                                from-blue-500/20
                                to-cyan-400/[0.04]
                                shadow-[inset_0_0_20px_rgba(34,211,238,0.05)]
                                transition-all duration-500
                                group-hover:border-cyan-300/40
                                group-hover:shadow-[0_0_25px_rgba(34,211,238,0.12)]
                              "
                            >
                              <Icon
                                size={23}
                                className="text-cyan-300"
                              />
                            </motion.div>

                            <div className="min-w-0 flex-1">

                              <h4
                                className="
                                  text-base font-black
                                  leading-snug tracking-tight
                                  text-white
                                  transition-colors duration-300
                                  group-hover:text-cyan-200
                                  sm:text-lg
                                "
                              >
                                {item.title}
                              </h4>

                              <div className="mt-2 flex items-start gap-2">

                                <div
                                  className="
                                    mt-0.5 h-3.5 w-[2px]
                                    flex-shrink-0 rounded-full
                                    bg-cyan-400/50
                                  "
                                />

                                <p
                                  className="
                                    text-[9px] font-bold
                                    uppercase leading-relaxed
                                    tracking-[0.12em]
                                    text-slate-400 sm:text-[10px]
                                  "
                                >
                                  {item.institution}
                                </p>
                              </div>
                            </div>
                          </div>

                          {/* DIVIDER */}

                          <div
                            className="
                              my-6 h-px w-full
                              bg-gradient-to-r
                              from-cyan-400/25
                              via-white/[0.07]
                              to-transparent
                            "
                          />

                          {/* DESCRIPTION */}

                          <div className="relative">

                            <span
                              className="
                                absolute -left-1 -top-3
                                text-2xl font-serif
                                text-cyan-400/30
                              "
                            >
                              “
                            </span>

                            <p
                              className="
                                pl-4 text-xs font-medium
                                leading-7 text-slate-400
                                sm:text-[13px]
                              "
                            >
                              {item.description}
                            </p>
                          </div>

                          {/* CERTIFICATE BUTTON */}

                          {item.certificateUrl && (
                            <div
                              className="
                                mt-6 border-t
                                border-white/[0.06] pt-5
                              "
                            >
                              <motion.a
                                href={item.certificateUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                whileHover={{
                                  x: 5,
                                  scale: 1.015
                                }}
                                whileTap={{ scale: 0.97 }}
                                className="
                                  group/link inline-flex
                                  items-center gap-3
                                  rounded-xl border
                                  border-cyan-400/25
                                  bg-gradient-to-r
                                  from-cyan-400/[0.10]
                                  to-blue-500/[0.07]
                                  px-4 py-3
                                  text-[8px] font-black
                                  uppercase tracking-[0.2em]
                                  text-cyan-300
                                  transition-all duration-300
                                  hover:border-cyan-300/50
                                  hover:bg-cyan-400/[0.15]
                                  hover:text-white
                                  hover:shadow-[0_0_25px_rgba(34,211,238,0.10)]
                                "
                              >
                                <Award size={15} />

                                <span>View Certificate</span>

                                <ArrowRight
                                  size={14}
                                  className="
                                    transition-transform duration-300
                                    group-hover/link:translate-x-1
                                  "
                                />
                              </motion.a>
                            </div>
                          )}
                        </div>

                        <div
                          className="
                            pointer-events-none
                            absolute bottom-0 right-0
                            h-20 w-20
                            rounded-tl-full
                            border-l border-t
                            border-cyan-400/[0.06]
                            bg-cyan-400/[0.02]
                          "
                        />
                      </motion.div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>

            {/* VIEW MORE */}

            <motion.div
              {...motionProps(0.1)}
              className="ml-3 mt-10 sm:ml-5"
            >
              <motion.button
                type="button"
                whileHover={{
                  scale: 1.015,
                  y: -2
                }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setShowAllEducation((prev) => !prev)}
                aria-expanded={showAllEducation}
                className="
                  group relative flex w-full
                  items-center justify-center gap-3
                  overflow-hidden rounded-2xl
                  border border-cyan-400/25
                  bg-gradient-to-r
                  from-blue-500/[0.10]
                  via-cyan-500/[0.07]
                  to-purple-500/[0.10]
                  px-5 py-5
                  text-[9px] font-black
                  uppercase tracking-[0.23em]
                  text-cyan-300
                  shadow-[0_12px_35px_rgba(0,0,0,0.18)]
                  transition-all duration-500
                  hover:border-cyan-300/50
                  hover:shadow-[0_0_30px_rgba(34,211,238,0.12)]
                "
              >
                <motion.span
                  animate={
                    reduceMotion
                      ? {}
                      : {
                          x: ["-150%", "250%"]
                        }
                  }
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    repeatDelay: 2,
                    ease: "easeInOut"
                  }}
                  className="
                    pointer-events-none
                    absolute inset-y-0 w-1/3
                    skew-x-[-20deg]
                    bg-gradient-to-r
                    from-transparent
                    via-white/[0.08]
                    to-transparent
                  "
                />

                <span className="relative">
                  {showAllEducation
                    ? "Show Less"
                    : `Explore More · ${education.length - 3} More`}
                </span>

                <ChevronDown
                  size={16}
                  className={`
                    relative transition-transform duration-500
                    ${
                      showAllEducation
                        ? "rotate-180"
                        : "group-hover:translate-y-1"
                    }
                  `}
                />
              </motion.button>

              <p
                className="
                  mt-4 text-center
                  text-[8px] font-bold
                  uppercase tracking-[0.2em]
                  text-slate-600
                "
              >
                Every milestone is part of the journey
              </p>
            </motion.div>
          </div>

          {/* =====================================
              RIGHT SIDE
          ===================================== */}

          <div className="min-w-0 space-y-16">

            {/* SPORTS */}

            <div>
              <motion.div
                {...motionProps()}
                className="mb-9 flex items-center gap-4"
              >
                <motion.div
                  whileHover={{ rotate: -10, scale: 1.1 }}
                  className="
                    flex h-12 w-12 flex-shrink-0
                    items-center justify-center
                    rounded-2xl border
                    border-yellow-400/20
                    bg-yellow-400/[0.08]
                    shadow-[0_0_25px_rgba(234,179,8,0.06)]
                  "
                >
                  <Trophy size={24} className="text-yellow-400" />
                </motion.div>

                <div>
                  <h3
                    className="
                      text-lg font-black uppercase
                      tracking-wider text-white sm:text-xl
                    "
                  >
                    Sports & Activities
                  </h3>

                  <p
                    className="
                      mt-1 text-[9px] font-bold
                      uppercase tracking-[0.2em]
                      text-slate-500
                    "
                  >
                    Beyond Academics
                  </p>
                </div>

                <div
                  className="
                    h-px flex-grow
                    bg-gradient-to-r
                    from-yellow-400/40 to-transparent
                  "
                />
              </motion.div>

              <motion.div
                variants={stagger}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
                className="
                  grid grid-cols-2 gap-3
                  sm:grid-cols-3 sm:gap-4
                "
              >
                {sports.map((sport, i) => (
                  <motion.div
                    key={sport.name}
                    variants={reveal}
                    whileHover={{
                      y: -8,
                      scale: 1.035
                    }}
                    whileTap={{ scale: 0.97 }}
                    className={`
                      group relative flex min-h-[145px]
                      cursor-default flex-col
                      items-center justify-center
                      overflow-hidden rounded-[1.6rem]
                      border border-white/[0.07]
                      bg-gradient-to-br
                      ${sport.color}
                      to-slate-950/70
                      p-4 text-center
                      backdrop-blur-xl
                      transition-all duration-500
                      hover:border-white/20
                    `}
                    style={{
                      boxShadow: "0 10px 35px rgba(0,0,0,0.12)"
                    }}
                  >
                    <motion.div
                      initial={{ opacity: 0 }}
                      whileHover={{ opacity: 1 }}
                      className="
                        absolute inset-0
                        opacity-0 transition-opacity duration-500
                      "
                      style={{
                        background: `radial-gradient(circle at center, ${sport.glow}, transparent 75%)`
                      }}
                    />

                    <motion.span
                      animate={
                        reduceMotion
                          ? {}
                          : {
                              y: [0, -5, 0]
                            }
                      }
                      transition={{
                        duration: 3 + i * 0.3,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: i * 0.2
                      }}
                      whileHover={{
                        scale: 1.25,
                        rotate: 12
                      }}
                      className="
                        relative mb-4
                        text-4xl drop-shadow-lg
                      "
                    >
                      {sport.icon}
                    </motion.span>

                    <h4
                      className="
                        relative text-[9px]
                        font-black uppercase
                        tracking-[0.17em]
                        text-slate-200
                        transition-colors
                        group-hover:text-white
                        sm:text-[10px]
                      "
                    >
                      {sport.name}
                    </h4>

                    <motion.div
                      initial={{ width: 24 }}
                      whileHover={{ width: 50 }}
                      className="
                        relative mt-4 h-[2px]
                        rounded-full
                        bg-gradient-to-r
                        from-cyan-400 to-purple-400
                      "
                    />
                  </motion.div>
                ))}
              </motion.div>
            </div>

            {/* NATIONAL MERIT */}

            <motion.div
              {...motionProps()}
              whileHover={{ y: -7 }}
              className="
                group relative overflow-hidden
                rounded-[2rem]
                border border-yellow-400/20
                bg-gradient-to-br
                from-yellow-500/[0.10]
                via-slate-900/80
                to-[#080b15]
                p-6
                shadow-[0_20px_60px_rgba(0,0,0,0.25)]
                transition-all duration-500
                hover:border-yellow-400/40
                sm:p-8
              "
            >
              <motion.div
                animate={
                  reduceMotion
                    ? {}
                    : {
                        scale: [1, 1.3, 1],
                        opacity: [0.3, 0.7, 0.3]
                      }
                }
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="
                  absolute -right-16 -top-16
                  h-56 w-56 rounded-full
                  bg-yellow-400/15 blur-[75px]
                "
              />

              <motion.div
                animate={
                  reduceMotion
                    ? {}
                    : {
                        x: ["-150%", "250%"]
                      }
                }
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  repeatDelay: 4,
                  ease: "easeInOut"
                }}
                className="
                  pointer-events-none absolute
                  inset-y-0 w-1/3 skew-x-[-20deg]
                  bg-gradient-to-r
                  from-transparent via-white/[0.05]
                  to-transparent
                "
              />

              <div
                className="
                  relative z-10 flex flex-col
                  items-center gap-6 sm:flex-row
                "
              >
                <motion.div
                  animate={
                    reduceMotion
                      ? {}
                      : {
                          rotate: [0, 5, -5, 0],
                          scale: [1, 1.04, 1]
                        }
                  }
                  transition={{
                    duration: 6,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className="
                    flex h-20 w-20 flex-shrink-0
                    items-center justify-center
                    rounded-[1.7rem] border
                    border-yellow-300/30
                    bg-gradient-to-br
                    from-yellow-300 via-yellow-500
                    to-orange-600
                    shadow-[0_0_40px_rgba(234,179,8,0.25)]
                  "
                >
                  <Medal
                    size={40}
                    className="text-white drop-shadow-md"
                  />
                </motion.div>

                <div className="text-center sm:text-left">
                  <div
                    className="
                      mb-3 flex items-center
                      justify-center gap-2
                      sm:justify-start
                    "
                  >
                    <Crown size={13} className="text-yellow-400" />

                    <span
                      className="
                        text-[9px] font-black
                        uppercase tracking-[0.25em]
                        text-yellow-400
                      "
                    >
                      Special Recognition
                    </span>
                  </div>

                  <h4
                    className="
                      text-xl font-black uppercase
                      italic tracking-tight text-white
                      sm:text-2xl
                    "
                  >
                    National Merit Pass
                  </h4>

                  <p
                    className="
                      mt-3 text-[10px]
                      font-medium leading-6
                      text-slate-400 sm:text-xs
                    "
                  >
                    Recognition for excellence in the Dancing Event at{" "}
                    <span className="font-black text-yellow-400">
                      GUS Lanka
                    </span>.
                  </p>

                  <div
                    className="
                      mt-5 inline-flex items-center gap-2
                      text-[8px] font-black
                      uppercase tracking-[0.2em]
                      text-yellow-500/80
                    "
                  >
                    Achievement Highlight
                    <Star size={12} className="fill-yellow-400" />
                  </div>
                </div>
              </div>
            </motion.div>

            {/* BEYOND THE CODE */}

            <motion.div
              {...motionProps()}
              whileHover={{ y: -5 }}
              className="
                group relative overflow-hidden
                rounded-[2rem]
                border border-purple-400/15
                bg-gradient-to-br
                from-purple-500/[0.08]
                via-slate-900/75
                to-[#080b15]
                p-6
                shadow-[0_20px_60px_rgba(0,0,0,0.2)]
                transition-all duration-500
                hover:border-purple-400/30
                sm:p-8
              "
            >
              <motion.div
                animate={
                  reduceMotion
                    ? {}
                    : {
                        scale: [1, 1.25, 1],
                        opacity: [0.25, 0.55, 0.25]
                      }
                }
                transition={{
                  duration: 7,
                  repeat: Infinity
                }}
                className="
                  absolute -bottom-20 -right-10
                  h-56 w-56 rounded-full
                  bg-purple-500/15 blur-[80px]
                "
              />

              <div className="relative z-10">

                <div className="mb-6 flex items-center gap-4">
                  <motion.div
                    animate={
                      reduceMotion
                        ? {}
                        : {
                            rotate: [0, 10, -10, 0]
                          }
                    }
                    transition={{
                      duration: 5,
                      repeat: Infinity
                    }}
                    className="
                      flex h-12 w-12 flex-shrink-0
                      items-center justify-center
                      rounded-2xl border
                      border-purple-400/20
                      bg-purple-500/10
                    "
                  >
                    <Sparkles
                      size={22}
                      className="text-purple-400"
                    />
                  </motion.div>

                  <div>
                    <h3
                      className="
                        text-lg font-black uppercase
                        tracking-wider text-white
                      "
                    >
                      Beyond The Code
                    </h3>

                    <p
                      className="
                        mt-1 text-[9px] font-bold
                        uppercase tracking-[0.2em]
                        text-purple-300/60
                      "
                    >
                      Creativity & Innovation
                    </p>
                  </div>
                </div>

                <p
                  className="
                    mb-7 text-xs font-medium
                    leading-7 text-slate-400
                    sm:text-[13px]
                  "
                >
                  Technology is not just about writing code. I enjoy
                  combining technical knowledge with creativity to
                  create meaningful digital experiences and visual stories.
                </p>

                <div className="space-y-4">

                  {/* UI / UX */}

                  <motion.div
                    whileHover={{ x: 6 }}
                    className="
                      flex items-start gap-4
                      rounded-2xl border
                      border-white/[0.07]
                      bg-white/[0.025]
                      p-4 transition-all duration-300
                      hover:border-purple-400/35
                    "
                  >
                    <motion.div
                      whileHover={{
                        rotate: 12,
                        scale: 1.1
                      }}
                      className="
                        flex h-11 w-11 flex-shrink-0
                        items-center justify-center
                        rounded-xl bg-purple-500/10
                        text-purple-400
                      "
                    >
                      <Palette size={20} />
                    </motion.div>

                    <div className="min-w-0">
                      <h4
                        className="
                          text-[10px] font-black
                          uppercase tracking-wider text-white
                        "
                      >
                        UI/UX & Brand Design
                      </h4>

                      <p
                        className="
                          mt-2 text-[10px]
                          font-medium leading-5
                          text-slate-500
                        "
                      >
                        Creating modern interfaces, elegant layouts,
                        visual identities, and user-focused experiences.
                      </p>
                    </div>
                  </motion.div>

                  {/* CINEMATIC EDITING */}

                  <motion.div
                    whileHover={{ x: 6 }}
                    className="
                      flex items-start gap-4
                      rounded-2xl border
                      border-white/[0.07]
                      bg-white/[0.025]
                      p-4 transition-all duration-300
                      hover:border-cyan-400/35
                    "
                  >
                    <motion.div
                      whileHover={{
                        rotate: -12,
                        scale: 1.1
                      }}
                      className="
                        flex h-11 w-11 flex-shrink-0
                        items-center justify-center
                        rounded-xl bg-cyan-500/10
                        text-cyan-400
                      "
                    >
                      <Camera size={20} />
                    </motion.div>

                    <div className="min-w-0">
                      <h4
                        className="
                          text-[10px] font-black
                          uppercase tracking-wider text-white
                        "
                      >
                        Cinematic Editing
                      </h4>

                      <p
                        className="
                          mt-2 text-[10px]
                          font-medium leading-5
                          text-slate-500
                        "
                      >
                        Exploring cinematic visuals, creative video
                        editing, automotive aesthetics, and storytelling.
                      </p>
                    </div>
                  </motion.div>
                </div>

                <div
                  className="
                    mt-7 flex items-center gap-3
                    border-t border-white/[0.07]
                    pt-5
                  "
                >
                  <Zap size={13} className="text-purple-400" />

                  <span
                    className="
                      text-[8px] font-black
                      uppercase tracking-[0.23em]
                      text-slate-500
                    "
                  >
                    Learning · Creating · Innovating
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* =====================================
            FOOTER
        ===================================== */}

        <motion.div
          {...motionProps()}
          className="
            relative mt-24 overflow-hidden
            border-t border-white/[0.07]
            pt-12 text-center
          "
        >
          <motion.div
            animate={
              reduceMotion
                ? {}
                : {
                    scaleX: [0.3, 1, 0.3],
                    opacity: [0.3, 0.8, 0.3]
                  }
            }
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="
              absolute left-1/2 top-0
              h-px w-48 -translate-x-1/2
              bg-gradient-to-r
              from-transparent via-cyan-400
              to-transparent
            "
          />

          <p
            className="
              text-[9px] font-black
              uppercase tracking-[0.35em]
              text-slate-600
            "
          >
            The Journey Never Ends
          </p>

          <motion.h3
            animate={
              reduceMotion
                ? {}
                : {
                    opacity: [0.8, 1, 0.8]
                  }
            }
            transition={{
              duration: 4,
              repeat: Infinity
            }}
            className="
              mt-5 text-xl font-black
              uppercase tracking-tight
              text-white sm:text-2xl md:text-3xl
            "
          >
            Always Learning.
            <span
              className="
                ml-2 bg-gradient-to-r
                from-cyan-400 to-purple-400
                bg-clip-text text-transparent
              "
            >
              Always Growing.
            </span>
          </motion.h3>

          <p
            className="
              mt-4 text-xs font-medium
              text-slate-500
            "
          >
            Building tomorrow, one achievement at a time.
          </p>

          <div className="mt-8 flex justify-center gap-2">
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                animate={
                  reduceMotion
                    ? {}
                    : {
                        opacity: [0.3, 1, 0.3],
                        scale: [0.8, 1.2, 0.8]
                      }
                }
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: i * 0.3
                }}
                className="
                  h-1.5 w-1.5 rounded-full
                  bg-cyan-400
                "
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Journey;
