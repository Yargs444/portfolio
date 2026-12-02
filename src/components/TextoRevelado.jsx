// =============================================================
// TEXTO QUE APARECE PALAVRA POR PALAVRA
// Cada palavra sobe de baixo quando o texto entra na tela.
//
// Uso:
//   <TextoRevelado partes={[ 'Do pixel', <br/>, 'ao ', { texto: 'app.', classe: 'azul' } ]} />
// =============================================================
import { motion } from 'framer-motion'

export default function TextoRevelado({ partes, className, atraso = 0, as = 'h1' }) {
  const Tag = motion[as]
  let indice = 0

  return (
    <Tag className={className} initial="escondido" whileInView="visivel" viewport={{ once: true, amount: 0.4 }}>
      {partes.map((parte, i) => {
        // quebra de linha
        if (typeof parte !== 'string' && !parte?.texto) return <span key={i}>{parte}</span>

        const texto = typeof parte === 'string' ? parte : parte.texto
        const classe = typeof parte === 'string' ? undefined : parte.classe

        return texto
          .split(' ')
          .filter(Boolean)
          .map((palavra, j) => {
            const meuIndice = indice++
            return (
              <span className="palavra" key={`${i}-${j}`}>
                <motion.span
                  className={classe}
                  variants={{
                    escondido: { y: '105%' },
                    visivel: { y: 0, transition: { duration: 0.9, delay: atraso + meuIndice * 0.07, ease: [0.2, 0.8, 0.2, 1] } },
                  }}
                >
                  {palavra}
                </motion.span>
                {' '}
              </span>
            )
          })
      })}
    </Tag>
  )
}

// Aparece subindo e clareando (pra parágrafos, botões, etc.)
export function Surgir({ children, atraso = 0, className, style, y = 30 }) {
  return (
    <motion.div
      className={className}
      style={style}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.9, delay: atraso, ease: [0.2, 0.8, 0.2, 1] }}
    >
      {children}
    </motion.div>
  )
}
