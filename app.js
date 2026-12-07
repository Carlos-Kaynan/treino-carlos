const DAYS = ['domingo', 'segunda-feira', 'terça-feira', 'quarta-feira', 'quinta-feira', 'sexta-feira', 'sábado'];
const SHORT_DAYS = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];

const workouts = {
  1: {
    title: 'Superiores A',
    kind: 'musculacao',
    exercises: [
      ['Supino na máquina', '10–12 repetições', 'Movimento controlado; trabalha peitoral, ombros e tríceps.', 'push'],
      ['Puxada frontal na polia', '10–12 repetições', 'Puxe em direção à parte alta do peito, sem balançar o tronco.', 'pull'],
      ['Remada sentada na máquina', '10–12 repetições', 'Mantenha o tronco estável e evite puxões.', 'pull'],
      ['Elevação lateral com halteres leves', '10–12 repetições', 'Suba até uma altura confortável, sem impulso.', 'arms'],
      ['Rosca bíceps', '10–12 repetições', 'Mantenha os cotovelos próximos ao corpo.', 'arms'],
      ['Tríceps na polia', '10–12 repetições', 'Mantenha os cotovelos estáveis.', 'push'],
    ],
  },
  2: {
    title: 'Inferiores A',
    kind: 'musculacao',
    exercises: [
      ['Leg press', '10–12 repetições', 'Amplitude confortável; não tire o quadril do encosto.', 'legs'],
      ['Cadeira extensora', '10–12 repetições', 'Use carga leve e faça o movimento controlado.', 'legs'],
      ['Mesa flexora', '10–12 repetições', 'Ajuste o aparelho para alinhar os joelhos ao eixo.', 'legs'],
      ['Panturrilha na máquina', '12–15 repetições', 'Suba e desça sem impulso.', 'legs'],
    ],
  },
  3: {
    title: 'Caminhada',
    kind: 'caminhada',
    duration: '10–20 minutos',
    description: 'Comece em terreno plano e em ritmo confortável — você deve conseguir conversar. Se estiver muito sedentário, comece com 10 minutos e aumente aos poucos.',
  },
  4: {
    title: 'Superiores B',
    kind: 'musculacao',
    exercises: [
      ['Supino inclinado na máquina', '10–12 repetições', 'Ajuste banco e pegada com o professor.', 'push'],
      ['Remada com apoio no peito ou máquina', '10–12 repetições', 'Evite compensar com o tronco.', 'pull'],
      ['Puxada frontal com pegada confortável', '10–12 repetições', 'Não puxe atrás da nuca.', 'pull'],
      ['Desenvolvimento na máquina', '10–12 repetições', 'Use carga leve e amplitude sem desconforto.', 'push'],
      ['Rosca bíceps na máquina ou halteres', '10–12 repetições', 'Faça sem balançar o corpo.', 'arms'],
      ['Tríceps na polia', '10–12 repetições', 'Faça o movimento lento e controlado.', 'push'],
    ],
  },
  5: {
    title: 'Inferiores B',
    kind: 'musculacao',
    exercises: [
      ['Leg press', '10–12 repetições', 'Use carga leve e amplitude confortável.', 'legs'],
      ['Cadeira flexora', '10–12 repetições', 'Faça o movimento controlado.', 'legs'],
      ['Cadeira extensora', '10–12 repetições', 'Sem chutar ou acelerar a repetição.', 'legs'],
      ['Panturrilha na máquina', '12–15 repetições', 'Evite quicar no final do movimento.', 'legs'],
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

function demoSvg(kind) {
  const equipment = kind === 'legs'
    ? '<path class="demo-equipment" d="M17 65h15l8-24m-8 24 8 6m-2-29h14m-8-4v8"/>'
    : '<path class="demo-equipment" d="M14 68h61M62 65V29h9v39M10 28h68M17 23v10m54-10v10"/>'
  ;
  let arms = '<path class="demo-person" d="M42 41 29 51l-6-10m19 0 14 10 5-10"/>';
  let arrow = '<path class="demo-arrow" d="M19 48v-9l-5 5m5-5 5 5M61 48v-9l-5 5m5-5 5 5"/>';
  if (kind === 'pull') {
    arms = '<path class="demo-person" d="M42 41 30 29l2 14m10-2 12-12-2 14"/>';
    arrow = '<path class="demo-arrow" d="m25 28 8 8m25-8-8 8"/>';
  } else if (kind === 'push') {
    arms = '<path class="demo-person" d="M42 41 29 36l-9-1m22 6 13-5 9-1"/>';
    arrow = '<path class="demo-arrow" d="m22 35-8 0 4-5m-4 5 4 5m46-5 8 0-4-5m4 5-4 5"/>';
  } else if (kind === 'arms') {
    arms = '<path class="demo-person" d="M42 41 29 49l5-13m8 5 13 8-5-13"/>';
    arrow = '<path class="demo-arrow" d="m34 44-1-8 5 4m-5-4 5-1m12 9 1-8-5 4m5-4-5-1"/>';
  } else if (kind === 'legs') {
    arms = '<path class="demo-person" d="M42 41 29 47l-4-6m17 0 14 6 4-6"/>';
    arrow = '<path class="demo-arrow" d="M48 51v11l-4-4m4 4 4-4"/>';
  }
  return `<svg class="exercise-demo" viewBox="0 0 88 78" role="img" aria-label="Ilustração esquemática: ${kind === 'pull' ? 'puxar' : kind === 'push' ? 'empurrar' : kind === 'legs' ? 'movimento de pernas' : 'movimento dos braços'}">
    ${equipment}<circle class="demo-head" cx="42" cy="29" r="6"/>
    <path class="demo-person" d="M42 36v20m0-14-8 14m8-14 8 14m-8 0-8 14m8-14 8 14"/>
    ${arms}${arrow}
  </svg>`;
}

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
      <div class="walk-copy"><h3>Caminhada leve</h3><p class="walk-duration">${workout.duration}</p><p>${workout.description}</p></div>
    </div>`;
  } else {
    const exerciseCards = workout.exercises.map(([name, reps, cue, kind]) => `
      <article class="exercise-card">
        <div class="demo-frame">${demoSvg(kind)}</div>
        <div class="exercise-info">
          <h4 class="exercise-name">${name}</h4>
          <p class="exercise-prescription">2 séries × ${reps}</p>
          <p class="exercise-cue">${cue}</p>
        </div>
      </article>`).join('');
    body = `<div class="workout-note"><strong>Antes de começar:</strong> 5–8 min de bicicleta ou caminhada leve. Descanse 60–90 s entre as séries e escolha carga leve. Ilustrações esquemáticas: peça ao professor para demonstrar e ajustar os aparelhos.</div>
      <div class="exercise-grid">${exerciseCards}</div>`;
  }

  container.innerHTML = `<article class="workout-panel">
    <div class="workout-top">
      <div><p class="eyebrow">${dateText}</p><h3>${workout.title}</h3><p class="workout-meta">${dayStatus}${workout.kind === 'musculacao' ? ' · 2 séries por exercício' : ` · ${workout.duration}`}</p></div>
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
  navigator.serviceWorker.register('./service-worker.js?v=3').catch((error) => {
    console.error('Não foi possível preparar o site para uso offline.', error);
  });
}
