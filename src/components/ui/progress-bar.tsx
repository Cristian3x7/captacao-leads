import { motion } from 'framer-motion'

interface ProgressBarProps {
  currentStep: number
  totalSteps: number
  steps: Array<{ label: string }>
}

export function ProgressBar({ currentStep, totalSteps, steps }: ProgressBarProps) {
  const progress = (currentStep / totalSteps) * 100

  return (
    <div className="mb-8">
      <div className="flex justify-between items-center mb-4">
        <span className="text-sm font-bold text-gray-700">
          <span className="bg-gradient-to-r from-[#e8a020] to-[#d4911c] bg-clip-text text-transparent">
            Etapa {currentStep} de {totalSteps}
          </span>
        </span>
        <span className="text-sm font-semibold text-[#e8a020]">
          {Math.round(progress)}%
        </span>
      </div>

      {/* Progress bar background */}
      <div className="w-full bg-[#1a1a1a] rounded-full h-3 overflow-hidden mb-6">
        <motion.div
          className="h-full bg-gradient-to-r from-[#e8a020] to-[#d4911c] rounded-full shadow-lg"
          style={{ boxShadow: '0 0 20px rgba(232, 160, 32, 0.4)' }}
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        />
      </div>

      {/* Steps indicator */}
      <div className="flex items-center gap-3">
        {steps.map((step, index) => (
          <div key={index} className="flex items-center gap-3 flex-1">
            <motion.div
              className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                currentStep > index
                  ? 'bg-[#e8a020] text-black shadow-lg shadow-[#e8a020]/30'
                  : currentStep === index + 1
                  ? 'bg-[#e8a020] text-black shadow-lg shadow-[#e8a020]/30'
                  : 'bg-[#1e1e1e] text-[#555]'
              }`}
              animate={{
                scale: currentStep === index + 1 ? 1.1 : 1,
              }}
            >
              {currentStep > index + 1 ? (
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              ) : (
                index + 1
              )}
            </motion.div>
            <span
              className={`text-xs font-medium transition-all ${
                currentStep >= index + 1 ? 'text-[#e8a020] font-semibold' : 'text-[#444]'
              }`}
            >
              {step.label}
            </span>

            {index < steps.length - 1 && (
              <motion.div
                className="flex-1 h-1 rounded-full"
                animate={{
                  backgroundColor: currentStep > index + 1 ? '#e8a020' : '#222',
                  boxShadow:
                    currentStep > index + 1
                      ? '0 0 15px rgba(232, 160, 32, 0.4)'
                      : 'none',
                }}
              />
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
