import { attachTrace } from './hem.js?v=6';
import { films, pairs, materials } from './films.js?v=7';
import { studies } from './studies.js?v=6';
import { fillTable } from './tables.js?v=2';
import { splitView, fabricDetail } from './viewer.js?v=6';
import { work, objects } from './catalog.js?v=6';
import { results } from './results.js?v=2';
import { surface } from './fabric.js?v=2';

const $ = (s, root = document) => root.querySelector(s);
const all = (s, root = document) => [...root.querySelectorAll(s)];
const icon = (id, cls = '') => `<svg aria-hidden="true" class="${cls}"><use href="#${id}"/></svg>`;
const two = (i) => String(i).padStart(2, '0');
const number = (n) => n.toLocaleString('en-US');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let zh = false;
try {
  zh = localStorage.getItem('locale') === 'zh';
} catch {}
const requestedLanguage = new URL(location.href).searchParams.get('lang');
if (['en', 'zh'].includes(requestedLanguage)) zh = requestedLanguage === 'zh';
const tr = (a, b) => (zh ? b : a);
const read = (v) => (Array.isArray(v) ? tr(...v) : v);
const data = [...work, ...objects];
const tile = (item) => (item.id === 'lod' ? 'winter-cover' : item.id);
function garmentCredit(full = true) {
  const author = `<a href="https://github.com/k3yg4n/glamcam-makehuman-clothing-assets/tree/5906182768b85c11603dc7fc462704b27a003270/finalized_clothes/Winter_coat" rel="noopener" target="_blank">Winter Coat</a> · punkduck`;
  const rights =
    '<a href="https://creativecommons.org/licenses/by/3.0/" rel="noopener" target="_blank">CC BY 3.0</a>';
  const changes = full
    ? tr(
        'I rebuilt the coat, tailored the quilting and closures, and created the hanger, materials, simulation and renders.',
        '我根据原衣轮廓重建拓扑，改制袖形、绗缝和拉链，制作衣架、材质、仿真与渲染。',
      )
    : tr('The opening shots use a modified coat.', '片头外套经过重新建模、着色和仿真。');
  return `<p class="credit">${author} · ${rights}<br class="only-full" ${full ? '' : 'hidden'}> ${changes}</p>`;
}
const modal = $('#detail');
let article,
  restoreTarget,
  dispose = () => {},
  live = false;
const mark = (els, active) =>
  els.forEach((el) => el.setAttribute('aria-pressed', el === active ? 'true' : 'false'));
const label = (query, en, cn) => {
  let b = $(query);
  b.setAttribute('aria-label', tr(en, cn));
  b.title = tr(en, cn);
};
const shell = all('[data-zh]').map((el) => [el, el.textContent]);
const lab = $('#lab'),
  canvas = $('#cloth');
