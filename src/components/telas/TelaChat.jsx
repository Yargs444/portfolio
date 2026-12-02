// =============================================================
// TELA DE CHAT (celular da seção Contato)
// Quando aparece na tela, as mensagens entram uma por uma,
// igual ao chat do vídeo de referência. No fim fica o
// "digitando..." do recrutador.
// =============================================================
import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView } from 'framer-motion'
import { conversa } from '../../data/dados'

const inter = { fontFamily: 'Inter, sans-serif' }

export default function TelaChat({ aoTerminar }) {
  const ref = useRef(null)
  const naTela = useInView(ref, { once: true, amount: 0.5 })
  const [quantas, setQuantas] = useState(0) // quantas mensagens já apareceram

  useEffect(() => {
    if (!naTela) return
    const timers = conversa.map((_, i) => setTimeout(() => setQuantas(i + 1), 500 + i * 900))
    const fim = setTimeout(() => aoTerminar?.(), 500 + conversa.length * 900)
    return () => {
      timers.forEach(clearTimeout)
      clearTimeout(fim)
    }
  }, [naTela, aoTerminar])

  const mostrarDigitando = quantas === conversa.length

  return (
    <div ref={ref} style={{ ...inter, display: 'flex', flexDirection: 'column', flexGrow: 1, backgroundColor: '#EEF0F5', minHeight: 0 }}>
      {/* cabeçalho */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 14px 12px', backgroundColor: '#fff', borderBottom: '1px solid #E2E5EC' }}>
        <svg width="10" height="16" viewBox="0 0 10 16" fill="none">
          <path d="M8 2L2 8l6 6" stroke="#1A73E8" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span style={{ width: 34, height: 34, borderRadius: '50%', backgroundColor: '#121212', color: '#fff', fontWeight: 700, fontSize: 12, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>RH</span>
        <span style={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
          <span style={{ fontWeight: 600, fontSize: 14, color: '#121212' }}>Recrutamento</span>
          <span style={{ fontSize: 11, color: '#00A84F' }}>{mostrarDigitando ? 'digitando...' : 'online'}</span>
        </span>
      </div>

      {/* mensagens */}
      <div style={{ flexGrow: 1, display: 'flex', flexDirection: 'column', gap: 8, padding: '14px 12px 12px', overflow: 'hidden' }}>
        <span style={{ alignSelf: 'center', padding: '4px 10px', borderRadius: 8, backgroundColor: '#DDE1EA', fontWeight: 500, fontSize: 11, color: '#5B6270' }}>Hoje</span>

        <AnimatePresence>
          {conversa.slice(0, quantas).map((m, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 16, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ type: 'spring', stiffness: 300, damping: 24 }}
              style={{ alignSelf: m.minha ? 'flex-end' : 'flex-start', transformOrigin: m.minha ? 'right bottom' : 'left bottom' }}
            >
              <Bolha mensagem={m} />
            </motion.div>
          ))}

          {mostrarDigitando && (
            <motion.div
              key="digitando"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              style={{ alignSelf: 'flex-start', display: 'flex', gap: 4, padding: '12px 14px', borderRadius: '16px 16px 16px 4px', backgroundColor: '#fff' }}
            >
              {[0, 1, 2].map((p) => (
                <motion.span
                  key={p}
                  animate={{ y: [0, -4, 0], opacity: [0.4, 1, 0.4] }}
                  transition={{ duration: 0.9, repeat: Infinity, delay: p * 0.15 }}
                  style={{ width: 6, height: 6, borderRadius: '50%', backgroundColor: '#9AA0AA' }}
                />
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* campo de mensagem */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '8px 12px 26px', backgroundColor: '#fff' }}>
        <span style={{ flexGrow: 1, padding: '9px 14px', borderRadius: 999, backgroundColor: '#EEF0F5', fontSize: 13, color: '#9AA0AA' }}>Mensagem</span>
        <span style={{ width: 34, height: 34, borderRadius: '50%', backgroundColor: '#1A73E8', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 19V5M5 12l7-7 7 7" />
          </svg>
        </span>
      </div>
    </div>
  )
}

function Bolha({ mensagem }) {
  const { texto, minha, hora } = mensagem
  return (
    <div
      style={{
        maxWidth: 210,
        padding: '9px 12px 7px',
        borderRadius: minha ? '16px 16px 4px 16px' : '16px 16px 16px 4px',
        backgroundColor: minha ? '#1A73E8' : '#fff',
        boxShadow: '0 1px 2px rgba(0,0,0,0.06)',
      }}
    >
      <div style={{ fontSize: 13, lineHeight: '18px', color: minha ? '#fff' : '#121212' }}>{texto}</div>
      <div style={{ marginTop: 4, textAlign: 'right', fontSize: 10, color: minha ? '#C9DBFB' : '#9AA0AA' }}>
        {hora}
        {minha && ' ✓✓'}
      </div>
    </div>
  )
}
