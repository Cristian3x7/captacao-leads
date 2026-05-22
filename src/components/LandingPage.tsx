import { useState } from 'react'
import MultiStepForm from './MultiStepForm'
import { SuccessScreen } from './ui/success-screen'
import { TestimonialsColumn, testimonials } from './ui/testimonials-columns'

const firstColumn = testimonials.slice(0, 3)
const secondColumn = testimonials.slice(3, 6)
const thirdColumn = testimonials.slice(6, 9)

export default function LandingPage() {
  const [formSubmitted, setFormSubmitted] = useState(false)
  const [leadName, setLeadName] = useState('')

  const stats = [
    { value: '+120', label: 'empresas atendidas' },
    { value: '3x', label: 'crescimento médio em 12 meses' },
    { value: '94%', label: 'dos clientes renovam contrato' },
  ]

  if (formSubmitted) {
    return <SuccessScreen leadName={leadName} />
  }

  return (
    <div className="min-h-screen bg-[#0c0c0c] text-white">

      {/* Nav */}
      <nav className="px-6 py-5 border-b border-[#1a1a1a]">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-[#e8181a] rounded-md flex items-center justify-center">
              <span className="text-white font-black text-sm">G</span>
            </div>
            <span className="text-sm font-bold tracking-tight text-white">
              Let's Grow <span className="text-[#e8a020] font-normal text-xs ml-1 tracking-widest uppercase">ABM</span>
            </span>
          </div>
          <span className="text-xs text-[#444] border border-[#222] px-3 py-1 rounded-full hidden sm:block">
            Diagnóstico gratuito
          </span>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-5xl mx-auto px-6 pt-16 pb-10">
        <div className="max-w-2xl">
          <p className="text-[#e8a020] text-xs font-semibold tracking-widest uppercase mb-5">
            Branding · Marketing · Vendas
          </p>
          <h1 className="text-5xl lg:text-[3.75rem] font-black leading-[1.05] text-white mb-6">
            Nosso negócio<br />
            <span className="text-[#888]">é fazer o seu</span><br />
            negócio crescer.
          </h1>
          <p className="text-[#666] text-lg leading-relaxed max-w-xl">
            A Let's Grow ABM usa Branding, Marketing e Storytelling estratégico para transformar como o mercado enxerga a sua empresa — e converter isso em resultado real de vendas.
          </p>
          <p className="text-[#e8a020] text-sm font-medium mt-5">
            Preencha abaixo e receba seu diagnóstico gratuito em até 24h.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="max-w-5xl mx-auto px-6 pb-14">
        <div className="flex flex-wrap gap-10">
          {stats.map(({ value, label }) => (
            <div key={label}>
              <p className="text-3xl font-black text-white">{value}</p>
              <p className="text-[#555] text-sm mt-0.5">{label}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-6">
        <div className="border-t border-[#1a1a1a]" />
      </div>

      {/* Form section */}
      <section className="max-w-5xl mx-auto px-6 py-14 grid lg:grid-cols-2 gap-12 items-start">

        {/* Left — como funciona */}
        <div>
          <h2 className="text-2xl font-bold text-white mb-2">
            Como funciona o diagnóstico
          </h2>
          <p className="text-[#555] text-sm mb-8">
            Sem enrolação. Sem pitch de venda. Só clareza.
          </p>
          <div className="space-y-7">
            {[
              {
                n: '01',
                title: 'Você preenche o formulário',
                desc: 'Leva menos de 1 minuto. Precisamos entender o tamanho e o momento da sua empresa antes de qualquer conversa.',
              },
              {
                n: '02',
                title: 'A gente analisa seu negócio',
                desc: 'Nossa equipe mapeia os gargalos de branding, marketing e vendas específicos do seu segmento.',
              },
              {
                n: '03',
                title: 'Retorno direto no seu WhatsApp',
                desc: 'Em até 24h você recebe as principais alavancas de crescimento identificadas para a sua empresa.',
              },
            ].map(({ n, title, desc }) => (
              <div key={n} className="flex gap-4">
                <span className="text-[#e8a020] text-sm font-mono font-bold shrink-0 pt-0.5">{n}</span>
                <div>
                  <p className="text-white font-semibold text-sm mb-1">{title}</p>
                  <p className="text-[#555] text-sm leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Quote Bruno */}
          <div className="mt-10 border border-[#1e1e1e] bg-[#111] rounded-xl p-5">
            <p className="text-[#777] text-sm leading-relaxed italic mb-4">
              "A maioria das empresas perde dinheiro não porque o produto é ruim, mas porque o mercado não sabe quem elas são. Isso é o que a gente resolve."
            </p>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-[#e8181a] flex items-center justify-center text-xs font-black text-white">
                BR
              </div>
              <div>
                <p className="text-white text-xs font-semibold">Bruno Realini</p>
                <p className="text-[#444] text-xs">Fundador, Let's Grow ABM</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right — form */}
        <div className="bg-[#111] border border-[#1e1e1e] rounded-2xl p-7">
          <h3 className="text-lg font-bold text-white mb-1">
            Solicitar diagnóstico gratuito
          </h3>
          <p className="text-[#555] text-sm mb-6">
            Sem compromisso. Sem spam. Só resultado.
          </p>
          <MultiStepForm
            onSuccess={(name) => {
              setLeadName(name)
              setFormSubmitted(true)
            }}
          />
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 border-t border-[#1a1a1a]">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="text-[#e8a020] text-xs font-semibold tracking-widest uppercase">
              Depoimentos
            </span>
            <h2 className="text-3xl lg:text-4xl font-black text-white mt-3 mb-3">
              Quem já fez o diagnóstico
            </h2>
            <p className="text-[#555] text-sm max-w-md mx-auto">
              Mais de 120 empresários já passaram pelo processo. Veja o que eles têm a dizer.
            </p>
          </div>

          <div className="flex justify-center gap-4 [mask-image:linear-gradient(to_bottom,transparent,black_20%,black_80%,transparent)] max-h-[600px] overflow-hidden">
            <TestimonialsColumn testimonials={firstColumn} duration={18} />
            <TestimonialsColumn testimonials={secondColumn} className="hidden md:block" duration={22} />
            <TestimonialsColumn testimonials={thirdColumn} className="hidden lg:block" duration={16} />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#1a1a1a] py-6">
        <div className="max-w-5xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span className="text-xs text-[#333]">© 2025 Let's Grow ABM. Todos os direitos reservados.</span>
          <span className="text-xs text-[#333]">Seus dados são confidenciais. Não fazemos spam.</span>
        </div>
      </footer>
    </div>
  )
}
