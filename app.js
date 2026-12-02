const allProjects = [
  {
    "id": "d1",
    "title": "女配炮灰",
    "region": "domestic",
    "cover": "https://huzuopinji.oss-cn-hangzhou.aliyuncs.com/portfolio-gallery-site/short-drama-20261201/d1-poster.webp",
    "media": [
      {
        "type": "video",
        "src": "https://huzuopinji.oss-cn-hangzhou.aliyuncs.com/portfolio-gallery-site/short-drama-20261201/d1-ep-020.mp4",
        "poster": "https://huzuopinji.oss-cn-hangzhou.aliyuncs.com/portfolio-gallery-site/short-drama-20261201/d1-poster.webp",
        "alt": "女配炮灰"
      },
      {
        "type": "video",
        "src": "https://huzuopinji.oss-cn-hangzhou.aliyuncs.com/portfolio-gallery-site/short-drama-20261201/d1-ep-021.mp4",
        "poster": "https://huzuopinji.oss-cn-hangzhou.aliyuncs.com/portfolio-gallery-site/short-drama-20261201/d1-poster.webp",
        "alt": "女配炮灰"
      }
    ]
  },
  {
    "id": "d2",
    "title": "荒年",
    "region": "domestic",
    "cover": "https://huzuopinji.oss-cn-hangzhou.aliyuncs.com/portfolio-gallery-site/short-drama-20261201/d2-poster.webp",
    "media": [
      {
        "type": "video",
        "src": "https://huzuopinji.oss-cn-hangzhou.aliyuncs.com/portfolio-gallery-site/short-drama-20261201/d2-ep-096.mp4",
        "poster": "https://huzuopinji.oss-cn-hangzhou.aliyuncs.com/portfolio-gallery-site/short-drama-20261201/d2-poster.webp",
        "alt": "荒年"
      },
      {
        "type": "video",
        "src": "https://huzuopinji.oss-cn-hangzhou.aliyuncs.com/portfolio-gallery-site/short-drama-20261201/d2-ep-097.mp4",
        "poster": "https://huzuopinji.oss-cn-hangzhou.aliyuncs.com/portfolio-gallery-site/short-drama-20261201/d2-poster.webp",
        "alt": "荒年"
      }
    ]
  },
  {
    "id": "o1",
    "title": "女儿灵堂上听见真外孙女心声后",
    "region": "overseas",
    "cover": "./assets/posters/o1-cinema-v2.jpg",
    "media": [
      {
        "type": "video",
        "src": "https://huzuopinji.oss-cn-hangzhou.aliyuncs.com/portfolio-gallery-site/short-drama-20261201/o1-ep-014.mp4",
        "poster": "./assets/posters/o1-cinema-v2.jpg",
        "alt": "女儿灵堂上听见真外孙女心声后"
      },
      {
        "type": "video",
        "src": "https://huzuopinji.oss-cn-hangzhou.aliyuncs.com/portfolio-gallery-site/short-drama-20261201/o1-ep-015.mp4",
        "poster": "./assets/posters/o1-cinema-v2.jpg",
        "alt": "女儿灵堂上听见真外孙女心声后"
      }
    ]
  },
  {
    "id": "o2",
    "title": "网恋对象竟是我的天敌上司",
    "region": "overseas",
    "cover": "./assets/posters/o2-cinema-v2.jpg",
    "media": [
      {
        "type": "video",
        "src": "https://huzuopinji.oss-cn-hangzhou.aliyuncs.com/portfolio-gallery-site/short-drama-20261201/o2-ep-006.mp4",
        "poster": "./assets/posters/o2-cinema-v2.jpg",
        "alt": "网恋对象竟是我的天敌上司"
      },
      {
        "type": "video",
        "src": "https://huzuopinji.oss-cn-hangzhou.aliyuncs.com/portfolio-gallery-site/short-drama-20261201/o2-ep-007.mp4",
        "poster": "./assets/posters/o2-cinema-v2.jpg",
        "alt": "网恋对象竟是我的天敌上司"
      }
    ]
  },
  {
    "id": "o3",
    "title": "舞馆真千金",
    "region": "overseas",
    "cover": "./assets/posters/o3-cinema-v2.jpg",
    "media": [
      {
        "type": "video",
        "src": "https://huzuopinji.oss-cn-hangzhou.aliyuncs.com/portfolio-gallery-site/short-drama-20261201/o3-ep-010.mp4",
        "poster": "./assets/posters/o3-cinema-v2.jpg",
        "alt": "舞馆真千金"
      },
      {
        "type": "video",
        "src": "https://huzuopinji.oss-cn-hangzhou.aliyuncs.com/portfolio-gallery-site/short-drama-20261201/o3-ep-011.mp4",
        "poster": "./assets/posters/o3-cinema-v2.jpg",
        "alt": "舞馆真千金"
      }
    ]
  },
  {
    "id": "o4",
    "title": "被全民审判后，所有人都哭了",
    "region": "overseas",
    "cover": "./assets/posters/o4-cinema-v2.jpg",
    "media": [
      {
        "type": "video",
        "src": "https://huzuopinji.oss-cn-hangzhou.aliyuncs.com/portfolio-gallery-site/short-drama-20261201/o4-ep-014.mp4",
        "poster": "./assets/posters/o4-cinema-v2.jpg",
        "alt": "被全民审判后，所有人都哭了"
      },
      {
        "type": "video",
        "src": "https://huzuopinji.oss-cn-hangzhou.aliyuncs.com/portfolio-gallery-site/short-drama-20261201/o4-ep-015.mp4",
        "poster": "./assets/posters/o4-cinema-v2.jpg",
        "alt": "被全民审判后，所有人都哭了"
      }
    ]
  }
];
let projects = allProjects.filter(project => project.region === "domestic");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

