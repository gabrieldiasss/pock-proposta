import React from 'react'
import './styles.css'
import { Header } from '@/components/Header'
import { Hero } from '@/components/Hero'
import { Contexto } from '@/components/Contexto'
import { Objetivo } from '@/components/Objetivo'
import { Premissas } from '@/components/Premissas'
import { Escopo } from '@/components/Escopo'
import { Macroentregas } from '@/components/Macroentregas'
import { Cronograma } from '@/components/Cronograma'
import { Riscos } from '@/components/Riscos'
import { Orcamento } from '@/components/Orcamento'
import { Footer } from '@/components/Footer'

export default async function HomePage() {
  return (
    <div className="home">
      <Header />
      <Hero />
      <Contexto />
      <Objetivo />
      <Premissas />
      <Escopo />
      <Macroentregas />
      <Cronograma />
      <Riscos />
      <Orcamento />
      <Footer />
    </div>
  )
}

/* ;<div className="content">
  <h1>Distrito Tecnológico</h1>
  <p>Bem-vindo ao Distrito Tecnológico</p>
  {!user && <h1>Welcome to your new project.</h1>}
  {user && (
    <>
      <h1>Welcome back, {user.email}</h1>
      <div className="links">
        <a
          className="admin"
          href={payloadConfig.routes.admin}
          rel="noopener noreferrer"
          target="_blank"
        >
          Go to admin panel
        </a>
      </div>
    </>
  )}
</div>

  <div className="project">
        <h1>{heroSection.propostal}</h1>
        <div className="infos">
          <div>Valor: {formatCurrencyBRL(heroSection.totalProject)}</div>
          <div>Meses: {heroSection.timeMonthsProject} meses</div>
        </div>
      </div>

 */
