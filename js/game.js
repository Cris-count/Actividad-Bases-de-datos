/**
 * CARRERA DE CABALLOS CON CARTAS — Baraja española
 * 7 cartas boca abajo en la pista; al llegar todos a una fila se destapa y el caballo de ese palo retrocede.
 */

// ========== BARAJA ESPAÑOLA (40 cartas) ==========
const SUITS_ES = ['Oros', 'Copas', 'Espadas', 'Bastos'];
// Símbolos de la baraja española (sin iconos de baraja americana)
const SUIT_SYMBOLS = {
  'Oros': '🪙',   // moneda/oro
  'Copas': '🏆',  // copa
  'Espadas': '⚔', // espadas
  'Bastos': '🪵'  // bastón
};
const VALUES_ES = [1, 2, 3, 4, 5, 6, 7, 10, 11, 12]; // 10 = Sota, 11 = Caballo, 12 = Rey
const VALUE_LABELS = { 10: 'S', 11: 'C', 12: 'R' }; // Sota, Caballo, Rey
const GOAL = 7; // 7 filas/casillas hasta la meta
const NUM_CHECKPOINTS = 7; // 7 cartas boca abajo en la pista

// ========== MODELO DE DATOS ==========
const state = {
  deck: [],              // Mazo para sacar (33 cartas: 40 - 7 de las filas)
  horses: [],            // Caballos en carrera (2, 3 o 4 según palos)
  checkpointCards: [],   // 7 cartas boca abajo (una por fila)
  checkpointRevealed: [], // true/false por cada fila
  lastCard: null,
  finished: false,
  numHorses: 4
};

// ========== ESTRUCTURAS Y OPERADORES ==========

function getRacingSuits() {
  return SUITS_ES.slice(0, state.numHorses);
}

/** Crea el mazo completo de baraja española (40 cartas). */
function createSpanishDeck() {
  const deck = [];
  for (const suit of SUITS_ES) {
    for (const value of VALUES_ES) {
      deck.push({ suit, value });
    }
  }
  return shuffle(deck);
}

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Inicializa partida: 7 cartas para las filas, el resto es el mazo. */
function init() {
  closeWinModal();
  const fullDeck = createSpanishDeck();
  state.checkpointCards = fullDeck.splice(0, NUM_CHECKPOINTS);
  state.deck = fullDeck;
  state.horses = getRacingSuits().map(suit => ({
    suit,
    name: suit,
    position: 0
  }));
  state.checkpointRevealed = Array(NUM_CHECKPOINTS).fill(false);
  state.lastCard = null;
  state.finished = false;
  render();
}

/** Saca una carta del mazo y avanza el caballo de ese palo 1 casilla. */
function drawCard() {
  if (state.finished || state.deck.length === 0) return null;
  const card = state.deck.pop();
  state.lastCard = card;
  advanceHorse(card);
  checkCheckpoints();
  return card;
}

function advanceHorse(card) {
  const horse = state.horses.find(h => h.suit === card.suit);
  if (!horse) return;
  horse.position = Math.min(horse.position + 1, GOAL);
  if (horse.position >= GOAL) state.finished = true;
}

/** Cuando todos los caballos llegan a una fila, se destapa la carta y el palo que salga retrocede. */
function checkCheckpoints() {
  const minPos = Math.min(...state.horses.map(h => h.position));
  for (let row = 0; row < NUM_CHECKPOINTS; row++) {
    const threshold = row + 1; // fila 1, 2, ... 7
    if (state.checkpointRevealed[row]) continue;
    if (minPos < threshold) break;
    // Todos han llegado a esta fila: destapar y aplicar retroceso
    state.checkpointRevealed[row] = true;
    const card = state.checkpointCards[row];
    const horse = state.horses.find(h => h.suit === card.suit);
    if (horse) {
      horse.position = Math.max(0, horse.position - 1);
    }
  }
}

function getWinner() {
  return state.horses.find(h => h.position >= GOAL) || null;
}

/** Etiqueta de valor para mostrar (Sota, Caballo, Rey). */
function valueLabel(v) {
  return VALUE_LABELS[v] !== undefined ? VALUE_LABELS[v] : v;
}

// ========== RENDER ==========

