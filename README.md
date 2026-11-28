# Jogo da Memória — DevWeb I

Jogo da memória desenvolvido para navegador utilizando **JavaScript puro**, **HTML5** e **CSS3**. O objetivo é encontrar todos os **8 pares** no menor número de jogadas possível para bater o seu próprio recorde.

Projeto desenvolvido como parte da **Avaliação C3** da disciplina de **Desenvolvimento Web I**.

**Jogo publicado:** https://lucaszbrz.github.io/Jogo-de-navegador-DevWeb-I/

---

## Como Jogar

1. Clique em duas cartas para virá-las (ou use `Tab` e `Enter`/`Espaço` no teclado).
2. Se as cartas forem iguais, o par fica **verde** e permanece aberto.
3. Se forem diferentes, elas se escondem de novo depois de menos de um segundo.
4. Encontre os **8 pares** com o menor número de jogadas.
5. Ao terminar, a tela mostra o total de jogadas. Se for o seu melhor resultado, aparece **Novo recorde!**
6. Clique em **Novo jogo** para recomeçar sem recarregar a página.

O recorde (menor número de jogadas) fica salvo no próprio navegador.

---

## Tecnologias Utilizadas

* **HTML5:** Estruturação semântica da página, instruções, placar, tabuleiro e botão de reinício.
* **CSS3:** Layout em grade (*Grid*), estados visuais das cartas (virada e par encontrado), transições, foco visível por teclado e respeito à preferência de movimento reduzido do sistema.
* **JavaScript (Vanilla):** Embaralhamento, controle de estado das jogadas, verificação de pares, reinício de partida, registro de recorde e atualização da tela pelo DOM.
* **Google Fonts:** fonte *Fredoka* para a interface.

---

## Estrutura do Repositório

```
├── index.html
├── css/
│   └── estilo.css
├── js/
│   └── jogo.js
└── README.md
```

---

## Status do Projeto

**Versão atual:** Versão final (terceiro commit)

O jogo está completo: tem instruções na tela, regras claras, contador de jogadas, recorde, fim de partida com vitória e reinício sem recarregar a página.

Possíveis melhorias futuras:

* **Níveis de dificuldade:** tabuleiros maiores com mais pares.
* **Cronômetro:** registrar também o tempo de cada partida.
* **Animação de virada:** efeito 3D de giro da carta.

---

## Evolução do Projeto

### Comparativo entre os três commits

| Aspecto | Commit 1: Tabuleiro | Commit 2: Lógica do jogo | Commit 3: Versão final |
|---|---|---|---|
| Jogabilidade | Cartas viram e desviram livremente, sem regras | Vira duas cartas por jogada; pares ficam abertos e erros se escondem | Igual ao commit 2, com partidas repetidas |
| Estado do jogo | Não existe | Objeto `estado` com `primeira`, `bloqueado`, `jogadas` e `pares` | `estado` ganha `recorde` e `temporizador` e é zerado a cada partida |
| Reinício | Só recarregando a página (F5) | Só recarregando a página (F5) | Botão **Novo jogo** chama `iniciarJogo()` |
| Pontuação | Não existe | Contador de jogadas | Contador de jogadas e recorde salvo no `localStorage` |
| Fim de partida | Não existe | Mensagem de vitória | Mensagem de vitória e aviso de novo recorde |
| Instruções na tela | Não existe | Não existe | Seção "Como jogar" na página |
| Acessibilidade | Cartas já são `<button>` | Cartas já são `<button>` | `aria-label` nas cartas, foco visível e `prefers-reduced-motion` |
| Visual | Cores básicas e fonte do sistema | Cor verde para o par | Fonte Fredoka, transições e layout final |

### Do primeiro para o segundo commit

* `js/jogo.js`: criação do objeto `estado`, `cliqueNaCarta()` com bloqueio de cliques inválidos, `verificarPar()` com `setTimeout` de 800 ms, `mostrar()` e `esconder()`.
* `index.html`: contador de jogadas (`#jogadas`) e área de mensagem (`#mensagem`).
* `css/estilo.css`: estilo da carta pareada (`.par`) e da mensagem.

### Do segundo para o terceiro commit

* **`js/jogo.js`**
  * `iniciarJogo()` zera o objeto `estado`, limpa o tabuleiro e gera um novo embaralhamento. Ela roda ao abrir a página e ao clicar em **Novo jogo**, substituindo a chamada direta de `montarTabuleiro()`.
  * `clearTimeout()` no reinício cancela um `setTimeout` pendente, que poderia desvirar cartas da partida nova.
  * `lerRecorde()` e `salvarRecorde()` usam `localStorage` dentro de `try/catch`, para o jogo continuar funcionando em navegadores sem acesso ao armazenamento.
  * `fimDeJogo()` compara as jogadas com o recorde e atualiza o placar.
  * `aria-label` de cada carta é atualizado em `mostrar()` e `esconder()`.
* **`index.html`**
  * Seção de instruções, placar com recorde, botão `#reiniciar` e fonte *Fredoka* (Google Fonts).
* **`css/estilo.css`**
  * Estilo das instruções, do placar e do botão; transições e efeito de hover nas cartas.
  * `:focus-visible` para navegação por teclado e `prefers-reduced-motion` para desativar transições.
* **`README.md`**
  * Descrição do jogo, como jogar, estrutura, evolução e declaração de uso de IA.

### Decisões técnicas

* **Bloqueio durante o erro:** enquanto duas cartas diferentes estão à mostra, `estado.bloqueado` impede que o jogador vire uma terceira carta.
* **Comparação por `dataset`:** o símbolo de cada carta fica em `data-simbolo`, o que separa a lógica de comparação do texto exibido na tela.
* **Reinício por código:** a partida é zerada recriando as cartas e redefinindo o `estado`, sem depender de F5.
* **Funções com uma responsabilidade:** cada função faz uma única tarefa (embaralhar, criar, mostrar, esconder, verificar, reiniciar), o que facilita testar e evoluir o código.
* **Eventos sem `onclick` no HTML:** toda interação é ligada com `addEventListener` no JavaScript.

---

## Como Executar

1. Clone este repositório:
   ```bash
   git clone https://github.com/lucaszbrz/Jogo-de-navegador-DevWeb-I.git
   ```
2. Abra o arquivo `index.html` diretamente no seu navegador de preferência (ou utilize a extensão *Live Server* no VS Code).

---

## Uso de Inteligência Artificial

Em conformidade com as boas práticas acadêmicas, ferramentas de Inteligência Artificial foram utilizadas como apoio técnico neste projeto para:

* **Base do código:** geração da estrutura inicial do jogo (HTML, CSS e JavaScript) nas três versões, que depois foi revisada e testada.
* **Interface e acessibilidade:** sugestões de estilo, foco visível, atributos `ARIA` e respeito à preferência de movimento reduzido.
* **Versionamento com Git:** Auxílio nos comandos de inicialização, organização e envio dos arquivos para o repositório remoto, além das mensagens de commit.
* **Boas práticas de repositório:** Estruturação da organização do projeto e da apresentação no GitHub.
* **Documentação Técnica (`README.md`):** Revisão textual e estruturação da descrição do projeto para garantir maior clareza, objetividade e conformidade técnica.
* **Renderização dos símbolos:** Orientação sobre formas mais leves e escaláveis de exibir os símbolos das cartas na tela, como caracteres Unicode/emojis, evitando a dependência de arquivos de imagem.
