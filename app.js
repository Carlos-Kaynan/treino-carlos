const DAYS = ['domingo', 'segunda-feira', 'terça-feira', 'quarta-feira', 'quinta-feira', 'sexta-feira', 'sábado'];
const SHORT_DAYS = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];

const workouts = {
  1: {
    title: 'Superiores A',
    kind: 'musculacao',
    focus: ['Peito', 'costas', 'ombros', 'bíceps', 'tríceps'],
    exercises: [
      ['Supino na máquina', '10–12 repetições', 'Empurre as alças para a frente e volte devagar; mantenha as costas apoiadas.', 'machine-press'],
      ['Puxada frontal na polia', '10–12 repetições', 'Puxe a barra à frente até a parte alta do peito; não balance o tronco.', 'lat-pulldown'],
      ['Remada sentada na máquina', '10–12 repetições', 'Puxe as alças até perto do abdômen, mantendo o tronco estável.', 'seated-row'],
      ['Elevação lateral com halteres leves', '10–12 repetições', 'Eleve os braços para os lados até uma altura confortável; não use impulso.', 'lateral-raise'],
      ['Rosca bíceps', '10–12 repetições', 'Dobre os cotovelos sem afastá-los do corpo; desça os halteres devagar.', 'biceps-curl'],
      ['Tríceps na polia', '10–12 repetições', 'Estenda os cotovelos para baixo sem mexer os braços junto ao tronco.', 'triceps-pushdown'],
    ],
  },
  2: {
    title: 'Inferiores A',
    kind: 'musculacao',
    focus: ['Quadríceps', 'posterior das coxas', 'glúteos', 'panturrilhas'],
    exercises: [
      ['Leg press', '10–12 repetições', 'Empurre a plataforma sem travar os joelhos; desça só até onde o quadril fica apoiado.', 'leg-press'],
      ['Cadeira extensora', '10–12 repetições', 'Estenda os joelhos devagar e volte sem deixar o peso cair.', 'leg-extension'],
      ['Mesa flexora', '10–12 repetições', 'Dobre os joelhos para trazer o apoio em direção aos glúteos.', 'leg-curl'],
      ['Panturrilha na máquina', '12–15 repetições', 'Suba nos dedos dos pés e desça até alongar, sem quicar.', 'calf-raise'],
    ],
  },
  3: {
    title: 'Caminhada',
    kind: 'caminhada',
    focus: ['Condicionamento cardiovascular', 'pernas'],
    duration: '10–20 minutos',
    description: 'Comece em terreno plano e em ritmo confortável — você deve conseguir conversar. Se estiver muito sedentário, comece com 10 minutos e aumente aos poucos.',
  },
  4: {
    title: 'Superiores B',
    kind: 'musculacao',
    focus: ['Peito', 'costas', 'ombros', 'bíceps', 'tríceps'],
    exercises: [
      ['Supino inclinado na máquina', '10–12 repetições', 'Empurre as alças para a frente sem arquear as costas; peça ajuda para ajustar o banco.', 'incline-press'],
      ['Remada com apoio no peito ou máquina', '10–12 repetições', 'Puxe as alças para trás sem tirar o peito do apoio.', 'chest-supported-row'],
      ['Puxada frontal com pegada confortável', '10–12 repetições', 'Traga a barra à frente até o peito; nunca puxe atrás da nuca.', 'lat-pulldown'],
      ['Desenvolvimento na máquina', '10–12 repetições', 'Empurre as alças para cima só até onde não houver desconforto.', 'shoulder-press'],
      ['Rosca bíceps na máquina ou halteres', '10–12 repetições', 'Dobre os cotovelos sem balançar o corpo; volte devagar.', 'biceps-curl'],
      ['Tríceps na polia', '10–12 repetições', 'Estenda os cotovelos para baixo mantendo-os perto do corpo.', 'triceps-pushdown'],
    ],
  },
  5: {
    title: 'Inferiores B',
    kind: 'musculacao',
    focus: ['Quadríceps', 'posterior das coxas', 'glúteos', 'panturrilhas'],
    exercises: [
      ['Leg press', '10–12 repetições', 'Use carga leve; empurre sem travar os joelhos e mantenha o quadril apoiado.', 'leg-press'],
      ['Cadeira flexora', '10–12 repetições', 'Dobre os joelhos contra o apoio e volte devagar, sem soltar o peso.', 'leg-curl'],
      ['Cadeira extensora', '10–12 repetições', 'Estenda os joelhos com controle, sem chutar ou acelerar.', 'leg-extension'],
      ['Panturrilha na máquina', '12–15 repetições', 'Suba e desça os calcanhares com controle, sem quicar.', 'calf-raise'],
    ],
  },
};

