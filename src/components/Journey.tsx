
{/* =====================================================
    ULTRA PREMIUM ACADEMIC EXPERIENCE
===================================================== */}

<div className="relative min-w-0">

  {/* ACADEMIC AMBIENT LIGHT */}

  <div className="
    pointer-events-none absolute
    -left-20 top-20 -z-10
    h-72 w-72 rounded-full
    bg-blue-500/[0.07] blur-[100px]
  " />

  <div className="
    pointer-events-none absolute
    -right-16 bottom-20 -z-10
    h-64 w-64 rounded-full
    bg-purple-500/[0.07] blur-[100px]
  " />

  {/* =========================================
      SECTION HEADER
  ========================================= */}

  <motion.div
    {...motionProps()}
    className="relative mb-12"
  >

    <div className="flex items-center gap-4">

      {/* ICON */}

      <motion.div
        whileHover={{ rotate: 8, scale: 1.08 }}
        transition={{ type: "spring", stiffness: 250 }}
        className="
          relative flex h-14 w-14 flex-shrink-0
          items-center justify-center
          overflow-hidden rounded-2xl
          border border-cyan-400/25
          bg-gradient-to-br
          from-blue-500/20
          via-cyan-500/10
          to-purple-500/20
          shadow-[0_0_35px_rgba(34,211,238,0.12)]
        "
      >

        <motion.div
          animate={reduceMotion ? {} : { rotate: 360 }}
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

      {/* HEADING */}

      <div className="min-w-0 flex-1">

        <div className="mb-1.5 flex items-center gap-2">

          <span className="
            text-[8px] font-black
            uppercase tracking-[0.32em]
            text-cyan-400
          ">
            Knowledge & Growth
          </span>

          <span className="h-px w-8 bg-cyan-400/40" />

          <Sparkles
            size={11}
            className="text-cyan-400"
          />

        </div>

        <h3 className="
          text-lg font-black uppercase
          tracking-[0.10em] text-white
          sm:text-xl md:text-2xl
        ">
          Academic Journey
        </h3>

        <p className="
          mt-1 text-[9px] font-bold
          uppercase tracking-[0.17em]
          text-slate-500
        ">
          Education & Qualifications
        </p>

      </div>

    </div>

    {/* DESCRIPTION */}

    <p className="
      mt-7 max-w-lg
      text-xs font-medium
      leading-7 text-slate-400
      sm:text-[13px]
    ">
      A continuous journey of learning, discovery, and personal
      development. Every qualification represents a milestone
      in building knowledge, strengthening skills, and preparing
      for the opportunities of tomorrow.
    </p>

    {/* HEADER DIVIDER */}

    <div className="
      relative mt-7 h-px w-full
      overflow-hidden bg-white/[0.08]
    ">

      <motion.div
        animate={reduceMotion ? {} : {
          x: ["-100%", "300%"]
        }}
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

  {/* =========================================
      ACADEMIC TIMELINE
  ========================================= */}

  <div className="
    relative ml-3
    border-l border-cyan-400/20
    pl-7 sm:ml-5 sm:pl-10
  ">

    {/* ANIMATED TIMELINE */}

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
        from-blue-500
        via-cyan-300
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
              delay: index * 0.10,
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
                rounded-full
                border border-cyan-300/80
                bg-[#02040d]
                shadow-[0_0_18px_rgba(34,211,238,0.5)]
                sm:-left-[48px]
              "
            >

              <span className="
                h-1.5 w-1.5
                rounded-full bg-cyan-300
              " />

            </motion.div>

            {/* =================================
                ACADEMIC CARD
            ================================= */}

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
                relative isolate
                overflow-hidden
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

              {/* TOP LIGHT LINE */}

              <div className="
                absolute inset-x-8 top-0
                h-px
                bg-gradient-to-r
                from-transparent
                via-cyan-300/60
                to-transparent
              " />

              {/* CARD GLOW */}

              <motion.div
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.4 }}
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
                transition={{ duration: 0.4 }}
                className="
                  pointer-events-none
                  absolute -bottom-24 -left-20
                  h-48 w-48 rounded-full
                  bg-blue-500/[0.08]
                  blur-[75px]
                "
              />

              <div className="relative z-10">

                {/* CARD TOP INFORMATION */}

                <div className="
                  mb-6 flex flex-wrap
                  items-center justify-between gap-3
                ">

                  <div className="flex items-center gap-2">

                    <span className="
                      rounded-full
                      border border-cyan-400/25
                      bg-cyan-400/[0.08]
                      px-3 py-1.5
                      text-[8px] font-black
                      uppercase tracking-[0.18em]
                      text-cyan-300
                    ">
                      {item.category}
                    </span>

                    <span className="
                      text-[8px] font-black
                      tracking-widest text-slate-600
                    ">
                      0{index + 1}
                    </span>

                  </div>

                  <div className="
                    flex items-center gap-2
                    rounded-full
                    border border-white/[0.07]
                    bg-white/[0.03]
                    px-3 py-1.5
                  ">

                    <span className="
                      h-1.5 w-1.5
                      rounded-full bg-cyan-400
                      shadow-[0_0_8px_rgba(34,211,238,0.7)]
                    " />

                    <span className="
                      text-[8px] font-bold
                      tracking-wider text-slate-400
                    ">
                      {item.duration}
                    </span>

                  </div>

                </div>

                {/* TITLE AND ICON */}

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
                      relative flex h-13 w-13
                      flex-shrink-0
                      items-center justify-center
                      rounded-2xl
                      border border-cyan-400/20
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

                    <h4 className="
                      text-base font-black
                      leading-snug tracking-tight
                      text-white
                      transition-colors duration-300
                      group-hover:text-cyan-200
                      sm:text-lg
                    ">
                      {item.title}
                    </h4>

                    <div className="
                      mt-2 flex items-start gap-2
                    ">

                      <div className="
                        mt-0.5 h-3.5 w-[2px]
                        flex-shrink-0
                        rounded-full bg-cyan-400/50
                      " />

                      <p className="
                        text-[9px] font-bold
                        uppercase leading-relaxed
                        tracking-[0.12em]
                        text-slate-400
                        sm:text-[10px]
                      ">
                        {item.institution}
                      </p>

                    </div>

                  </div>

                </div>

                {/* ELEGANT DIVIDER */}

                <div className="
                  my-6 h-px w-full
                  bg-gradient-to-r
                  from-cyan-400/25
                  via-white/[0.07]
                  to-transparent
                " />

                {/* DESCRIPTION */}

                <div className="relative">

                  <span className="
                    absolute -left-1 -top-3
                    text-2xl font-serif
                    text-cyan-400/30
                  ">
                    “
                  </span>

                  <p className="
                    pl-4 text-xs
                    font-medium leading-7
                    text-slate-400
                    sm:text-[13px]
                  ">
                    {item.description}
                  </p>

                </div>

                {/* CERTIFICATE BUTTON */}

                {item.certificateUrl && (

                  <div className="
                    mt-6 border-t
                    border-white/[0.06]
                    pt-5
                  ">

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
                        group/link
                        inline-flex items-center
                        gap-3 rounded-xl
                        border border-cyan-400/25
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

                      <span>
                        View Certificate
                      </span>

                      <ArrowRight
                        size={14}
                        className="
                          transition-transform
                          duration-300
                          group-hover/link:translate-x-1
                        "
                      />

                    </motion.a>

                  </div>

                )}

              </div>

              {/* CARD CORNER DETAIL */}

              <div className="
                pointer-events-none
                absolute bottom-0 right-0
                h-20 w-20
                rounded-tl-full
                border-l border-t
                border-cyan-400/[0.06]
                bg-cyan-400/[0.02]
              " />

            </motion.div>

          </motion.div>

        );

      })}

    </AnimatePresence>

  </div>

  {/* =========================================
      VIEW MORE BUTTON
  ========================================= */}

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
      onClick={() => setShowAllEducation(!showAllEducation)}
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

      {/* BUTTON SHINE */}

      <motion.span
        animate={reduceMotion ? {} : {
          x: ["-150%", "250%"]
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          repeatDelay: 2,
          ease: "easeInOut"
        }}
        className="
          pointer-events-none
          absolute inset-y-0
          w-1/3 skew-x-[-20deg]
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
          ${showAllEducation
            ? "rotate-180"
            : "group-hover:translate-y-1"}
        `}
      />

    </motion.button>

    <p className="
      mt-4 text-center
      text-[8px] font-bold
      uppercase tracking-[0.2em]
      text-slate-600
    ">
      Every milestone is part of the journey
    </p>

  </motion.div>

</div>
