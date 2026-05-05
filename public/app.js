// ====== Тексты писем ======
const LETTERS = [
  {
    title: 'Маме.',
    text: `Здравствуй, дорогая мама!
Пишу тебе с фронта, прямо из окопа.
У нас здесь холодно, но ребята крепкие,
не унываем. Вчера получили посылку
от земляков — варежки, носки, табак.
Спасибо им большое.
Не волнуйся за меня, мама.
Я берегусь, как могу.
Командир у нас хороший, справедливый.
Скоро мы погоним фашиста с нашей земли,
и я вернусь домой.
Целую тебя крепко.
Передавай привет всем нашим.`,
    signature: 'Твой сын Алёша. Январь 1943'
  },
  {
    title: 'Сыну.',
    text: `Сынок мой родной!
Получил твоё письмо, где ты пишешь,
что хорошо учишься и помогаешь маме.
Молодец, сынок. Гордись ею
и слушайся во всём.
Помни: ты теперь в доме за мужчину.
Расти крепким, честным, добрым.
Я скоро вернусь с войны,
и мы пойдём с тобой на рыбалку,
как раньше, на нашу речку.
Помнишь, как ты поймал того
большого окуня? Вот тебе и наука —
терпение всё одолевает.
Береги маму и сестрёнку.
Целую тебя крепко-крепко.`,
    signature: 'Твой папа. Март 1943'
  },
  {
    title: 'Любимой.',
    text: `Машенька моя, ласточка!
Пишу тебе при свете луны,
кругом тишина, только изредка
вдалеке гремит канонада.
Вспоминаю наш последний вечер,
как мы стояли у реки,
как ты плакала и я обещал вернуться.
Я вернусь, родная, обязательно вернусь.
Твой платочек всегда со мной,
у самого сердца.
Он мне как оберег.
Жди меня, и я приду,
только очень жди.
Через все смерти и беды
я к тебе пробьюсь.
Люблю тебя больше жизни.`,
    signature: 'Твой Иван. Май 1943'
  },
  {
    title: 'Сестре.',
    text: `Здравствуй, Нюра!
Получил твоё письмо, спасибо.
Рад, что вы все живы-здоровы,
что братишка пошёл в школу.
У нас на фронте дела идут.
Бьём фашиста, гоним на запад.
Скоро, видать, дойдём до Берлина
и закончим эту войну проклятую.
Ты, Нюрка, береги маму.
Она у нас одна, других не будет.
Помогай ей во всём,
не перечь, как раньше бывало.
Война нас всех изменила,
заставила повзрослеть.
Передавай поклон тёте Дусе
и всем соседям нашим.
Скоро увидимся.`,
    signature: 'Твой брат Николай. Август 1944'
  },
  {
    title: 'Отцу.',
    text: `Батя!
Пишу тебе короткое письмо,
времени мало — скоро в бой.
Хочу сказать тебе спасибо
за всё, чему ты меня научил.
За то, что вырастил мужиком,
за то, что не давал спуску,
когда я ленился или хитрил.
Здесь, на фронте, я понял,
какой ты у меня настоящий.
Помню твои руки — большие,
мозолистые, тёплые.
Помню, как ты учил меня
косить, пахать, рубить дрова.
Всё пригодилось, батя.
Если что — знай: я не подведу.
Не посрамлю нашу фамилию.
Обнимаю тебя крепко.`,
    signature: 'Твой сын Пётр. Октябрь 1944'
  },
  {
    title: 'Дочке.',
    text: `Доченька моя, Светланка!
Папа очень соскучился по тебе.
Помнишь, как мы с тобой
зимой лепили снеговика во дворе?
А как летом ходили за земляникой?
Я часто вспоминаю это
и улыбаюсь даже в окопе.
Ты, наверное, уже большая стала,
косички отросли, поди.
Слушайся маму, бабушку.
Не балуйся, ешь хорошо.
Расти умницей и красавицей.
Папа скоро приедет,
привезёт тебе гостинец —
куколку настоящую.
Я её уже присмотрел в одном городе,
когда мы его освобождали.
Целую тебя в обе щёчки.`,
    signature: 'Твой папа. Ноябрь 1944'
  },
  {
    title: 'Брату.',
    text: `Колька, здорово, брат!
Дошёл до меня слух,
что и ты теперь на фронте,
бьёшь фашиста на Втором Белорусском.
Молодец, братишка!
Я знал, что ты не усидишь дома.
Кровь у нас одна, отцовская,
а батя наш, как ты помнишь,
с гражданской орден принёс.
Так что держи марку, Колька.
Не трусь, но и зря не лезь.
Береги себя для матери,
ей одной нас двоих ждать тяжело.
После войны встретимся в Москве,
выпьем за Победу,
помянем тех, кто не дожил.
Обнимаю по-братски.`,
    signature: 'Твой Сергей. Февраль 1945'
  },
  {
    title: 'Другу боевому.',
    text: `Здравствуй, Гриша, друг сердечный!
Дошло до меня твоё письмо,
аж в самой Прибалтике догнало.
Рад был — слов нет, как рад.
Значит, жив-здоров, воюешь,
бьёшь немца на своём фронте.
А помнишь, Гришка, как мы с тобой
в сорок первом под Смоленском
из окружения выходили?
Трое суток без еды, без сна,
по болотам, по лесам глухим.
Думал — конец нам пришёл.
А вышли ведь, выкарабкались.
Видно, не судьба нам помирать,
ещё повоюем, дружище.
Ребят наших многих уж нет —
Сашку под Ржевом схоронили,
Мишаню — под Сталинградом.
Помянем их, когда свидимся.`,
    signature: 'Твой Степан. Декабрь 1944'
  },
  {
    title: 'Жене.',
    text: `Любушка моя, Катюша,
пишу тебе при свете коптилки,
а рядом ребята спят после боя.
Сегодня тяжёлый был день,
но мы выстояли — выстоим и дальше.
Получил твою посылочку,
табак, носки шерстяные, сухари.
Спасибо, родная, за заботу.
Ребята мои тебе кланяются,
говорят: «Повезло тебе с женой».
А я и сам знаю — повезло.
Двадцать лет вместе прожили,
и каждый день — как подарок.
Помнишь, как первый раз встретились
на той вечёрке у Захаровых?
Я тебя сразу приметил —
самая красивая была.
Жди меня, Катюша, жди.
Я вернусь — обязательно вернусь.`,
    signature: 'Твой Фёдор. Апрель 1945'
  }
];

