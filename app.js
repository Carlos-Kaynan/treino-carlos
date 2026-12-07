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

const exerciseDemos = {
  'machine-press': {
    label: 'Supino na máquina',
    equipment: '<path class="demo-equipment" d="M43 112h146M91 104V74h10v30m0-23h32m35 23V49h10v55M57 47h112M60 42v10m104-10v10m-43 13h20"/>',
    body: '<circle cx="104" cy="37" r="9"/><path d="M104 47v35m0 0 17 8v14m-17-22-12 9v13"/>',
    start: '<path d="m101 54 12 5 17 1"/>',
    end: '<path d="m101 54 15 0 22 0"/>',
    arrow: 'M117 66h24',
  },
  'lat-pulldown': {
    label: 'Puxada frontal na polia',
    equipment: '<path class="demo-equipment" d="M48 112h144M72 104V68h11v36m76 0V25h11v79M60 23h106m-92 0v7m78-7v7M113 25v10m-30 0h60"/>',
    body: '<circle cx="112" cy="53" r="9"/><path d="M112 63v24m0 0-12 17m12-17 14 17"/>',
    start: '<path d="m104 68-10-25 2-27m24 52 10-25-2-27"/>',
    end: '<path d="m104 68-13-7-8-1m29 8 13-7 8-1"/>',
    arrow: 'M96 27v25',
  },
  'seated-row': {
    label: 'Remada sentada na máquina',
    equipment: '<path class="demo-equipment" d="M44 112h150M64 104V74h12v30m86-60v60m-34-1v-5m-16-5h36m-38-4h39m-70 2h24m-30-3h30"/>',
    body: '<circle cx="112" cy="52" r="9"/><path d="M112 62v23m0 0 18 5v13m-18-18-15 8v10"/>',
    start: '<path d="m104 67-10 5-17-2m35-3 10 5 17-2"/>',
    end: '<path d="m104 67-14 4 3 10m35-14 14 4-3 10"/>',
    arrow: 'M77 67h26',
  },
  'lateral-raise': {
    label: 'Elevação lateral com halteres',
    equipment: '<path class="demo-equipment" d="M48 113h128"/>',
    body: '<circle cx="112" cy="32" r="9"/><path d="M112 42v36m0 0-13 27m13-27 14 27"/>',
    start: '<path d="m104 49-9 17-1 18m26-35 9 17 1 18"/>',
    end: '<path d="m104 49-19 1-22-1m42 0 19 1 22-1M60 46v8m5-8v8m74-8v8m5-8v8"/>',
    arrow: 'M69 77 91 56',
  },
  'biceps-curl': {
    label: 'Rosca bíceps',
    equipment: '<path class="demo-equipment" d="M48 113h128"/>',
    body: '<circle cx="112" cy="32" r="9"/><path d="M112 42v36m0 0-13 27m13-27 14 27"/>',
    start: '<path d="m104 49-12 15 1 25m26-40 12 15-1 25"/>',
    end: '<path d="m104 49-12 15 9-20m17 5 12 15-9-20M89 39h5m29 0h5"/>',
    arrow: 'M95 81V57',
  },
  'triceps-pushdown': {
    label: 'Tríceps na polia',
    equipment: '<path class="demo-equipment" d="M61 112h113M149 107V23h10m-44 0h48m-31 0v9m-19 0h38"/>',
    body: '<circle cx="105" cy="44" r="9"/><path d="M105 54v37m0 0-13 15m13-15 14 15"/>',
    start: '<path d="m97 61-12 8 3 15m25-23 12 8-3 15"/>',
    end: '<path d="m97 61-4 17 1 17m11-34 4 17-1 17"/>',
    arrow: 'M126 73v23',
  },
  'leg-press': {
    label: 'Leg press',
    equipment: '<path class="demo-equipment" d="M42 112h150m15-77-37 77m28-81 17 7m-50 74-8-20m-51-1h43m-47-5h47"/>',
    body: '<circle cx="76" cy="61" r="9"/><path d="M85 65 104 79m0 0 19 4"/>',
    start: '<path d="m101 76 18 2 16-21 25-13m-29 13 8-7"/>',
    end: '<path d="m101 76 22 5 26-21 26-18m-26 18 7-8"/>',
    arrow: 'M151 64l20-13',
  },
  'leg-extension': {
    label: 'Cadeira extensora',
    equipment: '<path class="demo-equipment" d="M51 112h133m-90-8V72h12v32m-10-29h42m-5-3v7m23 24V91h10v13m-10-9h-12"/>',
    body: '<circle cx="99" cy="48" r="9"/><path d="M99 58v29m0 0 18 5v12m-18-17-14 8v9"/>',
    start: '<path d="m99 66 19 5 2 18 13 5"/>',
    end: '<path d="m99 66 19 5 18-3 17 1"/>',
    arrow: 'M126 88l21-4',
  },
  'leg-curl': {
    label: 'Mesa ou cadeira flexora',
    equipment: '<path class="demo-equipment" d="M44 112h153m-10-8V64h10v40m-23-44v48m-80-48h93m-95-4v9"/>',
    body: '<circle cx="75" cy="55" r="9"/><path d="M84 60h48m-48 0 8 14m40-14 9 14"/>',
    start: '<path d="m132 60 18 8 8 20"/>',
    end: '<path d="m132 60 18 8 3-19"/>',
    arrow: 'M160 79l-3-20',
  },
  'calf-raise': {
    label: 'Panturrilha na máquina',
    equipment: '<path class="demo-equipment" d="M51 112h132m-25-4V29h11v79m-58 0V38h10v70m-17-74h73m-69-5v10m64-10v10m-48 31h48"/>',
    body: '<circle cx="105" cy="43" r="9"/><path d="M105 53v29m0 0-10 24m10-24 13 24"/>',
    start: '<path d="m95 106 11 2m12-2 12 2"/>',
    end: '<path d="m95 106 11-7m12 7 12-7"/>',
    arrow: 'M138 107v-16',
  },
  'incline-press': {
    label: 'Supino inclinado na máquina',
    equipment: '<path class="demo-equipment" d="M48 112h145m-115-9 35-36 11 8-28 37m55 0V46h10v66M81 63h82m-78-5v10m74-10v10"/>',
    body: '<circle cx="103" cy="46" r="9"/><path d="m109 54 15 18m0 0 8 31m-8-31 20 25"/>',
    start: '<path d="m111 58-17 3-12-4m34 15 15-7 15-8"/>',
    end: '<path d="m111 58 13 5 17-7m-17 7 13 8 15-8"/>',
    arrow: 'M92 57l23 5',
  },
  'chest-supported-row': {
    label: 'Remada com apoio no peito',
    equipment: '<path class="demo-equipment" d="M43 112h154m-11-3-20-42 9-5 26 47m-98-47h67m-84-5v10m78-10v10m-49 43v-7"/>',
    body: '<circle cx="85" cy="45" r="9"/><path d="m93 51 24 12 18 7m-37-4 7 37m30-30 7 30"/>',
    start: '<path d="m101 62-4 16 11 9m18-17 6 17 13 2"/>',
    end: '<path d="m101 62-12 11 11 9m30-6 7 15 14 2"/>',
    arrow: 'M146 91l-13-13',
  },
  'shoulder-press': {
    label: 'Desenvolvimento na máquina',
    equipment: '<path class="demo-equipment" d="M49 112h145m-32-7V33h10v72m-85 0V69h11v36m-5-65h84m-80-5v9m72-9v9"/>',
    body: '<circle cx="108" cy="43" r="9"/><path d="M108 53v31m0 0 18 6v11m-18-17-14 8v9"/>',
    start: '<path d="m100 60-13 5 2 17m27-22 13 5-2 17"/>',
    end: '<path d="m100 60-10-18 1-15m17 33 10-18-1-15"/>',
    arrow: 'M127 73l-1-34',
  },
};

