'use client'
import { motion, useReducedMotion } from 'framer-motion'

/* Campo de "células" ambiente: pontos teal com leve drift.
   Substitui a foto de médico de banco de imagem por algo na linguagem
   de instrumento clínico. Discreto e silencioso. */
function CellField() {
  const reduce = useReducedMotion()
  const dots = [
    { x: 18, y: 22, r: 3 }, { x: 64, y: 14, r: 2 }, { x: 82, y: 40, r: 4 },
    { x: 30, y: 52, r: 2.5 }, { x: 50, y: 68, r: 3.5 }, { x: 74, y: 76, r: 2 },
    { x: 14, y: 80, r: 3 }, { x: 44, y: 34, r: 2 }, { x: 88, y: 62, r: 2.5 },
    { x: 24, y: 64, r: 2 }, { x: 60, y: 48, r: 5 }, { x: 38, y: 14, r: 2 },
  ]
  return (
    <svg viewBox="0 0 100 120" className="w-full h-full" aria-hidden="true">
      <defs>
        <radialGradient id="cell" cx="35%" cy="35%" r="75%">
          <stop offset="0%" stopColor="var(--brand)" stopOpacity="0.9" />
          <stop offset="100%" stopColor="var(--brand)" stopOpacity="0.35" />
        </radialGradient>
      </defs>
      {/* hairlines de "grade de laboratório" */}
      {[20, 40, 60, 80, 100].map((y) => (
        <line key={y} x1="0" y1={y} x2="100" y2={y} stroke="var(--line)" strokeWidth="0.3" />
      ))}
      {dots.map((d, i) => (
        <circle
          key={i}
          cx={d.x}
          cy={d.y}
          r={d.r}
          fill="url(#cell)"
          style={
            reduce
              ? undefined
              : { animation: `drift ${6 + (i % 5)}s ease-in-out ${i * 0.4}s infinite alternate` }
          }
        />
      ))}
      {/* uma única célula coral — o acento vital, usado pouquíssimo */}
      <circle cx="60" cy="48" r="2.2" fill="var(--vital)" />
    </svg>
  )
}

const ease = [0.21, 0.5, 0.35, 1] as const

export default function Hero() {
  const reduce = useReducedMotion()
  const rise = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 22 },
    animate: reduce ? undefined : { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay, ease },
  })

  return (
    <section id="top" className="relative pt-32 pb-20 md:pt-40 md:pb-28 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-[1.15fr_0.85fr] gap-12 md:gap-16 items-center">
        <div>
          <motion.p
            {...rise(0)}
            className="font-mono text-[11px] md:text-xs tracking-[0.18em] text-[var(--brand)] mb-6"
          >
            DISTRIBUIDORA · MEDICINA REGENERATIVA ORTOPÉDICA
          </motion.p>

          <motion.h1
            {...rise(0.1)}
            className="font-display text-4xl md:text-[3.4rem] md:leading-[1.05] font-semibold tracking-tight text-[var(--ink)]"
          >
            O melhor tratamento para a dor pode estar dentro do próprio corpo.
          </motion.h1>

          <motion.p
            {...rise(0.2)}
            className="mt-6 text-base md:text-lg text-[var(--muted)] leading-relaxed max-w-xl"
          >
            Distribuímos ortobiológicos com procedência, suporte técnico e treinamento para
            ortopedistas e clínicas. {/* TODO: cliente ajustar cobertura geográfica real */}
          </motion.p>

          <motion.div {...rise(0.32)} className="mt-9 flex flex-col sm:flex-row gap-3">
            <a
              href="#contato"
              className="text-center font-medium px-6 py-3 rounded-md bg-[var(--vital)] text-white hover:brightness-95 transition"
            >
              Seja um parceiro
            </a>
            <a
              href="#portfolio"
              className="text-center font-medium px-6 py-3 rounded-md border border-[var(--brand)] text-[var(--brand)] hover:bg-[var(--brand)]/5 transition"
            >
              Ver portfólio
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={reduce ? false : { opacity: 0, scale: 0.97 }}
          animate={reduce ? undefined : { opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.25, ease }}
          className="relative aspect-[4/5] rounded-lg border border-[var(--line)] bg-[var(--surface)] shadow-sm overflow-hidden"
        >
          <div className="absolute inset-0 p-8">
            <CellField />
          </div>
          {/* legenda de instrumento clínico, em mono */}
          <div className="absolute bottom-0 inset-x-0 px-5 py-3 border-t border-[var(--line)] bg-[var(--paper)]/70 backdrop-blur-sm">
            <p className="font-mono text-[10px] tracking-widest text-[var(--muted)]">
              CONCENTRADO AUTÓLOGO · SISTEMA FECHADO
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