// ====== Пресеты позиций (фиксированные) ======
const LETTER_PRESETS = [
  { offX: -0.10, offY:  0.08, rot: -6 },
  { offX:  0.12, offY: -0.10, rot:  4 },
  { offX: -0.06, offY: -0.05, rot:  7 },
  { offX:  0.08, offY:  0.10, rot: -3 },
  { offX: -0.12, offY: -0.08, rot:  5 },
  { offX:  0.10, offY:  0.06, rot: -8 },
  { offX: -0.08, offY:  0.10, rot:  6 },
  { offX:  0.06, offY: -0.10, rot: -5 },
  { offX: -0.10, offY: -0.06, rot:  3 }
];

const FLOAT_PRESETS = [
  { dur: 6.2, delay: -0.4, dx1:  6, dy1: -5, dx2: -4, dy2:  7, dx3:  5, dy3:  3 },
  { dur: 7.5, delay: -1.8, dx1: -5, dy1:  6, dx2:  7, dy2: -4, dx3: -3, dy3:  5 },
  { dur: 5.8, delay: -3.2, dx1:  4, dy1:  7, dx2: -6, dy2: -5, dx3:  6, dy3: -3 },
  { dur: 8.0, delay: -0.9, dx1: -7, dy1: -3, dx2:  5, dy2:  6, dx3: -4, dy3: -6 },
  { dur: 6.7, delay: -2.5, dx1:  6, dy1: -6, dx2: -3, dy2:  5, dx3:  7, dy3:  4 },
  { dur: 7.2, delay: -1.2, dx1: -4, dy1:  5, dx2:  6, dy2: -7, dx3: -5, dy3:  3 },
  { dur: 5.5, delay: -3.8, dx1:  5, dy1:  4, dx2: -7, dy2: -3, dx3:  4, dy3: -6 },
  { dur: 7.8, delay: -0.6, dx1: -6, dy1: -4, dx2:  4, dy2:  7, dx3: -3, dy3:  5 },
  { dur: 6.4, delay: -2.1, dx1:  7, dy1:  3, dx2: -5, dy2: -6, dx3:  3, dy3:  6 }
];

