# 📖 — Leitor Mágico

### App Interativo de Leitura e Interpretação de Histórias Infantis

\---

## 📋 Índice

* [Visão Geral](#visão-geral)
* [Funcionalidades](#funcionalidades)
* [Arquitetura](#arquitetura)
* [Estrutura de Pastas](#estrutura-de-pastas)
* [Pré-requisitos](#pré-requisitos)
* [Instalação](#instalação)
* [Histórias Disponíveis](#histórias-disponíveis)
* [Componentes](#componentes)
* [Fluxo de Navegação](#fluxo-de-navegação)
* [Persistência de Progresso](#persistência-de-progresso)
* [Como Adicionar Novas Histórias](#como-adicionar-novas-histórias)
* [Solução de Problemas](#solução-de-problemas)
* [Roadmap](#roadmap)

\---

## 🎯 Visão Geral

O **Leitor Mágico** é um aplicativo web interativo voltado para crianças, que combina leitura de histórias clássicas com quizzes de interpretação de texto. O objetivo é estimular o hábito da leitura e desenvolver a compreensão leitora de forma divertida e gamificada.

Ao final de cada história, a criança responde 5 perguntas sobre o que leu e recebe uma pontuação em estrelas — incentivando releituras e a evolução do aprendizado.

**Stack principal:**

* **Framework:** React 18+
* **Build Tool:** Vite
* **Estilo:** CSS-in-JS (inline styles)
* **Fontes:** Google Fonts — Nunito + Fredoka One
* **Persistência:** LocalStorage (progresso por história)

\---

## ✅ Funcionalidades

### Leitura Guiada

|Funcionalidade|Descrição|
|-|-|
|📚 Biblioteca de histórias|Tela inicial com cards coloridos por história|
|🖼️ Imagens por página|Cada página da história exibe uma ilustração correspondente|
|🔄 Fallback automático|Se a imagem não existir, exibe placeholder com emoji e cor temática|
|⬅️ ➡️ Navegação por páginas|Leitura página a página com botões de avançar e voltar|
|🎨 Tema visual por história|Cada história tem cor e fundo exclusivos|

### Quiz de Interpretação

|Funcionalidade|Descrição|
|-|-|
|❓ 5 perguntas por história|Questões de múltipla escolha sobre o texto lido|
|💬 Explicação por alternativa|Feedback imediato para cada opção escolhida (certa ou errada)|
|⭐ Sistema de estrelas|0 a 3 estrelas de acordo com o desempenho|
|📊 Tela de resultado|Exibe acertos, porcentagem e mensagem motivacional|
|🔄 Refazer o quiz|Opção de tentar novamente para melhorar a pontuação|

### Progresso do Leitor

|Funcionalidade|Descrição|
|-|-|
|💾 Salvo automaticamente|Progresso persistido no LocalStorage do navegador|
|⭐ Melhor pontuação salva|Mantém sempre o maior número de estrelas obtido|
|🏆 Indicador de conclusão|Cards na tela inicial mostram se a história foi concluída|
|📈 Evolução de nível|Histórias possuem níveis 1, 2 e 3 de dificuldade|

\---

## 🏗️ Arquitetura

```
┌─────────────────────────────────────────────────┐
│                   USUÁRIO                        │
│              (Criança / Responsável)             │
└──────────────────┬──────────────────────────────┘
                   │ Interação
                   ▼
┌─────────────────────────────────────────────────┐
│              REACT APP (Vite)                    │
│                                                  │
│  ┌───────────────────────────────────────────┐  │
│  │              App.jsx (Raiz)               │  │
│  │                                           │  │
│  │  Estado Global:                           │  │
│  │  • tela: "inicio" | "leitura" | "quiz"    │  │
│  │          | "resultado"                    │  │
│  │  • historiaAtual: objeto HISTORIAS        │  │
│  │  • resultado: { acertos, total, estrelas }│  │
│  │  • progresso: useLocalStorage()           │  │
│  └───────────────────────────────────────────┘  │
│                                                  │
│  ┌────────────┐ ┌────────────┐ ┌──────────────┐ │
│  │TelaInicial │ │TelaLeitura │ │  TelaQuiz    │ │
│  │            │ │            │ │              │ │
│  │ • Grid de  │ │ • Imagem   │ │ • Pergunta   │ │
│  │   cards    │ │   por pág. │ │   atual      │ │
│  │ • Estrelas │ │ • Texto    │ │ • 4 opções   │ │
│  │   salvas   │ │   paginado │ │ • Explicação │ │
│  │ • Nível    │ │ • Naveg.   │ │ • Progresso  │ │
│  └────────────┘ └────────────┘ └──────────────┘ │
│                                                  │
│  ┌────────────┐ ┌────────────┐                  │
│  │TelaResulta-│ │ ImagemHis- │                  │
│  │   do       │ │  toria     │                  │
│  │            │ │            │                  │
│  │ • ⭐ ⭐ ⭐  │ │ • src      │                  │
│  │ • Acertos  │ │ • fallback │                  │
│  │ • Refazer  │ │   (emoji)  │                  │
│  └────────────┘ └────────────┘                  │
└──────────────────┬──────────────────────────────┘
                   │
          ┌────────┴────────┐
          ▼                 ▼
┌──────────────────┐ ┌─────────────────┐
│  LocalStorage    │ │  src/assets/    │
│                  │ │  historias/     │
│ leitor\_magico\_   │ │                 │
│ prog: {          │ │ TartarugaLebre/ │
│   1: { estrelas, │ │ LeaoRAtinho/    │
│        concluida,│ │ CigarraFormiga/ │
│        nivel }   │ │ JoaoPeFeijao/   │
│   ...            │ │ ChapeuVermelho/ │
│ }                │ │ OsTresPorquin.. │
└──────────────────┘ └─────────────────┘
```

\---

## 📁 Estrutura de Pastas

```
leitor-magico/
│
├── src/
│   ├── App.jsx                      ← Componente raiz + toda a lógica
│   ├── main.jsx                     ← Entry point React
│   │
│   └── assets/
│       └── historias/
│           ├── TartarugaLebre/
│           │   ├── capa.jpg
│           │   ├── pagina-1.jpg
│           │   ├── pagina-2.jpg
│           │   └── pagina-3.jpg
│           │
│           ├── LeaoRAtinho/
│           │   ├── capa.jpg
│           │   └── pagina-1.jpg ... pagina-3.jpg
│           │
│           ├── CigarraFormiga/
│           │   └── capa.jpg ... pagina-3.jpg
│           │
│           ├── JoaoPeFeijao/
│           │   └── capa.jpg ... pagina-4.jpg
│           │
│           ├── ChapeuVermelho/
│           │   └── capa.jpg ... pagina-4.jpg
│           │
│           └── OsTresPorquinhos/
│               └── capa.jpg ... pagina-4.jpg
│
├── public/
├── index.html
├── package.json
└── vite.config.js
```

\---

## 🔧 Pré-requisitos

* **Node.js** 18+
* **npm** 9+ ou **yarn** 1.22+
* Navegador moderno com suporte a ES Modules

\---

## 🚀 Instalação

```bash
# 1. Clone o repositório
git clone https://github.com/seu-usuario/leitor-magico.git
cd leitor-magico

# 2. Instale as dependências
npm install

# 3. Inicie em modo desenvolvimento
npm run dev

# 4. Acesse no navegador
# http://localhost:5173
```

```bash
# Build para produção
npm run build

# Pré-visualizar build
npm run preview
```

\---

## 📚 Histórias Disponíveis

|#|Título|Emoji|Nível|Páginas|
|-|-|-|-|-|
|1|A Tartaruga e a Lebre|🐢|1|3|
|2|O Leão e o Ratinho|🦁|1|3|
|3|A Cigarra e a Formiga|🐜|2|3|
|4|João e o Pé de Feijão|🌱|2|4|
|5|Chapeuzinho Vermelho|🍎|1|4|
|6|Os Três Porquinhos|🐷|3|4|

Cada história possui **5 perguntas** de múltipla escolha com **4 alternativas** e explicação individual para cada resposta.

\---

## 🧩 Componentes

### App (raiz)

Gerencia o estado global de navegação e progresso. Renderiza condicionalmente cada tela com base no estado `tela`.

```javascript
// Estados principais
const \[tela, setTela] = useState("inicio");
const \[historiaAtual, setHistoriaAtual] = useState(null);
const \[resultado, setResultado] = useState(null);
const \[progresso, setProgresso] = useLocalStorage("leitor\_magico\_prog", {});
```

### TelaInicial

Grid responsivo de cards com as histórias disponíveis. Exibe estrelas salvas e indicador de conclusão para cada história.

### TelaLeitura

Exibe o texto da história paginado com imagem correspondente. Navega entre as páginas e encaminha para o quiz ao final.

### TelaQuiz

Apresenta as perguntas uma a uma. Ao selecionar uma alternativa, exibe a explicação e habilita o botão de avançar. Calcula o resultado ao final.

### TelaResultado

Exibe acertos, porcentagem e quantidade de estrelas com animações. Oferece opção de refazer ou escolher outra história.

### ImagemHistoria

Componente de imagem com fallback automático: se o arquivo não existir ou falhar no carregamento, renderiza `ImagemPlaceholder` com o emoji e cor temática da história.

```javascript
function ImagemHistoria({ src, alt, cor, emoji, altura, estilo }) { ... }
```

### useLocalStorage (hook)

Hook customizado para persistir e recuperar o progresso do leitor no LocalStorage do navegador.

```javascript
const \[progresso, setProgresso] = useLocalStorage("leitor\_magico\_prog", {});
```

\---

## 🔄 Fluxo de Navegação

```
Tela Inicial (grade de histórias)
│
└── Clica em uma história
    │
    ▼
Tela de Leitura
│  • Página 1 de N
│  • Navegar ← →
│
└── Clica em "Ir para o Quiz"
    │
    ▼
Tela de Quiz
│  • Pergunta 1 de 5
│  • Seleciona alternativa → exibe explicação
│  • Avança para próxima pergunta
│  • Após última → calcula resultado
│
└── Tela de Resultado
    │  • Exibe estrelas, acertos e porcentagem
    │
    ├── "Tentar de novo" → volta para Tela de Leitura
    └── "Outras histórias" → volta para Tela Inicial
```

\---

## 💾 Persistência de Progresso

O progresso é salvo automaticamente no LocalStorage sob a chave `leitor\_magico\_prog`:

```json
{
  "1": { "concluida": true, "estrelas": 3, "nivel": 2 },
  "2": { "concluida": true, "estrelas": 2, "nivel": 1 },
  "3": { "concluida": false, "estrelas": 1, "nivel": 1 }
}
```

* **`concluida`**: indica se o quiz foi realizado ao menos uma vez
* **`estrelas`**: mantém sempre o **maior valor** obtido entre as tentativas
* **`nivel`**: avança +1 ao obter 3 estrelas (máximo: nível 3)

\---

## ➕ Como Adicionar Novas Histórias

**1. Crie a pasta de imagens:**

```
src/assets/historias/NomeDaHistoria/
  capa.jpg
  pagina-1.jpg
  pagina-2.jpg
  ...
```

**2. Importe as imagens no topo de `App.jsx`:**

```javascript
import h7Capa from "./assets/historias/NomeDaHistoria/capa.jpg";
import h7p1   from "./assets/historias/NomeDaHistoria/pagina-1.jpg";
```

**3. Adicione ao objeto `IMAGENS`:**

```javascript
7: { capa: h7Capa, paginas: \[h7p1, h7p2], quiz: h7Capa },
```

**4. Adicione o objeto da história ao array `HISTORIAS`:**

```javascript
{
  id: 7,
  titulo: "Nome da História",
  emoji: "🦋",
  cor: "#6366f1",
  corFundo: "#eef2ff",
  nivel: 1,
  texto: \[ "Parágrafo 1...", "Parágrafo 2..." ],
  perguntas: \[
    {
      pergunta: "Texto da pergunta?",
      opcoes: \["A", "B", "C", "D"],
      correta: 1,           // índice (0-3) da alternativa correta
      explicacoes: \["❌ ...", "✅ ...", "❌ ...", "❌ ..."],
    },
    // ... mais 4 perguntas
  ],
}
```

> \*\*Dica:\*\* Se uma imagem ainda não estiver pronta, atribua `null` no objeto `IMAGENS` — o app exibirá o placeholder automaticamente.

\---

## 🔧 Solução de Problemas

### Imagens não aparecem

Verifique se os arquivos existem exatamente nos caminhos importados. O nome da pasta e do arquivo são **case-sensitive** em sistemas Linux/Mac.

```
✅ src/assets/historias/TartarugaLebre/capa.jpg
❌ src/assets/historias/tartarugalebre/Capa.jpg
```

### Progresso não salva

Verifique se o navegador permite LocalStorage para o domínio. Em modo de navegação anônima, o LocalStorage pode ser bloqueado.

### Quiz não avança após responder

Certifique-se de que o índice `correta` nas perguntas começa em `0` (primeira alternativa) e vai até `3` (quarta alternativa).

### Erro de build: imagem não encontrada

Se uma imagem ainda não foi criada, **comente o import** e atribua `null` no objeto `IMAGENS`:

```javascript
// import h1p3 from "./assets/historias/TartarugaLebre/pagina-3.jpg";
const IMAGENS = {
  1: { capa: h1Capa, paginas: \[h1p1, h1p2, null], quiz: h1Capa },
};
```

### Fontes não carregam (offline)

As fontes Nunito e Fredoka One são carregadas via Google Fonts. Sem conexão à internet, o app usará fontes do sistema como fallback.

\---

## 🗺️ Roadmap

* \[ ] Narração em áudio das histórias (Text-to-Speech)
* \[ ] Modo noturno / daltonismo
* \[ ] Painel de progresso com histórico de tentativas
* \[ ] Novas histórias (A Bela e a Fera, Cinderela, Pinóquio...)
* \[ ] Suporte a múltiplos perfis de leitores (por criança)
* \[ ] Versão PWA para uso offline
* \[ ] Integração com conta Google para sincronizar progresso entre dispositivos
* \[ ] Modo "Leitura em voz alta" com destaque de palavras

\---

## 👨‍💻 Desenvolvido por

**Leitor Mágico**
wandersonlopes
Imperatriz, Maranhão — Brasil

\---

*Leitor Mágico — Porque toda criança merece uma história boa* 📖✨

