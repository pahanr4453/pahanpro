
import React from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import {
  Globe,
  Terminal,
  Palette,
  Cloud,
  Layout,
  FileCode,
  Monitor,
  Database,
  Code2,
  Layers,
  Github,
  Smartphone,
  Server,
  BrainCircuit,
  CloudCog,
  ShieldCheck,
  Cpu,
  Network,
  Boxes,
  Workflow
} from 'lucide-react';

interface SubSkill {
  name: string;
  level: number;
  icon: React.ReactNode;
}

interface SkillGroup {
  category: string;
  icon: React.ReactNode;
  colorClass: string;
  items: SubSkill[];
}

function Skills() {
  // Mouse interaction
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, {
    stiffness: 50,
    damping: 20
  });

  const springY = useSpring(mouseY, {
    stiffness: 50,
    damping: 20
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (window.innerWidth < 768) return;

    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;

    mouseX.set((clientX - innerWidth / 2) / 30);
    mouseY.set((clientY - innerHeight / 2) / 30);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  // ==========================================
  // CURRENT TECHNICAL SKILLS
  // ==========================================

  const skillGroups: SkillGroup[] = [
    {
      category: 'Web Development',
      icon: <Globe size={42} className="text-blue-400" />,
      colorClass: 'from-blue-500 to-cyan-400',
      items: [
        {
          name: 'HTML5',
          level: 95,
          icon: <Layout size={18} />
        },
        {
          name: 'CSS3 / Tailwind',
          level: 85,
          icon: <Palette size={18} />
        },
        {
          name: 'JavaScript',
          level: 75,
          icon: <FileCode size={18} />
        },
        {
          name: 'PHP / MySQL',
          level: 70,
          icon: <Database size={18} />
        }
      ]
    },

    {
      category: 'Programming',
      icon: <Terminal size={42} className="text-yellow-500" />,
      colorClass: 'from-yellow-500 to-orange-500',
      items: [
        {
          name: 'Python Core',
          level: 80,
          icon: <Code2 size={18} />
        },
        {
          name: 'Automation Scripts',
          level: 65,
          icon: <Terminal size={18} />
        },
        {
          name: 'Java',
          level: 70,
          icon: <Terminal size={18} />
        },
        {
          name: 'C Programming',
          level: 65,
          icon: <Code2 size={18} />
        },
        {
          name: 'Data Analysis',
          level: 60,
          icon: <Layers size={18} />
        }
      ]
    },

    {
      category: 'Design & UI/UX',
      icon: <Palette size={42} className="text-pink-500" />,
      colorClass: 'from-purple-500 to-pink-500',
      items: [
        {
          name: 'Figma UI Design',
          level: 85,
          icon: <Monitor size={18} />
        },
        {
          name: 'Adobe Photoshop',
          level: 75,
          icon: <Layers size={18} />
        },
        {
          name: 'Graphic Design',
          level: 80,
          icon: <Palette size={18} />
        }
      ]
    },

    {
      category: 'Systems & Cloud',
      icon: <Cloud size={42} className="text-green-400" />,
      colorClass: 'from-green-500 to-emerald-500',
      items: [
        {
          name: 'Git & GitHub',
          level: 90,
          icon: <Github size={18} />
        },
        {
          name: 'Cloud Hosting',
          level: 65,
          icon: <Cloud size={18} />
        },
        {
          name: 'App Distribution',
          level: 60,
          icon: <Smartphone size={18} />
        }
      ]
    }
  ];

  // ==========================================
  // TECHNOLOGIES & INNOVATION
  // ==========================================

  const technologies = [
    {
      name: 'DevOps & Automation',
      description:
        'Building automated workflows and modern development pipelines.',
      technologies: 'Docker · Kubernetes · CI/CD',
      icon: Server,
      color: 'from-blue-500 to-cyan-400',
      glow: 'bg-blue-500/10',
      iconColor: 'text-blue-400'
    },
    {
      name: 'Artificial Intelligence',
      description:
        'Exploring intelligent systems and next-generation AI solutions.',
      technologies: 'Generative AI · AI Systems',
      icon: BrainCircuit,
      color: 'from-purple-500 to-pink-500',
      glow: 'bg-purple-500/10',
      iconColor: 'text-purple-400'
    },
    {
      name: 'Machine Learning',
      description:
        'Understanding how machines learn from data and patterns.',
      technologies: 'Deep Learning · Neural Networks',
      icon: Workflow,
      color: 'from-emerald-500 to-teal-400',
      glow: 'bg-emerald-500/10',
      iconColor: 'text-emerald-400'
    },
    {
      name: 'Cloud Computing',
      description:
        'Discovering scalable infrastructure and cloud platforms.',
      technologies: 'AWS · Azure · Google Cloud',
      icon: CloudCog,
      color: 'from-cyan-500 to-blue-500',
      glow: 'bg-cyan-500/10',
      iconColor: 'text-cyan-400'
    },
    {
      name: 'Cybersecurity',
      description:
        'Protecting systems, networks and digital assets.',
      technologies: 'Ethical Hacking · Network Security',
      icon: ShieldCheck,
      color: 'from-orange-500 to-yellow-400',
      glow: 'bg-orange-500/10',
      iconColor: 'text-orange-400'
    },
    {
      name: 'Data Engineering',
      description:
        'Working with large-scale data and intelligent data systems.',
      technologies: 'Big Data · Data Science',
      icon: Network,
      color: 'from-pink-500 to-rose-400',
      glow: 'bg-pink-500/10',
      iconColor: 'text-pink-400'
    },
    {
      name: 'Internet of Things',
      description:
        'Connecting physical devices with intelligent digital systems.',
      technologies: 'IoT · Embedded Systems',
      icon: Cpu,
      color: 'from-teal-500 to-green-400',
      glow: 'bg-teal-500/10',
      iconColor: 'text-teal-400'
    },
    {
      name: 'System Architecture',
      description:
        'Designing reliable, scalable and modern software systems.',
      technologies: 'Microservices · Distributed Systems',
      icon: Boxes,
      color: 'from-indigo-500 to-purple-500',
      glow: 'bg-indigo-500/10',
      iconColor: 'text-indigo-400'
    }
  ];

  return (
    <section
      id="skills"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="
        relative
        overflow-hidden
        bg-transparent
        px-5
        py-20
        sm:px-6
        sm:py-24
        lg:py-28
      "
    >
      {/* ==========================================
          LIVE BACKGROUND
      ========================================== */}

      <div className="pointer-events-none absolute inset-0 z-0">
        <motion.div
          style={{
            x: springX,
            y: springY
          }}
          className="absolute inset-0"
        >
          {/* Particles */}
          <div className="absolute left-[10%] top-[10%] h-2 w-2 animate-pulse rounded-full bg-blue-500 opacity-70 blur-[2px]" />

          <div className="absolute right-[15%] top-[40%] h-3 w-3 rounded-full bg-cyan-400 opacity-40 blur-[4px]" />

          <div className="absolute bottom-[20%] left-[20%] h-2 w-2 animate-pulse rounded-full bg-purple-500 opacity-50 blur-[2px]" />

          {/* Background Icons */}
          <div className="absolute left-[5%] top-[60%] hidden opacity-[0.07] md:block">
            <Code2 size={60} className="text-blue-500" />
          </div>

          <div className="absolute bottom-[10%] right-[10%] hidden opacity-[0.07] md:block">
            <Terminal size={50} className="text-cyan-500" />
          </div>
        </motion.div>

        {/* Static Glows */}
        <div className="absolute left-[-180px] top-1/3 h-[400px] w-[400px] rounded-full bg-blue-900/10 blur-[150px]" />

        <div className="absolute bottom-0 right-[-180px] h-[400px] w-[400px] rounded-full bg-cyan-900/10 blur-[150px]" />
      </div>

      {/* ==========================================
          CONTENT
      ========================================== */}

      <div className="container relative z-10 mx-auto max-w-6xl">

        {/* HEADER */}

        <motion.div
          initial={{
            opacity: 0,
            y: -20
          }}
          whileInView={{
            opacity: 1,
            y: 0
          }}
          viewport={{
            once: true
          }}
          transition={{
            duration: 0.8
          }}
          className="relative mb-14 text-center sm:mb-16 md:mb-20"
        >
          <p className="mb-3 text-[9px] font-black uppercase tracking-[0.4em] text-blue-400">
            What I Work With
          </p>

          <h2 className="text-3xl font-black uppercase tracking-wider text-white sm:text-4xl md:text-5xl">
            Technical{' '}
            <span className="text-blue-500">
              Expertise
            </span>
          </h2>

          <motion.div
            initial={{
              width: 0
            }}
            whileInView={{
              width: 80
            }}
            viewport={{
              once: true
            }}
            transition={{
              duration: 0.8,
              delay: 0.25
            }}
            className="mx-auto mt-4 h-1 rounded-full bg-gradient-to-r from-blue-600 to-cyan-400"
          />
        </motion.div>

        {/* ==========================================
            EXISTING SKILL CARDS
        ========================================== */}

        <div className="grid gap-6 sm:gap-8 md:grid-cols-2 md:gap-10 lg:gap-12">
          {skillGroups.map((group, idx) => (
            <motion.div
              key={group.category}
              initial={{
                opacity: 0,
                x: idx % 2 === 0 ? -40 : 40
              }}
              whileInView={{
                opacity: 1,
                x: 0
              }}
              viewport={{
                once: true,
                margin: '-60px'
              }}
              transition={{
                duration: 0.75,
                delay: idx * 0.08
              }}
              whileHover={{
                y: -5
              }}
              className="
                group
                relative
                overflow-hidden
                rounded-[2rem]
                border
                border-white/5
                bg-slate-800/20
                p-6
                shadow-2xl
                backdrop-blur-md
                transition-all
                duration-500
                hover:border-blue-500/20
                hover:bg-slate-800/40
                sm:p-8
                lg:rounded-[2.5rem]
                lg:p-10
              "
            >
              {/* Card Hover Glow */}
              <div className="pointer-events-none absolute -right-20 -top-20 h-52 w-52 rounded-full bg-blue-500/[0.05] opacity-0 blur-[90px] transition-opacity duration-700 group-hover:opacity-100" />

              {/* CATEGORY */}
              <div className="relative z-10 mb-9 flex items-center gap-4 sm:mb-10 sm:gap-5 lg:mb-12 lg:gap-6">

                <motion.div
                  whileHover={{
                    rotate: 12,
                    scale: 1.08
                  }}
                  transition={{
                    duration: 0.3
                  }}
                  className="relative flex-shrink-0"
                >
                  <div className="absolute inset-0 rounded-full bg-white/5 blur-2xl" />

                  <div className="relative">
                    {group.icon}
                  </div>
                </motion.div>

                <div className="min-w-0 flex-1">
                  <h3 className="text-xl font-black uppercase leading-tight tracking-tight text-white transition-colors duration-300 group-hover:text-blue-400 sm:text-2xl md:text-[1.65rem] lg:text-3xl">
                    {group.category}
                  </h3>

                  <div className="mt-3 h-1 w-12 rounded-full bg-gradient-to-r from-blue-500 to-transparent transition-all duration-700 group-hover:w-full" />
                </div>
              </div>

              {/* INDIVIDUAL SKILLS */}
              <div className="relative z-10 space-y-7 sm:space-y-8">
                {group.items.map((skill, sIdx) => (
                  <div
                    key={skill.name}
                    className="group/item"
                  >
                    {/* Skill Info */}
                    <div className="mb-3 flex items-center justify-between gap-4 font-bold text-gray-400">
                      <div className="flex min-w-0 items-center gap-3">
                        <span className="flex-shrink-0 text-blue-400 transition-transform duration-300 group-hover/item:scale-110">
                          {skill.icon}
                        </span>

                        <span className="truncate text-[10px] font-bold uppercase tracking-[0.13em] transition-colors group-hover/item:text-white sm:text-xs sm:tracking-widest">
                          {skill.name}
                        </span>
                      </div>

                      {/* Percentage */}
                      <span className="flex-shrink-0 rounded-md border border-white/[0.05] bg-white/[0.025] px-2 py-1 text-[9px] font-black text-gray-400 sm:text-xs">
                        {skill.level}%
                      </span>
                    </div>

                    {/* Progress Bar */}
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/5">
                      <motion.div
                        initial={{
                          width: 0
                        }}
                        whileInView={{
                          width: `${skill.level}%`
                        }}
                        viewport={{
                          once: true
                        }}
                        transition={{
                          duration: 1.3,
                          ease: 'easeOut',
                          delay: 0.25 + sIdx * 0.08
                        }}
                        className={`relative h-full rounded-full bg-gradient-to-r ${group.colorClass} shadow-[0_0_7px_rgba(59,130,246,0.28)]`}
                      >
                        <div className="absolute right-0 top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-white/60 opacity-0 shadow-[0_0_6px_rgba(255,255,255,0.5)] transition-opacity duration-300 group-hover/item:opacity-100" />
                      </motion.div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* ==========================================
            BEYOND THE CODE
        ========================================== */}

        <motion.div
          initial={{
            opacity: 0,
            y: 40
          }}
          whileInView={{
            opacity: 1,
            y: 0
          }}
          viewport={{
            once: true,
            margin: '-80px'
          }}
          transition={{
            duration: 0.8
          }}
          className="relative mt-24"
        >
          {/* Section Header */}
          <div className="mb-12 text-center">
            <p className="mb-3 text-[9px] font-black uppercase tracking-[0.4em] text-cyan-400">
              Explore The Possibilities
            </p>

            <h2 className="text-3xl font-black uppercase tracking-wider text-white sm:text-4xl md:text-5xl">
              Beyond The{' '}
              <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-purple-500 bg-clip-text text-transparent">
                Code
              </span>
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-gray-400 sm:text-base">
              Exploring the technologies shaping tomorrow.
              From intelligent systems to scalable digital infrastructure.
            </p>

            <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400" />
          </div>

          {/* PREMIUM TECHNOLOGY CARDS */}
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {technologies.map((tech, index) => {
              const Icon = tech.icon;

              return (
                <motion.div
                  key={tech.name}
                  initial={{
                    opacity: 0,
                    y: 30
                  }}
                  whileInView={{
                    opacity: 1,
                    y: 0
                  }}
                  viewport={{
                    once: true
                  }}
                  transition={{
                    duration: 0.65,
                    delay: index * 0.07
                  }}
                  whileHover={{
                    y: -7,
                    transition: {
                      duration: 0.3
                    }
                  }}
                  className="
                    group
                    relative
                    isolate
                    overflow-hidden
                    rounded-3xl
                    border
                    border-white/[0.08]
                    bg-slate-900/40
                    p-6
                    shadow-[0_12px_40px_rgba(0,0,0,0.12)]
                    backdrop-blur-xl
                    transition-all
                    duration-500
                    hover:border-cyan-400/25
                    hover:bg-slate-800/60
                    hover:shadow-[0_15px_45px_rgba(14,165,233,0.10)]
                  "
                >
                  {/* Subtle Card Glow */}
                  <div
                    className={`
                      pointer-events-none
                      absolute
                      -right-16
                      -top-16
                      -z-10
                      h-44
                      w-44
                      rounded-full
                      ${tech.glow}
                      opacity-30
                      blur-[75px]
                      transition-all
                      duration-700
                      group-hover:scale-150
                      group-hover:opacity-80
                    `}
                  />

                  {/* Top Gradient Line */}
                  <div
                    className={`
                      absolute
                      left-0
                      top-0
                      h-[2px]
                      w-full
                      origin-left
                      scale-x-0
                      bg-gradient-to-r
                      ${tech.color}
                      transition-transform
                      duration-700
                      group-hover:scale-x-100
                    `}
                  />

                  {/* Card Header */}
                  <div className="relative mb-7 flex items-center justify-between">

                    {/* Icon Container */}
                    <motion.div
                      whileHover={{
                        rotate: 8,
                        scale: 1.08
                      }}
                      transition={{
                        type: 'spring',
                        stiffness: 250,
                        damping: 15
                      }}
                      className={`
                        relative
                        flex
                        h-14
                        w-14
                        items-center
                        justify-center
                        overflow-hidden
                        rounded-2xl
                        border
                        border-white/[0.09]
                        bg-gradient-to-br
                        from-white/[0.09]
                        to-white/[0.02]
                        ${tech.iconColor}
                        shadow-lg
                        transition-all
                        duration-500
                        group-hover:border-white/20
                      `}
                    >
                      <div
                        className={`
                          pointer-events-none
                          absolute
                          inset-0
                          ${tech.glow}
                          opacity-40
                          transition-opacity
                          duration-500
                          group-hover:opacity-100
                        `}
                      />

                      <Icon
                        size={27}
                        strokeWidth={1.7}
                        className="relative z-10"
                      />
                    </motion.div>

                    {/* Number */}
                    <span
                      className="
                        rounded-lg
                        border
                        border-white/[0.06]
                        bg-white/[0.025]
                        px-2.5
                        py-1.5
                        text-[9px]
                        font-black
                        tracking-[0.2em]
                        text-gray-500
                        transition-colors
                        duration-300
                        group-hover:border-cyan-400/20
                        group-hover:text-cyan-400
                      "
                    >
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>

                  {/* Card Content */}
                  <div className="relative">
                    <h3
                      className="
                        mb-3
                        text-base
                        font-black
                        uppercase
                        leading-snug
                        tracking-wide
                        text-white
                        transition-colors
                        duration-300
                        group-hover:text-cyan-300
                      "
                    >
                      {tech.name}
                    </h3>

                    <p
                      className="
                        mb-6
                        min-h-[52px]
                        text-xs
                        leading-6
                        text-gray-400
                        transition-colors
                        duration-300
                        group-hover:text-gray-300
                      "
                    >
                      {tech.description}
                    </p>

                    {/* Technology Tags */}
                    <div className="border-t border-white/[0.07] pt-4">
                      <p
                        className="
                          mb-3
                          text-[8px]
                          font-black
                          uppercase
                          tracking-[0.22em]
                          text-gray-500
                        "
                      >
                        Technology Ecosystem
                      </p>

                      <div className="flex flex-wrap gap-2">
                        {tech.technologies.split(' · ').map((item) => (
                          <span
                            key={item}
                            className="
                              rounded-lg
                              border
                              border-white/[0.07]
                              bg-white/[0.035]
                              px-2.5
                              py-1.5
                              text-[9px]
                              font-semibold
                              tracking-wide
                              text-gray-300
                              transition-all
                              duration-300
                              group-hover:border-cyan-400/15
                              group-hover:bg-cyan-400/[0.06]
                              group-hover:text-cyan-200
                            "
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Bottom Accent */}
                  <div
                    className={`
                      absolute
                      bottom-0
                      left-6
                      right-6
                      h-px
                      bg-gradient-to-r
                      ${tech.color}
                      opacity-0
                      transition-opacity
                      duration-500
                      group-hover:opacity-80
                    `}
                  />
                </motion.div>
              );
            })}
          </div>

          {/* Bottom Statement */}
          <motion.div
            initial={{
              opacity: 0
            }}
            whileInView={{
              opacity: 1
            }}
            viewport={{
              once: true
            }}
            transition={{
              duration: 1,
              delay: 0.3
            }}
            className="mt-12 text-center"
          >
            <p className="text-[9px] font-black uppercase tracking-[0.35em] text-gray-500 sm:text-xs">
              Innovation
              <span className="mx-2 text-cyan-500">✦</span>
              Technology
              <span className="mx-2 text-cyan-500">✦</span>
              Continuous Growth
            </p>
          </motion.div>
        </motion.div>

        {/* ==========================================
            BOTTOM DECORATION
        ========================================== */}

        <motion.div
          initial={{
            opacity: 0
          }}
          whileInView={{
            opacity: 1
          }}
          viewport={{
            once: true
          }}
          transition={{
            duration: 1,
            delay: 0.3
          }}
          className="mx-auto mt-14 h-px max-w-xl bg-gradient-to-r from-transparent via-blue-500/20 to-transparent"
        />
      </div>
    </section>
  );
}

export default Skills;
