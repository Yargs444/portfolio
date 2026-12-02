// =============================================================
// MENU DO TOPO
// - Fica fixo e ganha fundo desfocado quando você rola a página
// - A pílula azul desliza até a seção que está na tela
// =============================================================
import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { menu, links } from '../data/dados'
import { Download } from './Icones'

export default function Menu() {
  const [rolou, setRolou] = useState(false)
  const [ativo, setAtivo] = useState('#inicio')

  // fundo do menu aparece depois de rolar um pouco
  useEffect(() => {
    const aoRolar = () => setRolou(window.scrollY > 40)
    aoRolar()
    window.addEventListener('scroll', aoRolar)
    return () => window.removeEventListener('scroll', aoRolar)
  }, [])

  // descobre qual seção está na tela
  useEffect(() => {
    const observador = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((entrada) => {
          if (entrada.isIntersecting) setAtivo('#' + entrada.target.id)
        })
      },
      { rootMargin: '-45% 0px -45% 0px' },
    )
    menu.forEach((item) => {
      const secao = document.querySelector(item.href)
      if (secao) observador.observe(secao)
    })
    return () => observador.disconnect()
  }, [])

  return (
    <motion.header
      className={`menu ${rolou ? 'rolou' : ''}`}
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.9, delay: 0.2, ease: [0.2, 0.8, 0.2, 1] }}
    >
      <a href="#inicio" className="logo">
        <span className="logo-quadrado">YS</span>
        <span>
          Yago Santos<span className="azul">.</span>
        </span>
      </a>

      <nav className="menu-links" style={{ isolation: 'isolate' }}>
        {menu.map((item) => (
          <a key={item.href} href={item.href} className={ativo === item.href ? 'ativo' : ''}>
            {ativo === item.href && (
              <motion.span layoutId="pilula" className="menu-pilula" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />
            )}
            {item.nome}
          </a>
        ))}
      </nav>

      <a className="menu-cv" href={links.curriculo} target="_blank" rel="noreferrer">
        Baixar currículo
        <Download />
      </a>
    </motion.header>
  )
}