let player;
function startLab() {
  let draw;
  try {
    draw = surface(canvas);
  } catch {
    draw = null;
  }
  if (!draw) {
    canvas.tabIndex = -1;
    canvas.hidden = true;
    $('#playpause').hidden = true;
    $('.hint').hidden = true;
    $('.figurebar').style.justifyContent = 'center';
    const modes = all('[data-mode]');
    modes.forEach(
      (el, i) =>
        (el.onclick = () => {
          mark(modes, el);
          $('#still').src = media(['cloth', 'mesh', 'points'][i] + '.webp');
        }),
    );
    return;
  }
  let t = 0,
    x = 0,
    y = 0,
    playing = !reduced.matches,
    mode = 0,
    over = false,
    drag = null,
    raf = 0,
    last = 0;
  const paint = () => {
    const phase = 0.78 + 1.42 * Math.sin(t * 0.33 - 0.41) + 0.1 * Math.sin(t * 0.86);
    const lean = 0.08 * Math.sin(t * 0.62),
      roll = 0.045 * Math.sin(t * 0.45);
    const ratio = canvas.clientWidth / Math.max(1, canvas.clientHeight);
    draw(phase, x + lean, y + roll, mode, Math.min(0.76, ratio * 0.65) * (1 - 0.15 * Math.abs(Math.sin(y))));
    $('#still').hidden = true;
  };
  const tick = (now) => {
    raf = 0;
    if (!playing || !over || document.hidden || modal.open || !live) {
      last = 0;
      return;
    }
    if (now - last > 32.8) {
      t += last ? Math.min((now - last) / 1000, 0.09) : 0;
      last = now;
      paint();
    }
    request();
  };
  function request() {
    if (!raf && playing && over && live && !modal.open && !document.hidden) raf = requestAnimationFrame(tick);
  }
  function pause(on) {
    playing = !on;
    last = 0;
    $('#playpause').innerHTML = icon(playing ? 'pause' : 'play');
    player?.labels();
    if (playing) request();
    else if (raf) {
      cancelAnimationFrame(raf);
      raf = 0;
    }
  }
  function change(a, b) {
    x = a;
    y = Math.min(Math.PI * 0.49, Math.max(-Math.PI * 0.49, b));
    lab.classList.add('dragged');
    paint();
  }
  function reset() {
    x = 0;
    y = 0;
    t = 0;
    last = 0;
    lab.classList.remove('dragged');
    paint();
  }
  canvas.addEventListener('pointerdown', (e) => {
    if (!e.isPrimary || e.button !== 0) return;
    canvas.setPointerCapture(e.pointerId);
    drag = { px: e.clientX, py: e.clientY, x, y };
  });
  canvas.addEventListener('pointermove', (e) => {
    if (!drag || !e.isPrimary) return;
    const step = 4.8 / canvas.clientWidth;
    change(drag.x - (e.clientX - drag.px) * step, drag.y + (e.clientY - drag.py) * step);
  });
  canvas.addEventListener('lostpointercapture', () => (drag = null));
  canvas.addEventListener('dblclick', reset);
  canvas.addEventListener('keydown', (e) => {
    const v = { ArrowRight: [-0.16, 0], ArrowLeft: [0.16, 0], ArrowUp: [0, -0.16], ArrowDown: [0, 0.16] }[
      e.key
    ];
    if (v) {
      change(x + v[0], y + v[1]);
      e.preventDefault();
    }
    if (e.code === 'Space') {
      pause(playing);
      e.preventDefault();
    }
    if (e.key === 'r' || e.key === 'R') reset();
  });
  const modes = all('[data-mode]');
  modes.forEach(
    (el) =>
      (el.onclick = () => {
        mode = +el.dataset.mode;
        mark(modes, el);
        paint();
      }),
  );
  $('#playpause').onclick = () => pause(playing);
  $('#reset').onclick = () => {
    reset();
    canvas.focus({ preventScroll: true });
  };
  const io = new IntersectionObserver(([e]) => {
    over = e.isIntersecting;
    last = 0;
    request();
  });
  io.observe(canvas);
  new ResizeObserver(paint).observe(canvas);
  reduced.addEventListener('change', () => pause(reduced.matches));
  document.addEventListener('visibilitychange', () => {
    last = 0;
    request();
  });
  canvas.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
    live = false;
    $('#still').hidden = false;
    $('.figurebar').hidden = true;
  });
  canvas.addEventListener('webglcontextrestored', () => {
    draw = surface(canvas);
    live = !!draw;
    if (live) {
      $('.figurebar').hidden = false;
      paint();
      request();
    }
  });
  player = {
    resume: request,
    labels() {
      if (playing) label('#playpause', 'Pause animation', '暂停动画');
      else label('#playpause', 'Play animation', '播放动画');
      label('#reset', 'Reset view', '恢复视角');
      label(
        '#cloth',
        'Drag or use the arrow keys to rotate. Space pauses. R resets.',
        '拖动或用方向键旋转，空格暂停，R 复位。',
      );
    },
  };
  live = true;
  paint();
  pause(!playing);
}

