const STORAGE_KEY = 'bianca-treino.progress.v1';
const PHASES = [
  { title: 'Fase 1 · Adaptação', start: 1, end: 4 },
  { title: 'Fase 2 · Construção', start: 5, end: 8 },
  { title: 'Fase 3 · Resistência', start: 9, end: 12 },
];

const DAYS = [
  { id: 'mon', name: 'Segunda', short: 'Seg' },
  { id: 'tue', name: 'Terça', short: 'Ter' },
  { id: 'wed', name: 'Quarta', short: 'Qua' },
  { id: 'thu', name: 'Quinta', short: 'Qui' },
  { id: 'fri', name: 'Sexta', short: 'Sex' },
  { id: 'sat', name: 'Sábado', short: 'Sáb' },
  { id: 'sun', name: 'Domingo', short: 'Dom' },
];

const WORKOUTS = {
  a: {
    title: 'Treino A · corpo inteiro',
    focus: 'Quadríceps, costas, posterior das coxas, peito, glúteos, abdutores e tríceps',
    days: 'Segunda e sexta nas semanas ímpares; quarta nas semanas pares.',
    pairs: 'Duplas: 1 + 2, 3 + 4, 5 + 6; exercício 7 sozinho.',
    exercises: [
      {
        id: 'a-leg-press', name: 'Leg press horizontal (amplitude curta)', demo: 'leg-press',
        focus: 'Quadríceps e glúteos',
        cue: 'Lombar e quadril colados no encosto o tempo todo. Desça só até os joelhos formarem cerca de 90°. Não trave os joelhos ao esticar.',
        phases: ['2 × 12–15', '3 × 12–15', '3 × 15–20'],
      },
      {
        id: 'a-row', name: 'Remada sentada com apoio no peito (máquina)', demo: 'chest-supported-row',
        focus: 'Costas e parte posterior dos ombros',
        cue: 'Peito encostado no apoio. Puxe levando os cotovelos para trás e aproximando as escápulas; o tronco não se mexe.',
        phases: ['2 × 12–15', '3 × 12–15', '3 × 15–20'],
      },
      {
        id: 'a-leg-curl', name: 'Cadeira flexora (sentada)', demo: 'seated-leg-curl',
        focus: 'Posterior das coxas',
        cue: 'Se houver, prefira a versão sentada; na deitada é comum arquear a lombar. Desça em 3 segundos.',
        phases: ['2 × 12–15', '3 × 12–15', '3 × 15–20'],
      },
      {
        id: 'a-press', name: 'Supino sentado na máquina', demo: 'machine-press',
        focus: 'Peito e tríceps',
        cue: 'Costas apoiadas e pés no chão. Empurre sem tirar a lombar do encosto, com as mãos na altura do meio do peito.',
        phases: ['2 × 12–15', '3 × 12–15', '3 × 15–20'],
      },
      {
        id: 'a-abduction', name: 'Cadeira abdutora', demo: 'hip-abduction',
        focus: 'Glúteos e abdutores do quadril',
        cue: 'Costas no encosto. Abra e feche as pernas devagar, sem impulso.',
        phases: ['2 × 15', '3 × 15', '3 × 20'],
      },
      {
        id: 'a-triceps', name: 'Tríceps na polia com corda (em pé)', demo: 'triceps-pushdown',
        focus: 'Tríceps',
        cue: 'Joelhos levemente dobrados, abdômen firme e cotovelos junto ao corpo. Só os antebraços se mexem.',
        phases: ['2 × 12–15', '3 × 12–15', '3 × 15–20'],
      },
      {
        id: 'a-bridge', name: 'Ponte de glúteos (colchonete)', demo: 'glute-bridge',
        focus: 'Glúteos e posterior das coxas',
        cue: 'Deitada, joelhos dobrados e pés na largura do quadril. Solte o ar, suba até alinhar ombros, quadril e joelhos; aperte os glúteos por 2 s e desça devagar. Não arqueie a lombar.',
        phases: ['2 × 10', '3 × 12', '3 × 15'],
      },
    ],
  },
  b: {
    title: 'Treino B · corpo inteiro',
    focus: 'Pernas, costas, ombros, panturrilhas e core',
    days: 'Quarta nas semanas ímpares; segunda e sexta nas semanas pares.',
    pairs: 'Duplas: 1 + 2, 3 + 4, 5 + 6 e 7 + 8. O exercício 8 começa na fase 2.',
    exercises: [
      {
        id: 'b-sit-stand', name: 'Sentar e levantar do banco', demo: 'sit-to-stand',
        focus: 'Pernas e glúteos',
        cue: 'Banco na altura dos joelhos. Peito aberto, quadril para trás, toque o banco de leve e levante empurrando o chão, sem jogar o tronco à frente. Na fase 3, pode segurar um halter leve junto ao peito.',
        phases: ['2 × 10', '3 × 12', '3 × 15'],
      },
      {
        id: 'b-pulldown', name: 'Puxada frontal (pulley)', demo: 'lat-pulldown',
        focus: 'Costas e bíceps',
        cue: 'Pegada aberta ou neutra. Puxe a barra até a parte de cima do peito, com o tronco quase reto. Nunca puxe atrás da nuca.',
        phases: ['2 × 12–15', '3 × 12–15', '3 × 15–20'],
      },
      {
        id: 'b-extension', name: 'Cadeira extensora', demo: 'leg-extension',
        focus: 'Quadríceps',
        cue: 'Costas apoiadas. Estique as pernas sem tranco e desça em 3 segundos.',
        phases: ['2 × 12–15', '3 × 12–15', '3 × 15–20'],
      },
      {
        id: 'b-reverse-fly', name: 'Crucifixo inverso na máquina (voador invertido)', demo: 'reverse-fly',
        focus: 'Parte posterior dos ombros e costas',
        cue: 'Peito no apoio e braços quase esticados. Abra até a linha dos ombros, aproximando as escápulas.',
        phases: ['2 × 12–15', '3 × 12–15', '3 × 15–20'],
      },
      {
        id: 'b-calf', name: 'Panturrilha sentada (máquina)', demo: 'seated-calf-raise',
        focus: 'Panturrilhas',
        cue: 'Suba na ponta dos pés, pause 1 s em cima e desça devagar. Evite a versão em pé com ombreiras, que joga carga na coluna.',
        phases: ['2 × 15', '3 × 15', '3 × 20'],
      },
      {
        id: 'b-lateral-raise', name: 'Elevação lateral sentada (halteres leves)', demo: 'lateral-raise',
        focus: 'Ombros',
        cue: 'Banco com encosto. Suba os braços só até a altura dos ombros, mantendo os ombros longe das orelhas.',
        phases: ['2 × 12–15', '3 × 12–15', '3 × 15–20'],
      },
      {
        id: 'b-dead-bug', name: 'Dead bug (inseto morto)', demo: 'dead-bug',
        focus: 'Core e estabilização do tronco',
        cue: 'Deitada, braços para o teto, quadril e joelhos a 90°. Solte o ar e estique devagar um braço e a perna oposta sem tirar a lombar do chão. Volte e alterne.',
        phases: ['2 × 6 cada lado', '3 × 8 cada lado', '3 × 10 cada lado'],
      },
      {
        id: 'b-pallof', name: 'Pallof press na polia (a partir da fase 2)', demo: 'pallof-press',
        focus: 'Core; resistência à rotação',
        cue: 'Em pé, de lado para a polia, cabo na altura do peito. Empurre à frente e segure 2 s sem girar o tronco. Faça os dois lados.',
        phases: ['—', '2 × 10 cada lado', '3 × 12 cada lado'],
      },
    ],
  },
};

