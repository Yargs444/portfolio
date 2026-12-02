// Tela do app Álcool ou Gasolina (do Figma do projeto)
// Primeiro aparece a tela inicial e depois o modal de resultado sobe.
import { motion } from 'framer-motion'
import { BombaCombustivel } from '../Icones'

const inter = { fontFamily: 'Inter, sans-serif' }

export default function TelaAlcool({ animar = true, comResultado = true }) {
  return (
    <div style={{ ...inter, position: 'relative', flexGrow: 1, backgroundColor: '#212121', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14, padding: '30px 18px 18px' }}>
      <div style={circulo}>
        <BombaCombustivel tamanho={70} />
      </div>
      <span style={{ fontWeight: 700, fontSize: 20, color: '#fff', paddingBottom: 14 }}>Qual melhor opção?</span>

      <Campo rotulo="Álcool (preço por litro):" valor="4.60" />
      <Campo rotulo="Gasolina (preço por litro):" valor="7.30" />
      <div style={{ width: '100%', padding: 10, borderRadius: 3, backgroundColor: '#FF5733', textAlign: 'center', fontWeight: 700, fontSize: 17, color: '#fff' }}>
        Calcular
      </div>

      {/* modal de resultado */}
      {comResultado && (
        <motion.div
          initial={animar ? { y: '100%' } : false}
          animate={{ y: 0 }}
          transition={{ duration: 0.7, delay: animar ? 1.1 : 0, ease: [0.2, 0.8, 0.2, 1] }}
          style={{ position: 'absolute', inset: 0, top: -50, backgroundColor: '#212121', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14, paddingTop: 110 }}
        >
          <div style={circulo}>
            <svg width="70" height="70" viewBox="0 0 64 64">
              <path d="M14 40 L30 22 L44 24 L40 32 L24 46 Z" fill="#B9C3CC" />
              <path d="M30 22 L38 14 L46 18 L44 24 Z" fill="#FF6B3D" />
              <path d="M44 20 Q54 16 58 22" stroke="#DDE3E8" strokeWidth="3" fill="none" strokeLinecap="round" />
              <path d="M22 44 L16 52 L22 54 L28 46 Z" fill="#3C4650" />
              <path d="M54 34 C54 34 49 41 49 44 a5 5 0 0 0 10 0 C59 41 54 34 54 34Z" fill="#FF7A45" />
            </svg>
          </div>
          <span style={{ fontWeight: 700, fontSize: 22, color: '#34C759' }}>Compensa usar Álcool</span>
          <span style={{ fontWeight: 700, fontSize: 18, color: '#fff', marginTop: 6 }}>Com os preços:</span>
          <span style={{ fontSize: 14, color: '#ddd' }}>Álcool: R$ 4.60</span>
          <span style={{ fontSize: 14, color: '#ddd' }}>Gasolina: R$ 7.30</span>
          <span style={{ marginTop: 8, padding: '8px 40px', borderRadius: 4, border: '1px solid #FF5733', color: '#FF5733', fontWeight: 700, fontSize: 14 }}>
            Calcular novamente
          </span>
        </motion.div>
      )}
    </div>
  )
}

function Campo({ rotulo, valor }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8, width: '100%' }}>
      <span style={{ fontWeight: 600, fontSize: 13, color: '#fff' }}>{rotulo}</span>
      <span style={{ padding: '9px 12px', borderRadius: 3, backgroundColor: '#fff', fontSize: 17, color: '#000' }}>{valor}</span>
    </div>
  )
}

const circulo = {
  width: 120,
  height: 120,
  borderRadius: '50%',
  backgroundColor: '#fff',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
}
