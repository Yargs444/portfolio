// =============================================================
// iPHONE REALISTA
// Moldura de titânio, bezel preto, Dynamic Island, botões
// laterais e reflexo no vidro. O que vai dentro da tela é
// passado como "children".
//
// Uso:
//   <IPhone tema="claro"> <TelaFinancas /> </IPhone>
// tema "claro" = letras pretas na barra de status
// tema "escuro" = letras brancas (pra apps de fundo escuro)
// =============================================================

export default function IPhone({ children, tema = 'claro', fundo = '#ffffff' }) {
  const corTexto = tema === 'claro' ? '#000000' : '#ffffff'

  return (
    <div className="iphone">
      {/* botões laterais */}
      <div className="iphone-botao" style={{ left: -3, top: 118, height: 30 }} />
      <div className="iphone-botao" style={{ left: -3, top: 170, height: 56 }} />
      <div className="iphone-botao" style={{ left: -3, top: 238, height: 56 }} />
      <div className="iphone-botao" style={{ right: -3, top: 196, height: 90, transform: 'scaleX(-1)' }} />

      <div className="iphone-moldura">
        <div className="iphone-bezel">
          <div className="iphone-tela" style={{ backgroundColor: fundo }}>
            <div className="ilha" />

            <div className="conteudo-tela">
              <BarraStatus cor={corTexto} />
              {children}
            </div>

            <div className="home-indicator" style={{ backgroundColor: corTexto, opacity: 0.85 }} />
            <div className="reflexo" />
          </div>
        </div>
      </div>
    </div>
  )
}

function BarraStatus({ cor }) {
  return (
    <div className="barra-status" style={{ color: cor }}>
      <span>9:41</span>
      <div className="icones">
        {/* sinal */}
        <svg width="17" height="11" viewBox="0 0 17 11" fill={cor}>
          <rect x="0" y="7" width="3" height="4" rx="1" />
          <rect x="4.5" y="5" width="3" height="6" rx="1" />
          <rect x="9" y="2.5" width="3" height="8.5" rx="1" />
          <rect x="13.5" y="0" width="3" height="11" rx="1" />
        </svg>
        {/* wi-fi */}
        <svg width="15" height="11" viewBox="0 0 15 11" fill={cor}>
          <path d="M7.5 2.2c2.1 0 4 .8 5.4 2.1l1.1-1.1C12.3 1.6 10 .6 7.5.6S2.7 1.6 1 3.2l1.1 1.1C3.5 3 5.4 2.2 7.5 2.2zm0 3.1c1.2 0 2.3.4 3.2 1.2l1.1-1.1C10.6 4.3 9.1 3.7 7.5 3.7s-3.1.6-4.3 1.7l1.1 1.1c.9-.8 2-1.2 3.2-1.2zm0 3.1c-.5 0-1 .2-1.3.5L7.5 10.2l1.3-1.3c-.3-.3-.8-.5-1.3-.5z" />
        </svg>
        {/* bateria */}
        <div className="bateria">
          <div className="bateria-corpo">
            <span />
          </div>
          <div className="bateria-ponta" />
        </div>
      </div>
    </div>
  )
}
