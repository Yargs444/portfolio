# Portfólio — Yago Santos

Portfólio em **React + Vite** com animações feitas com **Framer Motion**.

## Como rodar no seu computador

1. Clone o repositório (`git clone https://github.com/Yargs444/portfolio.git`) e abra a pasta no VS Code.
2. Abra o terminal (Ctrl + ') e instale as dependências:

   ```bash
   npm install
   ```

3. Rode o projeto:

   ```bash
   npm run dev
   ```

4. Abra no navegador o endereço que aparecer (geralmente `http://localhost:5173`).

## Onde mexer em cada coisa

| Quero mudar...                         | Arquivo                                   |
| -------------------------------------- | ----------------------------------------- |
| Textos, links, projetos, stack         | `src/data/dados.js`                       |
| Cores, tamanhos e efeitos dos botões   | `src/index.css` (topo do arquivo)         |
| Menu do topo                           | `src/components/Menu.jsx`                 |
| Seção 01 — Hero                        | `src/components/Hero.jsx`                 |
| Seção 02 — Sobre                       | `src/components/Sobre.jsx`                |
| Seção 03 — Projetos                    | `src/components/Projetos.jsx`             |
| Seção 04 — Experiência                 | `src/components/Experiencia.jsx`          |
| Editor de código da Experiência        | `src/components/EditorCodigo.jsx`         |
| Seção 05 — Contato + rodapé            | `src/components/Contato.jsx`              |
| Conversa do celular do Contato         | `src/components/telas/TelaChat.jsx`       |
| "Uma rolada = um item"                 | `src/hooks/useTrocaPorRolada.js`          |
| O celular realista                     | `src/components/IPhone.jsx`               |
| A janela do Mac (RB Tennis)            | `src/components/NavegadorMac.jsx`         |
| Telas dos apps dentro do celular       | `src/components/telas/`                   |

## Como adicionar um projeto novo

1. Crie a tela dele em `src/components/telas/TelaNomeDoApp.jsx` (copie uma que já existe e adapte).
2. Em `src/components/Projetos.jsx`, adicione ela no objeto `telas`.
3. Em `src/data/dados.js`, adicione um item no array `projetos`.
4. Em `src/components/telas/Previas.jsx`, crie a miniatura que aparece ao lado do nome.

A seção de projetos cresce sozinha: cada projeto ganha mais uma "rolada".

## Animações (estilo do vídeo de referência)

- **Hero:** título sobe palavra por palavra, celular flutua e inclina seguindo o mouse, cards pulam do celular e se mexem em velocidades diferentes ao rolar (parallax).
- **Sobre:** crachá cai e fica balançando no cordão, faixa da stack desliza sem parar e acelera quando você rola.
- **Projetos:** a seção fica presa na tela; a cada rolada o próximo projeto acende na lista, a tela do celular troca e um card entra por cima. No RB Tennis o celular dá lugar a uma janela do Mac.
- **Experiência:** mesma rolagem presa dos projetos; a linha ativa abre com descrição e tags, e a faixa azul do editor desliza até o trecho do código daquela experiência.
- **Contato:** botão que copia o e-mail, linhas dos canais com efeito no hover e mensagens do chat aparecendo uma por uma.
- **Botões:** brilho que passa por cima, seta que troca de lugar e fundo que enche no hover.

## Publicar na Vercel

1. Suba a pasta para um repositório no GitHub.
2. Na Vercel, clique em **Add New → Project**, escolha o repositório e clique em **Deploy** (ela já reconhece que é Vite).
