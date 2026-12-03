
import { motion } from 'framer-motion'
import {
  Mail,
  Send,
  Terminal,
  MapPin,
  ArrowUpRight,
  MessageSquare,
  Globe,
  Code2,
} from 'lucide-react'

const contactMethods = [
  {
    label: 'EMAIL',
    value: 'jimdelrio37@outlook.com',
    href: 'mailto:jimdelrio37@outlook.com',
    icon: Mail,
    color: 'cyan',
  },
  {
    label: 'GITHUB',
    value: 'github.com/foxsboi37',
    href: 'https://github.com/foxsboi37',
    icon: Code2,
    color: 'purple',
  },
  {
    label: 'LINKEDIN',
    value: 'LinkedIn Profile',
    href: 'https://www.linkedin.com/',
    icon: Globe,
    color: 'blue',
  },
]

const colorStyles: Record<string, string> = {
  cyan: 'border-cyan-400/20 bg-cyan-400/5 text-cyan-400',
  purple: 'border-purple-400/20 bg-purple-400/5 text-purple-400',
  blue: 'border-blue-400/20 bg-blue-400/5 text-blue-400',
}

export default function Contact() {
  return (
    <section
      id="contact"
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
              COMMUNICATION CHANNEL // 005
            </span>
          </div>

          <h2 className="orbitron text-3xl font-bold text-white sm:text-4xl">
            ESTABLISH <span className="text-cyan-400">CONTACT</span>
          </h2>

          <p className="mt-4 max-w-xl text-sm leading-7 text-slate-400">
            Interested in discussing opportunities, development,
            or collaboration? Feel free to reach out.
          </p>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-[1fr_0.85fr]">
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl border border-white/[0.08] bg-[#111a2c]/70 p-7 backdrop-blur-xl sm:p-9"
          >
            <div className="mb-8 flex items-center gap-3">
              <div className="rounded-lg border border-cyan-400/20 bg-cyan-400/10 p-3">
                <MessageSquare size={22} className="text-cyan-400" />
              </div>

              <div>
                <h3 className="text-sm font-bold text-white">
                  DIRECT CHANNELS
                </h3>
                <p className="mt-1 text-[9px] tracking-widest text-slate-500">
                  AVAILABLE CONTACT METHODS
                </p>
              </div>
            </div>

            <div className="space-y-4">
              {contactMethods.map((method) => {
                const Icon = method.icon

                return (
                  <a
                    key={method.label}
                    href={method.href}
                    target={method.label === 'EMAIL' ? undefined : '_blank'}
                    rel={method.label === 'EMAIL' ? undefined : 'noreferrer'}
                    className="group flex items-center justify-between gap-4 rounded-xl border border-white/[0.07] bg-white/[0.025] p-4 transition hover:border-cyan-400/30 hover:bg-cyan-400/[0.04]"
                  >
                    <div className="flex min-w-0 items-center gap-4">
                      <div
                        className={`rounded-lg border p-3 ${colorStyles[method.color]}`}
                      >
                        <Icon size={20} />
                      </div>

                      <div className="min-w-0">
                        <p className="text-[9px] font-bold tracking-[0.2em] text-slate-500">
                          {method.label}
                        </p>
                        <p className="mt-1 truncate text-xs font-semibold text-slate-200">
                          {method.value}
                        </p>
                      </div>
                    </div>

                    <ArrowUpRight
                      size={17}
                      className="shrink-0 text-slate-500 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-cyan-400"
                    />
                  </a>
                )
              })}
            </div>

            <div className="mt-8 border-t border-white/[0.07] pt-6">
              <div className="flex items-center gap-3 text-slate-400">
                <MapPin size={17} className="text-purple-400" />
                <div>
                  <p className="text-[9px] font-bold tracking-widest text-slate-500">
                    LOCATION
                  </p>
                  <p className="mt-1 text-xs text-slate-300">
                    Bernice, Louisiana
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-purple-400/20 bg-gradient-to-br from-purple-600/15 via-[#111a2c]/90 to-cyan-500/10 p-8 backdrop-blur-xl sm:p-10"
          >
            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-purple-500/10 blur-[80px]" />

            <div className="relative">
              <div className="mb-8 flex h-14 w-14 items-center justify-center rounded-xl border border-purple-400/30 bg-purple-400/10">
                <Terminal size={27} className="text-purple-300" />
              </div>

              <p className="mb-4 text-[9px] font-bold tracking-[0.3em] text-purple-300">
                OPEN TO OPPORTUNITIES
              </p>

              <h3 className="orbitron text-2xl font-bold leading-relaxed text-white">
                LET'S BUILD
                <br />
                SOMETHING
                <br />
                <span className="text-cyan-400">TOGETHER.</span>
              </h3>

              <p className="mt-6 text-sm leading-7 text-slate-400">
                I'm interested in remote junior software development
                opportunities, paid training programs, and opportunities
                to grow as a developer.
              </p>
            </div>

            <div className="relative mt-10">
              <a
                href="mailto:jimdelrio37@outlook.com?subject=Software%20Development%20Opportunity"
                className="group flex w-full items-center justify-center gap-3 rounded-lg bg-gradient-to-r from-purple-600 to-indigo-600 px-6 py-4 text-xs font-bold tracking-wider text-white shadow-lg shadow-purple-900/30 transition hover:-translate-y-1 hover:shadow-purple-500/30"
              >
                <Send size={16} />
                SEND AN EMAIL
                <ArrowUpRight
                  size={16}
                  className="transition group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </a>

              <p className="mt-5 text-center text-[9px] tracking-widest text-slate-500">
                COMMUNICATION SYSTEM READY
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