function gallery() {
  $('#projects').innerHTML = work
    .map(
      (item, i) => `
  <a class="card" href="#${item.id}" aria-haspopup="dialog">
   <div class="cover"><img src="${media(tile(item) + '-small.webp')}" srcset="${media(tile(item) + '-small.webp')} ${i === 2 ? 864 : 840}w,${media(tile(item) + '.webp')} ${[1600, 1600, 1800, 1440][i]}w" sizes="(max-width:740px) 88vw,43vw" loading="${i < 2 ? 'eager' : 'lazy'}" alt=""><span class="id">/ ${two(i + 1)}</span><span class="view-count">${icon('play')}${films[item.id].length} ${tr('scenes', '组画面')}</span></div>
   <div class="card-meta"><div><h3>${item.title}</h3><p>${read(item.subtitle)}</p></div><span class="round">${icon('rise')}</span></div>
  </a>`,
    )
    .join('');
  $('#collection').innerHTML = objects
    .map(
      (item) => `
  <a class="obj" href="#${item.id}" aria-haspopup="dialog">
   <div class="poster"><img src="${media(tile(item) + '-small.webp')}" loading="lazy" alt=""><span class="orbit-icon">${icon('orbit')}360°</span></div>
   <h3>${read(item.title)} ${icon('rise')}</h3>
  </a>`,
    )
    .join('');
}
const viewKeys = all('[data-view]');
viewKeys.forEach(
  (btn) =>
    (btn.onclick = () => {
      const view = btn.dataset.view;
      mark(viewKeys, btn);
      $('#projects').classList.toggle('list', view === 'list');
    }),
);
function translate() {
  document.documentElement.lang = zh ? 'zh-CN' : 'en';
  document.title = tr('Junyu Zhong — Graphics & Simulation', 'Junyu Zhong — 图形学与仿真');
  shell.forEach(([el, en]) => (el.textContent = tr(en, el.dataset.zh)));
  $('#locale span').textContent = tr('中文', 'EN');
  label('#locale', '切换为中文', 'Switch to English');
  label('#burger', 'Menu', '菜单');
  label('[data-view=grid]', 'Grid view', '网格视图');
  label('[data-view=list]', 'List view', '列表视图');
  label('#previous', 'Previous', '上一项');
  label('#following', 'Next', '下一项');
  label('#exit', 'Close', '关闭');
  player?.labels();
  gallery();
}
$('#locale').onclick = () => {
  zh = !zh;
  const address = new URL(location.href);
  address.searchParams.set('lang', zh ? 'zh' : 'en');
  history.replaceState(history.state, '', address);
  try {
    localStorage.setItem('locale', zh ? 'zh' : 'en');
  } catch {}
  translate();
};
const menu = (on) => {
  $('#nav').classList.toggle('open', on);
  $('#burger').setAttribute('aria-expanded', String(on));
};
$('#burger').onclick = () => menu(!$('#nav').classList.contains('open'));
document.addEventListener('click', (e) => {
  if (!e.target.closest('#burger')) menu(false);
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    menu(false);
    if (modal.open && modal.classList.contains('inspect-mode')) {
      e.preventDefault();
      $('.expand', modal).click();
      return;
    }
  }
  if (!modal.open || e.target.closest('video,input,.turn')) return;
  if (e.altKey || e.ctrlKey || e.metaKey) return;
  if (e.key === 'ArrowRight') swap(1);
  if (e.key === 'ArrowLeft') swap(-1);
});

