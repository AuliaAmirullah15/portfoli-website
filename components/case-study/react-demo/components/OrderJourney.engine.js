import uberEats from '../../../../assets/images/logos/uber-eats.png';
import justEat from '../../../../assets/images/logos/just-eat.png';
import deliveroo from '../../../../assets/images/logos/deliveroo.png';
import clickAndCollect from '../../../../assets/images/logos/click-and-collect.svg';

const assetUrl = asset => typeof asset === 'string' ? asset : asset.src;
const LOGOS = [uberEats, justEat, deliveroo, clickAndCollect].map(assetUrl);

// Draws into the markup rendered by OrderJourney.jsx. Returns a function that stops it again.
export default function startOrderJourney() {
  const controller = new AbortController();
  const { signal } = controller;
  let raf = 0;
  // everything added from here on is removed on stop
  const filled = ['stage', 'track', 'dots', 'feed', 'alerts'].map(id => document.getElementById(id)).filter(Boolean);
  const before = filled.map(node => [node, [...node.childNodes]]);

const NS = 'http://www.w3.org/2000/svg';
const BLUE = '#00558f', AMBER = '#fdb71a';
const STEPS = [
  { x: 200,  y: 340, t: 'A customer orders',     b: ['Uber Eats, Just Eat, Deliveroo', 'or click and collect'], c: 'is placed by a customer' },
  { x: 600,  y: 340, t: 'One order model',       b: ['Each partner has its own service,', 'all speaking one model'], c: 'becomes a Greggs order' },
  { x: 1000, y: 340, t: 'To the hub',            b: ['Cloud NATS, over TLS with', 'HMAC-issued credentials'], c: 'is published to cloud NATS' },
  { x: 1400, y: 340, t: 'The shop pulls it',     b: ['Only its own orders,', 'picked out by subject'], c: 'is pulled by its shop' },
  { x: 1400, y: 530, t: 'The kitchen gets it',   b: ['Saved, then sent to the screen;', 'delivery orders kept 3 days'], c: 'shows on the kitchen screen' },
  { x: 1000, y: 530, t: 'Ready, then complete',  b: ['Sent to cloud NATS over TLS;', 'buffered locally if the shop is offline'], c: 'is ready, then complete' },
  { x: 600,  y: 530, t: 'Cloud services',        b: ['Partner service handles the update;', 'Service Bus feeds finance reports'], c: 'reaches cloud services' },
  { x: 200,  y: 530, t: 'The partner is told',   b: ['JetStream redelivers after NAK', 'until the partner responds'], c: 'is confirmed to the partner' }
];

function el(name, attrs, parent, text) {
  const node = document.createElementNS(NS, name);
  for (const k in attrs) node.setAttribute(k, attrs[k]);
  if (text !== undefined) node.textContent = text;
  if (parent) parent.appendChild(node);
  return node;
}

// Simple line icons on a 24 x 24 grid.
const ICONS = {
  phone: 'M7 2h10a2 2 0 012 2v16a2 2 0 01-2 2H7a2 2 0 01-2-2V4a2 2 0 012-2zM10 18h4',
  cloud: 'M7 18h10a4 4 0 000-8 6 6 0 00-11.5 1.5A3.5 3.5 0 007 18z',
  shop: 'M3 10l2-6h14l2 6M3 10h18M5 10v10h14V10M10 20v-6h4v6',
  screen: 'M3 4h18v12H3zM9 20h6M12 16v4',
  receipt: 'M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6',
  bag: 'M5 8h14l-1 13H6zM9 8V6a3 3 0 016 0v2',
  chart: 'M4 20h16M7 20v-7M12 20V5M17 20v-11',
  bell: 'M6 16v-5a6 6 0 0112 0v5l2 2H4zM10 21h4',
  key: 'M8 12a4 4 0 100-8 4 4 0 000 8zM11 11l9 9M16 16l3-3',
  mail: 'M3 6h18v12H3zM3 7l9 7 9-7',
  warning: 'M12 3l10 17H2zM12 10v4M12 17v.5',
  bucket: 'M4 6h16l-2 15H6zM4 6c0-4 16-4 16 0',
  car: 'M4 16v-4l2-5h12l2 5v4zM4 12h16M7 16v3M17 16v3',
  till: 'M5 4h9v5H5zM4 13h16v7H4zM9 9v4'
};
function icon(parent, name, x, y, size, colour) {
  const g = el('g', { transform: `translate(${x - size / 2},${y - size / 2}) scale(${size / 24})` }, parent);
  el('path', { d: ICONS[name], fill: 'none', stroke: colour, 'stroke-width': 2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, g);
  return g;
}
// Logos are built into the page so it works on its own.
function logo(parent, data, x, y, w, h, loaded) {
  el('image', { href: data, x: x - w / 2, y: y - h / 2, width: w, height: h }, parent);
  if (loaded) loaded();
}
const STEP_ICONS = ['phone', 'receipt', 'cloud', 'shop', 'screen', 'bag', 'chart', 'bell'];

const track = document.getElementById('track');
const dots = document.getElementById('dots');
// Events appear as short pills, newest first, then fade away.
const feed = document.getElementById('feed'), alerts = document.getElementById('alerts');
function post(text) {
  if (feed.firstElementChild?.textContent === text) return;
  const item = document.createElement('li');
  item.textContent = text;
  item.addEventListener('animationend', () => item.remove());
  feed.prepend(item);
  while (feed.children.length > 3) feed.lastElementChild.remove();
}
// A failure stays listed for as long as it is switched on.
function showAlerts(texts) {
  if ([...alerts.children].map(item => item.textContent).join('|') === texts.join('|')) return;
  alerts.replaceChildren(...texts.map(text => Object.assign(document.createElement('li'), { textContent: text })));
}

const segments = [];
for (let i = 0; i < 7; i++) {
  const a = STEPS[i], b = STEPS[i + 1];
  segments[i] = el('line', { x1: a.x, y1: a.y, x2: b.x, y2: b.y, stroke: i < 4 ? BLUE : AMBER, 'stroke-width': 8, 'stroke-linecap': 'round', opacity: .35 }, track);
}
const stations = [];
const rings = STEPS.map((s, i) => {
  const station = stations[i] = el('g', {}, track);
  const colour = i < 4 ? BLUE : AMBER;
  const top = i < 4;
  const ring = el('circle', { cx: s.x, cy: s.y, r: 40, fill: '#fff', stroke: colour, 'stroke-width': 7 }, station);
  icon(station, STEP_ICONS[i], s.x, s.y, 42, colour);
  el('circle', { cx: s.x - 42, cy: s.y - 38, r: 23, fill: colour }, station);
  el('text', { x: s.x - 42, y: s.y - 28, 'text-anchor': 'middle', style: `font-size:29px;font-weight:700;fill:${top ? '#fff' : '#00263e'}` }, station, i + 1);
  const y = top ? 166 : 650;
  el('text', { x: s.x, y, 'text-anchor': 'middle', class: 'title' }, station, s.t);
  s.b.forEach((line, n) => el('text', { x: s.x, y: y + 32 + n * 25, 'text-anchor': 'middle', class: 'body' }, station, line));
  return ring;
});

// Partner logos sit above the first step.
LOGOS.forEach((file, i) => logo(stations[0], file, STEPS[0].x - 114 + i * 76, 118, 68, 40));

const status = [1, 2, 5, 6].reduce((m, i) => {
  m[i] = el('text', { x: i === 6 ? (STEPS[6].x + STEPS[7].x) / 2 : STEPS[i].x, y: i < 4 ? 268 : 600, 'text-anchor': 'middle', style: 'font-size:18px;font-weight:700;fill:#b3261e' }, track, '');
  return m;
}, {});


let orders = [], nextId = 41, spawnIn = 0, followed = null;
let playing = !matchMedia('(prefers-reduced-motion: reduce)').matches;
let offline = false, partnerDown = false, speed = 1;
let natsDown = false;
const reconnect = { offline: 0, nats: 0 };

function spawn() {
  const g = el('g', {}, dots);
  const halo = el('circle', { r: 30, fill: 'none', stroke: '#00263e', 'stroke-width': 3, 'stroke-dasharray': '6 5' }, g);
  const body = el('circle', { r: 22, fill: BLUE, stroke: '#fff', 'stroke-width': 3 }, g);
  const label = el('text', { y: 6, 'text-anchor': 'middle', style: 'font-size:15px;font-weight:700' }, g, '#' + nextId);
  const order = { id: nextId++, step: 0, t: 0, dwell: 1, g, halo, body, label };
  orders.push(order);
  if (!followed) followed = order;
}

// Where an order has to wait because something is down.
function held(step) {
  // NATS down also stops the publish itself (step 2 to 3), which then waits in the outbox.
  return (offline && (step === 2 || step === 5)) || (natsDown && (step === 1 || step === 2 || step === 5));
}

// An unavailable partner leaves the cloud service's JetStream message pending.
const atPartner = o => partnerDown && o.step === 6 && o.t === 0.5;

function update(dt) {
  if (tour) return tourMove(dt);
  for (const key in reconnect) {
    if (reconnect[key] <= 0) continue;
    reconnect[key] -= dt;
    if (reconnect[key] <= 0) { if (key === 'offline') offline = false; else natsDown = false; }
  }
  spawnIn -= dt;
  if (spawnIn <= 0 && orders.length < 7) { spawn(); spawnIn = 2.6; }

  for (const o of orders) {
    if (o.dwell > 0) { o.dwell -= dt; continue; }
    if (o.step === 7) { o.done = true; continue; }
    if (o.t === 0 && held(o.step)) continue;
    if (atPartner(o)) {
      continue;
    }
    const next = o.t + dt * 0.8;
    o.t = partnerDown && o.step === 6 && o.t < 0.5 && next >= 0.5 ? 0.5 : next;
    if (o.t >= 1) { o.step++; o.t = 0; o.dwell = o.step === 7 ? 1.4 : 0.8; }
  }
  orders.filter(o => o.done).forEach(o => o.g.remove());
  orders = orders.filter(o => !o.done);
  if (!orders.includes(followed)) followed = orders[orders.length - 1] || null;
}

function draw() {
  const waiting = {};
  for (const o of orders) {
    const a = STEPS[o.step], b = STEPS[Math.min(o.step + 1, 7)];
    const k = o.t * o.t * (3 - 2 * o.t);
    let x = a.x + (b.x - a.x) * k, y = a.y + (b.y - a.y) * k;
    const stuck = tour ? o.parked : atPartner(o) || (o.t === 0 && o.dwell <= 0 && held(o.step));
    if (stuck) {
      const n = waiting[o.step] = (waiting[o.step] || 0) + 1;
      x += ((n - 1) % 4) * 38 - 57;
      y += (o.step < 4 ? 70 : -70) + Math.floor((n - 1) / 4) * (o.step < 4 ? 40 : -40);
    }
    const colour = o.step < 4 ? BLUE : AMBER;
    o.g.setAttribute('transform', `translate(${x},${y}) scale(${stuck ? .8 : 1})`);
    o.body.setAttribute('fill', colour);
    o.label.style.fill = o.step < 4 ? '#fff' : '#00263e';
    o.halo.style.display = o === followed ? '' : 'none';
  }
  rings.forEach((ring, i) => {
    const active = orders.some(o => o.step === i && o.t === 0);
    ring.setAttribute('r', active ? 48 : 40);
    ring.setAttribute('fill', active ? (i < 4 ? '#d9ecf8' : '#fff0c9') : '#fff');
  });
  const back = reconnect.offline > 0 || reconnect.nats > 0;
  status[1].textContent = reconnect.nats > 0 ? 'Reconnecting over TLS…' : natsDown ? 'Waiting in outbox, jitter retry' : '';
  status[2].textContent = back ? 'Reconnecting over TLS…' : natsDown ? 'Cloud NATS is down' : offline ? 'Held in the cloud stream' : '';
  status[5].textContent = offline || natsDown ? 'Held in the shop buffer' : '';
  status[6].textContent = partnerDown ? 'NAK (pending redelivery)' : '';
  const active = [
    natsDown && 'Cloud NATS down: orders wait in the outbox and retry',
    offline && 'Shop offline: the cloud keeps new orders, the shop holds updates',
    partnerDown && 'Partner unavailable: cloud service NAKs; JetStream holds and redelivers'
  ].filter(Boolean);
  showAlerts(tour ? [] : active);
  if (tour && partnerDown) status[6].textContent = tour[step].parked ? 'NAK (pending redelivery)' : 'JetStream redelivers';
  const waitingNow = followed && followed.t === 0 && followed.dwell <= 0 && held(followed.step);
  if (followed && !tour) post(`#${followed.id} ${waitingNow ? 'is waiting for the connection' : STEPS[followed.step].c}`);
}

let last = null;
function frame(now) {
  const dt = last === null ? 0 : Math.min((now - last) / 1000, .1);
  last = now;
  if (playing) update(dt * speed);
  draw();
  raf = requestAnimationFrame(frame);
}

const playButton = document.getElementById('play');
function setPlaying(value) { playing = value; playButton.textContent = value ? 'Pause' : 'Play'; label('play', value ? 'pause' : 'play'); feed.classList.toggle('paused', !value); }
playButton.onclick = () => setPlaying(!playing);
function toggle(id, apply) {
  const button = document.getElementById(id);
  button.onclick = () => {
    const on = button.getAttribute('aria-pressed') !== 'true';
    button.setAttribute('aria-pressed', on);
    apply(on);
  };
}
toggle('offline', on => {
  if (on) { offline = true; reconnect.offline = 0; }
  else reconnect.offline = 2.5;
});
toggle('nats', on => {
  if (on) { natsDown = true; reconnect.nats = 0; }
  else reconnect.nats = 2.5;
});

// A guided tour: one order, one station at a time. `from` and `to` are [station, part of the way on].
const TOURS = {
  normal: [
    { say: 'A customer orders, on a delivery app or with click and collect.', from: [0], to: [0] },
    { say: 'The partner\'s own service turns it into one Greggs order model.', from: [0], to: [1] },
    { say: 'The partner service publishes directly to cloud NATS over TLS.', from: [1], to: [2] },
    { say: 'The shop pulls its own orders, picked out by subject.', from: [2], to: [3] },
    { say: 'The order is saved, then sent to the kitchen screen.', from: [3], to: [4] },
    { say: 'When the shop is online, ready and complete updates go straight to cloud NATS over TLS.', from: [4], to: [5] },
    { say: 'The cloud service handles partner updates. Finance reporting has a separate Service Bus feed.', from: [5], to: [6] },
    { say: 'The partner is told after its cloud service has processed the update.', from: [6], to: [7] }
  ],
  offline: [
    { say: 'The shop loses internet. New orders wait in the cloud stream.', from: [1], to: [2], down: 'offline', parked: true },
    { say: 'Ready and complete updates wait in the shop buffer.', from: [4], to: [5], down: 'offline', parked: true },
    { say: 'When internet returns, the shop resumes its pull and cloud-held orders arrive.', from: [2], to: [3] },
    { say: 'Buffered shop updates then flush to cloud NATS over TLS.', from: [4], to: [5] }
  ],
  nats: [
    { say: 'Cloud NATS is down. The order waits in the outbox and is retried with jitter backoff.', from: [0], to: [1], down: 'nats', parked: true },
    { say: 'The shop holds its own updates in its buffer.', from: [4], to: [5], down: 'nats', parked: true },
    { say: 'NATS is back: the outbox publishes the order.', from: [1], to: [2] },
    { say: 'The shop buffer also flushes updates to cloud NATS.', from: [4], to: [5] }
  ],
  partner: [
    { say: 'The shop update reaches cloud NATS over TLS as usual.', from: [4], to: [5] },
    { say: 'JetStream delivers the update to the cloud partner service.', from: [5], to: [6] },
    { say: 'The partner is unavailable. Its cloud service NAKs the message, leaving it pending in JetStream.', from: [6], to: [6, .5], down: 'partner', parked: true },
    { say: 'When the partner is available, JetStream redelivers to the cloud service and it completes the update.', from: [6, .5], to: [7] }
  ]
};
let tour = null, step = 0, clock = 0;
const card = document.getElementById('tour'), picker = document.getElementById('tour-pick');

function clearOrders() {
  orders.forEach(order => order.g.remove());
  orders = []; followed = null; nextId = 41; spawnIn = 0;
  offline = false; natsDown = false; partnerDown = false;
  reconnect.offline = 0; reconnect.nats = 0;
}
// The dot travels to the step's station, rests, then does it again.
function tourMove(dt) {
  const now = tour[step], order = orders[0];
  const [a, at = 0] = now.from, [b, bt = 0] = now.to;
  const start = a + at, end = b + bt;
  clock = (clock + dt) % 2.8;
  const where = start + (end - start) * Math.min(clock / 1.2, 1);
  order.step = Math.floor(where);
  order.t = where - order.step;
  order.parked = now.parked && clock >= 1.2;
}
function showStep(n) {
  step = n; clock = 0;
  const now = tour[n];
  clearOrders();
  spawn();
  offline = now.down === 'offline'; natsDown = now.down === 'nats'; partnerDown = now.down === 'partner';
  tourMove(0);
  const end = now.to[0] + (now.to[1] ? 1 : 0);
  const lit = [now.from[0], now.to[0], end];
  stations.forEach((station, i) => { station.style.opacity = lit.includes(i) ? '' : .15; });
  Object.entries(status).forEach(([i, text]) => { text.style.opacity = lit.includes(+i) ? '' : .15; });
  segments.forEach((segment, i) => { segment.style.opacity = lit.includes(i) && lit.includes(i + 1) ? '' : .08; });
  document.getElementById('tourCount').textContent = `Step ${n + 1} of ${tour.length}`;
  document.getElementById('tourText').textContent = now.say;
  document.getElementById('tour-back').disabled = n === 0;
  document.getElementById('tour-next').textContent = n === tour.length - 1 ? 'Finish' : 'Next';
}
function pickTour(name) { picker.value = name; tour = TOURS[name]; showStep(0); }
function releaseSwitches() {
  ['offline', 'nats', 'partner'].forEach(id => document.getElementById(id).setAttribute('aria-pressed', 'false'));
}
function startTour() {
  // if a failure is switched on, tour that one
  const failing = ['offline', 'nats', 'partner'].find(id => document.getElementById(id).getAttribute('aria-pressed') === 'true');
  releaseSwitches();
  feed.replaceChildren();
  card.hidden = false;
  setPlaying(true);
  pickTour(failing || 'normal');
  document.getElementById('tour-next').focus();
}
function endTour() {
  if (!tour) return;
  tour = null;
  card.hidden = true;
  [...stations, ...segments, ...Object.values(status)].forEach(part => { part.style.opacity = ''; });
  clearOrders();
  for (let i = 0; i < 160; i++) update(.1);
}
document.getElementById('tour-start').onclick = startTour;
document.getElementById('tour-next').onclick = () => (step === tour.length - 1 ? endTour() : showStep(step + 1));
document.getElementById('tour-back').onclick = () => showStep(step - 1);
document.getElementById('tour-end').onclick = endTour;
picker.onchange = () => pickTour(picker.value);
addEventListener('keydown', event => { if (event.key === 'Escape') endTour(); }, { signal });
// using any other control leaves the tour first
for (const bar of document.querySelectorAll('.controls, .failures')) {
  bar.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (button && !['play', 'tour-start'].includes(button.id)) endTour();
  }, { capture: true, signal });
}