// ====== Определение режима ======
const isDisplay = document.body.classList.contains('display-mode');

// ====== Элементы ======
const scene = document.getElementById('scene');
const lettersLayer = document.getElementById('letters-layer');
const fade = document.getElementById('fade');
const videoLayer = document.getElementById('video-layer');
const videoEl = document.getElementById('video-el');
const letterLayer = document.getElementById('letter-layer');
const paperContent = document.getElementById('paper-content');
const backBtn = document.getElementById('back-btn');
const connIndicator = document.getElementById('conn-indicator');
const particlesCanvas = document.getElementById('particles');

// ====== Локальное состояние ======
let localState = {
  view: 'list',
  selectedLetter: null,
  readLetters: []
};

// ====== Создание писем ======
const letterElements = [];

function createLetters() {
  lettersLayer.innerHTML = '';
  letterElements.length = 0;

  const colsPct = [18, 50, 82];
  const rowsPct = [22, 50, 78];
  const cellWPct = 32;
  const cellHPct = 28;

  for (let i = 0; i < 9; i++) {
    const col = i % 3;
    const row = Math.floor(i / 3);

    const preset = LETTER_PRESETS[i];
    const fp = FLOAT_PRESETS[i];

    const xPct = colsPct[col] + preset.offX * cellWPct;
    const yPct = rowsPct[row] + preset.offY * cellHPct;

    const el = document.createElement('div');
    el.className = 'letter floating';
    el.dataset.index = i;
    el.style.left = `${xPct}%`;
    el.style.top = `${yPct}%`;

    el.style.setProperty('--rot', `${preset.rot}deg`);
    el.style.setProperty('--dur', `${fp.dur}s`);
    el.style.setProperty('--delay', `${fp.delay}s`);
    el.style.setProperty('--dx1', `${fp.dx1}px`);
    el.style.setProperty('--dy1', `${fp.dy1}px`);
    el.style.setProperty('--dx2', `${fp.dx2}px`);
    el.style.setProperty('--dy2', `${fp.dy2}px`);
    el.style.setProperty('--dx3', `${fp.dx3}px`);
    el.style.setProperty('--dy3', `${fp.dy3}px`);

    const img = document.createElement('img');
    img.src = `/images/letters/letter${i + 1}.png`;
    img.alt = `Письмо ${i + 1}`;
    img.draggable = false;
    el.appendChild(img);

    if (!isDisplay) {
      el.addEventListener('click', () => onLetterClick(i));
      el.addEventListener('touchend', (e) => {
        e.preventDefault();
        onLetterClick(i);
      });
    }

    lettersLayer.appendChild(el);
    letterElements.push(el);
  }
}

function updateReadStatus() {
  letterElements.forEach((el, i) => {
    if (localState.readLetters.includes(i)) {
      el.classList.add('read');
      el.classList.remove('floating');
    } else {
      el.classList.remove('read');
      el.classList.add('floating');
    }
  });
}

function onLetterClick(index) {
  if (isDisplay) return;
  if (localState.view !== 'list') return;
  send({ type: 'select', index });
}

// ====== Кнопка возврата ======
if (backBtn) {
  backBtn.addEventListener('click', () => {
    send({ type: 'back' });
  });
}

// ====== Применение состояния ======
async function applyState(newState) {
  const prevView = localState.view;

  localState = { ...newState };
  updateReadStatus();

  if (newState.view === 'video' && prevView !== 'video') {
    await fadeOut();
    showVideo(newState.selectedLetter);
    await fadeIn();
  }

  if (newState.view === 'letter' && prevView !== 'letter') {
    showLetter(newState.selectedLetter);
    if (prevView === 'video') {
      await fadeIn();
    }
  }

  if (newState.view === 'list' && prevView !== 'list') {
    await fadeOut();
    hideVideo();
    hideLetter();
    // ВАЖНО: после возврата к списку пересчитываем размер канваса
    requestAnimationFrame(() => {
      resizeParticlesCanvas();
    });
    await fadeIn();
  }

  if (backBtn && !isDisplay) {
    backBtn.style.display = (newState.view === 'letter') ? 'block' : 'none';
  }
}

