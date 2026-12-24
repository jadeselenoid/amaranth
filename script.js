'use strict';

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const wait = ms => new Promise(resolve => setTimeout(resolve, ms));

const ICONS = {
  characters: 'M12 12a4 4 0 100-8 4 4 0 000 8zM4.500 21c.4-4.700 3.300-7 7.500-7s7.100 2.300 7.500 7',
  back: 'M15 5l-7 7 7 7M8 12h13',
  prev: 'M15 4l-8 8 8 8',
  next: 'M9 4l8 8-8 8',
  close: 'M5 5l14 14M19 5L5 19',
  lock: 'M6 11h12v9H6zM8.5 11V7.5a3.5 3.5 0 017 0V11M12 14.5v2.5',
  check: 'M4 12.5l5.5 5.5L20 6.5',
  bookmark: 'M7 3h10v18l-5-4.5L7 21z',
  sound: 'M4 9.5v5h3.5L12 19V5L7.500 9.500zM15 9a4 4 0 010 6M17.500 6a8 8 0 010 12',
  mute: 'M4 9.5v5h3.5L12 19V5L7.500 9.500zM16 9.500l5 5M21 9.500l-5 5',
  settings: 'M4 7h9M17 7h3M4 17h3M11 17h9M15 4.500v5M9 14.500v5',
  chapters: 'M12 6C9.500 4.200 6.500 4 3 4.500v14c3.500-.5 6.500-.3 9 1.500 2.500-1.800 5.500-2 9-1.500v-14C17.500 4 14.500 4.200 12 6zM12 6v14',
  archive: 'M3 6h18v13H3zM3 6l9 7.500L21 6',
  map: 'M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14',
  zoom: 'M10.500 4a6.500 6.500 0 100 13 6.500 6.500 0 000-13zM15.500 15.500L21 21M10.500 7.500v6M7.500 10.500h6',
  minus: 'M5 12h14',
  plus: 'M5 12h14M12 5v14',
  flip: 'M4 12a8 8 0 0114-5.300L20 9M20 4v5h-5M20 12a8 8 0 01-14 5.300L4 15M4 20v-5h5',
  mound: 'M3 20c3-7 15-7 18 0zM12 14.500V10M12 7.500c1.300-1.500.9-2.700 0-4-.9 1.300-1.300 2.500 0 4z',
  bend: 'M5 4c13 0 14 6 6 7.500S6 20 19 20M4 9.500v4M7 9.500v4',
  houseboat: 'M3 15h18l-2.500 5h-13zM7 15v-4.500h10V15M5 10.500L12 5l7 5.500z',
  wheat: 'M12 21V9M12 9c-2-1.500-2-4 0-6 2 2 2 4.500 0 6zM12 14c-3 0-4.500-1.500-5-4.500 3 0 5 1.500 5 4.500zM12 14c3 0 4.500-1.500 5-4.500-3 0-5 1.500-5 4.500zM12 19c-3 0-4.500-1.500-5-4.500 3 0 5 1.500 5 4.500zM12 19c3 0 4.500-1.500 5-4.500-3 0-5 1.500-5 4.500z',
  pick: 'M3 10c4-6 14-6 18 0M12 5.500V21',
  coffin: 'M9 3h6l3 5-2.500 13h-7L6 8zM12 7v8M9.500 9.500h5',
  anchor: 'M12 7v14M12 7a2 2 0 100-4 2 2 0 000 4zM8 10.500h8M4.500 14c.5 4 3.500 7 7.500 7s7-3 7.500-7',
  ship: 'M3 16h18l-3 4.500H6zM12 16V3M12 4l6 9h-6M9.500 7L6 13h3.500',
  mortar: 'M4 10h16c0 5-2 8-5 9H9c-3-1-5-4-5-9zM8 21.500h8M13 10l5-7',
  stall: 'M3 9l2.500-5h13L21 9zM5.500 9v11.500M18.500 9v11.500M5.500 14.500h13',
  college: 'M3 9l9-5.500L21 9zM5.500 9v9M10 9v9M14 9v9M18.500 9v9M3.500 20.500h17',
  stairs: 'M3 20h5v-4h4v-4h4V8h5',
  scaffold: 'M3 21h18M5.500 21v-7h13v7M8 14V4M16 14V4M6.500 4h11',
  throne: 'M7 21V3M17 21V3M7 13.500h10M7 17.500h10M7 3c2 2.500 8 2.500 10 0M12 7v3',
  crown: 'M4 19h16M4.500 15.500L3 7l5 4 4-6.500L16 11l5-4-1.500 8.500z',
  castle: 'M4 20.500V8h3v3h2.500V5h5v6H17V8h3v12.500zM10 20.500v-4.500h4v4.500',
  ring: 'M12 2.500a9.500 9.500 0 100 19 9.500 9.500 0 000-19zM10.300 17.500v-5h3.400v5zM12 10c1.300-1.500.9-2.500 0-3.500-.9 1-1.300 2 0 3.500z',
  place: 'M12 21s-6.500-6-6.500-11a6.500 6.500 0 0113 0c0 5-6.500 11-6.500 11zM12 7.700a2.300 2.300 0 100 4.600 2.300 2.300 0 000-4.600z',
  play: 'M7 4l12 8-12 8z',
  pause: 'M8 4.500v15M16 4.500v15',
  book: 'M4 5h7v14H4zM13 5h7v14h-7zM6 9h3M15 9h3M6 12h3M15 12h3',
  scroll: 'M7 3h10v18H7zM12 7v9M9 13.500l3 3 3-3',
  type: 'M4 11h16v8H4zM7 11V4h10v7M7.500 15h.01M12 15h.01M16.500 15h.01',
  reset: 'M12 5v10M8.500 11.500L12 15l3.500-3.500M5 20h14',
  flame: 'M12 3c4.500 5 5.500 8 5.500 11a5.500 5.500 0 01-11 0c0-2.500 1.500-4 2.500-6 .8 1.500 1.500 2 2 2 .8-2 1.200-4 1-7z'
};

function h(tag, attrs, ...children) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs || {})) {
    if (value === undefined || value === null || value === false) continue;
    if (key.startsWith('on')) node.addEventListener(key.slice(2), value);
    else if (key === 'html') node.innerHTML = value;
    else if (key === 'style') node.style.cssText = value;
    else node.setAttribute(key, value === true ? '' : value);
  }
  node.append(...children.flat(Infinity).filter(child => child !== null && child !== undefined && child !== false));
  return node;
}

function icon(name) {
  const span = h('span', { class: 'icon', 'aria-hidden': 'true' });
  span.innerHTML = `<svg viewBox="0 0 24 24"><path d="${ICONS[name]}"/></svg>`;
  return span;
}

function button(label, onclick, options = {}) {
  const { glyph, iconOnly, cls = '', ...rest } = options;
  return h('button', {
    type: 'button',
    class: `btn ${iconOnly ? 'btn-icon' : ''} ${cls}`,
    'aria-label': iconOnly ? label : null,
    title: iconOnly ? label : null,
    onclick,
    ...rest
  }, glyph && icon(glyph), !iconOnly && h('span', {}, label));
}

const story = (tag, attrs, ...children) => h(tag, { lang: CONFIG.storyLanguage, ...attrs }, ...children);

function inline(text) {
  return text
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>');
}

const paragraphs = text => (Array.isArray(text) ? text : text.trim().split(/\n\s*\n/))
  .filter(Boolean)
  .map(line => h('p', { html: inline(line) }));

const byId = (list, id) => list.find(item => item.id === id);
const chapterById = id => byId(CHAPTERS, id);

function parseBlocks(chapter) {
  if (chapter.blocks) return chapter.blocks;
  chapter.blocks = chapter.text.trim().split(/\n\s*\n/).map(raw => {
    const directive = raw.match(/^\[\[(\w+):([\w./-]+)\]\]$/);
    if (directive) return { type: directive[1], id: directive[2] };
    if (raw.startsWith('~')) return { type: 'paper', text: raw.slice(1).trim() };
    if (raw.startsWith('>')) {
      const lines = raw.split('\n').map(line => line.replace(/^>\s?/, ''));
      const kind = lines[0].startsWith('>') ? lines.shift().slice(1) : '';
      return { type: 'quote', kind, text: lines.join('\n').trim() };
    }
    return { type: 'text', text: raw };
  });
  chapter.words = chapter.blocks.reduce((sum, block) => sum + (block.text ? block.text.split(/\s+/).length : 0), 0);
  return chapter.blocks;
}

CHAPTERS.forEach(parseBlocks);

const chapterOf = (type, id) => CHAPTERS.find(chapter => chapter.blocks.some(block => block.type === type && block.id === id));
const minutes = chapter => Math.max(1, Math.round(chapter.words / CONFIG.wordsPerMinute));
const imagePath = name => name.includes('/') ? name : `assets/images/${name}${name.includes('.') ? '' : '.webp'}`;

const Store = {
  blank() {
    return {
      settings: { ...CONFIG.defaults, reducedMotion: CONFIG.defaults.reducedMotion || matchMedia('(prefers-reduced-motion: reduce)').matches },
      chapters: {}, last: null, bookmarks: [], evidence: {}, places: {}, seen: {}
    };
  },
  load() {
    const blank = this.blank();
    try {
      const saved = JSON.parse(localStorage.getItem(CONFIG.storageKey));
      if (!saved) return blank;
      const known = entry => entry && chapterById(entry.id);
      return {
        ...blank, ...saved,
        settings: { ...blank.settings, ...saved.settings },
        last: known(saved.last) ? saved.last : null,
        bookmarks: (saved.bookmarks || []).filter(known)
      };
    } catch {
      return blank;
    }
  },
  save() {
    try {
      localStorage.setItem(CONFIG.storageKey, JSON.stringify(state));
    } catch {
      return false;
    }
    return true;
  }
};

let state = Store.load();
CHAPTERS.forEach(({ id, blocks }) => {
  const saved = state.chapters[id];
  if (!saved || !saved.p) return;
  blocks.slice(0, saved.done ? blocks.length : Math.floor(saved.p * blocks.length) + 1).forEach(block => {
    if (block.type === 'evidence') state.evidence[block.id] ||= Date.now();
  });
});
const settings = () => state.settings;
const still = () => settings().reducedMotion;
const record = id => state.chapters[id] || (state.chapters[id] = { p: 0, done: false, b: 0 });
const peek = id => state.chapters[id] || { p: 0, done: false, b: 0 };
const isDone = id => peek(id).done;
const isReached = id => { const saved = peek(id); return saved.done || saved.p > 0; };
const reached = item => !item.chapter || isReached(item.chapter);

function isOpen(chapter) {
  if (CONFIG.unlockAllChapters) return true;
  const index = CHAPTERS.indexOf(chapter);
  return index === 0 || isDone(chapter.id) || isDone(CHAPTERS[index - 1].id);
}

function totalProgress() {
  return CHAPTERS.reduce((sum, chapter) => sum + (isDone(chapter.id) ? 1 : peek(chapter.id).p), 0) / CHAPTERS.length;
}