function renderLastCard() {
  const el = document.getElementById('last-card');
  let span = el.querySelector('span');
  if (!span) {
    span = document.createElement('span');
    el.appendChild(span);
  }
  if (!state.lastCard) {
    el.classList.remove('revealed');
    span.textContent = '—';
    return;
  }
  const c = state.lastCard;
  el.classList.add('revealed');
  span.textContent = `${valueLabel(c.value)} ${SUIT_SYMBOLS[c.suit]}`;
}

/** Renderiza el tablero por secciones: 7 columnas (Fila 1-7), carta arriba de cada una y pistas debajo. */
function renderBoard() {
  const board = document.getElementById('board');
  if (!board) return;
  board.innerHTML = '';
  board.className = 'board';

  // Fila 0: Palo + celda Inicio (sin carta) + las 7 cartas (una por columna) + META
  const cardsRow = document.createElement('div');
  cardsRow.className = 'board-row board-row-cards';
  const cardPalo = document.createElement('div');
  cardPalo.className = 'board-cell board-cell-palo-header';
  cardPalo.textContent = '';
  cardsRow.appendChild(cardPalo);
  const cardInicio = document.createElement('div');
  cardInicio.className = 'board-cell board-cell-inicio';
  cardInicio.textContent = '';
  cardsRow.appendChild(cardInicio);
  state.checkpointCards.forEach((card, i) => {
    const cell = document.createElement('div');
    cell.className = 'board-cell board-cell-card';
    const div = document.createElement('div');
    div.className = 'checkpoint-card' + (state.checkpointRevealed[i] ? ' revealed' : '');
    div.setAttribute('data-row', i + 1);
    if (state.checkpointRevealed[i]) {
      div.innerHTML = `<span class="cp-value">${valueLabel(card.value)}</span><span class="cp-suit">${SUIT_SYMBOLS[card.suit]}</span>`;
    } else {
      div.innerHTML = '<span class="cp-back">?</span>';
    }
    cell.appendChild(div);
    cardsRow.appendChild(cell);
  });
  const cardMeta = document.createElement('div');
  cardMeta.className = 'board-cell board-cell-meta-label';
  cardMeta.textContent = '';
  cardsRow.appendChild(cardMeta);
  board.appendChild(cardsRow);

  // Fila 1: Palo + Inicio + Fila 1 ... Fila 7 + Avance
  const labelsRow = document.createElement('div');
  labelsRow.className = 'board-row board-row-labels';
  const paloLabel = document.createElement('div');
  paloLabel.className = 'board-cell board-cell-palo-header';
  paloLabel.textContent = 'Palo';
  labelsRow.appendChild(paloLabel);
  const inicioLabel = document.createElement('div');
  inicioLabel.className = 'board-cell board-cell-inicio-label';
  inicioLabel.textContent = 'Inicio';
  labelsRow.appendChild(inicioLabel);
  for (let i = 1; i <= 7; i++) {
    const cell = document.createElement('div');
    cell.className = 'board-cell board-cell-fila-label';
    cell.textContent = `Fila ${i}`;
    labelsRow.appendChild(cell);
  }
  const metaLabel = document.createElement('div');
  metaLabel.className = 'board-cell board-cell-meta-label';
  metaLabel.textContent = 'Avance';
  labelsRow.appendChild(metaLabel);
  board.appendChild(labelsRow);

  // Filas de caballos: Palo + Inicio (posición 0) + 7 celdas (Fila 1-7) + puntuación
  state.horses.forEach(horse => {
    const laneRow = document.createElement('div');
    laneRow.className = 'board-row board-row-lane';
    laneRow.setAttribute('role', 'row');
    const suitCell = document.createElement('div');
    suitCell.className = 'board-cell board-cell-palo';
    suitCell.textContent = `${SUIT_SYMBOLS[horse.suit]} ${horse.name}`;
    laneRow.appendChild(suitCell);
    for (let col = 0; col < 8; col++) {
      const cell = document.createElement('div');
      cell.className = 'board-cell board-cell-segment' + (col === 0 ? ' board-cell-segment-inicio' : '');
      const pos = Math.min(horse.position, 7);
      const isHere = pos === col || (pos >= 7 && col === 7);
      if (isHere) {
        const horseEl = document.createElement('span');
        horseEl.className = 'segment-horse';
        horseEl.textContent = '🏇';
        horseEl.setAttribute('aria-label', `${horse.name} en posición ${horse.position}`);
        cell.appendChild(horseEl);
      }
      laneRow.appendChild(cell);
    }
    const scoreCell = document.createElement('div');
    scoreCell.className = 'board-cell board-cell-score';
    scoreCell.textContent = `${horse.position}/${GOAL}`;
    laneRow.appendChild(scoreCell);
    board.appendChild(laneRow);
  });
}

