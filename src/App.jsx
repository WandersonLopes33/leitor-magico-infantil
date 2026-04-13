import { useState, useCallback } from "react";

// ============================================================
// IMPORTS DAS IMAGENS
// Estrutura em src/assets/historias/<NomeDaPasta>/
//   capa.jpg | pagina-1.jpg | pagina-2.jpg | ... | quiz.jpg
//
// Se um arquivo não existir ainda, comente a linha com //
// e substitua o valor no objeto IMAGENS por null.
// O app exibirá um placeholder automático.
// ============================================================

// ── História 1 — A Tartaruga e a Lebre (3 páginas) ────────
import h1Capa from "./assets/historias/TartarugaLebre/capa.jpg";
import h1p1   from "./assets/historias/TartarugaLebre/pagina-1.jpg";
import h1p2   from "./assets/historias/TartarugaLebre/pagina-2.jpg";
import h1p3   from "./assets/historias/TartarugaLebre/pagina-3.jpg";

// ── História 2 — O Leão e o Ratinho (3 páginas) ───────────
import h2Capa from "./assets/historias/LeaoRAtinho/capa.jpg";
import h2p1   from "./assets/historias/LeaoRAtinho/pagina-1.jpg";
import h2p2   from "./assets/historias/LeaoRAtinho/pagina-2.jpg";
import h2p3   from "./assets/historias/LeaoRAtinho/pagina-3.jpg";

// ── História 3 — A Cigarra e a Formiga (3 páginas) ────────
import h3Capa from "./assets/historias/CigarraFormiga/capa.jpg";
import h3p1   from "./assets/historias/CigarraFormiga/pagina-1.jpg";
import h3p2   from "./assets/historias/CigarraFormiga/pagina-2.jpg";
import h3p3   from "./assets/historias/CigarraFormiga/pagina-3.jpg";

// ── História 4 — João e o Pé de Feijão (4 páginas) ────────
import h4Capa from "./assets/historias/JoaoPeFeijao/capa.jpg";
import h4p1   from "./assets/historias/JoaoPeFeijao/pagina-1.jpg";
import h4p2   from "./assets/historias/JoaoPeFeijao/pagina-2.jpg";
import h4p3   from "./assets/historias/JoaoPeFeijao/pagina-3.jpg";
import h4p4   from "./assets/historias/JoaoPeFeijao/pagina-4.jpg";

// ── História 5 — Chapeuzinho Vermelho (4 páginas) ─────────
import h5Capa from "./assets/historias/ChapeuVermelho/capa.jpg";
import h5p1   from "./assets/historias/ChapeuVermelho/pagina-1.jpg";
import h5p2   from "./assets/historias/ChapeuVermelho/pagina-2.jpg";
import h5p3   from "./assets/historias/ChapeuVermelho/pagina-3.jpg";
import h5p4   from "./assets/historias/ChapeuVermelho/pagina-4.jpg";

// ── História 6 — Os Três Porquinhos (4 páginas) ───────────
import h6Capa from "./assets/historias/OsTresPorquinhos/capa.jpg";
import h6p1   from "./assets/historias/OsTresPorquinhos/pagina-1.jpg";
import h6p2   from "./assets/historias/OsTresPorquinhos/pagina-2.jpg";
import h6p3   from "./assets/historias/OsTresPorquinhos/pagina-3.jpg";
import h6p4   from "./assets/historias/OsTresPorquinhos/pagina-4.jpg";

// ============================================================
// MAPEAMENTO DAS IMAGENS POR HISTÓRIA
// Se alguma imagem não estiver pronta, troque o valor por null
// ============================================================
const IMAGENS = {
  1: { capa: h1Capa, paginas: [h1p1, h1p2, h1p3],             quiz: h1Capa },
  2: { capa: h2Capa, paginas: [h2p1, h2p2, h2p3],             quiz: h2Capa },
  3: { capa: h3Capa, paginas: [h3p1, h3p2, h3p3],             quiz: h3Capa },
  4: { capa: h4Capa, paginas: [h4p1, h4p2, h4p3, h4p4],       quiz: h4Capa },
  5: { capa: h5Capa, paginas: [h5p1, h5p2, h5p3, h5p4],       quiz: h5Capa },
  6: { capa: h6Capa, paginas: [h6p1, h6p2, h6p3, h6p4],       quiz: h6Capa },
};

