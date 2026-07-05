import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface ExtractionResult {
  taxCategory: string
  extractedValue: string
  irsCode: string
}

interface DocumentType {
  id: string
  name: string
  icon: string
  displayName: string
  logs: string[]
  results: ExtractionResult[]
}

const documentTypes: Record<string, DocumentType> = {
  'k1-schedule': {
    id: 'k1-schedule',
    name: 'K-1 Schedule',
    icon: '📄',
    displayName: 'Schedule K-1 (Form 1065)',
    logs: [
      '[INFO] Parsing Schedule K-1 (Form 1065)...',
      '[SUCCESS] Found partner\'s share of income/deductions...',
      '[ALERT] Found complex real-estate passive loss limitation',
      '[INFO] Cross-referencing partner basis calculations...',
      '[SUCCESS] Extracted Section 179 deductions',
      '[INFO] Analyzing guaranteed payments...',
      '✓ Processing complete - 6 items extracted',
    ],
    results: [
      { taxCategory: 'Ordinary Business Income', extractedValue: '$125,400', irsCode: '§701' },
      { taxCategory: 'Real Estate Loss Limitation', extractedValue: '-$45,200', irsCode: '§469(i)' },
      { taxCategory: 'Guaranteed Payments', extractedValue: '$52,000', irsCode: '§707(c)' },
      { taxCategory: 'Section 179 Deductions', extractedValue: '$18,500', irsCode: '§179(d)' },
      { taxCategory: 'Capital Gain/Loss', extractedValue: '$8,750', irsCode: '§741' },
      { taxCategory: 'Qualified Business Income', extractedValue: '$140,800', irsCode: '§199A' },
    ],
  },
  '1099-b': {
    id: '1099-b',
    name: 'Form 1099-B',
    icon: '📋',
    displayName: 'Form 1099-B (Broker Transactions)',
    logs: [
      '[INFO] Processing Form 1099-B (Broker Transactions)...',
      '[SUCCESS] Identified wash sale transactions...',
      '[ALERT] Found 3 wash sale violations requiring adjustment',
      '[INFO] Calculating holding periods for long-term vs. short-term...',
      '[SUCCESS] Matched lots with acquisition records',
      '[INFO] Analyzing covered vs. non-covered securities...',
      '✓ Processing complete - 4 items extracted',
    ],
    results: [
      { taxCategory: 'Long-Term Capital Gains', extractedValue: '$28,300', irsCode: '§1222' },
      { taxCategory: 'Short-Term Capital Gains', extractedValue: '$5,150', irsCode: '§1222' },
      { taxCategory: 'Wash Sale Loss Adjustment', extractedValue: '+$3,200', irsCode: '§1091' },
      { taxCategory: 'Dividend Income', extractedValue: '$12,450', irsCode: '§61(a)(7)' },
    ],
  },
  'w-2': {
    id: 'w-2',
    name: 'W-2',
    icon: '📊',
    displayName: 'Form W-2 (Wage and Salary Information)',
    logs: [
      '[INFO] Parsing Form W-2 (Wage and Salary Information)...',
      '[SUCCESS] Extracted wage, salary, and tips...',
      '[INFO] Processing federal/state/local income tax withholdings...',
      '[ALERT] Found Social Security/Medicare threshold limits exceeded',
      '[INFO] Verifying Box 12 code D (401k) limits...',
      '[SUCCESS] Confirmed dependent and filing status information',
      '✓ Processing complete - 5 items extracted',
    ],
    results: [
      { taxCategory: 'Wages, Tips, Other Comp.', extractedValue: '$145,600', irsCode: '§61(a)(1)' },
      { taxCategory: 'Federal Income Tax', extractedValue: '-$21,840', irsCode: '§3401' },
      { taxCategory: 'Social Security Wages', extractedValue: '$145,600', irsCode: '§3121' },
      { taxCategory: 'Medicare Wages & Tips', extractedValue: '$157,200', irsCode: '§3101' },
      { taxCategory: 'Employer 401(k) Contribution', extractedValue: '$23,500', irsCode: '§402(g)' },
    ],
  },
}

