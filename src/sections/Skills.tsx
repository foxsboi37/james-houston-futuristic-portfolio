
import { motion } from 'framer-motion'
import {
  Code2,
  Database,
  Wrench,
  Building2,
  Braces,
  Globe,
  Palette,
  Server,
  GitBranch,
  Terminal,
  Cloud,
  Layers,
  Cpu,
} from 'lucide-react'

const skillGroups = [
  {
    id: 'frontend',
    title: 'FRONTEND DEVELOPMENT',
    subtitle: 'INTERFACE ENGINEERING',
    icon: Code2,
    color: 'cyan',
    skills: [
      { name: 'React', icon: Braces, status: 'PROJECT EXPERIENCE' },
      { name: 'JavaScript', icon: Code2, status: 'DEVELOPMENT' },
      { name: 'TypeScript', icon: Terminal, status: 'DEVELOPMENT' },
      { name: 'HTML5', icon: Globe, status: 'DEVELOPMENT' },
      { name: 'CSS3', icon: Palette, status: 'DEVELOPMENT' },
      { name: 'Tailwind CSS', icon: Layers, status: 'LEARNING' },
    ],
  },
  {
    id: 'backend',
    title: 'BACKEND & DATABASES',
    subtitle: 'APPLICATION ARCHITECTURE',
    icon: Database,
    color: 'purple',
    skills: [
      { name: 'REST APIs', icon: Globe, status: 'PROJECT EXPERIENCE' },
      { name: 'API Integration', icon: Server, status: 'PROJECT EXPERIENCE' },
      { name: 'Databases', icon: Database, status: 'TRAINING' },
    ],
  },
  {
    id: 'tools',
    title: 'DEVELOPMENT TOOLS',
    subtitle: 'ENGINEERING WORKFLOW',
    icon: Wrench,
    color: 'blue',
    skills: [
      { name: 'Git', icon: GitBranch, status: 'DEVELOPMENT' },
      { name: 'GitHub', icon: Terminal, status: 'PROJECT EXPERIENCE' },
      { name: 'VS Code', icon: Terminal, status: 'DEVELOPMENT' },
      { name: 'Vite', icon: Cpu, status: 'PROJECT EXPERIENCE' },
    ],
  },
  {
    id: 'enterprise',
    title: 'ENTERPRISE TECHNOLOGY',
    subtitle: 'BUSINESS SYSTEMS',
    icon: Building2,
    color: 'violet',
    skills: [
      { name: 'Oracle Fusion Cloud ERP', icon: Cloud, status: 'TRAINING' },
      { name: 'Oracle ERP', icon: Building2, status: 'CERTIFICATE' },
    ],
  },
]

const colorStyles: Record<string, string> = {
  cyan: 'border-cyan-400/20 text-cyan-400 bg-cyan-400/5',
  purple: 'border-purple-400/20 text-purple-400 bg-purple-400/5',
  blue: 'border-blue-400/20 text-blue-400 bg-blue-400/5',
  violet: 'border-violet-400/20 text-violet-400 bg-violet-400/5',
}

export default function Skills() {
  return (
    <section id="skills" className="relative px-5 py-28 lg:px-10">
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
              TECHNICAL DATABASE // 002
            </span>
          </div>

          <h2 className="orbitron text-3xl font-bold text-white sm:text-4xl">
            TECHNICAL <span className="text-cyan-400">SKILLS</span>
          </h2>

          <p className="mt-4 max-w-xl text-sm leading-7 text-slate-400">
            Technologies, tools, and platforms I've worked with
            through training, hands-on projects, and continued learning.
          </p>
        </motion.div>

        <div className="mb-8 grid gap-4 sm:grid-cols-3">
          {[
            { label: 'FRONTEND', value: 'UI ENGINEERING', icon: Code2 },
            { label: 'BACKEND', value: 'DATA & APIS', icon: Database },
            { label: 'ENTERPRISE', value: 'ORACLE ERP', icon: Building2 },
          ].map((item, index) => {
            const Icon = item.icon

            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center gap-4 rounded-xl border border-white/[0.08] bg-[#111a2c]/60 p-5 backdrop-blur-xl"
              >
                <div className="rounded-lg border border-cyan-400/20 bg-cyan-400/5 p-3">
                  <Icon className="text-cyan-400" size={22} />
                </div>

                <div>
                  <p className="text-[9px] tracking-[0.2em] text-slate-500">
                    {item.label}
                  </p>
                  <p className="mt-1 text-xs font-semibold text-white">
                    {item.value}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {skillGroups.map((group, index) => {
            const GroupIcon = group.icon

            return (
              <motion.div
                key={group.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.12 }}
                className="rounded-2xl border border-white/[0.08] bg-[#111a2c]/65 p-6 backdrop-blur-xl transition hover:border-white/20"
              >
                <div className="mb-7 flex items-center gap-4">
                  <div className={`rounded-xl border p-3 ${colorStyles[group.color]}`}>
                    <GroupIcon size={23} />
                  </div>

                  <div>
                    <h3 className="text-xs font-bold tracking-wider text-white">
                      {group.title}
                    </h3>
                    <p className="mt-1 text-[9px] tracking-[0.2em] text-slate-500">
                      {group.subtitle}
                    </p>
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  {group.skills.map((skill) => {
                    const SkillIcon = skill.icon

                    return (
                      <div
                        key={skill.name}
                        className="group rounded-xl border border-white/[0.06] bg-white/[0.025] p-4 transition hover:border-cyan-400/30 hover:bg-cyan-400/[0.04]"
                      >
                        <div className="mb-3 flex items-center justify-between">
                          <SkillIcon
                            size={19}
                            className="text-slate-400 transition group-hover:text-cyan-400"
                          />
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                        </div>

                        <p className="text-xs font-semibold text-slate-200">
                          {skill.name}
                        </p>

                        <p className="mt-2 text-[8px] font-semibold tracking-wider text-slate-500">
                          {skill.status}
                        </p>
                      </div>
                    )
                  })}
                </div>
              </motion.div>
            )
          })}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-purple-400/15 bg-purple-500/[0.04] p-5">
          <div className="flex items-center gap-3">
            <Cpu className="text-purple-400" size={21} />
            <div>
              <p className="text-xs font-semibold text-white">
                KNOWLEDGE EXPANSION
              </p>
              <p className="mt-1 text-[10px] text-slate-500">
                Continuously learning and developing new technical capabilities.
              </p>
            </div>
          </div>

          <span className="rounded-full border border-purple-400/20 bg-purple-400/10 px-4 py-2 text-[9px] font-bold tracking-widest text-purple-300">
            LEARNING MODE ACTIVE
          </span>
        </div>
      </div>
    </section>
  )
}
