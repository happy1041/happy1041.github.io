// Both halves are packed in one track, so seeking or buffering cannot put them out of step.
export function splitView(el, id, pair, caption, ui) {
  const { tr, read, icon, media, reduced } = ui;
  const { left, right, last, rate, step, start, ratio } = pair;
  const [a, b] = pair.labels.map(read);
  const mixLabel = tr('Drag to compare', '拖动分界线对照');
  const timeLabel = tr('Choose a sample', '选择采样帧');
  const modes = [a, tr('Split', '对照'), b, tr('Both', '并排')];
  const url = media((pair.track || id) + '.mp4');
  const width = ratio === 1 ? 1024 : 1020,
    height = width / ratio;
  el.innerHTML = `
    <div class="comparison${ratio === 1 ? ' garment' : ''}" data-clip="${id}">
      <div class="wipe" style="--aspect:${ratio}">
        <video muted playsinline loop preload="metadata" aria-hidden="true" tabindex="-1"></video>
        <img src="${media(right + '.webp')}" alt="">
        <img class="source" src="${media(left + '.webp')}" alt="">
        <canvas hidden width="${width}" height="${height}" aria-label="${caption}" role="img"></canvas>
        <div class="edge" aria-hidden="true"><i>${icon('prev')}${icon('next')}</i></div>
        <input class="reveal" type="range" min="0" max="100" value="50" aria-label="${mixLabel}">
        <div class="sides"><span>${a}</span><span>${b}</span></div>
      </div>
      <div class="timeline">
        <button class="round toggle" disabled aria-label="${tr('Play', '播放')}">${icon('play')}</button>
        <input class="seek" type="range" min="0" max="${last}" value="${start}" aria-label="${timeLabel}" disabled>
        <output></output>
      </div>
      <div class="pair-actions">
        <div class="slices" role="group" aria-label="${mixLabel}">${modes.map((t) => `<button>${t}</button>`).join('')}</div>
        <button class="source-link expand" aria-pressed="false">${tr('Expand', '放大')}${icon('expand')}</button>
      </div>
      <p class="no-film" hidden>${tr('Showing stills.', '当前显示同帧静图。')} <a href="${url}" target="_blank" rel="noopener">${tr('Open the film', '直接打开视频')} ${icon('rise')}</a></p>
    </div>`;
  const get = (q) => el.querySelector(q);
  const v = get('video'),
    canvas = get('canvas'),
    ctx = canvas.getContext('2d', { alpha: false });
  const wipe = get('.wipe'),
    edge = get('.edge'),
    rng = get('.reveal'),
    seek = get('.seek');
  const toggle = get('.toggle'),
    output = get('output'),
    buttons = [...el.querySelectorAll('.slices button')];
  let parallel = false;
  const expand = get('.expand'),
    dialog = el.closest('dialog'),
    viewer = get('.comparison');
  function resize(full) {
    dialog.classList.toggle('inspect-mode', full);
    expand.setAttribute('aria-pressed', String(full));
    expand.innerHTML =
      (full ? tr('Restore', '还原') : tr('Expand', '放大')) + icon(full ? 'shrink' : 'expand');
    if (full) dialog.scrollTop = 0;
  }
  expand.onclick = () => resize(!dialog.classList.contains('inspect-mode'));
  let stop = false,
    raf = 0,
    frameRequest = 0,
    active = false,
    pixel = 0;
  function stamp(k) {
    k = Math.max(0, Math.min(last, k));
    seek.value = k;
    output.textContent = String(k * step).padStart(3, '0') + ' / ' + String(last * step).padStart(3, '0');
    seek.setAttribute(
      'aria-valuetext',
      tr(pair.unit[0] + ' ' + k * step, '第 ' + k * step + ' ' + pair.unit[1]) + ' / ' + last * step,
    );
  }
  function draw() {
    if (stop || !active || v.readyState < 2 || v.seeking) return;
    const s = v.videoWidth / 2,
      h = v.videoHeight,
      p = (s * pixel) / width;
    if (parallel) ctx.drawImage(v, 0, 0, 2 * width, height);
    else if (pixel > 0) ctx.drawImage(v, 0, 0, p, h, 0, 0, pixel, height);
    if (!parallel && pixel < width) ctx.drawImage(v, s + p, 0, s - p, h, pixel, 0, width - pixel, height);
    canvas.hidden = false;
  }
  function mix(value) {
    const both = value === -1;
    if (parallel !== both) {
      parallel = both;
      rng.hidden = parallel;
      canvas.width = parallel ? 2 * width : width;
      viewer.classList.toggle('parallel', parallel);
    }
    wipe.style.setProperty('--aspect', ratio * (parallel ? 2 : 1));
    if (parallel) value = 50;
    rng.value = value;
    pixel = Math.round((width * value) / 100);
    wipe.style.setProperty('--mix', value + '%');
    edge.hidden = parallel || value === 0 || value === 100;
    get('.sides span:first-child').hidden = value < 20;
    get('.sides span:last-child').hidden = value > 80;
    rng.setAttribute('aria-valuetext', a + ' ' + value + '%, ' + b + ' ' + (100 - value) + '%');
    const ix = parallel ? 3 : value === 100 ? 0 : value === 0 ? 2 : 1;
    buttons.forEach((btn, i) => btn.setAttribute('aria-pressed', String(ix === i)));
    draw();
  }
  buttons.forEach((btn, i) => {
    btn.onclick = () => {
      mix([100, 50, 0, -1][i]);
      // Keep the wipe above the controls when a touch screen scrolls the buttons into view.
      const area = wipe.getBoundingClientRect();
      const head = dialog.querySelector('.dialog-head').getBoundingClientRect().bottom + 10;
      if (area.top < head && area.height + 106 <= dialog.clientHeight - 78)
        dialog.scrollTop += area.top - head;
    };
  });
  rng.oninput = () => mix(+rng.value);
  get('.wipe').onkeydown = (e) => {
    if (e.code === 'Space' && !toggle.disabled) {
      e.preventDefault();
      toggle.click();
    }
  };
  function cancelTick() {
    if (raf) cancelAnimationFrame(raf);
    if (frameRequest) v.cancelVideoFrameCallback(frameRequest);
    frameRequest = raf = 0;
  }
  function tick(t, meta) {
    frameRequest = raf = 0;
    if (stop || v.paused) return;
    if (!v.seeking) {
      draw();
      stamp(meta ? Math.round(meta.mediaTime * rate) : Math.floor(v.currentTime * rate + 0.001));
    }
    if (v.requestVideoFrameCallback) frameRequest = v.requestVideoFrameCallback(tick);
    else raf = requestAnimationFrame(tick);
  }
  function signal() {
    const play = v.paused;
    toggle.innerHTML = icon(play ? 'play' : 'pause');
    toggle.setAttribute('aria-label', play ? tr('Play', '播放') : tr('Pause', '暂停'));
  }
  // Seek inside a sample interval so even the last time is below the loop boundary.
  function at(index) {
    v.pause();
    stamp(index);
    v.currentTime = (index + 0.08) / rate;
  }
  function failed() {
    if (stop) return;
    active = false;
    cancelTick();
    canvas.hidden = true;
    get('.timeline').hidden = true;
    get('.no-film').hidden = false;
  }
  function play() {
    v.play().catch(() => {
      if (!stop) signal();
    });
  }
  v.muted = true;
  v.onerror = failed;
  v.onloadeddata = () => {
    if (stop || !ctx) return;
    active = true;
    toggle.disabled = seek.disabled = false;
    if (v.paused) at(start);
    else draw();
  };
  v.onplay = () => {
    cancelTick();
    signal();
    tick();
  };
  v.onpause = () => {
    cancelTick();
    signal();
    draw();
  };
  v.onseeked = () => {
    draw();
    if (v.paused) stamp(Math.floor(v.currentTime * rate + 0.001));
  };
  seek.oninput = () => at(+seek.value);
  toggle.onclick = () => (v.paused ? play() : v.pause());
  const onPref = () => {
    if (reduced.matches) v.pause();
  };
  reduced.addEventListener('change', onPref);
  mix(pair.parallel ? -1 : 50);
  stamp(start);
  if (ctx && v.canPlayType('video/mp4')) {
    v.preload = 'auto';
    v.src = url;
    if (!reduced.matches) play();
  } else failed();
  return () => {
    if (dialog.classList.contains('inspect-mode')) resize(false);
    stop = true;
    reduced.removeEventListener('change', onPref);
    cancelTick();
    v.onerror = v.onloadeddata = v.onplay = v.onpause = v.onseeked = null;
    v.pause();
    v.removeAttribute('src');
    v.load();
  };
}