const state = {
  projectIndex: 0,
  slideIndex: 0,
  cardOrder: [],
  drag: null,
  dragFrame: null,
  dismissing: false,
  rail: {
    current: 0,
    target: 0,
    spacing: 190,
    frame: null,
    drag: null,
    suppressClick: false,
    wheelTimer: null,
  },
};

const elements = {
  stage: document.querySelector("[data-media-stage]"),
  track: document.querySelector("[data-media-track]"),
  projectName: document.querySelector("[data-project-name]"),
  slideCount: document.querySelector("[data-slide-count]"),
  projectScroller: document.querySelector("[data-project-scroller]"),
  projectTrack: document.querySelector("[data-project-track]"),
  aboutButton: document.querySelector("[data-about-button]"),
  aboutDialog: document.querySelector("[data-about-dialog]"),
  dialogClose: document.querySelector("[data-dialog-close]"),
  profileOpen: document.querySelector("[data-profile-open]"),
  profileDialog: document.querySelector("[data-profile-dialog]"),
  profilePanel: document.querySelector("[data-profile-panel]"),
  profileClose: document.querySelector("[data-profile-close]"),
  profileCard: document.querySelector("[data-profile-card]"),
};

const profileTilt = {
  frame: null,
  currentX: 0,
  currentY: 0,
  targetX: 0,
  targetY: 0,
  pointerX: 50,
  pointerY: 50,
};


const playerStatus = document.querySelector('[data-player-status]');
const regionButtons = [...document.querySelectorAll('[data-region]')];

const stackPlayer = document.querySelector('[data-stack-player]');
const stackScreen = document.querySelector('[data-stack-screen]');
const stackClose = document.querySelector('[data-stack-close]');
const stackLabel = document.querySelector('[data-stack-label]');
const stackNav = document.querySelector('[data-stack-navigation]');
let stackGesture = null;
let suppressStackClick = false;
let closeAnimation = null;
let outsidePauseArmed = false;
const clipPositions = new Map();

function releaseVideo() {
  stackScreen.querySelectorAll('video').forEach(video => {
    video.pause();
    if (video.getAttribute('src') && video.currentTime > 0) {
      clipPositions.set(video.getAttribute('src'), video.ended ? 0 : video.currentTime);
    }
    video.removeAttribute('src');
    video.load();
  });
  stackScreen.replaceChildren();
}