// Icons on the buttons, drawn from the same paths as the diagram.
Object.assign(ICONS, {
  play: 'M7 4l13 8-13 8z',
  pause: 'M8 5v14M16 5v14',
  restart: 'M4 12a8 8 0 1 0 3-6M4 3v5h5',
  wifi: 'M3 9a14 14 0 0118 0M6.5 13a9 9 0 0111 0M10 17a3 3 0 014 0M4 21L20 3',
  grid: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',
  tour: 'M5 21V4M5 4h13l-3 4 3 4H5'
});
function label(id, name) {
  const button = document.getElementById(id);
  button.querySelector('svg')?.remove();
  const art = el('svg', { viewBox: '0 0 24 24', 'aria-hidden': 'true', class: 'glyph' });
  el('path', { d: ICONS[name], fill: 'none', stroke: 'currentColor', 'stroke-width': 2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, art);
  button.prepend(art);
}
[['tour-start', 'tour'], ['restart', 'restart'], ['offline', 'wifi'], ['nats', 'cloud'], ['partner', 'phone']].forEach(([id, name]) => label(id, name));

document.getElementById('restart').onclick = () => {
  feed.replaceChildren();
  orders.forEach(order => order.g.remove());
  orders = []; followed = null; nextId = 41; spawnIn = 0;
  offline = false; natsDown = false; partnerDown = false;
  reconnect.offline = 0; reconnect.nats = 0;
  ['offline', 'nats', 'partner'].forEach(id => document.getElementById(id).setAttribute('aria-pressed', 'false'));
  setPlaying(true);
};
toggle('partner', on => { partnerDown = on; });
const SPEEDS = [['Very slow', .3], ['Slow', .6], ['Normal', 1], ['Fast', 1.7], ['Very fast', 2.6]];
document.getElementById('speed').oninput = event => {
  const [name, value] = SPEEDS[event.target.value - 1];
  speed = value;
  document.getElementById('speedName').textContent = name;
  event.target.setAttribute('aria-valuetext', name);
};

// Start with a few orders already on their way.
for (let i = 0; i < 160; i++) update(.1);
document.getElementById('diagram-fallback')?.remove();
setPlaying(playing);
raf = requestAnimationFrame(frame);

  return () => {
    cancelAnimationFrame(raf);
    controller.abort();
    for (const [node, kept] of before) node.replaceChildren(...kept);
  };
}