const Sound = {
  ready: false,
  voices: [],
  pools: {},
  wanted: { music: null, ambient: null },
  unlock() {
    if (this.ready) return;
    this.ready = true;
    this.sync();
    setInterval(() => this.tick(), 70);
    refreshSoundButtons();
  },
  scene(music, ambient) {
    this.wanted = { music, ambient };
    if (this.ready) this.sync();
  },
  sync() {
    for (const kind of ['music', 'ambient']) {
      const name = this.wanted[kind];
      const current = this.voices.find(voice => voice.kind === kind && !voice.leaving);
      if (current && current.name === name) continue;
      if (current) current.leaving = true;
      if (name) this.start(kind, name);
    }
  },
  start(kind, name) {
    const source = CONFIG.audio[kind][name];
    if (!source) return;
    const element = new Audio(source);
    element.volume = 0;
    const voice = { kind, name, element, gain: 0, leaving: false };
    this.voices.push(voice);
    if (!settings().muted && !document.hidden) element.play().catch(() => {});
  },
  tick() {
    const silent = settings().muted || document.hidden;
    for (const voice of [...this.voices]) {
      const { element } = voice;
      const remaining = element.duration - element.currentTime;
      if (!voice.leaving && (remaining < 3 || element.ended)) {
        voice.leaving = true;
        this.start(voice.kind, voice.name);
      }
      voice.gain = clamp(voice.gain + (voice.leaving ? -0.024 : 0.024), 0, 1);
      element.volume = silent ? 0 : clamp(voice.gain * settings()[voice.kind], 0, 1);
      if (silent && !element.paused) element.pause();
      if (!silent && element.paused && !element.ended) element.play().catch(() => {});
      if (voice.leaving && (voice.gain === 0 || element.ended)) {
        element.pause();
        this.voices.splice(this.voices.indexOf(voice), 1);
      }
    }
  },
  play(name, level = 1) {
    if (!this.ready || settings().muted || settings().effects === 0) return;
    const source = CONFIG.audio.effects[name];
    if (!source) return;
    const pool = this.pools[name] || (this.pools[name] = { items: [], next: 0 });
    if (pool.items.length < 4) pool.items.push(new Audio(source));
    const element = pool.items[pool.next++ % pool.items.length];
    element.currentTime = 0;
    element.volume = clamp(settings().effects * level, 0, 1);
    element.play().catch(() => {});
  },
  toggle() {
    settings().muted = this.ready && !settings().muted;
    this.unlock();
    Store.save();
    refreshSoundButtons();
  }
};

function soundButton() {
  const node = button('Turn sound on', () => Sound.toggle(), { iconOnly: true, cls: 'sound', 'data-sound': true });
  queueMicrotask(refreshSoundButtons);
  return node;
}

function refreshSoundButtons() {
  const on = Sound.ready && !settings().muted;
  const label = on ? 'Turn sound off' : 'Turn sound on';
  $$('[data-sound]').forEach(node => {
    node.replaceChildren(icon(on ? 'sound' : 'mute'));
    node.classList.toggle('on', on);
    node.setAttribute('aria-label', label);
    node.title = label;
  });
}

const Air = {
  canvas: $('#air'),
  kind: 'mist',
  parts: [],
  pointer: { x: 0.5, y: 0.5, sx: 0.5, sy: 0.5 },
  flames: null,
  snuffing: 0,
  time: 0,
  start() {
    this.context = this.canvas.getContext('2d');
    this.soft = this.sprite(64, [[0, 'rgba(255,255,255,1)'], [0.35, 'rgba(255,255,255,.45)'], [1, 'rgba(255,255,255,0)']]);
    this.warm = this.sprite(128, [[0, 'rgba(255,214,150,.85)'], [0.2, 'rgba(255,150,70,.32)'], [0.55, 'rgba(200,70,40,.09)'], [1, 'rgba(120,20,20,0)']]);
    this.spark = this.sprite(32, [[0, 'rgba(255,220,160,1)'], [0.3, 'rgba(255,120,50,.7)'], [1, 'rgba(160,30,20,0)']]);
    this.resize();
    addEventListener('resize', () => this.resize());
    addEventListener('pointermove', event => {
      this.pointer.x = event.clientX / innerWidth;
      this.pointer.y = event.clientY / innerHeight;
    }, { passive: true });
    let previous = 0;
    const loop = now => {
      requestAnimationFrame(loop);
      if (document.hidden || now - previous < 30) return;
      const delta = Math.min(0.06, (now - previous) / 1000);
      previous = now;
      this.draw(delta);
    };
    requestAnimationFrame(loop);
  },
  sprite(size, stops) {
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = size;
    const context = canvas.getContext('2d');
    const gradient = context.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    stops.forEach(([at, color]) => gradient.addColorStop(at, color));
    context.fillStyle = gradient;
    context.fillRect(0, 0, size, size);
    return canvas;
  },
  resize() {
    this.ratio = Math.min(1.5, devicePixelRatio || 1);
    this.width = innerWidth;
    this.height = innerHeight;
    this.canvas.width = this.width * this.ratio;
    this.canvas.height = this.height * this.ratio;
    this.set(this.kind);
  },
  set(kind) {
    this.kind = kind;
    const area = clamp(this.width * this.height / 1300000, 0.35, 1.3);
    const count = { mist: 14, dust: 70, ember: 46, rain: 150, ash: 70, salt: 60 }[kind] || 0;
    this.parts = Array.from({ length: Math.round(count * area) }, () => ({
      x: Math.random(), y: Math.random(), z: 0.3 + Math.random() * 0.7, t: Math.random() * 9
    }));
  },
  draw(delta) {
    const c = this.context;
    const { width, height, pointer } = this;
    if (still()) delta = 0;
    this.time += delta;
    pointer.sx += (pointer.x - pointer.sx) * 0.08;
    pointer.sy += (pointer.y - pointer.sy) * 0.08;
    const root = document.documentElement.style;
    root.setProperty('--px', still() ? 0 : (pointer.sx - 0.5).toFixed(4));
    root.setProperty('--py', still() ? 0 : (pointer.sy - 0.5).toFixed(4));
    c.setTransform(this.ratio, 0, 0, this.ratio, 0, 0);
    c.clearRect(0, 0, width, height);
    if (this.flames) this.drawFlames(c, delta);
    this.parts.forEach(part => this.drawPart(c, part, delta));
    c.globalAlpha = 1;
    c.globalCompositeOperation = 'source-over';
  },
  drawPart(c, part, delta) {
    const { width, height, time } = this;
    const { z } = part;
    const wave = Math.sin(time * 0.6 + part.t);
    const wrap = () => {
      if (part.y > 1.08) { part.y = -0.06; part.x = Math.random(); }
      if (part.y < -0.08) { part.y = 1.06; part.x = Math.random(); }
      if (part.x > 1.3) part.x = -0.3;
      if (part.x < -0.3) part.x = 1.3;
    };
    const x = part.x * width;
    const y = part.y * height;
    if (this.kind === 'mist') {
      part.x += delta * 0.012 * z;
      const size = width * 0.5 * z + 240;
      c.globalAlpha = 0.045 * z;
      c.drawImage(this.soft, x - size / 2, height * (0.55 + part.y * 0.5) - size / 4, size, size / 2);
    } else if (this.kind === 'dust') {
      part.y -= delta * 0.008 * z;
      part.x += delta * 0.006 * wave;
      const size = 3.4 * z;
      c.globalAlpha = 0.2 + 0.25 * (wave + 1) / 2;
      c.drawImage(this.soft, x, y, size, size);
    } else if (this.kind === 'ember') {
      part.y -= delta * 0.06 * z;
      part.x += delta * 0.02 * wave;
      const size = 7 * z;
      c.globalAlpha = clamp(part.y * 1.1, 0, 0.9) * (0.6 + 0.4 * Math.sin(time * 7 + part.t));
      c.drawImage(this.spark, x, y, size, size);
    } else if (this.kind === 'rain') {
      part.y += delta * (1.1 + z);
      part.x -= delta * 0.05;
      c.globalAlpha = 0.13 * z;
      c.strokeStyle = '#cfd6dc';
      c.lineWidth = z;
      c.beginPath();
      c.moveTo(x, y);
      c.lineTo(x - 1.6, y + 26 * z);
      c.stroke();
    } else if (this.kind === 'ash') {
      part.y += delta * 0.035 * z;
      part.x += delta * 0.022 * wave;
      const size = 3.6 * z;
      c.save();
      c.translate(x, y);
      c.rotate(part.t + time * 0.5 * z);
      c.globalAlpha = 0.42 * z;
      c.fillStyle = '#b8afa6';
      c.fillRect(-size / 2, -size / 4, size, size / 2);
      c.restore();
    } else if (this.kind === 'salt') {
      part.y += delta * 0.05 * z;
      c.globalAlpha = 0.25 + 0.5 * Math.max(0, Math.sin(time * 3 + part.t * 5));
      c.fillStyle = '#f2ece2';
      c.fillRect(x, y, 1.5 * z, 1.5 * z);
    }
    wrap();
  },
  drawFlames(c, delta) {
    const image = this.flames;
    const box = image.getBoundingClientRect();
    const scale = Math.max(box.width / 1600, box.height / 900);
    const [fx, fy] = getComputedStyle(image).backgroundPosition.split(' ').map(value => parseFloat(value) / 100);
    const left = box.left + (box.width - 1600 * scale) * fx;
    const top = box.top + (box.height - 900 * scale) * fy;
    if (this.snuffing) this.snuffing += delta || 1;
    CONFIG.titleFlames.forEach(([u, v], index) => {
      const x = left + u * 1600 * scale;
      const y = top + v * 900 * scale;
      const near = Math.max(0, 1 - Math.hypot(x - this.pointer.sx * this.width, y - this.pointer.sy * this.height) / 220);
      const life = this.snuffing ? clamp(1 - (this.snuffing - 0.35 - index * 0.07) * 4, 0, 1) : 1;
      const lean = (this.snuffing ? clamp(this.snuffing * 1.8, 0, 1) * Math.sign(0.5 - u) * 0.7 : 0)
        + Math.sin(this.time * 2.3 + index * 1.7) * 0.09
        + (x - this.pointer.sx * this.width) / 220 * near * 0.55;
      const depth = clamp((v - 0.46) / 0.18, 0, 1);
      const size = scale * (15 + depth * 15) * (0.92 + 0.08 * Math.sin(this.time * 9 + index * 3) + near * 0.15) * life;
      if (life > 0) {
        c.globalCompositeOperation = 'lighter';
        c.globalAlpha = 0.5 * life;
        c.drawImage(this.warm, x - size * 3.2, y - size * 3.6, size * 6.4, size * 6.4);
        c.globalAlpha = 0.95;
        for (const [grow, color] of [[1, '#e2622c'], [0.68, '#ffbf6a'], [0.36, '#fff3d6']]) {
          const w = size * 0.23 * grow;
          const tall = size * 0.95 * grow;
          const tip = x + lean * tall;
          c.fillStyle = color;
          c.beginPath();
          c.moveTo(tip, y - tall);
          c.bezierCurveTo(x + w * 1.1 + lean * tall * 0.4, y - tall * 0.45, x + w, y + 1, x, y + 1);
          c.bezierCurveTo(x - w, y + 1, x - w * 1.1 + lean * tall * 0.4, y - tall * 0.45, tip, y - tall);
          c.fill();
        }
        c.globalCompositeOperation = 'source-over';
      } else {
        const age = this.snuffing - 0.6 - index * 0.07;
        for (let puff = 0; puff < 5; puff++) {
          const rise = age * 46 * scale + puff * 7 * scale;
          const width = (7 + rise * 0.22) * scale + 3;
          c.globalAlpha = clamp(0.16 - age * 0.08, 0, 1);
          c.drawImage(this.soft, x + Math.sin(age * 3 + puff) * 4 - width / 2, y - rise, width, width * 1.5);
        }
      }
    });
  }
};

