const SVG_NS = 'http://www.w3.org/2000/svg';

// Directional tram paths traced from #Tram_x5F_Route, starting/ending inside the isometric diamond
const TRACKS = {
  // Left -> Right (Alaybey -> Çarşı -> Bostanlı İskele -> Yunuslar -> Çiğli Loop)
  toCigli: [
    [355, 552], [523.24, 543.53], [584.77, 530.55], [637.83, 517.42],
    [645.2, 516.49], [653.19, 519.47], [660.56, 525.02], [666.19, 533.31],
    [682.11, 557.9], [702.96, 595.71], [707.63, 599.61], [715.03, 603.64],
    [743.01, 609.31], [761.29, 614.29], [785.44, 618.36], [797.99, 616.69],
    [974.49, 577.83], [1005.77, 570.61], [1031.34, 564.33],
    [1048.91, 560.02], [1078.83, 554.45], [1115.47, 548.83], [1175.37, 538.46],
    [1256.11, 524.57], [1286.49, 520.85], [1411.2, 500.65], [1453.55, 495.18],
    [1492.17, 490.91], [1510.13, 488.49],
    [1529.6, 485.38], [1574.88, 475.41], [1630, 465]
  ],
  // Right -> Left (Çiğli Loop -> Yunuslar -> Bostanlı İskele -> Çarşı -> Alaybey)
  toAlaybey: [
    [1630, 464], [1569.58, 474.51], [1527.68, 481.71], [1509.64, 484.72],
    [1437.25, 494.31], [1297.58, 517.81], [1281.65, 519.51], [1253.46, 515.99],
    [1232.71, 514.86], [1136.58, 530.39],
    [1115.26, 533.82], [1001.15, 556.8], [967.2, 563.65], [896.19, 578.83],
    [776.09, 608.84], [759.42, 611.03], [741.16, 606.92], [712.88, 601.07],
    [704.18, 600.33], [695.39, 587.72], [678.9, 557.77], [664.12, 533.92],
    [658.73, 525.6], [652.22, 520.64], [645.94, 517.98], [638.92, 518.37],
    [583.85, 532.06], [524.43, 544.61], [355, 554]
  ]
};

// İZDENİZ 5 sea routes calibrated to winter weekday & Sunday start times/headways
const FERRY_LINES = [
  { id: 'KonakBostanli_1_',  dest: 'Konak',                  start: 440, sundayStart: 460, end: 1370, peakGap: 15, offGap: 30, sundayGap: 30, offset: 0, visibleLen: 260 }, // 07:20 weekday / 07:40 Sun
  { id: 'BostanliAlsancak',  dest: 'Alsancak',               start: 440, sundayStart: 470, end: 1360, peakGap: 20, offGap: 40, sundayGap: 45, offset: 0, visibleLen: 265 }, // 07:20 weekday / 07:50 Sun
  { id: 'BostanliPasaport',  dest: 'Pasaport',               start: 440, sundayStart: 480, end: 1290, peakGap: 30, offGap: 60, sundayGap: 60, offset: 0, visibleLen: 255 }, // 07:20 weekday / 08:00 Sun
  { id: 'KarsiyakaBostanli', dest: 'Karşıyaka',              start: 485, sundayStart: 440, end: 1370, peakGap: 30, offGap: 45, sundayGap: 45, offset: 0, visibleLen: 270 }, // 08:05 weekday / 07:20 Sun
  { id: 'ferry-car',         dest: 'Üçkuyular (Car Ferry)',  start: 440, sundayStart: 510, end: 1380, peakGap: 20, offGap: 30, sundayGap: 30, offset: 0, visibleLen: 265 }  // 07:20 weekday / 08:30 Sun
];

// Vehicle colors
const TRAM_TO_CIGLI_COLOR   = '#CE523A';
const TRAM_TO_ALAYBEY_COLOR = '#3D74AC';
const FERRY_COLOR           = '#6CCEE0';

const PIER_COORD = { x: 1210, y: 635 };

const LEG_TIMING = {
  toCigli:   { enter: 5.2,  exit: 13.8 },
  toAlaybey: { enter: 71.2, exit: 79.8 }
};

const PEDESTRIAN_ZONES = [
  { id: 'iskele',   x: 1185, y: 625, baseR: 55, type: 'transit' },
  { id: 'carsi',    x: 675,  y: 510, baseR: 50, type: 'commercial' },
  { id: 'pazar',    x: 865,  y: 445, baseR: 45, type: 'commercial' },
  { id: 'sahil1',   x: 820,  y: 635, baseR: 65, type: 'waterfront' },
  { id: 'sahil2',   x: 1120, y: 540, baseR: 60, type: 'waterfront' },
  { id: 'yunuslar', x: 1508, y: 487, baseR: 35, type: 'transit' }
];

