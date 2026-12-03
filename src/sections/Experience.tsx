
import { motion } from 'framer-motion'
import {
  GraduationCap,
  Building2,
  Code2,
  Database,
  Terminal,
  Cloud,
  Layers,
} from 'lucide-react'

const experiences = [
  {
    number: '01',
    category: 'TECHNICAL TRAINING',
    title: 'Oracle ERP Training',
    organization: 'Pyramid Consulting',
    description:
      'Completed six months of training focused on Oracle ERP technologies and enterprise business systems.',
    highlights: [
      'Oracle ERP certificate',
      'Oracle Fusion Cloud ERP training',
      'Enterprise software concepts',
      'Business technology workflows',
    ],
    icon: Building2,
    color: 'purple',
    status: 'TRAINING COMPLETED',
  },
  {
    number: '02',
    category: 'SOFTWARE DEVELOPMENT',
    title: 'Web & Application Development',
    organization: 'Independent Projects & Continued Learning',
    description:
      'Building practical development experience through hands-on projects, technical exploration, and continued learning.',
    highlights: [
      'React and TypeScript applications',
      'REST API integration',
      'Responsive user interfaces',
      'GitHub and development workflows',
    ],
    icon: Code2,
    color: 'cyan',
    status: 'ONGOING DEVELOPMENT',
  },
]

const colorStyles: Record<string, string> = {
  purple: 'border-purple-400/20 bg-purple-400/10 text-purple-400',
  cyan: 'border-cyan-400/20 bg-cyan-400/10 text-cyan-400',
}

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative px-5 py-28 lg:px-10"
    >
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-14"
        >
          <div className="mb-4 flex items-center gap-3">
            <div className="h-px w-10 bg-purple-400" />
            <span className="text-[10px] font-bold tracking-[0.3em] text-purple-400">
              PROFESSIONAL RECORD // 004
            </span>
          </div>

          <h2 className="orbitron text-3xl font-bold text-white sm:text-4xl">
            EXPERIENCE &amp; <span className="text-cyan-400">TRAINING</span>
          </h2>

          <p className="mt-4 max-w-xl text-sm leading-7 text-slate-400">
            My technical training, development experience, and
            continued progression in software engineering.
          </p>
        </motion.div>

        <div className="relative">
          <div className="absolute bottom-10 left-7 top-10 hidden w-px bg-gradient-to-b from-purple-500/60 via-cyan-400/40 to-transparent md:block" />

          <div className="space-y-8">
            {experiences.map((item, index) => {
              const Icon = item.icon

              return (
                <motion.article
                  key={item.number}
                  initial={{ opacity: 0, x: -25 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15 }}
                  className="relative md:pl-20"
                >
                  <div className="absolute left-[13px] top-8 hidden h-7 w-7 items-center justify-center rounded-full border border-cyan-400/40 bg-[#0b1120] text-cyan-400 shadow-[0_0_15px_rgba(0,217,255,0.15)] md:flex">
                    <span className="h-2 w-2 rounded-full bg-cyan-400" />
                  </div>

                  <div className="rounded-2xl border border-white/[0.08] bg-[#111a2c]/70 p-6 backdrop-blur-xl transition hover:border-cyan-400/25 sm:p-8">
                    <div className="flex flex-wrap items-start justify-between gap-5">
                      <div className="flex items-center gap-4">
                        <div
                          className={`rounded-xl border p-3 ${colorStyles[item.color]}`}
                        >
                          <Icon size={25} />
                        </div>

                        <div>
                          <p className="text-[9px] font-bold tracking-[0.22em] text-slate-500">
                            {item.category}
                          </p>
                          <h3 className="mt-2 text-lg font-bold text-white">
                            {item.title}
                          </h3>
                          <p className="mt-1 text-xs text-slate-400">
                            {item.organization}
                          </p>
                        </div>
                      </div>

                      <span className="rounded-full border border-emerald-400/20 bg-emerald-400/5 px-3 py-2 text-[8px] font-bold tracking-widest text-emerald-400">
                        {item.status}
                      </span>
                    </div>

                    <p className="mt-7 max-w-3xl text-sm leading-7 text-slate-400">
                      {item.description}
                    </p>

                    <div className="mt-7 grid gap-3 sm:grid-cols-2">
                      {item.highlights.map((highlight, highlightIndex) => (
                        <div
                          key={highlight}
                          className="flex items-center gap-3 rounded-lg border border-white/[0.06] bg-white/[0.025] p-3"
                        >
                          {highlightIndex % 2 === 0 ? (
                            <Terminal
                              size={15}
                              className="shrink-0 text-cyan-400"
                            />
                          ) : (
                            <Layers
                              size={15}
                              className="shrink-0 text-purple-400"
                            />
                          )}

                          <span className="text-xs text-slate-300">
                            {highlight}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.article>
              )
            })}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-10 grid gap-4 sm:grid-cols-3"
        >
          <div className="rounded-xl border border-white/[0.08] bg-[#111a2c]/60 p-5">
            <GraduationCap size={22} className="text-purple-400" />
            <p className="mt-4 text-xs font-bold text-white">
              TECHNICAL EDUCATION
            </p>
            <p className="mt-2 text-[10px] leading-5 text-slate-500">
              Structured technology training
            </p>
          </div>

          <div className="rounded-xl border border-white/[0.08] bg-[#111a2c]/60 p-5">
            <Database size={22} className="text-cyan-400" />
            <p className="mt-4 text-xs font-bold text-white">
              ENTERPRISE SYSTEMS
            </p>
            <p className="mt-2 text-[10px] leading-5 text-slate-500">
              Oracle ERP technologies
            </p>
          </div>

          <div className="rounded-xl border border-white/[0.08] bg-[#111a2c]/60 p-5">
            <Cloud size={22} className="text-purple-400" />
            <p className="mt-4 text-xs font-bold text-white">
              CONTINUOUS LEARNING
            </p>
            <p className="mt-2 text-[10px] leading-5 text-slate-500">
              Building and expanding development skills
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