function setScene({ image, atmosphere = 'dust', accent = '#a3243a', dim = 'menu', flames = false, music, ambient }) {
  const layers = $$('.scene-image');
  const active = layers.find(layer => layer.classList.contains('on'));
  document.body.dataset.scene = dim;
  document.documentElement.style.setProperty('--accent', accent);
  let shown = active;
  if (!active || active.dataset.src !== image) {
    shown = layers.find(layer => layer !== active);
    shown.style.backgroundImage = `url("${image}")`;
    shown.dataset.src = image;
    shown.classList.add('on');
    if (active) active.classList.remove('on');
  }
  Air.flames = flames ? shown : null;
  Air.snuffing = 0;
  Air.set(atmosphere);
  if (music !== undefined) Sound.scene(music, ambient);
}

const toasts = [];

function toast(kind, text, glyph, go) {
  const node = h('button', { type: 'button', class: 'toast', onclick: () => { node.remove(); if (go) location.hash = go; } },
    icon(glyph), h('span', {}, h('small', {}, kind), h('b', {}, text)));
  toasts.push(node);
  if (toasts.length === 1) nextToast();
}

async function nextToast() {
  const [node] = toasts;
  if (!node) return;
  while ($('dialog[open]')) await wait(300);
  $('#toasts').replaceChildren(node);
  await wait(3200);
  node.classList.add('leaving');
  await wait(400);
  node.remove();
  toasts.shift();
  nextToast();
}

function layer(content, { cls = '', onclose, label = 'Details' } = {}) {
  const dialog = h('dialog', { class: `layer ${cls}`, 'aria-label': label });
  const close = () => {
    if (still()) return dialog.close();
    dialog.classList.add('leaving');
    setTimeout(() => dialog.close(), 260);
  };
  dialog.append(button('Close', close, { glyph: 'close', iconOnly: true, cls: 'layer-close' }), h('div', { class: 'layer-body' }, content));
  dialog.addEventListener('cancel', event => { event.preventDefault(); close(); });
  dialog.addEventListener('click', event => { if (event.target === dialog || event.target.classList.contains('layer-body')) close(); });
  dialog.addEventListener('close', () => { dialog.remove(); if (onclose) onclose(); });
  $('#layers').append(dialog);
  dialog.showModal();
  dialog.finish = close;
  return dialog;
}

function panZoom(frame, content, { min = 1, max = 4, onchange } = {}) {
  let z = min, x = 0, y = 0, moved = false, start = null, pinch = null;
  const pointers = new Map();
  const apply = smooth => {
    const w = content.offsetWidth * z;
    const t = content.offsetHeight * z;
    const width = frame.clientWidth;
    const height = frame.clientHeight;
    x = w <= width ? (width - w) / 2 : clamp(x, width - w, 0);
    y = t <= height ? (height - t) / 2 : clamp(y, height - t, 0);
    content.style.transition = smooth && !still() ? 'transform .7s cubic-bezier(.2,.8,.2,1)' : 'none';
    content.style.transform = `translate(${x}px,${y}px) scale(${z})`;
    content.style.setProperty('--unzoom', 1 / Math.sqrt(z));
    if (onchange) onchange(z);
  };
  const zoomAt = (factor, cx, cy, smooth) => {
    const target = clamp(z * factor, min, max);
    x = cx - (cx - x) * target / z;
    y = cy - (cy - y) * target / z;
    z = target;
    apply(smooth);
  };
  const local = event => {
    const box = frame.getBoundingClientRect();
    return [event.clientX - box.left, event.clientY - box.top];
  };
  frame.addEventListener('wheel', event => {
    event.preventDefault();
    zoomAt(Math.exp(-event.deltaY * 0.0014), ...local(event));
  }, { passive: false });
  frame.addEventListener('pointerdown', event => {
    if (event.target.closest('.map-tools')) return;
    pointers.set(event.pointerId, local(event));
    moved = pointers.size > 1;
    start = { point: local(event), x, y };
    pinch = null;
  });
  frame.addEventListener('pointermove', event => {
    if (!pointers.has(event.pointerId)) return;
    pointers.set(event.pointerId, local(event));
    const points = [...pointers.values()];
    if (points.length === 2) {
      const gap = Math.hypot(points[0][0] - points[1][0], points[0][1] - points[1][1]);
      if (pinch) zoomAt(gap / pinch, (points[0][0] + points[1][0]) / 2, (points[0][1] + points[1][1]) / 2);
      pinch = gap;
      moved = true;
      return;
    }
    const dx = points[0][0] - start.point[0];
    const dy = points[0][1] - start.point[1];
    if (!moved && Math.hypot(dx, dy) < 6) return;
    if (!moved) frame.setPointerCapture(event.pointerId);
    moved = true;
    x = start.x + dx;
    y = start.y + dy;
    apply();
  });
  const release = event => {
    pointers.delete(event.pointerId);
    if (pointers.size === 1) start = { point: [...pointers.values()][0], x, y };
  };
  frame.addEventListener('pointerup', release);
  frame.addEventListener('pointercancel', release);
  frame.addEventListener('pointerleave', release);
  frame.addEventListener('click', event => {
    if (!moved) return;
    event.stopPropagation();
    event.preventDefault();
    moved = false;
  }, true);
  frame.addEventListener('dblclick', event => zoomAt(z > min * 1.8 ? 0.01 : 2, ...local(event), true));
  return {
    apply,
    zoom: factor => zoomAt(factor, frame.clientWidth / 2, frame.clientHeight / 2, true),
    reset: () => { z = min; apply(true); },
    focus: (u, v, target = z) => {
      z = clamp(target, min, max);
      x = frame.clientWidth / 2 - u * content.offsetWidth * z;
      y = frame.clientHeight / 2 - v * content.offsetHeight * z;
      apply(true);
    }
  };
}

function zoomTools(getView) {
  return h('div', { class: 'map-tools' },
    button('Zoom in', () => getView().zoom(1.6), { glyph: 'plus', iconOnly: true }),
    button('Zoom out', () => getView().zoom(1 / 1.6), { glyph: 'minus', iconOnly: true }),
    button('Reset view', () => getView().reset(), { glyph: 'flip', iconOnly: true }));
}

function openZoom(source, title = '') {
  const image = h('img', { src: source, alt: title, draggable: 'false' });
  const frame = h('div', { class: 'zoom-frame' }, image);
  let view;
  layer(h('figure', { class: 'zoom' }, frame, zoomTools(() => view), title && h('figcaption', {}, title)), { cls: 'layer-wide', label: title || 'Enlarged image' });
  view = panZoom(frame, image, { max: 6 });
  if (image.complete) view.apply(); else image.onload = () => view.apply();
}

function pinned(text, attrs) {
  return h('div', attrs, h('div', { class: 'pin-wrap' }, h('div', { class: 'pinned' }, story('p', { class: 'scrawl', html: inline(text) })),
    h('span', { class: 'tape left' }), h('span', { class: 'tape right' })));
}

function picture(source, title = '', cls = '') {
  return h('button', { type: 'button', class: `picture ${cls}`, 'aria-label': `Enlarge ${title || 'image'}`, onclick: event => { event.stopPropagation(); openZoom(source, title); } },
    h('img', { src: source, alt: '', loading: 'lazy' }), h('span', { class: 'picture-zoom' }, icon('zoom')));
}

const EMBLEM = '<svg viewBox="0 0 120 120" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2"><circle cx="60" cy="60" r="50"/><circle cx="60" cy="60" r="44"/><path d="M60 24c16 18 20 27 20 39a20 20 0 01-40 0c0-9 5-15 9-22 3 6 6 7 8 7 3-8 4-15 3-24z"/><path d="M42 88h36M47 94h26"/></g></svg>';
const HOUND = '<svg viewBox="0 0 120 120" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2"><circle cx="60" cy="60" r="56"/><circle cx="60" cy="60" r="52"/></g><path fill="currentColor" d="M27 58C18 56 13 48 16 38c3 6 7 11 14 12 9-3 19-2 27 0 5 1 9 0 12-3 3-4 4-9 4-13-4 0-8 2-12 4-4 2-9 4-12 2-2-1-1-3 1-4l11-8c3-3 7-5 11-5l3-6c3 1 4 4 4 7 5 4 8 11 8 19 0 9 0 16-3 23-1 4-2 7-2 11l2 20 4 4h-10l-3-20-4-10 1 10 1 16 4 4H64l-1-20 1-10c-8 2-14 1-21-1-1 5-4 8-7 11l2 16 5 5H33l-3-20c1-7-1-14-3-22z"/></svg>';
const EYES = '<svg viewBox="0 0 240 90" aria-hidden="true"><defs><pattern id="hatch" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(28)"><path d="M0 0h4" stroke="currentColor" stroke-width="1.300"/></pattern></defs><g stroke="currentColor" stroke-width="1.800" fill="none"><path d="M18 48c24-28 56-28 80 0-24 20-56 20-80 0zM142 48c24-28 56-28 80 0-24 20-56 20-80 0z"/><path d="M14 30c26-22 60-20 86-2M140 28c26-18 60-20 86 2"/><circle cx="58" cy="46" r="13" fill="url(#hatch)"/><circle cx="182" cy="46" r="13" fill="url(#hatch)"/></g><path d="M0 0h240v90H0z" fill="url(#hatch)" opacity=".22"/><circle cx="58" cy="46" r="5" fill="currentColor"/><circle cx="182" cy="46" r="5" fill="currentColor"/></svg>';

const sheet = (cls, ...children) => story('article', { class: `sheet ${cls}` }, ...children);

function flippable(front, back) {
  const card = h('div', { class: 'flip' }, h('div', { class: 'flip-face' }, front), h('div', { class: 'flip-face flip-back' }, back));
  const turn = () => { card.classList.toggle('turned'); Sound.play('page'); };
  return h('div', { class: 'flip-wrap' }, card, button('Turn over', turn, { glyph: 'flip' }));
}

const EvidenceViews = {
  letter(item) {
    const front = sheet('letter',
      item.salutation && h('p', { class: 'salutation' }, item.salutation),
      paragraphs(item.body));
    const letter = item.back ? flippable(front, sheet('letter', paragraphs(item.back))) : front;
    const envelope = h('button', { type: 'button', class: 'envelope', 'aria-label': 'Open the envelope' },
      h('span', { class: 'env-back' }), h('span', { class: 'env-letter' }), h('span', { class: 'env-front' }),
      h('span', { class: 'env-flap' }), h('span', { class: 'env-seal' }, item.seal));
    const stage = h('div', { class: 'envelope-stage' }, envelope, h('small', { class: 'hint' }, 'Break the seal'));
    envelope.addEventListener('click', async () => {
      if (envelope.classList.contains('open')) return;
      envelope.classList.add('open');
      Sound.play('envelope');
      await wait(still() ? 0 : 1250);
      stage.replaceWith(letter);
      letter.classList.add('rise');
    });
    return stage;
  },
  print(item) {
    return flippable(
      h('figure', { class: 'print' }, picture(item.image, item.title), h('figcaption', {}, item.title)),
      sheet('print-reverse', paragraphs(item.back)));
  },
  object(item) {
    const holder = h('div', { class: 'object-tilt' }, picture(item.image, item.title));
    const node = h('div', { class: 'object' }, holder, sheet('note', paragraphs(item.text)));
    holder.addEventListener('pointermove', event => {
      if (still()) return;
      const box = holder.getBoundingClientRect();
      holder.style.setProperty('--rx', `${((event.clientY - box.top) / box.height - 0.5) * -14}deg`);
      holder.style.setProperty('--ry', `${((event.clientX - box.left) / box.width - 0.5) * 18}deg`);
    });
    holder.addEventListener('pointerleave', () => { holder.style.setProperty('--rx', '0deg'); holder.style.setProperty('--ry', '0deg'); });
    return node;
  },
  clipping(item) {
    return h('div', { class: 'stack' }, sheet('clipping',
      item.emblem && h('div', { class: 'emblem', html: HOUND }),
      item.eyes && h('div', { class: 'eyes', html: EYES }),
      paragraphs(item.body || [])),
    item.text && sheet('note', paragraphs(item.text)));
  },
  diary(item) {
    const entries = item.entries.filter(entry => isDone(entry.after));
    let index = Math.max(0, entries.length - 1);
    const page = sheet('diary');
    const count = h('span', { class: 'count' });
    const back = button('Previous entry', () => show(index - 1), { glyph: 'prev', iconOnly: true });
    const forward = button('Next entry', () => show(index + 1), { glyph: 'next', iconOnly: true });
    const show = next => {
      if (next !== index) Sound.play('page');
      index = next;
      const entry = entries[index];
      page.replaceChildren(...(entry ? [h('p', { html: inline(entry.text) }), h('small', {}, chapterById(entry.after).label)] : [h('small', { lang: 'en' }, 'Nothing written yet')]));
      count.textContent = entries.length ? `${index + 1} / ${item.entries.length}` : `0 / ${item.entries.length}`;
      back.disabled = index <= 0;
      forward.disabled = index >= entries.length - 1;
    };
    show(index);
    return h('div', { class: 'object' }, picture(item.image, item.title), h('div', {}, page, h('div', { class: 'pager' }, back, count, forward)));
  },
  secret(item) {
    return h('div', { class: 'stack' },
      sheet('document', h('div', { class: 'stamp', html: EMBLEM }), paragraphs(item.body)),
      item.text && sheet('note', paragraphs(item.text)));
  }
};

