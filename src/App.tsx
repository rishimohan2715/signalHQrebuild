import { useState } from 'react'
import { Header } from './components/Header'
import { MatrixRain } from './components/MatrixRain'
import { HeroSection } from './components/HeroSection'
import { CoreEngineWidget } from './components/CoreEngineWidget'
import { FeaturesGrid } from './components/FeaturesGrid'
import { AboutSection } from './components/AboutSection'
import { DemoModal } from './components/DemoModal'
import { ContactForm } from './components/ContactForm'
import './index.css'

function App() {
  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false)
  const [isContactOpen, setIsContactOpen] = useState(false)

  const handleDemoClick = () => {
    setIsDemoModalOpen(true)
  }

  const handleContactClick = () => {
    setIsContactOpen(true)
  }

  return (
    <div className="relative min-h-screen">
      <MatrixRain />
      <div className="relative z-10">
        <Header onDemoClick={handleDemoClick} onContactClick={handleContactClick} />

        <main>
          <HeroSection onDemoClick={handleDemoClick} />
          <CoreEngineWidget />
          <FeaturesGrid onDemoClick={handleDemoClick} />
          <AboutSection />
        </main>

        {/* Footer */}
        <footer className="bg-black border-t-2 border-accent-green/60 py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-gradient-to-br from-[#22c55e] to-[#86efac] rounded-lg flex items-center justify-center">
                  <span className="text-slate-900 font-bold text-sm">SH</span>
                </div>
                <h4 className="text-white font-bold text-lg">SignalsHQ</h4>
              </div>
              <p className="text-gray-400 text-sm">
                Smart tax automation for scaling CPA firms.
              </p>
            </div>

            <div className="space-y-4">
              <h5 className="text-white font-semibold">Product</h5>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>
                  <a href="#features" className="hover:text-accent-green transition">
                    Features
                  </a>
                </li>
                <li>
                  <a href="#workflow" className="hover:text-[#22c55e] transition">
                    Workflow Engine
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-[#22c55e] transition">
                    Integrations
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-4">
              <h5 className="text-white font-semibold">Company</h5>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>
                  <a href="#about" className="hover:text-[#22c55e] transition">
                    About
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-[#22c55e] transition">
                    Blog
                  </a>
                </li>
                <li>
                  <button
                    onClick={handleContactClick}
                    className="hover:text-[#22c55e] transition text-left"
                  >
                    Contact
                  </button>
                </li>
              </ul>
            </div>

            <div className="space-y-4">
              <h5 className="text-white font-semibold">Legal</h5>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>
                  <a href="#" className="hover:text-[#22c55e] transition">
                    Privacy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-[#22c55e] transition">
                    Terms
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-[#22c55e] transition">
                    Security
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-[#334155] pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
            <p>&copy; 2026 SignalsHQ. All rights reserved.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-[#22c55e] transition">
                Twitter
              </a>
              <a href="#" className="hover:text-[#22c55e] transition">
                LinkedIn
              </a>
              <a href="#" className="hover:text-[#22c55e] transition">
                GitHub
              </a>
            </div>
          </div>
        </div>
      </footer>
      </div>

      {/* Modals and Forms */}
      <DemoModal isOpen={isDemoModalOpen} onClose={() => setIsDemoModalOpen(false)} />
      <ContactForm isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
    </div>
  )
}

export default App
