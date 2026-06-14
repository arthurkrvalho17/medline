'use client'
import { useState } from 'react'
import { AtSign, MessageCircle } from 'lucide-react'
import Reveal from './reveal'

/* Número comercial extraído dos materiais da marca (61 98222-6443).
   TODO: cliente confirmar se é a linha oficial de vendas. */
const WHATSAPP = '5561982226443'

const interesses = [
  'PRP — kits e consumíveis',
  'BMAC — sistemas de aspirado',
  'Centrífugas e equipamentos',
  'Ortobiológicos / ácido hialurônico',
  'Outro / não sei ainda',
]

export default function Contato() {
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({
    nome: '', email: '', tel: '', clinica: '', crm: '', interesse: interesses[0], msg: '',
  })

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }))

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Não enviamos dados a lugar nenhum automaticamente.
    // O usuário inicia a conversa no WhatsApp ao clicar — ele mesmo envia.
    // TODO: integrar com CRM/e-mail do cliente quando houver back-end.
    const texto = encodeURIComponent(
      `Olá, MEDline! Tenho interesse comercial.\n\n` +
        `Nome: ${form.nome}\n` +
        `Clínica/Instituição: ${form.clinica}\n` +
        (form.crm ? `CRM: ${form.crm}\n` : '') +
        `E-mail: ${form.email}\n` +
        `Telefone: ${form.tel}\n` +
        `Linha de interesse: ${form.interesse}\n` +
        (form.msg ? `Mensagem: ${form.msg}` : '')
    )
    window.open(`https://wa.me/${WHATSAPP}?text=${texto}`, '_blank', 'noopener,noreferrer')
    setSent(true)
  }

  const field =
    'w-full rounded-md border border-[var(--line)] bg-[var(--paper)] px-4 py-3 text-sm text-[var(--ink)] placeholder-[var(--muted)]/70 focus:border-[var(--brand)] focus:outline-none transition-colors'

  return (
    <>
      <section id="contato" className="bg-[var(--surface)] border-t border-[var(--line)] py-24 md:py-28 px-6">
        <div className="max-w-5xl mx-auto grid md:grid-cols-[0.9fr_1.1fr] gap-12 md:gap-16">
          <Reveal>
            <p className="font-mono text-xs tracking-[0.18em] text-[var(--brand)] mb-4">SEJA PARCEIRO</p>
            <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight leading-tight">
              Vamos atender sua clínica
            </h2>
            <p className="mt-4 text-[var(--muted)] leading-relaxed">
              Conte o que você precisa e nosso time comercial retorna com condições, catálogo e
              documentação. Atendimento exclusivo a profissionais de saúde habilitados.
            </p>
            <div className="mt-8 flex flex-col gap-3 text-sm">
              <a href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noopener noreferrer"
                 className="inline-flex items-center gap-2 text-[var(--ink)] hover:text-[var(--brand)] transition-colors">
                <MessageCircle className="w-4 h-4 text-[var(--brand)]" /> (61) 98222-6443
              </a>
              <a href="https://instagram.com/medlinedistribuicao" target="_blank" rel="noopener noreferrer"
                 className="inline-flex items-center gap-2 text-[var(--ink)] hover:text-[var(--brand)] transition-colors">
                <AtSign className="w-4 h-4 text-[var(--brand)]" /> @medlinedistribuicao
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            {sent ? (
              <div className="h-full grid place-items-center rounded-lg border border-[var(--line)] bg-[var(--paper)] p-10 text-center">
                <div>
                  <p className="font-display text-xl text-[var(--ink)]">Tudo certo.</p>
                  <p className="mt-2 text-sm text-[var(--muted)]">
                    Abrimos o WhatsApp com sua mensagem pronta. É só enviar que nosso time responde.
                  </p>
                  <button onClick={() => setSent(false)} className="mt-6 font-mono text-xs tracking-wider text-[var(--brand)] hover:underline">
                    ENVIAR OUTRA MENSAGEM
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="grid sm:grid-cols-2 gap-4">
                <input required value={form.nome} onChange={set('nome')} placeholder="Nome*" className={field} />
                <input required type="email" value={form.email} onChange={set('email')} placeholder="E-mail*" className={field} />
                <input required value={form.tel} onChange={set('tel')} placeholder="Telefone / WhatsApp*" className={field} />
                <input required value={form.clinica} onChange={set('clinica')} placeholder="Clínica / Instituição*" className={field} />
                <input value={form.crm} onChange={set('crm')} placeholder="CRM (opcional)" className={field} />
                <select value={form.interesse} onChange={set('interesse')} className={field} aria-label="Linha de interesse">
                  {interesses.map((o) => <option key={o} value={o}>{o}</option>)}
                </select>
                <textarea value={form.msg} onChange={set('msg')} placeholder="Mensagem (opcional)" rows={3} className={`${field} sm:col-span-2 resize-none`} />
                <button type="submit" className="sm:col-span-2 font-medium px-6 py-3 rounded-md bg-[var(--brand)] text-white hover:bg-[var(--brand-700)] transition-colors">
                  Falar com vendas
                </button>
              </form>
            )}
          </Reveal>
        </div>
      </section>

      <footer className="bg-[var(--paper)] py-14 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 pb-10 border-b border-[var(--line)]">
            <a href="#top" className="font-display text-xl tracking-tight">
              <span className="font-bold">MED</span><span className="font-light text-[var(--brand)]">line</span>
            </a>
            <div className="flex items-center gap-6 text-sm text-[var(--muted)]">
              <a href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--ink)] transition-colors">(61) 98222-6443</a>
              <a href="https://instagram.com/medlinedistribuicao" target="_blank" rel="noopener noreferrer" className="hover:text-[var(--ink)] transition-colors">Instagram</a>
              <a href="#contato" className="hover:text-[var(--ink)] transition-colors">Contato</a>
            </div>
          </div>
          <p className="mt-8 text-xs leading-relaxed text-[var(--muted)] max-w-3xl">
            Produtos de uso restrito a profissionais de saúde habilitados. Comercialização conforme
            registro/notificação ANVISA. Este site é informativo e não substitui avaliação médica.
            {/* TODO: cliente inserir CNPJ, razão social, responsável técnico e nº de registro/notificação ANVISA */}
          </p>
          <p className="mt-4 font-mono text-[11px] text-[var(--muted)]">
            © {new Date().getFullYear()} MEDline Distribuição. {/* TODO: razão social e CNPJ */}
          </p>
        </div>
      </footer>
    </>
  )
}
