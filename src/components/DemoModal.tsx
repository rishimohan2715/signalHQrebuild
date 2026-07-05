import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface DemoModalProps {
  isOpen: boolean
  onClose: () => void
}

interface FormData {
  firmName: string
  cpasCount: string
  bottleneck: string
}

export const DemoModal: React.FC<DemoModalProps> = ({ isOpen, onClose }) => {
  const [step, setStep] = useState<'form' | 'success'>(isOpen ? 'form' : 'form')
  const [formData, setFormData] = useState<FormData>({
    firmName: '',
    cpasCount: '',
    bottleneck: '',
  })
  const [errors, setErrors] = useState<Record<string, string>>({})

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => {
        const newErrors = { ...prev }
        delete newErrors[name]
        return newErrors
      })
    }
  }

  const validateForm = () => {
    const newErrors: Record<string, string> = {}
    if (!formData.firmName.trim()) newErrors.firmName = 'Firm name is required'
    if (!formData.cpasCount) newErrors.cpasCount = 'Number of CPAs is required'
    if (!formData.bottleneck) newErrors.bottleneck = 'Please select a workflow bottleneck'
    return newErrors
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const newErrors = validateForm()
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }
    setStep('success')
    setTimeout(() => {
      setStep('form')
      handleClose()
    }, 3000)
  }

  const handleClose = () => {
    setStep('form')
    setFormData({ firmName: '', cpasCount: '', bottleneck: '' })
    setErrors({})
    onClose()
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleClose}
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-[#1e293b] border border-[#334155] rounded-2xl p-8 max-w-md w-full shadow-2xl"
          >
            <AnimatePresence mode="wait">
              {step === 'form' && (
                <motion.div
                  key="form"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-6"
                >
                  <div>
                    <h2 className="text-3xl font-bold text-white mb-2">Book a Demo</h2>
                    <p className="text-gray-400">Tell us about your firm to get started</p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label htmlFor="firmName" className="block text-sm font-medium text-gray-300 mb-2">
                        Firm Name
                      </label>
                      <input
                        id="firmName"
                        name="firmName"
                        type="text"
                        value={formData.firmName}
                        onChange={handleInputChange}
                        placeholder="e.g., Anderson Tax & Associates"
                        className="w-full px-4 py-2 bg-[#0f172a] border border-[#334155] rounded-lg text-white placeholder-gray-500
                          focus:outline-none focus:ring-2 focus:ring-[#22c55e] focus:border-transparent transition-all"
                      />
                      {errors.firmName && (
                        <p className="text-red-400 text-sm mt-1">{errors.firmName}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="cpasCount" className="block text-sm font-medium text-gray-300 mb-2">
                        Number of CPAs in Your Firm
                      </label>
                      <select
                        id="cpasCount"
                        name="cpasCount"
                        value={formData.cpasCount}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2 bg-[#0f172a] border border-[#334155] rounded-lg text-white
                          focus:outline-none focus:ring-2 focus:ring-[#22c55e] focus:border-transparent transition-all"
                      >
                        <option value="">Select...</option>
                        <option value="1-5">1-5 CPAs</option>
                        <option value="6-15">6-15 CPAs</option>
                        <option value="16-50">16-50 CPAs</option>
                        <option value="50+">50+ CPAs</option>
                      </select>
                      {errors.cpasCount && (
                        <p className="text-red-400 text-sm mt-1">{errors.cpasCount}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="bottleneck" className="block text-sm font-medium text-gray-300 mb-2">
                        Primary Workflow Bottleneck
                      </label>
                      <select
                        id="bottleneck"
                        name="bottleneck"
                        value={formData.bottleneck}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2 bg-[#0f172a] border border-[#334155] rounded-lg text-white
                          focus:outline-none focus:ring-2 focus:ring-[#22c55e] focus:border-transparent transition-all"
                      >
                        <option value="">Select...</option>
                        <option value="document-processing">Document Processing & Data Entry</option>
                        <option value="research">Tax Research & Compliance</option>
                        <option value="anomaly-detection">Anomaly Detection & Review</option>
                        <option value="client-coordination">Client Coordination</option>
                        <option value="workpaper-generation">Workpaper Generation</option>
                      </select>
                      {errors.bottleneck && (
                        <p className="text-red-400 text-sm mt-1">{errors.bottleneck}</p>
                      )}
                    </div>

                    <button
                      type="submit"
                      className="w-full px-4 py-3 bg-[#22c55e] hover:bg-[#86efac] text-slate-900 font-semibold rounded-lg
                        transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2
                        focus:ring-[#86efac] focus:ring-offset-2 focus:ring-offset-[#1e293b]"
                    >
                      Request Demo
                    </button>
                  </form>

                  <button
                    onClick={handleClose}
                    className="w-full text-gray-400 hover:text-gray-300 py-2 transition-colors"
                  >
                    Cancel
                  </button>
                </motion.div>
              )}

              {step === 'success' && (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  className="flex flex-col items-center justify-center py-12 space-y-4"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
                    className="relative w-20 h-20"
                  >
                    <div className="absolute inset-0 bg-[#22c55e] rounded-full opacity-20 animate-pulse" />
                    <svg
                      className="w-20 h-20 text-[#22c55e]"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </motion.div>

                  <div className="text-center space-y-2">
                    <h3 className="text-2xl font-bold text-white">Demo Booked!</h3>
                    <p className="text-gray-400">
                      We'll be in touch shortly to schedule your personalized demo.
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
