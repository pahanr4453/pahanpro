
import { useState } from 'react';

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
} from 'lucide-react';

import {
  motion,
  AnimatePresence,
  useReducedMotion
} from 'framer-motion';

/* ================================
   ANIMATION PRESETS
================================ */

const reveal = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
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

const Journey = () => {
  const [showAllEducation, setShowAllEducation] = useState(false);
  const reduceMotion = useReducedMotion();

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
      icon: Palette
    },
    {
      title: "Professional Communication & Skills",
      institution: "British Council, Sun Vision English Academy & SNIT",
      duration: "Professional Development",
      category: "SKILL DEVELOPMENT",
      description:
        "Developing English communication, professional language skills, and mathematical problem-solving abilities through structured learning.",
      icon: ShieldCheck
    },
    {
      title: "Higher Education",
      institution: "Sri Lanka Institute of Information Technology",
      duration: "Expected",
      category: "FUTURE EDUCATION",
      description:
        "Aspiring to pursue a BSc (Hons) in Information Technology, developing advanced knowledge in software development, networking, cybersecurity, and emerging technologies.",
      icon: BookOpen
    }
  ];

  const sports = [
    { name: "Cricket", icon: "🏏", color: "from-blue-500/20", glow: "rgba(59,130,246,0.3)" },
    { name: "Volleyball", icon: "🏐", color: "from-orange-500/20", glow: "rgba(249,115,22,0.3)" },
    { name: "Karate", icon: "🥋", color: "from-red-500/20", glow: "rgba(239,68,68,0.3)" },
    { name: "Football", icon: "⚽", color: "from-sky-500/20", glow: "rgba(14,165,233,0.3)" },
    { name: "Throwball", icon: "🏐", color: "from-green-500/20", glow: "rgba(34,197,94,0.3)" },
    { name: "Chess", icon: "♟️", color: "from-purple-500/20", glow: "rgba(168,85,247,0.3)" }
  ];

  const visibleEducation = showAllEducation
    ? education
    : education.slice(0, 3);

  const motionProps = (delay = 0) => ({
    initial: reduceMotion ? false : "hidden",
    whileInView: "visible",
    viewport: { once: true, amount: 0.15 },
    variants: {
      hidden: { opacity: 0, y: reduceMotion ? 0 : 35 },
      visible: {
        opacity: 1,
        y: 0,
        transition: {
          duration: reduceMotion ? 0 : 0.8,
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
        relative
        isolate
        overflow-hidden
        bg-[#02040d]
        px-5
        py-24
        sm:px-6
        md:px-8
        lg:px-10
        lg:py-32
      "
    >

      {/* =================================
          CINEMATIC BACKGROUND
      ================================= */}

      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">

        {/* Animated blue light */}

        <motion.div
          animate={reduceMotion ? {} : {
            x: [0, 100, -40, 0],
            y: [0, 60, 120, 0],
            scale: [1, 1.2, 0.9, 1]
          }}
          transition={{
            duration: 24,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="
            absolute
            -left-40
            top-0
            h-[500px]
            w-[500px]
            rounded-full
            bg-blue-600/[0.10]
            blur-[150px]
          "
        />

        {/* Purple light */}

        <motion.div
          animate={reduceMotion ? {} : {
            x: [0, -80, 40, 0],
            y: [0, -50, 70, 0],
            scale: [1, 0.85, 1.15, 1]
          }}
          transition={{
            duration: 29,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="
            absolute
            -right-40
            top-[25%]
            h-[550px]
            w-[550px]
            rounded-full
            bg-purple-600/[0.09]
            blur-[170px]
          "
        />

        {/* Cyan light */}

        <motion.div
          animate={reduceMotion ? {} : {
            x: [0, 70, -50, 0],
            y: [0, 80, -30, 0]
          }}
          transition={{
            duration: 32,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="
            absolute
            bottom-0
            left-[30%]
            h-[400px]
            w-[400px]
            rounded-full
            bg-cyan-500/[0.06]
            blur-[150px]
          "
        />

        {/* Grid texture */}

        <div className="
          absolute
          inset-0
          bg-[linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)]
          bg-[size:70px_70px]
          opacity-30
        " />

        {/* Floating particles */}

        {[...Array(18)].map((_, i) => (
          <motion.div
            key={i}
            animate={reduceMotion ? {} : {
              y: [0, -35 - (i % 4) * 10, 0],
              x: [0, (i % 2 === 0 ? 15 : -15), 0],
              opacity: [0.08, 0.65, 0.08],
              scale: [0.7, 1.3, 0.7]
            }}
            transition={{
              duration: 8 + (i % 5) * 2,
              repeat: Infinity,
              delay: i * 0.35,
              ease: "easeInOut"
            }}
            className={`
              absolute
              h-1
              w-1
              rounded-full
              ${i % 3 === 0 ? "bg-purple-400" : i % 3 === 1 ? "bg-cyan-400" : "bg-blue-400"}
            `}
            style={{
              left: `${(i * 17 + 5) % 100}%`,
              top: `${(i * 23 + 8) % 100}%`
            }}
          />
        ))}

      </div>

      <div className="container relative z-10 mx-auto max-w-7xl">

        {/* =================================
            PREMIUM HEADER
        ================================= */}

        <div className="mb-20 flex flex-col items-center text-center lg:mb-28">

          <motion.div
            {...motionProps()}
            className="
              group
              mb-8
              inline-flex
              items-center
              gap-3
              rounded-full
              border
              border-cyan-400/20
              bg-cyan-400/[0.06]
              px-5
              py-2.5
              shadow-[0_0_30px_rgba(34,211,238,0.06)]
              backdrop-blur-xl
            "
          >

            <motion.span
              animate={reduceMotion ? {} : {
                scale: [1, 1.5, 1],
                opacity: [1, 0.5, 1]
              }}
              transition={{ duration: 2, repeat: Infinity }}
              className="h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.8)]"
            />

            <span className="text-[9px] font-black uppercase tracking-[0.32em] text-cyan-300 sm:text-[10px]">
              My Journey · My Evolution
            </span>

            <Sparkles size={13} className="text-cyan-400" />

          </motion.div>

          {/* Animated title */}

          <motion.h2
            {...motionProps(0.1)}
            className="
              text-4xl
              font-black
              uppercase
              leading-[1.05]
              tracking-[-0.065em]
              text-white
              sm:text-5xl
              md:text-6xl
              lg:text-7xl
            "
          >
            STORY &{" "}

            <span className="
              bg-gradient-to-r
              from-blue-400
              via-cyan-300
              to-purple-500
              bg-clip-text
              italic
              text-transparent
            ">
              ACHIEVEMENTS
            </span>
          </motion.h2>

          <motion.p
            {...motionProps(0.2)}
            className="
              mt-7
              max-w-2xl
              text-sm
              font-medium
              leading-8
              text-slate-400
              sm:text-base
            "
          >
            A journey shaped by education, creativity, determination,
            and the constant pursuit of excellence.
          </motion.p>

          {/* Animated divider */}

          <div className="relative mt-9 h-[2px] w-32 overflow-hidden rounded-full bg-white/10">

            <motion.div
              animate={reduceMotion ? {} : { x: [-130, 130] }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "linear"
              }}
              className="
                absolute
                inset-y-0
                w-1/2
                bg-gradient-to-r
                from-transparent
                via-cyan-400
                to-transparent
              "
            />

          </div>

        </div>

        {/* =================================
            MAIN CONTENT GRID
        ================================= */}

        <div className="
          grid
          items-start
          gap-16
          lg:grid-cols-[1.08fr_0.92fr]
          lg:gap-20
        ">

          {/* =================================
              ACADEMIC JOURNEY
          ================================= */}

          <div className="min-w-0">

            <motion.div
              {...motionProps()}
              className="mb-11 flex items-center gap-4"
            >

              <motion.div
                whileHover={{ rotate: 8, scale: 1.1 }}
                className="
                  flex
                  h-13
                  w-13
                  flex-shrink-0
                  items-center
                  justify-center
                  rounded-2xl
                  border
                  border-blue-400/25
                  bg-blue-500/10
                  p-3
                  shadow-[0_0_25px_rgba(59,130,246,0.08)]
                "
              >
                <GraduationCap size={25} className="text-blue-400" />
              </motion.div>

              <div>
                <h3 className="text-lg font-black uppercase tracking-wider text-white sm:text-xl">
                  Academic Journey
                </h3>

                <p className="mt-1 text-[9px] font-bold uppercase tracking-[0.2em] text-slate-500">
                  Education & Qualifications
                </p>
              </div>

              <div className="h-px flex-grow bg-gradient-to-r from-blue-500/50 to-transparent" />

            </motion.div>

            {/* Timeline */}

            <div className="relative ml-3 border-l border-blue-400/20 pl-7 sm:ml-5 sm:pl-10">

              {/* Animated timeline line */}

              <motion.div
                initial={{ height: 0 }}
                whileInView={{ height: "100%" }}
                viewport={{ once: true }}
                transition={{
                  duration: 2.5,
                  ease: "easeInOut"
                }}
                className="
                  absolute
                  left-[-1px]
                  top-0
                  w-[2px]
                  bg-gradient-to-b
                  from-blue-500
                  via-cyan-400
                  to-purple-500
                  shadow-[0_0_12px_rgba(34,211,238,0.3)]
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
                        x: -35,
                        y: 15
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
                        duration: 0.65,
                        delay: index * 0.09,
                        ease: [0.22, 1, 0.36, 1]
                      }}
                      className="group relative pb-7 last:pb-0"
                    >

                      {/* Timeline node */}

                      <motion.div
                        whileHover={{ scale: 1.6 }}
                        className="
                          absolute
                          -left-[35px]
                          top-7
                          z-10
                          h-4
                          w-4
                          rounded-full
                          border-2
                          border-cyan-400/70
                          bg-[#02040d]
                          shadow-[0_0_15px_rgba(34,211,238,0.35)]
                          sm:-left-[48px]
                        "
                      />

                      {/* Main card */}

                      <motion.div
                        whileHover={{
                          y: -6,
                          scale: 1.012
                        }}
                        transition={{
                          type: "spring",
                          stiffness: 260,
                          damping: 20
                        }}
                        className="
                          relative
                          overflow-hidden
                          rounded-[1.6rem]
                          border
                          border-white/[0.07]
                          bg-slate-900/45
                          p-5
                          backdrop-blur-2xl
                          transition-colors
                          duration-500
                          hover:border-cyan-400/30
                          hover:bg-slate-800/60
                          hover:shadow-[0_15px_50px_rgba(0,0,0,0.25)]
                          sm:p-6
                        "
                      >

                        {/* Card animated glow */}

                        <motion.div
                          initial={{ opacity: 0 }}
                          whileHover={{ opacity: 1 }}
                          className="
                            pointer-events-none
                            absolute
                            -right-20
                            -top-20
                            h-48
                            w-48
                            rounded-full
                            bg-cyan-400/[0.10]
                            blur-[65px]
                          "
                        />

                        <div className="relative z-10">

                          {/* Card top */}

                          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">

                            <span className="
                              rounded-full
                              border
                              border-cyan-400/20
                              bg-cyan-400/[0.07]
                              px-3
                              py-1.5
                              text-[8px]
                              font-black
                              uppercase
                              tracking-[0.2em]
                              text-cyan-300
                            ">
                              {item.category}
                            </span>

                            <span className="text-[9px] font-bold tracking-wider text-slate-500">
                              {item.duration}
                            </span>

                          </div>

                          {/* Icon and title */}

                          <div className="flex items-start gap-4">

                            <motion.div
                              whileHover={{
                                rotate: 12,
                                scale: 1.12
                              }}
                              transition={{
                                type: "spring",
                                stiffness: 300
                              }}
                              className="
                                flex
                                h-12
                                w-12
                                flex-shrink-0
                                items-center
                                justify-center
                                rounded-2xl
                                border
                                border-white/[0.07]
                                bg-white/[0.04]
                                shadow-inner
                                transition-colors
                                group-hover:border-cyan-400/30
                                group-hover:bg-cyan-400/10
                              "
                            >
                              <Icon size={22} className="text-cyan-400" />
                            </motion.div>

                            <div className="min-w-0 flex-1">

                              <h4 className="
                                text-base
                                font-black
                                leading-snug
                                tracking-tight
                                text-white
                                transition-colors
                                duration-300
                                group-hover:text-cyan-300
                                sm:text-lg
                              ">
                                {item.title}
                              </h4>

                              <p className="
                                mt-2
                                text-[9px]
                                font-bold
                                uppercase
                                leading-relaxed
                                tracking-wide
                                text-slate-400
                                sm:text-[10px]
                              ">
                                {item.institution}
                              </p>

                            </div>

                          </div>

                          {/* Description */}

                          <p className="
                            mt-5
                            text-xs
                            font-medium
                            leading-7
                            text-slate-400
                            sm:text-[13px]
                          ">
                            {item.description}
                          </p>

                          {/* Certificate link */}

                          {item.certificateUrl && (

                            <div className="mt-5 border-t border-white/[0.06] pt-4">

                              <motion.a
                                href={item.certificateUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                whileHover={{ x: 5 }}
                                className="
                                  inline-flex
                                  items-center
                                  gap-2
                                  text-[9px]
                                  font-black
                                  uppercase
                                  tracking-[0.18em]
                                  text-cyan-400
                                  transition-colors
                                  hover:text-white
                                "
                              >
                                <Award size={14} />
                                View Certificate
                                <ArrowRight size={13} />
                              </motion.a>

                            </div>

                          )}

                        </div>

                      </motion.div>

                    </motion.div>
                  );
                })}

              </AnimatePresence>

            </div>

            {/* VIEW MORE */}

            <motion.div
              {...motionProps(0.1)}
              className="ml-3 mt-9 sm:ml-5"
            >

              <motion.button
                type="button"
                whileHover={{ scale: 1.015 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setShowAllEducation(!showAllEducation)}
                aria-expanded={showAllEducation}
                className="
                  group
                  relative
                  flex
                  w-full
                  items-center
                  justify-center
                  gap-3
                  overflow-hidden
                  rounded-2xl
                  border
                  border-blue-400/20
                  bg-gradient-to-r
                  from-blue-500/[0.09]
                  to-purple-500/[0.07]
                  px-5
                  py-4
                  text-[9px]
                  font-black
                  uppercase
                  tracking-[0.2em]
                  text-cyan-300
                  transition-all
                  duration-300
                  hover:border-cyan-400/40
                  hover:shadow-[0_0_25px_rgba(34,211,238,0.09)]
                "
              >

                <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/[0.06] to-transparent transition-transform duration-700 group-hover:translate-x-full" />

                <span className="relative">
                  {showAllEducation
                    ? "Show Less"
                    : `Explore More · ${education.length - 3} More`}
                </span>

                <ChevronDown
                  size={16}
                  className={`relative transition-transform duration-500 ${
                    showAllEducation
                      ? "rotate-180"
                      : "group-hover:translate-y-1"
                  }`}
                />

              </motion.button>

            </motion.div>

          </div>

          {/* =================================
              RIGHT SIDE
          ================================= */}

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
                    flex
                    h-13
                    w-13
                    flex-shrink-0
                    items-center
                    justify-center
                    rounded-2xl
                    border
                    border-yellow-400/20
                    bg-yellow-400/[0.08]
                    p-3
                    shadow-[0_0_25px_rgba(234,179,8,0.06)]
                  "
                >
                  <Trophy size={24} className="text-yellow-400" />
                </motion.div>

                <div>
                  <h3 className="text-lg font-black uppercase tracking-wider text-white sm:text-xl">
                    Sports & Activities
                  </h3>

                  <p className="mt-1 text-[9px] font-bold uppercase tracking-[0.2em] text-slate-500">
                    Beyond Academics
                  </p>
                </div>

                <div className="h-px flex-grow bg-gradient-to-r from-yellow-400/40 to-transparent" />

              </motion.div>

              <motion.div
                variants={stagger}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
                className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4"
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
                      group
                      relative
                      flex
                      min-h-[145px]
                      cursor-default
                      flex-col
                      items-center
                      justify-center
                      overflow-hidden
                      rounded-[1.6rem]
                      border
                      border-white/[0.07]
                      bg-gradient-to-br
                      ${sport.color}
                      to-slate-950/70
                      p-4
                      text-center
                      backdrop-blur-xl
                      transition-all
                      duration-500
                      hover:border-white/20
                    `}
                    style={{
                      boxShadow: "0 10px 35px rgba(0,0,0,0.12)"
                    }}
                  >

                    {/* Individual glow */}

                    <motion.div
                      initial={{ opacity: 0 }}
                      whileHover={{ opacity: 1 }}
                      className="
                        absolute
                        inset-0
                        opacity-0
                        transition-opacity
                        duration-500
                      "
                      style={{
                        background: `radial-gradient(circle at center, ${sport.glow}, transparent 75%)`
                      }}
                    />

                    <motion.span
                      animate={reduceMotion ? {} : {
                        y: [0, -5, 0]
                      }}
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
                      className="relative mb-4 text-4xl drop-shadow-lg"
                    >
                      {sport.icon}
                    </motion.span>

                    <h4 className="
                      relative
                      text-[9px]
                      font-black
                      uppercase
                      tracking-[0.17em]
                      text-slate-200
                      transition-colors
                      group-hover:text-white
                      sm:text-[10px]
                    ">
                      {sport.name}
                    </h4>

                    <motion.div
                      initial={{ width: 24 }}
                      whileHover={{ width: 50 }}
                      className="relative mt-4 h-[2px] rounded-full bg-gradient-to-r from-cyan-400 to-purple-400"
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
                group
                relative
                overflow-hidden
                rounded-[2rem]
                border
                border-yellow-400/20
                bg-gradient-to-br
                from-yellow-500/[0.10]
                via-slate-900/80
                to-[#080b15]
                p-6
                shadow-[0_20px_60px_rgba(0,0,0,0.25)]
                transition-all
                duration-500
                hover:border-yellow-400/40
                sm:p-8
              "
            >

              {/* Gold ambient light */}

              <motion.div
                animate={reduceMotion ? {} : {
                  scale: [1, 1.3, 1],
                  opacity: [0.3, 0.7, 0.3]
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="
                  absolute
                  -right-16
                  -top-16
                  h-56
                  w-56
                  rounded-full
                  bg-yellow-400/15
                  blur-[75px]
                "
              />

              {/* Shine */}

              <motion.div
                animate={reduceMotion ? {} : {
                  x: ["-150%", "250%"]
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  repeatDelay: 4,
                  ease: "easeInOut"
                }}
                className="
                  pointer-events-none
                  absolute
                  inset-y-0
                  w-1/3
                  skew-x-[-20deg]
                  bg-gradient-to-r
                  from-transparent
                  via-white/[0.05]
                  to-transparent
                "
              />

              <div className="relative z-10 flex flex-col items-center gap-6 sm:flex-row">

                <motion.div
                  animate={reduceMotion ? {} : {
                    rotate: [0, 5, -5, 0],
                    scale: [1, 1.04, 1]
                  }}
                  transition={{
                    duration: 6,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className="
                    flex
                    h-20
                    w-20
                    flex-shrink-0
                    items-center
                    justify-center
                    rounded-[1.7rem]
                    border
                    border-yellow-300/30
                    bg-gradient-to-br
                    from-yellow-300
                    via-yellow-500
                    to-orange-600
                    shadow-[0_0_40px_rgba(234,179,8,0.25)]
                  "
                >
                  <Medal size={40} className="text-white drop-shadow-md" />
                </motion.div>

                <div className="text-center sm:text-left">

                  <div className="mb-3 flex items-center justify-center gap-2 sm:justify-start">

                    <Crown size={13} className="text-yellow-400" />

                    <span className="text-[9px] font-black uppercase tracking-[0.25em] text-yellow-400">
                      Special Recognition
                    </span>

                  </div>

                  <h4 className="
                    text-xl
                    font-black
                    uppercase
                    italic
                    tracking-tight
                    text-white
                    sm:text-2xl
                  ">
                    National Merit Pass
                  </h4>

                  <p className="mt-3 text-[10px] font-medium leading-6 text-slate-400 sm:text-xs">
                    Recognition for excellence in the Dancing Event at{" "}
                    <span className="font-black text-yellow-400">
                      GUS Lanka
                    </span>.
                  </p>

                  <div className="mt-5 inline-flex items-center gap-2 text-[8px] font-black uppercase tracking-[0.2em] text-yellow-500/80">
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
                group
                relative
                overflow-hidden
                rounded-[2rem]
                border
                border-purple-400/15
                bg-gradient-to-br
                from-purple-500/[0.08]
                via-slate-900/75
                to-[#080b15]
                p-6
                shadow-[0_20px_60px_rgba(0,0,0,0.2)]
                transition-all
                duration-500
                hover:border-purple-400/30
                sm:p-8
              "
            >

              <motion.div
                animate={reduceMotion ? {} : {
                  scale: [1, 1.25, 1],
                  opacity: [0.25, 0.55, 0.25]
                }}
                transition={{
                  duration: 7,
                  repeat: Infinity
                }}
                className="
                  absolute
                  -bottom-20
                  -right-10
                  h-56
                  w-56
                  rounded-full
                  bg-purple-500/15
                  blur-[80px]
                "
              />

              <div className="relative z-10">

                {/* Heading */}

                <div className="mb-6 flex items-center gap-4">

                  <motion.div
                    animate={reduceMotion ? {} : {
                      rotate: [0, 10, -10, 0]
                    }}
                    transition={{
                      duration: 5,
                      repeat: Infinity
                    }}
                    className="
                      flex
                      h-12
                      w-12
                      flex-shrink-0
                      items-center
                      justify-center
                      rounded-2xl
                      border
                      border-purple-400/20
                      bg-purple-500/10
                    "
                  >
                    <Sparkles size={22} className="text-purple-400" />
                  </motion.div>

                  <div>
                    <h3 className="text-lg font-black uppercase tracking-wider text-white">
                      Beyond The Code
                    </h3>

                    <p className="mt-1 text-[9px] font-bold uppercase tracking-[0.2em] text-purple-300/60">
                      Creativity & Innovation
                    </p>
                  </div>

                </div>

                <p className="mb-7 text-xs font-medium leading-7 text-slate-400 sm:text-[13px]">
                  Technology is not just about writing code. I enjoy
                  combining technical knowledge with creativity to
                  create meaningful digital experiences and visual stories.
                </p>

                <div className="space-y-4">

                  {/* UI UX */}

                  <motion.div
                    whileHover={{
                      x: 6,
                      borderColor: "rgba(192,132,252,0.35)"
                    }}
                    className="
                      flex
                      items-start
                      gap-4
                      rounded-2xl
                      border
                      border-white/[0.07]
                      bg-white/[0.025]
                      p-4
                      transition-all
                      duration-300
                    "
                  >

                    <motion.div
                      whileHover={{ rotate: 12, scale: 1.1 }}
                      className="
                        flex
                        h-11
                        w-11
                        flex-shrink-0
                        items-center
                        justify-center
                        rounded-xl
                        bg-purple-500/10
                        text-purple-400
                      "
                    >
                      <Palette size={20} />
                    </motion.div>

                    <div className="min-w-0">

                      <h4 className="text-[10px] font-black uppercase tracking-wider text-white">
                        UI/UX & Brand Design
                      </h4>

                      <p className="mt-2 text-[10px] font-medium leading-5 text-slate-500">
                        Creating modern interfaces, elegant layouts,
                        visual identities, and user-focused experiences.
                      </p>

                    </div>

                  </motion.div>

                  {/* CINEMATIC */}

                  <motion.div
                    whileHover={{
                      x: 6,
                      borderColor: "rgba(34,211,238,0.35)"
                    }}
                    className="
                      flex
                      items-start
                      gap-4
                      rounded-2xl
                      border
                      border-white/[0.07]
                      bg-white/[0.025]
                      p-4
                      transition-all
                      duration-300
                    "
                  >

                    <motion.div
                      whileHover={{ rotate: -12, scale: 1.1 }}
                      className="
                        flex
                        h-11
                        w-11
                        flex-shrink-0
                        items-center
                        justify-center
                        rounded-xl
                        bg-cyan-500/10
                        text-cyan-400
                      "
                    >
                      <Camera size={20} />
                    </motion.div>

                    <div className="min-w-0">

                      <h4 className="text-[10px] font-black uppercase tracking-wider text-white">
                        Cinematic Editing
                      </h4>

                      <p className="mt-2 text-[10px] font-medium leading-5 text-slate-500">
                        Exploring cinematic visuals, creative video
                        editing, automotive aesthetics, and storytelling.
                      </p>

                    </div>

                  </motion.div>

                </div>

                {/* Footer */}

                <div className="mt-7 flex items-center gap-3 border-t border-white/[0.07] pt-5">

                  <Zap size={13} className="text-purple-400" />

                  <span className="text-[8px] font-black uppercase tracking-[0.23em] text-slate-500">
                    Learning · Creating · Innovating
                  </span>

                </div>

              </div>

            </motion.div>

          </div>

        </div>

        {/* =================================
            CINEMATIC FOOTER
        ================================= */}

        <motion.div
          {...motionProps()}
          className="
            relative
            mt-24
            overflow-hidden
            border-t
            border-white/[0.07]
            pt-12
            text-center
          "
        >

          <motion.div
            animate={reduceMotion ? {} : {
              scaleX: [0.3, 1, 0.3],
              opacity: [0.3, 0.8, 0.3]
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="
              absolute
              left-1/2
              top-0
              h-px
              w-48
              -translate-x-1/2
              bg-gradient-to-r
              from-transparent
              via-cyan-400
              to-transparent
            "
          />

          <p className="
            text-[9px]
            font-black
            uppercase
            tracking-[0.35em]
            text-slate-600
          ">
            The Journey Never Ends
          </p>

          <motion.h3
            animate={reduceMotion ? {} : {
              opacity: [0.8, 1, 0.8]
            }}
            transition={{
              duration: 4,
              repeat: Infinity
            }}
            className="
              mt-5
              text-xl
              font-black
              uppercase
              tracking-tight
              text-white
              sm:text-2xl
              md:text-3xl
            "
          >
            Always Learning.
            <span className="
              ml-2
              bg-gradient-to-r
              from-cyan-400
              to-purple-400
              bg-clip-text
              text-transparent
            ">
              Always Growing.
            </span>
          </motion.h3>

          <p className="mt-4 text-xs font-medium text-slate-500">
            Building tomorrow, one achievement at a time.
          </p>

          <div className="mt-8 flex justify-center gap-2">

            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                animate={reduceMotion ? {} : {
                  opacity: [0.3, 1, 0.3],
                  scale: [0.8, 1.2, 0.8]
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: i * 0.3
                }}
                className="h-1.5 w-1.5 rounded-full bg-cyan-400"
              />
            ))}

          </div>

        </motion.div>

      </div>

    </section>
  );
};

export default Journey;
