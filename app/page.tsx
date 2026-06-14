import Navbar from '@/components/navbar'
import Hero from '@/components/hero'
import Stats from '@/components/stats'
import Portfolio from '@/components/portfolio'
import Processo from '@/components/processo'
import Especialista from '@/components/especialista'
import Depoimentos from '@/components/depoimentos'
import Contato from '@/components/contato'

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Stats />
      <Portfolio />
      <Processo />
      <Especialista />
      <Depoimentos />
      <Contato />
    </main>
  )
}