function focusClip(index, moveFocus = false) {
  const media = projects[state.projectIndex].media;
  state.slideIndex = (index + media.length) % media.length;
  [...elements.track.children].forEach((card, i) => {
    const offset = i - state.slideIndex;
    card.style.setProperty('--stack-offset', offset);
    card.style.setProperty('--stack-scale', offset === 0 ? '1' : '.91');
    card.style.setProperty('--stack-angle', offset * 7 + 'deg');
    card.style.setProperty('--stack-lift', offset === 0 ? '0px' : '16px');
    card.style.zIndex = String(media.length - Math.abs(offset));
    card.classList.toggle('is-front', offset === 0);
    card.setAttribute('aria-current', String(offset === 0));
  });
  if (moveFocus) elements.track.children[state.slideIndex]?.focus({preventScroll:true});
}

function finishCloseClip(moveFocus) {
  const animation = closeAnimation;
  closeAnimation = null;
  animation?.cancel();
  releaseVideo();
  stackPlayer.hidden = true;
  elements.stage.classList.remove('is-playing', 'is-closing');
  elements.track.inert = false;
  stackNav.inert = false;
  playerStatus.textContent = '';
  if (moveFocus) focusClip(state.slideIndex, true);
}

function closeClip(moveFocus = true, animated = true) {
  if (stackPlayer.hidden || !animated || reducedMotion.matches) {
    finishCloseClip(moveFocus);
    return;
  }
  if (closeAnimation) return;
  stackScreen.querySelectorAll('video').forEach(video => video.pause());
  const playerCard = stackPlayer.querySelector('.stack-player-card');
  const frontCard = elements.track.children[state.slideIndex];
  const playerRect = playerCard.getBoundingClientRect();
  const stageRect = elements.stage.getBoundingClientRect();
  const dx = stageRect.x + stageRect.width / 2 - playerRect.x - playerRect.width / 2;
  const dy = stageRect.y + stageRect.height / 2 - playerRect.y - playerRect.height / 2;
  const scale = frontCard.offsetWidth / playerRect.width;
  elements.stage.classList.add('is-closing');
  const animation = playerCard.animate([
    {transform:'translate(0,0) scale(1)', opacity:1},
    {transform:`translate(${dx}px,${dy}px) scale(${scale})`, opacity:0}
  ], {duration:190, easing:'cubic-bezier(.2,.7,.2,1)', fill:'forwards'});
  closeAnimation = animation;
  animation.finished.then(() => {
    if (closeAnimation === animation) finishCloseClip(moveFocus);
  }).catch(() => {});
}

function playClip(index, moveFocus = false) {
  if (closeAnimation) finishCloseClip(false);
  outsidePauseArmed = false;
  releaseVideo();
  focusClip(index);
  const project = projects[state.projectIndex];
  const media = project.media[state.slideIndex];
  const label = '片段 ' + String(state.slideIndex + 1).padStart(2, '0');
  const video = document.createElement('video');
  video.playsInline = true;
  video.controls = true;
  video.volume = 0.5;
  video.preload = 'metadata';
  video.poster = project.cover;
  video.src = media.src;
  video.tabIndex = 0;
  video.addEventListener('play', () => { outsidePauseArmed = false; });
  video.setAttribute('aria-label', project.title + ' ' + label);
  video.addEventListener('loadedmetadata', () => {
    const position = clipPositions.get(media.src) || 0;
    if (position > 0 && Number.isFinite(video.duration)) {
      video.currentTime = Math.min(position, Math.max(0, video.duration - .1));
    }
  }, {once:true});
  video.addEventListener('error', () => {
    if (video.isConnected && video.getAttribute('src')) {
      playerStatus.textContent = '视频暂时无法加载，请重新点击播放。';
    }
  });
  stackLabel.textContent = label;
  // Keep the video surface separate from the browser's native control strip.
  const surface = document.createElement('div');
  surface.className = 'stack-video-surface';
  surface.setAttribute('aria-hidden', 'true');
  stackScreen.append(video, surface);
  playerStatus.textContent = '';
  stackPlayer.hidden = false;
  elements.stage.classList.add('is-playing');
  elements.track.inert = true;
  stackNav.inert = true;
  if (moveFocus) stackClose.focus({preventScroll:true});
  video.play().catch(() => {
    // Native controls remain available when the browser requires another tap.
  });
}

