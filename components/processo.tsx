import Reveal from './reveal'

/* Numeração 01/02/03 honesta: é a sequência real do procedimento. */
const steps = [
  { n: '01', title: 'Coleta', desc: 'Material autólogo do próprio paciente.' },
  { n: '02', title: 'Processamento', desc: 'Concentração em sistema fechado / centrífuga.' },
  { n: '03', title: 'Aplicação', desc: 'Reintrodução no sítio da lesão, pelo médico.' },
]

export default function Processo() {
  return (
    <section id="processo" className="py-24 md:py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <p className="font-mono text-xs tracking-[0.18em] text-[var(--brand)] mb-4">COMO FUNCIONA</p>
          <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight max-w-2xl">
            O fluxo regenerativo, em três etapas
          </h2>
        </Reveal>

        <div className="mt-14 relative">
          {/* linha conectora hairline (desktop) */}
          <div className="hidden md:block absolute top-[34px] left-0 right-0 h-px bg-[var(--line)]" />
          <div className="grid md:grid-cols-3 gap-12 md:gap-8">
            {steps.map((s, i) => (
              <Reveal key={s.n} delay={i * 0.12}>
                <div className="relative">
                  <div className="inline-grid place-items-center bg-[var(--paper)] pr-4">
                    <span className="font-mono text-5xl md:text-6xl font-medium text-[var(--brand)] leading-none">
                      {s.n}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-xl font-medium text-[var(--ink)]">{s.title}</h3>
                  <p className="mt-2 text-[var(--muted)] leading-relaxed max-w-xs">{s.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
