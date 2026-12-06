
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
  ShieldCheck
} from 'lucide-react';

import { motion, AnimatePresence } from 'framer-motion';

const Journey = () => {
  const [showAllEducation, setShowAllEducation] = useState(false);

  const education = [
    {
      title: "Secondary Education",
      institution: "Mahinda Rajapaksha College, Matara",
      duration: "2016 – 2025",
      category: "EDUCATION",
      description:
        "Built a strong academic foundation while developing an early passion for technology, innovation, and creative problem-solving.",
      icon: GraduationCap,
      accent: "blue"
    },
    {
      title: "C Programming Certification",
      institution: "DP Education IT Campus",
      duration: "May 2026",
      category: "CERTIFICATION",
      description:
        "Successfully completed foundational training in C programming, covering programming structures, procedural logic, problem-solving, and fundamental algorithms.",
      icon: Code2,
      accent: "cyan",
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
      accent: "cyan",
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
      accent: "emerald"
    },
    {
      title: "Professional Communication & Skills",
      institution: "British Council, Sun Vision English Academy & SNIT",
      duration: "Professional Development",
      category: "SKILL DEVELOPMENT",
      description:
        "Developing English communication, professional language skills, and mathematical problem-solving abilities through structured learning.",
      icon: ShieldCheck,
      accent: "pink"
    },
    {
      title: "Higher Education",
      institution: "Sri Lanka Institute of Information Technology",
      duration: "Expected",
      category: "FUTURE EDUCATION",
      description:
        "Aspiring to pursue a BSc (Hons) in Information Technology, building advanced knowledge in software development, networking, cybersecurity, and emerging technologies.",
      icon: BookOpen,
      accent: "purple"
    }
  ];

  const sports = [
    { name: "Cricket", icon: "🏏", color: "from-blue-500/20" },
    { name: "Volleyball", icon: "🏐", color: "from-orange-500/20" },
    { name: "Karate", icon: "🥋", color: "from-red-500/20" },
    { name: "Football", icon: "⚽", color: "from-sky-500/20" },
    { name: "Throwball", icon: "🏐", color: "from-green-500/20" },
    { name: "Chess", icon: "♟️", color: "from-purple-500/20" }
  ];

  const visibleEducation = showAllEducation
    ? education
    : education.slice(0, 3);

  return (
    <section
      id="journey"
      className="
        relative
        isolate
        overflow-hidden
        bg-[#020617]
        px-5
        py-24
        sm:px-6
        md:px-8
        lg:px-10
        lg:py-32
      "
    >
      {/* BACKGROUND ATMOSPHERE */}

      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-[-10%] top-[5%] h-[400px] w-[400px] rounded-full bg-blue-600/[0.08] blur-[150px]" />

        <div className="absolute bottom-[5%] right-[-10%] h-[450px] w-[450px] rounded-full bg-purple-600/[0.07] blur-[160px]" />

        <div className="absolute left-[45%] top-[45%] h-[300px] w-[300px] rounded-full bg-cyan-500/[0.035] blur-[130px]" />

        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:65px_65px] opacity-30" />
      </div>

      <div className="container relative z-10 mx-auto max-w-7xl">

        {/* SECTION HEADER */}

        <div className="mb-16 flex flex-col items-center text-center md:mb-24">

          <motion.div
            initial={{ opacity: 0, y: -15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="
              mb-7
              inline-flex
              items-center
              gap-3
              rounded-full
              border
              border-blue-500/20
              bg-blue-500/[0.06]
              px-5
              py-2
              backdrop-blur-xl
            "
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-60" />
              <span className="relative h-2 w-2 rounded-full bg-cyan-400" />
            </span>

            <span className="text-[9px] font-black uppercase tracking-[0.3em] text-blue-300 sm:text-[10px]">
              My Journey · My Growth
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="
              text-4xl
              font-black
              uppercase
              leading-[1.05]
              tracking-[-0.06em]
              text-white
              sm:text-5xl
              md:text-6xl
              lg:text-7xl
            "
          >
            STORY &{" "}
            <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-purple-500 bg-clip-text italic text-transparent">
              ACHIEVEMENTS
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.7 }}
            className="
              mt-7
              max-w-2xl
              text-sm
              font-medium
              leading-7
              text-slate-400
              sm:text-base
            "
          >
            Every achievement tells a story. Exploring knowledge,
            developing new skills, and building a future through
            continuous learning and passion.
          </motion.p>

          <div className="mt-8 h-[2px] w-24 rounded-full bg-gradient-to-r from-transparent via-cyan-400 to-transparent" />

        </div>

        {/* MAIN GRID */}

        <div className="grid items-start gap-16 lg:grid-cols-[1.08fr_0.92fr] lg:gap-20">

          {/* LEFT SIDE - EDUCATION */}

          <div className="min-w-0">

            {/* HEADING */}

            <div className="mb-10 flex items-center gap-4">

              <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-2xl border border-blue-500/20 bg-blue-500/10">
                <GraduationCap size={24} className="text-blue-400" />
              </div>

              <div className="min-w-0">
                <h3 className="text-lg font-black uppercase tracking-wider text-white sm:text-xl">
                  Academic Journey
                </h3>

                <p className="mt-1 text-[9px] font-bold uppercase tracking-[0.2em] text-slate-500">
                  Education & Qualifications
                </p>
              </div>

              <div className="h-px flex-grow bg-gradient-to-r from-blue-500/40 to-transparent" />

            </div>

            {/* EDUCATION TIMELINE */}

            <div className="relative ml-3 border-l border-slate-700/60 pl-7 sm:ml-5 sm:pl-10">

              <AnimatePresence initial={false}>

                {visibleEducation.map((item, index) => {
                  const Icon = item.icon;

                  return (
                    <motion.div
                      key={item.title}
                      initial={{ opacity: 0, y: 18, x: -10 }}
                      animate={{ opacity: 1, y: 0, x: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{
                        duration: 0.4,
                        delay: index * 0.07
                      }}
                      className="group relative pb-6 last:pb-0 sm:pb-7"
                    >

                      {/* TIMELINE NODE */}

                      <div className="
                        absolute
                        -left-[35px]
                        top-7
                        flex
                        h-4
                        w-4
                        items-center
                        justify-center
                        rounded-full
                        border-2
                        border-slate-700
                        bg-[#020617]
                        transition-all
                        duration-300
                        group-hover:border-cyan-400
                        group-hover:shadow-[0_0_15px_rgba(34,211,238,0.4)]
                        sm:-left-[48px]
                      ">
                        <div className="h-1.5 w-1.5 rounded-full bg-slate-500 transition-colors group-hover:bg-cyan-400" />
                      </div>

                      {/* EDUCATION CARD */}

                      <div className="
                        relative
                        overflow-hidden
                        rounded-[1.6rem]
                        border
                        border-white/[0.07]
                        bg-slate-900/40
                        p-5
                        backdrop-blur-xl
                        transition-all
                        duration-500
                        hover:-translate-y-1
                        hover:border-blue-400/25
                        hover:bg-slate-800/50
                        hover:shadow-[0_15px_45px_rgba(0,0,0,0.2)]
                        sm:p-6
                      ">

                        <div className="absolute -right-16 -top-16 h-36 w-36 rounded-full bg-blue-500/[0.05] blur-3xl transition-all duration-500 group-hover:bg-blue-400/[0.12]" />

                        <div className="relative z-10">

                          {/* TOP ROW */}

                          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">

                            <span className="rounded-full border border-cyan-500/15 bg-cyan-500/[0.07] px-3 py-1.5 text-[8px] font-black uppercase tracking-[0.2em] text-cyan-400">
                              {item.category}
                            </span>

                            <span className="text-[9px] font-bold tracking-wider text-slate-500 sm:text-[10px]">
                              {item.duration}
                            </span>

                          </div>

                          {/* TITLE */}

                          <div className="flex items-start gap-4">

                            <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl border border-white/[0.06] bg-white/[0.04] transition-all duration-300 group-hover:border-cyan-400/20 group-hover:bg-cyan-400/10">
                              <Icon size={21} className="text-cyan-400" />
                            </div>

                            <div className="min-w-0 flex-1">

                              <h4 className="text-base font-black leading-snug tracking-tight text-white transition-colors group-hover:text-cyan-300 sm:text-lg">
                                {item.title}
                              </h4>

                              <p className="mt-1.5 text-[9px] font-bold uppercase leading-relaxed tracking-wide text-slate-400 sm:text-[10px]">
                                {item.institution}
                              </p>

                            </div>

                          </div>

                          {/* DESCRIPTION */}

                          <p className="mt-4 text-xs font-medium leading-6 text-slate-400 sm:text-[13px]">
                            {item.description}
                          </p>

                          {/* CERTIFICATE */}

                          {item.certificateUrl && (
                            <div className="mt-5 border-t border-white/[0.06] pt-4">

                              <a
                                href={item.certificateUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="
                                  inline-flex
                                  items-center
                                  gap-2
                                  text-[9px]
                                  font-black
                                  uppercase
                                  tracking-[0.18em]
                                  text-cyan-400
                                  transition-all
                                  duration-300
                                  hover:gap-4
                                  hover:text-white
                                "
                              >
                                <Award size={14} />
                                View Certificate
                                <ArrowRight size={13} />
                              </a>

                            </div>
                          )}

                        </div>

                      </div>

                    </motion.div>
                  );
                })}

              </AnimatePresence>

            </div>

            {/* VIEW MORE BUTTON */}

            {education.length > 3 && (

              <div className="ml-3 mt-8 sm:ml-5">

                <button
                  type="button"
                  onClick={() =>
                    setShowAllEducation(!showAllEducation)
                  }
                  aria-expanded={showAllEducation}
                  className="
                    group
                    inline-flex
                    w-full
                    items-center
                    justify-center
                    gap-3
                    rounded-2xl
                    border
                    border-blue-500/20
                    bg-blue-500/[0.06]
                    px-5
                    py-4
                    text-[10px]
                    font-black
                    uppercase
                    tracking-[0.2em]
                    text-blue-300
                    transition-all
                    duration-300
                    hover:border-cyan-400/40
                    hover:bg-cyan-400/[0.08]
                    hover:text-cyan-300
                  "
                >

                  {showAllEducation
                    ? "Show Less"
                    : `View More Education (${education.length - 3})`}

                  <ChevronDown
                    size={16}
                    className={`transition-transform duration-300 ${
                      showAllEducation ? "rotate-180" : "group-hover:translate-y-1"
                    }`}
                  />

                </button>

              </div>

            )}

          </div>

          {/* RIGHT SIDE */}

          <div className="min-w-0 space-y-14">

            {/* SPORTS SECTION */}

            <div>

              <div className="mb-9 flex items-center gap-4">

                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-2xl border border-yellow-500/20 bg-yellow-500/10">
                  <Trophy size={23} className="text-yellow-400" />
                </div>

                <div>
                  <h3 className="text-lg font-black uppercase tracking-wider text-white sm:text-xl">
                    Sports & Activities
                  </h3>

                  <p className="mt-1 text-[9px] font-bold uppercase tracking-[0.2em] text-slate-500">
                    Beyond Academics
                  </p>
                </div>

                <div className="h-px flex-grow bg-gradient-to-r from-yellow-500/40 to-transparent" />

              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">

                {sports.map((sport, i) => (

                  <motion.div
                    key={sport.name}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.5,
                      delay: i * 0.07
                    }}
                    whileHover={{ y: -6, scale: 1.025 }}
                    className={`
                      group
                      relative
                      flex
                      min-h-[135px]
                      flex-col
                      items-center
                      justify-center
                      overflow-hidden
                      rounded-[1.5rem]
                      border
                      border-white/[0.07]
                      bg-gradient-to-br
                      ${sport.color}
                      to-slate-900/20
                      p-4
                      text-center
                      backdrop-blur-xl
                      transition-all
                      duration-300
                      hover:border-white/20
                    `}
                  >

                    <div className="absolute -right-8 -top-8 h-20 w-20 rounded-full bg-white/[0.03] blur-2xl transition-all duration-500 group-hover:bg-white/[0.08]" />

                    <span className="relative mb-4 text-4xl transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6">
                      {sport.icon}
                    </span>

                    <h4 className="relative text-[9px] font-black uppercase tracking-[0.16em] text-slate-200 sm:text-[10px]">
                      {sport.name}
                    </h4>

                    <div className="mt-3 h-[2px] w-7 rounded-full bg-white/15 transition-all duration-300 group-hover:w-12 group-hover:bg-cyan-400" />

                  </motion.div>

                ))}

              </div>

            </div>

            {/* NATIONAL ACHIEVEMENT */}

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              whileHover={{ y: -5 }}
              className="
                group
                relative
                overflow-hidden
                rounded-[2rem]
                border
                border-yellow-500/15
                bg-gradient-to-br
                from-yellow-500/[0.08]
                via-slate-900/70
                to-slate-950
                p-6
                shadow-2xl
                transition-all
                duration-500
                hover:border-yellow-400/30
                sm:p-8
              "
            >

              <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full bg-yellow-500/[0.10] blur-[70px] transition-all duration-500 group-hover:bg-yellow-400/20" />

              <div className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-yellow-500/30 to-transparent" />

              <div className="relative z-10 flex flex-col items-center gap-6 sm:flex-row">

                <div className="
                  flex
                  h-20
                  w-20
                  flex-shrink-0
                  items-center
                  justify-center
                  rounded-3xl
                  border
                  border-yellow-300/30
                  bg-gradient-to-br
                  from-yellow-400
                  to-orange-600
                  shadow-[0_0_35px_rgba(234,179,8,0.2)]
                  transition-transform
                  duration-500
                  group-hover:rotate-6
                  group-hover:scale-105
                ">
                  <Medal size={38} className="text-white" />
                </div>

                <div className="text-center sm:text-left">

                  <div className="mb-3 flex items-center justify-center gap-2 sm:justify-start">
                    <Star size={12} className="fill-yellow-400 text-yellow-400" />

                    <span className="text-[9px] font-black uppercase tracking-[0.25em] text-yellow-400">
                      Special Recognition
                    </span>
                  </div>

                  <h4 className="text-xl font-black uppercase italic tracking-tight text-white sm:text-2xl">
                    National Merit Pass
                  </h4>

                  <p className="mt-3 text-[10px] font-medium leading-6 text-slate-400 sm:text-xs">
                    Recognition for excellence in the Dancing Event at{" "}
                    <span className="font-black text-yellow-400">
                      GUS Lanka
                    </span>.
                  </p>

                  <div className="mt-5 inline-flex items-center gap-2 text-[8px] font-black uppercase tracking-[0.2em] text-yellow-500/70">
                    Achievement Highlight
                    <Star size={12} />
                  </div>

                </div>

              </div>

            </motion.div>

            {/* BEYOND THE CODE */}

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              whileHover={{ y: -4 }}
              className="
                group
                relative
                overflow-hidden
                rounded-[2rem]
                border
                border-purple-500/15
                bg-gradient-to-br
                from-purple-500/[0.07]
                via-slate-900/60
                to-slate-950
                p-6
                shadow-xl
                transition-all
                duration-500
                hover:border-purple-400/30
                sm:p-8
              "
            >

              <div className="absolute -bottom-16 -right-10 h-48 w-48 rounded-full bg-purple-500/[0.10] blur-[75px] transition-all duration-500 group-hover:bg-purple-500/20" />

              <div className="relative z-10">

                <div className="mb-5 flex items-center gap-4">

                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-2xl border border-purple-400/20 bg-purple-500/10">
                    <Sparkles size={22} className="text-purple-400" />
                  </div>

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

                  {/* DESIGN */}

                  <div className="
                    flex
                    items-start
                    gap-4
                    rounded-2xl
                    border
                    border-white/[0.06]
                    bg-white/[0.025]
                    p-4
                    transition-all
                    duration-300
                    hover:border-purple-400/25
                    hover:bg-purple-500/[0.06]
                  ">

                    <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-purple-500/10 text-purple-400">
                      <Palette size={20} />
                    </div>

                    <div className="min-w-0">

                      <h4 className="text-[10px] font-black uppercase tracking-wider text-white">
                        UI/UX & Brand Design
                      </h4>

                      <p className="mt-2 text-[10px] font-medium leading-5 text-slate-500">
                        Creating modern interfaces, elegant layouts,
                        visual identities, and user-focused experiences.
                      </p>

                    </div>

                  </div>

                  {/* CINEMATIC */}

                  <div className="
                    flex
                    items-start
                    gap-4
                    rounded-2xl
                    border
                    border-white/[0.06]
                    bg-white/[0.025]
                    p-4
                    transition-all
                    duration-300
                    hover:border-cyan-400/25
                    hover:bg-cyan-500/[0.05]
                  ">

                    <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-400">
                      <Camera size={20} />
                    </div>

                    <div className="min-w-0">

                      <h4 className="text-[10px] font-black uppercase tracking-wider text-white">
                        Cinematic Editing
                      </h4>

                      <p className="mt-2 text-[10px] font-medium leading-5 text-slate-500">
                        Exploring cinematic visuals, creative video
                        editing, automotive aesthetics, and storytelling.
                      </p>

                    </div>

                  </div>

                </div>

                {/* BOTTOM LABEL */}

                <div className="mt-7 flex items-center gap-3 border-t border-white/[0.06] pt-5">

                  <div className="h-1.5 w-1.5 rounded-full bg-purple-400 shadow-[0_0_10px_rgba(192,132,252,0.7)]" />

                  <span className="text-[8px] font-black uppercase tracking-[0.22em] text-slate-500">
                    Learning · Creating · Innovating
                  </span>

                </div>

              </div>

            </motion.div>

          </div>

        </div>

        {/* BOTTOM MESSAGE */}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="
            mt-24
            border-t
            border-white/[0.06]
            pt-10
            text-center
          "
        >

          <p className="text-[9px] font-black uppercase tracking-[0.3em] text-slate-600">
            The Journey Never Ends
          </p>

          <h3 className="
            mt-4
            text-xl
            font-black
            uppercase
            tracking-tight
            text-white
            sm:text-2xl
          ">
            Always Learning. Always Growing.
          </h3>

          <p className="mt-3 text-xs font-medium text-slate-500">
            Building tomorrow, one achievement at a time.
          </p>

        </motion.div>

      </div>

    </section>
  );
};

export default Journey;