function renderMedia(autoplay = false) {
  closeClip(false, false);
  const project = projects[state.projectIndex];
  const cards = project.media.map((media, index) => {
    const number = String(index + 1).padStart(2, '0');
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'stack-card';
    card.setAttribute('aria-label', '播放' + project.title + ' 片段 ' + number);
    const cover = document.createElement('img');
    cover.src = project.cover;
    cover.alt = '';
    cover.width = 800;
    cover.height = 1100;
    cover.draggable = false;
    const caption = document.createElement('span');
    caption.className = 'stack-card-caption';
    caption.innerHTML = '<span>片段 ' + number + '</span><svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';
    card.append(cover, caption);
    card.addEventListener('click', () => {
      if (!suppressStackClick) playClip(index, true);
    });
    return card;
  });
  elements.track.replaceChildren(...cards);
  elements.track.setAttribute('aria-label', project.title + ' 视频片段');
  elements.projectName.textContent = project.title;
  elements.slideCount.textContent = '';
  focusClip(state.slideIndex);
  if (autoplay) playClip(state.slideIndex, true);
}

function changeClip(index, moveFocus = false) {
  if (!stackPlayer.hidden) playClip(index, moveFocus);
  else focusClip(index, moveFocus);
}

function sendTopToBack() {
  changeClip(state.slideIndex + 1);
}

stackClose.addEventListener('click', () => closeClip());
stackPlayer.addEventListener('click', event => {
  if (event.target === stackPlayer) closeClip();
});
// The opening click reaches this capture listener before a player exists.
// Inside the video frame, clicks only toggle playback. Outside it, the first
// click pauses in place and the second returns the clip to its card.
// Native controls and the explicit close button keep their own actions.
document.addEventListener('click', event => {
  if (stackPlayer.hidden) return;
  // Right-side browsing controls switch projects directly during playback.
  if (event.target.closest('.project-card, [data-region], [data-rail-prev], [data-rail-next]')) return;
  if (event.target.closest('video')) {
    outsidePauseArmed = false;
    return;
  }
  if (event.target.closest('[data-stack-close]')) return;
  event.preventDefault();
  event.stopImmediatePropagation();
  if (closeAnimation) return;
  const video = stackScreen.querySelector('video');
  if (stackScreen.contains(event.target)) {
    outsidePauseArmed = false;
    if (video?.paused) video.play().catch(() => {});
    else video?.pause();
    return;
  }
  if (!outsidePauseArmed) {
    video?.pause();
    outsidePauseArmed = true;
    return;
  }
  closeClip();
}, {capture:true});
document.querySelector('[data-stack-prev]').addEventListener('click', () => changeClip(state.slideIndex - 1));
document.querySelector('[data-stack-next]').addEventListener('click', () => changeClip(state.slideIndex + 1));
elements.stage.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !stackPlayer.hidden) {
    event.preventDefault();
    event.stopPropagation();
    closeClip();
    return;
  }
  if (event.target.closest('video')) return;
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault();
    changeClip(state.slideIndex + (event.key === 'ArrowLeft' ? -1 : 1), true);
  }
});
elements.track.addEventListener('pointerdown', event => {
  if (event.button !== 0) return;
  stackGesture = {id:event.pointerId, x:event.clientX, y:event.clientY, moved:false};
});
elements.track.addEventListener('pointermove', event => {
  if (!stackGesture || stackGesture.id !== event.pointerId) return;
  const dx = event.clientX - stackGesture.x;
  const dy = event.clientY - stackGesture.y;
  if (Math.abs(dx) > 20 && Math.abs(dx) > Math.abs(dy) * 1.3) {
    stackGesture.moved = true;
    elements.track.setPointerCapture?.(event.pointerId);
  }
});
function finishStackGesture(event) {
  if (!stackGesture || stackGesture.id !== event.pointerId) return;
  if (stackGesture.moved && event.type !== 'pointercancel') {
    suppressStackClick = true;
    focusClip(state.slideIndex + (event.clientX < stackGesture.x ? 1 : -1));
    window.setTimeout(() => { suppressStackClick = false; }, 150);
  }
  stackGesture = null;
}
elements.track.addEventListener('pointerup', finishStackGesture);
elements.track.addEventListener('pointercancel', finishStackGesture);


