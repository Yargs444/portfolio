// Primeira dobra do site RB Tennis (rb-tennis-site.vercel.app)
import { motion } from 'framer-motion'

const cores = {
  fundo: '#0E2A1C',
  brilho: '#1B4A31',
  limao: '#D9F24B',
  creme: '#F3F1E7',
}

export default function TelaRbTennis({ animar = true }) {
  return (
    <div
      style={{
        position: 'relative',
        height: 380,
        padding: '22px 30px',
        overflow: 'hidden',
        background: `radial-gradient(70% 60% at 72% 38%, ${cores.brilho} 0%, ${cores.fundo} 70%)`,
      }}
    >
      {/* menu do site */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span style={{ fontFamily: 'Instrument Serif, serif', fontStyle: 'italic', fontSize: 22, color: cores.creme }}>
          RB <span style={{ color: cores.limao }}>Tennis</span>
        </span>
        <div style={{ display: 'flex', alignItems: 'center', gap: 18, fontFamily: 'Inter Tight, sans-serif', fontWeight: 600, fontSize: 11, color: cores.creme }}>
          <span>Treinamento</span>
          <span>Sobre</span>
          <span>Conteúdo</span>
          <span style={{ padding: '7px 13px', borderRadius: 999, backgroundColor: cores.limao, color: cores.fundo, fontWeight: 700 }}>Agendar aula</span>
        </div>
      </div>

      <motion.div
        initial={animar ? { y: 30, opacity: 0 } : false}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2, ease: [0.2, 0.8, 0.2, 1] }}
        style={{ marginTop: 70, position: 'relative', zIndex: 2 }}
      >
        <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 9, letterSpacing: '0.14em', color: cores.creme, opacity: 0.85 }}>
          TREINAMENTO + CONTEÚDO · RIBEIRÃO PRETO/SP
        </div>
        <div style={{ marginTop: 12, width: 380, fontFamily: 'Instrument Serif, serif', fontSize: 50, lineHeight: '48px', color: cores.creme }}>
          Tênis de <em style={{ color: cores.limao }}>verdade</em>, dentro e fora das quadras.
        </div>
      </motion.div>

      {/* linhas da quadra */}
      <svg width="600" height="380" viewBox="0 0 600 380" style={{ position: 'absolute', inset: 0 }}>
        <path d="M420 60 L560 60 L600 300 L240 300 Z" fill="none" stroke="rgba(243,241,231,0.12)" strokeWidth="1" />
        <path d="M0 360 C140 330 300 330 460 250" fill="none" stroke="rgba(217,242,75,0.35)" strokeWidth="1" strokeDasharray="3 5" />
      </svg>

      {/* bola de tênis girando */}
      <motion.div
        initial={animar ? { scale: 0.6, opacity: 0, x: 60 } : false}
        animate={{ scale: 1, opacity: 1, x: 0, rotate: 360 }}
        transition={{
          scale: { duration: 0.9, ease: [0.2, 0.8, 0.2, 1] },
          opacity: { duration: 0.5 },
          x: { duration: 0.9, ease: [0.2, 0.8, 0.2, 1] },
          rotate: { duration: 18, repeat: Infinity, ease: 'linear' },
        }}
        style={{
          position: 'absolute',
          left: 380,
          top: 96,
          width: 140,
          height: 140,
          borderRadius: '50%',
          background: 'radial-gradient(circle at 35% 30%, #E6F57A 0%, #C9E03C 45%, #7E9A1C 100%)',
          boxShadow: '0 24px 50px rgba(0,0,0,0.5)',
        }}
      >
        <svg width="140" height="140" viewBox="0 0 74 74">
          <path d="M14 8 C34 22 34 52 14 66" fill="none" stroke={cores.creme} strokeWidth="2.2" strokeLinecap="round" />
          <path d="M60 8 C42 22 42 52 60 66" fill="none" stroke={cores.creme} strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      </motion.div>
    </div>
  )
}
