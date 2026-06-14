'use client'
import { useState } from 'react'
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react'
import Reveal from './reveal'

/* Depoimentos de médicos/clínicas — não de pacientes.
   Sóbrios, sem alegação de resultado clínico ("curou", "100% de sucesso").
   TODO: cliente substituir por depoimentos reais com autorização e CRM verificável. */
const items = [
  {
    quote:
      'O suporte técnico no preparo e a regularidade na entrega fazem diferença na rotina da clínica.',
    name: 'Dr. {Nome Sobrenome}',
    meta: 'CRM 00000 · Clínica de Ortopedia',
  },
  {
    quote:
      'Procedência documentada e rastreabilidade de lote nos dão segurança para indicar com tranquilidade.',
    name: 'Dra. {Nome Sobrenome}',
    meta: 'CRM 00000 · Instituição',
  },
  {
    quote:
      'Atendimento próximo e treinamento da equipe foram decisivos para padronizar nossos protocolos.',
    name: 'Dr. {Nome Sobrenome}',
    meta: 'CRM 00000 · Hospital',
  },
]

export default function Depoimentos() {
  const [i, setI] = useState(0)
  const prev = () => setI((v) => (v - 1 + items.length) % items.length)
  const next = () => setI((v) => (v + 1) % items.length)
  const item = items[i]

  return (
    <section className="py-24 md:py-28 px-6">
      <div className="max-w-3xl mx-auto text-center">
        <Reveal>
          <p className="font-mono text-xs tracking-[0.18em] text-[var(--brand)] mb-8">
            QUEM TRABALHA COM A MEDLINE
          </p>
          <Quote className="w-10 h-10 mx-auto text-[var(--line)]" fill="currentColor" />
          <blockquote className="mt-6 font-display text-2xl md:text-[1.75rem] leading-snug text-[var(--ink)] min-h-[120px]">
            {item.quote}
          </blockquote>
          <p className="mt-6 font-mono text-sm text-[var(--ink)]">{item.name}</p>
          <p className="font-mono text-xs text-[var(--muted)]">{item.meta}</p>
        </Reveal>

        <div className="mt-10 flex items-center justify-center gap-4">
          <button
            onClick={prev}
            aria-label="Depoimento anterior"
            className="grid place-items-center w-10 h-10 rounded-full border border-[var(--line)] hover:border-[var(--brand)] hover:text-[var(--brand)] transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div className="flex gap-2">
            {items.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setI(idx)}
                aria-label={`Ir para depoimento ${idx + 1}`}
                className={`h-2 rounded-full transition-all ${
                  idx === i ? 'w-6 bg-[var(--brand)]' : 'w-2 bg-[var(--line)]'
                }`}
              />
            ))}
          </div>
          <button
            onClick={next}
            aria-label="Próximo depoimento"
            className="grid place-items-center w-10 h-10 rounded-full border border-[var(--line)] hover:border-[var(--brand)] hover:text-[var(--brand)] transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  )
}