function openEvidence(id, onclose) {
  const item = byId(EVIDENCE, id);
  state.seen[id] = true;
  Store.save();
  layer([h('h2', { class: 'layer-title' }, item.title), EvidenceViews[item.type](item), story('p', { class: 'about layer-about' }, item.about)], { cls: `layer-${item.type}`, onclose, label: item.title });
}

function collect(id) {
  if (state.evidence[id]) return;
  state.evidence[id] = Date.now();
  Store.save();
  Sound.play('found');
  toast('Added to archive', byId(EVIDENCE, id).title, 'archive', `#/archive/${id}`);
}

function discover(id) {
  if (state.places[id]) return;
  state.places[id] = Date.now();
  Store.save();
  toast('Marked on the map', byId(LOCATIONS, id).name, 'place', `#/map/${id}`);
}

const TABS = [
  { id: 'chapters', name: 'Chapters', glyph: 'chapters' },
  { id: 'characters', name: 'Characters', glyph: 'characters' },
  { id: 'archive', name: 'Archive', glyph: 'archive' },
  { id: 'map', name: 'Map', glyph: 'map' },
  { id: 'settings', name: 'Settings', glyph: 'settings' }
];

function progressRing() {
  const lit = totalProgress() * 12;
  const marks = Array.from({ length: 12 }, (_, index) => {
    const on = lit >= index + 1 ? 'on' : lit > index ? 'half' : '';
    return `<g transform="rotate(${index * 30} 24 24)"><path class="${on}" d="M24 2.500c2 2.600 1.700 5 0 5s-2-2.400 0-5z"/><path class="wick ${on}" d="M24 8.500v3"/></g>`;
  }).join('');
  const percent = Math.floor(totalProgress() * 100);
  return h('span', { class: 'ring', role: 'img', 'aria-label': `${percent}% read`, html: `<svg viewBox="0 0 48 48">${marks}<text x="24" y="28.500">${percent}</text></svg>` });
}

function drawNav(active) {
  const nav = $('#nav');
  document.body.dataset.view = active;
  if (!TABS.some(tab => tab.id === active)) return nav.replaceChildren();
  nav.replaceChildren(
    h('a', { class: 'brand', href: '#/title', 'aria-label': 'Title screen' }, progressRing(), h('span', {}, CONFIG.title)),
    h('nav', { 'aria-label': 'Main' }, TABS.map(tab =>
      h('a', { href: `#/${tab.id}`, class: 'tab', 'aria-current': tab.id === active ? 'page' : null }, icon(tab.glyph), h('span', {}, tab.name)))),
    h('div', { class: 'nav-end' }, soundButton(), state.last ? button('Continue', continueReading, { glyph: 'play', cls: 'btn-main nav-continue' }) : null));
}

function continueReading() {
  const chapter = state.last && chapterById(state.last.id);
  location.hash = `#/read/${chapter ? chapter.id : CHAPTERS[0].id}`;
}

function titleScreen() {
  setScene({ image: CONFIG.images.title, atmosphere: 'ash', dim: 'title', flames: true, music: CONFIG.audio.titleMusic, ambient: CONFIG.audio.titleAmbient });
  const last = state.last && chapterById(state.last.id);
  let leaving = false;
  const leave = async go => {
    if (leaving) return;
    leaving = true;
    Sound.unlock();
    Sound.play('snuff');
    screen.classList.add('opening');
    Air.snuffing = 0.001;
    await wait(still() ? 100 : 1700);
    go();
  };
  const begin = () => leave(() => {
    const first = record(CHAPTERS[0].id);
    first.b = 0;
    first.page = 0;
    location.hash = `#/read/${CHAPTERS[0].id}`;
  });
  const resume = () => leave(continueReading);
  const entry = (label, action, note, { cls = '', ...options } = {}) => h('button', { type: 'button', class: `title-item ${cls}`, onclick: action, onpointerenter: () => Sound.play('tick', 0.3), ...options },
    h('span', {}, label), note && story('small', {}, note));
  const link = (label, id) => entry(label, () => { location.hash = `#/${id}`; });
  const cover = h('button', { type: 'button', class: 'tome', 'aria-label': last ? 'Continue Reading' : 'Start Reading', onclick: last ? resume : begin },
    h('span', { class: 'tome-body' },
      h('span', { class: 'tome-back' }),
      h('span', { class: 'tome-pages' }),
      h('span', { class: 'tome-spine' }),
      h('span', { class: 'tome-front' },
        h('span', { class: 'tome-art', style: `background-image:url("${CONFIG.images.cover}")` }),
        h('span', { class: 'tome-title' }, CONFIG.titleLines.map(line => h('span', {}, line))),
        h('span', { class: 'tome-author' }, CONFIG.byline),
        h('span', { class: 'tome-shine' }))));
  const screen = h('section', { class: 'title-screen' },
    h('div', { class: 'title-words' },
      h('h1', {}, CONFIG.titleLines.map(line => h('span', {}, line))),
      h('p', { class: 'byline' }, CONFIG.byline),
      h('nav', { class: 'title-menu', 'aria-label': 'Title menu' },
        last
          ? entry('Continue Reading', resume, last.label, { cls: 'lead' })
          : entry('Start Reading', begin, null, { cls: 'lead' }),
        link('Chapter Index', 'chapters'))),
    cover,
    story('blockquote', { class: 'title-quote' }, CONFIG.quote),
    h('div', { class: 'title-sound' }, soundButton()));
  return screen;
}

const memory = {};

function menuScreen({ key, title, groups, items, preview, activate, selected }) {
  const memo = memory[key] || (memory[key] = {});
  if (selected) Object.assign(memo, selected);
  if (!groups.some(group => group.id === memo.group)) memo.group = groups[0].id;
  const rail = h('div', { class: 'rail', role: 'tablist', 'aria-label': title });
  const list = h('div', { class: 'list' });
  const detail = h('div', { class: 'detail' });
  const root = h('section', { class: `menu menu-${key}` }, h('h1', { class: 'menu-title' }, title), rail, list, detail);

  const select = (id, open) => {
    const entries = items(memo.group);
    const entry = byId(entries, id) || entries[0];
    memo.item = entry && entry.id;
    $$('.row', list).forEach(row => row.setAttribute('aria-current', row.dataset.id === memo.item));
    detail.replaceChildren(h('div', { class: 'detail-inner' },
      button('Back to list', () => root.classList.remove('show-detail'), { glyph: 'back', cls: 'detail-back' }),
      entry ? preview(entry.id, render) : null));
    root.classList.toggle('show-detail', !!open);
  };

  function render() {
    rail.replaceChildren(...groups.map(group => h('button', {
      type: 'button', role: 'tab', class: 'rail-item', 'aria-selected': String(group.id === memo.group),
      onclick: () => { memo.group = group.id; memo.item = null; Sound.play('tick', 0.5); render(); }
    }, h('span', {}, group.name), h('small', {}, group.count()))));
    const entries = items(memo.group);
    list.replaceChildren(...(entries.length ? entries.map(entry => h('button', {
      type: 'button', class: `row ${entry.state || ''}`, 'data-id': entry.id,
      onclick: () => { Sound.play('tick', 0.5); select(entry.id, true); },
      ondblclick: () => activate && activate(entry.id)
    },
    entry.image ? h('span', { class: 'row-image', style: `background-image:url("${entry.image}")` }) : h('span', { class: 'row-image empty' }, icon(entry.glyph || 'lock')),
    h('span', { class: 'row-text' }, entry.kicker && h('small', { lang: entry.kickerLang }, entry.kicker), h('b', { lang: entry.lang }, entry.title),
      entry.progress !== undefined && h('i', { class: 'bar' }, h('i', { style: `width:${entry.progress * 100}%` }))),
    (entry.mark || entry.markText) && h('span', { class: 'row-mark' }, entry.markText && h('small', {}, entry.markText), entry.mark && icon(entry.mark)))) : [h('p', { class: 'empty-list' }, 'Nothing here yet')]));
    select(memo.item);
    const current = $('[aria-current="true"]', list);
    if (current) requestAnimationFrame(() => { list.scrollTop = current.offsetTop - list.clientHeight / 2 + current.offsetHeight / 2; });
  }

  root.onkey = event => {
    const entries = items(memo.group);
    const index = entries.findIndex(entry => entry.id === memo.item);
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      const next = entries[clamp(index + (event.key === 'ArrowDown' ? 1 : -1), 0, entries.length - 1)];
      if (next) {
        select(next.id);
        $(`[data-id="${CSS.escape(next.id)}"]`, list).scrollIntoView({ block: 'nearest' });
        Sound.play('tick', 0.4);
      }
      event.preventDefault();
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      const at = groups.findIndex(group => group.id === memo.group);
      memo.group = groups[(at + (event.key === 'ArrowRight' ? 1 : -1) + groups.length) % groups.length].id;
      memo.item = null;
      render();
    } else if (event.key === 'Enter' && document.activeElement.tagName !== 'BUTTON' && document.activeElement.tagName !== 'A') {
      const main = $('.btn-main', detail);
      if (main) main.click();
    }
  };
  render();
  return root;
}

function slot(image, label, found, go) {
  return h(found ? 'button' : 'span', { class: `slot ${found ? 'found' : ''}`, type: found ? 'button' : null, title: found ? label : 'Not found', 'aria-label': found ? label : 'Not found', onclick: found ? go : null, style: found && image ? `background-image:url("${image}")` : null },
    found ? (image ? null : icon('archive')) : '?');
}