const WEEK_ROWS = [
  { id: 'mon', plan: (even) => `Treino ${even ? 'B' : 'A'} + cardio` },
  { id: 'tue', plan: () => 'Cardio + core McGill' },
  { id: 'wed', plan: (even) => `Treino ${even ? 'A' : 'B'} + cardio` },
  { id: 'thu', plan: () => 'Caminhada · 20–30 min' },
  { id: 'fri', plan: (even) => `Treino ${even ? 'B' : 'A'} + cardio` },
  { id: 'sat', plan: () => 'Cardio · piscina ou ao ar livre' },
  { id: 'sun', plan: () => 'Descanso total' },
];

const state = {
  week: 1,
  schedule: {},
  tracker: {},
  loads: {},
};

const storageError = document.querySelector('#bianca-storage-error');
const saveStatus = document.querySelector('#bianca-save-status');
let storageReady = true;

function currentPhaseIndex(week) {
  return Math.floor((week - 1) / 4);
}

function cloneState() {
  return JSON.parse(JSON.stringify(state));
}

function showStorageError(message) {
  storageError.textContent = message;
  storageError.classList.remove('hidden');
  saveStatus.textContent = 'Não foi possível salvar o progresso.';
  saveStatus.classList.add('has-error');
}

function saveChange(change) {
  if (!storageReady) return false;
  const next = cloneState();
  change(next);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    Object.assign(state, next);
    storageError.classList.add('hidden');
    saveStatus.textContent = 'Progresso salvo neste aparelho.';
    saveStatus.classList.remove('has-error');
    return true;
  } catch (error) {
    showStorageError(`Não foi possível salvar neste aparelho: ${error instanceof Error ? error.message : 'erro desconhecido'}`);
    return false;
  }
}

