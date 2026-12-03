
import { motion } from 'framer-motion'
import {
  User,
  GraduationCap,
  Code2,
  Database,
  Monitor,
  ShieldCheck,
  Cpu,
  Terminal,
} from 'lucide-react'

const profileDetails = [
  { label: 'SPECIALIZATION', value: 'Full-Stack Development', icon: Code2 },
  { label: 'ERP EXPERIENCE', value: 'Oracle Fusion Cloud', icon: Database },
  { label: 'TRAINING', value: 'Pyramid Consulting', icon: GraduationCap },
  { label: 'DEVELOPMENT', value: 'Web & Mobile', icon: Monitor },
]

const focusAreas = [
  {
    title: 'FRONTEND DEVELOPMENT',
    description:
      'Creating responsive, intuitive interfaces with modern JavaScript frameworks and thoughtful design.',
    icon: Monitor,
    color: 'text-cyan-400',
    border: 'border-cyan-400/20',
  },
  {
    title: 'BACKEND & DATA',
    description:
      'Exploring application architecture, databases, API integrations, and practical business solutions.',
    icon: Database,
    color: 'text-purple-400',
    border: 'border-purple-400/20',
  },
  {
    title: 'CONTINUOUS LEARNING',
    description:
      'Developing new technical skills through hands-on projects, experimentation, and problem-solving.',
    icon: Cpu,
    color: 'text-blue-400',
    border: 'border-blue-400/20',
  },
]

export default function About() {
  return (
    <section id="about" className="relative px-5 py-28 lg:px-10">
      <div className="mx-auto max-w-7xl">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-14"
        >
          <div className="mb-4 flex items-center gap-3">
            <div className="h-px w-10 bg-cyan-400" />
            <span className="text-[10px] font-bold tracking-[0.3em] text-cyan-400">
              PERSONNEL DATABASE // 001
            </span>
          </div>

          <h2 className="orbitron text-3xl font-bold text-white sm:text-4xl">
            ABOUT <span className="text-purple-400">ME</span>
          </h2>

          <p className="mt-4 max-w-xl text-sm leading-7 text-slate-400">
            A closer look at my background, technical interests,
            and approach to building meaningful digital experiences.
          </p>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">

          {/* Profile Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="rounded-2xl border border-white/[0.08] bg-[#111a2c]/70 p-7 backdrop-blur-xl"
          >
            <div className="mb-8 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-purple-400/30 bg-purple-500/10">
                  <User className="text-purple-400" size={23} />
                </div>
                <div>
                  <p className="text-sm font-bold text-white">
                    DEVELOPER PROFILE
                  </p>
                  <p className="text-[9px] tracking-widest text-slate-500">
                    PROFILE ID: JH-001
                  </p>
                </div>
              </div>

              <ShieldCheck className="text-cyan-400" size={21} />
            </div>

            <h3 className="orbitron text-2xl font-bold text-white">
              James Houston
            </h3>

            <p className="mt-2 text-xs tracking-wider text-cyan-400">
              SOFTWARE DEVELOPER
            </p>

            <div className="my-7 h-px bg-white/[0.08]" />

            <div className="space-y-5">
              {profileDetails.map((item) => {
                const Icon = item.icon

                return (
                  <div key={item.label} className="flex items-start gap-4">
                    <div className="rounded-lg border border-white/10 bg-white/[0.03] p-2">
                      <Icon size={17} className="text-cyan-400" />
                    </div>

                    <div>
                      <p className="text-[9px] tracking-[0.2em] text-slate-500">
                        {item.label}
                      </p>
                      <p className="mt-1 text-xs font-medium text-slate-200">
                        {item.value}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>

            <div className="mt-8 rounded-xl border border-emerald-400/15 bg-emerald-400/[0.04] p-4">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                <span className="text-[10px] font-semibold tracking-widest text-emerald-400">
                  STATUS: CONTINUOUSLY DEVELOPING
                </span>
              </div>
            </div>
          </motion.div>

          {/* Introduction and Focus Areas */}
          <div className="space-y-6">

            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="rounded-2xl border border-white/[0.08] bg-[#111a2c]/60 p-7 backdrop-blur-xl"
            >
              <div className="mb-5 flex items-center gap-3">
                <Terminal size={19} className="text-purple-400" />
                <span className="text-[10px] font-bold tracking-[0.25em] text-purple-400">
                  PERSONAL INTRODUCTION
                </span>
              </div>

              <p className="text-sm leading-8 text-slate-300">
                I'm James Houston, an aspiring software developer
                with training in full-stack web and mobile development
                and Oracle Fusion Cloud ERP.
              </p>

              <p className="mt-4 text-sm leading-8 text-slate-400">
                I enjoy turning ideas into functional applications,
                exploring new technologies, and building solutions
                that address real-world problems. My approach combines
                hands-on learning, curiosity, and a commitment to
                continuously improving my development skills.
              </p>

              <p className="mt-4 text-sm leading-8 text-slate-400">
                Through personal projects and technical training,
                I'm continuing to expand my experience with modern
                development tools, application interfaces, and
                software engineering practices.
              </p>
            </motion.div>

            <div className="grid gap-4 sm:grid-cols-2">
              {focusAreas.map((area, index) => {
                const Icon = area.icon

                return (
                  <motion.div
                    key={area.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.12 }}
                    className={`rounded-xl border ${area.border} bg-[#111a2c]/50 p-5 backdrop-blur-xl transition hover:-translate-y-1 hover:bg-[#151f34] ${index === 2 ? 'sm:col-span-2' : ''}`}
                  >
                    <Icon className={`${area.color} mb-4`} size={23} />

                    <h3 className="text-[10px] font-bold tracking-wider text-white">
                      {area.title}
                    </h3>

                    <p className="mt-3 text-xs leading-6 text-slate-400">
                      {area.description}
                    </p>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