function chapterPreview(id) {
  const chapter = chapterById(id);
  const open = isOpen(chapter);
  const saved = peek(id);
  const of = type => chapter.blocks.filter(block => block.type === type).map(block => block.id);
  const evidence = of('evidence');
  const places = of('location');
  const start = fresh => {
    if (fresh) Object.assign(record(id), { b: 0, page: 0 });
    location.hash = `#/read/${id}`;
  };
  const percent = saved.done ? 100 : Math.floor(saved.p * 100);
  return [
    h('div', { class: `plate ${open ? '' : 'veiled'}`, style: `background-image:url("${chapter.image}")` }, !open && icon('lock')),
    story('small', { class: 'kicker' }, chapter.label),
    story('h2', {}, chapter.title),
    open ? story('p', { class: 'dateline' }, chapter.date) : null,
    h('dl', { class: 'facts' },
      h('div', {}, h('dt', {}, 'Reading time'), h('dd', {}, `${minutes(chapter)} min`)),
      h('div', {}, h('dt', {}, 'Progress'), h('dd', {}, `${percent}%`)),
      h('div', {}, h('dt', {}, 'Status'), h('dd', {}, saved.done ? 'Completed' : !open ? 'Locked' : saved.p > 0 ? 'Reading' : 'Unread'))),
    evidence.length + places.length > 0 && h('div', { class: 'slots' },
      evidence.map(key => { const item = byId(EVIDENCE, key); return slot(item.image, item.title, state.evidence[key], () => openEvidence(key)); }),
      places.map(key => { const item = byId(LOCATIONS, key); return slot(item.image, item.name, state.places[key], () => { location.hash = `#/map/${key}`; }); })),
    open
      ? h('div', { class: 'actions' },
        button(saved.done ? 'Read again' : saved.p > 0 ? 'Continue' : 'Read', () => start(saved.done), { cls: 'btn-main', glyph: 'play' }),
        !saved.done && saved.p > 0 && button('From the beginning', () => start(true)))
      : h('p', { class: 'locked-note' }, 'Finish ', story('span', {}, CHAPTERS[CHAPTERS.indexOf(chapter) - 1].label), ' to unlock.')
  ];
}

function bookmarkPreview(index, refresh) {
  const mark = state.bookmarks[index];
  const chapter = chapterById(mark.id);
  return [
    h('div', { class: 'plate', style: `background-image:url("${chapter.image}")` }),
    story('small', { class: 'kicker' }, chapter.label),
    story('h2', {}, chapter.title),
    story('blockquote', { class: 'excerpt' }, mark.text),
    h('div', { class: 'actions' },
      button('Open bookmark', () => { Object.assign(record(chapter.id), { b: mark.b, page: null }); location.hash = `#/read/${chapter.id}`; }, { cls: 'btn-main', glyph: 'bookmark' }),
      button('Remove', () => { state.bookmarks.splice(index, 1); Store.save(); refresh(); }, { glyph: 'close' }))
  ];
}

function chaptersScreen(target) {
  const chapter = target ? chapterById(target) : state.last && chapterById(state.last.id);
  const first = !memory.chapters;
  setScene({ image: CONFIG.images.index, atmosphere: 'dust', music: CONFIG.audio.titleMusic, ambient: 'rain' });
  return menuScreen({
    key: 'chapters', title: 'Chapter Index',
    selected: chapter && (target || first) ? { group: 'all', item: chapter.id } : null,
    groups: [
      { id: 'all', name: 'All Chapters', count: () => CHAPTERS.length },
      { id: 'bookmarks', name: 'Bookmarks', count: () => state.bookmarks.length }
    ],
    items: group => group === 'bookmarks'
      ? state.bookmarks.map((mark, index) => ({ id: String(index), title: mark.text, lang: 'id', kicker: chapterById(mark.id).label, kickerLang: 'id', image: chapterById(mark.id).image, mark: 'bookmark' }))
      : CHAPTERS.map(entry => {
        const open = isOpen(entry);
        const saved = peek(entry.id);
        return { id: entry.id, title: entry.title, lang: 'id', kicker: entry.label, kickerLang: 'id', image: entry.image, progress: saved.done ? 1 : saved.p, state: saved.done ? 'done' : open ? 'open' : 'locked', mark: saved.done ? 'check' : open ? null : 'lock', markText: saved.done ? 'Read' : `${minutes(entry)} min` };
      }),
    preview: (id, refresh) => /^\d+$/.test(id) ? bookmarkPreview(Number(id), refresh) : chapterPreview(id),
    activate: id => { const entry = chapterById(id); if (entry && isOpen(entry)) location.hash = `#/read/${id}`; }
  });
}

function archiveScreen(target) {
  setScene({ image: CONFIG.images.archive, atmosphere: 'dust', music: 'academy', ambient: 'vault' });
  const names = [...new Set(EVIDENCE.map(item => item.category))];
  const item = target && byId(EVIDENCE, target);
  const examine = id => openEvidence(id, () => route());
  return menuScreen({
    key: 'archive', title: 'Evidence Archive',
    selected: item ? { group: item.category, item: item.id } : null,
    groups: names.map(name => ({ id: name, name, count: () => {
      const all = EVIDENCE.filter(entry => entry.category === name);
      return `${all.filter(entry => state.evidence[entry.id]).length}/${all.length}`;
    } })),
    items: group => EVIDENCE.filter(entry => entry.category === group).map(entry => {
      const found = state.evidence[entry.id];
      return { id: entry.id, title: found ? entry.title : 'Not found', image: found && entry.image, glyph: found ? 'archive' : 'lock', state: found ? '' : 'locked', mark: found ? (state.seen[entry.id] ? 'zoom' : 'flame') : 'lock' };
    }),
    preview: id => {
      const entry = byId(EVIDENCE, id);
      const chapter = chapterOf('evidence', id);
      if (!state.evidence[id]) {
        return [
          h('div', { class: 'plate unknown' }, icon('lock')), h('h2', {}, 'Not found'),
          isOpen(chapter)
            ? h('div', { class: 'actions' }, h('p', { class: 'locked-note' }, 'Somewhere in ', story('span', {}, chapter.label), '.'), button('Read the chapter', () => { location.hash = `#/read/${chapter.id}`; }, { cls: 'btn-main', glyph: 'chapters' }))
            : h('p', { class: 'locked-note' }, 'Keep reading.')
        ];
      }
      return [
        entry.image ? h('div', { class: 'plate square', style: `background-image:url("${entry.image}")` }) : h('div', { class: `plate paper-plate paper-${entry.type}` }, entry.seal ? h('span', { class: 'env-seal' }, entry.seal) : h('span', { html: entry.type === 'clipping' ? HOUND : EMBLEM })),
        h('small', { class: 'kicker' }, entry.category),
        h('h2', {}, entry.title),
        h('p', { class: 'dateline' }, 'Found in ', story('span', {}, `${chapter.label}, ${chapter.title}`)),
        story('p', { class: 'about' }, entry.about),
        h('div', { class: 'actions' }, button({ letter: 'Open envelope', print: 'Examine', diary: 'Read journal', secret: 'Read document', clipping: 'Read', object: 'Examine' }[entry.type], () => examine(id), { cls: 'btn-main', glyph: 'zoom' }))
      ];
    },
    activate: id => { if (state.evidence[id]) examine(id); }
  });
}

function charactersScreen(target) {
  setScene({ image: CONFIG.images.title, atmosphere: 'ember', music: CONFIG.audio.titleMusic, ambient: 'vault' });
  const cast = CHARACTERS.filter(reached);
  const faces = entry => (entry.images || []).filter(reached);
  const face = entry => { const open = faces(entry); return open.length ? open[open.length - 1].src : entry.image; };
  let index = Math.max(0, cast.findIndex(entry => entry.id === (target || memory.character)));
  const stage = h('div', { class: 'cast-stage' });
  const strip = h('div', { class: 'cast-strip', role: 'tablist', 'aria-label': 'Characters' }, cast.map((entry, at) =>
    h('button', { type: 'button', role: 'tab', class: 'cast-pick', title: entry.name, 'aria-label': entry.name, onclick: () => { Sound.play('tick', 0.5); show(at); } }, h('img', { src: face(entry), alt: '' }))));
  const chips = (title, list) => !list.length ? [] : [h('h3', {}, title), story('ul', { class: 'cast-chips' }, list.map(item => h('li', {}, item.text)))];

  function show(next) {
    index = (next + cast.length) % cast.length;
    const entry = cast[index];
    const chapter = chapterById(entry.chapter);
    memory.character = entry.id;
    const open = faces(entry);
    const shots = open.length ? open : [{ src: entry.image, label: entry.name }];
    const last = shots.length - 1;
    const known = (entry.titles || []).filter(reached);
    const rank = known.length ? known[known.length - 1].text : entry.title;
    const art = h('img', { src: shots[last].src, alt: entry.name });
    const pose = shots.length < 2 ? null : h('div', { class: 'cast-pose' }, shots.map((shot, at) => {
      const tab = button(shot.label, () => {
        art.src = shot.src;
        $$('.cast-pose button', stage).forEach(other => other.setAttribute('aria-pressed', other === tab));
      }, { cls: 'pose-btn' });
      tab.setAttribute('aria-pressed', at === last);
      return tab;
    }));
    stage.replaceChildren(
      h('div', { class: 'cast-portrait' }, art, pose),
      h('div', { class: 'cast-text' },
        story('small', { class: 'kicker' }, rank),
        story('h2', {}, entry.name),
        story('p', { class: 'about' }, entry.text),
        chips('Occupation', entry.role.filter(reached)),
        chips('Power', entry.power.filter(reached)),
        h('a', { class: 'cast-chapter', href: `#/chapters/${chapter.id}` }, 'First seen in ', story('span', {}, `${chapter.label}, ${chapter.title}`))));
    stage.scrollTop = 0;
    $$('.cast-pick', strip).forEach((pick, at) => pick.setAttribute('aria-selected', at === index));
    const pick = strip.children[index];
    strip.scrollTo({ left: pick.offsetLeft - strip.clientWidth / 2 + pick.offsetWidth / 2, behavior: still() ? 'auto' : 'smooth' });
  }

  if (!cast.length) return h('section', { class: 'cast cast-empty' }, h('h1', { class: 'menu-title' }, 'Characters'),
    h('p', { class: 'cast-none' }, 'No one here yet. Characters appear as you read, and their titles grow with the story.'));
  const root = h('section', { class: 'cast' }, h('h1', { class: 'menu-title' }, 'Characters'), stage,
    h('div', { class: 'cast-bar' },
      button('Previous character', () => show(index - 1), { glyph: 'prev', iconOnly: true }), strip,
      button('Next character', () => show(index + 1), { glyph: 'next', iconOnly: true })));
  root.onkey = event => {
    if (event.key === 'ArrowLeft') show(index - 1);
    if (event.key === 'ArrowRight') show(index + 1);
  };
  root.onmount = () => show(index);
  show(index);
  return root;
}

