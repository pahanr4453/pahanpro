
{/* =================================
    ULTRA PREMIUM ACADEMIC JOURNEY
================================= */}

<div className="min-w-0">

  {/* PREMIUM ACADEMIC HEADER */}

  <motion.div
    {...motionProps()}
    className="mb-12"
  >
    <div className="mb-5 flex items-center gap-3">

      <div className="
        relative flex h-14 w-14 flex-shrink-0
        items-center justify-center overflow-hidden
        rounded-2xl border border-cyan-400/25
        bg-gradient-to-br from-blue-500/20
        via-cyan-500/10 to-purple-500/10
        shadow-[0_0_35px_rgba(34,211,238,0.12)]
      ">
        <motion.div
          animate={reduceMotion ? {} : { rotate: 360 }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "linear"
          }}
          className="
            absolute inset-[-50%]
            bg-[conic-gradient(from_0deg,transparent,rgba(34,211,238,0.25),transparent)]
          "
        />

        <GraduationCap
          size={27}
          className="relative z-10 text-cyan-300"
        />
      </div>

      <div className="min-w-0">
        <div className="mb-1 flex items-center gap-2">
          <span className="
            text-[8px] font-black uppercase
            tracking-[0.32em] text-cyan-400
          ">
            Knowledge & Growth
          </span>

          <span className="h-px w-8 bg-cyan-400/40" />
        </div>

        <h3 className="
          text-xl font-black uppercase
          tracking-[0.12em] text-white
          sm:text-2xl
        ">
          Academic Journey
        </h3>

        <p className="
          mt-1 text-[9px] font-semibold
          uppercase tracking-[0.19em]
          text-slate-500
        ">
          Education · Qualifications · Future
        </p>
      </div>

    </div>

    <p className="
      max-w-md text-xs font-medium
      leading-7 text-slate-400
    ">
      Every milestone represents a step towards knowledge,
      personal development, and a future shaped by technology.
    </p>

    <div className="
      relative mt-7 h-px w-full
      overflow-hidden bg-white/[0.07]
    ">
      <motion.div
        animate={reduceMotion ? {} : { x: ["-100%", "250%"] }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "linear"
        }}
        className="
          absolute inset-y-0 w-1/3
          bg-gradient-to-r from-transparent
          via-cyan-400 to-transparent
        "
      />
    </div>
  </motion.div>

  {/* ACADEMIC TIMELINE */}

  <div className="
    relative ml-3 border-l
    border-cyan-400/20 pl-7
    sm:ml-5 sm:pl-10
  ">

    <motion.div
      initial={{ height: 0 }}
      whileInView={{ height: "100%" }}
      viewport={{ once: true }}
      transition={{
        duration: 2.2,
        ease: "easeInOut"
      }}
      className="
        absolute left-[-1px] top-0
        w-[2px]
        bg-gradient-to-b
        from-blue-500 via-cyan-300
        to-purple-500
        shadow-[0_0_15px_rgba(34,211,238,0.4)]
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
              x: -25,
              y: 15
            }}
            animate={{
              opacity: 1,
              x: 0,
              y: 0
            }}
            exit={{
              opacity: 0,
              x: -15
            }}
            transition={{
              duration: 0.65,
              delay: index * 0.08,
              ease: [0.22, 1, 0.36, 1]
            }}
            className="group relative pb-8 last:pb-0"
          >

            {/* TIMELINE NODE */}

            <motion.div
              whileHover={{ scale: 1.5 }}
              className="
                absolute -left-[35px] top-8
                z-20 flex h-4 w-4
                items-center justify-center
                rounded-full border
                border-cyan-300/70
                bg-[#02040d]
                shadow-[0_0_18px_rgba(34,211,238,0.5)]
                sm:-left-[48px]
              "
            >
              <span className="
                h-1.5 w-1.5 rounded-full
                bg-cyan-300
              " />
            </motion.div>

            {/* PREMIUM CARD */}

            <motion.div
              whileHover={{
                y: -5,
                scale: 1.008
              }}
              transition={{
                type: "spring",
                stiffness: 240,
                damping: 22
              }}
              className="
                relative isolate overflow-hidden
                rounded-[1.7rem]
                border border-white/[0.08]
                bg-gradient-to-br
                from-slate-800/70
                via-slate-900/70
                to-[#070b17]
                p-5 backdrop-blur-2xl
                shadow-[0_15px_45px_rgba(0,0,0,0.22)]
                transition-all duration-500
                hover:border-cyan-400/30
                hover:shadow-[0_20px_55px_rgba(34,211,238,0.08)]
                sm:p-6
              "
            >

              {/* TOP EDGE */}

              <div className="
                absolute inset-x-8 top-0
                h-px bg-gradient-to-r
                from-transparent via-cyan-300/50
                to-transparent
              " />

              {/* AMBIENT GLOW */}

              <motion.div
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
                className="
                  pointer-events-none absolute
                  -right-20 -top-24
                  h-56 w-56 rounded-full
                  bg-cyan-400/[0.10]
                  blur-[75px]
                "
              />

              <div className="relative z-10">

                {/* CARD TOP */}

                <div className="
                  mb-6 flex flex-wrap
                  items-center justify-between gap-3
                ">

                  <div className="flex items-center gap-2">

                    <span className="
                      rounded-full border
                      border-cyan-400/20
                      bg-cyan-400/[0.07]
                      px-3 py-1.5
                      text-[8px] font-black
                      uppercase tracking-[0.2em]
                      text-cyan-300
                    ">
                      {item.category}
                    </span>

                    <span className="
                      text-[8px] font-bold
                      tracking-wider text-slate-600
                    ">
                      / 0{index + 1}
                    </span>

                  </div>

                  <span className="
                    rounded-full border
                    border-white/[0.06]
                    bg-white/[0.025]
                    px-3 py-1.5
                    text-[8px] font-bold
                    tracking-wider text-slate-400
                  ">
                    {item.duration}
                  </span>

                </div>

                {/* TITLE AREA */}

                <div className="flex items-start gap-4">

                  <motion.div
                    whileHover={{
                      rotate: 8,
                      scale: 1.08
                    }}
                    className="
                      relative flex h-12 w-12
                      flex-shrink-0 items-center
                      justify-center overflow-hidden
                      rounded-2xl border
                      border-cyan-400/20
                      bg-gradient-to-br
                      from-blue-500/15
                      to-cyan-400/[0.04]
                      shadow-[inset_0_0_18px_rgba(34,211,238,0.04)]
                      transition-all duration-500
                      group-hover:border-cyan-300/40
                      group-hover:shadow-[0_0_25px_rgba(34,211,238,0.12)]
                    ">
                    <Icon
                      size={22}
                      className="text-cyan-300"
                    />
                  </motion.div>

                  <div className="min-w-0 flex-1">

                    <h4 className="
                      text-base font-black
                      leading-snug tracking-tight
                      text-white transition-colors
                      duration-300
                      group-hover:text-cyan-200
                      sm:text-lg
                    ">
                      {item.title}
                    </h4>

                    <p className="
                      mt-2 text-[9px]
                      font-bold uppercase
                      leading-relaxed tracking-[0.12em]
                      text-slate-400 sm:text-[10px]
                    ">
                      {item.institution}
                    </p>

                  </div>

                </div>

                {/* DIVIDER */}

                <div className="
                  my-5 h-px w-full
                  bg-gradient-to-r
                  from-cyan-400/20
                  via-white/[0.06]
                  to-transparent
                " />

                {/* DESCRIPTION */}

                <p className="
                  text-xs font-medium
                  leading-7 text-slate-400
                  sm:text-[13px]
                ">
                  {item.description}
                </p>

                {/* CERTIFICATE */}

                {item.certificateUrl && (

                  <div className="
                    mt-6 border-t
                    border-white/[0.06] pt-4
                  ">

                    <motion.a
                      href={item.certificateUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ x: 5 }}
                      className="
                        group/link inline-flex
                        items-center gap-2
                        rounded-full border
                        border-cyan-400/20
                        bg-cyan-400/[0.05]
                        px-4 py-2.5
                        text-[8px] font-black
                        uppercase tracking-[0.2em]
                        text-cyan-300
                        transition-all duration-300
                        hover:border-cyan-300/40
                        hover:bg-cyan-400/10
                        hover:text-white
                      "
                    >
                      <Award size={13} />

                      View Certificate

                      <ArrowRight
                        size={13}
                        className="
                          transition-transform
                          group-hover/link:translate-x-1
                        "
                      />
                    </motion.a>

                  </div>

                )}

              </div>

              {/* BOTTOM CORNER DETAIL */}

              <div className="
                absolute bottom-0 right-0
                h-16 w-16 rounded-tl-full
                border-l border-t
                border-cyan-400/[0.06]
                bg-cyan-400/[0.015]
              " />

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
        group relative flex w-full
        items-center justify-center gap-3
        overflow-hidden rounded-2xl
        border border-cyan-400/20
        bg-gradient-to-r
        from-blue-500/[0.09]
        via-cyan-500/[0.06]
        to-purple-500/[0.08]
        px-5 py-4
        text-[9px] font-black
        uppercase tracking-[0.22em]
        text-cyan-300
        shadow-[0_8px_30px_rgba(0,0,0,0.15)]
        transition-all duration-500
        hover:border-cyan-300/40
        hover:shadow-[0_0_30px_rgba(34,211,238,0.10)]
      "
    >

      <span className="
        absolute inset-0
        -translate-x-full
        bg-gradient-to-r
        from-transparent
        via-white/[0.07]
        to-transparent
        transition-transform duration-1000
        group-hover:translate-x-full
      " />

      <span className="relative">
        {showAllEducation
          ? "Show Less"
          : `Explore More · ${education.length - 3} More`}
      </span>

      <ChevronDown
        size={16}
        className={`
          relative transition-transform duration-500
          ${showAllEducation
            ? "rotate-180"
            : "group-hover:translate-y-1"}
        `}
      />

    </motion.button>

  </motion.div>

</div>