regionButtons.forEach(button => button.addEventListener('click', () => {
  if (button.getAttribute('aria-pressed') === 'true') return;
  releaseVideo();
  regionButtons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  projects = allProjects.filter(project => project.region === button.dataset.region);
  state.projectIndex = 0;
  state.slideIndex = 0;
  state.rail.current = 0;
  state.rail.target = 0;
  state.rail.drag = null;
  renderProjects();
  renderMedia();
}));
window.addEventListener('pagehide', releaseVideo);

function createProjectCard(project, index) {
  const card = document.createElement("button");
  const preview = document.createElement("span");
  const title = document.createElement("strong");

  card.type = "button";
  card.className = "project-card";
  card.dataset.projectIndex = String(index);
  card.setAttribute("aria-label", `显示${project.title}`);
  preview.className = "card-preview";

  if (project.cover) {
    const isVideoCover = /\.(mp4|webm|mov)$/i.test(project.cover);
    if (isVideoCover) {
      const video = document.createElement("video");
      video.src = project.cover;
      video.muted = true;
      video.loop = true;
      video.playsInline = true;
      video.preload = "metadata";
      video.style.cssText = "width:100%;height:100%;object-fit:cover;border-radius:inherit;display:block;";
      preview.textContent = "";
      preview.append(video);
    } else {
      const img = document.createElement("img");
      img.src = project.cover;
      img.alt = "";
      img.width = 800;
      img.height = 1100;
      img.loading = "lazy";
      img.style.cssText = "width:100%;height:100%;object-fit:cover;border-radius:inherit;display:block;";
      preview.textContent = "";
      preview.append(img);
    }
  } else {
    preview.textContent = "COVER PLACEHOLDER";
  }

  title.textContent = project.title;
  card.append(preview, title);
  card.addEventListener("click", () => {
    if (state.rail.suppressClick) return;
    selectProject(index);
  });
  return card;
}

function measureRail() {
  const firstCard = elements.projectTrack.firstElementChild;
  if (!firstCard) return;
  const gap = Number.parseFloat(getComputedStyle(elements.projectScroller).getPropertyValue("--rail-gap")) || 12;
  const nextSpacing = (isVerticalRail() ? firstCard.offsetHeight : firstCard.offsetWidth) + gap;
  const previousSpacing = state.rail.spacing;

  if (previousSpacing > 0 && nextSpacing !== previousSpacing) {
    state.rail.current = (state.rail.current / previousSpacing) * nextSpacing;
    state.rail.target = (state.rail.target / previousSpacing) * nextSpacing;
  }

  state.rail.spacing = nextSpacing;
}

function isVerticalRail() {
  return window.innerWidth >= 768;
}

function wrapRailPosition(value, totalSpan) {
  return ((value + totalSpan / 2) % totalSpan + totalSpan) % totalSpan - totalSpan / 2;
}

function renderRail() {
  const cards = Array.from(elements.projectTrack.children);
  if (!cards.length) return;

  const vertical = isVerticalRail();
  const totalSpan = state.rail.spacing * cards.length;
  const viewportSpan = vertical
    ? elements.projectScroller.clientHeight
    : elements.projectScroller.clientWidth;
  const halfViewport = Math.max(1, viewportSpan / 2);
  const arcDepth = vertical
    ? Math.min(132, Math.max(72, elements.projectScroller.clientWidth * 0.28))
    : 0;

  cards.forEach((card, index) => {
    const position = wrapRailPosition(index * state.rail.spacing - state.rail.current, totalSpan);
    const curve = Math.min(1, Math.abs(position) / halfViewport);
    const rotation = -Math.sign(position) * curve * (vertical ? 6 : 8);
    const scale = 1 - curve * 0.08;
    const cardWidth = card.offsetWidth;
    const cardHeight = card.offsetHeight;
    const x = vertical ? curve * curve * arcDepth : position;
    const y = vertical ? position : curve * curve * 48;
    const translateX = x - cardWidth / 2;
    const translateY = vertical ? y - cardHeight / 2 : y;

    card.style.zIndex = String(Math.max(1, 100 - Math.round(Math.abs(position) / 10)));
    card.style.opacity = String(Math.max(0.52, 1 - curve * 0.34));
    card.style.transform = `translate3d(${translateX}px, ${translateY}px, 0) rotateZ(${rotation}deg) scale(${scale})`;
  });
}

