import Link from 'next/link'
import { headers as getHeaders } from 'next/headers.js'
import { getPayload } from 'payload'
import config from '@/payload.config'

import './style.css'

export async function Header() {
  const headers = await getHeaders()
  const payloadConfig = await config
  const payload = await getPayload({ config: payloadConfig })
  const { user } = await payload.auth({ headers })

  return (
    <nav className="topnav">
      <div className="nav-brand">
        <span>DT</span> · SENAI São Paulo
      </div>
      <ul className="nav-links">
        <li>
          <Link href="#contexto">Contexto</Link>
        </li>
        <li>
          <Link href="#objetivo">Objetivo</Link>
        </li>
        <li>
          <Link href="#escopo">Escopo</Link>
        </li>
        <li>
          <Link href="#macroentregas">Entregas</Link>
        </li>
        <li>
          <Link href="#orcamento">Orçamento</Link>
        </li>
      </ul>
      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
        <div className="nav-badge-style-base dt">Pré Proposta</div>
        {user && (
          <a
            className="nav-badge-style-base admin"
            target="_blank"
            href="http://localhost:3000/admin"
          >
            Acessar Painel de Admin
          </a>
        )}
      </div>
    </nav>
  )
}