// ====== Затемнение ======
function fadeOut() {
  return new Promise((resolve) => {
    fade.classList.add('active');
    setTimeout(resolve, 500);
  });
}

function fadeIn() {
  return new Promise((resolve) => {
    fade.classList.remove('active');
    setTimeout(resolve, 500);
  });
}

// ====== Видео ======
function showVideo(index) {
  videoLayer.classList.add('active');
  videoEl.currentTime = 0;
  videoEl.muted = true;
  videoEl.play().catch(err => {
    console.warn('Видео не запустилось автоматически:', err);
  });
}

function hideVideo() {
  videoLayer.classList.remove('active');
  try {
    videoEl.pause();
    videoEl.currentTime = 0;
  } catch (e) {}
}

let videoEndTimer = null;

videoEl?.addEventListener('play', () => {
  clearTimeout(videoEndTimer);
  const checkTime = () => {
    if (!videoEl || videoEl.paused) return;
    const remaining = videoEl.duration - videoEl.currentTime;
    if (isFinite(remaining) && remaining <= 0.5) {        // ← было 1.0, стало 0.5
      if (!isDisplay && localState.view === 'video') {
        fade.classList.add('active');
        setTimeout(() => {
          send({ type: 'videoEnded' });
        }, 500);
      }
      return;
    }
    videoEndTimer = setTimeout(checkTime, 100);
  };
  checkTime();
});

videoEl?.addEventListener('ended', () => {
  if (!isDisplay && localState.view === 'video') {
    send({ type: 'videoEnded' });
  }
});

// ====== Лист письма ======
function showLetter(index) {
  const data = LETTERS[index] || LETTERS[0];
  paperContent.innerHTML = `
    <h2>${escapeHtml(data.title)}</h2>
    <div class="letter-body">${escapeHtml(data.text).replace(/\n/g, '<br>')}</div>
    <p class="signature">${escapeHtml(data.signature)}</p>
  `;
  letterLayer.classList.add('active');

  requestAnimationFrame(() => fitTextToPaper());
}

function hideLetter() {
  letterLayer.classList.remove('active');
}

// ====== Авто-подгонка размера шрифта под лист ======
function fitTextToPaper() {
  if (!paperContent) return;

  let fontSize = 44;
  const minSize = 12;
  const step = 0.5;

  paperContent.style.fontSize = fontSize + 'px';

  const fits = () => {
    return paperContent.scrollHeight <= paperContent.clientHeight &&
           paperContent.scrollWidth  <= paperContent.clientWidth;
  };

  let safety = 200;
  while (!fits() && fontSize > minSize && safety-- > 0) {
    fontSize -= step;
    paperContent.style.fontSize = fontSize + 'px';
  }
}

window.addEventListener('resize', () => {
  if (localState.view === 'letter') {
    fitTextToPaper();
  }
});

// ====== Экранирование HTML ======
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

// ====== Эффект частиц тления (искры от костра) ======

// Глобальная функция ресайза канваса (доступна из applyState)
let resizeParticlesCanvas = () => {};

