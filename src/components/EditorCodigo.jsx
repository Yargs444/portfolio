// =============================================================
// EDITOR DE CÓDIGO (janela do Mac com o arquivo experiencia.js)
// A faixa azul desliza até as linhas da experiência ativa.
// =============================================================
import { motion } from 'framer-motion'

const ALTURA_LINHA = 24
const PADDING_TOPO = 16

const codigo = [
  '// minha jornada até aqui',
  'const yago = {',
  "  agora: 'Dev React & React Native',",
  '  rgb: {',
  "    cargo: 'Diagramador de sites',",
  "    tempo: '2 anos e 4 meses',",
  "    ferramenta: 'Figma',",
  '  },',
  "  bessTecidos: { cargo: 'Almoxarife', tempo: '1a 6m' },",
  "  yepImports: { tempo: '5 meses' },",
  '}',
  '',
  'export default yago',
]

// pinta cada pedacinho da linha com a cor certa (tipo o VS Code)
function colorir(linha) {
  if (linha.trim().startsWith('//')) return <span style={{ color: '#5B6270', fontStyle: 'italic' }}>{linha}</span>
  const pedacos = linha.split(/('[^']*'|\b\w+(?=:)|\b(?:const|export|default)\b|\byago\b)/g)
  return pedacos.map((p, i) => {
    let cor = '#6B7280' // pontuação
    if (/^'.*'$/.test(p)) cor = '#34D27B' // textos
    else if (/^(const|export|default)$/.test(p)) cor = '#8AB4F8' // palavras do JS
    else if (p === 'yago') cor = '#FEBC2E'
    else if (/^\w+$/.test(p) && linha.includes(p + ':')) cor = '#E6E8EC' // nomes das chaves
    return (
      <span key={i} style={{ color: cor, fontWeight: cor === '#8AB4F8' ? 500 : 400 }}>
        {p}
      </span>
    )
  })
}

export default function EditorCodigo({ linhas }) {
  const [inicio, fim] = linhas

  return (
    <div className="editor">
      <div className="navegador-barra">
        <div className="potinhos">
          <span />
          <span />
          <span />
        </div>
        <div className="editor-aba">
          <i />
          experiencia.js
        </div>
        <span className="editor-caminho">src/data</span>
      </div>

      <div className="editor-corpo">
        {/* faixa azul que desliza */}
        <motion.div
          className="editor-destaque"
          animate={{ top: PADDING_TOPO + (inicio - 1) * ALTURA_LINHA, height: (fim - inicio + 1) * ALTURA_LINHA }}
          transition={{ duration: 0.55, ease: [0.2, 0.8, 0.2, 1] }}
        />

        {codigo.map((linha, i) => {
          const numero = i + 1
          const destacada = numero >= inicio && numero <= fim
          return (
            <div className="editor-linha" key={i}>
              <span className="editor-numero" style={{ color: destacada ? '#8AB4F8' : '#3A3F4A' }}>
                {numero}
              </span>
              <span>{linha === '' ? ' ' : colorir(linha)}</span>
            </div>
          )
        })}
      </div>

      <div className="editor-status">
        <span>main</span>
        <span>
          JavaScript&nbsp;&nbsp;&nbsp;Ln {fim}, Col {codigo[fim - 1].length + 1}
        </span>
      </div>
    </div>
  )
}
