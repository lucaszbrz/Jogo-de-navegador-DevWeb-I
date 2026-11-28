const simbolos = ["🍎", "🍌", "🍇", "🍓", "🍍", "🥝", "🍉", "🍒"];
const CHAVE_RECORDE = "memoria-recorde";

const tabuleiro = document.querySelector("#tabuleiro");
const placarJogadas = document.querySelector("#jogadas");
const placarRecorde = document.querySelector("#recorde");
const mensagem = document.querySelector("#mensagem");
const botaoReiniciar = document.querySelector("#reiniciar");

// Estado do jogo (é zerado em iniciarJogo)
const estado = {
  primeira: null,     // primeira carta virada na jogada
  bloqueado: false,   // true enquanto duas cartas diferentes estão à mostra
  jogadas: 0,
  pares: 0,
  recorde: null,      // menor número de jogadas já feito
  temporizador: null  // guarda o setTimeout para poder cancelar ao reiniciar
};

function lerRecorde() {
  try {
    return Number(localStorage.getItem(CHAVE_RECORDE)) || null;
  } catch (erro) {
    return null; // navegador sem acesso ao localStorage
  }
}

function salvarRecorde(jogadas) {
  try {
    localStorage.setItem(CHAVE_RECORDE, jogadas);
  } catch (erro) {
    // sem localStorage: o recorde vale só até fechar a página
  }
}

function embaralhar(lista) {
  for (let i = lista.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [lista[i], lista[j]] = [lista[j], lista[i]];
  }
  return lista;
}

function criarCarta(simbolo) {
  const carta = document.createElement("button");
  carta.type = "button";
  carta.className = "carta";
  carta.dataset.simbolo = simbolo;
  carta.textContent = "?";
  carta.setAttribute("aria-label", "Carta escondida");
  carta.addEventListener("click", cliqueNaCarta);
  return carta;
}

function mostrar(carta) {
  carta.classList.add("virada");
  carta.textContent = carta.dataset.simbolo;
  carta.setAttribute("aria-label", "Carta " + carta.dataset.simbolo);
}

function esconder(carta) {
  carta.classList.remove("virada");
  carta.textContent = "?";
  carta.setAttribute("aria-label", "Carta escondida");
}

function cliqueNaCarta(evento) {
  const carta = evento.currentTarget;
  if (estado.bloqueado || carta === estado.primeira || carta.classList.contains("par")) {
    return;
  }
  mostrar(carta);

  if (estado.primeira === null) {
    estado.primeira = carta;
    return;
  }

  estado.jogadas++;
  atualizarPlacar();
  verificarPar(estado.primeira, carta);
}

function verificarPar(a, b) {
  if (a.dataset.simbolo === b.dataset.simbolo) {
    a.classList.add("par");
    b.classList.add("par");
    estado.pares++;
    estado.primeira = null;
    if (estado.pares === simbolos.length) {
      fimDeJogo();
    }
  } else {
    estado.bloqueado = true;
    estado.temporizador = setTimeout(function () {
      esconder(a);
      esconder(b);
      estado.primeira = null;
      estado.bloqueado = false;
    }, 800);
  }
}

function atualizarPlacar() {
  placarJogadas.textContent = estado.jogadas;
  placarRecorde.textContent = estado.recorde === null ? "-" : estado.recorde;
}

function fimDeJogo() {
  let texto = "Você venceu em " + estado.jogadas + " jogadas!";
  if (estado.recorde === null || estado.jogadas < estado.recorde) {
    estado.recorde = estado.jogadas;
    salvarRecorde(estado.jogadas);
    texto += " Novo recorde!";
  }
  mensagem.textContent = texto;
  mensagem.classList.add("vitoria");
  atualizarPlacar();
}

// Começa uma partida nova sem recarregar a página
function iniciarJogo() {
  clearTimeout(estado.temporizador);
  estado.primeira = null;
  estado.bloqueado = false;
  estado.jogadas = 0;
  estado.pares = 0;
  estado.recorde = lerRecorde();

  tabuleiro.textContent = "";
  mensagem.textContent = "";
  mensagem.classList.remove("vitoria");

  const cartas = embaralhar([...simbolos, ...simbolos]);
  for (const simbolo of cartas) {
    tabuleiro.appendChild(criarCarta(simbolo));
  }
  atualizarPlacar();
}

botaoReiniciar.addEventListener("click", iniciarJogo);
iniciarJogo();