const STORAGE_KEY = 'meu-treino.progress.v1';
const storageError = document.querySelector('#storage-error');
let localProgress = {};
let storageReady = true;
let selectedDate = startOfDay(new Date());
let weekOffset = 0;
let historyOffset = 0;

function startOfDay(date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function dateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function addDays(date, amount) {
  const result = new Date(date);
  result.setDate(result.getDate() + amount);
  return result;
}

function mondayOf(date) {
  const result = startOfDay(date);
  const dayFromMonday = (result.getDay() + 6) % 7;
  result.setDate(result.getDate() - dayFromMonday);
  return result;
}

function readableDate(date, options = { day: 'numeric', month: 'long' }) {
  return new Intl.DateTimeFormat('pt-BR', options).format(date);
}

function getProgress() {
  return localProgress;
}

document.querySelector('#previous-week').addEventListener('click', () => {
  weekOffset -= 1;
  selectedDate = addDays(selectedDate, -7);
  renderApp();
});

document.querySelector('#previous-month').addEventListener('click', () => {
  historyOffset -= 1;
  renderHistory(startOfDay(new Date()));
});

document.querySelector('#next-month').addEventListener('click', () => {
  historyOffset += 1;
  renderHistory(startOfDay(new Date()));
});

document.querySelector('#next-week').addEventListener('click', () => {
  weekOffset += 1;
  selectedDate = addDays(selectedDate, 7);
  renderApp();
});

document.querySelector('#this-week').addEventListener('click', () => {
  selectedDate = startOfDay(new Date());
  weekOffset = 0;
  renderApp();
});

function workoutFor(date) {
  return workouts[date.getDay()] ?? null;
}

function renderApp() {
  const today = startOfDay(new Date());
  document.querySelector('#today-label').textContent = readableDate(today, { weekday: 'long', day: 'numeric', month: 'long' }).toUpperCase();
  renderStats();
  renderWeek(today);
  renderSelectedDay(today);
  renderHistory(today);
}

function renderStats() {
  const progress = getProgress();
  const entries = Object.values(progress);
  document.querySelector('#completed-count').textContent = entries.filter((entry) => entry.status === 'done' && entry.kind === 'musculacao').length;
  document.querySelector('#walk-count').textContent = entries.filter((entry) => entry.status === 'done' && entry.kind === 'caminhada').length;
  document.querySelector('#missed-count').textContent = entries.filter((entry) => entry.status === 'missed').length;
}

function statusMarkup(entry) {
  if (entry?.status === 'done') return '<span class="day-status status-done">Feito</span>';
  if (entry?.status === 'missed') return '<span class="day-status status-missed">Falta</span>';
  return '<span class="day-status status-pending">&nbsp;</span>';
}

function renderWeek(today) {
  const firstDay = addDays(mondayOf(today), weekOffset * 7);
  const lastDay = addDays(firstDay, 6);
  document.querySelector('#week-range').textContent =
    `${readableDate(firstDay, { day: 'numeric', month: 'long' })} – ${readableDate(lastDay, { day: 'numeric', month: 'long', year: 'numeric' })}`;
  const progress = getProgress();
  const strip = document.querySelector('#week-strip');
  strip.innerHTML = '';
  for (let offset = 0; offset < 7; offset += 1) {
    const date = addDays(firstDay, offset);
    const key = dateKey(date);
    const entry = progress[key];
    const workout = workoutFor(date);
    const button = document.createElement('button');
    button.type = 'button';
    button.className = `week-day${dateKey(date) === dateKey(selectedDate) ? ' selected' : ''}${dateKey(date) === dateKey(today) ? ' today' : ''}`;
    button.setAttribute('aria-label', `${DAYS[date.getDay()]}, ${readableDate(date)}${entry?.status === 'done' ? ', feito' : entry?.status === 'missed' ? ', falta registrada' : ''}`);
    button.innerHTML = `
      <span class="day-name">${SHORT_DAYS[date.getDay()]}</span>
      <span class="day-number">${date.getDate()}</span>
      <span class="day-label">${workout ? workout.title : 'Descanso'}</span>
      ${workout ? statusMarkup(entry) : '<span class="day-status status-rest">Pausa</span>'}`;
    button.addEventListener('click', () => {
      selectedDate = date;
      renderApp();
      document.querySelector('#selected-day-section').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    strip.append(button);
  }
}

const demoSvg = window.TreinoExercicios.diagram;
const imageSearchUrl = window.TreinoExercicios.imageSearchUrl;

function actionsMarkup(entry, workout, date) {
  if (!workout) return '';
  const isDone = entry?.status === 'done';
  const isMissed = entry?.status === 'missed';
  return `<div class="workout-actions">
    <button class="action-button mark-done${isDone ? ' is-active' : ''}" type="button" data-status="done" aria-pressed="${isDone}">${isDone ? '✓ Treino feito' : '✓ Marcar como feito'}</button>
    <button class="action-button mark-missed${isMissed ? ' is-active' : ''}" type="button" data-status="missed" aria-pressed="${isMissed}">${isMissed ? 'Falta registrada' : 'Registrar falta'}</button>
    ${entry ? '<button class="action-button" type="button" data-status="clear">Desfazer</button>' : ''}
  </div>`;
}

function renderSelectedDay(today) {
  const date = startOfDay(selectedDate);
  const workout = workoutFor(date);
  const entry = getProgress()[dateKey(date)];
  const dateText = readableDate(date, { weekday: 'long', day: 'numeric', month: 'long' });
  const container = document.querySelector('#selected-day-content');

  if (!workout) {
    container.innerHTML = `<article class="rest-panel">
      <span class="rest-icon" aria-hidden="true">☼</span>
      <div><p class="eyebrow">${dateText}</p><h3>Dia de descanso</h3><p>Descanse e siga com suas atividades habituais. Não precisa compensar sessões perdidas.</p></div>
    </article>`;
    return;
  }

  const dateIsFuture = date > today;
  const dayStatus = entry?.status === 'done' ? 'Treino registrado' : entry?.status === 'missed' ? 'Falta registrada' : dateIsFuture ? 'Planejado' : 'Ainda sem registro';
  const actions = actionsMarkup(entry, workout, date);
  let body;
  if (workout.kind === 'caminhada') {
    body = `<div class="walk-panel">
      <div class="walk-visual" aria-hidden="true"><svg viewBox="0 0 72 72" fill="none">
        <circle cx="38" cy="13" r="6" fill="#bd916f"/>
        <path d="m36 23-8 18 13 7 6-14" stroke="#536d59" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="m31 29 12 6 10-7m-23 13-10 9" stroke="#536d59" stroke-width="5" stroke-linecap="round"/>
        <g class="walk-leg-a"><path d="m41 48-7 11 8 7" stroke="#536d59" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></g>
        <g class="walk-leg-b"><path d="m41 48 10 9-1 8" stroke="#536d59" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></g>
        <path d="M12 66h48" stroke="#c3cdbf" stroke-width="2" stroke-linecap="round"/>
      </svg></div>
      <div class="walk-copy"><h3>Caminhada leve</h3><p class="workout-focus"><strong>Foco:</strong> ${workout.focus.join(', ')}</p><p class="walk-duration">${workout.duration}</p><p>${workout.description}</p></div>
    </div>`;
  } else {
    const exerciseCards = workout.exercises.map(([name, reps, cue, demo]) => `
      <article class="exercise-card">
        <div class="demo-frame">${demoSvg(demo)}</div>
        <div class="exercise-info">
          <h4 class="exercise-name">${name}</h4>
          <p class="exercise-prescription">2 séries × ${reps}</p>
          <p class="exercise-cue">${cue}</p>
          <a class="image-search-button" href="${imageSearchUrl(name)}" target="_blank" rel="noopener noreferrer" aria-label="Ver imagens de exemplo de ${name}">Ver imagens de exemplo ↗</a>
        </div>
      </article>`).join('');
    body = `<div class="workout-note"><strong>Antes de começar:</strong> 5–8 min de bicicleta ou caminhada leve. Descanse 60–90 s entre as séries e escolha carga leve. As animações são simplificadas; os botões abrem buscas externas por imagens/GIFs. Confira o aparelho e a postura com o professor.</div>
      <div class="exercise-grid">${exerciseCards}</div>`;
  }

  container.innerHTML = `<article class="workout-panel">
    <div class="workout-top">
      <div><p class="eyebrow">${dateText}</p><h3>${workout.title}</h3><p class="workout-focus"><strong>Regiões trabalhadas:</strong> ${workout.focus.join(', ')}</p><p class="workout-meta">${dayStatus}${workout.kind === 'musculacao' ? ' · 2 séries por exercício' : ` · ${workout.duration}`}</p></div>
      ${actions}
    </div>
    ${body}
  </article>`;
  container.querySelectorAll('[data-status]').forEach((button) => {
    button.addEventListener('click', () => {
      button.disabled = true;
      updateDayStatus(date, workout, button.dataset.status);
      button.disabled = false;
    });
  });
}

function updateDayStatus(date, workout, status) {
  if (!storageReady) return;
  const key = dateKey(date);
  const progress = { ...getProgress() };
  storageError.classList.add('hidden');
  if (status === 'clear') {
    delete progress[key];
  } else {
    progress[key] = { status, kind: workout.kind, updatedAt: new Date().toISOString() };
  }

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    localProgress = progress;
    renderApp();
  } catch (error) {
    storageError.textContent = `Não foi possível salvar neste aparelho: ${error instanceof Error ? error.message : 'erro desconhecido'}`;
    storageError.classList.remove('hidden');
  }
}

function renderHistory(today) {
  const calendar = document.querySelector('#history-calendar');
  const progress = getProgress();
  const first = new Date(today.getFullYear(), today.getMonth() + historyOffset, 1);
  const daysInMonth = new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate();
  const leading = (first.getDay() + 6) % 7;
  document.querySelector('#history-month').textContent = readableDate(first, { month: 'long', year: 'numeric' });
  calendar.innerHTML = '';
  for (const dayName of ['S', 'T', 'Q', 'Q', 'S', 'S', 'D']) {
    const label = document.createElement('span');
    label.className = 'calendar-weekday';
    label.textContent = dayName;
    calendar.append(label);
  }
  for (let index = 0; index < leading; index += 1) {
    const blank = document.createElement('span');
    blank.className = 'calendar-day no-date';
    calendar.append(blank);
  }
  for (let day = 1; day <= daysInMonth; day += 1) {
    const date = new Date(first.getFullYear(), first.getMonth(), day);
    const entry = progress[dateKey(date)];
    const cell = document.createElement('span');
    cell.className = `calendar-day${dateKey(date) === dateKey(today) ? ' is-today' : ''}${entry?.status === 'done' ? ' is-done' : ''}${entry?.status === 'missed' ? ' is-missed' : ''}`;
    cell.textContent = day;
    cell.title = entry?.status === 'done' ? 'Treino feito' : entry?.status === 'missed' ? 'Falta registrada' : '';
    calendar.append(cell);
  }
}

try {
  const savedProgress = localStorage.getItem(STORAGE_KEY);
  if (savedProgress) {
    const parsedProgress = JSON.parse(savedProgress);
    if (!parsedProgress || typeof parsedProgress !== 'object' || Array.isArray(parsedProgress)) {
      throw new Error('Os dados salvos não estão no formato esperado.');
    }
    localProgress = parsedProgress;
  }
} catch (error) {
  storageReady = false;
  storageError.textContent = `Não foi possível carregar o histórico salvo: ${error instanceof Error ? error.message : 'erro desconhecido'}`;
  storageError.classList.remove('hidden');
}

renderApp();

if ('serviceWorker' in navigator && /^https?:$/.test(window.location.protocol)) {
  navigator.serviceWorker.register('./service-worker.js?v=6').catch((error) => {
    console.error('Não foi possível preparar o site para uso offline.', error);
  });
}
