import { motion } from 'framer-motion'

interface FormInputProps {
  label: string
  placeholder: string
  value: string
  onChange: (value: string) => void
  error?: string
  type?: string
  inputMode?: 'numeric' | 'text' | 'tel' | 'email'
  icon?: React.ReactNode
  number?: number
}

export function FormInput({
  label,
  placeholder,
  value,
  onChange,
  error,
  type = 'text',
  inputMode,
  icon,
  number
}: FormInputProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <label className="block text-xs font-medium text-[#666] mb-2 uppercase tracking-wider font-semibold flex items-center gap-2">
        {number && (
          <span className="w-6 h-6 bg-gradient-to-br from-[#e8a020] to-[#d4911c] rounded-lg flex items-center justify-center text-white text-xs font-bold">
            {number}
          </span>
        )}
        {label}
      </label>

      <div className="relative">
        {icon && (
          <div className="absolute left-4 top-3.5 text-[#444] pointer-events-none">
            {icon}
          </div>
        )}

        <input
          type={type}
          inputMode={inputMode}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={`w-full ${icon ? 'pl-12' : 'px-4'} pr-4 py-3 text-sm font-medium
            bg-[#0c0c0c] border-2 rounded-lg outline-none
            text-white placeholder-[#444]
            transition-all duration-200
            ${
              error
                ? 'border-red-500 focus:border-red-600 focus:ring-2 focus:ring-red-500/20'
                : 'border-[#2a2a2a] focus:border-[#e8a020] focus:ring-2 focus:ring-[#e8a020]/20 hover:border-[#3a3a3a]'
            }`}
        />
      </div>

      {error && (
        <motion.div
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-2 text-red-400 text-xs font-medium flex items-center gap-1"
        >
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
          </svg>
          {error}
        </motion.div>
      )}
    </motion.div>
  )
}
