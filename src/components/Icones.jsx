// Ícones em SVG usados no site (assim não precisa instalar biblioteca)

export function SetaDireita({ cor = 'currentColor', tamanho = 18 }) {
  return (
    <svg width={tamanho} height={tamanho} viewBox="0 0 24 24" fill="none" stroke={cor} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  )
}

export function SetaDiagonal({ cor = 'currentColor', tamanho = 16 }) {
  return (
    <svg width={tamanho} height={tamanho} viewBox="0 0 24 24" fill="none" stroke={cor} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M7 17L17 7M8 7h9v9" />
    </svg>
  )
}

export function Download() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#8AB4F8" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 4v12M6 11l6 6 6-6M5 20h14" />
    </svg>
  )
}

export function GitHub() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.9a3.4 3.4 0 0 0-.9-2.6c3.1-.4 6.4-1.5 6.4-7a5.4 5.4 0 0 0-1.5-3.8 5 5 0 0 0-.1-3.8s-1.2-.4-3.9 1.5a13.4 13.4 0 0 0-7 0C6.3 1.6 5.1 2 5.1 2a5 5 0 0 0-.1 3.8A5.4 5.4 0 0 0 3.5 9.6c0 5.4 3.3 6.6 6.4 7a3.4 3.4 0 0 0-.9 2.6V22" />
    </svg>
  )
}

export function Check({ cor = '#fff' }) {
  return (
    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke={cor} strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12l5 5 9-10" />
    </svg>
  )
}

export function SetaCima({ cor = '#fff', tamanho = 11 }) {
  return (
    <svg width={tamanho} height={tamanho} viewBox="0 0 24 24" fill="none" stroke={cor} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 19V5M5 12l7-7 7 7" />
    </svg>
  )
}

export function SetaBaixo({ cor = '#fff', tamanho = 11 }) {
  return (
    <svg width={tamanho} height={tamanho} viewBox="0 0 24 24" fill="none" stroke={cor} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 5v14M5 12l7 7 7-7" />
    </svg>
  )
}

export function Cadeado() {
  return (
    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#a1a5ad" strokeWidth="2.4" strokeLinecap="round">
      <rect x="5" y="11" width="14" height="10" rx="2" />
      <path d="M8 11V7a4 4 0 0 1 8 0v4" />
    </svg>
  )
}

export function BombaCombustivel({ tamanho = 34 }) {
  return (
    <svg width={tamanho} height={tamanho} viewBox="0 0 32 32">
      <rect x="7" y="6" width="12" height="20" rx="2" fill="#FF5733" />
      <rect x="9" y="9" width="8" height="5" rx="1" fill="#B9C3CC" />
      <rect x="5" y="25" width="16" height="2.5" rx="1" fill="#5B6B78" />
      <path d="M19 10h3l2 3v9a2 2 0 0 1-4 0v-4" fill="none" stroke="#3C4650" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  )
}

// ---------- ícones da seção Contato ----------
export function IconeCanal({ nome, cor = '#8AB4F8' }) {
  const props = { width: 18, height: 18, viewBox: '0 0 24 24', fill: 'none', stroke: cor, strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' }
  if (nome === 'linkedin')
    return (
      <svg {...props}>
        <rect x="3" y="3" width="18" height="18" rx="3" />
        <path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7" />
      </svg>
    )
  if (nome === 'github')
    return (
      <svg {...props}>
        <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.9a3.4 3.4 0 0 0-.9-2.6c3.1-.4 6.4-1.5 6.4-7a5.4 5.4 0 0 0-1.5-3.8 5 5 0 0 0-.1-3.8s-1.2-.4-3.9 1.5a13.4 13.4 0 0 0-7 0C6.3 1.6 5.1 2 5.1 2a5 5 0 0 0-.1 3.8A5.4 5.4 0 0 0 3.5 9.6c0 5.4 3.3 6.6 6.4 7a3.4 3.4 0 0 0-.9 2.6V22" />
      </svg>
    )
  if (nome === 'whatsapp')
    return (
      <svg {...props}>
        <path d="M3 21l1.6-4.7A8.5 8.5 0 1 1 8 19.6L3 21z" />
        <path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 .8c-1-.4-1.9-1.3-2.3-2.3l.8-1-1-2L9 9.5z" fill={cor} stroke="none" />
      </svg>
    )
  // currículo
  return (
    <svg {...props}>
      <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5z" />
      <path d="M14 3v5h5M12 11v6M9 14l3 3 3-3" />
    </svg>
  )
}

export function Copiar({ cor = '#8AB4F8' }) {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={cor} strokeWidth="2" strokeLinecap="round">
      <rect x="9" y="9" width="12" height="12" rx="2" />
      <path d="M5 15V5a2 2 0 0 1 2-2h10" />
    </svg>
  )
}

export function Envelope() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
      <circle cx="9" cy="9" r="9" fill="#1A73E8" />
      <path d="M4.5 6.5h9v5.5h-9z" stroke="#fff" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M4.8 6.8L9 9.8l4.2-3" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