function mapScreen(target) {
  setScene({ image: CONFIG.images.title, atmosphere: 'mist', music: 'marsh', ambient: 'wind' });
  const known = LOCATIONS.filter(place => state.places[place.id]);
  const world = h('div', { class: 'world' }, h('img', { src: CONFIG.images.map, alt: 'Map of Valdenmar and Mereth', draggable: 'false' }));
  const frame = h('div', { class: 'map-frame' }, world);
  const panel = h('aside', { class: 'map-panel' });
  let view;
  const small = place => place.y > 74 && place.x > 50;
  const stops = CHAPTERS.flatMap(chapter => chapter.blocks.filter(block => block.type === 'location').map(block => byId(LOCATIONS, block.id))).filter(place => state.places[place.id] && !small(place));
  const path = stops.map((place, index) => {
    if (!index) return `M${place.x} ${place.y}`;
    const from = stops[index - 1];
    const bend = index % 2 ? 0.14 : -0.14;
    return `Q${(from.x + place.x) / 2 + (place.y - from.y) * bend} ${(from.y + place.y) / 2 - (place.x - from.x) * bend} ${place.x} ${place.y}`;
  }).join('');
  world.append(h('span', { class: 'journey', html: `<svg viewBox="0 0 100 100" preserveAspectRatio="none"><path d="${path}"/></svg>` }));
  LOCATIONS.forEach(place => {
    const open = !!state.places[place.id];
    const at = `left:${place.x}%;top:${place.y}%`;
    world.append(h('span', { class: `fog ${open ? 'lifted' : ''} ${small(place) ? 'fog-small' : ''}`, style: at }));
    world.append(open
      ? h('button', { type: 'button', class: `spot ${small(place) ? 'spot-small' : ''} ${place.labelAbove ? 'spot-above' : ''} ${state.seen[place.id] ? '' : 'new'}`, style: at, 'data-id': place.id, 'aria-label': place.name, onclick: () => show(place.id) }, h('span', { class: 'spot-pin' }, icon(place.glyph || 'place')), h('span', { class: 'spot-name' }, place.name))
      : h('span', { class: 'spot-unknown', style: at, role: 'img', 'aria-label': 'Undiscovered place' }, '?'));
  });
  REGIONS.forEach(region => world.append(h('span', { class: 'region', style: `left:${region.x}%;top:${region.y}%` }, region.name)));


  const legend = h('ul', { class: 'legend' }, [['here', 'Selected'], ['found', 'Discovered'], ['hidden', 'Undiscovered'], ['way', 'Your journey']].map(([kind, name]) => h('li', { class: `legend-${kind}` }, name)));
  const stage = h('div', { class: 'map-stage' }, frame, legend, panel);
  const focus = place => {
    const zoom = small(place) ? Math.max(2.4, 2700 / world.offsetWidth) : 1.7;
    view.focus(place.x / 100, place.y / 100, zoom);
  };

  const show = (id, move = true) => {
    const place = byId(LOCATIONS, id);
    if (!place || !state.places[id]) return;
    state.seen[id] = true;
    Store.save();
    $$('.spot', world).forEach(spot => { const on = spot.dataset.id === id; spot.classList.toggle('active', on); if (on) spot.classList.remove('new'); });
    const chapter = chapterOf('location', id);
    const mentions = CHAPTERS.filter(entry => entry !== chapter && peek(entry.id).p > 0 && entry.text.includes(place.name)).slice(0, 12);
    const evidence = chapter.blocks.filter(block => block.type === 'evidence' && state.evidence[block.id]).map(block => byId(EVIDENCE, block.id));
    const index = known.indexOf(place);
    panel.replaceChildren(
      button('Close', () => { panel.classList.remove('open'); $$('.spot', world).forEach(spot => spot.classList.remove('active')); stage.classList.remove('split'); view.apply(true); }, { glyph: 'close', iconOnly: true, cls: 'panel-close' }),
      picture(place.image, place.name),
      h('div', { class: 'panel-text' },
        h('small', { class: 'kicker' }, place.kind),
        h('h2', {}, place.name),
        story('p', { class: 'about' }, place.about),
        h('h3', {}, 'From the novel'),
        story('div', { class: 'prose' }, paragraphs(place.text)),
        h('h3', {}, 'First seen'),
        h('div', { class: 'chips' }, h('a', { href: `#/read/${chapter.id}`, lang: 'id', onclick: () => Object.assign(record(chapter.id), { b: chapter.blocks.findIndex(block => block.type === 'location' && block.id === id), page: null }) }, `${chapter.label}, ${chapter.title}`)),
        mentions.length > 0 && [h('h3', {}, 'Mentioned in'), h('div', { class: 'chips' }, mentions.map(entry => h('a', { href: `#/chapters/${entry.id}`, lang: 'id' }, entry.label)))],
        evidence.length > 0 && [h('h3', {}, 'Evidence from this chapter'), h('div', { class: 'slots' }, evidence.map(item => slot(item.image, item.title, true, () => openEvidence(item.id))))]),
      h('div', { class: 'pager' },
        button('Previous place', () => show(known[(index - 1 + known.length) % known.length].id), { glyph: 'prev', iconOnly: true }),
        h('span', { class: 'count' }, `${index + 1} / ${known.length}`),
        button('Next place', () => show(known[(index + 1) % known.length].id), { glyph: 'next', iconOnly: true })));
    panel.classList.add('open');
    stage.classList.add('split');
    panel.scrollTop = 0;
    Sound.play('tick', 0.5);
    if (move && view) focus(place);
  };

  const root = h('section', { class: 'map-screen' },
    h('div', { class: 'map-bar' }, h('h1', { class: 'menu-title' }, 'Map'), h('div', { class: 'map-count' }, icon('place'), `${known.length} / ${LOCATIONS.length}`), zoomTools(() => view)),
    stage);
  root.onmount = () => {
    const fit = () => {
      const wide = stage.clientWidth > stage.clientHeight;
      const width = Math.max(1000, Math[wide ? 'min' : 'max'](stage.clientWidth, stage.clientHeight * 1.6));
      world.style.width = `${width}px`;
      world.style.height = `${width / 1.6}px`;
      legend.hidden = wide && width / 1.6 > stage.clientHeight + 2;
      if (view) view.apply();
    };
    fit();
    view = panZoom(frame, world, { max: 5, onchange: zoom => {
      world.classList.toggle('near', zoom * world.offsetWidth > 2100);
      legend.classList.toggle('away', zoom > 1.1);
    } });
    view.apply();
    root.resize = fit;
    if (target) show(target);
    else if (known.length && innerWidth < 800) view.focus(known.at(-1).x / 100, known.at(-1).y / 100, 1);
  };
  root.onkey = event => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft' || !known.length) return;
    const active = known.findIndex(place => $(`.spot[data-id="${place.id}"]`, world).classList.contains('active'));
    show(known[(active + (event.key === 'ArrowRight' ? 1 : -1) + known.length) % known.length].id);
  };
  return root;
}

function settingsPanel(onchange = () => {}) {
  const set = (key, value) => {
    settings()[key] = value;
    Store.save();
    applySettings();
    onchange(key);
  };
  const choice = (label, key, options) => {
    const group = h('div', { class: 'segment', role: 'radiogroup', 'aria-label': label }, options.map(([value, name, glyph]) => h('button', {
      type: 'button', role: 'radio', 'aria-checked': String(settings()[key] === value), onclick: event => {
        $$('button', group).forEach(node => node.setAttribute('aria-checked', String(node === event.currentTarget)));
        Sound.play('tick', 0.5);
        set(key, value);
      }
    }, glyph && icon(glyph), name)));
    return h('div', { class: 'setting' }, h('span', {}, label), group);
  };
  const range = (label, key, min, max, step, format) => {
    const output = h('output', {}, format(settings()[key]));
    const input = h('input', { type: 'range', min, max, step, value: settings()[key], 'aria-label': label });
    const paint = () => input.style.setProperty('--fill', `${(input.value - min) / (max - min) * 100}%`);
    input.addEventListener('input', () => { output.textContent = format(Number(input.value)); paint(); });
    input.addEventListener(key === 'fontSize' ? 'change' : 'input', () => set(key, Number(input.value)));
    paint();
    return h('label', { class: 'setting' }, h('span', {}, label), h('span', { class: 'range' }, input, output));
  };
  const percent = value => `${Math.round(value * 100)}%`;
  const reset = h('div', { class: 'setting' }, h('span', {}, 'Progress'));
  const ask = () => reset.replaceChildren(h('span', {}, 'Progress'), button('Reset progress', confirm, { glyph: 'reset' }));
  const confirm = () => reset.replaceChildren(h('span', {}, 'Erase all progress?'), h('div', { class: 'actions' },
    button('Erase', () => {
      const kept = settings();
      state = { ...Store.blank(), settings: kept };
      Object.keys(memory).forEach(key => delete memory[key]);
      Store.save();
      Sound.play('snuff');
      $$('dialog').forEach(dialog => dialog.close());
      location.hash = '#/title';
    }, { cls: 'btn-main' }), button('Keep', ask)));
  ask();
  return h('div', { class: 'settings' },
    h('section', {}, h('h2', {}, 'Reading'),
      choice('Reading mode', 'mode', [['book', 'Book', 'book'], ['scroll', 'Scroll', 'scroll'], ['type', 'Typewriter', 'type']]),
      choice('Paper', 'paper', [['dark', 'Dark'], ['sepia', 'Sepia'], ['light', 'Light']]),
      range('Font size', 'fontSize', 15, 27, 1, value => `${value}px`),
      range('Typewriter speed', 'typeSpeed', 15, 150, 5, value => `${value}/s`)),
    h('section', {}, h('h2', {}, 'Sound'),
      range('Music', 'music', 0, 1, 0.05, percent),
      range('Ambience', 'ambient', 0, 1, 0.05, percent),
      range('Sound effects', 'effects', 0, 1, 0.05, percent),
      choice('All sound', 'muted', [[false, 'On'], [true, 'Muted']])),
    h('section', {}, h('h2', {}, 'Display'),
      choice('Reduced motion', 'reducedMotion', [[false, 'Off'], [true, 'On']]),
      reset));
}

function settingsScreen() {
  setScene({ image: imagePath('topeng'), atmosphere: 'dust', music: CONFIG.audio.titleMusic, ambient: 'hearth' });
  return h('section', { class: 'settings-screen' }, h('h1', { class: 'menu-title' }, 'Settings'), settingsPanel());
}

function applySettings() {
  const root = document.documentElement;
  root.dataset.paper = settings().paper;
  root.dataset.motion = still() ? 'reduced' : 'full';
  root.style.setProperty('--size', `${settings().fontSize}px`);
  refreshSoundButtons();
}

class Reader {
  constructor(chapter) {
    this.chapter = chapter;
    this.blocks = chapter.blocks;
    this.saved = record(chapter.id);
    this.at = clamp(this.saved.b || 0, 0, this.blocks.length);
    this.page = 0;
    this.visible = [0, 0];
    this.busy = false;
    this.build();
  }

  build() {
    const { chapter } = this;
    this.bar = h('i', {});
    this.count = h('span', { class: 'count' });
    this.stage = h('div', { class: 'stage' });
    this.prevButton = button('Previous page', () => this.turn(-1), { glyph: 'prev', iconOnly: true, cls: 'turn turn-prev' });
    this.nextButton = button('Next page', () => this.turn(1), { glyph: 'next', iconOnly: true, cls: 'turn turn-next' });
    this.playButton = button('Pause', () => this.toggleTyping(), { glyph: 'pause', iconOnly: true, cls: 'play' });
    this.markButton = button('Bookmark', () => this.toggleBookmark(), { glyph: 'bookmark', iconOnly: true, cls: 'mark' });
    this.modes = h('div', { class: 'segment modes', role: 'radiogroup', 'aria-label': 'Reading mode' }, [['book', 'Book Mode'], ['scroll', 'Scroll Mode'], ['type', 'Typewriter Mode']].map(([mode, name]) =>
      h('button', { type: 'button', role: 'radio', title: name, 'aria-label': name, 'data-mode': mode, onclick: event => { event.currentTarget.blur(); settings().mode = mode; Store.save(); this.layout(); } }, icon(mode))));
    this.root = h('section', { class: 'reader' },
      h('header', { class: 'reader-top' },
        button('Chapters', () => { location.hash = `#/chapters/${chapter.id}`; }, { glyph: 'back', cls: 'leave' }),
        story('p', { class: 'reader-title' }, h('small', {}, chapter.label), h('span', {}, chapter.title)),
        h('div', { class: 'reader-tools' }, this.modes, this.markButton,
          button('Settings', () => this.openSettings(), { glyph: 'settings', iconOnly: true }))),
      this.stage,
      h('footer', { class: 'reader-foot' }, this.prevButton, this.playButton,
        h('div', { class: 'progress', role: 'progressbar', 'aria-label': 'Chapter progress', 'aria-valuemin': 0, 'aria-valuemax': 100 }, this.bar), this.count, this.nextButton, soundButton()));
    this.root.addEventListener('click', event => this.click(event));
    this.root.onkey = event => this.key(event);
    this.root.onmount = async () => {
      await Promise.race([document.fonts.ready, wait(2500)]);
      if (this.root.isConnected) this.layout();
    };
    this.root.resize = () => { clearTimeout(this.resizing); this.resizing = setTimeout(() => this.root.isConnected && this.layout(), 180); };
    this.root.onleave = () => { this.gone = true; this.stopTyping(); Store.save(); };
  }