function orbit(el, item) {
  let stop = false,
    turn = 0,
    going = false,
    last = 0,
    start = null,
    raf = 0;
  const img = new Image();
  const c = $('canvas', el),
    ct = c.getContext('2d'),
    bar = $('input', el),
    spin = $('button', el);
  const paint = (n) => {
    turn = ((Math.round(n) % 36) + 36) % 36;
    ct.drawImage(img, (turn % 6) * 640, Math.floor(turn / 6) * 512, 640, 512, 0, 0, 640, 512);
    $('output', el).textContent = turn * 10 + '°';
    bar.value = turn;
  };
  const update = (b) => {
    going = b;
    spin.innerHTML = icon(b ? 'pause' : 'play');
    spin.setAttribute('aria-label', b ? tr('Pause rotation', '暂停旋转') : tr('Auto rotate', '自动旋转'));
    if (b) raf = requestAnimationFrame(loop);
    else if (raf) cancelAnimationFrame(raf);
  };
  const loop = (t) => {
    if (stop || !going) return;
    if (t - last > 100) {
      last = t;
      paint(turn + 1);
    }
    raf = requestAnimationFrame(loop);
  };
  const area = $('.turn', el);
  area.onpointerdown = (e) => {
    if (!e.isPrimary || e.button !== 0 || !img.naturalWidth) return;
    area.setPointerCapture(e.pointerId);
    update(false);
    start = [e.clientX, turn];
  };
  area.onpointermove = (e) => {
    if (start && e.isPrimary) paint(start[1] - ((e.clientX - start[0]) * 36) / area.clientWidth);
  };
  area.onlostpointercapture = () => (start = null);
  area.onkeydown = (e) => {
    if (!img.naturalWidth) return;
    if (['ArrowLeft', 'ArrowRight'].includes(e.key)) {
      e.preventDefault();
      update(false);
      paint(turn + (e.key === 'ArrowLeft' ? -1 : 1));
    }
    if (e.code === 'Space') {
      e.preventDefault();
      update(!going);
    }
  };
  bar.oninput = () => {
    update(false);
    paint(+bar.value);
  };
  spin.onclick = () => update(!going);
  img.onload = () => {
    if (stop) return;
    bar.disabled = spin.disabled = false;
    paint(0);
    c.hidden = false;
    $('.turn img', el).style.visibility = 'hidden';
    update(false);
  };
  img.onerror = () => {
    if (!stop) {
      $('.orbit-controls', el).hidden = true;
      $('.turn-caption', el).hidden = true;
    }
  };
  img.src = media(item.id + '-orbit.webp');
  return () => {
    stop = true;
    update(false);
    img.onload = null;
    img.onerror = null;
  };
}

const coatMedia = /^(winter-|motion-reel|pendulum[.]|ziptrack[.]|hanger[.]|(?:chest|collar|side|pocket)-detail[.])/;
const media = (file) => 'media/' + file + (file.endsWith('.mp4') ? '?v=7' : coatMedia.test(file) ? '?v=6' : /^(box|velcro)[.-]/.test(file) ? '?v=2' : '');
const ui = { tr, read, number, icon, media, reduced };
const chapters = [
  [0, 'First fold', '首折'],
  [740, 'Pull', '回拉'],
  [1136, 'Second fold', '第二折'],
  [1940, 'Right', '右折'],
  [2615, 'Left', '左折'],
  [3293, 'Sweep', '扫平'],
  [3593, 'Press', '压平'],
];
function stream(panel, film, caption) {
  const id = film.id,
    src = media(id + '.mp4');
  const loop = !['shirt', 'box'].includes(id);
  panel.innerHTML = `<div class="player" data-clip="${id}">
  <video src="${src}" poster="${media(film.poster + '.webp')}" controls playsinline muted preload="metadata" aria-label="${caption}" ${loop ? 'loop' : ''}></video>
  </div><a hidden class="no-film" href="${src}" target="_blank" rel="noopener">${tr('Open video', '直接打开视频')} ${icon('rise')}</a>`;
  const v = $('video', panel);
  const detachTrace = id === 'pendulum' ? attachTrace(panel, v, tr) : null;
  v.onerror = () => $('.no-film', panel)?.removeAttribute('hidden');
  if (id === 'shirt') {
    panel.insertAdjacentHTML(
      'beforeend',
      `<div class="timings">${chapters.map((s) => `<button>${tr(s[1], s[2])}</button>`).join('')}</div>`,
    );
    const btn = all('.timings button', panel);
    btn.forEach(
      (b, k) =>
        (b.onclick = () => {
          v.currentTime = chapters[k][0] / 60;
          v.play().catch(() => {});
        }),
    );
    v.ontimeupdate = () =>
      mark(btn, btn[chapters.filter((s) => s[0] <= v.currentTime * 60 + 0.1).length - 1]);
    mark(btn, btn[0]);
  }
  if (!reduced.matches) v.play().catch(() => {});
  return () => {
    detachTrace?.();
    v.ontimeupdate = v.onerror = null;
    v.pause();
    v.removeAttribute('src');
    v.load();
  };
}
function revolve(panel, item) {
  const rot = tr('Drag to rotate', '拖动旋转');
  panel.innerHTML = `<div class="turn" tabindex="0" role="group" aria-label="${rot}">
    <img alt="${read(item.title)}" src="${media(tile(item) + '.webp')}"><canvas width="640" height="512" hidden></canvas>
    <span class="turn-caption">${icon('orbit')}${rot}</span>
  </div>
  <div class="orbit-controls"><button disabled class="round" aria-label="${tr('Auto rotate', '自动旋转')}">${icon('play')}</button><input disabled aria-label="${tr('Viewing angle', '观察角度')}" type="range" min="0" max="35" value="0"><output>0°</output></div>`;
  return orbit(panel, item);
}
function panelAddress(item, film) {
  return '#' + item.id + (film === films[item.id][0] ? '' : '/' + film.id);
}

