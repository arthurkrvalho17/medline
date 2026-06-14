'use client'
import { useRef, useState } from 'react'
import { Play } from 'lucide-react'

export default function Especialista() {
  const ref = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)
  const start = () => {
    ref.current?.play()
    setPlaying(true)
  }

  return (
    <section id="especialista" className="bg-[var(--surface)] py-24 md:py-28 px-6 border-y border-[var(--line)]">
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div>
          <p className="font-mono text-xs tracking-[0.18em] text-[var(--brand)] mb-4">NA PRÁTICA</p>
          <h2 className="font-display text-3xl md:text-4xl font-semibold leading-tight tracking-tight mb-4">
            Veja um especialista explicando o tratamento
          </h2>
          <p className="text-[var(--muted)] leading-relaxed">
            Ortopedista demonstrando, na prática clínica, o uso de ortobiológicos.
            {/* TODO: cliente revisar legenda / créditos / autorização de uso do vídeo */}
          </p>
        </div>

        <div className="relative mx-auto w-full max-w-[320px] aspect-[9/16] rounded-xl overflow-hidden border border-[var(--line)] shadow-sm bg-black">
          <video
            ref={ref}
            src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}/media/medline-especialista.mp4`}
            poster={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}/media/poster.jpg`}
            controls={playing}
            playsInline
            preload="metadata"
            className="w-full h-full object-cover"
          />
          {!playing && (
            <button
              onClick={start}
              aria-label="Reproduzir vídeo"
              className="absolute inset-0 grid place-items-center bg-black/20 hover:bg-black/30 transition-colors cursor-pointer"
            >
              <span className="grid place-items-center w-16 h-16 rounded-full bg-[var(--vital)] text-white shadow-lg">
                <Play className="w-7 h-7 ml-0.5" fill="currentColor" />
              </span>
            </button>
          )}
        </div>
      </div>
    </section>
  )
}
