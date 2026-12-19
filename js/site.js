import { work, objects } from './catalog.js';
import { results } from './results.js';
import { surface } from './fabric.js';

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
          $('#still').src = 'media/' + ['cloth', 'mesh', 'points'][i] + '.webp';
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
   <div class="cover"><img src="media/${item.id}-small.webp" srcset="media/${item.id}-small.webp 840w,media/${item.id}.webp 1440w" sizes="(max-width:740px) 88vw,43vw" loading="${i < 2 ? 'eager' : 'lazy'}" alt=""><span class="id">/ ${two(i + 1)}</span></div>
   <div class="card-meta"><div><h3>${item.title}</h3><p>${read(item.subtitle)}</p></div><span class="round">${icon('rise')}</span></div>
  </a>`,
    )
    .join('');
  $('#collection').innerHTML = objects
    .map(
      (item) => `
  <a class="obj" href="#${item.id}" aria-haspopup="dialog">
   <div class="poster"><img src="media/${item.id}-small.webp" loading="lazy" alt=""><span class="orbit-icon">${icon('orbit')}360°</span></div>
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
  if (e.key === 'Escape') menu(false);
  if (!modal.open || e.target.closest('video,input,.turn')) return;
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
  img.src = `media/${item.id}-orbit.webp`;
  return () => {
    stop = true;
    update(false);
    img.onload = null;
    img.onerror = null;
  };
}

function display(el, item) {
  const object = objects.includes(item);
  const tabs = object
    ? [
        [tr('360° view', '360° 视图'), 'spin'],
        [tr('Experiment', '实验回放'), item.id],
      ]
    : item.extra
      ? [
          [tr('Sphere drape', '静球落布'), item.id],
          [tr(item.extra[1], item.extra[2]), item.extra[0]],
        ]
      : [[item.title, item.id]];
  const choice = tabs.length > 1;
  el.innerHTML =
    (choice
      ? `<div class="mode-tabs">${tabs.map(([name]) => `<button>${name}</button>`).join('')}</div>`
      : '') + '<div class="panel"></div>';
  const buttons = all('.mode-tabs button', el),
    panel = $('.panel', el);
  let clear = () => {};
  function choose(i, byUser = false) {
    clear();
    mark(buttons, buttons[i]);
    const clip = tabs[i][1];
    if (clip === 'spin') {
      const rot = tr('Drag to rotate', '拖动旋转');
      panel.innerHTML = `<div class="turn" tabindex="0" role="group" aria-label="${rot}">
    <img alt="${read(item.title)}" src="media/${item.id}.webp"><canvas width="640" height="512" hidden></canvas>
    <span class="turn-caption">${icon('orbit')}${rot}</span></div>
    <div class="orbit-controls"><button disabled class="round" aria-label="${tr('Auto rotate', '自动旋转')}">${icon('play')}</button><input disabled aria-label="${tr('Viewing angle', '观察角度')}" type="range" min="0" max="35" value="0"><output>0°</output></div>`;
      clear = orbit(panel, item);
      return;
    }
    const caption = clip === 'jaw' ? tr(item.extra[3], item.extra[4]) : read(item.caption);
    const segments = [
      [0, 'First fold', '首折'],
      [740, 'Pull', '回拉'],
      [1136, 'Second fold', '第二折'],
      [1940, 'Right', '右侧折叠'],
      [2615, 'Left', '左侧折叠'],
      [3293, 'Sweep', '扫平'],
      [3593, 'Press', '压平'],
    ];
    panel.innerHTML =
      `<div class="player" data-clip="${clip}"><video src="media/${clip}.mp4" ${!object && clip !== 'jaw' ? 'poster="media/' + item.id + '.webp"' : ''} controls playsinline muted preload="metadata" aria-label="${caption}" ${['shirt', 'snap', 'zipper', 'box', 'screw', 'jaw'].includes(clip) ? '' : 'loop'}></video></div><div class="media-caption">${caption}</div>` +
      (clip === 'shirt'
        ? `<div class="timings">${segments.map((s) => `<button>${tr(s[1], s[2])}</button>`).join('')}</div>`
        : '');
    const v = $('video', panel);
    if (clip === 'shirt') {
      const b = all('.timings button', panel);
      b.forEach(
        (btn, j) =>
          (btn.onclick = () => {
            v.currentTime = segments[j][0] / 60;
            v.play().catch(() => {});
          }),
      );
      v.ontimeupdate = () => mark(b, b[segments.filter((s) => s[0] <= v.currentTime * 60 + 0.1).length - 1]);
      mark(b, b[0]);
    }
    if (!reduced.matches || byUser) v.play().catch(() => {});
    clear = () => {
      v.pause();
      v.removeAttribute('src');
      v.load();
    };
  }
  buttons.forEach((b, i) => (b.onclick = () => choose(i, true)));
  choose(0);
  return () => clear();
}
function graph(item) {
  if (item.id !== 'snap') return '';
  const path = results.force
    .map(([t, f], i) => (i ? 'L' : 'M') + (t * 200).toFixed(1) + ',' + (120 - f * 40).toFixed(2))
    .join('');
  return `<div class="data-block"><h3>${tr('Axial drive force', '轴向驱动力')}</h3><svg viewBox="0 0 1040 240" preserveAspectRatio="none" class="curve" role="img" aria-label="${tr('Force as the ring opens and closes', '环簧开合过程中的驱动力')}"><path d="M0 120H1040" stroke="#c0c3c9" stroke-width="1.2" vector-effect="non-scaling-stroke"/><path d="${path}" fill="none" stroke="var(--blue)" stroke-width="2" vector-effect="non-scaling-stroke"/></svg><div class="series-caption"><span>0 s</span><span>${tr('Force', '力')} / N &nbsp; [−3, 3]</span><span>5.2 s</span></div></div>`;
}
function table(item, container) {
  const pd = item.id === 'pd';
  const options = pd
    ? [
        [1, 24],
        [26, 32],
        [1, 45],
        [46, 90],
        [1, 90],
        [1, 300],
      ]
    : [5, 20];
  const head = pd
    ? [tr('Projection', '回投'), 'μ = 0', 'μ = 1']
    : [tr('Vertices', '顶点数'), tr('Steps / s', '步 / 秒'), tr('Self-hit frames', '自交帧')];
  container.innerHTML = `<h3>${pd ? tr('Cross-level RMS · mm', '跨层 RMS · mm') : tr('Speed & self-intersections', '速度与自交')}</h3><div class="picker">${options.map((v) => `<button>${pd ? tr('Steps ', '第 ') + v.join('–') + tr('', ' 步') : v + tr(' iterations', ' 轮迭代')}</button>`).join('')}</div><table><thead><tr>${head.map((k) => `<th>${k}</th>`).join('')}</tr></thead><tbody aria-live="polite"></tbody></table><p>${read(item.note)}</p>`;
  const buttons = all('button', container);
  const render = (i) => {
    mark(buttons, buttons[i]);
    const vals = pd
      ? results.pd
          .filter(([, , l, h, mu]) => l === options[i][0] && h === options[i][1] && !mu)
          .map(([a, b, l, h, , v]) => [
            `L${a} → L${b}`,
            v.toFixed(3),
            results.pd
              .find((t) => t[0] === a && t[1] === b && t[2] === l && t[3] === h && t[4] === 1)[5]
              .toFixed(3),
          ])
      : results.nedo
          .filter((r) => r[1] === options[i])
          .map((r) => [number(r[0]), r[2].toFixed(1), r[3] + ' / 451']);
    $('tbody', container).innerHTML = vals
      .map((row) => `<tr>${row.map((v) => `<td>${v}</td>`).join('')}</tr>`)
      .join('');
  };
  buttons.forEach((b, i) => (b.onclick = () => render(i)));
  render(options.length - 1);
}