function selectedMaterial() {
  const requested = location.hash.split('/')[2];
  return materials.find((m) => m.id === requested) || materials[0];
}
function materialPanel(panel, item, film, info) {
  panel.innerHTML = `<div class="macro-host"></div>
  <div class="material-controls"><div class="slices" role="group" aria-label="${tr('Detail', '面料细节')}">
    ${materials.map((m) => `<button data-asset="${m.id}">${read(m.name)}</button>`).join('')}
  </div><a class="source-link" target="_blank" rel="noopener">${tr('Open image', '查看大图')}${icon('rise')}</a></div>`;
  const host = $('.macro-host', panel),
    buttons = all('[data-asset]', panel);
  function open(m, user = false) {
    if (user)
      history.replaceState(
        history.state,
        '',
        panelAddress(item, film) + (m.id === 'chest' ? '' : '/' + m.id),
      );
    panel.dataset.material = m.id;
    describe(item, { ...film, study: m.study });
    const caption = read(m.caption);
    info.textContent = caption;
    fabricDetail(host, caption, ui, m.id);
    $('.material-controls .source-link', panel).href = media(m.id + '-detail.webp');
    mark(buttons, buttons[materials.indexOf(m)]);
  }
  buttons.forEach((btn, j) => (btn.onclick = () => open(materials[j], true)));
  open(selectedMaterial());
  return () => {
    delete panel.dataset.material;
  };
}

