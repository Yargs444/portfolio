// =============================================================
// BOTÕES
// Os efeitos de hover estão no index.css (parte "3. BOTÕES"):
// - Primário: brilho passa por cima e a seta "troca" de lugar
// - Borda: o fundo branco sobe de baixo pra cima
// - Quadrado: o fundo branco enche da esquerda pra direita
// =============================================================
import { SetaDireita, GitHub } from './Icones'

export function BotaoPrimario({ texto, href, icone }) {
  const Seta = icone || (() => <SetaDireita cor="#1a73e8" />)
  return (
    <a className="botao-primario" href={href}>
      <span style={{ position: 'relative' }}>{texto}</span>
      <span className="bolinha">
        <Seta />
        <Seta />
      </span>
    </a>
  )
}

export function BotaoBorda({ texto, href, github = false, children }) {
  return (
    <a className="botao-borda" href={href} target={href?.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
      {github && <GitHub />}
      {children}
      <span>{texto}</span>
    </a>
  )
}

export function BotaoQuadrado({ texto, href }) {
  return (
    <a className="botao-quadrado" href={href} target={href?.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
      <span>{texto}</span>
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 12h14M13 6l6 6-6 6" />
      </svg>
    </a>
  )
}