function initParticles() {
  if (!particlesCanvas) return;
  const ctx = particlesCanvas.getContext('2d');
  let W = 0, H = 0;
  let particles = [];
  let dpr = Math.max(1, window.devicePixelRatio || 1);

  // Реальный ресайз — учитываем размеры родителя (на случай, если innerWidth/Height «врёт»)
  function doResize() {
    const rect = particlesCanvas.getBoundingClientRect();
    const newW = Math.max(1, Math.floor(rect.width));
    const newH = Math.max(1, Math.floor(rect.height));

    if (newW === W && newH === H) return;

    W = newW;
    H = newH;
    particlesCanvas.width = W;
    particlesCanvas.height = H;
  }

  resizeParticlesCanvas = doResize;

  doResize();

  // ResizeObserver — самый надёжный способ отлавливать любые изменения
  if (typeof ResizeObserver !== 'undefined') {
    const ro = new ResizeObserver(() => {
      doResize();
    });
    ro.observe(particlesCanvas);
  }

  window.addEventListener('resize', doResize);
  window.addEventListener('orientationchange', doResize);

  const COUNT = 90;

  const COLORS = [
    { r: 255, g: 140, b: 50 },
    { r: 255, g: 90,  b: 30 },
    { r: 255, g: 200, b: 80 },
    { r: 220, g: 60,  b: 20 },
    { r: 255, g: 170, b: 60 }
  ];

  function spawn(initial = false) {
    const color = COLORS[Math.floor(Math.random() * COLORS.length)];
    return {
      x: Math.random() * W,
      // initial = true — раскидываем по всему экрану при старте
      // initial = false — появляются снизу
      y: initial ? Math.random() * H : H + Math.random() * 30,
      r: Math.random() * 2.2 + 0.6,
      vx: (Math.random() - 0.5) * 0.4,
      vy: -(Math.random() * 0.7 + 0.3),
      life: 0,
      maxLife: 200 + Math.random() * 250,
      color,
      pulse: Math.random() * Math.PI * 2,
      pulseSpeed: 0.03 + Math.random() * 0.05,
      drift: (Math.random() - 0.5) * 0.02
    };
  }

  for (let i = 0; i < COUNT; i++) {
    particles.push(spawn(true));
  }

  function draw() {
    // Если канвас вдруг "схлопнулся" — пробуем восстановить
    if (W < 2 || H < 2) {
      doResize();
      requestAnimationFrame(draw);
      return;
    }

    ctx.clearRect(0, 0, W, H);
    ctx.globalCompositeOperation = 'lighter';

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];

      p.vx += p.drift;
      p.vx = Math.max(-0.6, Math.min(0.6, p.vx));

      p.x += p.vx;
      p.y += p.vy;
      p.pulse += p.pulseSpeed;
      p.life++;

      // НЕ затухаем — иначе частицы зависают внизу
      // (раньше было: p.vy *= 0.998 — это и ломало эффект со временем)

      const t = p.life / p.maxLife;

      let alpha;
      if (t < 0.15) {
        alpha = t / 0.15;
      } else if (t > 0.7) {
        alpha = (1 - t) / 0.3;
      } else {
        alpha = 1;
      }

      const flicker = 0.6 + 0.4 * Math.sin(p.pulse);
      alpha *= flicker;
      alpha = Math.max(0, Math.min(1, alpha));

      const { r, g, b } = p.color;

      // Ореол
      const haloR = p.r * 4;
      const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, haloR);
      grad.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${alpha * 0.6})`);
      grad.addColorStop(0.4, `rgba(${r}, ${g}, ${b}, ${alpha * 0.2})`);
      grad.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(p.x, p.y, haloR, 0, Math.PI * 2);
      ctx.fill();

      // Ядро
      ctx.fillStyle = `rgba(255, 230, 180, ${alpha})`;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();

      // Респаун
      if (
        p.life >= p.maxLife ||
        p.y < -20 ||
        p.x < -20 ||
        p.x > W + 20
      ) {
        particles[i] = spawn(false);
      }
    }

    ctx.globalCompositeOperation = 'source-over';
    requestAnimationFrame(draw);
  }
  draw();
}

// ====== WebSocket ======
let ws = null;
let reconnectTimer = null;

function connect() {
  const proto = location.protocol === 'https:' ? 'wss' : 'ws';
  const url = `${proto}://${location.host}`;
  ws = new WebSocket(url);

  ws.addEventListener('open', () => {
    if (connIndicator) connIndicator.classList.add('connected');
    ws.send(JSON.stringify({ type: 'hello', role: isDisplay ? 'display' : 'tablet' }));
  });

  ws.addEventListener('message', (ev) => {
    try {
      const msg = JSON.parse(ev.data);
      if (msg.type === 'state') {
        applyState(msg.state);
      }
    } catch (e) {
      console.warn('Bad msg', e);
    }
  });

  ws.addEventListener('close', () => {
    if (connIndicator) connIndicator.classList.remove('connected');
    clearTimeout(reconnectTimer);
    reconnectTimer = setTimeout(connect, 1500);
  });

  ws.addEventListener('error', () => {
    try { ws.close(); } catch (e) {}
  });
}

function send(payload) {
  if (ws && ws.readyState === WebSocket.OPEN) {
    ws.send(JSON.stringify(payload));
  }
}

// ====== Старт ======
createLetters();
initParticles();
connect();