function requestRailFrame() {
  if (reducedMotion.matches) {
    state.rail.current = state.rail.target;
    renderRail();
    return;
  }
  if (state.rail.frame !== null) return;
  state.rail.frame = requestAnimationFrame(animateRail);
}

function animateRail() {
  state.rail.frame = null;
  state.rail.current += (state.rail.target - state.rail.current) * 0.1;
  renderRail();

  if (Math.abs(state.rail.target - state.rail.current) > 0.1 || state.rail.drag) {
    state.rail.frame = requestAnimationFrame(animateRail);
    return;
  }

  state.rail.current = state.rail.target;
  renderRail();
}

function snapRail() {
  state.rail.target = Math.round(state.rail.target / state.rail.spacing) * state.rail.spacing;
  requestRailFrame();
}

elements.aboutButton.addEventListener("click", openProfile);

function centerRailOnProject(index) {
  const currentSlot = Math.round(state.rail.target / state.rail.spacing);
  const cycle = Math.round((currentSlot - index) / projects.length);
  state.rail.target = (index + cycle * projects.length) * state.rail.spacing;
  requestRailFrame();
}

function renderProjects() {
  elements.projectTrack.replaceChildren(...projects.map(createProjectCard));
  updateProjectSelection();
  measureRail();
  renderRail();
}

function updateProjectSelection() {
  Array.from(elements.projectTrack.children).forEach((card, index) => {
    const active = index === state.projectIndex;
    card.classList.toggle("is-active", active);
    card.setAttribute("aria-pressed", String(active));
  });
}

function selectProject(index, autoplay = false) {
  state.projectIndex = (index + projects.length) % projects.length;
  state.slideIndex = 0;
  renderMedia(autoplay);
  updateProjectSelection();
  centerRailOnProject(state.projectIndex);
}

elements.projectScroller.addEventListener("pointerdown", (event) => {
  const vertical = isVerticalRail();
  state.rail.drag = {
    pointerId: event.pointerId,
    axis: vertical ? "y" : "x",
    startPosition: vertical ? event.clientY : event.clientX,
    startTarget: state.rail.target,
    moved: false,
  };
  elements.projectScroller.classList.add("is-dragging");
});

elements.projectScroller.addEventListener("pointermove", (event) => {
  if (!state.rail.drag || event.pointerId !== state.rail.drag.pointerId) return;
  const currentPosition = state.rail.drag.axis === "y" ? event.clientY : event.clientX;
  const distance = state.rail.drag.startPosition - currentPosition;
  if (!state.rail.drag.moved && Math.abs(distance) > 5) {
    state.rail.drag.moved = true;
    elements.projectScroller.setPointerCapture?.(event.pointerId);
  }
  state.rail.target = state.rail.drag.startTarget + distance;
  requestRailFrame();
});

function finishRailDrag(event) {
  if (!state.rail.drag || event.pointerId !== state.rail.drag.pointerId) return;
  const moved = state.rail.drag.moved;
  state.rail.drag = null;
  elements.projectScroller.classList.remove("is-dragging");
  snapRail();

  if (moved) {
    state.rail.suppressClick = true;
    window.setTimeout(() => {
      state.rail.suppressClick = false;
    }, 120);
  }
}

elements.projectScroller.addEventListener("pointerup", finishRailDrag);
elements.projectScroller.addEventListener("pointercancel", finishRailDrag);

elements.projectScroller.addEventListener("wheel", (event) => {
  event.preventDefault();
  const delta = isVerticalRail()
    ? event.deltaY
    : Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY;
  state.rail.target += delta * 0.55;
  requestRailFrame();
  window.clearTimeout(state.rail.wheelTimer);
  state.rail.wheelTimer = window.setTimeout(snapRail, 110);
}, { passive: false });

function stepPoster(direction) {
  state.rail.target += direction * state.rail.spacing;
  snapRail();
}
document.querySelector('[data-rail-prev]').addEventListener('click', () => stepPoster(-1));
document.querySelector('[data-rail-next]').addEventListener('click', () => stepPoster(1));