const STOP_LABELS = [
  'Bostanlı İskele',
  'Bostanlı İskele',
  'Çarşı',
  'Çarşı',
  'Yunuslar'
];

const POI_INFO = {
  'poi-bostanli-iskele':
    'Bostanlı Ferry Terminal — A major transport hub for passenger and car ferries, connecting Bostanlı with other parts of İzmir.',

  'poi-suat-taser':
    'Suat Taşer Open-Air Theatre — An outdoor performance venue hosting concerts, theatre productions and cultural events.',

  'poi-vilayetevi':
    'Vilayetler Evi — A waterfront social and accommodation facility used for dining, meetings and organized gatherings.',

  'poi-guzel-sanatlar-parki':
    'Fine Arts Park — A coastal green space for walking, relaxing and enjoying outdoor activities along the waterfront.',

  'poi-adnansaygunpark':
    'Adnan Saygun Park — A waterfront public park offering open green spaces for walking, relaxing and social activities.',

  'poi-cengiz-toper-parki':
    'Cengiz Topel Park — A neighborhood square in Bostanlı Çarşı, serving as a local gathering and meeting point.',

  'poi-bostanli-yaya-koprusu':
    'Bostanlı Footbridge & Sunset Viewing Terrace — A pedestrian crossing and viewing spot offering panoramic views of the Gulf of İzmir.'
};

const state = {
  simMinutes: 495, // Start at 08:15
  isPlaying: true,
  lastFrameTime: null,
  svg: null,
  pathOut: null,
  pathIn: null,
  ferryPaths: [],
  trafficTracks: [],
  pointerX: null,
  pointerY: null
};

function buildTramDepartures(isSunday) {
  const departures = [];
  let t = 360;
  while (t <= 1460) {
    departures.push(t);
    let gap = 15;
    if (t >= 420 && t < 1200) {
      gap = isSunday ? 12 : 10;
    } else if (t >= 1200 && t < 1320) {
      gap = 12;
    }
    t += gap;
  }
  return departures;
}

function buildLineArrivals(line, isSunday) {
  const times = [];
  const firstDeparture = isSunday && line.sundayStart ? line.sundayStart : line.start;
  let t = firstDeparture + line.offset;

  while (t <= line.end) {
    times.push(t);
    if (isSunday) {
      t += line.sundayGap;
    } else {
      const isPeak = (t >= 450 && t <= 570) || (t >= 1020 && t <= 1170);
      t += isPeak ? line.peakGap : line.offGap;
    }
  }
  return times;
}