export function fabricDetail(el, caption, ui, asset) {
  const { tr, media, icon } = ui;
  const file = media(asset + '-detail.webp');
  const again = tr('Reset zoom', '还原'),
    closer = tr('Zoom in', '放大');
  el.innerHTML = `<button class="macro" aria-label="${closer}" aria-pressed="false">
    <img draggable="false" alt="${caption}" src="${file}" width="2280" height="1520">
    <span>${icon('plus')}<small>${closer}</small></span>
   </button>`;
  const btn = el.querySelector('button'),
    photo = el.querySelector('img');
  let x = 50,
    y = 50;
  function pan(a, b) {
    x = Math.min(100, Math.max(0, a));
    y = Math.min(100, Math.max(0, b));
    photo.style.transformOrigin = x + '% ' + y + '%';
  }
  function move(ev) {
    const r = btn.getBoundingClientRect();
    pan((100 * (ev.clientX - r.x)) / r.width, (100 * (ev.clientY - r.y)) / r.height);
  }
  btn.onclick = (e) => {
    const zoom = btn.classList.toggle('zoom');
    if (zoom && e.detail > 0) move(e);
    else pan(50, 50);
    btn.setAttribute('aria-pressed', String(zoom));
    btn.setAttribute('aria-label', zoom ? again : closer);
    btn.querySelector('small').textContent = zoom ? again : closer;
  };
  btn.onpointermove = (e) => {
    if (btn.classList.contains('zoom') && e.pointerType === 'mouse') move(e);
  };
  btn.onkeydown = (e) => {
    const delta = { ArrowUp: [0, -8], ArrowDown: [0, 8], ArrowLeft: [-8, 0], ArrowRight: [8, 0] }[e.key];
    if (delta && btn.classList.contains('zoom')) {
      e.preventDefault();
      e.stopPropagation();
      pan(x + delta[0], y + delta[1]);
    }
  };
  return () => {};
}