// ============================================================
// BANCO DE HISTÓRIAS E PERGUNTAS (5 por história)
// ============================================================
const HISTORIAS = [
  {
    id: 1,
    titulo: "A Tartaruga e a Lebre",
    emoji: "🐢",
    cor: "#4ade80",
    corFundo: "#f0fdf4",
    nivel: 1,
    texto: [
      "Era uma vez uma lebre muito rápida e uma tartaruga muito lenta.",
      "A lebre adorava se gabar para todos os animais da floresta.",
      "Um dia, a tartaruga desafiou a lebre para uma corrida.",
      "A lebre achou graça e topou a disputa.",
      "Na largada, a lebre saiu na frente muito rápido.",
      "No meio do caminho, a lebre parou para descansar debaixo de uma árvore.",
      "Ela pensou: 'Vou tirar uma soneca. A tartaruga nunca vai me alcançar!'",
      "A tartaruga continuou caminhando devagar, mas sem parar.",
      "Quando a lebre acordou, a tartaruga já havia cruzado a linha de chegada!",
      "A tartaruga ganhou a corrida com perseverança e determinação.",
    ],
    perguntas: [
      {
        pergunta: "Quem desafiou quem para a corrida?",
        opcoes: ["A lebre desafiou a tartaruga", "A tartaruga desafiou a lebre", "O coelho desafiou o urso", "O leão organizou a corrida"],
        correta: 1,
        explicacoes: ["❌ Foi o contrário! Releia o texto com atenção.", "✅ Isso mesmo! A tartaruga foi corajosa e desafiou a lebre.", "❌ Não tem coelho nem urso nessa história.", "❌ O leão não aparece nessa história."],
      },
      {
        pergunta: "Por que a lebre perdeu a corrida?",
        opcoes: ["A lebre ficou doente", "A lebre tirou uma soneca e a tartaruga passou", "A lebre foi mais devagar", "A lebre desistiu da corrida"],
        correta: 1,
        explicacoes: ["❌ A lebre não ficou doente.", "✅ Exato! A lebre dormiu e a tartaruga, devagar mas sem parar, ganhou.", "❌ A lebre era rápida, mas foi descuidada.", "❌ A lebre não desistiu, apenas dormiu."],
      },
      {
        pergunta: "Como a tartaruga se sentiu ao ser desafiada?",
        opcoes: ["Com muito medo e nervosa", "Corajosa e decidida a tentar", "Triste e sem esperança", "Animada apenas para se divertir"],
        correta: 1,
        explicacoes: ["❌ A tartaruga não demonstrou medo — ela aceitou o desafio!", "✅ Correto! Ela teve coragem de enfrentar alguém muito mais rápido.", "❌ A tartaruga não desistiu antes de começar.", "❌ Ela queria vencer de verdade, não só brincar."],
      },
      {
        pergunta: "O que a lebre fez de errado na corrida?",
        opcoes: ["Correu rápido demais e se machucou", "Parou para comer durante a corrida", "Se achou superior e parou para dormir", "Escolheu o caminho errado"],
        correta: 2,
        explicacoes: ["❌ A lebre não se machucou.", "❌ O texto não fala em comida.", "✅ Exato! A arrogância dela foi seu erro — achou que ganharia sem esforço.", "❌ O caminho não foi o problema."],
      },
      {
        pergunta: "Qual foi a lição da história?",
        opcoes: ["Os lentos sempre ganham", "Correr rápido é sempre a melhor opção", "Perseverar e não desistir vale mais do que ser rápido", "Dormir muito é importante"],
        correta: 2,
        explicacoes: ["❌ A lição não é sobre velocidade, mas sobre esforço.", "❌ A lebre era rápida e mesmo assim perdeu.", "✅ Perfeito! A tartaruga mostrou que quem persiste, vence!", "❌ A soneca da lebre foi o erro dela, não uma lição."],
      },
    ],
  },
  {
    id: 2,
    titulo: "O Leão e o Ratinho",
    emoji: "🦁",
    cor: "#f59e0b",
    corFundo: "#fffbeb",
    nivel: 1,
    texto: [
      "Um dia, um leão estava dormindo na savana.",
      "Um ratinho passou correndo e acordou o leão sem querer.",
      "O leão ficou com raiva e capturou o ratinho com sua pata.",
      "'Vou te comer!' rugiu o leão com muita raiva.",
      "O ratinho implorou: 'Por favor, me solte! Um dia eu posso te ajudar!'",
      "O leão achou graça de um ratinho tão pequeno ajudá-lo, mas resolveu soltá-lo.",
      "Semanas depois, o leão caiu numa armadilha de caçadores.",
      "O leão rugiu pedindo socorro na floresta.",
      "O ratinho ouviu o rugido e correu até lá.",
      "O ratinho roeu as cordas da rede e libertou o leão.",
      "O leão percebeu que até os menores podem ser grandes amigos.",
    ],
    perguntas: [
      {
        pergunta: "Como o leão capturou o ratinho?",
        opcoes: ["Com a boca", "Com sua pata", "Com uma rede", "Com os dentes"],
        correta: 1,
        explicacoes: ["❌ O texto fala de pata, não de boca.", "✅ Certo! O leão segurou o ratinho com sua pata.", "❌ A rede foi usada pelos caçadores para pegar o leão.", "❌ O texto não menciona os dentes."],
      },
      {
        pergunta: "Por que o leão soltou o ratinho?",
        opcoes: ["Porque estava com preguiça de comer", "Porque o ratinho prometeu ajudá-lo um dia", "Porque outros animais pediram", "Porque o ratinho era muito pequeno para comer"],
        correta: 1,
        explicacoes: ["❌ O texto não menciona preguiça.", "✅ Isso! O leão até achou graça, mas se comoveu com a promessa.", "❌ Nenhum outro animal aparece nessa cena.", "❌ O leão riu do tamanho, mas a razão foi a promessa do ratinho."],
      },
      {
        pergunta: "O que aconteceu com o leão semanas depois?",
        opcoes: ["Ele encontrou mais ratinhos", "Ele ficou doente de tanto dormir", "Ele caiu numa armadilha de caçadores", "Ele se perdeu na savana"],
        correta: 2,
        explicacoes: ["❌ Apenas um ratinho aparece na história.", "❌ O texto não fala em doença.", "✅ Exato! Os caçadores prenderam o leão numa rede.", "❌ O leão não se perdeu."],
      },
      {
        pergunta: "Como o ratinho libertou o leão?",
        opcoes: ["Chamando outros animais para ajudar", "Espantando os caçadores", "Roendo as cordas da rede", "Pedindo para o leão ter força"],
        correta: 2,
        explicacoes: ["❌ O ratinho foi sozinho ajudar.", "❌ Os caçadores não voltaram no texto.", "✅ Isso! O ratinho usou seus dentinhos para roer as cordas.", "❌ O ratinho agiu, não ficou só falando."],
      },
      {
        pergunta: "O que o leão aprendeu no final?",
        opcoes: ["Que ratos são perigosos", "Que não deve dormir na savana", "Que até os menores podem ser grandes amigos", "Que caçadores são ruins"],
        correta: 2,
        explicacoes: ["❌ O ratinho foi um herói, não um perigo.", "❌ Essa não é a moral da história.", "✅ Maravilhoso! Todo amigo tem valor, seja grande ou pequeno.", "❌ Embora os caçadores sejam vilões, essa não é a lição principal."],
      },
    ],
  },
  {
    id: 3,
    titulo: "A Cigarra e a Formiga",
    emoji: "🐜",
    cor: "#a78bfa",
    corFundo: "#faf5ff",
    nivel: 2,
    texto: [
      "Durante o verão, enquanto a formiga trabalhava sem parar recolhendo alimento,",
      "a cigarra cantava e dançava pelo campo sem nenhuma preocupação.",
      "'Por que você trabalha tanto?' a cigarra perguntou à formiga.",
      "'Estou me preparando para o inverno', respondeu a formiga.",
      "A cigarra riu e disse: 'O inverno ainda está longe! Venha dançar comigo!'",
      "Mas a formiga continuou seu trabalho sem descanso.",
      "Quando o inverno chegou, a cigarra não tinha comida.",
      "Com fome e frio, a cigarra foi pedir ajuda à formiga.",
      "A formiga tinha seu estoque cheio e podia passar o inverno tranquila.",
      "A formiga ajudou a cigarra, mas disse: 'Da próxima vez, prepare-se!'",
      "A cigarra entendeu que é preciso pensar no futuro e se preparar para os momentos difíceis.",
    ],
    perguntas: [
      {
        pergunta: "O que a formiga fazia enquanto a cigarra cantava?",
        opcoes: ["A formiga dormia", "A formiga recolhia alimento para o inverno", "A formiga também dançava", "A formiga procurava um abrigo"],
        correta: 1,
        explicacoes: ["❌ A formiga era trabalhadora, não preguiçosa.", "✅ Exato! A formiga juntava comida para o futuro.", "❌ Foi a cigarra quem quis que a formiga dançasse.", "❌ O texto fala sobre comida, não abrigo."],
      },
      {
        pergunta: "O que a cigarra fez quando a formiga disse que estava se preparando para o inverno?",
        opcoes: ["Ficou com medo e foi trabalhar", "Ajudou a formiga a guardar comida", "Riu e chamou a formiga para dançar", "Foi embora sem responder"],
        correta: 2,
        explicacoes: ["❌ A cigarra não se preocupou naquele momento.", "❌ A cigarra não ajudou — ela só queria cantar.", "✅ Isso! Ela não levou a sério o aviso da formiga.", "❌ A cigarra respondeu — com risadas e convite para dançar."],
      },
      {
        pergunta: "Por que a cigarra passou fome no inverno?",
        opcoes: ["Porque a formiga não quis ajudar", "Porque o inverno foi muito longo", "Porque não se preparou durante o verão", "Porque não sabia cozinhar"],
        correta: 2,
        explicacoes: ["❌ A formiga até ajudou no fim.", "❌ O texto não fala sobre a duração do inverno.", "✅ Isso mesmo! A cigarra desperdiçou o tempo cantando.", "❌ Isso não é mencionado no texto."],
      },
      {
        pergunta: "Como a formiga reagiu quando a cigarra pediu ajuda?",
        opcoes: ["Negou ajuda e fechou a porta", "Ajudou, mas deu um conselho importante", "Chamou outros animais para decidir", "Ficou com raiva e mandou a cigarra embora"],
        correta: 1,
        explicacoes: ["❌ A formiga foi generosa, não cruel.", "✅ Correto! Ela ajudou e aproveitou para ensinar uma lição.", "❌ A formiga decidiu sozinha.", "❌ A formiga não ficou com raiva — ela foi bondosa."],
      },
      {
        pergunta: "Qual é o ensinamento dessa fábula?",
        opcoes: ["Cantar é mais importante que trabalhar", "Devemos trabalhar e nos preparar para o futuro", "O inverno não existe", "Formigas são egoístas"],
        correta: 1,
        explicacoes: ["❌ Cantar é divertido, mas não resolve tudo.", "✅ Perfeito! A história nos ensina a ser previdentes e responsáveis.", "❌ O inverno é parte central da história.", "❌ A formiga ajudou a cigarra! Ela foi generosa."],
      },
    ],
  },
  {
    id: 4,
    titulo: "João e o Pé de Feijão",
    emoji: "🌱",
    cor: "#34d399",
    corFundo: "#ecfdf5",
    nivel: 2,
    texto: [
      "João e sua mãe eram muito pobres e tinham uma vaca.",
      "Um dia, a mãe pediu para João vender a vaca na cidade.",
      "No caminho, João encontrou um homem que ofereceu sementes mágicas pela vaca.",
      "João aceitou a troca e voltou para casa com as sementes.",
      "A mãe ficou muito brava e jogou as sementes pela janela.",
      "Na manhã seguinte, um enorme pé de feijão havia crescido até o céu!",
      "João subiu pelo pé de feijão e chegou a um castelo nas nuvens.",
      "Lá morava um gigante enorme e feroz.",
      "João encontrou uma galinha que botava ovos de ouro no castelo.",
      "Enquanto o gigante dormia, João pegou a galinha e desceu rapidamente.",
      "O gigante acordou e começou a descer atrás de João.",
      "João chegou ao chão e cortou o pé de feijão com um machado.",
      "O gigante caiu e João e sua mãe ficaram ricos com os ovos de ouro.",
    ],
    perguntas: [
      {
        pergunta: "Por que João foi à cidade?",
        opcoes: ["Para comprar comida", "Para vender a vaca", "Para visitar um amigo", "Para procurar trabalho"],
        correta: 1,
        explicacoes: ["❌ O objetivo era vender, não comprar.", "✅ Correto! A mãe mandou João vender a vaca para ganhar dinheiro.", "❌ Não há menção de amigos.", "❌ João foi para vender a vaca."],
      },
      {
        pergunta: "Por que a mãe de João ficou brava com ele?",
        opcoes: ["Porque João demorou muito tempo", "Porque João trocou a vaca por sementes", "Porque João perdeu o dinheiro", "Porque João não foi à cidade"],
        correta: 1,
        explicacoes: ["❌ O texto não fala sobre demora.", "✅ Correto! A mãe queria dinheiro pela vaca, não sementes.", "❌ João não recebeu dinheiro, recebeu sementes.", "❌ João foi, só que trocou a vaca por sementes no caminho."],
      },
      {
        pergunta: "O que João encontrou no castelo nas nuvens?",
        opcoes: ["Um tesouro enterrado", "Uma princesa encantada", "Uma galinha que botava ovos de ouro", "Um dragão guardando ouro"],
        correta: 2,
        explicacoes: ["❌ Não havia tesouro enterrado.", "❌ Não há princesa nesta versão.", "✅ Isso mesmo! A galinha de ovos de ouro foi o que tornou João rico.", "❌ O texto fala de um gigante, não de dragão."],
      },
      {
        pergunta: "Como João conseguiu descer do castelo sem ser pego?",
        opcoes: ["Saltou das nuvens", "Esperou o gigante sair", "Desceu enquanto o gigante dormia", "Pediu ajuda a animais mágicos"],
        correta: 2,
        explicacoes: ["❌ João usou o pé de feijão para descer.", "❌ O gigante estava dormindo, não saindo.", "✅ Isso! João aproveitou que o gigante dormia para escapar.", "❌ Nenhum animal ajudou nessa parte."],
      },
      {
        pergunta: "Como João escapou do gigante?",
        opcoes: ["Escondeu-se no castelo", "Pediu ajuda à sua mãe", "Desceu e cortou o pé de feijão", "Enganou o gigante com comida"],
        correta: 2,
        explicacoes: ["❌ João não se escondeu.", "❌ A mãe não aparece nessa parte.", "✅ Isso! João foi esperto e cortou o pé de feijão antes do gigante chegar.", "❌ O texto não fala sobre isso."],
      },
    ],
  },
  {
    id: 5,
    titulo: "Chapeuzinho Vermelho",
    emoji: "🍎",
    cor: "#f43f5e",
    corFundo: "#fff1f2",
    nivel: 1,
    texto: [
      "Era uma vez uma menina chamada Chapeuzinho Vermelho.",
      "Ela se chamava assim porque usava sempre um capuz vermelho.",
      "Um dia, sua mãe pediu que levasse uma cesta com comida para a vovó doente.",
      "A vovó morava sozinha do outro lado da floresta.",
      "A mãe avisou: 'Não pare no caminho e não fale com estranhos!'",
      "Na floresta, Chapeuzinho encontrou um lobo mau.",
      "O lobo perguntou para onde ela ia e Chapeuzinho contou tudo.",
      "O lobo correu na frente pelo caminho mais curto e chegou primeiro.",
      "Ele engoliu a vovó e se deitou na cama dela disfarçado.",
      "Quando Chapeuzinho chegou, estranhou o jeito da 'vovó'.",
      "'Que olhos grandes você tem!' disse Chapeuzinho.",
      "'São para te ver melhor!' respondeu o lobo.",
      "O lobo tentou pegar Chapeuzinho, mas um caçador escutou e salvou as duas.",
    ],
    perguntas: [
      {
        pergunta: "Por que Chapeuzinho foi visitar a vovó?",
        opcoes: ["Por vontade própria de brincar", "Para levar comida para a vovó doente", "Para morar com a vovó", "Porque a vovó chamou ela"],
        correta: 1,
        explicacoes: ["❌ Foi a mãe que pediu que ela fosse.", "✅ Correto! A vovó estava doente e precisava de comida.", "❌ Chapeuzinho não foi morar lá.", "❌ Foi a mãe que mandou, não a vovó."],
      },
      {
        pergunta: "O que a mãe avisou antes de Chapeuzinho sair?",
        opcoes: ["Para correr o mais rápido possível", "Para coletar flores pelo caminho", "Para não parar e não falar com estranhos", "Para chegar antes do anoitecer"],
        correta: 2,
        explicacoes: ["❌ A mãe não pediu para correr.", "❌ A mãe pediu o contrário de parar.", "✅ Isso mesmo! A mãe sabia dos perigos da floresta.", "❌ O texto não menciona o anoitecer."],
      },
      {
        pergunta: "Por que o lobo chegou à casa da vovó antes de Chapeuzinho?",
        opcoes: ["Porque Chapeuzinho parou para brincar", "Porque o lobo voou pelas árvores", "Porque o lobo tomou o caminho mais curto", "Porque a vovó chamou o lobo primeiro"],
        correta: 2,
        explicacoes: ["❌ O texto não diz que Chapeuzinho parou para brincar.", "❌ Lobos não voam!", "✅ Correto! O lobo conhecia um atalho e correu.", "❌ A vovó não sabia do lobo."],
      },
      {
        pergunta: "Como Chapeuzinho percebeu que algo estava errado com a 'vovó'?",
        opcoes: ["A vovó estava com roupas diferentes", "A vovó falava de um jeito estranho e tinha olhos e dentes grandes", "A cama estava bagunçada", "A cesta de comida havia sumido"],
        correta: 1,
        explicacoes: ["❌ O texto não fala de roupas.", "✅ Exato! Os olhos grandes, orelhas grandes e dentes grandes chamaram a atenção dela.", "❌ Isso não é mencionado.", "❌ A cesta estava com Chapeuzinho."],
      },
      {
        pergunta: "Quem salvou Chapeuzinho e a vovó?",
        opcoes: ["O pai de Chapeuzinho", "Um caçador que escutou o barulho", "A própria Chapeuzinho", "Animais da floresta"],
        correta: 1,
        explicacoes: ["❌ O pai não aparece na história.", "✅ Exato! O caçador veio ao socorro quando escutou o barulho.", "❌ Chapeuzinho precisou de ajuda.", "❌ Nenhum animal aparece para ajudar."],
      },
    ],
  },
  {
    id: 6,
    titulo: "Os Três Porquinhos",
    emoji: "🐷",
    cor: "#fb923c",
    corFundo: "#fff7ed",
    nivel: 3,
    texto: [
      "Três porquinhos eram irmãos e decidiram construir suas próprias casas.",
      "O primeiro porquinho construiu uma casa de palha porque era mais rápido.",
      "O segundo porquinho construiu uma casa de madeira.",
      "O terceiro porquinho levou mais tempo e construiu uma casa de tijolos.",
      "Os dois primeiros foram brincar enquanto o terceiro ainda trabalhava.",
      "Um dia, um lobo mau apareceu e foi à casa de palha.",
      "'Vou soprar e sua casa vai cair!' ameaçou o lobo.",
      "O lobo soprou e a casa de palha desmoronou.",
      "O primeiro porquinho correu para a casa de madeira do irmão.",
      "O lobo soprou com força e a casa de madeira também caiu.",
      "Os dois correram para a casa de tijolos do terceiro irmão.",
      "O lobo soprou com toda a sua força, mas a casa não caiu.",
      "Os três porquinhos ficaram seguros dentro da casa sólida de tijolos.",
    ],
    perguntas: [
      {
        pergunta: "Por que o primeiro porquinho escolheu construir com palha?",
        opcoes: ["Porque era mais resistente", "Porque era mais rápido de construir", "Porque palha é mais bonita", "Porque não havia outro material"],
        correta: 1,
        explicacoes: ["❌ Palha é o material menos resistente.", "✅ Exato! Ele escolheu a facilidade, não a segurança.", "❌ O texto não fala em beleza.", "❌ Havia outros materiais, os irmãos usaram madeira e tijolos."],
      },
      {
        pergunta: "O que os dois primeiros porquinhos fizeram enquanto o terceiro ainda trabalhava?",
        opcoes: ["Foram ajudar o irmão", "Ficaram dormindo", "Foram brincar", "Foram buscar mais materiais"],
        correta: 2,
        explicacoes: ["❌ Eles não ajudaram o irmão.", "❌ O texto diz que foram brincar, não dormir.", "✅ Isso mesmo! Eles preferiram se divertir em vez de se preparar.", "❌ Não há menção de buscar materiais."],
      },
      {
        pergunta: "O que aconteceu com a casa de madeira?",
        opcoes: ["Ficou de pé depois das sopradas do lobo", "Pegou fogo", "Também caiu quando o lobo soprou", "Foi destruída pela chuva"],
        correta: 2,
        explicacoes: ["❌ A casa de madeira não resistiu.", "❌ O texto não fala em fogo.", "✅ Correto! O lobo soprou com força e a casa de madeira também cedeu.", "❌ Não havia chuva na história."],
      },
      {
        pergunta: "Por que a casa de tijolos não caiu?",
        opcoes: ["Porque o lobo estava cansado", "Porque era muito grande para soprar", "Porque tijolos são muito mais resistentes", "Porque os porquinhos seguraram a porta"],
        correta: 2,
        explicacoes: ["❌ Mesmo cansado, o lobo tentou com toda a força.", "❌ O tamanho não foi o motivo.", "✅ Exato! O terceiro porquinho escolheu o material certo, mesmo levando mais tempo.", "❌ O texto não menciona isso."],
      },
      {
        pergunta: "Qual é a lição dos Três Porquinhos?",
        opcoes: ["Construir rápido é sempre melhor", "É mais divertido brincar do que trabalhar", "Fazer as coisas com qualidade nos protege no futuro", "O lobo não é realmente perigoso"],
        correta: 2,
        explicacoes: ["❌ A rapidez foi o erro dos dois primeiros.", "❌ Brincar foi o que os deixou em perigo.", "✅ Perfeito! O porquinho que trabalhou direito salvou os três irmãos.", "❌ O lobo derrubou duas casas! Era sim perigoso."],
      },
    ],
  },
];

