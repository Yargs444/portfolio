// Miniaturas que aparecem ao lado do nome de cada projeto na lista

export default function Previa({ id }) {
  if (id === 'financas') return <PreviaFinancas />
  if (id === 'conversor') return <PreviaConversor />
  if (id === 'alcool') return <PreviaAlcool />
  if (id === 'rbtennis') return <PreviaRb />
  return null
}

const barra = (largura, altura, cor, extra = {}) => ({ width: largura, height: altura, backgroundColor: cor, borderRadius: 1, flexShrink: 0, ...extra })

function PreviaFinancas() {
  return (
    <div className="previa-tela" style={{ backgroundColor: '#F0F4FF', display: 'flex', flexDirection: 'column', gap: 4, padding: 6 }}>
      <div style={{ display: 'flex', gap: 3 }}>
        <div style={{ ...barra(56, 22, '#3B3DBF'), borderRadius: 2, padding: '4px 5px', display: 'flex', flexDirection: 'column', gap: 2 }}>
          <div style={barra(20, 2, 'rgba(255,255,255,0.7)')} />
          <div style={barra(34, 5, '#fff')} />
        </div>
        <div style={{ ...barra(30, 22, '#00B94A'), borderRadius: 2 }} />
      </div>
      {['#EF463A', '#00B94A'].map((cor, i) => (
        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 3, padding: 3, borderRadius: 2, backgroundColor: '#fff' }}>
          <div style={barra(14, 4, cor)} />
          <div style={barra(22 + i * 4, 3, '#9AA0AA')} />
        </div>
      ))}
    </div>
  )
}

function PreviaConversor() {
  return (
    <div className="previa-tela" style={{ backgroundColor: '#161616', padding: '8px 7px' }}>
      <div style={{ borderRadius: 3, overflow: 'hidden', backgroundColor: '#F9F9F9' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 2, padding: 4, borderBottom: '1px solid #D0D0D0' }}>
          <div style={barra(30, 2, '#888')} />
          <div style={barra(14, 3, '#000')} />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 2, padding: 4 }}>
          <div style={barra(44, 2, '#888')} />
          <div style={barra(12, 3, '#AAA')} />
        </div>
        <div style={{ height: 9, backgroundColor: '#FB4B57' }} />
      </div>
    </div>
  )
}

function PreviaAlcool() {
  return (
    <div className="previa-tela" style={{ backgroundColor: '#212121', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, padding: '6px 10px' }}>
      <div style={{ width: 20, height: 20, borderRadius: '50%', backgroundColor: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={barra(7, 10, '#FF5733')} />
      </div>
      <div style={barra('100%', 6, '#fff')} />
      <div style={barra('100%', 6, '#fff')} />
      <div style={barra('100%', 7, '#FF5733')} />
    </div>
  )
}

function PreviaRb() {
  return (
    <div className="previa-tela" style={{ borderRadius: 6, backgroundColor: '#2B2D31', display: 'flex', flexDirection: 'column' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 3, padding: '4px 5px' }}>
        <span style={{ width: 5, height: 5, borderRadius: '50%', backgroundColor: '#FF5F57' }} />
        <span style={{ width: 5, height: 5, borderRadius: '50%', backgroundColor: '#FEBC2E' }} />
        <span style={{ width: 5, height: 5, borderRadius: '50%', backgroundColor: '#28C840' }} />
        <span style={{ flexGrow: 1, height: 5, marginLeft: 2, borderRadius: 2, backgroundColor: '#1A1B1E' }} />
      </div>
      <div style={{ position: 'relative', flexGrow: 1, padding: 6, background: 'radial-gradient(70% 60% at 72% 38%, #1B4A31 0%, #0E2A1C 70%)' }}>
        <div style={{ width: 46, fontFamily: 'Instrument Serif, serif', fontSize: 9, lineHeight: '9px', color: '#F3F1E7' }}>
          Tênis de <em style={{ color: '#D9F24B' }}>verdade</em>
        </div>
        <div style={{ position: 'absolute', left: 54, top: 8, width: 26, height: 26, borderRadius: '50%', background: 'radial-gradient(circle at 35% 30%, #E6F57A 0%, #C9E03C 45%, #7E9A1C 100%)' }} />
      </div>
    </div>
  )
}
