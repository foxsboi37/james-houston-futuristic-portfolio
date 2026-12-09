
import { motion } from 'framer-motion'
import {
  Terminal,
  ArrowUp,
  Mail,
  Phone,
  Heart,
} from 'lucide-react'

const footerLinks = [
  { label: 'HOME', href: '#home' },
  { label: 'ABOUT', href: '#about' },
  { label: 'SKILLS', href: '#skills' },
  { label: 'PROJECTS', href: '#projects' },
  { label: 'EXPERIENCE', href: '#experience' },
  { label: 'CONTACT', href: '#contact' },
]

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/[0.08] bg-[#070b16] px-5 pb-8 pt-14 lg:px-10">
      <div className="absolute bottom-0 left-1/2 h-48 w-[600px] -translate-x-1/2 rounded-full bg-purple-600/[0.06] blur-[100px]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="grid gap-12 border-b border-white/[0.08] pb-12 md:grid-cols-[1.3fr_1fr_1fr]">
          <div>
            <a href="#home" className="inline-flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-purple-500/40 bg-purple-500/10 text-purple-400">
                <Terminal size={23} />
              </div>

              <div>
                <p className="orbitron text-base font-bold tracking-wider text-white">
                  JH<span className="text-cyan-400">.DEV</span>
                </p>
                <p className="text-[9px] tracking-[0.25em] text-slate-500">
                  DEVELOPER SYSTEM
                </p>
              </div>
            </a>

            <p className="mt-6 max-w-sm text-xs leading-7 text-slate-500">
              Exploring technology, building applications, and
              continuously developing skills through code and
              practical projects.
            </p>

            <div className="mt-6 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399]" />
              <span className="text-[9px] font-bold tracking-widest text-emerald-400">
                SYSTEM ONLINE
              </span>
            </div>
          </div>

          <div>
            <h3 className="mb-6 text-[10px] font-bold tracking-[0.25em] text-white">
              NAVIGATION
            </h3>

            <div className="grid grid-cols-2 gap-x-6 gap-y-4">
              {footerLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-[9px] font-semibold tracking-wider text-slate-500 transition hover:text-cyan-400"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-6 text-[10px] font-bold tracking-[0.25em] text-white">
              CONNECT
            </h3>

            <div className="space-y-4">
              <a
                href="mailto:jimdelrio37@outlook.com"
                className="flex items-center gap-3 text-xs text-slate-400 transition hover:text-cyan-400"
              >
                <Mail size={16} />
                EMAIL
              </a>

              <a
                href="tel:+12253641400"
                className="flex items-center gap-3 text-xs text-slate-400 transition hover:text-cyan-400"
              >
                <Phone size={16} />
                (225) 364-1400
              </a>

              <a
                href="https://github.com/foxsboi37"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 text-xs text-slate-400 transition hover:text-cyan-400"
              >
                <span className="flex h-4 w-4 items-center justify-center rounded-full border border-current text-[9px] font-bold">
                  GH
                </span>
                GITHUB
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-5 pt-8 sm:flex-row">
          <p className="text-center text-[9px] tracking-wider text-slate-600">
            © {new Date().getFullYear()} JAMES HOUSTON. ALL RIGHTS RESERVED.
          </p>

          <div className="flex items-center gap-2 text-[9px] tracking-wider text-slate-600">
            BUILT WITH
            <Heart size={12} className="text-purple-400" />
            AND CODE
          </div>

          <motion.a
            href="#home"
            whileHover={{ y: -4 }}
            className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-4 py-3 text-[9px] font-bold tracking-widest text-slate-400 transition hover:border-cyan-400/30 hover:text-cyan-400"
          >
            BACK TO TOP
            <ArrowUp size={14} />
          </motion.a>
        </div>
      </div>
    </footer>
  )
}
