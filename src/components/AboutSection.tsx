import { motion } from 'framer-motion'

export const AboutSection: React.FC = () => {
  const stats = [
    { label: 'CPA Firms Served', value: '200+', icon: '🏢' },
    { label: 'Hours Saved Annually', value: '50K+', icon: '⏱️' },
    { label: 'Return Accuracy', value: '99.8%', icon: '✅' },
    { label: 'Integration Partners', value: '30+', icon: '🔗' },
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
    <section id="about" className="relative py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center space-y-8 mb-16"
        >
          <h2 className="text-5xl font-bold">
            Trusted by CPA Firms <span className="text-accent-green">Nationwide</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
            SignalsHQ combines advanced AI with deep tax domain expertise to help firms automate
            tedious work, reduce errors, and serve more clients—without expanding headcount.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
        >
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              whileHover={{ y: -5 }}
              className="glass rounded-2xl p-8 text-center"
            >
              <div className="text-5xl mb-4">{stat.icon}</div>
              <div className="text-3xl font-bold text-gradient-green mb-2">{stat.value}</div>
              <p className="text-gray-400">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="glass-green rounded-3xl p-12"
        >
          <h3 className="text-3xl font-bold text-white mb-6">Our Mission</h3>
          <p className="text-lg text-gray-400 leading-relaxed mb-6">
            We believe tax preparation should be intelligent, not tedious. By automating the
            repetitive work of document processing, data extraction, and compliance checking,
            we free up CPAs to focus on strategic client advisory and high-value consulting
            work.
          </p>
          <p className="text-lg text-gray-400 leading-relaxed">
            Our platform learns from every return processed, continuously improving accuracy
            and speed while maintaining the highest standards of tax compliance and client
            confidentiality.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
