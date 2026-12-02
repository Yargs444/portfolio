// Tela "Home" do App Finanças (copiada do Figma do projeto)
import { motion } from 'framer-motion'
import { SetaCima, SetaBaixo } from '../Icones'

const movimentacoes = [
  { tipo: 'despesa', valor: 'R$ 35.30' },
  { tipo: 'receita', valor: 'R$ 780.30' },
  { tipo: 'receita', valor: 'R$ 50' },
  { tipo: 'despesa', valor: 'R$ 155.90' },
]

const roboto = { fontFamily: 'Roboto, sans-serif' }

export default function TelaFinancas({ animar = true }) {
  return (
    <div style={{ ...roboto, display: 'flex', flexDirection: 'column', flexGrow: 1, backgroundColor: '#F0F4FF' }}>
      {/* cabeçalho */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '14px 16px 12px', backgroundColor: '#fff' }}>
        <svg width="20" height="16" viewBox="0 0 20 16" fill="#121212">
          <rect width="20" height="2" rx="1" />
          <rect y="7" width="20" height="2" rx="1" />
          <rect y="14" width="20" height="2" rx="1" />
        </svg>
        <span style={{ fontSize: 16, color: '#121212' }}>Minhas movimentações</span>
      </div>

      {/* cards de saldo (no app eles rolam pro lado) */}
      <div style={{ display: 'flex', gap: 10, padding: '4px 0 14px 10px', backgroundColor: '#fff', overflow: 'hidden' }}>
        <motion.div
          initial={animar ? { x: 40, opacity: 0 } : false}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
          style={{ ...cardSaldo, backgroundColor: '#3B3DBF' }}
        >
          <span style={{ fontWeight: 500, fontSize: 12 }}>Saldo atual</span>
          <span style={{ fontSize: 22 }}>R$ 1.314,70</span>
        </motion.div>
        <motion.div
          initial={animar ? { x: 60, opacity: 0 } : false}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.2, 0.8, 0.2, 1] }}
          style={{ ...cardSaldo, backgroundColor: '#00B94A' }}
        >
          <span style={{ fontWeight: 500, fontSize: 12 }}>Entradas de hoje</span>
          <span style={{ fontSize: 22 }}>R$ 1.200</span>
        </motion.div>
      </div>

      {/* lista */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, padding: '14px 10px', marginTop: 8, backgroundColor: '#fff', flexGrow: 1 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '0 2px 2px' }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#121212" strokeWidth="2" strokeLinecap="round">
            <rect x="3" y="5" width="18" height="16" rx="2" />
            <path d="M3 10h18M8 3v4M16 3v4" />
          </svg>
          <span style={{ fontWeight: 700, fontSize: 13, color: '#121212' }}>Ultimas movimentações</span>
        </div>

        {movimentacoes.map((item, i) => (
          <motion.div
            key={i}
            initial={animar ? { y: 24, opacity: 0 } : false}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.25 + i * 0.1, ease: [0.2, 0.8, 0.2, 1] }}
            style={{ display: 'flex', flexDirection: 'column', gap: 6, padding: '9px 10px', borderRadius: 4, backgroundColor: '#F0F3FF' }}
          >
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 4,
                width: 'fit-content',
                padding: '3px 8px',
                borderRadius: 4,
                backgroundColor: item.tipo === 'despesa' ? '#EF463A' : '#00B94A',
                color: '#fff',
                fontStyle: 'italic',
                fontSize: 11,
              }}
            >
              {item.tipo === 'despesa' ? <SetaBaixo /> : <SetaCima />}
              {item.tipo}
            </span>
            <span style={{ fontSize: 17, color: '#121212' }}>{item.valor}</span>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

const cardSaldo = {
  display: 'flex',
  flexDirection: 'column',
  gap: 4,
  width: 200,
  flexShrink: 0,
  padding: '14px 12px 18px',
  borderRadius: 4,
  color: '#fff',
}
