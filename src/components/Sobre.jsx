// =============================================================
// SEÇÃO 02 — SOBRE
// Animações:
// - crachá cai do alto e fica balançando no cordão
// - título aparece palavra por palavra
// - faixa da stack desliza sem parar, sempre na mesma velocidade
// =============================================================
import { useRef } from 'react'
import { motion, useAnimationFrame, useMotionValue } from 'framer-motion'
import TextoRevelado, { Surgir } from './TextoRevelado'
import { stack } from '../data/dados'

const suave = [0.2, 0.8, 0.2, 1]

const diferenciais = [
  { titulo: 'Olhar de designer', texto: 'Leio um layout e respeito cada espaçamento, cor e fonte.' },
  { titulo: 'Web e mobile', texto: 'React e Next.js no navegador, React Native no celular.' },
  { titulo: 'Sempre construindo', texto: 'Cada coisa que estudo vira um projeto de verdade.' },
]

// larguras das barrinhas do código de barras
const barras = [3, 1, 4, 2, 1, 5, 2, 1, 3, 1, 4, 2, 1, 3, 5, 1, 2, 4, 1, 3, 2, 1, 5, 2, 1, 3, 4, 1, 2, 3, 1, 5, 2, 1, 3, 2, 4, 1, 3, 2, 1, 5, 2]

export default function Sobre() {
  return (
    <section id="sobre" className="secao sobre">
      <div className="grade" />
      <div className="brilho" style={{ width: 720, height: 720, left: -80, top: 140 }} />
      <div className="linha-topo" />

      <div className="cabecalho-secao">
        <Surgir y={12}>
          <span className="rotulo">// 02 — Sobre mim</span>
        </Surgir>
        <Surgir y={12} atraso={0.1}>
          <span className="detalhe">Quem está por trás do código</span>
        </Surgir>
      </div>

      <div className="sobre-principal">
        <Cracha />

        <div className="sobre-texto">
          <TextoRevelado
            as="h2"
            className="titulo-secao"
            partes={['Eu já desenhava as telas. Agora eu', { texto: 'dou vida', classe: 'azul' }, 'a elas.']}
          />

          <Surgir atraso={0.3} className="paragrafos">
            <p>
              Por mais de 2 anos fui diagramador de sites na <strong>RGB</strong>, uma agência de marketing. Montava layouts pixel a pixel e
              entregava para outra pessoa programar.
            </p>
            <p>
              Hoje eu fecho esse ciclo: estudo <strong>Engenharia de Software na UNIP</strong> e crio apps e sites com React e React Native, sem
              perder o olhar de designer.
            </p>
          </Surgir>

          <div className="diferenciais">
            {diferenciais.map((item, i) => (
              <Surgir key={item.titulo} atraso={0.45 + i * 0.12} className="diferencial">
                <small>0{i + 1}</small>
                <strong>{item.titulo}</strong>
                <p>{item.texto}</p>
              </Surgir>
            ))}
          </div>
        </div>
      </div>

      <FaixaStack />
    </section>
  )
}

// ---------- crachá pendurado ----------
function Cracha() {
  return (
    <div className="cracha-palco">
      {/* cordão */}
      <svg width="200" height="140" viewBox="0 0 200 140" style={{ position: 'absolute', left: 150, top: -10 }}>
        <path d="M40 0 C60 60 80 100 100 130" fill="none" stroke="#1a73e8" strokeWidth="10" strokeLinecap="round" />
        <path d="M160 0 C140 60 120 100 100 130" fill="none" stroke="#0d4fb0" strokeWidth="10" strokeLinecap="round" />
      </svg>

      <div className="sombra-chao" style={{ bottom: 20 }} />

      <motion.div
        className="cracha"
        initial={{ y: -260, rotate: -24, opacity: 0 }}
        whileInView={{ y: 0, rotate: 6, opacity: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ type: 'spring', stiffness: 60, damping: 9, mass: 1.2 }}
      >
        {/* balanço contínuo depois que cai */}
        <motion.div
          animate={{ rotate: [0, -3, 0, 3, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
          style={{ display: 'flex', flexGrow: 1, transformOrigin: '50% -120px' }}
        >
          <div className="cracha-face">
            <div className="cracha-topo">
              <div className="cracha-furo" />
              <span className="cracha-pass">DEV PASS · 2026</span>
            </div>

            <div className="cracha-info">
              <div className="cracha-avatar">
                <span>YS</span>
              </div>
              <div>
                <div className="cracha-nome">
                  Yago Oliveira
                  <br />
                  Santos
                </div>
                <div className="cracha-cargo">Dev Front-end · React &amp; RN</div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                <div className="cracha-linha">
                  <small>LOCAL</small>
                  <span>Ribeirão Preto/SP</span>
                </div>
                <div className="cracha-linha">
                  <small>CURSO</small>
                  <span>Eng. Software · UNIP</span>
                </div>
                <div className="cracha-linha">
                  <small>STATUS</small>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 6, color: '#34d27b' }}>
                    <span className="ponto-verde" style={{ width: 6, height: 6 }} />
                    Aberto a vagas
                  </span>
                </div>
              </div>
              <div className="codigo-barras">
                {barras.map((largura, i) => (
                  <span key={i} style={{ width: largura }} />
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}

// ---------- faixa infinita da stack ----------
function FaixaStack() {
  const x = useMotionValue(0)
  const trilhoRef = useRef(null)

  // anda sempre na mesma velocidade, não importa se a pessoa rola ou não
  useAnimationFrame((_, delta) => {
    const largura = trilhoRef.current ? trilhoRef.current.scrollWidth / 2 : 1000
    const velocidade = 50 // pixels por segundo
    let novo = x.get() - (velocidade * delta) / 1000
    if (novo <= -largura) novo += largura // volta pro começo sem dar "pulo"
    x.set(novo)
  })

  const itens = [...stack, ...stack] // duplicado pra emendar sem buraco

  return (
    <div className="faixa-stack">
      {/* caixa interna: segue o mesmo grid (1200px) do resto do site */}
      <div className="faixa-conteudo">
        <span className="faixa-rotulo">MINHA STACK →</span>
        {/* janela onde os nomes passam (corta o que sai do grid) */}
        <div className="faixa-janela">
          <motion.div className="faixa-trilho" ref={trilhoRef} style={{ x }}>
            {itens.map((nome, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 28 }}>
                <span style={{ color: nome === 'Figma' || nome === 'Git' ? '#3A3F4A' : '#fff' }}>{nome}</span>
                <i />
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  )
}