function ensureWeekData(target, week) {
  if (!target.tracker[week]) {
    target.tracker[week] = { days: {}, green: '', decision: '', weight: '' };
  }
  if (!target.tracker[week].days) target.tracker[week].days = {};
  return target.tracker[week];
}

function renderWeekOptions() {
  const selector = document.querySelector('#plan-week');
  selector.innerHTML = Array.from({ length: 12 }, (_, index) => {
    const week = index + 1;
    return `<option value="${week}">Semana ${week}</option>`;
  }).join('');
  selector.value = String(state.week);
}

function workoutAssignment(week, day) {
  const even = week % 2 === 0;
  if (day === 'mon' || day === 'fri') return even ? 'b' : 'a';
  if (day === 'wed') return even ? 'a' : 'b';
  return null;
}

function renderSchedule() {
  const even = state.week % 2 === 0;
  const schedule = document.querySelector('#weekly-schedule');
  schedule.innerHTML = WEEK_ROWS.map((row) => {
    const label = row.plan(even);
    const status = state.schedule[`${state.week}:${row.id}`] || '';
    const isRest = row.id === 'sun';
    return `<article class="schedule-day${isRest ? ' is-rest' : ''}">
      <h3>${DAYS.find((day) => day.id === row.id).name}</h3>
      <strong>${label}</strong>
      ${isRest ? '<span class="rest-label">Pausa e recuperação</span>' : `<div class="schedule-status" aria-label="Registrar ${label}">
        <button type="button" data-day="${row.id}" data-entry-status="done" aria-pressed="${status === 'done'}">Feito</button>
        <button type="button" data-day="${row.id}" data-entry-status="missed" aria-pressed="${status === 'missed'}">Falta</button>
        ${status ? `<button type="button" data-day="${row.id}" data-entry-status="clear" aria-label="Desfazer registro de ${DAYS.find((day) => day.id === row.id).name}">×</button>` : ''}
      </div>`}
    </article>`;
  }).join('');

  schedule.querySelectorAll('[data-entry-status]').forEach((button) => {
    button.addEventListener('click', () => {
      const { day, entryStatus } = button.dataset;
      saveChange((next) => {
        const key = `${next.week}:${day}`;
        if (entryStatus === 'clear') delete next.schedule[key];
        else next.schedule[key] = entryStatus;
      });
      renderSchedule();
      renderSummary();
    });
  });
}

function renderSummary() {
  const entries = Object.values(state.schedule);
  document.querySelector('#total-done').textContent = entries.filter((entry) => entry === 'done').length;
  document.querySelector('#total-missed').textContent = entries.filter((entry) => entry === 'missed').length;
  document.querySelector('#week-summary').textContent = `${state.week} / 12`;
}

