import './style.css'

export function Footer() {
  return (
    <footer>
      <div className="footer-brand">
        <span>DT</span> · SENAI São Paulo · Distrito Tecnológico
      </div>
      <div className="footer-info">
        Proposta gerada em março de 2025
        <br />
        <span style={{ color: 'var(--red)' }}>Henkel Brasil</span> · Protótipo EOL
      </div>
      <div className="footer-code">#1370 · PRÉ-PROPOSTA</div>
    </footer>
  )
}