function show(item) {
  if (article === item && modal.open) return;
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
  const stats = item.stats
    .map(([n, en, cn]) => `<div class="metric"><dt>${tr(en, cn)}</dt><dd>${n}</dd></div>`)
    .join('');
  const links = (item.links || [])
    .map(
      ([en, cn, url]) =>
        `<a href="${url}" target="_blank" rel="noopener" class="text-link">${tr(en, cn)}${icon('rise')}</a>`,
    )
    .join('');
  const charted = ['pd', 'nedo'].includes(item.id);
  $('#sheet').innerHTML =
    `<div class="titleblock"><div class="eyebrow"><span class="signal"></span>${read(item.category)}</div>
  <h2 id="detail-title">${read(item.title)}</h2><p class="lead">${read(item.lead)}</p>
  </div><div class="visual"></div><div class="notes"><dl class="metrics">${stats}</dl>
  <p class="body-copy">${read(item.text)}</p>` +
    graph(item) +
    (charted
      ? '<div class="data-block"></div>'
      : item.note
        ? `<p class="body-copy">${read(item.note)}</p>`
        : '') +
    (links ? `<div class="inline-links">${links}</div>` : '') +
    '</div>';
  if (charted) table(item, $('.data-block', modal));
  if (!modal.open) modal.showModal();
  dispose = display($('.visual', modal), item);
  modal.scrollTop = 0;
  document.title = read(item.title) + ' — Junyu Zhong';
}
function route() {
  const it = data.find((x) => '#' + x.id === location.hash);
  if (it) show(it);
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
}
function swap(direction) {
  const group = work.includes(article) ? work : objects;
  const it = group[(group.indexOf(article) + direction + group.length) % group.length];
  history.replaceState(history.state, '', '#' + it.id);
  route();
}
function close() {
  if (history.state?.fromPortfolio) history.back();
  else {
    const section = work.includes(article) ? '#work' : '#objects';
    history.replaceState(null, '', section);
    route();
    $(section).scrollIntoView({ behavior: 'instant' });
  }
}
$('#exit').onclick = close;
$('#previous').onclick = () => swap(-1);
$('#following').onclick = () => swap(1);
modal.addEventListener('cancel', (e) => {
  e.preventDefault();
  close();
});
modal.addEventListener('click', (e) => {
  if (e.target === modal && e.clientX !== 0) {
    const r = modal.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) close();
  }
});
document.addEventListener('click', (e) => {
  const a = e.target.closest('a.card,a.obj');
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
