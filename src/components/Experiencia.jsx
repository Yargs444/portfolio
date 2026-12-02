// =============================================================
// SEÇÃO 04 — EXPERIÊNCIA
// Mesmo esquema da seção Projetos:
// - a parte do meio fica presa e cada rolada mostra a próxima
//   experiência
// - a linha ativa abre com descrição e tags
// - no editor, a faixa azul desliza até o trecho do código
//   daquela experiência
// - o card flutuante troca junto
// =============================================================
import { AnimatePresence, motion } from 'framer-motion'
import useTrocaPorRolada from '../hooks/useTrocaPorRolada'
import TextoRevelado, { Surgir } from './TextoRevelado'
import EditorCodigo from './EditorCodigo'
import { Check } from './Icones'
import { experiencias, formacao } from '../data/dados'

const suave = [0.2, 0.8, 0.2, 1]

export default function Experiencia() {
  const total = experiencias.length
  const { trilhoRef, presoRef, ativo, irPara, alturaTrilho } = useTrocaPorRolada(total)
  const exp = experiencias[ativo]

  return (
    <section id="experiencia" className="secao" style={{ overflow: 'clip' }}>
      <div className="grade" />
      <div className="linha-topo" />
      <div className="brilho" style={{ width: 720, height: 720, left: -200, top: -160, opacity: 0.6 }} />

      {/* ---------- parte presa ---------- */}
      <div className="projetos-trilho" ref={trilhoRef} style={{ height: alturaTrilho }}>
        <div className="projetos-preso" ref={presoRef}>
          {/* lista (com o título dentro, pra ele ficar preso na tela junto) */}
          <div className="lista-projetos">
            <div className="cabeca-presa">
              <Surgir y={12}>
                <span className="rotulo">// 04 — Experiência</span>
              </Surgir>
              <TextoRevelado as="h2" className="titulo-projetos" partes={['Do estoque', <br key="br" />, 'ao', { texto: 'código.', classe: 'azul' }]} />
              <Surgir atraso={0.3}>
                <p className="cabeca-texto">Antes de programar eu já organizava, conferia e desenhava. Cada trabalho me ensinou algo que hoje eu uso no código.</p>
              </Surgir>
            </div>

            <div className="contador">
              0{ativo + 1} / 0{total} · ROLE PRA VER A JORNADA
            </div>

            {experiencias.map((e, i) => {
              const eAtivo = i === ativo
              return (
                <motion.button key={e.id} layout="position" className="linha-projeto linha-exp" onClick={() => irPara(i)} transition={{ duration: 0.5, ease: suave }}>
                  {eAtivo && (
                    <>
                      <motion.span layoutId="exp-fundo" className="linha-fundo" transition={{ duration: 0.5, ease: suave }} />
                      <motion.span layoutId="exp-barra" className="linha-barra" transition={{ duration: 0.5, ease: suave }} />
                    </>
                  )}
                  <span className="linha-nome">
                    <strong style={{ color: eAtivo ? '#fff' : '#9AA0AA', fontSize: eAtivo ? 22 : 20 }}>{e.empresa}</strong>
                    <small style={{ color: eAtivo ? '#8AB4F8' : '#5B6270' }}>{e.cargo}</small>
                  </span>

                  <span className="exp-detalhes">
                    <AnimatePresence initial={false}>
                      {eAtivo && (
                        <motion.span
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.45, ease: suave }}
                          style={{ display: 'block', overflow: 'hidden' }}
                        >
                          <span className="exp-desc">{e.descricao}</span>
                          <span className="exp-tags">
                            {e.tags.map((t) => (
                              <span key={t}>{t}</span>
                            ))}
                          </span>
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </span>

                  <span className="exp-tempo" style={{ color: eAtivo ? '#8AB4F8' : '#6B7280' }}>
                    {e.tempo}
                  </span>
                </motion.button>
              )
            })}
          </div>

          {/* editor + card */}
          <div className="palco-projetos palco-editor">
            <motion.div
              initial={{ opacity: 0, y: 60, rotateX: 14 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.9, ease: suave }}
            >
              <EditorCodigo linhas={exp.linhas} />
            </motion.div>

            <AnimatePresence mode="wait">
              <motion.div
                key={exp.id}
                className="card-projeto"
                style={{ position: 'absolute', left: -30, bottom: 4, zIndex: 5 }}
                initial={{ opacity: 0, x: -50, y: 20, scale: 0.85 }}
                animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
                exit={{ opacity: 0, x: -30, scale: 0.9 }}
                transition={{ duration: 0.6, delay: 0.3, ease: suave }}
              >
                <CardExperiencia card={exp.card} />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* ---------- formação ---------- */}
      <div className="formacao">
        <Surgir y={12}>
          <span className="rotulo" style={{ fontSize: 12 }}>
            // Formação
          </span>
        </Surgir>
        <div className="formacao-colunas">
          {formacao.map((f, i) => (
            <Surgir key={f.titulo} atraso={0.1 + i * 0.12} className="formacao-item">
              <small>{f.rotulo}</small>
              <strong>{f.titulo}</strong>
              <p>{f.texto}</p>
            </Surgir>
          ))}
        </div>
      </div>
    </section>
  )
}

function CardExperiencia({ card }) {
  return (
    <div className="card-branco">
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <span className="card-check">
          <Check />
        </span>
        <span className="card-titulo">{card.titulo}</span>
      </div>
      <span className="card-valor">{card.valor}</span>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span className="card-rodape">{card.rodape}</span>
        <span className="card-tag">{card.tag}</span>
      </div>
    </div>
  )
}
