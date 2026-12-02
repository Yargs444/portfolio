// =============================================================
// SEÇÃO 05 — CONTATO + RODAPÉ
// Animações:
// - título sobe palavra por palavra
// - botão "Copiar" copia o e-mail e mostra "Copiado!"
// - celular entra girando e as mensagens do chat aparecem uma
//   por uma; quando terminam, o card "Nova mensagem" desliza
// =============================================================
import { useCallback, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import TextoRevelado, { Surgir } from './TextoRevelado'
import IPhone from './IPhone'
import TelaChat from './telas/TelaChat'
import { Copiar, Envelope, IconeCanal, SetaDiagonal, SetaCima, Check } from './Icones'
import { canais, links } from '../data/dados'

const suave = [0.2, 0.8, 0.2, 1]

export default function Contato() {
  const [copiado, setCopiado] = useState(false)
  const [chatTerminou, setChatTerminou] = useState(false)
  const terminar = useCallback(() => setChatTerminou(true), [])

  async function copiarEmail() {
    try {
      await navigator.clipboard.writeText(links.email)
      setCopiado(true)
      setTimeout(() => setCopiado(false), 2000)
    } catch {
      // se o navegador bloquear, abre o e-mail
      window.location.href = `mailto:${links.email}`
    }
  }

  return (
    <section id="contato" className="secao contato">
      <div className="grade" />
      <div className="linha-topo" />
      <div className="brilho" style={{ width: 1400, height: 500, left: '50%', marginLeft: -700, bottom: -320, opacity: 0.5 }} />

      <div className="contato-principal">
        {/* ---------- texto e canais ---------- */}
        <div className="contato-texto">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <Surgir y={12}>
              <span className="rotulo">// 05 — Contato</span>
            </Surgir>
            <TextoRevelado as="h2" className="titulo-projetos" partes={['Bora construir', <br key="br" />, 'algo', { texto: 'junto?', classe: 'azul' }]} />
            <Surgir atraso={0.3}>
              <p className="descricao" style={{ fontSize: 17, lineHeight: '28px' }}>
                Estou procurando minha primeira vaga como dev React ou React Native — estágio ou júnior, remoto ou presencial. Me chama pelo canal que for
                melhor pra você.
              </p>
            </Surgir>
          </div>

          <Surgir atraso={0.4} className="email-bloco">
            <span className="email-rotulo">ME MANDA UM E-MAIL</span>
            <div className="email-linha">
              <a href={`mailto:${links.email}`} className="email-endereco">
                {links.email}
              </a>
              <button className="botao-copiar" onClick={copiarEmail}>
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={copiado ? 'ok' : 'copiar'}
                    initial={{ y: 10, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -10, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}
                  >
                    {copiado ? <Check cor="#34d27b" /> : <Copiar />}
                    {copiado ? 'Copiado!' : 'Copiar'}
                  </motion.span>
                </AnimatePresence>
              </button>
            </div>
          </Surgir>

          <div className="canais">
            {canais.map((c, i) => (
              <Surgir key={c.nome} atraso={0.5 + i * 0.08} y={16}>
                <a className="canal" href={c.href} target={c.href.startsWith('#') ? undefined : '_blank'} rel="noreferrer">
                  <span className="canal-icone">
                    <IconeCanal nome={c.icone} />
                  </span>
                  <strong>{c.nome}</strong>
                  <span className="canal-detalhe">{c.detalhe}</span>
                  <span className="canal-seta">
                    <SetaDiagonal />
                  </span>
                </a>
              </Surgir>
            ))}
          </div>
        </div>

        {/* ---------- celular com chat ---------- */}
        <div className="palco-contato">
          <motion.div
            className="escala-contato"
            initial={{ opacity: 0, y: 100, rotate: 6 }}
            whileInView={{ opacity: 1, y: 0, rotate: -3 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1.1, ease: suave }}
          >
            <IPhone fundo="#ffffff">
              <TelaChat aoTerminar={terminar} />
            </IPhone>
          </motion.div>

          <AnimatePresence>
            {chatTerminou && (
              <motion.div
                className="card-projeto"
                style={{ position: 'absolute', left: 0, top: 420, zIndex: 5 }}
                initial={{ opacity: 0, x: -60, scale: 0.85 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                transition={{ duration: 0.7, ease: suave }}
              >
                <div className="card-branco">
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <Envelope />
                    <span className="card-titulo">Nova mensagem</span>
                  </div>
                  <span className="card-valor" style={{ fontSize: 22 }}>
                    Vaga: Dev React Jr.
                  </span>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <span className="card-rodape">agora · via LinkedIn</span>
                    <span className="card-tag">remoto</span>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* ---------- rodapé do site ---------- */}
      <footer className="rodape">
        <a href="#inicio" className="logo">
          <span className="logo-quadrado">YS</span>
          <span>
            Yago Santos<span className="azul">.</span>
          </span>
        </a>
        <span className="rodape-texto">© 2026 · Feito com React e Framer Motion em Ribeirão Preto</span>
        <a href="#inicio" className="botao-topo">
          Voltar ao topo
          <SetaCima cor="#8AB4F8" tamanho={14} />
        </a>
      </footer>
    </section>
  )
}