function pointsToPathData(points) {
  return points.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x},${y}`).join(' ');
}

function createSvgElement(tag, attrs = {}) {
  const el = document.createElementNS(SVG_NS, tag);
  for (const [key, val] of Object.entries(attrs)) {
    el.setAttribute(key, val);
  }
  return el;
}

function getOrCreateDefs() {
  let defs = state.svg.querySelector('defs');
  if (!defs) {
    defs = createSvgElement('defs');
    state.svg.insertBefore(defs, state.svg.firstChild);
  }
  return defs;
}

function elementToPathData(el) {
  const tag = el.tagName.toLowerCase();
  if (tag === 'path') return el.getAttribute('d');
  if (tag === 'polyline') {
    const nums = el.getAttribute('points').trim().split(/[\s,]+/);
    const cmds = [];
    for (let i = 0; i < nums.length - 1; i += 2) {
      cmds.push(`${i === 0 ? 'M' : 'L'}${nums[i]},${nums[i + 1]}`);
    }
    return cmds.join(' ');
  }
  if (tag === 'line') {
    return `M${el.getAttribute('x1')},${el.getAttribute('y1')} L${el.getAttribute('x2')},${el.getAttribute('y2')}`;
  }
  return null;
}

function darkenColor(colorStr, factor = 0.25) {
  let r = 180, g = 180, b = 180;
  const rgbMatch = colorStr.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/i);
  if (rgbMatch) {
    r = parseInt(rgbMatch[1], 10);
    g = parseInt(rgbMatch[2], 10);
    b = parseInt(rgbMatch[3], 10);
  } else if (colorStr.startsWith('#')) {
    const hex = colorStr.slice(1);
    r = parseInt(hex.slice(0, 2), 16);
    g = parseInt(hex.slice(2, 4), 16);
    b = parseInt(hex.slice(4, 6), 16);
  }
  const dr = Math.max(0, Math.round(r * (1 - factor)));
  const dg = Math.max(0, Math.round(g * (1 - factor)));
  const db = Math.max(0, Math.round(b * (1 - factor)));
  return `rgb(${dr}, ${dg}, ${db})`;
}

async function init() {
  try {
    const response = await fetch('bostanli-map.svg');
    if (!response.ok) throw new Error(`Failed to load SVG: ${response.status}`);

    const mapContainer = document.getElementById('map');
    mapContainer.innerHTML = await response.text();
    state.svg = mapContainer.querySelector('svg');

    if (!state.svg) throw new Error('SVG root element not found.');

    setupTramTracks();
    setupFerryLayer();
    setupTrafficAndPedestrianLayers();
    styleInteractivePois();
    setupLayerToggles();
    setupTooltips();
    setupControls();

    render();
    requestAnimationFrame(() => {
      mapContainer.classList.add('map-ready');
    });
    requestAnimationFrame(loop);
  } catch (err) {
    console.error(err);
  }
}

function setupTramTracks() {
  const pointsGroup = state.svg.getElementById('Tram_x5F_Points');
  pointsGroup.setAttribute('clip-path', 'url(#SVGID_16_)');

  const defs = getOrCreateDefs();

  state.pathOut = createSvgElement('path', {
    d: pointsToPathData(TRACKS.toCigli),
    fill: 'none'
  });
  defs.appendChild(state.pathOut);

  state.pathIn = createSvgElement('path', {
    d: pointsToPathData(TRACKS.toAlaybey),
    fill: 'none'
  });
  defs.appendChild(state.pathIn);
}

function setupFerryLayer() {
  const defs = getOrCreateDefs();
  state.ferryPaths = [];

  FERRY_LINES.forEach((line) => {
    const rawEl = state.svg.getElementById(line.id);
    if (!rawEl) return;

    const d = elementToPathData(rawEl);
    if (!d) return;

    const helperPath = createSvgElement('path', { d, fill: 'none' });
    defs.appendChild(helperPath);

    const len = helperPath.getTotalLength();
    const pStart = helperPath.getPointAtLength(0);
    const pEnd = helperPath.getPointAtLength(len);

    const distStart = Math.hypot(pStart.x - PIER_COORD.x, pStart.y - PIER_COORD.y);
    const distEnd = Math.hypot(pEnd.x - PIER_COORD.x, pEnd.y - PIER_COORD.y);

    state.ferryPaths.push({
      ...line,
      path: helperPath,
      len,
      activeSpan: Math.min(len, line.visibleLen),
      pierAtEnd: distEnd <= distStart
    });
  });

  const ferryGroup = state.svg.getElementById('Ferry_x5F_Route');
  if (ferryGroup) {
    const clippedInner = ferryGroup.querySelector('.st13') || ferryGroup;
    const vesselsGroup = createSvgElement('g', { id: 'Ferry_Vessels' });
    clippedInner.appendChild(vesselsGroup);
  }
}

function setupTrafficAndPedestrianLayers() {
  const defs = getOrCreateDefs();

  const grad = createSvgElement('radialGradient', { id: 'pedHeatGrad' });
  grad.innerHTML = `
    <stop offset="0%"   stop-color="#9c27b0" stop-opacity="0.50"/>
    <stop offset="55%"  stop-color="#e91e63" stop-opacity="0.22"/>
    <stop offset="100%" stop-color="#e91e63" stop-opacity="0"/>
  `;
  defs.appendChild(grad);

  const pedGroup = createSvgElement('g', {
    id: 'Pedestrian_Density',
    'clip-path': 'url(#SVGID_16_)'
  });

  PEDESTRIAN_ZONES.forEach((zone) => {
    const g = createSvgElement('g', {
      transform: `translate(${zone.x}, ${zone.y}) scale(1, 0.58)`
    });
    const circle = createSvgElement('circle', {
      id: `ped-${zone.id}`,
      r: zone.baseR,
      fill: 'url(#pedHeatGrad)'
    });
    g.appendChild(circle);
    pedGroup.appendChild(g);
  });

  const streetsLayer = state.svg.getElementById('Streets');
  state.svg.insertBefore(pedGroup, streetsLayer);

  const trafficGroup = createSvgElement('g', {
    id: 'Traffic_Overlay',
    'clip-path': 'url(#SVGID_14_)'
  });
  state.trafficTracks = [];

  state.svg.querySelectorAll('#Streets .st15').forEach((el, idx) => {
    const d = elementToPathData(el);
    if (!d) return;

    const helperPath = createSvgElement('path', { d, fill: 'none' });
    defs.appendChild(helperPath);

    const len = helperPath.getTotalLength();
    if (len > 25) {
      state.trafficTracks.push({
        path: helperPath,
        len,
        phase: (idx * 37) % 100
      });
    }
  });

  const tramRoute = state.svg.getElementById('Tram_x5F_Route');
  state.svg.insertBefore(trafficGroup, tramRoute);
}

function styleInteractivePois() {
  Object.keys(POI_INFO).forEach((id) => {
    const el = state.svg.getElementById(id);
    if (!el) return;

    const shapes = el.tagName.toLowerCase() === 'g'
      ? Array.from(el.querySelectorAll('polygon, rect, path'))
      : [el];

    shapes.forEach((shape) => {
      const computedFill = window.getComputedStyle(shape).fill;
      const darkerStroke = darkenColor(computedFill, 0.25);
      shape.style.stroke = darkerStroke;
      shape.style.strokeWidth = '1.25px';
      shape.style.strokeDasharray = '3 2';
    });
  });
}

function setupLayerToggles() {
  document.querySelectorAll('input[data-layer]').forEach((checkbox) => {
    checkbox.addEventListener('change', (e) => {
      const layer = state.svg.getElementById(e.target.dataset.layer);
      if (layer) layer.style.display = e.target.checked ? '' : 'none';
    });
  });
}

function showTooltip(text, x, y, isLight = false) {
  const tooltip = document.getElementById('tooltip');
  tooltip.textContent = text;
  tooltip.classList.toggle('tooltip-light', isLight);
  tooltip.hidden = false;

  const pad = 12;
  const rect = tooltip.getBoundingClientRect();
  let left = x + pad;
  let top = y + pad;
  if (left + rect.width > window.innerWidth - 8) {
    left = x - rect.width - pad;
  }
  if (top + rect.height > window.innerHeight - 8) {
    top = y - rect.height - pad;
  }
  tooltip.style.left = `${left}px`;
  tooltip.style.top = `${top}px`;
}

function hideTooltip() {
  const tooltip = document.getElementById('tooltip');
  tooltip.hidden = true;
}

function setupTooltips() {
  state.svg.querySelectorAll('#Stops polygon').forEach((poly, idx) => {
    poly.style.cursor = 'pointer';
    poly.dataset.tip = STOP_LABELS[idx] || 'Station';
    poly.dataset.tipTheme = 'dark';
  });

  Object.entries(POI_INFO).forEach(([id, label]) => {
    const el = state.svg.getElementById(id);
    if (!el) return;
    el.dataset.tip = label;
    el.dataset.tipTheme = 'dark';
    el.querySelectorAll('polygon, rect, path').forEach((child) => {
      child.dataset.tip = label;
      child.dataset.tipTheme = 'dark';
    });
  });

  document.querySelectorAll('.legend-item[data-tip]').forEach((item) => {
    item.dataset.tipTheme = 'light';
  });

  document.addEventListener('pointermove', (e) => {
    state.pointerX = e.clientX;
    state.pointerY = e.clientY;
    syncTooltipAtPointer();
  });

  document.addEventListener('pointerleave', () => {
    state.pointerX = null;
    state.pointerY = null;
    hideTooltip();
  });
}

function syncTooltipAtPointer() {
  if (state.pointerX === null || state.pointerY === null) return;
  const target = document.elementFromPoint(state.pointerX, state.pointerY);
  const tipHost = target ? target.closest('[data-tip]') : null;

  if (tipHost && tipHost.dataset.tip) {
    const isLight = tipHost.dataset.tipTheme === 'light';
    showTooltip(tipHost.dataset.tip, state.pointerX, state.pointerY, isLight);
  } else {
    hideTooltip();
  }
}

function setupControls() {
  const playBtn = document.getElementById('play');
  const scrubber = document.getElementById('time-scrubber');
  const sundayCheck = document.getElementById('is-sunday');

  playBtn.addEventListener('click', () => {
    state.isPlaying = !state.isPlaying;
    playBtn.textContent = state.isPlaying ? '⏸ Pause' : '➔ Run';
    if (state.isPlaying) state.lastFrameTime = null;
  });

  scrubber.addEventListener('input', (e) => {
    state.simMinutes = parseFloat(e.target.value);
    render();
  });

  sundayCheck.addEventListener('change', render);
}

function loop(now) {
  if (state.isPlaying) {
    if (state.lastFrameTime !== null) {
      const dtSec = (now - state.lastFrameTime) / 1000;
      const speed = parseFloat(document.getElementById('speed-select').value);
      state.simMinutes += (dtSec / 60) * speed;
      if (state.simMinutes > 1545) state.simMinutes = 360;
      document.getElementById('time-scrubber').value = state.simMinutes;
    }
    state.lastFrameTime = now;
    render();
  }
  requestAnimationFrame(loop);
}

function getTrafficLevel(mins, isSunday) {
  const h = (mins % 1440) / 60;
  if (isSunday) {
    if (h < 10) return 0.15;
    if (h < 14) return 0.45;
    if (h < 20) return 0.72;
    return 0.30;
  }
  const morning = Math.exp(-Math.pow((h - 8.25) / 1.1, 2)) * 0.75;
  const evening = Math.exp(-Math.pow((h - 18.0) / 1.4, 2)) * 0.95;
  const midday  = (h >= 10 && h <= 16) ? 0.42 : 0.15;
  return Math.min(1, Math.max(midday, morning, evening));
}

function getTrafficColor(level) {
  const factor = 1 - level * 0.25;
  const r = Math.round(245 * factor);
  const g = Math.round(158 * factor);
  const b = Math.round(11 * factor);
  return `rgb(${r}, ${g}, ${b})`;
}

function getPedestrianIntensity(mins, isSunday, type, ferryUnloading) {
  const h = (mins % 1440) / 60;
  if (type === 'transit') {
    const commute = isSunday
      ? Math.exp(-Math.pow((h - 16.5) / 3.0, 2)) * 0.85
      : Math.max(
          Math.exp(-Math.pow((h - 8.3) / 1.2, 2)) * 0.9,
          Math.exp(-Math.pow((h - 18.2) / 1.5, 2)) * 1.0
        );
    const surge = ferryUnloading ? 0.35 : 0;
    return Math.min(1.2, Math.max(0.15, commute + surge));
  }
  if (type === 'commercial') {
    return Math.max(0.1, Math.exp(-Math.pow((h - 16.0) / 3.5, 2)) * (isSunday ? 0.95 : 0.85));
  }
  if (type === 'waterfront') {
    return Math.max(0.1, Math.exp(-Math.pow((h - 19.0) / 2.6, 2)) * (isSunday ? 1.15 : 0.95));
  }
  return 0.3;
}

function render() {
  const mins = state.simMinutes;
  const isSunday = document.getElementById('is-sunday').checked;

  renderClock(mins);
  const ferryUnloading = renderFerries(mins, isSunday);
  renderTrafficDots(mins, isSunday);
  renderPedestrianHeat(mins, isSunday, ferryUnloading);
  renderTrams(mins, isSunday);

  syncTooltipAtPointer();
}

function renderClock(mins) {
  const total = Math.floor(mins) % 1440;
  const hh = String(Math.floor(total / 60)).padStart(2, '0');
  const mm = String(total % 60).padStart(2, '0');
  document.getElementById('sim-clock').textContent = `${hh}:${mm}`;
}

function renderFerries(mins, isSunday) {
  const vesselsGroup = state.svg.getElementById('Ferry_Vessels');
  if (!vesselsGroup) return false;

  const frag = document.createDocumentFragment();
  const transitMins = 5.5;
  const dwellMins = 3.0;
  let anyDocked = false;

  for (const line of state.ferryPaths) {
    const arrivals = buildLineArrivals(line, isSunday);

    for (const arr of arrivals) {
      const approachStart = arr - transitMins;
      const departStart = arr + dwellMins;
      const departEnd = departStart + transitMins;

      if (mins >= approachStart && mins <= departEnd) {
        let progressToPier = 1;
        let isDocked = false;
        let directionLabel = `To Bostanlı (from ${line.dest})`;

        if (mins < arr) {
          progressToPier = (mins - approachStart) / transitMins;
          directionLabel = `To Bostanlı (from ${line.dest})`;
        } else if (mins <= departStart) {
          progressToPier = 1;
          isDocked = true;
          anyDocked = true;
          directionLabel = `Bostanlı ➔ ${line.dest} (Boarding)`;
        } else {
          progressToPier = 1 - (mins - departStart) / transitMins;
          directionLabel = `To ${line.dest}`;
        }

        const distFromPier = (1 - progressToPier) * line.activeSpan;
        const dist = line.pierAtEnd
          ? line.len - distFromPier
          : distFromPier;

        const pt = line.path.getPointAtLength(dist);
        frag.appendChild(createVehicleMarker(pt.x, pt.y, FERRY_COLOR, directionLabel, isDocked));
      }
    }
  }

  vesselsGroup.innerHTML = '';
  vesselsGroup.appendChild(frag);
  return anyDocked;
}

function renderTrafficDots(mins, isSunday) {
  const trafficGroup = state.svg.getElementById('Traffic_Overlay');
  if (!trafficGroup || trafficGroup.style.display === 'none') return;

  const level = getTrafficLevel(mins, isSunday);
  const spacing = 64 - level * 44;
  const flowSpeed = 160 - level * 120;
  const dotColor = getTrafficColor(level);

  const frag = document.createDocumentFragment();
  for (const track of state.trafficTracks) {
    const offset = ((mins * flowSpeed) + track.phase) % spacing;
    for (let d = offset; d < track.len; d += spacing) {
      const pt = track.path.getPointAtLength(d);
      frag.appendChild(createSvgElement('circle', {
        cx: pt.x.toFixed(1),
        cy: pt.y.toFixed(1),
        r: '2.0',
        fill: dotColor,
        'fill-opacity': '0.9'
      }));
    }
  }

  trafficGroup.innerHTML = '';
  trafficGroup.appendChild(frag);
}

function renderPedestrianHeat(mins, isSunday, ferryUnloading) {
  for (const zone of PEDESTRIAN_ZONES) {
    const circle = state.svg.getElementById(`ped-${zone.id}`);
    if (!circle) continue;
    const isPier = zone.id === 'iskele';
    const intensity = getPedestrianIntensity(mins, isSunday, zone.type, isPier && ferryUnloading);
    circle.setAttribute('r', (zone.baseR * (0.5 + intensity * 0.85)).toFixed(1));
    circle.setAttribute('opacity', Math.min(1, 0.25 + intensity * 0.75).toFixed(2));
  }
}

function renderTrams(mins, isSunday) {
  const departures = buildTramDepartures(isSunday);
  const pointsGroup = state.svg.getElementById('Tram_x5F_Points');
  const frag = document.createDocumentFragment();

  const lenOut = state.pathOut.getTotalLength();
  const lenIn = state.pathIn.getTotalLength();

  for (const dep of departures) {
    // Outbound leg (departing Alaybey -> heading toward Çiğli)
    const outStart = dep + LEG_TIMING.toCigli.enter;
    const outEnd = dep + LEG_TIMING.toCigli.exit;
    if (mins >= outStart && mins <= outEnd) {
      const ratio = 1 - (mins - outStart) / (outEnd - outStart);
      const pt = state.pathOut.getPointAtLength(ratio * lenOut);
      frag.appendChild(createVehicleMarker(pt.x, pt.y, TRAM_TO_CIGLI_COLOR, 'To Çiğli', false));
    }

    // Inbound leg (returning from Çiğli loop -> heading toward Alaybey)
    const inStart = dep + LEG_TIMING.toAlaybey.enter;
    const inEnd = dep + LEG_TIMING.toAlaybey.exit;
    if (mins >= inStart && mins <= inEnd) {
      const ratio = 1 - (mins - inStart) / (inEnd - inStart);
      const pt = state.pathIn.getPointAtLength(ratio * lenIn);
      frag.appendChild(createVehicleMarker(pt.x, pt.y, TRAM_TO_ALAYBEY_COLOR, 'To Alaybey', false));
    }
  }

  pointsGroup.innerHTML = '';
  pointsGroup.appendChild(frag);
}

function createVehicleMarker(x, y, color, label, isDocked) {
  const g = createSvgElement('g', {
    transform: `translate(${x.toFixed(1)}, ${y.toFixed(1)})`,
    class: 'vehicle-marker',
    'data-tip': label,
    'data-tip-theme': 'dark',
    style: 'cursor: pointer;'
  });

  g.appendChild(createSvgElement('circle', {
    r: isDocked ? '10.5' : '8.5',
    fill: color,
    'fill-opacity': isDocked ? '0.38' : '0.26'
  }));

  g.appendChild(createSvgElement('circle', {
    r: '4.6',
    fill: color,
    stroke: '#ffffff',
    'stroke-width': '1.7'
  }));

  return g;
}

init();