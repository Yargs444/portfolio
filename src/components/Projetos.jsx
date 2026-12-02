// =============================================================
// SEÇÃO 03 — PROJETOS  (igual à parte "Como falar com o bot")
//
// Como funciona:
// - A área ".projetos-trilho" é mais alta que a tela.
// - Dentro dela, ".projetos-preso" fica grudado na tela
//   (position: sticky) enquanto você rola.
// - UMA rolada (rodinha do mouse ou deslizar o dedo) = UM
//   projeto. Enquanto a seção está presa, a gente "segura" a
//   rolada e pula direto pro próximo projeto.
// - Conforme o projeto muda:
//     • a barra azul desliza na lista
//     • a tela do celular troca (com animação)
//     • um card novo entra por cima do celular
// - No RB Tennis o celular sai e entra uma janela do Mac.
// - Clicar numa linha da lista leva até aquele projeto.
// =============================================================
import { AnimatePresence, motion, useSpring, useTransform } from 'framer-motion'
import useTrocaPorRolada from '../hooks/useTrocaPorRolada'
import TextoRevelado, { Surgir } from './TextoRevelado'
import { BotaoBorda, BotaoQuadrado } from './Botoes'
import IPhone from './IPhone'
import NavegadorMac from './NavegadorMac'
import Previa from './telas/Previas'
import TelaFinancas from './telas/TelaFinancas'
import TelaConversor from './telas/TelaConversor'
import TelaAlcool from './telas/TelaAlcool'
import TelaRbTennis from './telas/TelaRbTennis'
import { Check } from './Icones'
import { links, projetos } from '../data/dados'

const suave = [0.2, 0.8, 0.2, 1]

// qual componente aparece na tela de cada projeto
const telas = {
  financas: { Componente: TelaFinancas, fundo: '#ffffff', tema: 'claro' },
  conversor: { Componente: TelaConversor, fundo: '#161616', tema: 'escuro' },
  alcool: { Componente: TelaAlcool, fundo: '#212121', tema: 'escuro' },
}

