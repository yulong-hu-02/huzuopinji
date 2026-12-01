'use strict';

(() => {
  const data = JSON.parse(document.querySelector('#portfolio-data').textContent);
  const projects = Object.values(data.projects);
  const grid = document.querySelector('#projects');
  const dialog = document.querySelector('#player');
  const screen = document.querySelector('#screen');
  const episodes = document.querySelector('#episodes');
  const status = document.querySelector('#playback-status');
  const errorBox = document.querySelector('#media-error');
  const filterLinks = [...document.querySelectorAll('[data-filter]')];
  let category = 'all';
  let current = null;
  let activeEpisode = 0;
  let video = null;
  let returnHash = '#work';
  let lastFocus = null;
  let previousOverflow = '';
  let renderedCategory = null;
  let toastTimer;

  function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function duration(seconds) {
    const total = Math.max(0, Math.round(Number(seconds) || 0));
    return Math.floor(total / 60) + ':' + String(total % 60).padStart(2, '0');
  }

  function playIcon() {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 20 20');
    svg.setAttribute('aria-hidden', 'true');
    const path = document.createElementNS(svg.namespaceURI, 'path');
    path.setAttribute('d', 'm6 3 10 7-10 7Z');
    svg.append(path);
    return svg;
  }

  function makeCard(project) {
    const link = element('a', 'project-card');
    link.href = '#work/' + project.id;
    link.dataset.projectId = project.id;
    link.setAttribute('aria-label', '观看《' + project.title + '》选集');
    const poster = element('div', 'poster');
    const image = element('img');
    image.src = project.poster;
    image.alt = '';
    image.width = 1070;
    image.height = 1470;
    image.loading = 'lazy';
    image.decoding = 'async';
    const play = element('span', 'play-prompt');
    play.append(playIcon());
    poster.append(image, play);
    const title = element('h3', '', project.title);
    const meta = element('div', 'project-meta');
    meta.append(element('span', '', project.kind), element('span', '', project.episodes.map(ep => ep.number).join(' / ') + ' 集'));
    link.append(poster, title, meta);
    link.addEventListener('click', event => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
      returnHash = location.hash || '#work';
      lastFocus = link;
    });
    return link;
  }

  function renderProjects(nextCategory = 'all') {
    category = ['domestic', 'overseas'].includes(nextCategory) ? nextCategory : 'all';
    const visible = category === 'all' ? projects : projects.filter(project => project.group === category);
    if (renderedCategory !== category) {
      grid.replaceChildren(...visible.map(makeCard));
      renderedCategory = category;
    }
    filterLinks.forEach(link => {
      if (link.dataset.filter === category) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
    const label = { all: '全部', domestic: '国内短剧', overseas: '海外推文' }[category];
    document.querySelector('#filter-status').textContent = '显示' + label + ' ' + visible.length + ' 部作品';
  }

  function selectedUrl() {
    const url = new URL(location.href);
    url.hash = '#work/' + current.id + '?episode=' + current.episodes[activeEpisode].number;
    return url.href;
  }

  function updateStatus() {
    if (!current || !video) return;
    const episode = current.episodes[activeEpisode];
    status.textContent = episode.name + ' / ' + duration(video.duration || episode.seconds);
  }

  function selectEpisode(index, play = false, updateUrl = false) {
    if (!current || !current.episodes[index] || !video) return;
    activeEpisode = index;
    const episode = current.episodes[index];
    [...episodes.querySelectorAll('button')].forEach((button, position) => button.setAttribute('aria-pressed', String(position === index)));
    errorBox.hidden = true;
    document.querySelector('#open-video').href = episode.src;
    video.setAttribute('aria-label', current.title + ' ' + episode.name);
    if (video.getAttribute('src') !== episode.src) {
      status.textContent = '正在加载' + episode.name + '…';
      video.src = episode.src;
    } else updateStatus();
    if (updateUrl) history.replaceState(null, '', selectedUrl());
    if (play) {
      const playingVideo = video;
      playingVideo.play().catch(() => {
        if (video === playingVideo && !playingVideo.error) status.textContent = '点击视频播放按钮开始观看。';
      });
    }
    document.querySelector('#share-status').textContent = '';
    document.querySelector('#share-fallback').hidden = true;
  }

  function releaseVideo() {
    if (video) {
      video.pause();
      video.removeAttribute('src');
      video.load();
    }
    video = null;
    screen.replaceChildren();
  }

  function openProject(project, number) {
    const index = Math.max(0, project.episodes.findIndex(episode => episode.number === Number(number)));
    if (current?.id === project.id && dialog.open) {
      selectEpisode(index);
      return;
    }
    releaseVideo();
    current = project;
    document.querySelector('#player-title').textContent = project.title;
    document.querySelector('#player-category').textContent = project.kind;
    document.querySelector('#english-title').textContent = project.english || '';
    document.querySelector('#episode-count').textContent = project.episodes.length + ' 段选集';
    document.querySelector('#share-status').textContent = '';
    document.querySelector('#share-fallback').hidden = true;
    episodes.replaceChildren(...project.episodes.map((episode, i) => {
      const button = element('button', 'episode-button');
      button.type = 'button';
      button.append(element('strong', '', episode.name), element('span', '', duration(episode.seconds)));
      button.addEventListener('click', () => selectEpisode(i, true, true));
      return button;
    }));
    video = element('video');
    video.controls = true;
    video.playsInline = true;
    video.preload = 'metadata';
    video.poster = project.poster;
    video.addEventListener('loadedmetadata', updateStatus);
    video.addEventListener('error', () => {
      if (!current || !video?.getAttribute('src')) return;
      errorBox.hidden = false;
      status.textContent = '视频加载失败。';
    });
    screen.append(video);
    selectEpisode(index);
    if (!dialog.open) {
      if (!lastFocus) lastFocus = document.activeElement;
      previousOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      dialog.showModal();
    }
    dialog.scrollTop = 0;
    document.title = project.title + ' · 胡玉龙作品集';
  }

  function readRoute() {
    const [path, query = ''] = location.hash.slice(1).split('?');
    return { path, params: new URLSearchParams(query) };
  }

  function route() {
    const { path, params } = readRoute();
    if (path.startsWith('work/')) {
      const project = data.projects[path.slice(5)];
      if (project) {
        if (!grid.children.length) renderProjects();
        openProject(project, params.get('episode'));
        return;
      }
      history.replaceState(null, '', '#work');
    }
    if (dialog.open) dialog.close();
    document.title = '胡玉龙 · 影像作品集';
    if (path === 'work' || path.startsWith('work/')) {
      renderProjects(params.get('category') || 'all');
      document.querySelector('#work').scrollIntoView({ behavior: 'instant', block: 'start' });
    }
  }

  document.querySelector('#close-player').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
  dialog.addEventListener('close', () => {
    releaseVideo();
    document.body.style.overflow = previousOverflow;
    document.title = '胡玉龙 · 影像作品集';
    if (readRoute().path.startsWith('work/')) {
      const backTo = returnHash.startsWith('#work/') ? '#work' : returnHash;
      history.replaceState(null, '', backTo || '#work');
      if (!lastFocus || !lastFocus.isConnected || lastFocus === document.body) document.querySelector('#work').scrollIntoView({ behavior: 'instant' });
    }
    current = null;
    if (lastFocus?.isConnected && lastFocus !== document.body) lastFocus.focus({ preventScroll: true });
    lastFocus = null;
  });

  document.querySelector('#retry-video').addEventListener('click', () => {
    if (!video) return;
    errorBox.hidden = true;
    status.textContent = '正在重新加载…';
    video.load();
    video.play().catch(() => {});
  });

  document.querySelector('#share-button').addEventListener('click', async () => {
    if (!current) return;
    const address = selectedUrl();
    const projectId = current.id;
    try {
      await navigator.clipboard.writeText(address);
      if (current?.id === projectId) document.querySelector('#share-status').textContent = '链接已复制，打开后会直接显示当前选集。';
    } catch {
      if (current?.id !== projectId) return;
      document.querySelector('#share-fallback').hidden = false;
      const input = document.querySelector('#share-address');
      input.value = address;
      input.focus();
      input.select();
      document.querySelector('#share-status').textContent = '请选择并复制上方链接。';
    }
  });

  const cat = document.querySelector('#cat-button');
  cat.addEventListener('click', () => {
    cat.classList.toggle('awake');
    const awake = cat.classList.contains('awake');
    cat.setAttribute('aria-label', awake ? '让片场的小猫继续睡觉' : '叫醒片场的小猫');
    const toast = document.querySelector('#toast');
    toast.textContent = awake ? '小猫醒了，继续拍片。' : '小猫继续打盹了。';
    toast.classList.add('visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('visible'), 2200);
  });

  window.addEventListener('hashchange', route);
  renderProjects();
  route();
})();