export const CoreEngineWidget: React.FC = () => {
  const [selectedDoc, setSelectedDoc] = useState<string | null>(null)
  const [isProcessing, setIsProcessing] = useState(false)
  const [processingStep, setProcessingStep] = useState<'idle' | 'parsing' | 'extracting' | 'completed'>(
    'idle'
  )
  const [results, setResults] = useState<ExtractionResult[]>([])
  const [currentLogIndex, setCurrentLogIndex] = useState(0)

  const handleDocumentSelect = (docId: string) => {
    setSelectedDoc(docId)
    setProcessingStep('idle')
    setResults([])
    setCurrentLogIndex(0)
  }

  const handleProcess = async () => {
    if (!selectedDoc) return

    setIsProcessing(true)
    setProcessingStep('parsing')
    setResults([])
    setCurrentLogIndex(0)

    const doc = documentTypes[selectedDoc]
    const logs = doc.logs

    for (let i = 0; i < logs.length - 1; i++) {
      await new Promise((resolve) => setTimeout(resolve, 600))
      setCurrentLogIndex(i + 1)

      if (i === Math.floor(logs.length * 0.4)) {
        setProcessingStep('extracting')
      }
    }

    setProcessingStep('completed')
    setResults(doc.results)
    setIsProcessing(false)
  }

  const currentDoc = selectedDoc ? documentTypes[selectedDoc] : null

  return (
    <section id="workflow" className="relative py-24 px-4">
      <div className="max-w-7xl mx-auto space-y-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center space-y-4"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-accent-green/25 bg-accent-green/5 px-4 py-1.5 text-sm font-medium text-accent-green">
            Live Demo
          </div>
          <h2 className="text-5xl font-bold">
            AI Tax Agent <span className="text-gradient-green">Workflow Engine</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Watch as our intelligent system processes complex tax documents in real-time
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true }}
          className="glass-green grid grid-cols-1 lg:grid-cols-2 gap-8 rounded-3xl p-8"
        >
          {/* Left Panel: Document Drop Zone */}
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold text-white">Select a Document Type</h3>

            <motion.div
              className={`border-2 border-dashed rounded-xl p-12 flex flex-col items-center justify-center min-h-[300px] cursor-default transition-all ${
                selectedDoc
                  ? 'border-accent-green bg-accent-green/10'
                  : 'border-accent-green/30 bg-black/50'
              }`}
            >
              <div className="text-center space-y-4">
                <div className="text-6xl">
                  {selectedDoc ? documentTypes[selectedDoc].icon : '📥'}
                </div>
                {selectedDoc ? (
                  <div className="space-y-2">
                    <p className="text-white font-semibold">
                      {documentTypes[selectedDoc].displayName}
                    </p>
                    <p className="text-sm text-accent-green">Ready to process</p>
                  </div>
                ) : (
                  <>
                    <p className="text-gray-300 font-medium">
                      Select a tax document below to get started
                    </p>
                    <p className="text-sm text-gray-500">
                      Click any document type to upload
                    </p>
                  </>
                )}
              </div>
            </motion.div>

            <div className="grid grid-cols-3 gap-3">
              {Object.values(documentTypes).map((doc) => (
                <motion.button
                  key={doc.id}
                  onClick={() => handleDocumentSelect(doc.id)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`rounded-lg p-4 text-center transition-all duration-200 border ${
                    selectedDoc === doc.id
                      ? 'bg-accent-green/20 border-accent-green text-accent-green'
                      : 'bg-black/50 border-accent-green/30 hover:border-accent-green/60'
                  }`}
                >
                  <div className="text-3xl mb-2">{doc.icon}</div>
                  <p className="text-sm text-gray-300 font-medium">{doc.name}</p>
                </motion.button>
              ))}
            </div>
          </div>

          {/* Right Panel: Terminal/Workflow View */}
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold text-white">Processing Status</h3>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="bg-black rounded-lg border-2 border-accent-green/50 p-6 font-mono text-sm
                space-y-3 min-h-[300px] overflow-y-auto"
            >
              <AnimatePresence>
                {selectedDoc && (currentDoc?.logs || []).slice(0, currentLogIndex).map((log, idx) => (
                  <motion.div
                    key={`${selectedDoc}-${idx}`}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className={`${
                      log.includes('[ERROR]')
                        ? 'text-red-400'
                        : log.includes('[ALERT]')
                          ? 'text-yellow-400'
                          : log.includes('[SUCCESS]') || log.includes('✓')
                            ? 'text-accent-green'
                            : log.includes('[INFO]')
                              ? 'text-accent-green-light'
                              : 'text-gray-400'
                    }`}
                  >
                    {log}
                  </motion.div>
                ))}
              </AnimatePresence>

              {!selectedDoc && (
                <div className="text-gray-500">
                  <p>Select a document type to begin processing...</p>
                </div>
              )}

              {selectedDoc && processingStep === 'idle' && currentLogIndex === 0 && (
                <div className="text-gray-500">Ready to process document...</div>
              )}
            </motion.div>

            <motion.button
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleProcess}
              disabled={!selectedDoc || isProcessing}
              className="w-full bg-accent-green hover:bg-accent-green-bright disabled:bg-gray-700 disabled:cursor-not-allowed
                text-black font-bold py-3 rounded-lg transition-all duration-300 border-2 border-accent-green text-lg"
            >
              {isProcessing ? (
                <span className="flex items-center justify-center gap-2">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity }}
                    className="w-4 h-4 border-2 border-black border-t-transparent rounded-full"
                  />
                  Processing...
                </span>
              ) : (
                'Process Document'
              )}
            </motion.button>
          </div>
        </motion.div>

        {/* Results Table */}
        <AnimatePresence>
          {results.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="bg-black rounded-xl border-2 border-accent-green overflow-hidden"
            >
              <div className="p-8 border-b border-accent-green/20">
                <h3 className="text-2xl font-semibold text-white">
                  Extraction Results - {currentDoc?.displayName}
                </h3>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-accent-green/20 bg-black/60">
                      <th className="px-8 py-4 text-left text-sm font-semibold text-accent-green">
                        Tax Category
                      </th>
                      <th className="px-8 py-4 text-left text-sm font-semibold text-accent-green">
                        Extracted Value
                      </th>
                      <th className="px-8 py-4 text-left text-sm font-semibold text-accent-green">
                        IRS Code Reference
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {results.map((result, idx) => (
                      <motion.tr
                        key={idx}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        className="border-b border-accent-green/10 hover:bg-accent-green/5
                          transition-colors duration-200"
                      >
                        <td className="px-8 py-4 text-gray-300">{result.taxCategory}</td>
                        <td className="px-8 py-4 font-semibold text-accent-green-light">
                          {result.extractedValue}
                        </td>
                        <td className="px-8 py-4 text-accent-green font-mono text-sm">
                          {result.irsCode}
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