export default function Projetos() {
  const total = projetos.length
  // toda a lógica de "uma rolada = um projeto" fica no hook (src/hooks)
  const { trilhoRef, presoRef, ativo, irPara, progresso, alturaTrilho } = useTrocaPorRolada(total)
  const projeto = projetos[ativo]

  // o aparelho gira um pouquinho em 3D enquanto rola (como no vídeo)
  const giroY = useSpring(useTransform(progresso, [0, 1], [-12, 12]), { stiffness: 80, damping: 20 })

  return (
    <section id="projetos" className="secao" style={{ overflow: 'clip' }}>
      <div className="grade" />
      <div className="linha-topo" />

      {/* ---------- parte que fica presa enquanto rola ---------- */}
      <div className="projetos-trilho" ref={trilhoRef} style={{ height: alturaTrilho }}>
        <div className="projetos-preso" ref={presoRef}>
          <div className="brilho" style={{ width: 700, height: 700, right: 0, top: '10%', background: `radial-gradient(circle at center, ${projeto.cor}33 0%, transparent 65%)`, transition: 'background 0.8s ease' }} />

          {/* lista (o título agora fica AQUI dentro, então ele fica
              preso na tela junto com a lista enquanto você troca de projeto) */}
          <div className="lista-projetos">
            <div className="cabeca-presa">
              <Surgir y={12}>
                <span className="rotulo">// 03 — Projetos</span>
              </Surgir>
              <TextoRevelado as="h2" className="titulo-projetos" partes={['Do Figma pro', <br key="br" />, { texto: 'seu bolso.', classe: 'azul' }]} />
            </div>

            <div className="contador">
              0{ativo + 1} / 0{projetos.length} · ROLE PRA TROCAR DE PROJETO
            </div>

            {projetos.map((p, i) => {
              const eAtivo = i === ativo
              return (
                <button key={p.id} className="linha-projeto" onClick={() => irPara(i)}>
                  {eAtivo && (
                    <>
                      <motion.span layoutId="linha-fundo" className="linha-fundo" transition={{ duration: 0.5, ease: suave }} />
                      <motion.span layoutId="linha-barra" className="linha-barra" transition={{ duration: 0.5, ease: suave }} />
                    </>
                  )}
                  <span className="linha-nome">
                    <strong style={{ color: eAtivo ? '#fff' : '#9AA0AA' }}>{p.nome}</strong>
                    <small style={{ color: eAtivo ? '#8AB4F8' : '#5B6270' }}>{p.tipo}</small>
                  </span>
                  <span className="linha-desc" style={{ color: eAtivo ? '#C9CDD5' : '#6B7280' }}>
                    {p.descricao}
                  </span>
                  <span
                    className="previa"
                    style={{
                      opacity: eAtivo ? 1 : 0.7,
                      transform: eAtivo ? 'scale(1.05)' : 'scale(1)',
                      boxShadow: eAtivo ? `0 0 0 1px ${p.cor}, 0 10px 24px rgba(0,0,0,0.5)` : '0 0 0 1px #2A2F3A',
                    }}
                  >
                    <Previa id={p.id} />
                  </span>
                </button>
              )
            })}

            <div className="acoes-projetos">
              <span className="acoes-texto">Apps e sites que eu desenhei, programei e coloquei pra rodar. Role a página e veja cada um funcionando.</span>
              <BotaoQuadrado texto={`VER ${projeto.nome.toUpperCase()}`} href={projeto.link} />
            </div>
          </div>

          {/* aparelho */}
          <div className="palco-projetos">
            <AnimatePresence mode="wait">
              {projeto.aparelho === 'celular' ? (
                <motion.div
                  key="celular"
                  className="aparelho"
                  initial={{ opacity: 0, y: 80, rotate: 10 }}
                  animate={{ opacity: 1, y: 0, rotate: 3 }}
                  exit={{ opacity: 0, x: 120, rotate: 14 }}
                  transition={{ duration: 0.7, ease: suave }}
                >
                  <div className="escala">
                    <motion.div style={{ rotateY: giroY, transformStyle: 'preserve-3d' }}>
                      <CelularComTela projeto={projeto} />
                    </motion.div>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="navegador"
                  className="aparelho"
                  initial={{ opacity: 0, y: 80, scale: 0.9, rotateX: 18 }}
                  animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
                  exit={{ opacity: 0, y: 80, scale: 0.9 }}
                  transition={{ duration: 0.8, ease: suave }}
                >
                  <div className="escala">
                    <NavegadorMac link="rb-tennis-site.vercel.app" largura={560}>
                      <TelaRbTennis />
                    </NavegadorMac>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* card que entra por cima (igual ao "Anotado!" do vídeo) */}
            <AnimatePresence mode="wait">
              <motion.div
                key={projeto.id}
                className="card-projeto"
                style={{ position: 'absolute', left: projeto.aparelho === 'navegador' ? 10 : 20, bottom: projeto.aparelho === 'navegador' ? 110 : 190, zIndex: 5 }}
                initial={{ opacity: 0, x: -50, y: 20, scale: 0.85 }}
                animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
                exit={{ opacity: 0, x: -30, scale: 0.9 }}
                transition={{ duration: 0.6, delay: 0.5, ease: suave }}
              >
                <CardProjeto card={projeto.card} />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* ---------- rodapé ---------- */}
      <div className="projetos-rodape">
        <Surgir y={16}>
          <p>
            <span className="ponto-azul" />
            <span>
              Mais projetos chegando — <strong>sempre tem algo novo em construção.</strong>
            </span>
          </p>
        </Surgir>
        <Surgir y={16} atraso={0.1}>
          <BotaoBorda texto="Ver tudo no GitHub" href={links.github} github />
        </Surgir>
      </div>
    </section>
  )
}

// celular que troca só a tela de dentro
function CelularComTela({ projeto }) {
  const { Componente, fundo, tema } = telas[projeto.tela]

  return (
    <div style={{ transition: 'none' }}>
      <IPhone tema={tema} fundo={fundo}>
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div
            key={projeto.tela}
            style={{ display: 'flex', flexDirection: 'column', flexGrow: 1 }}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -40 }}
            transition={{ duration: 0.5, ease: suave }}
          >
            <Componente />
          </motion.div>
        </AnimatePresence>
      </IPhone>
    </div>
  )
}

function CardProjeto({ card }) {
  return (
    <div
      style={{
        width: 230,
        display: 'flex',
        flexDirection: 'column',
        gap: 8,
        padding: '14px 16px',
        borderRadius: 16,
        backgroundColor: 'rgba(255,255,255,0.96)',
        boxShadow: `0 30px 60px rgba(0,0,0,0.55), 0 0 0 6px ${card.cor}22`,
        backdropFilter: 'blur(10px)',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <span style={{ width: 18, height: 18, borderRadius: '50%', backgroundColor: card.cor, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Check />
        </span>
        <span style={{ fontFamily: 'Inter, sans-serif', fontWeight: 600, fontSize: 12, color: card.cor }}>{card.titulo}</span>
      </div>
      <span style={{ fontWeight: 700, fontSize: 26, letterSpacing: '-0.02em', color: '#121212', lineHeight: 1.1 }}>{card.valor}</span>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span style={{ fontFamily: 'Inter, sans-serif', fontSize: 11, color: '#6B7280' }}>{card.rodape}</span>
        <span style={{ padding: '3px 8px', borderRadius: 4, backgroundColor: `${card.cor}1A`, fontFamily: 'Inter, sans-serif', fontWeight: 600, fontSize: 10, color: card.cor }}>{card.tag}</span>
      </div>
    </div>
  )
}
