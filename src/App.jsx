// =============================================================
// APP — junta todas as seções do portfólio
// =============================================================
import Menu from './components/Menu'
import Hero from './components/Hero'
import Sobre from './components/Sobre'
import Projetos from './components/Projetos'
import Experiencia from './components/Experiencia'
import Contato from './components/Contato'

export default function App() {
  return (
    <>
      <Menu />
      <main>
        <Hero />
        <Sobre />
        <Projetos />
        <Experiencia />
        <Contato />
      </main>
    </>
  )
}
