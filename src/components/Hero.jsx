// =============================================================
// SEÇÃO 01 — HERO
// Animações:
// - título sobe palavra por palavra
// - celular flutua devagar e inclina seguindo o mouse
// - cards dos outros apps "pulam" pra fora do celular
// - ao rolar, celular e cards se mexem em velocidades
//   diferentes (efeito parallax)
// =============================================================
import { useRef } from 'react'
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion'
import TextoRevelado, { Surgir } from './TextoRevelado'
import { BotaoPrimario, BotaoBorda } from './Botoes'
import IPhone from './IPhone'
import TelaFinancas from './telas/TelaFinancas'
import { BombaCombustivel } from './Icones'
import { links, numeros } from '../data/dados'

const suave = [0.2, 0.8, 0.2, 1]

export default function Hero() {
  const secaoRef = useRef(null)

  // ---- parallax do scroll ----
  const { scrollYProgress } = useScroll({ target: secaoRef, offset: ['start start', 'end start'] })
  const yCelular = useTransform(scrollYProgress, [0, 1], [0, -120])
  const yCardCima = useTransform(scrollYProgress, [0, 1], [0, -260])
  const yCardBaixo = useTransform(scrollYProgress, [0, 1], [0, -40])
  const giroScroll = useTransform(scrollYProgress, [0, 1], [-6, 6])

  // ---- inclinação seguindo o mouse ----
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const giroY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-14, 14]), { stiffness: 120, damping: 18 })
  const giroX = useSpring(useTransform(mouseY, [-0.5, 0.5], [10, -10]), { stiffness: 120, damping: 18 })

  function aoMoverMouse(e) {
    const caixa = e.currentTarget.getBoundingClientRect()
    mouseX.set((e.clientX - caixa.left) / caixa.width - 0.5)
    mouseY.set((e.clientY - caixa.top) / caixa.height - 0.5)
  }

  function aoSairMouse() {
    mouseX.set(0)
    mouseY.set(0)
  }

  return (
    <section id="inicio" className="secao hero" ref={secaoRef} onMouseMove={aoMoverMouse} onMouseLeave={aoSairMouse}>
      <div className="grade" />
      <div className="brilho" style={{ width: 760, height: 760, right: -80, top: 60 }} />

      <div className="hero-principal">
        {/* ---------- texto ---------- */}
        <div className="hero-texto">
          <Surgir atraso={0.3} y={16}>
            <span className="selo-status">
              <span className="ponto-verde" />
              Disponível · estágio e júnior
            </span>
          </Surgir>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <Surgir atraso={0.4} y={12}>
              <span className="rotulo">// Dev React &amp; React Native</span>
            </Surgir>
            <TextoRevelado className="titulo-gigante" atraso={0.45} partes={['Do pixel', <br key="br" />, 'ao', { texto: 'app.', classe: 'azul' }]} />
          </div>

          <Surgir atraso={0.9}>
            <p className="descricao">
              Oi, eu sou o <strong>Yago</strong>. Passei 2 anos desenhando sites numa agência de marketing — hoje eu transformo esses designs
              em <strong>apps e sites reais com React e React Native</strong>. Estudante de Engenharia de Software na UNIP, em Ribeirão Preto.
            </p>
          </Surgir>

          <Surgir atraso={1.05} className="botoes">
            <BotaoPrimario texto="Ver meus projetos" href="#projetos" />
            <BotaoBorda texto="GitHub" href={links.github} github />
          </Surgir>
        </div>

        {/* ---------- celular ---------- */}
        <div className="hero-palco" style={{ perspective: 1400 }}>
          <motion.div className="sombra-chao" animate={{ scaleX: [1, 0.85, 1], opacity: [1, 0.7, 1] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }} />

          <motion.div style={{ position: 'absolute', inset: 0, y: yCelular }}>
            <motion.div
              initial={{ opacity: 0, y: 120, rotate: -14 }}
              animate={{ opacity: 1, y: 0, rotate: -6 }}
              transition={{ duration: 1.4, delay: 0.3, ease: suave }}
              style={{ position: 'absolute', left: 116, top: 20, rotateY: giroY, rotateX: giroX, rotateZ: giroScroll, transformStyle: 'preserve-3d' }}
            >
              {/* flutuando */}
              <motion.div animate={{ y: [0, -16, 0] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}>
                <IPhone>
                  <TelaFinancas />
                </IPhone>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* card Conversor (sobe mais rápido ao rolar) */}
          <motion.div className="card-flutuante" style={{ left: -40, top: 150, y: yCardCima }}>
            <motion.div
              initial={{ opacity: 0, scale: 0.6, x: 120, rotate: 0 }}
              animate={{ opacity: 1, scale: 1, x: 0, rotate: -6 }}
              transition={{ duration: 1, delay: 1.3, ease: suave }}
            >
              <motion.div animate={{ y: [0, 10, 0] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}>
                <CardConversor />
              </motion.div>
            </motion.div>
          </motion.div>

          {/* card Álcool (sobe mais devagar ao rolar) */}
          <motion.div className="card-flutuante" style={{ right: -30, bottom: 60, y: yCardBaixo }}>
            <motion.div
              initial={{ opacity: 0, scale: 0.6, x: -120, rotate: 0 }}
              animate={{ opacity: 1, scale: 1, x: 0, rotate: 6 }}
              transition={{ duration: 1, delay: 1.55, ease: suave }}
            >
              <motion.div animate={{ y: [0, -12, 0] }} transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 1.4 }}>
                <CardAlcool />
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* ---------- rodapé do hero ---------- */}
      <Surgir atraso={1.3} y={20} className="hero-rodape">
        <a href="#sobre" className="indicador-scroll">
          <span className="mouse">
            <span />
          </span>
          Role para ver os projetos
        </a>

        <div className="numeros">
          {numeros.map((n, i) => (
            <div key={n.valor} style={{ display: 'flex', alignItems: 'center', gap: 40 }}>
              {i > 0 && <div className="divisor" />}
              <div className="numero">
                <strong className={n.azul ? 'azul' : ''}>{n.valor}</strong>
                <span>
                  {n.texto[0]}
                  <br />
                  {n.texto[1]}
                </span>
              </div>
            </div>
          ))}
        </div>
      </Surgir>
    </section>
  )
}