// ============================================================
// HOOK: PERSISTÊNCIA NO LOCALSTORAGE
// ============================================================
function useLocalStorage(key, init) {
  const [value, setValue] = useState(() => {
    try { const s = localStorage.getItem(key); return s ? JSON.parse(s) : init; }
    catch { return init; }
  });
  const set = useCallback((v) => {
    setValue((prev) => {
      const next = typeof v === "function" ? v(prev) : v;
      try { localStorage.setItem(key, JSON.stringify(next)); } catch {}
      return next;
    });
  }, [key]);
  return [value, set];
}

// ============================================================
// COMPONENTE: PLACEHOLDER DE IMAGEM
// ============================================================
function ImagemPlaceholder({ emoji, cor, altura = 200, texto = "" }) {
  return (
    <div style={{
      height: altura,
      background: `linear-gradient(135deg, ${cor}15, ${cor}30)`,
      borderRadius: 16,
      border: `2px dashed ${cor}50`,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      gap: 8,
    }}>
      <span style={{ fontSize: altura > 120 ? 56 : 40 }}>{emoji}</span>
      {texto && (
        <span style={{ fontSize: 12, color: cor, fontWeight: 700, opacity: 0.7 }}>
          {texto}
        </span>
      )}
    </div>
  );
}

// ============================================================
// COMPONENTE: IMAGEM COM FALLBACK
// ============================================================
function ImagemHistoria({ src, alt, cor, emoji, altura = 200, estilo = {} }) {
  const [erro, setErro] = useState(false);

  if (!src || erro) {
    return <ImagemPlaceholder emoji={emoji} cor={cor} altura={altura} />;
  }

  return (
    <div style={{
      background: cor + "10",
      borderRadius: estilo.borderRadius || 16,
      overflow: "hidden",
      width: "100%",
    }}>
      <img
        src={src}
        alt={alt}
        onError={() => setErro(true)}
        style={{
          width: "100%",
          height: "auto",
          display: "block",
          animation: "imgEntrada 0.4s ease-out",
        }}
      />
    </div>
  );
}

