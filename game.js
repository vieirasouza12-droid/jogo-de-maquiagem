// =========================================================
// SALÃO DAS CORES - Lógica do Jogo Educacional de Artes
// =========================================================

// 1. Catálogo de cores base disponíveis nos pincéis
const CORES_PINCEIS = [
  { id: "vermelho", nome: "Vermelho", hex: "#e63946" },
  { id: "amarelo", nome: "Amarelo", hex: "#ffb703" },
  { id: "azul", nome: "Azul", hex: "#219ebc" },
  { id: "branco", nome: "Branco", hex: "#ffffff" },
  { id: "preto", nome: "Preto", hex: "#2b2d42" }
];

// 2. Tabela de misturas de cores (ordem das 2 cores não importa)
const RECEITAS_MISTURA = {
  "amarelo+vermelho": { nome: "Laranja", hex: "#fb8500" },
  "azul+amarelo": { nome: "Verde", hex: "#2a9d8f" },
  "azul+vermelho": { nome: "Roxo", hex: "#7209b7" },
  "branco+vermelho": { nome: "Rosa Claro", hex: "#ff8fa3" },
  "azul+branco": { nome: "Azul Celeste", hex: "#90e0ef" },
  "branco+preto": { nome: "Cinza", hex: "#8d99ae" },
  "amarelo+branco": { nome: "Amarelo Pastel", hex: "#fff3b0" },
  "preto+vermelho": { nome: "Bordô", hex: "#800f2f" },
  "azul+preto": { nome: "Azul Marinho", hex: "#1d3557" },
  "amarelo+preto": { nome: "Verde Oliva", hex: "#606c38" }
};

// 3. Os 6 clientes em ordem crescente de dificuldade
const CLIENTES = [
  {
    emoji: "👩🏽",
    area: "olhos",
    pedido: "Oi! Quero uma sombra bem vibrante na cor Laranja para uma festa.",
    corAlvoNome: "Laranja",
    corAlvoHex: "#fb8500",
    coresCertas: ["amarelo", "vermelho"],
    explicacao: "Vermelho e Amarelo são cores primárias. Quando misturadas, formam a cor secundária Laranja!"
  },
  {
    emoji: "🧑🏻",
    area: "olhos",
    pedido: "Olá! Estou procurando uma sombra Verde bem bonita.",
    corAlvoNome: "Verde",
    corAlvoHex: "#2a9d8f",
    coresCertas: ["azul", "amarelo"],
    explicacao: "O Verde é uma cor secundária criada pela mistura das cores primárias Azul e Amarelo."
  },
  {
    emoji: "👩🏾",
    area: "boca",
    pedido: "Quero um batom Roxo poderoso para hoje à noite!",
    corAlvoNome: "Roxo",
    corAlvoHex: "#7209b7",
    coresCertas: ["azul", "vermelho"],
    explicacao: "Misturando as cores primárias Azul e Vermelho, obtemos o Roxo (ou Violeta)."
  },
  {
    emoji: "👩🏼",
    area: "bochechas",
    pedido: "Preciso de um blush bem delicado, na cor Rosa Claro.",
    corAlvoNome: "Rosa Claro",
    corAlvoHex: "#ff8fa3",
    coresCertas: ["branco", "vermelho"],
    explicacao: "Adicionar Branco a uma cor pura cria tons mais suaves! Vermelho + Branco forma o Rosa Claro."
  },
  {
    emoji: "🧑🏽",
    area: "olhos",
    pedido: "Quero uma sombra esfumada na cor Cinza para um visual moderno.",
    corAlvoNome: "Cinza",
    corAlvoHex: "#8d99ae",
    coresCertas: ["branco", "preto"],
    explicacao: "Branco e Preto são cores neutras. Juntas, formam a escala de Cinza."
  },
  {
    emoji: "👩🏿",
    area: "boca",
    pedido: "Para fechar o dia, quero um batom escuro na cor Bordô!",
    corAlvoNome: "Bordô",
    corAlvoHex: "#800f2f",
    coresCertas: ["preto", "vermelho"],
    explicacao: "Misturar Preto escurece a cor original. Vermelho + Preto cria o tom fechado chamado Bordô."
  }
];

// 4. Variáveis de estado do jogo
let indiceCliente = 0;
let dinheiroTotal = 0;
let clientesSatisfeitos = 0;
let pincelSelecionado = CORES_PINCEIS[0];
let coresAplicadasNoRosto = [];
let arrastandoPincel = false;
let progressoArrasto = 0;
let rodadaFinalizada = false;
let tempoInicioJogo = 0;

// 5. Pegando os elementos da tela (HTML)
const telaInicio = document.getElementById("tela-inicio");
const telaJogo = document.getElementById("tela-jogo");
const telaFim = document.getElementById("tela-fim");

const textoRodada = document.getElementById("texto-rodada");
const textoDinheiro = document.getElementById("texto-dinheiro");
const botaoTema = document.getElementById("botao-tema");
const botaoComecar = document.getElementById("botao-comecar");

const emojiCliente = document.getElementById("emoji-cliente");
const textoPedido = document.getElementById("texto-pedido");
const bolinhaAlvo = document.getElementById("bolinha-alvo");
const nomeCorAlvo = document.getElementById("nome-cor-alvo");
const textoInstrucao = document.getElementById("texto-instrucao");

const zonaRosto = document.getElementById("zona-rosto");
const barraPincel = document.getElementById("barra-pincel");
const listaPinceis = document.getElementById("lista-pinceis");

const slot1 = document.getElementById("slot-1");
const nomeSlot1 = document.getElementById("nome-slot-1");
const slot2 = document.getElementById("slot-2");
const nomeSlot2 = document.getElementById("nome-slot-2");
const slotResultado = document.getElementById("slot-resultado");
const nomeSlotResultado = document.getElementById("nome-slot-resultado");