// ---------- cards que flutuam em volta do celular ----------

function CardConversor() {
  return (
    <div style={{ width: 224, padding: 10, borderRadius: 20, backgroundColor: '#161616', border: '1px solid #2A2F3A', display: 'flex', flexDirection: 'column', gap: 8 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', padding: '2px 4px', fontFamily: 'JetBrains Mono, monospace', fontSize: 10, letterSpacing: '0.1em' }}>
        <span style={{ color: '#8AB4F8' }}>CONVERSOR DE MOEDA</span>
        <span style={{ color: '#5B6270' }}>RN</span>
      </div>
      <div style={{ borderRadius: 10, overflow: 'hidden', backgroundColor: '#F9F9F9', fontFamily: 'Roboto, sans-serif', color: '#000' }}>
        <div style={{ padding: '9px 10px', borderBottom: '1px solid #C9C9C9' }}>
          <div style={{ fontSize: 10 }}>Selecione sua moeda</div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 4, fontSize: 12 }}>
            USD
            <svg width="8" height="5" viewBox="0 0 8 5">
              <path d="M0 0h8L4 5z" fill="#555" />
            </svg>
          </div>
        </div>
        <div style={{ padding: '9px 10px' }}>
          <div style={{ fontSize: 10 }}>Digite um valor para converter em (R$)</div>
          <div style={{ marginTop: 4, fontSize: 12, color: '#9A9A9A' }}>EX: 150</div>
        </div>
        <div style={{ padding: 8, backgroundColor: '#FB4B57', textAlign: 'center', fontWeight: 700, fontSize: 12, color: '#fff' }}>Converter</div>
      </div>
    </div>
  )
}

function CardAlcool() {
  return (
    <div style={{ width: 190, padding: '14px 14px 16px', borderRadius: 20, backgroundColor: '#212121', border: '1px solid #333', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, fontFamily: 'Inter, sans-serif' }}>
      <span style={{ alignSelf: 'flex-start', fontFamily: 'JetBrains Mono, monospace', fontSize: 10, letterSpacing: '0.1em', color: '#8AB4F8' }}>ÁLCOOL X GASOLINA</span>
      <div style={{ width: 52, height: 52, borderRadius: '50%', backgroundColor: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <BombaCombustivel tamanho={28} />
      </div>
      <span style={{ fontWeight: 700, fontSize: 14, color: '#34C759' }}>Compensa usar Álcool</span>
      <span style={{ fontSize: 11, lineHeight: '16px', color: '#ddd', textAlign: 'center' }}>
        Álcool: R$ 4.60
        <br />
        Gasolina: R$ 7.30
      </span>
      <span style={{ padding: '6px 14px', borderRadius: 4, border: '1px solid #FF5733', color: '#FF5733', fontWeight: 700, fontSize: 11 }}>Calcular novamente</span>
    </div>
  )
}