// ============================================================
// TELA INICIAL
// ============================================================
function TelaInicial({ onStart, progresso }) {
  const totalHistorias = HISTORIAS.length;
  const concluidas = HISTORIAS.filter(h => progresso[h.id]?.concluida).length;
  const estrelas = HISTORIAS.reduce((sum, h) => sum + (progresso[h.id]?.estrelas || 0), 0);
  const maxEstrelas = totalHistorias * 3;

  return (
    <div style={{
      minHeight: "100vh",
      fontFamily: "'Nunito', 'Fredoka One', sans-serif",
      padding: "20px",
      background: "transparent",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&family=Fredoka+One&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body {
          background-image: url('/mundoDasFabulas.jpg');
          background-size: cover;
          background-position: center;
          background-attachment: fixed;
          background-repeat: no-repeat;
        }
        @keyframes flutuar { 0%,100% { transform: translateY(0px); } 50% { transform: translateY(-10px); } }
        @keyframes pulsar { 0%,100% { transform: scale(1); } 50% { transform: scale(1.05); } }
        @keyframes girar { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes entrada { from { opacity:0; transform: translateY(30px); } to { opacity:1; transform: translateY(0); } }
        @keyframes imgEntrada { from { opacity:0; transform:scale(0.97); } to { opacity:1; transform:scale(1); } }
        .cartao-historia:hover { transform: translateY(-6px) scale(1.02); box-shadow: 0 16px 40px rgba(0,0,0,0.15) !important; }
        .btn-iniciar:hover { transform: scale(1.05); filter: brightness(1.1); }
        .mascote { animation: flutuar 3s ease-in-out infinite; display: inline-block; font-size: 80px; }
        .titulo-principal { animation: entrada 0.8s ease-out; }
      `}</style>

      <div style={{ maxWidth: 800, margin: "0 auto", position: "relative", zIndex: 1 }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <div className="mascote">📚</div>
          <h1 className="titulo-principal" style={{
            fontSize: "clamp(28px, 5vw, 48px)",
            fontFamily: "'Fredoka One', cursive",
            color: "#1a1a2e",
            marginTop: 8,
            lineHeight: 1.2,
          }}>
            Leitor Mágico ✨
          </h1>
          <p style={{ fontSize: 18, color: "#6b7280", marginTop: 8, fontWeight: 600 }}>
            Leia histórias incríveis e responda perguntas!
          </p>
        </div>

        {/* Painel de progresso */}
        <div style={{
          background: "rgba(255,255,255,0.85)",
          backdropFilter: "blur(10px)",
          borderRadius: 20,
          padding: 20,
          marginBottom: 28,
          display: "flex",
          justifyContent: "space-around",
          boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
          flexWrap: "wrap",
          gap: 12,
        }}>
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: 36, fontFamily: "'Fredoka One', cursive", color: "#f59e0b" }}>
              {"⭐".repeat(Math.min(estrelas, 5))}{estrelas > 5 ? ` +${estrelas - 5}` : ""}
            </div>
            <div style={{ color: "#6b7280", fontSize: 14, fontWeight: 700 }}>{estrelas}/{maxEstrelas} estrelas</div>
          </div>
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: 36, fontFamily: "'Fredoka One', cursive", color: "#10b981" }}>
              {concluidas}/{totalHistorias}
            </div>
            <div style={{ color: "#6b7280", fontSize: 14, fontWeight: 700 }}>histórias lidas</div>
          </div>
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: 36, fontFamily: "'Fredoka One', cursive", color: "#6366f1" }}>
              {concluidas === 0 ? "🌱" : concluidas < 3 ? "🌻" : concluidas < 6 ? "🏆" : "🌟"}
            </div>
            <div style={{ color: "#6b7280", fontSize: 14, fontWeight: 700 }}>
              {concluidas === 0 ? "Iniciante" : concluidas < 3 ? "Leitor" : concluidas < 6 ? "Campeão" : "Mestre da Leitura"}
            </div>
          </div>
        </div>

        {/* Grade de histórias */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(230px, 1fr))", gap: 16 }}>
          {HISTORIAS.map((historia, idx) => {
            const prog = progresso[historia.id] || {};
            const concluida = prog.concluida;
            const estrelasConcluidas = prog.estrelas || 0;
            const imgCapa = IMAGENS[historia.id]?.capa;

            return (
              <div
                key={historia.id}
                className="cartao-historia"
                onClick={() => onStart(historia.id)}
                style={{
                  background: concluida ? historia.corFundo + "ee" : "rgba(255,255,255,0.88)",
                  backdropFilter: "blur(6px)",
                  borderRadius: 20,
                  cursor: "pointer",
                  border: `3px solid ${concluida ? historia.cor : "#e5e7eb"}`,
                  boxShadow: "0 4px 16px rgba(0,0,0,0.08)",
                  transition: "all 0.25s ease",
                  animation: `entrada 0.6s ease-out ${idx * 0.1}s both`,
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                <ImagemHistoria
                  src={imgCapa}
                  alt={`Capa de ${historia.titulo}`}
                  cor={historia.cor}
                  emoji={historia.emoji}
                  estilo={{ borderRadius: "17px 17px 0 0" }}
                />

                <div style={{ padding: 16 }}>
                  {concluida && (
                    <div style={{
                      position: "absolute", top: 10, right: 10,
                      background: historia.cor, color: "white",
                      borderRadius: 20, padding: "2px 10px", fontSize: 12, fontWeight: 800,
                    }}>✓ Lida!</div>
                  )}
                  <h3 style={{ fontSize: 16, fontWeight: 800, color: "#1a1a2e", marginBottom: 6, lineHeight: 1.3 }}>
                    {historia.titulo}
                  </h3>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                    <span style={{
                      background: historia.cor + "30",
                      color: historia.cor,
                      borderRadius: 20,
                      padding: "2px 10px",
                      fontSize: 12,
                      fontWeight: 700,
                    }}>
                      {historia.nivel === 1 ? "⭐ Fácil" : historia.nivel === 2 ? "⭐⭐ Médio" : "⭐⭐⭐ Difícil"}
                    </span>
                  </div>
                  <div style={{ color: "#f59e0b", fontSize: 18, letterSpacing: 2, marginBottom: 10 }}>
                    {"⭐".repeat(estrelasConcluidas)}{"☆".repeat(3 - estrelasConcluidas)}
                  </div>
                  <div style={{
                    background: historia.cor,
                    color: "white",
                    borderRadius: 12,
                    padding: "8px 16px",
                    textAlign: "center",
                    fontSize: 14,
                    fontWeight: 800,
                  }}>
                    {concluida ? "📖 Ler de novo" : "📖 Começar"}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {concluidas === HISTORIAS.length && (
          <div style={{
            marginTop: 28,
            background: "linear-gradient(135deg, #fbbf24, #f59e0b)",
            borderRadius: 20,
            padding: 28,
            textAlign: "center",
            boxShadow: "0 8px 32px rgba(245,158,11,0.4)",
          }}>
            <div style={{ fontSize: 60, animation: "flutuar 2s ease-in-out infinite" }}>🏆</div>
            <h2 style={{ color: "white", fontFamily: "'Fredoka One', cursive", fontSize: 28, marginTop: 8 }}>
              Parabéns, Mestre da Leitura!
            </h2>
            <p style={{ color: "rgba(255,255,255,0.9)", fontSize: 16, marginTop: 6 }}>
              Você leu todas as histórias! Continue praticando!
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

// ============================================================
// TELA DE LEITURA
// ============================================================
function TelaLeitura({ historia, onContinuar, onVoltar }) {
  const [paginaAtual, setPaginaAtual] = useState(0);
  const linhasPorPagina = 4;
  const totalPaginas = Math.ceil(historia.texto.length / linhasPorPagina);
  const linhasDaPagina = historia.texto.slice(paginaAtual * linhasPorPagina, (paginaAtual + 1) * linhasPorPagina);

  const imagensPaginas = IMAGENS[historia.id]?.paginas || [];
  const imgPagina = imagensPaginas[paginaAtual] ?? null;

  return (
    <div style={{
      minHeight: "100vh",
      fontFamily: "'Nunito', sans-serif",
      position: "relative",
      overflow: "hidden",
    }}>
      <style>{`
        @keyframes imgEntrada  { from { opacity:0; transform:scale(0.97); } to { opacity:1; transform:scale(1); } }
        @keyframes fundoEntrada { from { opacity:0; } to { opacity:1; } }
        @keyframes pulsar { 0%,100% { transform:scale(1); } 50% { transform:scale(1.05); } }
        @keyframes aparecer { from { opacity:0; transform:translateY(16px); } to { opacity:1; transform:translateY(0); } }
      `}</style>

      {/* PLANO DE FUNDO — imagem da página atual, colorida e desfocada */}
      {imgPagina && (
        <div
          key={`fundo-${historia.id}-${paginaAtual}`}
          style={{
            position: "fixed", inset: 0, zIndex: 0,
            backgroundImage: `url(${imgPagina})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            filter: "blur(6px) brightness(0.95) saturate(1.2)",
            transform: "scale(1.1)",
            animation: "fundoEntrada 0.6s ease-out",
          }}
        />
      )}
      {!imgPagina && (
        <div style={{
          position: "fixed", inset: 0, zIndex: 0,
          background: `linear-gradient(135deg, ${historia.cor}60, ${historia.corFundo})`,
        }} />
      )}

      {/* CONTEÚDO — sem overlay neutro */}
      <div style={{ position: "relative", zIndex: 2, padding: "20px", minHeight: "100vh" }}>
        <div style={{ maxWidth: 680, margin: "0 auto" }}>

          {/* Header */}
          <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 20 }}>
            <button onClick={onVoltar} style={{
              background: "rgba(255,255,255,0.18)", border: "2px solid rgba(255,255,255,0.4)",
              borderRadius: 12, padding: "8px 16px",
              fontSize: 14, fontWeight: 700, cursor: "pointer", color: "white",
              backdropFilter: "blur(8px)",
            }}>← Voltar</button>
            <h1 style={{
              fontSize: 18, fontWeight: 800, color: "white",
              fontFamily: "'Fredoka One', cursive",
              textShadow: "0 2px 10px rgba(0,0,0,0.6)",
            }}>
              {historia.emoji} {historia.titulo}
            </h1>
          </div>

          {/* Barra de progresso */}
          <div style={{ background: "rgba(255,255,255,0.25)", borderRadius: 20, height: 8, marginBottom: 20, overflow: "hidden" }}>
            <div style={{
              width: `${((paginaAtual + 1) / totalPaginas) * 100}%`,
              background: `linear-gradient(90deg, white, ${historia.cor})`,
              height: "100%", borderRadius: 20,
              transition: "width 0.5s ease",
              boxShadow: `0 0 10px ${historia.cor}`,
            }} />
          </div>

          {/* Imagem da página */}
          {imgPagina && (
            <div
              key={`img-${historia.id}-${paginaAtual}`}
              style={{
                marginBottom: 20,
                borderRadius: 20,
                overflow: "hidden",
                boxShadow: "0 8px 40px rgba(0,0,0,0.5)",
                border: "3px solid rgba(255,255,255,0.25)",
                animation: "imgEntrada 0.5s ease-out",
              }}
            >
              <img
                src={imgPagina}
                alt={`Ilustração da página ${paginaAtual + 1}`}
                style={{ width: "100%", height: "auto", display: "block" }}
              />
            </div>
          )}

          {/* Card de texto */}
          <div style={{
            background: "rgba(255,255,255,0.90)",
            backdropFilter: "blur(14px)",
            borderRadius: 24,
            padding: "clamp(20px, 4vw, 36px)",
            boxShadow: "0 8px 40px rgba(0,0,0,0.35)",
            border: "2px solid rgba(255,255,255,0.4)",
            position: "relative",
            animation: "aparecer 0.4s ease-out",
          }}>
            <div style={{
              position: "absolute", top: -16, left: "50%", transform: "translateX(-50%)",
              background: historia.cor, color: "white",
              borderRadius: 20, padding: "3px 18px", fontSize: 13, fontWeight: 800,
              whiteSpace: "nowrap", boxShadow: `0 4px 14px ${historia.cor}80`,
            }}>
              Página {paginaAtual + 1} de {totalPaginas}
            </div>

            <div style={{ marginTop: 8 }}>
              {linhasDaPagina.map((linha, i) => (
                <p key={i} style={{
                  fontSize: "clamp(16px, 3vw, 22px)",
                  lineHeight: 1.9,
                  color: "#1a1a2e",
                  marginBottom: 8,
                  fontWeight: 600,
                }}>
                  {linha}
                </p>
              ))}
            </div>
          </div>

          {/* Botões de navegação */}
          <div style={{ display: "flex", gap: 12, marginTop: 20, justifyContent: "center" }}>
            {paginaAtual > 0 && (
              <button
                onClick={() => setPaginaAtual(p => p - 1)}
                style={{
                  background: "rgba(255,255,255,0.18)", border: "2px solid rgba(255,255,255,0.4)",
                  color: "white", borderRadius: 16, padding: "14px 28px",
                  fontSize: 16, fontWeight: 800, cursor: "pointer",
                  backdropFilter: "blur(8px)",
                }}
              >← Anterior</button>
            )}
            {paginaAtual < totalPaginas - 1 ? (
              <button
                onClick={() => setPaginaAtual(p => p + 1)}
                style={{
                  background: historia.cor, color: "white",
                  border: "none", borderRadius: 16, padding: "14px 36px",
                  fontSize: 16, fontWeight: 800, cursor: "pointer",
                  boxShadow: `0 4px 24px ${historia.cor}80`,
                  flex: 1, maxWidth: 300,
                }}
              >Continuar lendo →</button>
            ) : (
              <button
                onClick={onContinuar}
                style={{
                  background: historia.cor, color: "white",
                  border: "none", borderRadius: 16,
                  padding: "14px 36px", fontSize: 18, fontWeight: 900,
                  cursor: "pointer", boxShadow: `0 4px 28px ${historia.cor}90`,
                  flex: 1, maxWidth: 340,
                  animation: "pulsar 1.5s ease-in-out infinite",
                }}
              >🎯 Responder Perguntas!</button>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}

// ============================================================
// TELA DE QUIZ
// ============================================================
function TelaQuiz({ historia, onConcluir, onVoltar, progresso }) {
  const [perguntaIdx, setPerguntaIdx] = useState(0);
  const [respostaSelecionada, setRespostaSelecionada] = useState(null);
  const [respostas, setRespostas] = useState([]);

  const perguntasFixas = historia.perguntas;
  const perguntaAtual = perguntasFixas[perguntaIdx];
  const isUltima = perguntaIdx >= perguntasFixas.length - 1;
  const imgQuiz = IMAGENS[historia.id]?.quiz ?? null;

  const handleResposta = (idx) => {
    if (respostaSelecionada !== null) return;
    setRespostaSelecionada(idx);
  };

  const handleProxima = () => {
    const novasRespostas = [...respostas, {
      pergunta: perguntaAtual.pergunta,
      correta: respostaSelecionada === perguntaAtual.correta,
    }];
    setRespostas(novasRespostas);

    if (isUltima) {
      const totalAcertos = novasRespostas.filter(r => r.correta).length;
      const total = novasRespostas.length;
      const estrelas = total === 0 ? 0 : totalAcertos === total ? 3 : totalAcertos >= total * 0.7 ? 2 : 1;
      onConcluir({ acertos: totalAcertos, total, estrelas });
    } else {
      setRespostaSelecionada(null);
      setPerguntaIdx(idx => idx + 1);
    }
  };

  return (
    <div style={{
      minHeight: "100vh",
      fontFamily: "'Nunito', sans-serif",
      position: "relative",
      overflow: "hidden",
    }}>
      <style>{`
        @keyframes aparecer { from { opacity:0; transform:scale(0.9); } to { opacity:1; transform:scale(1); } }
        @keyframes correto { 0%,100% { transform:scale(1); } 50% { transform:scale(1.1); } }
        @keyframes errado { 0%,100% { transform:translateX(0); } 25% { transform:translateX(-8px); } 75% { transform:translateX(8px); } }
        @keyframes pulsar { 0%,100% { transform: scale(1); } 50% { transform: scale(1.05); } }
        @keyframes imgEntrada { from { opacity:0; transform:scale(0.97); } to { opacity:1; transform:scale(1); } }
        .opcao-btn:hover:not(:disabled) { transform: translateY(-2px); box-shadow: 0 8px 24px rgba(0,0,0,0.18) !important; }
      `}</style>

      {/* PLANO DE FUNDO — imagem desfocada cobrindo tudo */}
      {imgQuiz && (
        <div style={{
          position: "fixed",
          inset: 0,
          zIndex: 0,
          backgroundImage: `url(${imgQuiz})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          filter: "blur(6px) brightness(0.95) saturate(1.2)",
          transform: "scale(1.08)",
        }} />
      )}

      {/* CONTEÚDO — sem overlay neutro */}
      <div style={{ position: "relative", zIndex: 2, padding: "20px", minHeight: "100vh" }}>
        <div style={{ maxWidth: 620, margin: "0 auto" }}>

          {/* Header */}
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
            <button onClick={onVoltar} style={{
              background: "rgba(255,255,255,0.15)", border: "2px solid rgba(255,255,255,0.35)",
              borderRadius: 12, padding: "8px 16px",
              fontSize: 14, fontWeight: 700, cursor: "pointer", color: "white",
              backdropFilter: "blur(8px)",
            }}>← Histórias</button>
            <h2 style={{ fontSize: 17, fontWeight: 800, color: "white", fontFamily: "'Fredoka One', cursive", textShadow: "0 2px 8px rgba(0,0,0,0.5)" }}>
              {historia.emoji} {historia.titulo}
            </h2>
          </div>

          {/* Imagem destacada da pergunta */}
          {imgQuiz && (
            <div style={{
              marginBottom: 20,
              borderRadius: 20,
              overflow: "hidden",
              boxShadow: "0 8px 40px rgba(0,0,0,0.5)",
              border: "3px solid rgba(255,255,255,0.2)",
              animation: "imgEntrada 0.5s ease-out",
            }}>
              <img
                src={imgQuiz}
                alt={historia.titulo}
                style={{ width: "100%", height: "auto", display: "block" }}
              />
            </div>
          )}

          {/* Progresso */}
          <div style={{ display: "flex", gap: 6, marginBottom: 20 }}>
            {perguntasFixas.map((_, i) => (
              <div key={i} style={{
                height: 6, flex: 1, borderRadius: 20,
                background: i < perguntaIdx || (i === perguntaIdx && respostaSelecionada !== null)
                  ? historia.cor : "rgba(255,255,255,0.25)",
                transition: "background 0.3s",
                boxShadow: i < perguntaIdx ? `0 0 8px ${historia.cor}` : "none",
              }} />
            ))}
          </div>

          {/* Card da pergunta */}
          {perguntaAtual && (
            <div style={{
              background: "rgba(255,255,255,0.92)",
              backdropFilter: "blur(12px)",
              borderRadius: 24,
              padding: 28,
              boxShadow: "0 8px 40px rgba(0,0,0,0.4)",
              animation: "aparecer 0.4s ease-out",
            }}>
              <div style={{ fontSize: 12, color: "#9ca3af", fontWeight: 700, marginBottom: 8, textTransform: "uppercase", letterSpacing: 1 }}>
                Pergunta {perguntaIdx + 1} de {perguntasFixas.length}
              </div>

              <h3 style={{ fontSize: "clamp(16px, 3vw, 21px)", fontWeight: 800, color: "#1a1a2e", marginBottom: 20, lineHeight: 1.4 }}>
                🤔 {perguntaAtual.pergunta}
              </h3>

              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {perguntaAtual.opcoes.map((opcao, i) => {
                  const correta = i === perguntaAtual.correta;
                  const selecionada = i === respostaSelecionada;
                  let bgColor = "white";
                  let borderColor = "#e5e7eb";
                  let textColor = "#374151";
                  let animation = "";

                  if (respostaSelecionada !== null) {
                    if (correta) { bgColor = "#dcfce7"; borderColor = "#22c55e"; textColor = "#15803d"; animation = "correto 0.4s ease"; }
                    else if (selecionada && !correta) { bgColor = "#fee2e2"; borderColor = "#ef4444"; textColor = "#dc2626"; animation = "errado 0.4s ease"; }
                  }

                  return (
                    <button
                      key={i}
                      className="opcao-btn"
                      onClick={() => handleResposta(i)}
                      disabled={respostaSelecionada !== null}
                      style={{
                        background: bgColor, border: `2px solid ${borderColor}`,
                        borderRadius: 14, padding: "14px 18px",
                        textAlign: "left", cursor: respostaSelecionada !== null ? "default" : "pointer",
                        fontSize: 15, fontWeight: 700, color: textColor,
                        transition: "all 0.2s ease", animation,
                        boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
                        display: "flex", alignItems: "center", gap: 12,
                      }}
                    >
                      <span style={{
                        display: "inline-flex", width: 28, height: 28,
                        background: respostaSelecionada !== null ? borderColor : historia.cor + "20",
                        borderRadius: "50%",
                        color: respostaSelecionada !== null ? textColor : historia.cor,
                        alignItems: "center", justifyContent: "center",
                        fontSize: 13, fontWeight: 900, flexShrink: 0,
                      }}>
                        {["A", "B", "C", "D"][i]}
                      </span>
                      {opcao}
                    </button>
                  );
                })}
              </div>

              {/* Feedback */}
              {respostaSelecionada !== null && (
                <div style={{
                  marginTop: 16,
                  background: respostaSelecionada === perguntaAtual.correta ? "#dcfce7" : "#fee2e2",
                  borderRadius: 14, padding: 16, animation: "aparecer 0.3s ease-out",
                }}>
                  <p style={{
                    fontSize: 16, fontWeight: 800,
                    color: respostaSelecionada === perguntaAtual.correta ? "#15803d" : "#dc2626",
                  }}>
                    {respostaSelecionada === perguntaAtual.correta ? "🎉 Muito bem!" : "❌ Ops..."}
                  </p>
                  <p style={{ fontSize: 14, color: "#374151", marginTop: 6, lineHeight: 1.6 }}>
                    {perguntaAtual.explicacoes?.[respostaSelecionada]}
                  </p>
                  <button
                    onClick={handleProxima}
                    style={{
                      marginTop: 14, background: historia.cor, color: "white",
                      border: "none", borderRadius: 14, padding: "12px 32px",
                      fontSize: 15, fontWeight: 800, cursor: "pointer",
                      width: "100%", animation: "pulsar 1.5s ease-in-out infinite",
                      boxShadow: `0 4px 20px ${historia.cor}60`,
                    }}
                  >
                    {isUltima ? "🏆 Ver meu resultado!" : "Próxima pergunta →"}
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ============================================================
// TELA DE RESULTADO
// ============================================================
function TelaResultado({ historia, resultado, onRefazer, onVoltar }) {
  const { acertos, total, estrelas } = resultado;
  const pct = Math.round((acertos / total) * 100);

  const msg =
    estrelas === 3 ? { titulo: "Incrível! Perfeito! 🌟", sub: "Você acertou tudo! É um campeão da leitura!", cor: "#10b981" }
    : estrelas === 2 ? { titulo: "Muito bem! 🎉", sub: "Ótimo trabalho! Mais uma leitura e você chega lá!", cor: "#f59e0b" }
    : { titulo: "Continue tentando! 💪", sub: "Releia a história e tente de novo — você consegue!", cor: "#f43f5e" };

  return (
    <div style={{
      minHeight: "100vh",
      background: historia.corFundo,
      fontFamily: "'Nunito', sans-serif",
      padding: "20px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    }}>
      <style>{`
        @keyframes pulsar { 0%,100% { transform: scale(1); } 50% { transform: scale(1.05); } }
        @keyframes flutuar { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }
        @keyframes aparecer { from { opacity:0; transform:scale(0.9); } to { opacity:1; transform:scale(1); } }
      `}</style>
      <div style={{ maxWidth: 480, width: "100%", animation: "aparecer 0.5s ease-out" }}>
        <div style={{
          background: "white", borderRadius: 28, padding: 36,
          boxShadow: `0 12px 48px ${historia.cor}30`,
          border: `3px solid ${historia.cor}40`,
          textAlign: "center",
        }}>
          <div style={{ fontSize: 52, animation: "flutuar 2s ease-in-out infinite", marginBottom: 8 }}>
            {"⭐".repeat(estrelas)}{"☆".repeat(3 - estrelas)}
          </div>
          <h2 style={{
            fontFamily: "'Fredoka One', cursive",
            fontSize: 28, color: msg.cor, marginBottom: 8,
          }}>
            {msg.titulo}
          </h2>
          <p style={{ fontSize: 16, color: "#6b7280", marginBottom: 24, lineHeight: 1.6 }}>
            {msg.sub}
          </p>

          <div style={{
            background: historia.corFundo, borderRadius: 20,
            padding: 20, marginBottom: 28,
            border: `2px solid ${historia.cor}30`,
          }}>
            <div style={{
              fontSize: 48, fontFamily: "'Fredoka One', cursive",
              color: historia.cor, lineHeight: 1,
            }}>
              {acertos}/{total}
            </div>
            <div style={{ fontSize: 14, color: "#9ca3af", marginTop: 4, fontWeight: 700 }}>
              perguntas certas • {pct}% de aproveitamento
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <button
              onClick={onRefazer}
              style={{
                background: historia.cor, color: "white",
                border: "none", borderRadius: 16, padding: "16px",
                fontSize: 16, fontWeight: 800, cursor: "pointer",
                boxShadow: `0 4px 20px ${historia.cor}50`,
                animation: estrelas < 3 ? "pulsar 1.5s ease-in-out infinite" : "none",
              }}
            >
              {estrelas === 3 ? "📖 Ler de novo" : "🔄 Tentar de novo"}
            </button>
            <button
              onClick={onVoltar}
              style={{
                background: "white", border: `2px solid ${historia.cor}`,
                color: historia.cor, borderRadius: 16, padding: "14px",
                fontSize: 16, fontWeight: 800, cursor: "pointer",
              }}
            >
              🏠 Outras histórias
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// APP PRINCIPAL
// ============================================================
export default function App() {
  const [tela, setTela] = useState("inicio");
  const [historiaAtual, setHistoriaAtual] = useState(null);
  const [resultado, setResultado] = useState(null);
  const [progresso, setProgresso] = useLocalStorage("leitor_magico_prog", {});

  const irParaHistoria = (id) => {
    const h = HISTORIAS.find(h => h.id === id);
    setHistoriaAtual(h);
    setResultado(null);
    setTela("leitura");
  };

  const irParaQuiz = () => setTela("quiz");

  const concluirQuiz = (res) => {
    setResultado(res);
    setProgresso(p => ({
      ...p,
      [historiaAtual.id]: {
        concluida: true,
        estrelas: Math.max(res.estrelas, (p[historiaAtual.id]?.estrelas || 0)),
        nivel: res.estrelas >= 3 ? Math.min(3, ((p[historiaAtual.id]?.nivel) || 1) + 1) : (p[historiaAtual.id]?.nivel || 1),
      }
    }));
    setTela("resultado");
  };

  const voltar = () => {
    setHistoriaAtual(null);
    setTela("inicio");
  };

  if (tela === "inicio") return <TelaInicial onStart={irParaHistoria} progresso={progresso} />;
  if (tela === "leitura") return <TelaLeitura historia={historiaAtual} onContinuar={irParaQuiz} onVoltar={voltar} />;
  if (tela === "quiz") return (
    <TelaQuiz
      historia={historiaAtual}
      onConcluir={concluirQuiz}
      onVoltar={voltar}
      progresso={progresso[historiaAtual?.id]}
    />
  );
  if (tela === "resultado") return (
    <TelaResultado
      historia={historiaAtual}
      resultado={resultado}
      onRefazer={() => setTela("leitura")}
      onVoltar={voltar}
    />
  );
}