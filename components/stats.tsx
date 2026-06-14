import Reveal from './reveal'

const stats = [
  { value: '+15', unit: 'anos', label: 'No mercado', vital: false },
  { value: '+800', unit: '', label: 'Clínicas atendidas', vital: true },
  { value: '6', unit: 'linhas', label: 'Linhas de produto', vital: false },
  { value: 'DF+', unit: '', label: 'Cobertura e entrega', vital: false },
]

export default function Stats() {
  return (
    <section id="sobre" className="bg-[var(--surface)] border-y border-[var(--line)] py-16 px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-10">
        {/* TODO: cliente confirmar números reais (anos, nº de clínicas, cobertura) */}
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.08}>
            <div className="text-center md:text-left">
              <p
                className={`font-mono text-3xl md:text-4xl font-medium ${
                  s.vital ? 'text-[var(--vital)]' : 'text-[var(--ink)]'
                }`}
              >
                {s.value}
                {s.unit && <span className="text-base md:text-lg ml-1 text-[var(--muted)]">{s.unit}</span>}
              </p>
              <p className="mt-2 text-[11px] uppercase tracking-wider text-[var(--muted)]">{s.label}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
