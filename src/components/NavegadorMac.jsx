// =============================================================
// JANELA DE NAVEGADOR DO MAC
// Com os três "potinhos" (vermelho, amarelo, verde) e o link.
// =============================================================
import { Cadeado } from './Icones'

export default function NavegadorMac({ link, children, largura = 600 }) {
  return (
    <div className="navegador" style={{ width: largura }}>
      <div className="navegador-barra">
        <div className="potinhos">
          <span />
          <span />
          <span />
        </div>
        <div className="navegador-link">
          <Cadeado />
          {link}
        </div>
        {/* espaço pra deixar o link centralizado */}
        <div style={{ width: 52 }} />
      </div>
      {children}
    </div>
  )
}
