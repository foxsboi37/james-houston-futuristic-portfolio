
import { motion } from 'framer-motion'
import {
  ArrowUpRight,
  ExternalLink,
  CloudSun,
  Monitor,
  Layers,
  Terminal,
  Github,
  Globe,
  FolderGit2,
} from 'lucide-react'

const projects = [
  {
    id: 'weathernow',
    number: '001',
    title: 'WeatherNow',
    category: 'WEATHER APPLICATION',
    description:
      'A responsive weather application that retrieves current conditions and forecasts using the Open-Meteo API. Includes location search, weather details, and forecast information.',
    technologies: [
      'React',
      'TypeScript',
      'Vite',
      'Open-Meteo API',
      'CSS',
    ],
    icon: CloudSun,
    accent: 'cyan',
    status: 'PROJECT DEVELOPED',
    github: 'https://github.com/foxsboi37/weather-forecast-app',
    live: 'https://foxsboi37.github.io/weather-forecast-app/',
  },
  {
    id: 'projectflow-demo',
    number: '002',
    title: 'ProjectFlow Demo',
    category: 'PROJECT MANAGEMENT APPLICATION',
    description:
      'An interactive project management dashboard featuring project tracking, task management, and a Kanban-style workflow. Built to demonstrate modern frontend development and application design.',
    technologies: [
      'React',
      'TypeScript',
      'JavaScript',
      'CSS',
    ],
    icon: Layers,
    accent: 'purple',
    status: 'LIVE DEMO',
    github: 'https://github.com/foxsboi37/Project-Flow-Demo',
    live: 'https://foxsboi37.github.io/Project-Flow-Demo/',
  },
  {
    id: 'original-portfolio',
    number: '003',
    title: 'Developer Portfolio',
    category: 'PERSONAL WEB PROJECT',
    description:
      'My original developer portfolio, created to showcase software development skills, technical training, projects, and professional experience through a modern web interface.',
    technologies: [
      'React',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
    ],
    icon: Monitor,
    accent: 'cyan',
    status: 'LIVE WEBSITE',
    github: 'https://github.com/foxsboi37/james-houston-portfolio',
    live: 'https://foxsboi37.github.io/james-houston-portfolio/',
  },
  {
    id: 'foxdev-project-flow',
    number: '004',
    title: 'FOXDEV Project Flow',
    category: 'FULL-STACK SAAS APPLICATION',
    description:
      'A full-stack project management application designed around project tracking, tasks, teams, notifications, and user profiles. Built with a frontend, backend API, and PostgreSQL database.',
    technologies: [
      'React',
      'TypeScript',
      'Node.js',
      'PostgreSQL',
      'REST API',
    ],
    icon: FolderGit2,
    accent: 'purple',
    status: 'IN DEVELOPMENT',
    github: 'https://github.com/foxsboi37/FOXDEV-Project-Flow',
    live: null,
  },
  {
    id: 'futuristic-portfolio',
    number: '005',
    title: 'Futuristic Portfolio',
    category: 'PERSONAL DEVELOPER SHOWCASE',
    description:
      'A futuristic personal portfolio featuring animated interfaces, modern visual effects, responsive layouts, and dedicated sections for projects, skills, experience, and contact information.',
    technologies: [
      'React',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'Framer Motion',
    ],
    icon: Globe,
    accent: 'cyan',
    status: 'PORTFOLIO WEBSITE',
    github: 'https://github.com/foxsboi37/james-houston-futuristic-portfolio',
    live: 'https://foxsboi37.github.io/james-houston-futuristic-portfolio/',
  },
  {
    id: 'github-repositories',
    number: '006',
    title: 'GitHub Repositories',
    category: 'DEVELOPMENT & OPEN SOURCE',
    description:
      'Explore my GitHub profile to see additional repositories, development experiments, source code, and projects as I continue building my software development experience.',
    technologies: [
      'Git',
      'GitHub',
      'Source Code',
      'Software Development',
    ],
    icon: Github,
    accent: 'purple',
    status: 'REPOSITORY COLLECTION',
    github: 'https://github.com/foxsboi37',
    live: null,
  },
]

