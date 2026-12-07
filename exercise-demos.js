(function (global) {
  const demos = {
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
      label: 'Mesa flexora',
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
    'seated-leg-curl': {
      label: 'Cadeira flexora sentada',
      equipment: '<path class="demo-equipment" d="M46 112h150m-97-8V67h11v37m-12-31h57m-5-5v10m39 34V87h10v17m-11-7h-22"/>',
      body: '<circle cx="94" cy="42" r="9"/><path d="M94 52v32m0 0 20 5v12m-20-17-16 8v9"/>',
      start: '<path d="m114 84 18 3 16 12"/>',
      end: '<path d="m114 84 18 3 17-14"/>',
      arrow: 'M148 91l1-15',
    },
    'hip-abduction': {
      label: 'Cadeira abdutora',
      equipment: '<path class="demo-equipment" d="M49 112h145M80 104V69h11v35m61 0V52h11v52M78 70h78m-73 26h70m-42-5v18"/>',
      body: '<circle cx="117" cy="39" r="9"/><path d="M117 49v34m0 0-19 6v16m19-22 19 6v16"/>',
      start: '<path d="m98 88-5 9m43-9 5 9"/>',
      end: '<path d="m98 88-18-8m56 8 18-8"/>',
      arrow: 'M95 83l-12-7',
    },
    'glute-bridge': {
      label: 'Ponte de glúteos',
      equipment: '<path class="demo-equipment" d="M41 112h160"/>',
      body: '<circle cx="58" cy="94" r="8"/><path d="M66 96 87 101m0 0 23 0"/>',
      start: '<path d="m87 101 18 1 14 10m-14-10 13-1 11 10"/>',
      end: '<path d="m87 101 22-17 17 0m-17 0 17 2 8 16"/>',
      arrow: 'M111 104l0-18',
    },
    'sit-to-stand': {
      label: 'Sentar e levantar do banco',
      equipment: '<path class="demo-equipment" d="M50 112h145m-30-2V80h11v30m-83-5V83h11v22m-12-22h53"/>',
      body: '<circle cx="112" cy="34" r="9"/><path d="M112 44v35"/>',
      start: '<path d="m104 50-12 10 12 13m16-23 12 10-12 13m-8 6-14 8 0 18m14-26 17 8 0 18"/>',
      end: '<path d="m104 50-13 10-9-7m30-3 13 10 9-7m-22 19-9 22m9-22 10 22"/>',
      arrow: 'M143 79l0-24',
    },
    'reverse-fly': {
      label: 'Crucifixo inverso na máquina',
      equipment: '<path class="demo-equipment" d="M43 112h154m-18-6V29h10v77m-90-41h80m-72-6v12m67-12v12m-37 14v31"/>',
      body: '<circle cx="103" cy="42" r="9"/><path d="M103 52v33m0 0-13 19m13-19 14 19"/>',
      start: '<path d="m98 59 17 5 20 1m-32-5 17 5 20 1"/>',
      end: '<path d="m98 59-18 1-14-8m32 7 18 1 14-8"/>',
      arrow: 'M131 77l21-12',
    },
    'seated-calf-raise': {
      label: 'Panturrilha sentado na máquina',
      equipment: '<path class="demo-equipment" d="M47 112h151m-91-8V69h11v35m-12-31h48m-4-5v10m38 26V80h10v24m-42-8h32"/>',
      body: '<circle cx="91" cy="42" r="9"/><path d="M91 52v32m0 0 21 5v11m-21-16-15 8v8"/>',
      start: '<path d="m112 84 18 4 12 13"/>',
      end: '<path d="m112 84 18 4 12 5"/>',
      arrow: 'M145 102v-13',
    },
    'dead-bug': {
      label: 'Dead bug (inseto morto)',
      equipment: '<path class="demo-equipment" d="M40 112h165"/>',
      body: '<circle cx="61" cy="92" r="8"/><path d="M69 94h43m0 0 8 10"/>',
      start: '<path d="m78 92-4-20m25 20 4-20m9 2 14-14m-14 14 1 16m-1 0 19 0"/>',
      end: '<path d="m78 92-4 16m25-16 4 16m9-18 17-7m-17 7-1-17m1 17-18-9"/>',
      arrow: 'M144 70l14-7',
    },
    'pallof-press': {
      label: 'Pallof press na polia',
      equipment: '<path class="demo-equipment" d="M42 112h153M52 108V28h10v80m-16-78h24m-17 0v9m10-9v9M62 42h40m-40 4h40"/>',
      body: '<circle cx="125" cy="42" r="9"/><path d="M125 52v35m0 0-12 17m12-17 14 17"/>',
      start: '<path d="m117 60-12 7 7 8m28-15 12 7-7 8"/>',
      end: '<path d="m117 60-18 0-22 0m46 0 18 0 22 0"/>',
      arrow: 'M112 74H83',
    },
  };

  function diagram(id) {
    const demo = demos[id];
    if (!demo) throw new Error(`Demonstração de exercício não encontrada: ${id}`);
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

  function imageSearchUrl(name, includeGif = false) {
    const format = includeGif ? ' GIF' : '';
    return `https://www.bing.com/images/search?q=${encodeURIComponent(`${name} execução academia${format}`)}`;
  }

  global.TreinoExercicios = Object.freeze({ diagram, imageSearchUrl });
})(window);