function renderWorkout(workoutId, targetId) {
  const workout = WORKOUTS[workoutId];
  const phaseIndex = currentPhaseIndex(state.week);
  const container = document.querySelector(targetId);
  const cards = workout.exercises.map((exercise) => `
    <article class="bianca-exercise-card">
      <div class="demo-frame">${window.TreinoExercicios.diagram(exercise.demo)}</div>
      <div class="exercise-info">
        <h4 class="exercise-name">${exercise.name}</h4>
        <p class="muscle-focus"><strong>Região:</strong> ${exercise.focus}</p>
        <div class="phase-prescriptions" aria-label="Séries e repetições por fase">
          ${exercise.phases.map((prescription, index) => `<span class="${index === phaseIndex ? 'current-phase' : ''}">F${index + 1}: ${prescription}</span>`).join('')}
        </div>
        <p class="exercise-cue">${exercise.cue}</p>
        <a class="image-search-button" href="${window.TreinoExercicios.imageSearchUrl(exercise.name, true)}" target="_blank" rel="noopener noreferrer" aria-label="Ver imagens e GIFs de ${exercise.name}">Ver imagens / GIFs ↗</a>
      </div>
    </article>`).join('');
  container.innerHTML = `<div class="workout-top">
    <div><h3>${workout.title}</h3><p class="workout-focus"><strong>Regiões trabalhadas:</strong> ${workout.focus}</p>
      <p class="workout-days-note">${workout.days} ${workout.pairs}</p></div>
  </div>
  <div class="bianca-exercise-grid">${cards}</div>`;
}

function renderWorkouts() {
  renderWorkout('a', '#workout-a');
  renderWorkout('b', '#workout-b');
}

function renderTracker() {
  const week = state.week;
  const weekData = state.tracker[week] || { days: {} };
  const body = document.querySelector('#weekly-tracker');
  body.innerHTML = WEEK_ROWS.map((row) => {
    const day = DAYS.find((item) => item.id === row.id);
    const workout = workoutAssignment(week, row.id);
    const label = row.plan(week % 2 === 0);
    const values = weekData.days?.[row.id] || {};
    return `<tr>
      <th>${day.short}</th><td>${label}</td>
      <td><input type="number" min="0" max="1440" step="1" inputmode="numeric" data-tracker-day="${row.id}" data-tracker-field="cardio" aria-label="${day.name}: minutos de cardio"></td>
      <td><input type="number" min="0" max="10" step="1" inputmode="numeric" data-tracker-day="${row.id}" data-tracker-field="before" aria-label="${day.name}: dor antes, de 0 a 10"></td>
      <td><input type="number" min="0" max="10" step="1" inputmode="numeric" data-tracker-day="${row.id}" data-tracker-field="after" aria-label="${day.name}: dor depois, de 0 a 10"></td>
      <td><input type="number" min="0" max="10" step="1" inputmode="numeric" data-tracker-day="${row.id}" data-tracker-field="next" aria-label="${day.name}: dor no dia seguinte, de 0 a 10"></td>
      <td><select data-tracker-day="${row.id}" data-tracker-field="color" aria-label="${day.name}: semáforo da dor"><option value="">—</option><option value="V">V</option><option value="A">A</option><option value="Vm">Vm</option></select></td>
      <td><input type="text" maxlength="160" data-tracker-day="${row.id}" data-tracker-field="notes" aria-label="${day.name}: observações"></td>
    </tr>`;
  }).join('');

  body.querySelectorAll('[data-tracker-field]').forEach((input) => {
    const { trackerDay, trackerField } = input.dataset;
    input.value = weekData.days?.[trackerDay]?.[trackerField] || '';
    input.addEventListener('input', () => {
      const value = input.value;
      saveChange((next) => {
        const current = ensureWeekData(next, next.week);
        if (!current.days[trackerDay]) current.days[trackerDay] = {};
        current.days[trackerDay][trackerField] = value;
      });
      renderCardioTotal();
    });
  });

  document.querySelectorAll('[data-week-field]').forEach((input) => {
    const field = input.dataset.weekField;
    input.value = weekData[field] || '';
    input.oninput = () => {
      const value = input.value;
      saveChange((next) => {
        ensureWeekData(next, next.week)[field] = value;
      });
    };
  });
  renderCardioTotal();
}

function renderCardioTotal() {
  const weekData = state.tracker[state.week];
  const total = Object.values(weekData?.days || {}).reduce((sum, day) => sum + (Number(day.cardio) || 0), 0);
  document.querySelector('#cardio-total').textContent = `${total} min`;
}