  openSettings() {
    this.stopTyping();
    const before = JSON.stringify([settings().mode, settings().fontSize]);
    layer([h('h2', { class: 'layer-title' }, 'Settings'), settingsPanel()], { cls: 'layer-settings', label: 'Settings', onclose: () => {
      if (!this.root.isConnected || this.gone) return;
      if (before !== JSON.stringify([settings().mode, settings().fontSize])) this.layout();
      else if (settings().mode === 'type') this.startTyping();
    } });
  }

  opener() {
    const { chapter } = this;
    return story('header', { class: 'opener', 'data-b': 0 },
      h('div', { class: 'opener-art', style: `background-image:url("${chapter.image}")` }),
      h('small', {}, chapter.label), h('h1', {}, chapter.title), h('p', {}, chapter.date));
  }

  block(index) {
    const block = this.blocks[index];
    if (!block) return this.ending();
    const attrs = { 'data-b': index, class: `block block-${block.type}` };
    if (block.type === 'text') {
      if (index === this.blocks.findIndex(entry => entry.type === 'text')) attrs.class += ' first';
      return story('p', { ...attrs, html: inline(block.text) });
    }
    if (block.type === 'paper' || (block.type === 'quote' && block.kind === 'note')) {
      if (block.type === 'quote') attrs.class += ' sheet-note';
      return pinned(block.text, attrs);
    }
    if (block.type === 'quote' && block.kind) {
      attrs.class += ` sheet-${block.kind}`;
      return h('div', attrs, h('div', { class: `doc doc-${block.kind}` }, story('div', { class: 'doc-body' }, paragraphs(block.text))));
    }
    if (block.type === 'quote') return story('blockquote', attrs, paragraphs(block.text));
    if (block.type === 'image' || block.type === 'location') {
      const source = this.shot(block);
      if (!source || this.shown(index, source)) return h('div', { ...attrs, 'aria-hidden': 'true' });
      const place = block.type === 'location' ? byId(LOCATIONS, block.id) : null;
      return h('figure', attrs, picture(source, place ? place.name : ''));
    }
    return h('div', { ...attrs, 'aria-hidden': 'true' });
  }

  shot(block) {
    if (block.type === 'image') return imagePath(block.id);
    const place = byId(LOCATIONS, block.id);
    return place && place.image;
  }

  shown(index, source) {
    if (source === this.chapter.image) return true;
    return this.blocks.slice(0, index).some(earlier => this.shot(earlier) === source);
  }

  ending() {
    const { chapter } = this;
    const index = CHAPTERS.indexOf(chapter);
    const next = CHAPTERS[index + 1];
    return h('div', { class: 'block block-end', 'data-b': this.blocks.length },
      h('span', { class: 'end-flame' }, icon('flame')),
      h('b', {}, next ? 'End of chapter' : 'The End'),
      next
        ? button(`Next chapter`, () => { Object.assign(record(next.id), { b: 0, page: 0 }); location.hash = `#/read/${next.id}`; }, { cls: 'btn-main' })
        : button('Chapter Index', () => { location.hash = '#/chapters'; }, { cls: 'btn-main' }),
      next && story('small', {}, `${next.label} · ${next.title}`));
  }

  layout() {
    this.stopTyping();
    this.busy = false;
    const { mode } = settings();
    this.mode = mode;
    this.root.dataset.mode = mode;
    $$('[data-mode]', this.modes).forEach(node => node.setAttribute('aria-checked', String(node.dataset.mode === mode)));
    if (mode === 'book') this.layoutBook();
    else this.layoutStrip(mode);
  }

  layoutBook() {
    const width = this.stage.clientWidth;
    const height = this.stage.clientHeight;
    this.per = width >= 860 && width > height ? 2 : 1;
    const pageHeight = Math.floor(Math.min(height - (this.per === 2 ? 20 : 4), 900));
    const pageWidth = Math.floor(this.per === 2 ? Math.min((width - 150) / 2, pageHeight * 0.76, 580) : Math.min(width - 12, 620));
    const padX = Math.round(pageWidth * (this.per === 2 ? 0.115 : 0.075));
    const padY = Math.round(this.per === 2 ? pageHeight * 0.075 : 30);
    this.pageWidth = pageWidth;
    this.book = h('div', { class: `book ${this.per === 1 ? 'single' : ''}`, style: `--pw:${pageWidth}px;--ph:${pageHeight}px;--padx:${padX}px;--pady:${padY}px;--per:${this.per}` });
    this.flow = h('div', { class: 'flow' }, this.opener());
    for (let index = 0; index <= this.blocks.length; index++) this.flow.append(this.block(index));
    this.flow.append(h('span', { class: 'sentinel' }));
    this.papers = Array.from({ length: this.per }, (_, side) => h('div', { class: `paper ${this.per === 2 ? (side ? 'right' : 'left') : 'right'}` }, h('span', { class: 'folio' })));
    this.window = h('div', { class: 'window' }, this.flow);
    this.book.append(h('div', { class: 'boards' }), ...this.papers, this.window, h('span', { class: 'ribbon' }));
    this.stage.replaceChildren(this.book);
    const origin = this.flow.getBoundingClientRect().left;
    const pageOf = node => Math.max(0, Math.floor((node.getBoundingClientRect().left - origin) / pageWidth + 0.01));
    const pageEnd = node => { const rects = node.getClientRects(); return Math.max(0, Math.floor((rects[rects.length - 1].left - origin) / pageWidth + 0.01)); };
    this.pages = pageOf($('.sentinel', this.flow)) + 1;
    this.spreads = Math.ceil(this.pages / this.per);
    this.map = $$('[data-b]', this.flow).filter(node => node.parentNode === this.flow && !node.classList.contains('opener')).map(node => ({ b: Number(node.dataset.b), from: pageOf(node), to: pageEnd(node) }));
    let page = null;
    if (this.saved.page !== null && this.saved.pages === this.pages && this.saved.per === this.per) page = this.saved.page;
    if (page === null) {
      const spot = this.map.find(entry => entry.b === this.at);
      page = this.at > 0 && spot ? Math.floor(spot.from / this.per) : 0;
    }
    this.page = clamp(page, 0, this.spreads - 1);
    this.swipe();
    this.settle();
  }

