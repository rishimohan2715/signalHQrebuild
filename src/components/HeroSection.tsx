import { motion } from 'framer-motion'

interface HeroSectionProps {
  onDemoClick: () => void
}

const stats = [
  { value: '80%', label: 'Faster first drafts' },
  { value: '4+ hrs', label: 'Saved per return' },
  { value: '99.9%', label: 'Uptime reliability' },
]

export const HeroSection: React.FC<HeroSectionProps> = ({ onDemoClick }) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.14,
        delayChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
    },
  }

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 py-20 pt-36"
    >
      {/* Ambient glow */}
      <div className="pointer-events-none absolute inset-0 -z-0">
        <div className="absolute left-1/2 top-24 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-accent-green/20 blur-[140px]" />
        <div className="absolute bottom-0 right-1/4 h-72 w-72 rounded-full bg-accent-green-bright/10 blur-[120px]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black to-transparent" />
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 mx-auto max-w-4xl space-y-9 text-center"
      >
        {/* Announcement pill */}
        <motion.div variants={itemVariants} className="flex justify-center">
          <div className="group inline-flex items-center gap-2 rounded-full border border-accent-green/25 bg-accent-green/5 py-1.5 pl-1.5 pr-4 backdrop-blur-sm">
            <span className="rounded-full bg-gradient-to-r from-accent-green to-accent-green-bright px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide text-black">
              New
            </span>
            <span className="text-sm font-medium text-gray-300">
              AI-driven automation now live for 2026 filings
            </span>
            <svg
              className="h-3.5 w-3.5 text-accent-green transition-transform duration-300 group-hover:translate-x-0.5"
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M6 4l4 4-4 4" />
            </svg>
          </div>
        </motion.div>

        <motion.div variants={itemVariants} className="space-y-6">
          <h1 className="text-5xl font-bold leading-[1.05] tracking-tight text-white md:text-7xl">
            Smart Tax Automation
            <br />
            Built for{' '}
            <span className="relative whitespace-nowrap bg-gradient-to-r from-accent-green via-accent-green-bright to-accent-green-light bg-clip-text text-transparent">
              Scaling CPA Firms
            </span>
          </h1>

          <p className="mx-auto max-w-2xl text-lg leading-relaxed text-gray-300 md:text-xl">
            Cut research and preparation hours with AI-driven automation. Get{' '}
            <span className="font-semibold text-accent-green">80% faster first drafts</span> and save{' '}
            <span className="font-semibold text-accent-green">4+ hours per return</span>.
          </p>
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="flex flex-wrap justify-center gap-4 pt-2"
        >
          <motion.button
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
            onClick={onDemoClick}
            className="group flex items-center gap-2 rounded-xl bg-gradient-to-r from-accent-green to-accent-green-bright px-8 py-4 text-base font-bold text-black shadow-glow-green transition-shadow duration-300 hover:shadow-glow-green-lg"
          >
            Book a Demo
            <svg
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M3 8h10M9 4l4 4-4 4" />
            </svg>
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="flex items-center gap-2 rounded-xl border border-accent-green/30 bg-white/[0.03] px-8 py-4 text-base font-semibold text-accent-green backdrop-blur-sm transition-colors duration-300 hover:bg-accent-green/10"
          >
            <svg className="h-4 w-4" viewBox="0 0 16 16" fill="currentColor">
              <path d="M5 3.5v9l7-4.5-7-4.5z" />
            </svg>
            Watch Demo
          </motion.button>
        </motion.div>

        {/* Stat cards */}
        <motion.div
          variants={itemVariants}
          className="mx-auto grid max-w-2xl grid-cols-3 gap-3 pt-8 sm:gap-4"
        >
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="glass rounded-2xl px-3 py-5"
            >
              <div className="bg-gradient-to-br from-accent-green to-accent-green-bright bg-clip-text text-2xl font-bold text-transparent sm:text-3xl">
                {stat.value}
              </div>
              <div className="mt-1 text-xs text-gray-400 sm:text-sm">{stat.label}</div>
            </div>
          ))}
        </motion.div>

        <motion.div variants={itemVariants} className="pt-6 text-sm text-gray-500">
          <p className="uppercase tracking-[0.2em]">
            Trusted by leading CPA firms across the nation
          </p>
        </motion.div>
      </motion.div>
    </section>
  )
}
