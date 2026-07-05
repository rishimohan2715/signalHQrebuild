import { motion } from 'framer-motion'

interface Feature {
  id: number
  title: string
  highlights: string[]
  icon: string
}

interface FeaturesGridProps {
  onDemoClick: () => void
}

export const FeaturesGrid: React.FC<FeaturesGridProps> = ({ onDemoClick }) => {
  const features: Feature[] = [
    {
      id: 1,
      title: 'Tax Assist',
      highlights: [
        'Instant research with direct IRS citations',
        'SALT coverage across all 50 states',
        'Client-ready memos and documentation',
      ],
      icon: '🔍',
    },
    {
      id: 2,
      title: 'Client Data Organizer',
      highlights: [
        '95%+ extraction accuracy on complex financial files',
        'Automated binder indexing and organization',
        'Real-time data validation and reconciliation',
      ],
      icon: '📁',
    },
    {
      id: 3,
      title: 'Proactive Client Review',
      highlights: [
        'Anomaly alerts across client binders',
        'Auto-generated workpapers and schedules',
        'Compliance checks and red-flag detection',
      ],
      icon: '⚠️',
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <section id="features" className="relative py-24 px-4">
      <div className="max-w-7xl mx-auto space-y-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center space-y-4"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-accent-green/25 bg-accent-green/5 px-4 py-1.5 text-sm font-medium text-accent-green">
            Features
          </div>
          <h2 className="text-5xl font-bold">
            Powerful Features for{' '}
            <span className="text-gradient-green">Modern Tax Firms</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Everything you need to automate, organize, and optimize your tax practice
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {features.map((feature) => (
            <motion.div
              key={feature.id}
              variants={itemVariants}
              whileHover={{ y: -6 }}
              className="glass group relative overflow-hidden rounded-2xl p-8"
            >
              <div className="pointer-events-none absolute -top-24 left-1/2 h-40 w-40 -translate-x-1/2 rounded-full bg-accent-green/20 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />
              <div className="relative space-y-6">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-accent-green/20 bg-accent-green/10 text-3xl shadow-inner-glow transition-transform duration-300 group-hover:scale-110">
                  {feature.icon}
                </div>

                <h3 className="text-2xl font-bold text-white">{feature.title}</h3>

                <ul className="space-y-3">
                  {feature.highlights.map((highlight, idx) => (
                    <motion.li
                      key={idx}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.1 }}
                      viewport={{ once: true }}
                      className="flex items-start gap-3"
                    >
                      <div className="mt-1 text-accent-green flex-shrink-0">
                        <svg
                          className="w-5 h-5"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </div>
                      <p className="text-gray-400 leading-relaxed">{highlight}</p>
                    </motion.li>
                  ))}
                </ul>

                <div className="pt-4">
                  <motion.a
                    whileHover={{ x: 4 }}
                    href="#"
                    className="inline-flex items-center gap-2 text-accent-green-light hover:text-accent-green
                      font-semibold group/link transition-colors duration-200"
                  >
                    Learn more
                    <svg
                      className="w-4 h-4 group-hover/link:translate-x-1 transition-transform duration-200"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </motion.a>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="glass-green relative mt-16 overflow-hidden rounded-3xl p-12 text-center"
        >
          <div className="pointer-events-none absolute inset-x-0 -top-32 mx-auto h-64 w-2/3 rounded-full bg-accent-green/20 blur-[100px]" />
          <div className="relative space-y-6">
            <h3 className="text-3xl font-bold text-white">
              Ready to transform your tax practice?
            </h3>
            <p className="mx-auto max-w-2xl text-lg text-gray-400">
              Join leading CPA firms using SignalsHQ to save thousands of hours annually
            </p>
            <div className="pt-4">
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                onClick={onDemoClick}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-accent-green to-accent-green-bright px-10 py-4 text-lg font-bold text-black shadow-glow-green transition-shadow duration-300 hover:shadow-glow-green-lg"
              >
                Schedule a Demo Today
                <svg className="h-4 w-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 8h10M9 4l4 4-4 4" /></svg>
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