function display(el, item, view) {
  const tabs = films[item.id];
  el.innerHTML = `<div class="mode-tabs" role="group" aria-label="${tr('Gallery', '实验与视图')}" style="--count:${tabs.length}">${tabs
    .map(
      (t) => `
    <button data-view-id="${t.id}"><span><img alt="" src="${media(t.poster + '.webp')}"></span>${read(t.label)}</button>`,
    )
    .join('')}
    </div><div class="panel"></div><div aria-live="polite" class="media-caption"></div>`;
  const buttons = all('.mode-tabs button', el),
    panel = $('.panel', el);
  let clear = () => {},
    current = '';
  function choose(i, user = false) {
    const film = tabs[i];
    if (current === film.id) return;
    clear();
    current = film.id;
    if (user) history.replaceState(history.state, '', panelAddress(item, film));
    mark(buttons, buttons[i]);
    // A new chapter can be shorter than the previous one. Keep it in view on a phone.
    const oldTop = el.getBoundingClientRect().top;
    if (user && matchMedia('(min-width:1001px)').matches) modal.scrollTop = 0;
    if (film.id !== 'detail') describe(item, film);
    panel.replaceChildren();
    panel.dataset.current = film.id;
    const caption =
      film.id === 'spin'
        ? tr('Drag the model or use the arrow keys to rotate.', '拖动模型或用方向键旋转。')
        : read(film.caption || item.caption);
    $('.media-caption', el).textContent = caption;
    if (film.id === 'spin') clear = revolve(panel, item);
    else if (film.id === 'detail') clear = materialPanel(panel, item, film, $('.media-caption', el));
    else if (pairs[film.id]) clear = splitView(panel, film.id, pairs[film.id], caption, ui);
    else clear = stream(panel, film, caption);
    if (user && matchMedia('(max-width:1000px)').matches) {
      const target = Math.max($('.dialog-head').getBoundingClientRect().bottom + 8, oldTop);
      modal.scrollTop += el.getBoundingClientRect().top - target;
    }
    document.title = read(film.label) + ' · ' + read(item.title) + ' — Junyu Zhong';
  }
  buttons.forEach((btn, i) => (btn.onclick = () => choose(i, true)));
  choose(
    Math.max(
      0,
      tabs.findIndex((f) => f.id === view),
    ),
  );
  return () => clear();
}
function describe(item, film) {
  const alt = studies[film.study];
  const trial = alt || item;
  $('.titleblock .lead', modal).textContent = read(trial.lead);
  const stats = trial.stats
    .map(([x, en, cn]) => `<div class="metric"><dt>${tr(en, cn)}</dt><dd>${x}</dd></div>`)
    .join('');
  const links = (item.links || [])
    .map(
      ([en, cn, url]) =>
        `<a href="${url}" target="_blank" rel="noopener" class="text-link">${tr(en, cn)}${icon('rise')}</a>`,
    )
    .join('');
  const key = alt ? trial.table : ['pd', 'nedo'].includes(item.id) ? item.id : null;
  const notes = $('.notes', modal);
  notes.innerHTML =
    `<dl class="metrics">${stats}</dl>
    <p class="body-copy">${read(trial.text)}</p>` +
    (!alt ? graph(item) : '') +
    (key
      ? '<div class="data-block"></div>'
      : trial.note
        ? `<p class="body-copy">${read(trial.note)}</p>`
        : '') +
    (links ? `<div class="inline-links">${links}</div>` : '');
  if (item.id === 'lod') notes.insertAdjacentHTML('beforeend', garmentCredit());
  if (key) fillTable($('.data-block', notes), key, read(trial.note), ui);
  if (key === 'first') {
    const other = studies.prefix;
    const followup = document.createElement('details');
    followup.className = 'followup';
    followup.innerHTML = `<summary>${tr('Second fold · separate run', '第二折 · 独立试验数据')}</summary>
      <p class="body-copy">${read(other.text)}</p><div class="data-block"></div>`;
    $('.data-block', notes).after(followup);
    fillTable($('.data-block', followup), other.table, read(other.note), ui);
  }
}

function graph(item) {
  if (item.id !== 'snap') return '';
  const path = results.force
    .map(([t, f], i) => (i ? 'L' : 'M') + (t * 200).toFixed(1) + ',' + (120 - f * 40).toFixed(2))
    .join('');
  return `<div class="data-block"><h3>${tr('Axial drive force', '轴向驱动力')}</h3><svg viewBox="0 0 1040 240" preserveAspectRatio="none" class="curve" role="img" aria-label="${tr('Force as the ring opens and closes', '环簧开合过程中的驱动力')}"><path d="M0 120H1040" stroke="#c0c3c9" stroke-width="1.2" vector-effect="non-scaling-stroke"/><path d="${path}" fill="none" stroke="var(--blue)" stroke-width="2" vector-effect="non-scaling-stroke"/></svg><div class="series-caption"><span>0 s</span><span>${tr('Force', '力')} / N &nbsp; [−3, 3]</span><span>5.2 s</span></div></div>`;
}

