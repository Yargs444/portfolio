// Tela do Conversor de Moeda (igual ao app rodando no emulador)
import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

const roboto = { fontFamily: 'Roboto, sans-serif' }

export default function TelaConversor({ animar = true }) {
  // efeito de "digitando" o valor 150
  const [valor, setValor] = useState(animar ? '' : '150')

  useEffect(() => {
    if (!animar) return
    const digitos = ['1', '15', '150']
    const timers = digitos.map((texto, i) => setTimeout(() => setValor(texto), 700 + i * 220))
    return () => timers.forEach(clearTimeout)
  }, [animar])

  return (
    <div style={{ ...roboto, flexGrow: 1, backgroundColor: '#161616', padding: '40px 16px 16px' }}>
      <motion.div
        initial={animar ? { y: 30, opacity: 0 } : false}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
        style={{ display: 'flex', flexDirection: 'column', borderRadius: 8, overflow: 'hidden', backgroundColor: '#F9F9F9' }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, padding: '12px 10px', borderBottom: '1px solid #C9C9C9' }}>
          <span style={{ fontSize: 13, color: '#000' }}>Selecione sua moeda</span>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 4px' }}>
            <span style={{ fontSize: 15, color: '#000' }}>USD</span>
            <svg width="9" height="5" viewBox="0 0 8 5">
              <path d="M0 0h8L4 5z" fill="#555" />
            </svg>
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, padding: '12px 10px' }}>
          <span style={{ fontSize: 13, color: '#000' }}>Digite um valor para converter em (R$)</span>
          <span style={{ fontSize: 17, color: valor ? '#000' : '#9A9A9A', padding: '0 4px', minHeight: 22 }}>
            {valor || 'EX: 150'}
            {animar && <Cursor />}
          </span>
        </div>
        <motion.div
          animate={animar ? { backgroundColor: ['#FB4B57', '#FB4B57', '#D93A45', '#FB4B57'] } : {}}
          transition={{ duration: 0.4, delay: 1.6 }}
          style={{ display: 'flex', justifyContent: 'center', padding: 12, backgroundColor: '#FB4B57' }}
        >
          <span style={{ fontWeight: 700, fontSize: 16, color: '#fff' }}>Converter</span>
        </motion.div>
      </motion.div>
    </div>
  )
}

function Cursor() {
  return (
    <motion.span
      animate={{ opacity: [1, 0, 1] }}
      transition={{ duration: 1, repeat: Infinity }}
      style={{ display: 'inline-block', width: 1.5, height: 16, marginLeft: 2, verticalAlign: 'middle', backgroundColor: '#1a73e8' }}
    />
  )
}
