
import { motion } from 'framer-motion'
import {
  ArrowDown,
  ArrowUpRight,
  Code2,
  Database,
  Download,
  Globe,
  Layers,
  Terminal,
  Zap,
} from 'lucide-react'

const technologies = [
  { name: 'REACT', icon: Code2 },
  { name: 'TYPESCRIPT', icon: Terminal },
  { name: 'JAVASCRIPT', icon: Zap },
  { name: 'DATABASES', icon: Database },
]

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden px-5 pb-20 pt-32 lg:px-10"
    >
      <div className="mx-auto grid w-full max-w-7xl items-center gap-16 lg:grid-cols-[1.15fr_0.85fr]">
        <motion.div
          initial={{ opacity: 0, x: -35 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9 }}
        >
          <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-cyan-400/20 bg-cyan-400/5 px-4 py-2">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-400" />
            </span>
            <span className="text-[10px] font-semibold tracking-[0.22em] text-cyan-300">
              DEVELOPER PORTFOLIO // ONLINE
            </span>
          </div>

          <p className="mb-4 text-xs font-semibold tracking-[0.35em] text-purple-400">
            HELLO, WORLD. I'M
          </p>

          <h1 className="orbitron text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl xl:text-7xl">
            JAMES
            <br />
            <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-500 bg-clip-text text-transparent">
              HOUSTON
            </span>
          </h1>

          <div className="my-7 flex items-center gap-3">
            <div className="h-[2px] w-12 bg-cyan-400 shadow-[0_0_12px_#00d9ff]" />
            <p className="text-sm font-semibold tracking-[0.18em] text-slate-300 sm:text-base">
              SOFTWARE DEVELOPER
            </p>
          </div>

          <p className="max-w-xl text-sm leading-8 text-slate-400 sm:text-base">
            Building modern digital experiences through code,
            creativity, and technology. Focused on full-stack
            development, intuitive interfaces, and solving
            real-world problems.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="group flex items-center gap-3 rounded-lg bg-gradient-to-r from-purple-600 to-indigo-600 px-6 py-4 text-xs font-bold tracking-wider text-white shadow-lg shadow-purple-900/30 transition hover:-translate-y-1 hover:shadow-purple-500/30"
            >
              EXPLORE PROJECTS
              <ArrowUpRight
                size={16}
                className="transition group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>

            <a
              href="/resume.pdf"
              download
              className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/[0.03] px-6 py-4 text-xs font-bold tracking-wider text-slate-300 transition hover:border-cyan-400/50 hover:text-cyan-300"
            >
              <Download size={16} />
              DOWNLOAD RESUME
            </a>
          </div>
          <button
  onClick={() => {
    document.getElementById('projects')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    })
  }}
  className="rounded-lg border border-cyan-400 px-6 py-4 text-xs text-cyan-400"
>
  TEST PROJECT SCROLL
</button>

          <div className="mt-12">
            <p className="mb-5 text-[9px] font-semibold tracking-[0.3em] text-slate-500">
              TECHNOLOGY ECOSYSTEM
            </p>

            <div className="flex flex-wrap gap-3">
              {technologies.map((tech) => {
                const Icon = tech.icon

                return (
                  <div
                    key={tech.name}
                    className="flex items-center gap-2 rounded-lg border border-white/[0.07] bg-white/[0.025] px-3 py-2 text-[9px] font-semibold tracking-wider text-slate-400 transition hover:border-cyan-400/30 hover:text-cyan-300"
                  >
                    <Icon size={13} />
                    {tech.name}
                  </div>
                )
              })}
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1 }}
          className="relative mx-auto flex w-full max-w-[470px] items-center justify-center"
        >
          <div className="relative aspect-square w-full">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 45, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-[3%] rounded-full border border-dashed border-cyan-400/20"
            />

            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-[13%] rounded-full border border-purple-400/20"
            />

            <div className="absolute inset-[23%] rounded-full border border-cyan-400/20 shadow-[0_0_35px_rgba(0,217,255,0.08)]" />

            <div className="absolute inset-[30%] flex items-center justify-center rounded-full border border-purple-400/30 bg-gradient-to-br from-purple-500/20 via-indigo-900/30 to-cyan-500/10 shadow-[0_0_80px_rgba(121,85,255,0.2)] backdrop-blur-xl">
              <motion.div
                animate={{ scale: [1, 1.12, 1], opacity: [0.7, 1, 0.7] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="flex h-28 w-28 items-center justify-center rounded-full border border-cyan-300/30 bg-cyan-400/10 shadow-[0_0_55px_rgba(0,217,255,0.2)] sm:h-36 sm:w-36"
              >
                <Globe size={65} strokeWidth={0.8} className="text-cyan-300" />
              </motion.div>
            </div>

            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute left-[4%] top-[23%] rounded-xl border border-purple-400/20 bg-[#111a2c]/90 p-4 shadow-xl backdrop-blur-xl"
            >
              <Code2 className="mb-2 text-purple-400" size={20} />
              <p className="text-[9px] tracking-widest text-slate-500">
                DEVELOPMENT
              </p>
              <p className="orbitron mt-1 text-xs text-white">ACTIVE</p>
            </motion.div>

            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 5, repeat: Infinity }}
              className="absolute bottom-[19%] right-[1%] rounded-xl border border-cyan-400/20 bg-[#111a2c]/90 p-4 shadow-xl backdrop-blur-xl"
            >
              <Layers className="mb-2 text-cyan-400" size={20} />
              <p className="text-[9px] tracking-widest text-slate-500">
                TECH STACK
              </p>
              <p className="orbitron mt-1 text-xs text-white">EVOLVING</p>
            </motion.div>

            <motion.div
              animate={{ rotate: [0, 10, 0] }}
              transition={{ duration: 5, repeat: Infinity }}
              className="absolute right-[10%] top-[8%] flex h-12 w-12 items-center justify-center rounded-xl border border-purple-400/20 bg-purple-500/10 text-purple-300"
            >
              <Zap size={22} />
            </motion.div>

            <div className="absolute bottom-[5%] left-[12%] flex items-center gap-2 text-[9px] tracking-widest text-slate-500">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              INTERFACE STABLE
            </div>
          </div>
        </motion.div>
      </div>

      <a
        href="#about"
        className="absolute bottom-7 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-slate-500 transition hover:text-cyan-400"
      >
        <span className="text-[9px] tracking-[0.3em]">SCROLL TO EXPLORE</span>
        <motion.div
          animate={{ y: [0, 7, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <ArrowDown size={17} />
        </motion.div>
      </a>
    </section>
  )
}