  swipe() {
    let start = null;
    this.book.addEventListener('pointerdown', event => { start = event.pointerType === 'mouse' ? null : [event.clientX, event.clientY]; });
    this.book.addEventListener('pointerup', event => {
      if (!start) return;
      const dx = event.clientX - start[0];
      const dy = event.clientY - start[1];
      start = null;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.4) { this.swiped = Date.now(); this.turn(dx < 0 ? 1 : -1); }
    });
    this.book.addEventListener('pointercancel', () => { start = null; });
  }

  settle() {
    this.flow.style.transform = `translateX(${-this.page * this.per * this.pageWidth}px)`;
    this.papers.forEach((paper, side) => {
      const number = this.page * this.per + side + 1;
      $('.folio', paper).textContent = number <= this.pages && number > 1 ? number : '';
    });
    const low = this.page * this.per;
    const high = low + this.per - 1;
    const seen = this.map.filter(entry => entry.to >= low && entry.from <= high);
    const starts = seen.filter(entry => entry.from >= low);
    const first = (starts[0] || seen[0] || { b: 0 }).b;
    const last = seen.length ? seen.at(-1).b : 0;
    $$('[data-b]', this.flow).forEach(node => {
      const entry = this.map.find(item => item.b === Number(node.dataset.b));
      node.inert = !!entry && !node.classList.contains('opener') && (entry.to < low || entry.from > high);
    });
    this.window.scrollLeft = 0;
    this.prevButton.disabled = this.page === 0;
    this.nextButton.disabled = this.page >= this.spreads - 1;
    this.count.textContent = `${this.page + 1} / ${this.spreads}`;
    Object.assign(this.saved, { page: this.page, pages: this.pages, per: this.per });
    this.see(first, last, this.page === 0 && this.spreads > 1 ? 0 : null);
  }

  face(page, side) {
    const flow = this.flow.cloneNode(true);
    flow.style.transform = `translateX(${-page * this.pageWidth}px)`;
    return h('div', { class: `paper ${side}`, inert: true }, h('div', { class: 'window' }, flow), h('span', { class: 'folio' }, page < this.pages && page > 0 ? page + 1 : ''));
  }

  async turn(step) {
    if (this.mode !== 'book') return this.scrollPage(step);
    const target = this.page + step;
    if (this.busy || target < 0 || target >= this.spreads) return;
    Sound.play('page');
    if (still()) { this.page = target; return this.settle(); }
    this.busy = true;
    const { per } = this;
    const old = this.page * per;
    const fresh = target * per;
    const leaf = h('div', { class: `leaf ${step > 0 ? 'forward' : 'backward'}` });
    const extras = [leaf];
    if (per === 2) {
      const front = this.face(step > 0 ? old + 1 : fresh + 1, 'right');
      const back = this.face(step > 0 ? fresh : old, 'left');
      back.classList.add('reverse');
      leaf.append(front, back);
      const cover = this.face(step > 0 ? old : old + 1, step > 0 ? 'left' : 'right');
      cover.classList.add('held');
      extras.unshift(cover);
      this.book.append(...extras);
      this.page = target;
      this.settle();
    } else {
      const front = this.face(step > 0 ? old : fresh, 'right');
      leaf.append(front, h('div', { class: 'paper left reverse' }));
      this.book.append(leaf);
      if (step > 0) { this.page = target; this.settle(); }
    }
    await new Promise(resolve => { leaf.addEventListener('animationend', event => event.target === leaf && resolve()); setTimeout(resolve, 1300); });
    if (this.gone || !leaf.isConnected) return;
    if (per === 1 && step < 0) { this.page = target; this.settle(); }
    extras.forEach(node => node.remove());
    this.busy = false;
  }

  layoutStrip(mode) {
    this.strip = h('article', { class: 'strip' }, this.opener());
    this.scroller = h('div', { class: 'scroller', tabindex: '-1' }, this.strip, h('span', { class: 'ribbon' }));
    this.stage.replaceChildren(this.scroller);
    const typed = mode === 'type' ? Math.min(this.at, this.blocks.length) : this.blocks.length + 1;
    for (let index = 0; index < typed; index++) this.strip.append(this.block(index));
    this.typed = typed;
    this.saved.page = null;
    let waiting = false;
    this.scroller.addEventListener('scroll', () => {
      if (waiting) return;
      waiting = true;
      requestAnimationFrame(() => { waiting = false; if (!this.gone) this.watch(); });
    }, { passive: true });
    if (this.at > 0) {
      const node = $(`:scope > [data-b="${this.at}"]:not(.opener)`, this.strip);
      if (node) this.scroller.scrollTop = node.offsetTop - 60;
      else this.scroller.scrollTop = this.scroller.scrollHeight;
    }
    this.watch();
    if (mode === 'type') this.startTyping();
  }

  watch() {
    const box = this.scroller.getBoundingClientRect();
    let first = null;
    let last = 0;
    for (const node of this.strip.children) {
      if (node.classList.contains('opener')) continue;
      const rect = node.getBoundingClientRect();
      if (rect.top > box.bottom - 30) break;
      last = Number(node.dataset.b);
      if (first === null && rect.bottom > box.top + 60) first = last;
    }
    if (this.mode === 'type') last = Math.min(last, this.typed);
    this.prevButton.disabled = this.scroller.scrollTop < 4;
    this.nextButton.disabled = this.mode === 'scroll' && this.scroller.scrollTop + this.scroller.clientHeight >= this.scroller.scrollHeight - 4;
    this.see(this.mode === 'type' ? this.typed : first ?? last, last, this.scroller.scrollTop < 10 && this.mode === 'scroll' ? 0 : null);
    this.count.textContent = `${Math.round(this.fraction * 100)}%`;
  }

  scrollPage(step) {
    if (this.mode === 'type' && step > 0) return this.hurry();
    this.scroller.scrollBy({ top: step * this.scroller.clientHeight * 0.85, behavior: still() ? 'auto' : 'smooth' });
  }

  see(first, last, start) {
    const total = this.blocks.length;
    this.at = start === 0 ? 0 : first;
    this.visible = [first, last];
    this.fraction = clamp(last / total, 0, 1);
    this.bar.style.width = `${this.fraction * 100}%`;
    this.bar.parentNode.setAttribute('aria-valuenow', Math.round(this.fraction * 100));
    this.saved.b = this.at;
    if (start !== 0) this.saved.p = Math.max(this.saved.p, this.fraction);
    state.last = { id: this.chapter.id, time: Date.now() };
    this.blocks.slice(0, last + 1).forEach(block => { 
      if (block.type === 'location') discover(block.id);
      if (block.type === 'evidence') collect(block.id);
    });
    if (last >= total) this.complete();
    this.markButton.setAttribute('aria-pressed', String(this.marks().length > 0));
    this.root.classList.toggle('marked', this.marks().length > 0);
    Store.save();
  }

  complete() {
    if (this.saved.done) return;
    this.saved.done = true;
    this.saved.p = 1;
    Store.save();
    Sound.play('match');
    const next = CHAPTERS[CHAPTERS.indexOf(this.chapter) + 1];
    if (!CONFIG.unlockAllChapters && next) toast('Chapter unlocked', `${next.label} · ${next.title}`, 'chapters', `#/chapters/${next.id}`);
  }

  marks() {
    const [first, last] = this.visible;
    return state.bookmarks.filter(mark => mark.id === this.chapter.id && mark.b >= Math.min(first, last) && mark.b <= last);
  }

  toggleBookmark() {
    const marks = this.marks();
    if (marks.length) {
      state.bookmarks = state.bookmarks.filter(mark => !marks.includes(mark));
    } else {
      let index = clamp(this.visible[0], 0, this.blocks.length - 1);
      while (index > 0 && !this.blocks[index].text) index--;
      if (index < this.visible[0]) index = this.visible[0];
      const source = this.blocks[index].text || this.chapter.title;
      const plain = source.replace(/\*/g, '').replace(/\s+/g, ' ');
      state.bookmarks.unshift({ id: this.chapter.id, b: index, text: plain.length > 130 ? `${plain.slice(0, 130).replace(/\s\S*$/, '')}…` : plain, time: Date.now() });
      Sound.play('found', 0.5);
      toast('Bookmark placed', this.chapter.label, 'bookmark', '#/chapters');
      memory.chapters = { group: 'bookmarks' };
    }
    this.markButton.setAttribute('aria-pressed', String(!marks.length));
    this.root.classList.toggle('marked', !marks.length);
    Store.save();
  }

  click(event) {
    if (event.target.closest('button, a, input, dialog') || String(getSelection())) return;
    if (this.mode === 'type' && event.target.closest('.stage')) return this.hurry();
    if (this.mode !== 'book' || !event.target.closest('.book') || Date.now() - (this.swiped || 0) < 500) return;
    const box = this.book.getBoundingClientRect();
    const across = (event.clientX - box.left) / box.width;
    if (across > 0.72) this.turn(1);
    else if (across < 0.28) this.turn(-1);
  }

  key(event) {
    const { key } = event;
    if (key === 'ArrowRight' || key === 'PageDown') this.turn(1);
    else if (key === 'ArrowLeft' || key === 'PageUp') this.turn(-1);
    else if (key === ' ' && event.target.tagName !== 'BUTTON') this.turn(event.shiftKey ? -1 : 1);
    else if (key === 'b' || key === 'B') this.toggleBookmark();
    else if ((key === 'ArrowDown' || key === 'ArrowUp') && this.mode !== 'book') this.scroller.scrollBy({ top: key === 'ArrowDown' ? 90 : -90 });
    else return;
    event.preventDefault();
  }

  startTyping() {
    this.typing = true;
    this.paintPlay();
    if (!this.current) this.typeNext();
    else this.typeLoop();
  }

  stopTyping() {
    this.typing = false;
    cancelAnimationFrame(this.frame);
    clearTimeout(this.pause);
    this.paintPlay();
  }

  toggleTyping() {
    if (this.typing) this.stopTyping(); else this.startTyping();
  }

  paintPlay() {
    const name = this.typing ? 'Pause' : 'Play';
    this.playButton.replaceChildren(icon(this.typing ? 'pause' : 'play'));
    this.playButton.title = name;
    this.playButton.setAttribute('aria-label', name);
  }

  hurry() {
    if (this.current) return this.finishBlock();
    clearTimeout(this.pause);
    if (!this.typing) this.startTyping(); else this.typeNext();
  }

  typeNext() {
    if (this.gone || this.mode !== 'type' || !this.strip.isConnected) return;
    if (this.typed > this.blocks.length || $(':scope > .block-end', this.strip)) return this.stopTyping();
    const node = this.block(this.typed);
    const block = this.blocks[this.typed];
    this.strip.append(node);
    if (block && (block.type === 'text' || block.type === 'quote' || block.type === 'paper') && !still()) {
      const walker = document.createTreeWalker(node, NodeFilter.SHOW_TEXT);
      const texts = [];
      while (walker.nextNode()) texts.push(walker.currentNode);
      this.current = { node, step: 0, budget: 1, clicks: 0, parts: texts.map(text => {
        const ghost = h('span', { class: 'ghost' }, text.data);
        const shown = document.createTextNode('');
        const full = text.data;
        text.replaceWith(shown, ghost);
        return { full, shown, ghost, length: 0 };
      }) };
      this.clock = 0;
      this.typeLoop();
      this.follow();
      return;
    }
    node.classList.add('rise');
    this.typed++;
    this.follow();
    this.watch();
    if (block) this.pause = setTimeout(() => this.typing && this.typeNext(), block.type === 'evidence' ? 0 : still() ? 1200 : 900);
    else this.stopTyping();
  }

  typeLoop() {
    cancelAnimationFrame(this.frame);
    this.clock = performance.now();
    const tick = now => {
      if (!this.typing || !this.current) return;
      const { current } = this;
      current.budget += Math.min(0.1, (now - this.clock) / 1000) * settings().typeSpeed;
      this.clock = now;
      while (current.budget >= 1) {
        const part = current.parts[current.step];
        if (!part) return this.finishBlock();
        if (part.length >= part.full.length) { current.step++; continue; }
        const letter = part.full[part.length++];
        current.budget -= /[.!?—]/.test(letter) ? 7 : /[,;]/.test(letter) ? 3 : 1;
        part.shown.data = part.full.slice(0, part.length);
        part.ghost.textContent = part.full.slice(part.length);
        if (letter !== ' ' && now - current.clicks > 62) {
          current.clicks = now;
          Sound.play(`type${1 + Math.floor(Math.random() * 3)}`, 0.35 + Math.random() * 0.25);
        }
      }
      this.follow();
      this.frame = requestAnimationFrame(tick);
    };
    this.frame = requestAnimationFrame(tick);
  }

  finishBlock() {
    const { current } = this;
    if (!current) return;
    current.parts.forEach(part => { part.shown.data = part.full; part.ghost.remove(); });
    this.current = null;
    this.typed++;
    this.follow();
    this.watch();
    clearTimeout(this.pause);
    this.pause = setTimeout(() => this.typing && this.typeNext(), 420);
  }

  follow() {
    const { scroller, current } = this;
    const live = current && current.parts.find(part => part.length < part.full.length);
    const node = live ? live.ghost : this.strip.lastElementChild;
    const rects = node.getClientRects();
    if (!rects.length) return;
    const box = scroller.getBoundingClientRect();
    const target = (live ? rects[0].bottom : rects[rects.length - 1].bottom) - box.top;
    const over = target - scroller.clientHeight * (live ? 0.66 : 0.92);
    if (over > 0) scroller.scrollTop += live && over < 240 ? Math.max(1, over * 0.14) : over;
  }
}

function readScreen(id) {
  const chapter = chapterById(id);
  if (!chapter || !isOpen(chapter)) return null;
  setScene({ image: chapter.image, atmosphere: chapter.atmosphere, accent: chapter.accent, dim: 'reader', music: chapter.music, ambient: chapter.ambient });
  return new Reader(chapter).root;
}

let view = null;
let turnId = 0;

async function route(first) {
  const [name = 'title', param] = location.hash.replace(/^#\/?/, '').split('/').map(decodeURIComponent);
  const id = ++turnId;
  const veil = $('#veil');
  const chapter = name === 'read' && chapterById(param);
  const same = view && view.dataset.route === name && name !== 'read';
  if (view && view.onleave) view.onleave();
  $$('dialog').forEach(dialog => dialog.close());
  if (!same && first !== true && !still()) {
    veil.classList.add('on');
    await wait(420);
    if (id !== turnId) return;
  }
  const screens = { title: titleScreen, chapters: chaptersScreen, archive: archiveScreen, characters: charactersScreen, map: mapScreen, settings: settingsScreen, read: readScreen };
  const build = screens[name] || titleScreen;
  const node = build(param);
  if (!node) { location.replace('#/chapters'); return; }
  node.dataset.route = screens[name] ? name : 'title';
  view = node;
  drawNav(node.dataset.route);
  $('#app').replaceChildren(node);
  document.title = chapter ? `${chapter.title} · ${CONFIG.title}` : CONFIG.title;
  if (node.onmount) node.onmount();
  if (chapter && !still()) {
    veil.replaceChildren(story('div', { class: 'card' }, h('small', {}, chapter.label), h('b', {}, chapter.title)));
    veil.classList.add('on', 'titled');
    await wait(1900);
    if (id !== turnId) return;
  }
  veil.classList.remove('on', 'titled');
  setTimeout(() => { if (id === turnId) veil.replaceChildren(); }, 700);
}

addEventListener('hashchange', () => route());
addEventListener('resize', () => { if (view && view.resize) view.resize(); });
addEventListener('pagehide', () => Store.save());
const wake = event => { if (!event.target.closest || !event.target.closest('[data-sound]')) Sound.unlock(); };
addEventListener('pointerdown', wake, { capture: true });
addEventListener('keydown', event => {
  if (event.key.toLowerCase() !== 'm') wake(event);
  if (event.ctrlKey || event.metaKey || event.altKey || $('dialog[open]') || event.target.matches('input')) return;
  const key = event.key.toLowerCase();
  if (key === 'm') return Sound.toggle();
  if (key === 'escape') {
    if (view.dataset.route === 'read') location.hash = '#/chapters';
    else if (view.classList.contains('show-detail')) view.classList.remove('show-detail');
    else location.hash = '#/title';
    return;
  }
  if (view.onkey) view.onkey(event);
});

applySettings();
Air.start();
route(true);
