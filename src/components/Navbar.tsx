
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Menu,
  X,
  Terminal,
  Radio,
} from 'lucide-react'

const navLinks = [
  { label: 'HOME', href: '#home' },
  { label: 'ABOUT', href: '#about' },
  { label: 'SKILLS', href: '#skills' },
  { label: 'PROJECTS', href: '#projects' },
  { label: 'EXPERIENCE', href: '#experience' },
  { label: 'CONTACT', href: '#contact' },
]

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeLink, setActiveLink] = useState('#home')

  const handleNavigation = (href: string) => {
    setActiveLink(href)
    setMenuOpen(false)

    const target = document.getElementById(href.substring(1))

    if (target) {
      const header = document.querySelector('header')
      const headerHeight = header?.getBoundingClientRect().height ?? 80

      const targetPosition =
        target.getBoundingClientRect().top + window.scrollY

      window.scrollTo({
        top: targetPosition - headerHeight - 16,
        behavior: 'smooth',
      })

      window.history.replaceState(null, '', href)
    }
  }

  return (
    <header className="fixed top-0 z-50 w-full border-b border-white/[0.07] bg-[#070b16]/85 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-10">
        <a
          href="#home"
          onClick={() => handleNavigation('#home')}
          className="group flex items-center gap-3"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-purple-500/40 bg-purple-500/10 text-purple-400 transition group-hover:border-cyan-400 group-hover:text-cyan-400">
            <Terminal size={21} />
          </div>

          <div>
            <div className="orbitron text-sm font-bold tracking-wider text-white">
              JH<span className="text-cyan-400">.DEV</span>
            </div>
            <div className="text-[9px] tracking-[0.25em] text-slate-500">
              DEVELOPER SYSTEM
            </div>
          </div>
        </a>

        <div className="hidden items-center gap-7 xl:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => handleNavigation(link.href)}
              className={`relative py-2 text-[10px] font-semibold tracking-[0.16em] transition ${
                activeLink === link.href
                  ? 'text-cyan-400'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {link.label}

              {activeLink === link.href && (
                <motion.span
                  layoutId="active-nav"
                  className="absolute -bottom-1 left-0 h-[2px] w-full bg-cyan-400 shadow-[0_0_10px_#00d9ff]"
                />
              )}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-4 xl:flex">
          <div className="flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/5 px-3 py-2">
            <Radio size={12} className="text-emerald-400" />
            <span className="text-[9px] font-semibold tracking-widest text-emerald-400">
              SYSTEM ONLINE
            </span>
          </div>

          <a
            href="https://github.com/foxsboi37"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub profile"
            className="text-xs font-bold tracking-wider text-slate-400 transition hover:text-white"
          >
            GH
          </a>

          <a
            href="https://www.linkedin.com/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="text-xs font-bold tracking-wider text-slate-400 transition hover:text-white"
          >
            IN
          </a>
        </div>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="rounded-lg border border-white/10 p-2 text-slate-300 xl:hidden"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-white/10 bg-[#0a1020] xl:hidden"
          >
            <div className="flex flex-col gap-1 px-5 py-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => handleNavigation(link.href)}
                  className={`rounded-lg px-4 py-3 text-xs font-semibold tracking-widest transition ${
                    activeLink === link.href
                      ? 'bg-cyan-400/10 text-cyan-400'
                      : 'text-slate-400 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {link.label}
                </a>
              ))}

              <div className="mt-3 flex items-center gap-2 px-4 py-3 text-[10px] tracking-widest text-emerald-400">
                <Radio size={13} />
                SYSTEM ONLINE
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