const botaoLimpar = document.getElementById("botao-limpar");
const botaoEntregar = document.getElementById("botao-entregar");
const caixaFeedback = document.getElementById("caixa-feedback");
const tituloFeedback = document.getElementById("titulo-feedback");
const mensagemFeedback = document.getElementById("mensagem-feedback");
const botaoProximo = document.getElementById("botao-proximo");

const resumoFinal = document.getElementById("resumo-final");
const dinheiroFinal = document.getElementById("dinheiro-final");
const acertosFinal = document.getElementById("acertos-final");
const botaoReiniciar = document.getElementById("botao-reiniciar");

// Camadas de maquiagem no desenho do rosto (SVG)
const makeOlhoEsq = document.getElementById("make-olho-esq");
const makeOlhoDir = document.getElementById("make-olho-dir");
const makeBochechaEsq = document.getElementById("make-bochecha-esq");
const makeBochechaDir = document.getElementById("make-bochecha-dir");
const makeBoca = document.getElementById("make-boca");

// =========================================================
// FUNÇÕES DE INICIALIZAÇÃO E NAVEGAÇÃO
// =========================================================

function iniciarAplicacao() {
  criarBotoesPinceis();
  configurarEventosArrasto();
  configurarBotoes();
  configurarPortalEscola();
  avisarTamanhoTela();
}

function mostrarTela(telaParaMostrar) {
  telaInicio.classList.remove("ativa");
  telaJogo.classList.remove("ativa");
  telaFim.classList.remove("ativa");
  telaParaMostrar.classList.add("ativa");
  avisarTamanhoTela();
}

function comecarNovoJogo() {
  indiceCliente = 0;
  dinheiroTotal = 0;
  clientesSatisfeitos = 0;
  tempoInicioJogo = Date.now();
  atualizarPlacar();
  mostrarTela(telaJogo);
  carregarCliente(indiceCliente);
}

function atualizarPlacar() {
  textoRodada.textContent = `${indiceCliente + 1} / ${CLIENTES.length}`;
  textoDinheiro.textContent = `R$ ${dinheiroTotal}`;
}

// =========================================================
// LÓGICA DOS PINCÉIS E MISTURA DE CORES
// =========================================================

function criarBotoesPinceis() {
  listaPinceis.innerHTML = "";
  CORES_PINCEIS.forEach((cor, index) => {
    const botao = document.createElement("button");
    botao.type = "button";
    botao.className = "botao-pincel";
    if (index === 0) botao.classList.add("selecionado");
    botao.dataset.corId = cor.id;

    const bolinha = document.createElement("span");
    bolinha.className = "amostra-pincel";
    bolinha.style.backgroundColor = cor.hex;

    const texto = document.createElement("span");
    texto.textContent = cor.nome;

    botao.appendChild(bolinha);
    botao.appendChild(texto);

    botao.addEventListener("click", () => {
      if (rodadaFinalizada) return;
      pincelSelecionado = cor;
      document.querySelectorAll(".botao-pincel").forEach((b) => b.classList.remove("selecionado"));
      botao.classList.add("selecionado");
      textoInstrucao.textContent = `Pincel ${cor.nome} escolhido! Arraste sobre o rosto para passar.`;
    });

    listaPinceis.appendChild(botao);
  });
}

function carregarCliente(indice) {
  const cliente = CLIENTES[indice];
  rodadaFinalizada = false;

  emojiCliente.textContent = cliente.emoji;
  textoPedido.textContent = cliente.pedido;
  bolinhaAlvo.style.backgroundColor = cliente.corAlvoHex;
  nomeCorAlvo.textContent = cliente.corAlvoNome;

  caixaFeedback.classList.add("oculto");
  caixaFeedback.classList.remove("acerto", "erro");
  botaoProximo.textContent = indice === CLIENTES.length - 1 ? "Ver Resultado do Dia" : "Próximo Cliente";

  limparMaquiagemDoRosto();
  atualizarPlacar();
  avisarTamanhoTela();
}

function limparMaquiagemDoRosto() {
  if (rodadaFinalizada) return;
  coresAplicadasNoRosto = [];
  progressoArrasto = 0;
  barraPincel.style.width = "0%";
  botaoEntregar.disabled = true;

  // Reseta as cores visuais do rosto
  makeOlhoEsq.setAttribute("fill", "transparent");
  makeOlhoDir.setAttribute("fill", "transparent");
  makeBochechaEsq.setAttribute("fill", "transparent");
  makeBochechaDir.setAttribute("fill", "transparent");
  makeBoca.setAttribute("fill", "#d97b7b");

  // Reseta os círculos de resumo da mistura
  slot1.style.backgroundColor = "";
  slot1.classList.add("vazia");
  slot1.textContent = "1";
  nomeSlot1.textContent = "1ª cor";

  slot2.style.backgroundColor = "";
  slot2.classList.add("vazia");
  slot2.textContent = "2";
  nomeSlot2.textContent = "2ª cor";

  slotResultado.style.backgroundColor = "";
  slotResultado.classList.add("vazia");
  slotResultado.textContent = "?";
  nomeSlotResultado.textContent = "Resultado";

  textoInstrucao.textContent = `Arraste o pincel (${pincelSelecionado.nome}) no rosto para aplicar a 1ª cor!`;
}

// =========================================================
// ARRASTAR O PINCEL NO ROSTO (MOUSE E TOQUE NO CELULAR)
// =========================================================

function configurarEventosArrasto() {}
  zonaRosto.addEventListener("pointerdown"), (evento) => {}
    if (rodadaFinalizada) return;
    if (coresAplicadasNoRosto.length >= 2) ()