const shots = [
  'quilt',
  'pendulum',
  'ziptrack',
  'bowl',
  'slip',
  'sphere',
  'twin',
  'hem',
  'shirt',
  'bag',
  'pouch',
  'velcro',
  'ring',
  'box',
  'thread',
].map((id) => {
  const item = data.find((it) => films[it.id].some((v) => v.id === id));
  return [item, films[item.id].find((v) => v.id === id)];
});
let moveReel;
function showReel() {
  if (modal.open && modal.classList.contains('reel')) return;
  dispose();
  article = null;
  restoreTarget = $('#watch');
  modal.classList.add('reel');
  document.title = tr('Showreel', '作品短片') + ' — Junyu Zhong';
  const small = matchMedia('(max-width:740px)').matches || navigator.connection?.saveData;
  const src = media(small ? 'motion-reel-mobile.mp4' : 'motion-reel.mp4');
  $('#sheet').innerHTML =
    `<h2 id="detail-title" class="sr-only">${tr('Simulation showreel', '仿真作品短片')}</h2>
    <video src="${src}" controls playsinline muted poster="${media('winter-cover.webp')}" aria-label="${tr('Showreel of 15 simulation studies', '15 个仿真镜头剪辑')}"></video>
    <div class="reel-track">${shots.map(([it, f], i) => `<button aria-label="${two(i + 1)} · ${read(it.title)} · ${read(f.label)}"></button>`).join('')}</div>
    <div class="reel-bar"><div><span class="eyebrow"></span><h3></h3></div>
    <a id="inspect" class="text-link" href="#lod">${tr('Open study', '进入实验')}${icon('rise')}</a></div>${garmentCredit(false)}`;
  const v = $('#sheet video'),
    link = $('#inspect'),
    dots = all('.reel-track button');
  const index = () => Math.min(shots.length - 1, Math.floor(v.currentTime / 3));
  let active = -1;
  const paint = (i) => {
    if (i === active) return;
    active = i;
    const [it, view] = shots[i];
    $('#counter').textContent = tr('Showreel', '作品短片') + '   ' + two(i + 1) + ' / ' + two(shots.length);
    $('.reel-bar .eyebrow').textContent = read(it.title);
    $('.reel-bar h3').textContent = read(view.label);
    link.href = panelAddress(it, view);
    link.setAttribute(
      'aria-label',
      tr('Open study', '进入实验') + ' · ' + read(it.title) + ' · ' + read(view.label),
    );
    mark(dots, dots[i]);
  };
  function seek(i) {
    v.currentTime = i * 3;
    paint(i);
  }
  dots.forEach((b, i) => (b.onclick = () => seek(i)));
  moveReel = (step) => seek((index() + step + shots.length) % shots.length);
  v.ontimeupdate = () => paint(index());
  v.onseeked = () => paint(index());
  link.onclick = (e) => {
    if (e.ctrlKey || e.altKey || e.shiftKey || e.metaKey) return;
    e.preventDefault();
    paint(index());
    history.replaceState({ ...history.state, shot: index() }, '', link.hash);
    route();
  };
  v.onerror = () => {
    $('.reel-track').innerHTML =
      `<a class="no-film" href="${media('motion-reel.mp4')}">${tr('Open the film', '打开短片')}</a>`;
  };
  const from = history.state?.shot;
  if (Number.isInteger(from) && shots[from]) seek(from);
  else paint(0);
  if (!modal.open) modal.showModal();
  modal.scrollTop = 0;
  if (!reduced.matches || history.state?.fromPortfolio) v.play().catch(() => {});
  dispose = () => {
    v.onseeked = v.ontimeupdate = v.onerror = null;
    v.pause();
    v.removeAttribute('src');
    v.load();
    moveReel = null;
    modal.classList.remove('reel');
  };
}
function show(item, view) {
  const selected = films[item.id].find((v) => v.id === view) || films[item.id][0];
  if (
    article === item &&
    modal.open &&
    $('.panel')?.dataset.current === selected.id &&
    (selected.id !== 'detail' || $('.panel').dataset.material === selectedMaterial().id)
  )
    return;
  dispose();
  const group = work.includes(item) ? work : objects;
  article = item;
  if (!modal.open) restoreTarget = $('a[href="#' + item.id + '"]');
  $('#counter').textContent =
    (group === work ? tr('Work', '研究') : tr('Object', '资产')) +
    '   ' +
    two(group.indexOf(item) + 1) +
    ' / ' +
    two(group.length);
  $('#sheet').innerHTML = `<div class="titleblock">
    <div class="eyebrow"><span class="signal"></span>${read(item.category)}</div><h2 id="detail-title">${read(item.title)}</h2><p class="lead"></p></div>
    <div class="visual"></div><div class="notes"></div>`;
  if (!modal.open) modal.showModal();
  dispose = display($('.visual', modal), item, selected.id);
  modal.scrollTop = 0;
}
const previousViews = new Map([
  ['#pd/bunny-test', '#pd/bunny'],
  ['#nedo/twin-test', '#nedo/twin'],
  ['#nedo/jaw', '#nedo/plate'],
  ['#nedo/transfer', '#nedo/ipc'],
  ['#shirt/fold-test', '#shirt/hem'],
  ['#shirt/four-levels', '#shirt/hem'],
  ['#zipper/zipper', '#zipper'],
  ['#snap/snap', '#snap'],
  ['#screw/screw', '#screw'],
]);
function route() {
  const current = previousViews.get(location.hash);
  if (current) history.replaceState(history.state, '', current);
  const [id, view] = location.hash.slice(1).split('/');
  const it = data.find((x) => x.id === id);
  if (id === 'lod' && view && !films.lod.some((f) => f.id === view))
    history.replaceState(history.state, '', '#lod');
  if (
    id === 'lod' &&
    view === 'detail' &&
    location.hash.split('/')[2] &&
    !materials.some((m) => m.id === location.hash.split('/')[2])
  )
    history.replaceState(history.state, '', '#lod/detail');
  if (id === 'reel') showReel();
  else if (it) show(it, view);
  else if (modal.open) {
    dispose();
    dispose = () => {};
    modal.close();
    article = null;
    $('#sheet').replaceChildren();
    document.title = tr('Junyu Zhong — Graphics & Simulation', 'Junyu Zhong — 图形学与仿真');
    restoreTarget?.focus({ preventScroll: true });
    player?.resume();
  }
  $('#return-reel').hidden = !(it && Number.isInteger(history.state?.shot));
}
function swap(direction) {
  if (moveReel) return moveReel(direction);
  const group = work.includes(article) ? work : objects;
  const it = group[(group.indexOf(article) + direction + group.length) % group.length];
  history.replaceState(history.state, '', '#' + it.id);
  route();
}
function close() {
  if (history.state?.fromPortfolio) history.back();
  else {
    const section = article ? (work.includes(article) ? '#work' : '#objects') : '#top';
    history.replaceState(null, '', section);
    route();
    $(section).scrollIntoView({ behavior: 'instant' });
  }
}
$('#return-reel').onclick = () => {
  history.replaceState(history.state, '', '#reel');
  route();
  $('#exit').focus({ preventScroll: true });
};

$('#exit').onclick = close;
$('#previous').onclick = () => swap(-1);
$('#following').onclick = () => swap(1);
modal.addEventListener('cancel', (e) => {
  e.preventDefault();
  if (modal.classList.contains('inspect-mode')) {
    $('.expand', modal).click();
    return;
  }
  close();
});
modal.addEventListener('click', (e) => {
  if (e.target === modal && e.clientX !== 0) {
    const r = modal.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) close();
  }
});
document.addEventListener('click', (e) => {
  const a = e.target.closest('a.card,a.obj,#watch');
  if (!a || e.button !== 0 || e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return;
  e.preventDefault();
  history.pushState({ fromPortfolio: true }, '', a.hash);
  route();
});
window.addEventListener('popstate', route);
window.addEventListener('hashchange', route);
translate();
route();
startLab();
