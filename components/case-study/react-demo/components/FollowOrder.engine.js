import uberEats from '../../../../assets/images/logos/uber-eats.png';
import justEat from '../../../../assets/images/logos/just-eat.png';
import deliveroo from '../../../../assets/images/logos/deliveroo.png';
import clickAndCollect from '../../../../assets/images/logos/click-and-collect.svg';

const assetUrl = asset => typeof asset === 'string' ? asset : asset.src;
const LOGOS = [uberEats, justEat, deliveroo, clickAndCollect].map(assetUrl);

// Draws into the markup rendered by FollowOrder.jsx. Returns a function that stops it again.
export default function startFollowOrder() {
  const controller = new AbortController();
  const { signal } = controller;
  let raf = 0;
  // everything added from here on is removed on stop
  const filled = ['stage', 'track', 'dots', 'feed', 'alerts'].map(id => document.getElementById(id)).filter(Boolean);
  const before = filled.map(node => [node, [...node.childNodes]]);

const NS = 'http://www.w3.org/2000/svg';
const BLUE = '#00558f', AMBER = '#fdb71a', GREEN = '#4c8c2b', PURPLE = '#7a5fc7', RED = '#c0392b';
// Bright amber is for lines and dots; words need a darker one to be readable.
const ink = colour => (colour === AMBER ? '#8a5a00' : colour);
const svg = document.getElementById('stage');

function el(name, attrs, parent, text) {
  const node = document.createElementNS(NS, name);
  for (const k in attrs) node.setAttribute(k, attrs[k]);
  if (text !== undefined) node.textContent = text;
  if (parent) parent.appendChild(node);
  return node;
}
const zones = el('g', {}, svg), wires = el('g', {}, svg), boxes = el('g', {}, svg), dots = el('g', {}, svg);

function words(parent, x, y, text, size, extra = '') {
  return el('text', { x, y, 'text-anchor': 'middle', style: `font-size:${size}px;${extra}` }, parent, text);
}
function zone(x, y, w, h, label, colour) {
  el('rect', { x, y, width: w, height: h, rx: 18, fill: colour }, zones);
  el('text', { x: x + 16, y: y + 30, style: 'font-size:21px;font-weight:700;fill:#56687a' }, zones, label);
}
const nodes = {};
function box(id, cx, cy, w, h, title, sub, fill = '#fff', stroke = '#00263e') {
  const rect = el('rect', { x: cx - w / 2, y: cy - h / 2, width: w, height: h, rx: 12, fill, stroke, 'stroke-width': 2 }, boxes);
  words(boxes, cx, sub ? cy - 4 : cy + 7, title, 19, 'font-weight:700');
  const small = sub ? words(boxes, cx, cy + 20, sub, 15) : null;
  nodes[id] = { rect, small, sub, flash: 0 };
}

zone(210, 60, 765, 870, 'Azure cloud', '#f2f6fa');
zone(1045, 60, 660, 870, 'Greggs shop (edge)', '#eef4e8');
zone(630, 235, 330, 335, 'Cloud NATS hub', '#e3edf5');
zone(1080, 100, 280, 470, 'KMS NATS leaf node', '#e2ecd8');
zone(1440, 260, 240, 385, 'KMS Trading Service', '#e2ecd8');

// Each service's database, holding its orders and its outbox. Registered as a node so it can flash.
function database(id, x, y) {
  const style = { fill: '#fff4d1', stroke: '#00263e', 'stroke-width': 2 };
  const body = el('path', { d: `M${x - 42},${y - 14} v31 c0,9 84,9 84,0 v-31`, ...style }, boxes);
  el('ellipse', { cx: x, cy: y - 14, rx: 42, ry: 6, ...style }, boxes);
  words(boxes, x, y + 4, 'orders', 14, 'font-weight:700');
  words(boxes, x, y + 19, '+ outbox', 14, 'font-weight:700');
  nodes[id] = { rect: body, flash: 0 };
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
const NAMES = ['Uber Eats', 'Just Eat', 'Deliveroo', 'Click and collect'];
const SERVICES = ['Uber Eats Service', 'Just Eat Service', 'Deliveroo Service', 'Order Service'];
const ROWS = [180, 300, 420, 540];
ROWS.forEach((y, i) => {
  box('partner' + i, 100, y, 170, 62, NAMES[i]);
  const name = boxes.lastChild;
  logo(boxes, LOGOS[i], 100, y, 150, 48, () => name.remove());
  box('service' + i, 440, y, 210, 62, SERVICES[i]);
  el('line', { x1: 302, y1: y + 24, x2: 335, y2: y + 24, stroke: '#00263e', 'stroke-width': 2 }, boxes);
  database('db' + i, 260, y + 26);
});
const dbNote = ['worker sends', 'from outbox'].map((line, n) => words(boxes, 280, 620 + n * 20, line, 15, 'fill:#56687a'));
box('c2s', 795, 340, 290, 84, 'Cloud to Shop', 'stream, one subject per shop', '#dcebc8');
box('s2c', 795, 490, 290, 84, 'Shop to Cloud', 'stream: ready, complete', '#ffe8b0');
box('cred', 795, 680, 290, 80, 'Credential Service', 'HMAC in, JWT + nkey out', '#e6ddf7');
box('bus', 440, 720, 230, 62, 'Azure Service Bus', 'up to 10 deliveries');
box('reports', 440, 850, 270, 90, 'Reports and tracking', 'sales, enrichment, metrics', '#fff4d1');
box('dlq', 700, 850, 210, 90, 'Dead-letter queue', 'empty', '#fbe3df');
box('kv', 1220, 180, 240, 60, 'Delivery orders KV', 'kept 3 days', '#fff4d1');
box('kvStore', 1220, 250, 240, 60, 'In-store orders KV', 'order numbers too', '#fff4d1');
box('copy', 1220, 340, 240, 84, 'Cloud to Shop', 'shop copy', '#dcebc8');
box('local', 1220, 490, 240, 84, 'Shop buffer', 'used during an outage', '#ffe8b0');
box('ui', 1560, 170, 220, 90, 'KMS UI', 'waiting for orders');
box('delivery', 1560, 415, 210, 180, 'Delivery orders', 'pulls, ready, complete');
box('handling', 1560, 590, 210, 76, 'In-store orders', 'number, ready, complete');
box('instore', 1390, 690, 420, 74, 'orders.save (ORDERS account)', 'request and reply: order number comes back', '#d5ecfb');
const DEVICES = [1210, 1390, 1570];
['Kiosk', 'Drive-thru', 'Till'].forEach((n, i) => box('device' + i, DEVICES[i], 865, 170, 76, n, 'own NATS leaf node'));

// A round icon badge on the top left corner of a box, clear of its text.
function badge(id, name) {
  const rect = nodes[id].rect, x = +rect.getAttribute('x') + 6, y = +rect.getAttribute('y') + 2;
  el('circle', { cx: x, cy: y, r: 18, fill: '#fff', stroke: BLUE, 'stroke-width': 2 }, boxes);
  icon(boxes, name, x, y, 22, BLUE);
}
[0, 1, 2, 3].forEach(i => { badge('partner' + i, 'phone'); badge('service' + i, 'receipt'); });
Object.entries({ c2s: 'cloud', s2c: 'cloud', cred: 'key', bus: 'mail', reports: 'chart', dlq: 'warning', kv: 'bucket', kvStore: 'bucket',
  copy: 'shop', local: 'shop', ui: 'screen', delivery: 'bag', handling: 'bell', instore: 'receipt',
  device0: 'phone', device1: 'car', device2: 'till' }).forEach(([id, name]) => badge(id, name));

function wire(points, colour, dashed, label, lx, ly) {
  const line = el('polyline', { points: points.map(p => p.join(',')).join(' '), fill: 'none', stroke: colour, 'stroke-width': 3, opacity: .4, ...(dashed ? { 'stroke-dasharray': '7 6' } : {}) }, wires);
  const text = label ? words(boxes, lx, ly, label, 15, `fill:${ink(colour)};font-weight:700`) : null;
  return { line, text, colour, label };
}
const PATHS = {
  in: i => [[185, ROWS[i]], [335, ROWS[i]]],
  publish: i => [[545, ROWS[i]], [600, ROWS[i]], [600, 340], [650, 340]],
  leaf: () => [[940, 340], [1100, 340]],
  toKms: () => [[1340, 340], [1455, 340]],
  toKv: () => [[1455, 325], [1400, 325], [1400, 180], [1340, 180]],
  toUi: () => [[1560, 325], [1560, 215]],
  cooked: () => [[1560, 215], [1560, 325]],
  buffer: () => [[1455, 490], [1340, 490]],
  forward: () => [[1340, 490], [1100, 490], [940, 490]],
  home: i => [[650, 490], [575, 490], [575, ROWS[i]], [545, ROWS[i]]],
  told: i => [[335, ROWS[i]], [185, ROWS[i]]],
  toBus: () => [[440, 571], [440, 689]],
  toReports: () => [[440, 751], [440, 805]],
  order: i => [[DEVICES[i], 827], [DEVICES[i], 777], [1390, 777], [1390, 727]],
  save: () => [[1455, 590], [1425, 590], [1425, 250], [1340, 250]],
  shopScreen: () => [[1665, 590], [1690, 590], [1690, 308], [1560, 308], [1560, 215]],
  ask: () => [[1470, 653], [1470, 628]],
  reply: i => [[1470, 628], [1470, 653], [1390, 727], [1390, 777], [DEVICES[i], 777], [DEVICES[i], 827]],
  authCloud: () => [[520, 571], [520, 660], [650, 660]],
  authShop: () => [[1080, 545], [1000, 545], [1000, 680], [940, 680]]
};
ROWS.forEach((y, i) => { wire(PATHS.in(i), BLUE); wire(PATHS.publish(i), BLUE); wire(PATHS.home(i), AMBER); });
const leafLink = wire(PATHS.leaf(), BLUE, false, 'TLS leaf link', 1022, 327);
const backLink = wire(PATHS.forward(), AMBER, false, 'shop buffer → cloud over TLS', 1015, 512);
wire(PATHS.toKms(), BLUE); wire(PATHS.toKv(), BLUE); wire(PATHS.toUi(), BLUE, false, 'one WebSocket', 1628, 245);
wire(PATHS.buffer(), AMBER); wire(PATHS.toBus(), AMBER); wire(PATHS.toReports(), AMBER);
DEVICES.forEach((x, i) => wire(PATHS.order(i), GREEN));
wire(PATHS.ask(), GREEN); wire(PATHS.save(), GREEN); wire(PATHS.shopScreen(), GREEN);
wire([[555, 720], [700, 720], [700, 805]], RED, true, '10 failed tries', 763, 768);
wire(PATHS.authCloud(), PURPLE, true, 'HMAC', 580, 650);
wire(PATHS.authShop(), PURPLE, true, 'HMAC', 1035, 670);

el('text', { x: 20, y: 40, style: 'font-size:34px;font-weight:700' }, svg, 'Follow a delivery order');
[[BLUE, 'to the shop', 1040], [AMBER, 'back to the cloud', 1200], [GREEN, 'in-store', 1430], [PURPLE, 'sign-in', 1560]].forEach(([c, t, x]) => {
  el('circle', { cx: x, cy: 30, r: 9, fill: c }, svg);
  el('text', { x: x + 16, y: 35, style: 'font-size:17px' }, svg, t);
});
words(svg, 860, 946, 'Timings are shortened for the animation.', 14, 'fill:#56687a');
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
const EXPLAIN = {
  internet: 'Shop offline: the cloud keeps new orders, the shop holds updates',
  nats: 'Cloud NATS down: orders wait in the outbox and retry',
  partner: 'Partner unavailable: its cloud service NAKs; JetStream redelivers',
  reporting: 'Reporting down: 10 tries, then dead-letter queue',
  screen: 'Screen disconnected: it catches up on reconnect'
};
svg.appendChild(dots);

const down = { internet: false, nats: false, partner: false, reporting: false, screen: false };
let touring = false;
let dead = 0, reconnecting = null, attempt = 0;
let playing = !matchMedia('(prefers-reduced-motion: reduce)').matches, speed = 1;
let tokens = [], timers = [], tickets = [], nextId = 41, nextShop = 1, spawnIn = 3, shopIn = 4.5;

let flow = 'all';
const say = text => {
  if ((flow === 'delivery' && /^S\d/.test(text)) || (flow === 'instore' && /^#\d/.test(text))) return;
  post(text);
};
const flash = id => { nodes[id].flash = .5; };
const later = (delay, run) => timers.push({ delay, run });

// Send a dot along one path. `blocked` names the failure that makes it wait at the start.
function send(label, colour, path, done, blocked) {
  const g = el('g', {}, dots);
  el('circle', { r: label.length > 3 ? 22 : 19, fill: colour, stroke: '#fff', 'stroke-width': 3 }, g);
  words(g, 0, 5, label, 14, `font-weight:700;fill:${colour === AMBER ? '#00263e' : '#fff'}`);
  const lengths = path.slice(1).map((p, i) => Math.hypot(p[0] - path[i][0], p[1] - path[i][1]));
  tokens.push({ g, kind: colour === GREEN ? 'instore' : colour === PURPLE ? 'signin' : 'delivery', label, path, lengths, total: lengths.reduce((a, b) => a + b, 0), gone: 0, done, blocked });
}

function deliveryOrder() {
  const id = '#' + nextId++, i = (nextId - 42) % 4, who = NAMES[i];
  send(id, BLUE, PATHS.in(i), () => {
    flash('service' + i); flash('db' + i);
    say(`${id} arrives from ${who}`);
    if (down.nats) say(`${id} waits in the outbox`);
    send(id, BLUE, PATHS.publish(i), () => {
      flash('c2s');
      send(id, BLUE, PATHS.leaf(), () => {
        flash('copy');
        send(id, BLUE, PATHS.toKms(), () => {
          flash('delivery');
          send(id, BLUE, PATHS.toKv(), () => {
            flash('kv');
            send(id, BLUE, PATHS.toUi(), () => {
              say(`${id} is on the kitchen screen`);
              kitchen(id, () => goHome(id, i));
            }, () => (down.screen ? 'screen' : null));
          });
        });
      }, () => (down.internet || down.nats ? 'cloudHeld' : null));
    }, () => (down.nats ? 'natsHeld' : null));
  });
}

function kitchen(id, finished) {
  flash('ui');
  tickets.push(id);
  later(3, () => {
    tickets = tickets.filter(t => t !== id);
    finished();
  });
}

function notifyPartner(id, i) {
  const deliver = () => {
    if (!down.partner || (i !== 0 && i !== 2)) {
      send(id, AMBER, PATHS.told(i), () => {
        flash('partner' + i);
        say(`${id}: ${NAMES[i]} is told`);
      });
      return;
    }

    say(`${id}: ${NAMES[i]} is unavailable; its cloud service NAKs the update`);
    send(id, AMBER, PATHS.home(i), () => {
      say(`${id}: JetStream holds the update for redelivery`);
      later(.8, deliver);
    });
  };

  deliver();
}

function goHome(id, i) {
  say(`${id} is ready`);
  send(id, AMBER, PATHS.cooked(), () => {
    flash('delivery');
    const cloudConsumer = () => {
      flash('s2c');
      send(id, AMBER, PATHS.home(i), () => {
        flash('service' + i);
        say(i === 1 ? `${id} recorded for Just Eat finance` : `${id}: cloud service received the shop update`);
        send(id, AMBER, PATHS.toBus(), () => {
          flash('bus');
          send(id, AMBER, PATHS.toReports(), () => flash('reports'), () => (down.reporting ? 'bus' : null));
        });
        if (i !== 1) notifyPartner(id, i);
      });
    };

    send(id, AMBER, PATHS.buffer(), () => {
      flash('local');
      say(`${id}: ready/complete update enters the shop buffer`);
      send(id, AMBER, PATHS.forward(), cloudConsumer, () => (down.internet || down.nats ? 'shopHeld' : null));
    });
  });
}

function shopOrder() {
  const i = (nextShop - 1) % 3, id = 'S' + nextShop++;
  send(id, GREEN, PATHS.order(i), () => {
    flash('instore');
    send(id, GREEN, PATHS.ask(), () => {
      flash('handling');
      say(`${id} gets its order number`);
      send(id, GREEN, PATHS.save(), () => {
        flash('kvStore');
        send(id, GREEN, PATHS.reply(i), () => flash('device' + i));
        send(id, GREEN, PATHS.shopScreen(), () => kitchen(id, () => {
          send(id, GREEN, [...PATHS.shopScreen()].reverse(), () => {
            flash('handling');
            say(`${id} is ready, stays in the shop`);
            send(id, GREEN, PATHS.save(), () => flash('kvStore'));
          });
        }), () => (down.screen ? 'screen' : null));
      });
    });
  });
}

function signIn(path, who) {
  send('key', PURPLE, path, () => {
    flash('cred');
    say(`${who} signed in over TLS`);
    send('JWT', PURPLE, [...path].reverse());
    tokens[tokens.length - 1].pace = .5;
  });
  tokens[tokens.length - 1].pace = .5;
}

// A lost connection comes back with the credentials already held, so no new sign-in is needed.
function reconnect(key, who) {
  const mine = ++attempt;
  reconnecting = key;
  say(`${who} reconnecting over TLS`);
  later(1.2, () => {
    if (mine !== attempt) return;
    send('TLS', PURPLE, [[1100, 340], [940, 340]], () => {
      if (mine !== attempt) return;
      reconnecting = null;
      down[key] = false;
      say('Back online: held messages sent');
    });
    tokens[tokens.length - 1].pace = .5;
  });
}

const QUEUES = {
  cloudHeld: [795, 405], shopHeld: [1220, 555], screen: [1560, 400], natsHeld: [566, 0], bus: [650, 775]
};

// Reporting retries are bounded; JetStream keeps partner updates pending for redelivery.
const TRIES = { bus: 10 };
const EVERY = { bus: 1 };
const attempts = (held, reason) => Math.min(TRIES[reason], 1 + Math.floor(held / EVERY[reason]));

function giveUp(token, reason) {
  token.g.remove();
  if (reason === 'bus') {
    dead++; flash('dlq');
    say(`${token.label} moved to the dead-letter queue`);
  }
}

function update(dt) {
  spawnIn -= dt; shopIn -= dt;
  const busy = tokens.length > 45;
  if (!touring && spawnIn <= 0 && !busy) { deliveryOrder(); spawnIn = 2.8; }
  if (!touring && shopIn <= 0 && !busy) { shopOrder(); shopIn = 6.5; }

  timers.forEach(t => t.delay -= dt);
  const due = timers.filter(t => t.delay <= 0);
  timers = timers.filter(t => t.delay > 0);
  due.forEach(t => t.run());

  const arrived = [];
  const expired = [];
  for (const token of tokens) {
    const reason = token.gone === 0 && token.blocked && token.blocked();
    if (reason) {
      token.held = (token.held || 0) + dt;
      if (TRIES[reason] && token.held >= TRIES[reason] * EVERY[reason]) expired.push([token, reason]);
      continue;
    }
    token.gone += dt * 260 * (token.pace || 1);
    if (token.gone >= token.total) arrived.push(token);
  }
  tokens = tokens.filter(t => !arrived.includes(t) && !expired.some(([x]) => x === t));
  expired.forEach(([token, reason]) => giveUp(token, reason));
  arrived.forEach(t => { t.g.remove(); if (t.done) t.done(); });
  for (const id in nodes) nodes[id].flash = Math.max(0, nodes[id].flash - dt);
}

function place(token) {
  let left = token.gone;
  for (let i = 0; i < token.lengths.length; i++) {
    const length = token.lengths[i];
    if (left <= length || i === token.lengths.length - 1) {
      const a = token.path[i], b = token.path[i + 1], k = length ? Math.min(left / length, 1) : 1;
      return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
    }
    left -= length;
  }
}

function draw() {
  const queued = {}, oldest = {};
  for (const token of tokens) {
    const reason = token.gone === 0 && token.blocked && token.blocked();
    let [x, y] = place(token);
    if (reason) {
      oldest[reason] = Math.max(oldest[reason] || 0, token.held || 0);
      const n = queued[reason] = (queued[reason] || 0) + 1;
      const [qx, qy] = QUEUES[reason];
      x = qx + ((n - 1) % 6) * 36 - 90;
      y = qy + Math.floor((n - 1) / 6) * 24;
      if (reason === 'natsHeld') {
        const row = token.path[0][1];
        const k = queued['row' + row] = (queued['row' + row] || 0) + 1;
        x = qx + ((k - 1) % 3) * 28;
        y = row + Math.floor((k - 1) / 3) * 12;
      }
    }
    token.g.setAttribute('transform', `translate(${x},${y})${reason ? ' scale(.85)' : ''}`);
    token.g.style.opacity = flow === 'all' || (flow === 'instore' ? token.kind === 'instore' : token.kind !== 'instore') ? '' : DIM;
  }
  for (const id in nodes) nodes[id].rect.setAttribute('stroke-width', nodes[id].flash > 0 ? 7 : 2);
  const cut = down.internet || down.nats;
  [leafLink, backLink].forEach(({ line, text, colour, label }) => {
    line.setAttribute('stroke', cut ? RED : colour);
    line.setAttribute('opacity', cut ? .9 : .4);
    line.setAttribute('stroke-dasharray', cut ? '4 10' : 'none');
    text.style.fill = cut ? RED : ink(colour);
    text.textContent = cut ? (reconnecting ? 'reconnecting…' : 'link cut') : label;
  });
  // Every order goes through the outbox; while cloud NATS is down it waits there.
  (down.nats ? ['retrying with', 'jitter backoff'] : ['worker sends', 'from outbox']).forEach((line, n) => {
    dbNote[n].textContent = line;
    dbNote[n].style.fill = down.nats ? RED : '#56687a';
  });
  const active = Object.keys(EXPLAIN).filter(key => down[key]);
  showAlerts(touring ? [] : active.map(key => EXPLAIN[key]));
  nodes.local.small.textContent = queued.shopHeld ? `holding ${queued.shopHeld} until online` : 'used during an outage';
  nodes.c2s.small.textContent = queued.cloudHeld ? `holding ${queued.cloudHeld}, kept 3 days`
    : queued.natsHeld ? `${queued.natsHeld} waiting in outbox` : 'stream, one subject per shop';
  nodes.s2c.small.textContent = down.partner ? 'service NAK; JetStream redelivers' : 'JetStream subject pull to service';
  nodes.ui.small.textContent = down.screen ? 'disconnected' : tickets.length ? tickets.slice(-4).join('  ') : 'waiting for orders';
  if (nodes.bus.small) nodes.bus.small.textContent = queued.bus ? `attempt ${attempts(oldest.bus, 'bus')} of 10` : 'up to 10 deliveries';
  nodes.dlq.small.textContent = dead ? `${dead} to fix and replay` : 'empty';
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
toggle('internet', on => {
  if (on) {
    attempt++; reconnecting = null; down.internet = true;
  } else reconnect('internet', 'KMS');
});
toggle('nats', on => {
  if (on) {
    attempt++; reconnecting = null; down.nats = true;
  } else reconnect('nats', 'Cloud services and KMS');
});
toggle('partner', on => { down.partner = on; if (!on) say('Partners are back'); });
toggle('reporting', on => { down.reporting = on; if (!on) say('Reporting is back'); });
toggle('screen', on => { down.screen = on; if (!on) say('Screen pulls what it missed'); });
const SPEEDS = [['Very slow', .3], ['Slow', .6], ['Normal', 1], ['Fast', 1.7], ['Very fast', 2.6]];
document.getElementById('speed').oninput = event => {
  const [name, value] = SPEEDS[event.target.value - 1];
  speed = value;
  document.getElementById('speedName').textContent = name;
  event.target.setAttribute('aria-valuetext', name);
};

// The flow switch fades whatever is not part of the chosen flow.
const DIM = .12;
const STORE_ONLY = ['instore', 'device0', 'device1', 'device2', 'handling', 'kvStore'];
// Which box does a shape sit in? Badges hang just outside their box, hence the padding.
function owner(shape) {
  const b = shape.getBBox(), x = b.x + b.width / 2, y = b.y + b.height / 2;
  const badgeOf = Object.keys(nodes).find(id => {
    const r = nodes[id].rect.getBBox();
    return Math.abs(x - r.x - 6) < 8 && Math.abs(y - r.y - 2) < 8;
  });
  return badgeOf || Object.keys(nodes).find(id => {
    const r = nodes[id].rect.getBBox();
    return x >= r.x - 22 && x <= r.x + r.width + 22 && y >= r.y - 22 && y <= r.y + r.height + 22;
  });
}
const points = path => path.map(point => point.join(',')).join(' ');
function fade(boxLit, wireLit) {
  for (const shape of boxes.children) {
    // an icon is drawn right after its circle, so it follows that circle
    const id = owner(shape.tagName === 'g' ? shape.previousElementSibling : shape);
    shape.style.opacity = boxLit(id, shape.textContent) ? '' : DIM;
  }
  for (const line of wires.children) line.style.opacity = wireLit(line) ? '' : DIM;
}
function showFlow(name) {
  flow = name;
  const lit = (inStoreOnly, shared) => name === 'all' || shared || (name === 'instore') === inStoreOnly;
  fade((id, text) => lit(STORE_ONLY.includes(id), id === 'ui' || text === 'one WebSocket'),
    line => lit(line.getAttribute('stroke') === GREEN, line.getAttribute('points') === points(PATHS.toUi())));
  ['all', 'delivery', 'instore'].forEach(key => document.getElementById('flow-' + key).setAttribute('aria-pressed', key === name));
  feed.replaceChildren();
}
['all', 'delivery', 'instore'].forEach(key => { document.getElementById('flow-' + key).onclick = () => showFlow(key); });


// Icons on the buttons, drawn from the same paths as the diagram.
Object.assign(ICONS, {
  play: 'M7 4l13 8-13 8z',
  pause: 'M8 5v14M16 5v14',
  restart: 'M4 12a8 8 0 1 0 3-6M4 3v5h5',
  tour: 'M5 21V4M5 4h13l-3 4 3 4H5',
  wifi: 'M3 9a14 14 0 0118 0M6.5 13a9 9 0 0111 0M10 17a3 3 0 014 0M4 21L20 3',
  grid: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z'
});
function label(id, name) {
  const button = document.getElementById(id);
  button.querySelector('svg')?.remove();
  const art = el('svg', { viewBox: '0 0 24 24', 'aria-hidden': 'true', class: 'glyph' });
  el('path', { d: ICONS[name], fill: 'none', stroke: 'currentColor', 'stroke-width': 2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, art);
  button.prepend(art);
}
[['restart', 'restart'], ['internet', 'wifi'], ['nats', 'cloud'], ['partner', 'phone'], ['reporting', 'chart'], ['screen', 'screen'],
  ['tour-start', 'tour'], ['flow-all', 'grid'], ['flow-delivery', 'bag'], ['flow-instore', 'till']].forEach(([id, name]) => label(id, name));

// A guided tour: one order, one step at a time, with everything else faded.
const STEPS = [
  { say: 'Each side first signs in: HMAC is checked, and a token opens a TLS connection.', lit: ['cred'], words: ['HMAC'], paths: [PATHS.authCloud(), PATHS.authShop()], dot: ['key', PURPLE] },
  { say: 'A customer orders on Uber Eats.', lit: ['partner0', 'service0'], paths: [PATHS.in(0)] },
  { say: 'The service saves it in one Greggs order model, with an outbox entry.', lit: ['service0', 'db0'], paths: [[[335, 204], [302, 204]]] },
  { say: 'It is published to cloud NATS, on the subject for this shop.', lit: ['service0', 'c2s'], paths: [PATHS.publish(0)] },
  { say: 'The shop pulls its own orders over a TLS leaf link.', lit: ['c2s', 'copy'], words: ['TLS leaf link'], paths: [PATHS.leaf()] },
  { say: 'KMS Trading saves it to the delivery orders bucket.', lit: ['copy', 'delivery', 'kv'], paths: [PATHS.toKms(), PATHS.toKv()] },
  { say: 'Then the kitchen screen gets it over the WebSocket.', lit: ['delivery', 'ui'], words: ['one WebSocket'], paths: [PATHS.toUi()], ticket: true },
  { say: 'Ready and complete updates enter the shop buffer, then pass over TLS to cloud NATS.', lit: ['ui', 'delivery', 'local', 's2c'], words: ['shop buffer → cloud over TLS'], paths: [PATHS.cooked(), PATHS.buffer(), PATHS.forward()], colour: AMBER, ticket: true },
  { say: 'The cloud partner service pulls the update and tells the partner.', lit: ['s2c', 'service0', 'partner0'], paths: [PATHS.home(0), PATHS.told(0)], colour: AMBER },
  { say: 'Reporting and tracking hear about it through Service Bus.', lit: ['service3', 'bus', 'reports'], paths: [PATHS.toBus(), PATHS.toReports()], colour: AMBER },
  { say: 'In-store orders never leave the shop: a number, the in-store bucket, then the screen.', lit: ['device0', 'instore', 'handling', 'kvStore', 'ui'], words: ['one WebSocket'], paths: [PATHS.order(0), PATHS.ask(), PATHS.save(), PATHS.shopScreen()], colour: GREEN, id: 'S1' }
];
// What happens when something breaks. `park` leaves the dot waiting at that spot.
const SHOP = { lit: ['device0', 'instore', 'handling', 'kvStore', 'ui'], words: ['one WebSocket'], paths: [PATHS.order(0), PATHS.ask(), PATHS.save(), PATHS.shopScreen()], colour: GREEN, id: 'S1' };
const FAILURES = {
  internet: [
    { say: 'The shop loses internet, so the leaf link is cut.', lit: ['c2s', 'copy', 'local', 's2c'], words: ['link cut'], paths: [PATHS.leaf(), PATHS.forward()], cut: 'internet', park: [1022, 340] },
    { say: 'New delivery orders wait in the cloud stream, for up to 3 days.', lit: ['service0', 'c2s'], paths: [PATHS.publish(0)], cut: 'internet', park: [795, 405] },
    { say: 'Ready and complete updates wait in the shop buffer.', lit: ['delivery', 'local'], paths: [PATHS.buffer()], cut: 'internet', park: [1220, 555], colour: AMBER },
    { say: 'In-store orders carry on as normal.', cut: 'internet', ...SHOP },
    { say: 'Internet returns: KMS reconnects with its saved credentials, and held messages move.', lit: ['c2s', 'copy', 'local', 's2c'], words: ['TLS leaf link', 'when online'], paths: [PATHS.leaf(), PATHS.forward()] }
  ],
  nats: [
    { say: 'Cloud NATS is down. The order is still saved, with its outbox entry.', lit: ['partner0', 'service0', 'db0'], paths: [PATHS.in(0)], cut: 'nats' },
    { say: 'A worker retries from the outbox, with jitter backoff, until NATS answers.', lit: ['service0', 'db0', 'c2s'], words: ['retrying with', 'jitter backoff'], paths: [PATHS.publish(0)], cut: 'nats', park: [566, 180] },
    { say: 'The shop holds its own updates in its buffer.', lit: ['delivery', 'local'], paths: [PATHS.buffer()], cut: 'nats', park: [1220, 555], colour: AMBER },
    { say: 'In-store orders carry on as normal.', cut: 'nats', ...SHOP },
    { say: 'NATS is back: the outbox publishes and the shop buffer forwards.', lit: ['service0', 'db0', 'c2s', 'local', 's2c'], words: ['when online'], paths: [PATHS.publish(0), PATHS.forward()] }
  ],
  partner: [
    { say: 'Ready and complete updates pass from the shop buffer over TLS to cloud NATS.', lit: ['local', 's2c'], words: ['shop buffer → cloud over TLS'], paths: [PATHS.buffer(), PATHS.forward()], colour: AMBER },
    { say: 'The cloud partner service pulls the update and contacts Uber Eats.', lit: ['c2s', 'service0', 'partner0'], paths: [PATHS.home(0), PATHS.told(0)], colour: AMBER },
    { say: 'Uber Eats is unavailable. Its cloud service NAKs the event; JetStream keeps it pending.', lit: ['service0', 'c2s'], paths: [PATHS.home(0)], colour: AMBER },
    { say: 'JetStream redelivers the update to the cloud service until the partner responds.', lit: ['c2s', 'service0', 'partner0'], paths: [PATHS.home(0), PATHS.told(0)], colour: AMBER }
  ],
  reporting: [
    { say: 'An update goes to Azure Service Bus for reporting.', lit: ['service3', 'bus'], paths: [PATHS.toBus()], colour: AMBER },
    { say: 'Reporting fails, so Service Bus delivers the message again, up to 10 times.', lit: ['bus', 'reports'], paths: [PATHS.toReports()], colour: AMBER },
    { say: 'After 10 tries it moves to the dead-letter queue, to fix and replay.', lit: ['bus', 'dlq'], words: ['10 failed tries'], paths: [[[555, 720], [700, 720], [700, 805]]], colour: RED }
  ],
  screen: [
    { say: 'The kitchen screen disconnects, so it misses the broadcast.', lit: ['delivery', 'ui'], words: ['one WebSocket'], paths: [PATHS.toUi()], park: [1560, 260] },
    { say: 'The order is not lost: it is already saved in its KV bucket.', lit: ['delivery', 'kv', 'handling', 'kvStore'], paths: [PATHS.toKv(), PATHS.save()] },
    { say: 'When the screen reconnects, it pulls what it missed.', lit: ['delivery', 'handling', 'ui'], words: ['one WebSocket'], paths: [PATHS.toUi()], ticket: true }
  ]
};
let tour = STEPS;
const picker = document.getElementById('tour-pick');
let step = 0, run = 0;
const card = document.getElementById('tour');

function clearStage() {
  tokens.forEach(token => token.g.remove());
  tokens = []; timers = []; tickets = [];
  reconnecting = null; attempt++; run++;
  Object.keys(down).forEach(key => { down[key] = false; });
}
function showStep(n) {
  step = n;
  clearStage();
  const now = tour[n], mine = run;
  if (now.cut) down[now.cut] = true;
  draw(); // updates the link and outbox wording before deciding what to fade
  if (now.ticket) tickets = ['#41'];
  fade((id, text) => now.lit.includes(id) || (now.words || []).includes(text), line => now.paths.some(path => points(path) === line.getAttribute('points')));
  // the dot walks the step's paths one after another, then starts again
  const walk = k => {
    if (mine !== run) return;
    const [label, colour] = now.dot || [now.id || '#41', now.colour || BLUE];
    const last = k === now.paths.length - 1;
    send(label, colour, now.paths[k], () => {
      if (!last || !now.park) return later(last ? 1 : 0, () => walk((k + 1) % now.paths.length));
      // leave the dot waiting where it is held, then show the journey again
      const [x, y] = now.park;
      send(label, colour, [[x, y], [x, y + 1]]);
      const parked = tokens[tokens.length - 1];
      parked.pace = 1e-9;
      later(2, () => { parked.g.remove(); tokens = tokens.filter(token => token !== parked); walk(0); });
    });
    tokens[tokens.length - 1].pace = .6;
  };
  walk(0);
  document.getElementById('tourCount').textContent = `Step ${n + 1} of ${tour.length}`;
  document.getElementById('tourText').textContent = now.say;
  document.getElementById('tour-back').disabled = n === 0;
  document.getElementById('tour-next').textContent = n === tour.length - 1 ? 'Finish' : 'Next';
}
function pickTour(name) {
  picker.value = name;
  tour = name === 'normal' ? STEPS : FAILURES[name];
  showStep(0);
}
function startTour() {
  // if a failure is switched on, tour that one
  const failing = Object.keys(down).find(key => down[key]) || 'normal';
  touring = true;
  Object.keys(down).forEach(key => document.getElementById(key).setAttribute('aria-pressed', 'false'));
  showFlow('all');
  feed.replaceChildren();
  card.hidden = false;
  setPlaying(true);
  pickTour(failing);
  document.getElementById('tour-next').focus();
}
function endTour() {
  if (!touring) return;
  touring = false;
  clearStage();
  card.hidden = true;
  showFlow('all');
  spawnIn = 0; shopIn = 2;
}
document.getElementById('tour-start').onclick = startTour;
document.getElementById('tour-next').onclick = () => (step === tour.length - 1 ? endTour() : showStep(step + 1));
document.getElementById('tour-back').onclick = () => showStep(step - 1);
document.getElementById('tour-end').onclick = endTour;
picker.onchange = () => pickTour(picker.value);
addEventListener('keydown', event => { if (event.key === 'Escape') endTour(); }, { signal });
// using any other control leaves the tour first
for (const bar of document.querySelectorAll('.controls, .flows, .failures')) {
  bar.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (button && !['play', 'tour-start'].includes(button.id)) endTour();
  }, { capture: true, signal });
}

document.getElementById('restart').onclick = () => {
  tokens.forEach(token => token.g.remove());
  tokens = []; timers = []; tickets = [];
  nextId = 41; nextShop = 1; spawnIn = 3; shopIn = 4.5;
  dead = 0; reconnecting = null; attempt++;
  Object.keys(down).forEach(key => {
    down[key] = false;
    document.getElementById(key).setAttribute('aria-pressed', 'false');
  });
  signIn(PATHS.authCloud(), 'Cloud services');
  signIn(PATHS.authShop(), 'Shop KMS');
  feed.replaceChildren();
  say('Starting again');
  setPlaying(true);
};

signIn(PATHS.authCloud(), 'Cloud services');
signIn(PATHS.authShop(), 'Shop KMS');
document.getElementById('diagram-fallback')?.remove();
setPlaying(playing);
raf = requestAnimationFrame(frame);

  return () => {
    cancelAnimationFrame(raf);
    controller.abort();
    for (const [node, kept] of before) node.replaceChildren(...kept);
  };
}