function demoSvg(id) {
  const demo = exerciseDemos[id];
  return `<svg class="exercise-demo" viewBox="0 0 240 140" role="img" aria-label="${demo.label}: animação esquemática do início e do movimento">
    <defs><marker id="arrowhead-${id}" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto"><path d="M0 0 7 3.5 0 7z" fill="#bd865b"/></marker></defs>
    <path class="demo-ground" d="M37 114h166"/>
    ${demo.equipment}
    <g class="demo-person">${demo.body}</g>
    <g class="demo-pose demo-pose-start">${demo.start}</g>
    <g class="demo-pose demo-pose-end">${demo.end}</g>
    <path class="demo-arrow" d="${demo.arrow}" marker-end="url(#arrowhead-${id})"/>
    <text class="demo-label demo-label-start" x="40" y="132">INÍCIO</text>
    <text class="demo-label demo-label-end" x="200" y="132">MOVIMENTO</text>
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
          <a class="image-search-button" href="https://www.bing.com/images/search?q=${encodeURIComponent(`${name} execução academia`)}" target="_blank" rel="noopener noreferrer" aria-label="Ver imagens de exemplo de ${name}">Ver imagens de exemplo ↗</a>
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
  navigator.serviceWorker.register('./service-worker.js?v=3').catch((error) => {
    console.error('Não foi possível preparar o site para uso offline.', error);
  });
}