const accentStyles: Record<string, string> = {
  cyan: 'border-cyan-400/20 bg-cyan-400/5 text-cyan-400',
  purple: 'border-purple-400/20 bg-purple-400/5 text-purple-400',
}

export default function Projects() {
  return (
    <section
      id="projects"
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
            <div className="h-px w-10 bg-cyan-400" />
            <span className="text-[10px] font-bold tracking-[0.3em] text-cyan-400">
              PROJECT ARCHIVE // 006
            </span>
          </div>

          <h2 className="orbitron text-3xl font-bold text-white sm:text-4xl">
            SELECTED <span className="text-cyan-400">PROJECTS</span>
          </h2>

          <p className="mt-4 max-w-xl text-sm leading-7 text-slate-400">
            A collection of applications, portfolio websites,
            and software development projects built through
            hands-on experience, technical training, and
            continued exploration.
          </p>
        </motion.div>

        <div className="grid gap-7 lg:grid-cols-2">
          {projects.map((project, index) => {
            const Icon = project.icon

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#111a2c]/70 backdrop-blur-xl transition duration-300 hover:-translate-y-2 hover:border-cyan-400/30"
              >
                <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-cyan-400/[0.04] blur-3xl transition group-hover:bg-cyan-400/[0.10]" />

                <div className="relative p-7">
                  <div className="mb-8 flex items-start justify-between">
                    <div
                      className={`flex h-14 w-14 items-center justify-center rounded-xl border ${accentStyles[project.accent]}`}
                    >
                      <Icon size={27} />
                    </div>

                    <span className="orbitron text-3xl font-bold text-white/[0.12]">
                      {project.number}
                    </span>
                  </div>

                  <p className="mb-3 text-[9px] font-bold tracking-[0.25em] text-slate-500">
                    {project.category}
                  </p>

                  <h3 className="orbitron text-xl font-bold text-white transition group-hover:text-cyan-300">
                    {project.title}
                  </h3>

                  <p className="mt-4 min-h-[100px] text-sm leading-7 text-slate-400">
                    {project.description}
                  </p>

                  <div className="mt-6">
                    <p className="mb-3 flex items-center gap-2 text-[9px] font-bold tracking-[0.2em] text-slate-500">
                      <Layers size={13} />
                      TECHNOLOGY STACK
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((technology) => (
                        <span
                          key={technology}
                          className="rounded-md border border-white/[0.08] bg-white/[0.03] px-3 py-2 text-[9px] font-semibold tracking-wide text-slate-300"
                        >
                          {technology}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.07] pt-5">
                    <div className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
                      <span className="text-[9px] font-bold tracking-widest text-emerald-400">
                        {project.status}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-4">
                      {project.live && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 text-[10px] font-bold tracking-wider text-cyan-400 transition hover:text-white"
                        >
                          VIEW LIVE
                          <ArrowUpRight size={15} />
                        </a>
                      )}

                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-[10px] font-bold tracking-wider text-purple-300 transition hover:text-white"
                      >
                        VIEW SOURCE CODE
                        <ExternalLink size={14} />
                      </a>
                    </div>
                  </div>
                </div>
              </motion.article>
            )
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-10 flex flex-wrap items-center justify-between gap-5 rounded-xl border border-purple-400/15 bg-purple-500/[0.04] p-6"
        >
          <div className="flex items-center gap-3">
            <div className="rounded-lg border border-purple-400/20 bg-purple-400/10 p-3">
              <Terminal size={21} className="text-purple-400" />
            </div>

            <div>
              <p className="text-xs font-bold text-white">
                ALWAYS BUILDING. ALWAYS LEARNING.
              </p>
              <p className="mt-1 text-[10px] text-slate-500">
                New ideas, applications, and development projects are
                continually being explored.
              </p>
            </div>
          </div>

          <a
            href="https://github.com/foxsboi37"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-[10px] font-bold tracking-wider text-purple-300 transition hover:text-white"
          >
            EXPLORE GITHUB
            <ExternalLink size={14} />
          </a>
        </motion.div>
      </div>
    </section>
  )
}
