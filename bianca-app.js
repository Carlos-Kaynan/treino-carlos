const STORAGE_KEY = 'bianca-treino.progress.v1';
const PHASES = [
  { title: 'Adaptação', start: 1, end: 4, prescription: '2 × 12–15', effort: '4–5', cardio: '15–20 min', walk: '20 min', postWorkout: '10–15 min', core: '4–3–2', hold: '5–8 s', rest: '60–90 s' },
  { title: 'Construção', start: 5, end: 8, prescription: '3 × 12–15', effort: '5–6', cardio: '25–30 min', walk: '20–30 min', postWorkout: '10–15 min', core: '6–4–2', hold: '10 s', rest: '30–45 s para trocar' },
  { title: 'Resistência', start: 9, end: 12, prescription: '3 × 15–20', effort: '5–6', cardio: '40–45 min', walk: '30 min', postWorkout: '10–15 min', core: '6–4–2', hold: '10 s', rest: 'cerca de 30 s para trocar' },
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
    days: 'Segunda e sexta nas semanas ímpares; quarta nas semanas pares.',
    pairs: 'Duplas: 1 + 2, 3 + 4, 5 + 6; exercício 7 sozinho.',
    groups: [[0, 1], [2, 3], [4, 5], [6]],
    exercises: [
      {
        id: 'a-leg-press', name: 'Leg press horizontal (amplitude curta)', demo: 'leg-press',
        focus: 'Quadríceps e glúteos',
        cue: 'Lombar e quadril colados no encosto o tempo todo. Desça só até os joelhos formarem cerca de 90°. Não trave os joelhos ao esticar.',
        tip: 'Mantenha lombar apoiada e use amplitude curta.',
        phases: ['2 × 12–15', '3 × 12–15', '3 × 15–20'],
      },
      {
        id: 'a-row', name: 'Remada sentada com apoio no peito (máquina)', demo: 'chest-supported-row',
        focus: 'Costas e parte posterior dos ombros',
        cue: 'Peito encostado no apoio. Puxe levando os cotovelos para trás e aproximando as escápulas; o tronco não se mexe.',
        tip: 'Peito no apoio; puxe sem movimentar o tronco.',
        phases: ['2 × 12–15', '3 × 12–15', '3 × 15–20'],
      },
      {
        id: 'a-leg-curl', name: 'Cadeira flexora (sentada)', demo: 'seated-leg-curl',
        focus: 'Posterior das coxas',
        cue: 'Se houver, prefira a versão sentada; na deitada é comum arquear a lombar. Desça em 3 segundos.',
        tip: 'Prefira a versão sentada e desça devagar.',
        phases: ['2 × 12–15', '3 × 12–15', '3 × 15–20'],
      },
      {
        id: 'a-press', name: 'Supino sentado na máquina', demo: 'machine-press',
        focus: 'Peito e tríceps',
        cue: 'Costas apoiadas e pés no chão. Empurre sem tirar a lombar do encosto, com as mãos na altura do meio do peito.',
        tip: 'Costas apoiadas e mãos na altura do meio do peito.',
        phases: ['2 × 12–15', '3 × 12–15', '3 × 15–20'],
      },
      {
        id: 'a-abduction', name: 'Cadeira abdutora', demo: 'hip-abduction',
        focus: 'Glúteos e abdutores do quadril',
        cue: 'Costas no encosto. Abra e feche as pernas devagar, sem impulso.',
        tip: 'Mantenha as costas no encosto e mova sem impulso.',
        phases: ['2 × 15', '3 × 15', '3 × 20'],
      },
      {
        id: 'a-triceps', name: 'Tríceps na polia com corda (em pé)', demo: 'triceps-pushdown',
        focus: 'Tríceps',
        cue: 'Joelhos levemente dobrados, abdômen firme e cotovelos junto ao corpo. Só os antebraços se mexem.',
        tip: 'Cotovelos junto ao corpo; mova só os antebraços.',
        phases: ['2 × 12–15', '3 × 12–15', '3 × 15–20'],
      },
      {
        id: 'a-bridge', name: 'Ponte de glúteos (colchonete)', demo: 'glute-bridge',
        focus: 'Glúteos e posterior das coxas',
        cue: 'Deitada, joelhos dobrados e pés na largura do quadril. Solte o ar, suba até alinhar ombros, quadril e joelhos; aperte os glúteos por 2 s e desça devagar. Não arqueie a lombar.',
        tip: 'Suba até alinhar o corpo sem arquear a lombar.',
        phases: ['2 × 10', '3 × 12', '3 × 15'],
      },
    ],
  },
  b: {
    title: 'Treino B · corpo inteiro',
    days: 'Quarta nas semanas ímpares; segunda e sexta nas semanas pares.',
    pairs: 'Duplas: 1 + 2, 3 + 4, 5 + 6 e 7 + 8. O exercício 8 começa na fase 2.',
    groups: [[0, 1], [2, 3], [4, 5], [6, 7]],
    exercises: [
      {
        id: 'b-sit-stand', name: 'Sentar e levantar do banco', demo: 'sit-to-stand',
        focus: 'Pernas e glúteos',
        cue: 'Banco na altura dos joelhos. Peito aberto, quadril para trás, toque o banco de leve e levante empurrando o chão, sem jogar o tronco à frente. Na fase 3, pode segurar um halter leve junto ao peito.',
        tip: 'Toque o banco de leve e levante sem jogar o tronco à frente.',
        phases: ['2 × 10', '3 × 12', '3 × 15'],
      },
      {
        id: 'b-pulldown', name: 'Puxada frontal (pulley)', demo: 'lat-pulldown',
        focus: 'Costas e bíceps',
        cue: 'Pegada aberta ou neutra. Puxe a barra até a parte de cima do peito, com o tronco quase reto. Nunca puxe atrás da nuca.',
        tip: 'Puxe à frente até o peito, com o tronco quase reto.',
        phases: ['2 × 12–15', '3 × 12–15', '3 × 15–20'],
      },
      {
        id: 'b-extension', name: 'Cadeira extensora', demo: 'leg-extension',
        focus: 'Quadríceps',
        cue: 'Costas apoiadas. Estique as pernas sem tranco e desça em 3 segundos.',
        tip: 'Mantenha as costas apoiadas e desça em 3 segundos.',
        phases: ['2 × 12–15', '3 × 12–15', '3 × 15–20'],
      },
      {
        id: 'b-reverse-fly', name: 'Crucifixo inverso na máquina (voador invertido)', demo: 'reverse-fly',
        focus: 'Parte posterior dos ombros e costas',
        cue: 'Peito no apoio e braços quase esticados. Abra até a linha dos ombros, aproximando as escápulas.',
        tip: 'Peito apoiado; abra até a linha dos ombros.',
        phases: ['2 × 12–15', '3 × 12–15', '3 × 15–20'],
      },
      {
        id: 'b-calf', name: 'Panturrilha sentada (máquina)', demo: 'seated-calf-raise',
        focus: 'Panturrilhas',
        cue: 'Suba na ponta dos pés, pause 1 s em cima e desça devagar. Evite a versão em pé com ombreiras, que joga carga na coluna.',
        tip: 'Pause 1 s no alto e desça devagar.',
        phases: ['2 × 15', '3 × 15', '3 × 20'],
      },
      {
        id: 'b-lateral-raise', name: 'Elevação lateral sentada (halteres leves)', demo: 'lateral-raise',
        focus: 'Ombros',
        cue: 'Banco com encosto. Suba os braços só até a altura dos ombros, mantendo os ombros longe das orelhas.',
        tip: 'Suba só até a altura dos ombros, sem encolhê-los.',
        phases: ['2 × 12–15', '3 × 12–15', '3 × 15–20'],
      },
      {
        id: 'b-dead-bug', name: 'Dead bug (inseto morto)', demo: 'dead-bug',
        focus: 'Core e estabilização do tronco',
        cue: 'Deitada, braços para o teto, quadril e joelhos a 90°. Solte o ar e estique devagar um braço e a perna oposta sem tirar a lombar do chão. Volte e alterne.',
        tip: 'Mantenha a lombar no chão enquanto alterna os lados.',
        phases: ['2 × 6 cada lado', '3 × 8 cada lado', '3 × 10 cada lado'],
      },
      {
        id: 'b-pallof', name: 'Pallof press na polia (a partir da fase 2)', demo: 'pallof-press',
        focus: 'Core; resistência à rotação',
        cue: 'Em pé, de lado para a polia, cabo na altura do peito. Empurre à frente e segure 2 s sem girar o tronco. Faça os dois lados.',
        tip: 'Empurre à frente sem deixar o tronco girar.',
        phases: ['—', '2 × 10 cada lado', '3 × 12 cada lado'],
      },
    ],
  },
};