function renderLoadLog() {
  const exercises = [
    ...WORKOUTS.a.exercises.filter((exercise) => exercise.id !== 'a-bridge'),
    ...WORKOUTS.b.exercises.filter((exercise) => exercise.id !== 'b-dead-bug'),
  ];
  const head = document.querySelector('#load-head');
  const body = document.querySelector('#load-body');
  head.innerHTML = `<tr><th>Exercício / ajuste do banco</th>${Array.from({ length: 12 }, (_, index) => `<th>S${index + 1}</th>`).join('')}</tr>`;
  body.innerHTML = ['a', 'b'].map((workoutId) => {
    const group = WORKOUTS[workoutId];
    const rows = exercises.filter((exercise) => group.exercises.some((item) => item.id === exercise.id));
    return `<tr class="group-row"><th colspan="13">${group.title}</th></tr>${rows.map((exercise) => `
      <tr data-load-id="${exercise.id}">
        <th>${exercise.name}<input type="text" maxlength="80" data-load-adjustment="${exercise.id}" aria-label="${exercise.name}: ajuste do banco ou encosto" placeholder="Ajuste"></th>
        ${Array.from({ length: 12 }, (_, index) => `<td><input type="text" maxlength="30" data-load-exercise="${exercise.id}" data-load-week="${index + 1}" aria-label="${exercise.name}: carga da semana ${index + 1}"></td>`).join('')}
      </tr>`).join('')}`;
  }).join('');

  body.querySelectorAll('[data-load-adjustment], [data-load-exercise]').forEach((input) => {
    const exerciseId = input.dataset.loadAdjustment || input.dataset.loadExercise;
    const adjustment = Boolean(input.dataset.loadAdjustment);
    const loadData = state.loads[exerciseId] || { adjustment: '', weeks: {} };
    input.value = adjustment ? loadData.adjustment || '' : loadData.weeks?.[input.dataset.loadWeek] || '';
    input.addEventListener('input', () => {
      const value = input.value;
      saveChange((next) => {
        if (!next.loads[exerciseId]) next.loads[exerciseId] = { adjustment: '', weeks: {} };
        if (adjustment) next.loads[exerciseId].adjustment = value;
        else next.loads[exerciseId].weeks[input.dataset.loadWeek] = value;
      });
    });
  });
}

function renderPage() {
  document.querySelector('#selected-week-label').textContent = state.week;
  document.querySelector('#phase-label').textContent = PHASES[currentPhaseIndex(state.week)].title;
  document.querySelector('#plan-week').value = String(state.week);
  renderSummary();
  renderSchedule();
  renderWorkouts();
  renderTracker();
  renderLoadLog();
}

function validateSavedState(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    throw new Error('Os dados salvos não estão no formato esperado.');
  }
  const week = Number(value.week);
  if (!Number.isInteger(week) || week < 1 || week > 12) {
    throw new Error('A semana salva está fora do intervalo de 1 a 12.');
  }
  if (!value.schedule || typeof value.schedule !== 'object' || Array.isArray(value.schedule)
    || !value.tracker || typeof value.tracker !== 'object' || Array.isArray(value.tracker)
    || !value.loads || typeof value.loads !== 'object' || Array.isArray(value.loads)) {
    throw new Error('O histórico salvo está incompleto ou inválido.');
  }
  return { week, schedule: value.schedule, tracker: value.tracker, loads: value.loads };
}

try {
  const savedProgress = localStorage.getItem(STORAGE_KEY);
  if (savedProgress) Object.assign(state, validateSavedState(JSON.parse(savedProgress)));
} catch (error) {
  storageReady = false;
  showStorageError(`Não foi possível carregar o histórico salvo: ${error instanceof Error ? error.message : 'erro desconhecido'}`);
}

document.querySelector('#plan-week').addEventListener('change', (event) => {
  const week = Number(event.target.value);
  saveChange((next) => { next.week = week; });
  renderPage();
});

renderWeekOptions();
renderPage();

if ('serviceWorker' in navigator && /^https?:$/.test(window.location.protocol)) {
  navigator.serviceWorker.register('./service-worker.js?v=6').catch((error) => {
    console.error('Não foi possível preparar o site para uso offline.', error);
  });
}
