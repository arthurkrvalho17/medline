import Reveal from './reveal'

/* ASSINATURA VISUAL: cada card é uma ficha técnica.
   Specs em mono, alinhadas como planilha de laboratório.
   Copy descritiva — sem alegação de eficácia, cura ou resultado clínico.
   TODO: cliente revisar linhas, descrições e specs conforme catálogo e registro/notificação ANVISA. */
const lines = [
  {
    code: 'LINHA 01',
    category: 'PRP',
    name: 'Kits para Plasma Rico em Plaquetas',
    desc: 'Insumos e consumíveis para preparo autólogo de concentrado de plaquetas.',
    specs: [
      ['Origem', 'Autóloga'],
      ['Preparo', 'Sistema fechado'],
      ['Uso', 'Ambulatorial'],
      ['Embalagem', 'Kit descartável'],
    ],
  },
  {
    code: 'LINHA 02',
    category: 'BMAC',
    name: 'Sistemas para Aspirado de Medula Óssea',
    desc: 'Dispositivos para coleta e concentração de aspirado medular autólogo.',
    specs: [
      ['Coleta', 'Crista ilíaca'],
      ['Processamento', 'Sistema fechado'],
      ['Aplicação', 'Intra-articular'],
      ['Origem', 'Autóloga'],
    ],
  },
  {
    code: 'LINHA 03',
    category: 'CENTRÍFUGAS',
    name: 'Equipamentos e Consumíveis',
    desc: 'Centrífugas e acessórios para os protocolos de processamento.',
    specs: [
      ['Rotor', 'Fixo / oscilante'],
      ['Protocolos', 'Pré-configurados'],
      ['Suporte', 'Assistência técnica'],
      ['Insumos', 'Reposição contínua'],
    ],
  },
  {
    code: 'LINHA 04',
    category: 'ORTOBIOLÓGICOS',
    name: 'Ácido Hialurônico e Biomateriais',
    desc: 'Linha de viscossuplementação e biomateriais com documentação regulatória.',
    specs: [
      ['Rastreabilidade', 'Por lote'],
      ['Armazenamento', 'Controlado'],
      ['Registro', 'ANVISA'],
      ['Documentação', 'Completa'],
    ],
  },
]

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-24 md:py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <p className="font-mono text-xs tracking-[0.18em] text-[var(--brand)] mb-4">PORTFÓLIO</p>
          <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight max-w-2xl">
            Linhas de produto para o fluxo regenerativo
          </h2>
          <p className="mt-4 text-[var(--muted)] max-w-2xl leading-relaxed">
            Procedência documentada e suporte técnico em cada linha. Produtos de uso restrito a
            profissionais de saúde habilitados.
          </p>
        </Reveal>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-2 gap-5">
          {lines.map((line, i) => (
            <Reveal key={line.code} delay={(i % 2) * 0.08}>
              <article className="group h-full rounded-lg border border-[var(--line)] bg-[var(--paper)] p-6 md:p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--brand)] hover:shadow-[0_8px_30px_-12px_rgba(12,107,110,0.25)]">
                <div className="flex items-baseline justify-between gap-3">
                  <span className="font-mono text-[11px] tracking-widest text-[var(--muted)]">
                    {line.code}
                  </span>
                  <span className="font-mono text-[11px] tracking-widest text-[var(--brand)]">
                    {line.category}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-xl md:text-2xl font-medium text-[var(--ink)]">
                  {line.name}
                </h3>
                <p className="mt-2 text-sm text-[var(--muted)] leading-relaxed">{line.desc}</p>

                <dl className="mt-6 border-t border-[var(--line)]">
                  {line.specs.map(([k, v]) => (
                    <div
                      key={k}
                      className="flex items-center justify-between py-2.5 border-b border-[var(--line)]"
                    >
                      <dt className="font-mono text-[11px] uppercase tracking-wider text-[var(--muted)]">
                        {k}
                      </dt>
                      <dd className="font-mono text-[13px] text-[var(--ink)]">{v}</dd>
                    </div>
                  ))}
                </dl>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
