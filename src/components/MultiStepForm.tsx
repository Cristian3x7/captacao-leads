import { useState } from 'react'
import { supabase } from '../lib/supabase'
import { FormInput } from './ui/form-input'
import { Button } from './ui/button'
import { ErrorMessage } from './ui/error-message'
import { ProgressBar } from './ui/progress-bar'
import { motion } from 'framer-motion'

const REVENUE_RANGES = [
  { value: 'ate_10k', label: 'Até R$ 10.000/mês' },
  { value: '10k_50k', label: 'R$ 10.000 – R$ 50.000/mês' },
  { value: '50k_200k', label: 'R$ 50.000 – R$ 200.000/mês' },
  { value: 'acima_200k', label: 'Acima de R$ 200.000/mês' },
]

interface FormData {
  nome: string
  telefone: string
  empresa: string
  faturamento: string
}

interface Props {
  onSuccess: (name: string) => void
}

export default function MultiStepForm({ onSuccess }: Props) {
  const [step, setStep] = useState(1)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [data, setData] = useState<FormData>({
    nome: '',
    telefone: '',
    empresa: '',
    faturamento: '',
  })

  function handleChange(field: keyof FormData, value: string) {
    setData((prev) => ({ ...prev, [field]: value }))
    setError('')
  }

  function formatPhone(value: string) {
    const digits = value.replace(/\D/g, '').slice(0, 11)
    if (digits.length <= 2) return `(${digits}`
    if (digits.length <= 7) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`
  }

  function validateStep1() {
    if (!data.nome.trim() || data.nome.trim().length < 2) {
      setError('Informe seu nome completo.')
      return false
    }
    const digits = data.telefone.replace(/\D/g, '')
    if (digits.length < 10) {
      setError('Informe um telefone válido com DDD.')
      return false
    }
    return true
  }

  function validateStep2() {
    if (!data.empresa.trim() || data.empresa.trim().length < 2) {
      setError('Informe o nome da empresa.')
      return false
    }
    if (!data.faturamento) {
      setError('Selecione a faixa de faturamento.')
      return false
    }
    return true
  }

  function nextStep() {
    if (validateStep1()) setStep(2)
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!validateStep2()) return

    setLoading(true)
    try {
      const { error: supabaseError } = await supabase.from('leads').insert([
        {
          nome: data.nome.trim(),
          telefone: data.telefone.replace(/\D/g, ''),
          empresa: data.empresa.trim(),
          faturamento: data.faturamento,
        },
      ])
      if (supabaseError) throw supabaseError
      onSuccess(data.nome.split(' ')[0])
    } catch (err) {
      console.error(err)
      setError('Erro ao enviar. Tente novamente.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      {/* Progress Bar Component */}
      <ProgressBar
        currentStep={step}
        totalSteps={2}
        steps={[{ label: 'Contato' }, { label: 'Empresa' }]}
      />

      {/* Error Message */}
      {error && <ErrorMessage message={error} />}

      {/* Step 1 */}
      {step === 1 && (
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
          className="space-y-4"
        >
          <FormInput
            label="Nome completo"
            placeholder="João Silva"
            value={data.nome}
            onChange={(value) => handleChange('nome', value)}
            error={error ? 'Informe seu nome' : ''}
            number={1}
          />

          <FormInput
            label="WhatsApp"
            placeholder="(11) 99999-9999"
            value={data.telefone}
            onChange={(value) => handleChange('telefone', formatPhone(value))}
            type="tel"
            inputMode="numeric"
            number={2}
          />

          <Button onClick={nextStep} variant="primary" className="w-full mt-4">
            Continuar
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Button>
        </motion.div>
      )}

      {/* Step 2 */}
      {step === 2 && (
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
          className="space-y-4"
        >
          <FormInput
            label="Nome da empresa"
            placeholder="Empresa Ltda."
            value={data.empresa}
            onChange={(value) => handleChange('empresa', value)}
            number={3}
          />

          <div>
            <label className="block text-xs font-medium text-[#666] mb-2 uppercase tracking-wider font-semibold flex items-center gap-2">
              <span className="w-6 h-6 bg-gradient-to-br from-[#e8a020] to-[#d4911c] rounded-lg flex items-center justify-center text-white text-xs font-bold">
                4
              </span>
              Faturamento mensal
            </label>
            <select
              value={data.faturamento}
              onChange={(e) => handleChange('faturamento', e.target.value)}
              className={`w-full px-4 py-3 text-sm font-medium
                bg-[#0c0c0c] border-2 rounded-lg outline-none
                text-white placeholder-[#444]
                transition-all duration-200
                border-[#2a2a2a] focus:border-[#e8a020] focus:ring-2 focus:ring-[#e8a020]/20 hover:border-[#3a3a3a]
                appearance-none cursor-pointer`}
            >
              <option value="" disabled>
                Selecione uma faixa
              </option>
              {REVENUE_RANGES.map((r) => (
                <option key={r.value} value={r.value} className="bg-[#0c0c0c]">
                  {r.label}
                </option>
              ))}
            </select>
          </div>

          <div className="flex gap-3 mt-6">
            <Button
              onClick={() => {
                setStep(1)
                setError('')
              }}
              variant="ghost"
              className="flex-1"
            >
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Voltar
            </Button>

            <Button type="submit" loading={loading} variant="primary" className="flex-1">
              Solicitar diagnóstico gratuito
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Button>
          </div>
        </motion.div>
      )}
    </form>
  )
}
