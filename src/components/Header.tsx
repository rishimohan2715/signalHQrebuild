import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

interface HeaderProps {
  onDemoClick: () => void
  onContactClick: () => void
}

export const Header: React.FC<HeaderProps> = ({ onDemoClick, onContactClick }) => {
  const [activeSection, setActiveSection] = useState<string>('home')
  const [scrolled, setScrolled] = useState(false)

  const navLinks = [
    { id: 'features', label: 'Features', href: '#features' },
    { id: 'workflow', label: 'Workflow Engine', href: '#workflow' },
    { id: 'about', label: 'About Us', href: '#about' },
  ]

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleNavClick = (id: string, href: string) => {
    setActiveSection(id)
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <motion.header
      initial={{ opacity: 0, y: -24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 left-0 right-0 z-40 px-3 pt-3 sm:px-6 sm:pt-5"
    >
      <div
        className={`mx-auto flex max-w-6xl items-center justify-between gap-4 rounded-2xl border px-4 py-2.5 transition-all duration-500 sm:px-5 ${
          scrolled
            ? 'border-accent-green/20 bg-black/70 shadow-glow-green backdrop-blur-xl'
            : 'border-white/5 bg-black/30 backdrop-blur-md'
        }`}
      >
        {/* Brand */}
        <motion.button
          onClick={() => handleNavClick('home', '#home')}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="flex items-center gap-3"
        >
          <div className="relative">
            <div className="absolute inset-0 rounded-xl bg-accent-green blur-md opacity-40" />
            <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-accent-green-bright to-accent-green shadow-glow-green">
              <span className="text-sm font-black tracking-tight text-black">SH</span>
            </div>
          </div>
          <div className="hidden flex-col items-start leading-none sm:flex">
            <span className="text-[15px] font-bold tracking-tight text-white">SignalsHQ</span>
            <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-accent-green/70">
              Tax Automation
            </span>
          </div>
        </motion.button>

        {/* Center nav — segmented pill */}
        <nav className="hidden items-center gap-1 rounded-full border border-white/5 bg-white/[0.03] p-1 md:flex">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleNavClick(link.id, link.href)}
              className={`relative rounded-full px-4 py-1.5 text-sm font-medium transition-colors duration-200 ${
                activeSection === link.id
                  ? 'text-black'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              {activeSection === link.id && (
                <motion.span
                  layoutId="navPill"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  className="absolute inset-0 rounded-full bg-gradient-to-r from-accent-green to-accent-green-bright shadow-glow-green"
                />
              )}
              <span className="relative z-10">{link.label}</span>
            </button>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="hidden items-center gap-2 rounded-full border border-accent-green/20 bg-accent-green/5 px-3 py-1.5 lg:flex">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-green opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-green" />
            </span>
            <span className="text-xs font-medium text-accent-green/90">All systems operational</span>
          </div>

          <button
            onClick={onContactClick}
            className="hidden text-sm font-medium text-gray-400 transition-colors hover:text-white sm:inline"
          >
            Contact
          </button>

          <motion.button
            whileHover={{ scale: 1.04, y: -1 }}
            whileTap={{ scale: 0.96 }}
            onClick={onDemoClick}
            className="group flex items-center gap-2 rounded-full bg-gradient-to-r from-accent-green to-accent-green-bright px-4 py-2 text-sm font-semibold text-black shadow-glow-green transition-shadow hover:shadow-glow-green-lg"
          >
            Book a Demo
            <svg
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5"
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M3 8h10M9 4l4 4-4 4" />
            </svg>
          </motion.button>
        </div>
      </div>
    </motion.header>
  )
}
