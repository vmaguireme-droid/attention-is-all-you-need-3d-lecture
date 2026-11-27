const LECTURE_ACTS = [
  {
    id: 'act01',
    num: 'Act 01',
    title: 'Where the Paper Came From',
    sub: 'Google Brain 2017 • Why Transformers Replaced RNNs',
    durationLabel: '1:40',
    video: './assets/film/act01.mp4',
    vtt: './assets/film/act01.vtt',
    whiteboard: './assets/whiteboards/whiteboard_act01.png',
    downloadName: 'Attention_Is_All_You_Need_Act01',
  },
  {
    id: 'act02',
    num: 'Act 02',
    title: 'Embeddings & Order',
    sub: 'Meaning Coordinates + Sine & Cosine Position Waves',
    durationLabel: '1:40',
    video: './assets/film/act02.mp4',
    vtt: './assets/film/act02.vtt',
    whiteboard: './assets/whiteboards/whiteboard_act02.png',
    downloadName: 'Attention_Is_All_You_Need_Act02',
  },
  {
    id: 'act03',
    num: 'Act 03',
    title: 'Queries, Keys & Values',
    sub: 'How Words Spotlight Each Other in Context',
    durationLabel: '1:40',
    video: './assets/film/act03.mp4',
    vtt: './assets/film/act03.vtt',
    whiteboard: './assets/whiteboards/whiteboard_act03.png',
    downloadName: 'Attention_Is_All_You_Need_Act03',
  },
  {
    id: 'act04',
    num: 'Act 04',
    title: 'High School Math Formula',
    sub: 'Dot Product -> Scale by sqrt(d_k) -> Softmax -> Weighted Sum',
    durationLabel: '1:40',
    video: './assets/film/act04.mp4',
    vtt: './assets/film/act04.vtt',
    whiteboard: './assets/whiteboards/whiteboard_act04.png',
    downloadName: 'Attention_Is_All_You_Need_Act04',
  },
  {
    id: 'act05',
    num: 'Act 05',
    title: 'Multi-Head & Masking',
    sub: '8 Parallel Spotlights, Residual Highways & -inf Mask',
    durationLabel: '1:40',
    video: './assets/film/act05.mp4',
    vtt: './assets/film/act05.vtt',
    whiteboard: './assets/whiteboards/whiteboard_act05.png',
    downloadName: 'Attention_Is_All_You_Need_Act05',
  },
  {
    id: 'act06',
    num: 'Act 06',
    title: 'Modern AI Models',
    sub: 'From 2017 Translation to Gemini, Agents & Multimodal AI',
    durationLabel: '1:40',
    video: './assets/film/act06.mp4',
    vtt: './assets/film/act06.vtt',
    whiteboard: './assets/whiteboards/whiteboard_act06.png',
    downloadName: 'Attention_Is_All_You_Need_Act06',
  },
];

const videoEl = document.getElementById('lecture-film');
const sourceEl = document.getElementById('lecture-source');
const trackEl = document.getElementById('lecture-track');
const actsGridEl = document.getElementById('acts-grid');
const readoutEl = document.getElementById('active-act-readout');
const tourLinkEl = document.getElementById('active-tour-link');
const downloadMp4El = document.getElementById('btn-download-mp4');
const downloadVttEl = document.getElementById('btn-download-vtt');
const whiteboardStripEl = document.getElementById('whiteboard-strip');

let activeIndex = 0;
const cardEls = [];

for (let i = 0; i < LECTURE_ACTS.length; i++) {
  const act = LECTURE_ACTS[i];

  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'chapter-card';
  btn.dataset.actId = act.id;
  btn.innerHTML = `
    <div class="chapter-card-top">
      <span class="chapter-num">${act.num}</span>
      <span class="chapter-ts">${act.durationLabel}</span>
    </div>
    <p class="chapter-name">${act.title}</p>
    <p class="chapter-sub">${act.sub}</p>
  `;
  btn.addEventListener('click', () => {
    selectAct(i, { autoPlay: true });
  });
  actsGridEl?.appendChild(btn);
  cardEls.push({ act, btn });

  const wbLink = document.createElement('a');
  wbLink.href = `./tour/#${act.id}`;
  wbLink.className = 'pano-thumb';
  wbLink.innerHTML = `
    <img src="${act.whiteboard}" alt="${act.num}: ${act.title} whiteboard diagram" loading="lazy" />
    <span>${act.num}: ${act.title}</span>
  `;
  whiteboardStripEl?.appendChild(wbLink);
}

function updateActiveUi(act) {
  for (const item of cardEls) {
    const isActive = item.act.id === act.id;
    item.btn.classList.toggle('is-active', isActive);
    if (isActive) {
      item.btn.setAttribute('aria-current', 'step');
    } else {
      item.btn.removeAttribute('aria-current');
    }
  }
  if (readoutEl) {
    readoutEl.textContent = `Now Playing ${act.num}: ${act.title} — ${act.sub}`;
  }
  if (tourLinkEl) {
    tourLinkEl.href = `./tour/#${act.id}`;
    tourLinkEl.textContent = `Inspect ${act.num} Whiteboard in 3D →`;
  }
  if (downloadMp4El) {
    downloadMp4El.href = act.video;
    downloadMp4El.download = `${act.downloadName}.mp4`;
  }
  if (downloadVttEl) {
    downloadVttEl.href = act.vtt;
    downloadVttEl.download = `${act.downloadName}.vtt`;
  }
}

function selectAct(index, { autoPlay = false } = {}) {
  const safeIndex = Math.max(0, Math.min(LECTURE_ACTS.length - 1, index));
  activeIndex = safeIndex;
  const act = LECTURE_ACTS[safeIndex];
  updateActiveUi(act);

  if (!videoEl) return;
  videoEl.poster = act.whiteboard;
  if (sourceEl) {
    sourceEl.src = act.video;
  } else {
    videoEl.src = act.video;
  }
  if (trackEl) {
    trackEl.src = act.vtt;
  }
  videoEl.load();

  if (autoPlay) {
    void videoEl.play().catch(() => {});
  }
}

// Seamless 6-Act auto-advance across the full 10-minute lecture
videoEl?.addEventListener('ended', () => {
  if (activeIndex + 1 < LECTURE_ACTS.length) {
    selectAct(activeIndex + 1, { autoPlay: true });
  }
});

// Initialize Act 01 UI cleanly without forcing autoplay on page load
updateActiveUi(LECTURE_ACTS[0]);
