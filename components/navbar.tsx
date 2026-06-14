'use client'
import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'

const links = [
  { label: 'Portfólio', href: '#portfolio' },
  { label: 'Como funciona', href: '#processo' },
  { label: 'Especialista', href: '#especialista' },
  { label: 'Sobre', href: '#sobre' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.header
      initial={false}
      animate={{
        backgroundColor: scrolled ? 'rgba(251,252,253,0.72)' : 'rgba(251,252,253,0)',
        borderColor: scrolled ? 'var(--line)' : 'rgba(226,232,236,0)',
      }}
      transition={{ duration: 0.25 }}
      className="fixed top-0 inset-x-0 z-50 border-b"
      style={{ backdropFilter: scrolled ? 'blur(10px)' : 'none' }}
    >
      <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#top" className="font-display text-xl tracking-tight text-[var(--ink)]">
          <span className="font-bold">MED</span>
          <span className="font-light text-[var(--brand)]">line</span>
        </a>

        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm text-[var(--muted)] hover:text-[var(--ink)] transition-colors"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contato"
            className="text-sm font-medium px-4 py-2 rounded-md bg-[var(--brand)] text-white hover:bg-[var(--brand-700)] transition-colors"
          >
            Seja parceiro
          </a>
        </div>

        <button
          className="md:hidden grid place-items-center w-10 h-10 -mr-2 text-[var(--ink)]"
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {open && (
        <div className="md:hidden border-t border-[var(--line)] bg-[var(--paper)]">
          <div className="px-6 py-4 flex flex-col gap-1">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="py-2 text-[var(--ink)]"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#contato"
              onClick={() => setOpen(false)}
              className="mt-2 text-center font-medium px-4 py-3 rounded-md bg-[var(--brand)] text-white"
            >
              Seja parceiro
            </a>
          </div>
        </div>
      )}
    </motion.header>
  )
}