const state = { week: 1, schedule: {}, tracker: {}, loads: {} };
const dayIdToday = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'][new Date().getDay()];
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
  if (storageError) {
    storageError.textContent = message;
    storageError.classList.remove('hidden');
  }
  if (saveStatus) {
    saveStatus.textContent = 'Não foi possível salvar o progresso.';
    saveStatus.classList.add('has-error');
  }
}

function saveChange(change) {
  if (!storageReady) return false;
  const next = cloneState();
  change(next);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    Object.assign(state, next);
    if (storageError) storageError.classList.add('hidden');
    if (saveStatus) {
      saveStatus.textContent = 'Progresso salvo neste aparelho.';
      saveStatus.classList.remove('has-error');
    }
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

function workoutAssignment(week, day) {
  const even = week % 2 === 0;
  if (day === 'mon' || day === 'fri') return even ? 'b' : 'a';
  if (day === 'wed') return even ? 'a' : 'b';
  return null;
}

function renderWeekOptions() {
  const selector = document.querySelector('#plan-week');
  if (!selector) return;
  selector.innerHTML = Array.from({ length: 12 }, (_, index) => {
    const week = index + 1;
    return `<option value="${week}">Semana ${week}</option>`;
  }).join('');
  selector.value = String(state.week);
}

function renderSummary() {
  const entries = Object.values(state.schedule);
  document.querySelector('#total-done').textContent = entries.filter((entry) => entry === 'done').length;
  document.querySelector('#total-missed').textContent = entries.filter((entry) => entry === 'missed').length;
}

function cardioDetails(day, phase) {
  if (day === 'thu') return { title: 'Caminhada', duration: phase.walk, effort: day === 'thu' ? ['3–4', '4–5', '5'][currentPhaseIndex(state.week)] : phase.effort };
  return { title: 'Cardio', duration: phase.cardio, effort: phase.effort };
}

function workoutStatus(day) {
  return state.schedule[`${state.week}:${day}`] || '';
}

function actionsMarkup(day) {
  const status = workoutStatus(day);
  return `<div class="workout-actions" aria-label="Registrar treino de hoje">
    <button class="action-button mark-done${status === 'done' ? ' is-active' : ''}" type="button" data-entry-status="done" aria-pressed="${status === 'done'}">Feito</button>
    <button class="action-button mark-missed${status === 'missed' ? ' is-active' : ''}" type="button" data-entry-status="missed" aria-pressed="${status === 'missed'}">Falta</button>
    ${status ? '<button class="action-button" type="button" data-entry-status="clear">Desfazer</button>' : ''}
  </div>`;
}

function exerciseCard(exercise, index, phaseIndex, showLoad) {
  const prescription = exercise.phases[phaseIndex];
  const load = showLoad ? `<label class="exercise-load">Carga (kg ou placa)
    <input type="text" maxlength="30" data-load-exercise="${exercise.id}" data-load-week="${state.week}" aria-label="${exercise.name}: carga da semana ${state.week}" placeholder="Opcional">
  </label>` : '';
  const demo = showLoad ? '' : `<div class="demo-frame">${window.TreinoExercicios.diagram(exercise.demo)}</div>`;
  return `<article class="bianca-exercise-card">
    ${demo}
    <div class="exercise-info">
      <span class="exercise-number">${index + 1}</span>
      <h4 class="exercise-name">${exercise.name}</h4>
      <p class="exercise-prescription">${prescription}</p>
      ${showLoad ? `<p class="exercise-tip">${exercise.tip}</p>${load}` : `<p class="muscle-focus"><strong>Região:</strong> ${exercise.focus}</p>
        <div class="phase-prescriptions" aria-label="Séries e repetições por fase">${exercise.phases.map((value, phase) => `<span>F${phase + 1}: ${value}</span>`).join('')}</div>
        <p class="exercise-cue">${exercise.cue}</p>
        <a class="image-search-button" href="${window.TreinoExercicios.imageSearchUrl(exercise.name, true)}" target="_blank" rel="noopener noreferrer" aria-label="Ver imagens e GIFs de ${exercise.name}">Ver imagens / GIFs ↗</a>`}
    </div>
  </article>`;
}

function renderExerciseLoadInputs(container) {
  container.querySelectorAll('[data-load-exercise]').forEach((input) => {
    const { loadExercise, loadWeek } = input.dataset;
    const loadData = state.loads[loadExercise];
    input.value = loadData?.weeks?.[loadWeek] || '';
    input.addEventListener('input', () => {
      const value = input.value;
      saveChange((next) => {
        if (!next.loads[loadExercise]) next.loads[loadExercise] = { adjustment: '', weeks: {} };
        if (!next.loads[loadExercise].weeks) next.loads[loadExercise].weeks = {};
        next.loads[loadExercise].weeks[loadWeek] = value;
      });
    });
  });
}

function coreMarkup(phase, phaseIndex) {
  const lateral = phaseIndex === 2 ? 'Prancha lateral com pernas esticadas se estiver no verde.' : 'Prancha lateral com joelhos dobrados.';
  return `<div class="daily-core">
    <strong>Core McGill</strong>
    <span>${phase.core} · segure ${phase.hold}; ${lateral}</span>
  </div>`;
}

function renderWorkout(workoutId, phase, phaseIndex, day) {
  const workout = WORKOUTS[workoutId];
  const exerciseMarkup = workout.exercises
    .map((exercise, index) => ({ exercise, index }))
    .filter(({ exercise }) => exercise.id !== 'b-pallof' || phaseIndex > 0);

  const exerciseContent = phaseIndex === 0
    ? `<div class="bianca-exercise-grid">${exerciseMarkup.map(({ exercise, index }) => exerciseCard(exercise, index, phaseIndex, true)).join('')}</div>`
    : `<div class="exercise-pairs">${workout.groups.map((group, pairIndex) => {
      const members = group.map((index) => ({ exercise: workout.exercises[index], index }))
        .filter(({ exercise }) => exercise.id !== 'b-pallof' || phaseIndex > 0);
      if (!members.length) return '';
      return `<div class="pair-group">
        ${group.length > 1 ? `<p class="pair-label">Dupla ${pairIndex + 1} · alterne uma série de cada</p>` : '<p class="pair-label solo-label">Sozinho</p>'}
        <div class="bianca-exercise-grid">${members.map(({ exercise, index }) => exerciseCard(exercise, index, phaseIndex, true)).join('')}</div>
      </div>`;
    }).join('')}</div>`;

  const container = document.querySelector('#today-content');
  container.innerHTML = `<article class="workout-panel">
    <div class="workout-top">
      <div><p class="eyebrow">${DAYS.find((item) => item.id === day).name.toUpperCase()}</p>
        <h3>${workout.title}</h3>
        <p class="workout-meta">${phase.prescription} · descanso ${phase.rest}</p>
      </div>
      ${actionsMarkup(day)}
    </div>
    <p class="workout-note"><strong>Aquecimento:</strong> 8 min: esteira/bike + gato-camelo, inclinação pélvica, círculos de ombro.</p>
    ${coreMarkup(phase, phaseIndex)}
    ${exerciseContent}
    <p class="workout-note cardio-after"><strong>Ao final:</strong> cardio ${phase.postWorkout} · esforço ${phaseIndex === 0 ? '4–5' : '5–6'}.</p>
  </article>`;
  renderExerciseLoadInputs(container);
  bindStatusButtons(container, day);
}

function renderCardio(day, phase, phaseIndex) {
  const details = cardioDetails(day, phase);
  const dayName = DAYS.find((item) => item.id === day).name;
  const core = day === 'tue' ? coreMarkup(phase, phaseIndex) : '';
  document.querySelector('#today-content').innerHTML = `<article class="walk-panel daily-card">
    <div class="walk-copy">
      <p class="eyebrow">${dayName.toUpperCase()}</p>
      <h3>${details.title}</h3>
      <p class="walk-duration">${details.duration} · esforço ${details.effort}</p>
      ${core}
      ${actionsMarkup(day)}
    </div>
  </article>`;
  bindStatusButtons(document.querySelector('#today-content'), day);
}

function bindStatusButtons(container, day) {
  container.querySelectorAll('[data-entry-status]').forEach((button) => {
    button.addEventListener('click', () => {
      const { entryStatus } = button.dataset;
      saveChange((next) => {
        const key = `${next.week}:${day}`;
        if (entryStatus === 'clear') delete next.schedule[key];
        else next.schedule[key] = entryStatus;
      });
      renderSummary();
      renderToday();
    });
  });
}

function renderToday() {
  const phaseIndex = currentPhaseIndex(state.week);
  const phase = PHASES[phaseIndex];
  const assignment = workoutAssignment(state.week, dayIdToday);
  if (assignment) {
    renderWorkout(assignment, phase, phaseIndex, dayIdToday);
    return;
  }
  if (dayIdToday === 'sun') {
    document.querySelector('#today-content').innerHTML = `<article class="rest-panel daily-card">
      <span class="rest-icon" aria-hidden="true">☼</span>
      <div><p class="eyebrow">DOMINGO</p><h3>Descanso</h3></div>
    </article>`;
    return;
  }
  renderCardio(dayIdToday, phase, phaseIndex);
}

function painResult(values) {
  if (['before', 'after', 'next'].some((field) => values[field] === '' || values[field] === undefined)) {
    return { className: 'pain-result', text: 'Preencha as três notas para ver o semáforo.' };
  }
  const scores = ['before', 'after', 'next'].map((field) => Number(values[field]));
  if (scores.some((score) => !Number.isInteger(score) || score < 0 || score > 10)) {
    return { className: 'pain-result pain-result-invalid', text: 'Use notas inteiras de 0 a 10.' };
  }
  const [before, after, next] = scores;
  if (after >= 5 || next >= 5) {
    return { className: 'pain-result pain-result-red', text: 'VERMELHO · Pare o exercício causador e peça orientação profissional.' };
  }
  if (after > before || next > before || Math.max(before, after, next) >= 4) {
    return { className: 'pain-result pain-result-yellow', text: 'AMARELO · Mantenha carga e volume; não aumente até voltar ao verde.' };
  }
  return { className: 'pain-result pain-result-green', text: 'VERDE · Siga o plano e evolua gradualmente.' };
}

function renderPainEntry() {
  const weekData = state.tracker[state.week] || { days: {} };
  const dayData = weekData.days?.[dayIdToday] || {};
  document.querySelector('#pain-day-label').textContent = `Notas de hoje · ${DAYS.find((item) => item.id === dayIdToday).name}`;
  document.querySelectorAll('[data-pain-field]').forEach((input) => {
    const field = input.dataset.painField;
    input.value = dayData[field] || '';
    input.oninput = () => {
      const value = input.value;
      if (value !== '' && (!Number.isInteger(Number(value)) || Number(value) < 0 || Number(value) > 10)) {
        input.setCustomValidity('Digite um número inteiro de 0 a 10.');
      } else {
        input.setCustomValidity('');
        saveChange((next) => {
          const current = ensureWeekData(next, next.week);
          if (!current.days[dayIdToday]) current.days[dayIdToday] = {};
          current.days[dayIdToday][field] = value;
        });
      }
      updatePainResult();
    };
  });
  updatePainResult();
}

function updatePainResult() {
  const values = {};
  document.querySelectorAll('[data-pain-field]').forEach((input) => {
    values[input.dataset.painField] = input.value;
  });
  const result = painResult(values);
  const output = document.querySelector('#pain-result');
  output.className = result.className;
  output.textContent = result.text;
}

function renderPage() {
  const phaseIndex = currentPhaseIndex(state.week);
  document.querySelector('#selected-week-label').textContent = state.week;
  document.querySelector('#phase-label').textContent = `Fase ${phaseIndex + 1} (${PHASES[phaseIndex].title})`;
  document.querySelector('#plan-week').value = String(state.week);
  renderSummary();
  renderToday();
  renderPainEntry();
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

function initDailyPage() {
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
  document.querySelector('#previous-plan-week').addEventListener('click', () => {
    saveWeek(Math.max(1, state.week - 1));
  });
  document.querySelector('#next-plan-week').addEventListener('click', () => {
    saveWeek(Math.min(12, state.week + 1));
  });
  renderWeekOptions();
  renderPage();
}

function saveWeek(week) {
  saveChange((next) => { next.week = week; });
  renderPage();
}

function initGuidePage() {
  ['a', 'b'].forEach((workoutId) => {
    const workout = WORKOUTS[workoutId];
    const container = document.querySelector(`#workout-${workoutId}`);
    const cards = workout.exercises.map((exercise, index) => exerciseCard(exercise, index, 0, false)).join('');
    container.innerHTML = `<div class="workout-top">
      <div><h3>${workout.title}</h3><p class="workout-days-note">${workout.days} ${workout.pairs}</p></div>
    </div><div class="bianca-exercise-grid guide-exercise-grid">${cards}</div>`;
  });
}

if (document.body.dataset.page === 'guide') initGuidePage();
else initDailyPage();

if ('serviceWorker' in navigator && /^https?:$/.test(window.location.protocol)) {
  navigator.serviceWorker.register('./service-worker.js?v=7').catch((error) => {
    console.error('Não foi possível preparar o site para uso offline.', error);
  });
}
