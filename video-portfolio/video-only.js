'use strict';
(() => {
  const projects = JSON.parse(document.querySelector('#video-content').textContent);
  const grid = document.querySelector('#projects');
  const tabs = [...document.querySelectorAll('[role="tab"]')];
  const dialog = document.querySelector('#player');
  const stage = document.querySelector('#stage');
  const status = document.querySelector('#video-status');
  const previous = document.querySelector('#previous-video');
  const next = document.querySelector('#next-video');
  const labels = { domestic: '国内作品', overseas: '国外作品' };
  let region = 'domestic';
  let current = null;
  let activeVideo = 0;
  let origin = null;
  let previousOverflow = '';

  function node(tag, className, text) {
    const result = document.createElement(tag);
    if (className) result.className = className;
    if (text) result.textContent = text;
    return result;
  }

  function render() {
    tabs.forEach(tab => {
      const selected = tab.dataset.region === region;
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
    });
    grid.setAttribute('aria-labelledby', region + '-tab');
    grid.replaceChildren(...projects.filter(p => p.region === region).map(project => {
      const card = node('button', 'card series-card');
      card.type = 'button';
      card.dataset.projectId = project.id;
      card.setAttribute('aria-label', '播放作品：' + project.title);
      card.setAttribute('aria-haspopup', 'dialog');
      const thumb = node('div', 'thumb series-poster');
      const poster = node('img', 'poster-photo');
      poster.src = project.poster;
      poster.alt = '';
      poster.width = 800;
      poster.height = 1100;
      thumb.append(poster);
      const meta = node('div', 'meta');
      meta.append(node('span', '', project.type), node('span', '', '播放'));
      card.append(thumb, node('h3', '', project.title), meta);
      card.addEventListener('click', () => open(project, true));
      return card;
    }));
  }

  function regionHash() { return region === 'overseas' ? '#overseas' : '#home'; }

  function selectRegion(value, updateHistory = true) {
    region = value;
    render();
    if (updateHistory) history.replaceState(null, '', regionHash());
  }

  function stop() {
    const video = stage.querySelector('video');
    if (video) {
      video.pause();
      video.removeAttribute('src');
      video.load();
    }
    stage.replaceChildren();
  }

  function play(index, autoplay = true) {
    if (!current || !current.videos[index]) return;
    stop();
    activeVideo = index;
    status.textContent = '';
    previous.disabled = index === 0;
    next.disabled = index === current.videos.length - 1;
    const video = node('video', 'portfolio-video');
    video.controls = true;
    video.playsInline = true;
    video.preload = 'metadata';
    video.poster = current.poster;
    video.setAttribute('aria-label', current.title + ' 视频');
    video.addEventListener('error', () => {
      if (video.isConnected && video.getAttribute('src')) status.textContent = '视频暂时无法加载，请重新打开作品。';
    });
    video.addEventListener('ended', () => {
      if (current && activeVideo < current.videos.length - 1) play(activeVideo + 1);
    });
    video.src = current.videos[index];
    stage.append(video);
    if (autoplay) video.play().catch(() => { /* Native controls remain available. */ });
  }

  function open(project, updateHistory = false) {
    if (!dialog.open) {
      origin = document.activeElement;
      previousOverflow = document.body.style.overflow;
    }
    current = project;
    if (region !== project.region) selectRegion(project.region, false);
    document.querySelector('#player-title').textContent = project.title;
    document.querySelector('#player-meta').textContent = labels[project.region] + ' · ' + project.type;
    document.body.style.overflow = 'hidden';
    if (!dialog.open) dialog.showModal();
    dialog.scrollTop = 0;
    play(0, updateHistory);
    if (updateHistory) history.pushState({ videoProject: true }, '', '#work/' + project.id);
  }

  function syncRoute() {
    const project = projects.find(p => location.hash === '#work/' + p.id);
    if (project) {
      if (current?.id !== project.id || !dialog.open) open(project);
    } else {
      if (dialog.open) dialog.close();
      selectRegion(location.hash === '#overseas' ? 'overseas' : 'domestic', false);
    }
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => selectRegion(tab.dataset.region));
    tab.addEventListener('keydown', event => {
      let target;
      if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') target = tabs[1 - index];
      else if (event.key === 'Home') target = tabs[0];
      else if (event.key === 'End') target = tabs[1];
      else return;
      event.preventDefault();
      selectRegion(target.dataset.region);
      target.focus();
    });
  });
  previous.addEventListener('click', () => play(activeVideo - 1));
  next.addEventListener('click', () => play(activeVideo + 1));
  dialog.querySelector('.close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
  dialog.addEventListener('close', () => {
    stop();
    document.body.style.overflow = previousOverflow;
    if (current && location.hash === '#work/' + current.id) history.replaceState(null, '', regionHash());
    const focusTarget = origin?.isConnected ? origin : grid.querySelector('[data-project-id="' + current?.id + '"]');
    current = null;
    focusTarget?.focus({ preventScroll: true });
  });
  window.addEventListener('hashchange', syncRoute);
  window.addEventListener('popstate', syncRoute);
  render();
  syncRoute();
})();