elements.projectScroller.addEventListener("keydown", (event) => {
  const previousKey = isVerticalRail() ? "ArrowUp" : "ArrowLeft";
  const nextKey = isVerticalRail() ? "ArrowDown" : "ArrowRight";
  if (event.key === previousKey || event.key === nextKey) {
    event.preventDefault();
    state.rail.target += event.key === nextKey ? state.rail.spacing : -state.rail.spacing;
    snapRail();
  }
  if (event.key === "Home") {
    event.preventDefault();
    state.rail.target = 0;
    requestRailFrame();
  }
});



function paintProfileTilt() {
  profileTilt.frame = null;
  profileTilt.currentX += (profileTilt.targetX - profileTilt.currentX) * 0.16;
  profileTilt.currentY += (profileTilt.targetY - profileTilt.currentY) * 0.16;

  elements.profileCard.style.setProperty("--profile-rotate-x", `${profileTilt.currentX.toFixed(2)}deg`);
  elements.profileCard.style.setProperty("--profile-rotate-y", `${profileTilt.currentY.toFixed(2)}deg`);
  elements.profileCard.style.setProperty("--profile-pointer-x", `${profileTilt.pointerX.toFixed(1)}%`);
  elements.profileCard.style.setProperty("--profile-pointer-y", `${profileTilt.pointerY.toFixed(1)}%`);

  const unsettled =
    Math.abs(profileTilt.targetX - profileTilt.currentX) > 0.02 ||
    Math.abs(profileTilt.targetY - profileTilt.currentY) > 0.02;

  if (unsettled) profileTilt.frame = requestAnimationFrame(paintProfileTilt);
}

function requestProfileTiltFrame() {
  if (reducedMotion.matches || window.innerWidth < 768 || profileTilt.frame !== null) return;
  profileTilt.frame = requestAnimationFrame(paintProfileTilt);
}

function resetProfileTilt() {
  profileTilt.targetX = 0;
  profileTilt.targetY = 0;
  profileTilt.pointerX = 50;
  profileTilt.pointerY = 50;

  if (reducedMotion.matches || window.innerWidth < 768) {
    profileTilt.currentX = 0;
    profileTilt.currentY = 0;
    elements.profileCard.style.setProperty("--profile-rotate-x", "0deg");
    elements.profileCard.style.setProperty("--profile-rotate-y", "0deg");
    elements.profileCard.style.setProperty("--profile-pointer-x", "50%");
    elements.profileCard.style.setProperty("--profile-pointer-y", "50%");
    return;
  }

  requestProfileTiltFrame();
}

function openProfile() {
  elements.profileOpen.setAttribute("aria-expanded", "true");
  resetProfileTilt();

  if (typeof elements.profileDialog.showModal === "function") {
    elements.profileDialog.showModal();
  } else {
    elements.profileDialog.setAttribute("open", "");
  }
}

function closeProfile() {
  if (elements.profileDialog.open && typeof elements.profileDialog.close === "function") {
    elements.profileDialog.close();
  } else {
    elements.profileDialog.removeAttribute("open");
  }
}

elements.profileClose.addEventListener("click", closeProfile);
elements.profileDialog.addEventListener("close", () => {
  elements.profileOpen.setAttribute("aria-expanded", "false");
  resetProfileTilt();
});
elements.profileDialog.addEventListener("click", (event) => {
  if (event.target === elements.profileDialog) closeProfile();
});

elements.profileCard.addEventListener("pointermove", (event) => {
  if (reducedMotion.matches || window.innerWidth < 768) return;
  const bounds = elements.profileCard.getBoundingClientRect();
  const x = Math.max(0, Math.min(1, (event.clientX - bounds.left) / bounds.width));
  const y = Math.max(0, Math.min(1, (event.clientY - bounds.top) / bounds.height));

  profileTilt.targetX = (0.5 - y) * 14;
  profileTilt.targetY = (x - 0.5) * 16;
  profileTilt.pointerX = x * 100;
  profileTilt.pointerY = y * 100;
  requestProfileTiltFrame();
});
elements.profileCard.addEventListener("pointerleave", resetProfileTilt);