/** Compatibilidad: mantener referencia al tablero para estilos que usen #track. */
function renderTrack() {
  renderBoard();
}

function renderControls() {
  const drawBtn = document.getElementById('btn-draw');
  const cardsLeft = document.getElementById('cards-left');
  if (cardsLeft) cardsLeft.textContent = `Cartas en mazo: ${state.deck.length}`;
  if (drawBtn) drawBtn.disabled = state.finished || state.deck.length === 0;
}

function showMessage(text, isWin = false) {
  const msg = document.getElementById('message');
  if (msg) {
    msg.textContent = text;
    msg.classList.toggle('win', isWin);
  }
}

/** Muestra la pestaña de victoria con trofeo y caballo ganador. */
function showWinModal(winner) {
  const winModal = document.getElementById('win-modal');
  const winHorse = document.getElementById('win-horse');
  if (winModal && winHorse) {
    winHorse.textContent = `${SUIT_SYMBOLS[winner.suit]} ${winner.name}`;
    winModal.classList.add('is-open');
    winModal.setAttribute('aria-hidden', 'false');
  }
}

function closeWinModal() {
  const winModal = document.getElementById('win-modal');
  if (winModal) {
    winModal.classList.remove('is-open');
    winModal.setAttribute('aria-hidden', 'true');
  }
}

function render() {
  renderLastCard();
  renderBoard();
  renderControls();
  const winner = getWinner();
  if (winner) {
    showMessage(`¡Ganador: ${SUIT_SYMBOLS[winner.suit]} ${winner.name}!`, true);
    showWinModal(winner);
  } else if (state.deck.length === 0 && !state.finished) {
    const lead = state.horses.reduce((a, b) => (b.position > a.position ? b : a), state.horses[0]);
    showMessage(`Mazo agotado. Líder: ${SUIT_SYMBOLS[lead.suit]} ${lead.name} con ${lead.position}.`);
  } else {
    showMessage('');
  }
}

// ========== EVENTOS ==========

document.getElementById('btn-draw').addEventListener('click', () => {
  drawCard();
  render();
});

document.getElementById('btn-restart').addEventListener('click', () => {
  closeWinModal();
  init();
});

document.querySelectorAll('.horse-count-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const n = parseInt(btn.dataset.horses, 10);
    if (n < 2 || n > 4) return;
    state.numHorses = n;
    document.querySelectorAll('.horse-count-btn').forEach(b => {
      b.classList.toggle('active', parseInt(b.dataset.horses, 10) === n);
      b.setAttribute('aria-pressed', b.classList.contains('active'));
    });
    init();
  });
});

const modal = document.getElementById('rules-modal');
const btnRules = document.getElementById('btn-rules');
const btnClose = document.getElementById('rules-close');
const backdrop = document.getElementById('rules-backdrop');

function openRules() {
  if (modal) modal.classList.add('is-open');
  if (modal) modal.setAttribute('aria-hidden', 'false');
}

function closeRules() {
  if (modal) modal.classList.remove('is-open');
  if (modal) modal.setAttribute('aria-hidden', 'true');
}

if (btnRules) btnRules.addEventListener('click', openRules);
if (btnClose) btnClose.addEventListener('click', closeRules);
if (backdrop) backdrop.addEventListener('click', closeRules);

const winCloseBtn = document.getElementById('win-close');
const winBackdrop = document.getElementById('win-backdrop');
if (winCloseBtn) winCloseBtn.addEventListener('click', () => { closeWinModal(); init(); });
if (winBackdrop) winBackdrop.addEventListener('click', () => { closeWinModal(); init(); });

init();
