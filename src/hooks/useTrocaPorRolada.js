// =============================================================
// HOOK: UMA ROLADA = UM ITEM
// Usado nas seções Projetos e Experiência.
//
// Como funciona:
// - O "trilho" é uma área alta. Dentro dele tem uma parte que
//   fica presa na tela (position: sticky) — o "preso".
// - O preso tem só a altura do conteúdo (sem sobrar espaço
//   vazio embaixo). O trilho = altura do preso + um pouco de
//   rolagem pra cada item.
// - Enquanto o preso está grudado, cada rolada (rodinha,
//   touchpad ou dedo) avança UM item só.
// - No primeiro/último item a página volta a rolar normal.
//
// Uso:
//   const { trilhoRef, presoRef, ativo, irPara, progresso, alturaTrilho } = useTrocaPorRolada(4)
//   <div ref={trilhoRef} style={{ height: alturaTrilho }}>
//     <div ref={presoRef} className="projetos-preso"> ... </div>
//   </div>
// =============================================================
import { useEffect, useRef, useState } from 'react'
import { useMotionValue, useMotionValueEvent, useScroll } from 'framer-motion'

const ROLAGEM_POR_ITEM = 50 // em "vh" (metade da altura da tela)

export default function useTrocaPorRolada(total) {
  const trilhoRef = useRef(null)
  const presoRef = useRef(null)
  const [ativo, setAtivo] = useState(0)
  const ativoRef = useRef(0) // cópia do "ativo" pra usar dentro dos eventos
  const [alturaPreso, setAlturaPreso] = useState(0)
  const progresso = useMotionValue(0) // 0 → 1 enquanto passa pelos itens

  // mede a altura do conteúdo preso (e mede de novo se mudar)
  useEffect(() => {
    const preso = presoRef.current
    if (!preso) return
    // guarda a MAIOR altura medida (assim o trilho não fica encolhendo
    // e esticando quando a linha ativa abre/fecha)
    const medir = () => setAlturaPreso((atual) => Math.max(atual, preso.offsetHeight))
    medir()
    const observador = new ResizeObserver(medir)
    observador.observe(preso)
    return () => observador.disconnect()
  }, [])

  // início do trilho na página e quanto dá pra rolar dentro dele
  function medidas() {
    const trilho = trilhoRef.current
    const inicio = trilho.getBoundingClientRect().top + window.scrollY
    // distância fixa (não muda quando uma linha abre e o conteúdo cresce)
    const percurso = ((total - 1) * ROLAGEM_POR_ITEM * window.innerHeight) / 100
    return { inicio, percurso }
  }

  // a cada rolagem, calcula o progresso e qual item está ativo
  const { scrollY } = useScroll()
  useMotionValueEvent(scrollY, 'change', (y) => {
    if (!trilhoRef.current || !presoRef.current) return
    const { inicio, percurso } = medidas()
    const valor = Math.min(1, Math.max(0, (y - inicio) / percurso))
    progresso.set(valor)
    const indice = Math.round(valor * (total - 1))
    if (indice !== ativoRef.current) {
      ativoRef.current = indice
      setAtivo(indice)
    }
  })

  // posição da página (em px) onde cada item fica ativo
  function posicaoDo(indice) {
    const { inicio, percurso } = medidas()
    return inicio + (indice / (total - 1)) * percurso
  }

  function irPara(indice) {
    window.scrollTo({ top: posicaoDo(indice), behavior: 'smooth' })
  }

  useEffect(() => {
    let travadoAte = 0 // até quando ignoramos novas roladas (tempo da animação)
    let ultimoEvento = 0 // pra saber se ainda é o mesmo "gesto" de rolagem
    let gestoUsado = false // esse gesto já trocou de item?
    let toqueInicioY = null

    // o conteúdo está grudado no topo agora?
    function estaPresa() {
      const trilho = trilhoRef.current?.getBoundingClientRect()
      const preso = presoRef.current?.getBoundingClientRect()
      if (!trilho || !preso) return false
      return trilho.top <= 2 && trilho.bottom >= preso.height - 2
    }

    function tentarTrocar(direcao, evento) {
      const agora = performance.now()
      const proximo = ativoRef.current + direcao

      // ainda animando ou é o mesmo gesto (inércia do touchpad): segura a página
      if (agora < travadoAte || gestoUsado) {
        evento.preventDefault()
        return
      }

      // primeiro ou último item: deixa a página rolar normal pra sair da seção
      if (proximo < 0 || proximo > total - 1) return

      evento.preventDefault()
      gestoUsado = true
      travadoAte = agora + 700
      // pula direto (sem "smooth"): como a seção está presa na tela, a
      // pessoa não vê o pulo — só vê a animação do item trocando.
      // (rolagem suave aqui seria cancelada pelas animações de altura)
      window.scrollTo({ top: posicaoDo(proximo), behavior: 'instant' })
      ativoRef.current = proximo
      setAtivo(proximo)
    }

    function aoRodar(evento) {
      if (!estaPresa()) return
      const agora = performance.now()
      if (agora - ultimoEvento > 220) gestoUsado = false // começou um gesto novo
      ultimoEvento = agora
      if (Math.abs(evento.deltaY) < 2) return
      tentarTrocar(evento.deltaY > 0 ? 1 : -1, evento)
    }

    function aoTocar(evento) {
      toqueInicioY = evento.touches[0].clientY
      gestoUsado = false
    }

    function aoArrastar(evento) {
      if (toqueInicioY === null || !estaPresa()) return
      const distancia = toqueInicioY - evento.touches[0].clientY
      if (Math.abs(distancia) < 30) {
        const proximo = ativoRef.current + (distancia > 0 ? 1 : -1)
        if (proximo >= 0 && proximo <= total - 1) evento.preventDefault()
        return
      }
      tentarTrocar(distancia > 0 ? 1 : -1, evento)
    }

    window.addEventListener('wheel', aoRodar, { passive: false })
    window.addEventListener('touchstart', aoTocar, { passive: true })
    window.addEventListener('touchmove', aoArrastar, { passive: false })
    return () => {
      window.removeEventListener('wheel', aoRodar)
      window.removeEventListener('touchstart', aoTocar)
      window.removeEventListener('touchmove', aoArrastar)
    }
  }, [total])

  return {
    trilhoRef,
    presoRef,
    ativo,
    irPara,
    progresso,
    alturaTrilho: alturaPreso
      ? `calc(${alturaPreso}px + ${(total - 1) * ROLAGEM_POR_ITEM}vh)`
      : `calc(100vh + ${(total - 1) * ROLAGEM_POR_ITEM}vh)`,
  }
}
