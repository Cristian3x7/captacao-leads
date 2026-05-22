import { motion } from 'framer-motion'

interface SuccessScreenProps {
  leadName: string
}

export function SuccessScreen({ leadName }: SuccessScreenProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen bg-[#0c0c0c] flex items-center justify-center px-4 relative overflow-hidden"
    >
      {/* Efeito de fundo */}
      <div className="absolute inset-0 opacity-30">
        <motion.div
          className="absolute top-1/4 left-1/4 w-64 h-64 bg-[#e8a020] rounded-full blur-3xl opacity-10"
          animate={{
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
          }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-[#e8a020] rounded-full blur-3xl opacity-10"
          animate={{
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            delay: 1,
          }}
        />
      </div>

      <div className="text-center max-w-md relative z-10">
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-20 h-20 bg-[#e8a020]/20 border-2 border-[#e8a020]/50 rounded-full flex items-center justify-center mx-auto mb-8"
        >
          <motion.svg
            className="w-10 h-10 text-[#e8a020]"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring' }}
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </motion.svg>
        </motion.div>

        <motion.h2
          className="text-4xl font-bold text-white mb-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          Recebido, <span className="text-[#e8a020]">{leadName}</span>.
        </motion.h2>

        <motion.p
          className="text-[#999] text-base leading-relaxed mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          Nossa equipe vai analisar o perfil da sua empresa e entrar em contato pelo WhatsApp em até 24 horas com seu diagnóstico personalizado.
        </motion.p>

        <motion.div
          className="mt-10 border-t border-[#222] pt-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <p className="text-[#666] text-sm font-medium">Nosso negócio é fazer negócios. Até breve! 🚀</p>
        </motion.div>
      </div>
    </motion.div>
  )
}
