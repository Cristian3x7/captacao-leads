import { motion } from 'framer-motion'

interface ButtonProps {
  children: React.ReactNode
  onClick?: () => void
  disabled?: boolean
  loading?: boolean
  variant?: 'primary' | 'secondary' | 'ghost'
  className?: string
  type?: 'button' | 'submit'
}

export function Button({
  children,
  onClick,
  disabled,
  loading,
  variant = 'primary',
  className = '',
  type = 'button',
}: ButtonProps) {
  const baseClasses =
    'font-semibold py-3 rounded-lg text-sm transition-all duration-200 flex items-center justify-center gap-2'

  const variants = {
    primary:
      'bg-[#e8a020] hover:bg-[#d4911c] text-black shadow-lg shadow-[#e8a020]/30 hover:shadow-xl hover:shadow-[#e8a020]/40 transform hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed',
    secondary:
      'bg-[#1e1e1e] hover:bg-[#2a2a2a] text-white border border-[#2a2a2a] transform hover:scale-105 active:scale-95',
    ghost:
      'text-[#444] hover:text-[#777] transition-colors text-xs flex items-center justify-center gap-1',
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`${baseClasses} ${variants[variant]} ${className}`}
      whileHover={!disabled ? { scale: variant === 'primary' ? 1.05 : 1 } : {}}
      whileTap={!disabled ? { scale: 0.95 } : {}}
      transition={{ duration: 0.2 }}
    >
      {loading && (
        <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
        </svg>
      )}
      {children}
    </motion.button>
  )
}