reducedMotion.addEventListener('change', () => {
  requestRailFrame();
  resetProfileTilt();
});
renderProjects();
renderMedia();
function initParticleField() {
  const canvas = document.querySelector("[data-particle-field]");
  const context = canvas?.getContext("2d");
  if (!canvas || !context) return;

  const particleCount = 300;
  const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
  let particles = [];
  let frame = null;
  let width = 0;
  let height = 0;
  let accent = [196, 74, 50];

  function readAccent() {
    const raw = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim();
    const hex = raw.replace("#", "");
    if (hex.length === 6) {
      accent = [0, 2, 4].map((offset) => Number.parseInt(hex.slice(offset, offset + 2), 16));
    }
  }

  function makeParticles() {
    particles = Array.from({ length: particleCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      depth: 0.2 + Math.random() * 0.8,
      phase: Math.random() * Math.PI * 2,
      driftX: (Math.random() - 0.5) * 0.12,
      driftY: (Math.random() - 0.5) * 0.08,
      pulse: 0.2 + Math.random() * 0.55,
    }));
  }

  function resizeParticles() {
    width = window.innerWidth;
    height = window.innerHeight;
    const ratio = Math.min(window.devicePixelRatio || 1, 1.25);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    readAccent();
    makeParticles();
    paintParticles(performance.now());
  }

  function paintParticles(time) {
    context.clearRect(0, 0, width, height);
    pointer.x += (pointer.targetX - pointer.x) * 0.035;
    pointer.y += (pointer.targetY - pointer.y) * 0.035;

    particles.forEach((particle) => {
      if (!reducedMotion.matches) {
        particle.x += particle.driftX * particle.depth;
        particle.y += particle.driftY * particle.depth;
        if (particle.x < -4) particle.x = width + 4;
        if (particle.x > width + 4) particle.x = -4;
        if (particle.y < -4) particle.y = height + 4;
        if (particle.y > height + 4) particle.y = -4;
      }

      const waveX = Math.sin(time * 0.0003 + particle.phase) * 7 * particle.depth;
      const waveY = Math.cos(time * 0.00024 + particle.phase) * 5 * particle.depth;
      const x = particle.x + waveX - pointer.x * 20 * particle.depth;
      const y = particle.y + waveY - pointer.y * 14 * particle.depth;
      const radius = 0.45 + particle.depth * 1.35;
      const alpha = (0.035 + particle.depth * 0.085) * (0.78 + Math.sin(time * 0.0008 + particle.phase) * particle.pulse);

      context.beginPath();
      context.arc(x, y, radius, 0, Math.PI * 2);
      context.fillStyle = `rgba(${accent[0]}, ${accent[1]}, ${accent[2]}, ${Math.max(0.018, alpha)})`;
      context.fill();
    });
  }

  function animateParticles(time) {
    paintParticles(time);
    frame = requestAnimationFrame(animateParticles);
  }

  function startParticles() {
    if (frame !== null) cancelAnimationFrame(frame);
    frame = null;
    paintParticles(performance.now());
    if (!reducedMotion.matches) frame = requestAnimationFrame(animateParticles);
  }

  function onPointerMove(event) {
    pointer.targetX = event.clientX / Math.max(1, width) - 0.5;
    pointer.targetY = event.clientY / Math.max(1, height) - 0.5;
  }

  function resetPointer() {
    pointer.targetX = 0;
    pointer.targetY = 0;
  }

  resizeParticles();
  startParticles();
  window.addEventListener("resize", resizeParticles, { passive: true });
  window.addEventListener("pointermove", onPointerMove, { passive: true });
  document.documentElement.addEventListener("mouseleave", resetPointer);
  reducedMotion.addEventListener("change", startParticles);

  window.addEventListener("pagehide", () => {
    if (frame !== null) cancelAnimationFrame(frame);
    window.removeEventListener("resize", resizeParticles);
    window.removeEventListener("pointermove", onPointerMove);
    document.documentElement.removeEventListener("mouseleave", resetPointer);
    reducedMotion.removeEventListener("change", startParticles);
  }, { once: true });
}

initParticleField();

document.addEventListener("lanyard-card-activate", sendTopToBack);

const railResizeObserver = new ResizeObserver(() => {
  measureRail();
  renderRail();
});
railResizeObserver.observe(elements.projectScroller);



elements.profileOpen.addEventListener('click', openProfile);


