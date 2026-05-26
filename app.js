// ═══════════════════════════════════════════════════════════════
//  🎂 PERSONALIZE HERE — Edit these values for your friend!
// ═══════════════════════════════════════════════════════════════
const PHOTO = 'Sagnik.jpeg';

const CONFIG = {
  friendName: 'Sagnik Ghosh',
  friendFirstName: 'Sagnik',
  yourName: 'Your Name',        // ← put your name here
  friendshipYear: 2005,
  birthYear: 1990,
  photo: PHOTO,
  sidechiks: 'Chomchomi & the Sidechiks crew',
  birthdayMessage: null,
};

function photoImg(className, alt) {
  const a = alt || CONFIG.friendName;
  return `<img src="${CONFIG.photo}" alt="${a}" class="${className}" loading="lazy" decoding="async" />`;
}

CONFIG.birthdayMessage = `Hey ${CONFIG.friendFirstName}! 🎉

We've been debugging life together since childhood — playground to production, zero downtime friendship.

You're a hardcore ML enthusiast who talks gradients like normal people talk about the weather. And let's be honest — the Sidechiks squad with ${CONFIG.sidechiks}? Absolute legendary DLC. Chomchomi approves. 😄

You're the most reliable dependency I've ever had. No rollback needed.

Happy Birthday, legend! May your loss curves only go down (the good way). 🚀🧠`;

function getCurrentAge() {
  return new Date().getFullYear() - CONFIG.birthYear;
}

const NPM_PACKAGE = {
  name: 'sagnik-ghosh',
  description: `Installs ${CONFIG.friendFirstName} Ghosh — Senior SWE, hardcore ML enthusiast, Sidechiks™ certified (feat. ${CONFIG.sidechiks}), childhood legend.`,
  weeklyDownloads: 2847291,
  license: 'MIT-AND-ETERNAL-FRIENDSHIP',
};

function getNpmVersions() {
  const age = getCurrentAge();
  return [
    { version: '1.0.0', date: `${CONFIG.birthYear}-01-15`, title: 'Born — initial public release of ' + CONFIG.friendFirstName, age: 0 },
    { version: '5.0.0', date: `${CONFIG.birthYear + 5}-09-01`, title: 'Started school — education module added', age: 5 },
    { version: '12.0.0', date: `${CONFIG.birthYear + 12}-03-10`, title: 'First Hello World — dev path unlocked', age: 12 },
    { version: '18.0.0', date: `${CONFIG.birthYear + 18}-06-15`, title: 'Graduated high school — breaking changes tolerated', age: 18 },
    { version: '22.0.0', date: `${CONFIG.birthYear + 22}-08-01`, title: 'First software engineering job — production ready', age: 22 },
    { version: '28.0.0', date: `${CONFIG.birthYear + 28}-01-10`, title: 'Promoted to Senior Software Engineer', age: 28 },
    { version: String(age) + '.0.0', date: new Date().toISOString().slice(0, 10), title: `Happy Birthday ${CONFIG.friendFirstName}! 🎂 — friendship LTS`, age, latest: true },
  ];
}

const NPM_DEPENDENCIES = [
  { name: 'loyalty', range: '^∞.0.0', desc: 'Never unpins, zero downtime' },
  { name: 'tensorflow', range: '^2.x', desc: 'Hardcore ML mode: always on' },
  { name: 'pytorch', range: 'nightly', desc: 'Because stable is boring' },
  { name: 'sidechiks', range: `peer:${CONFIG.sidechiks}`, desc: 'Squad goals · mandatory fun' },
  { name: 'chomchomi', range: '>=1.0.0', desc: 'Sidechiks core dependency — do not remove' },
  { name: 'humor', range: '>=999.0.0', desc: 'Peak dad-joke & meme compatibility' },
  { name: 'coffee', range: '*', desc: 'GPU training fuel & debugging serum' },
  { name: 'childhood-memories', range: `~${CONFIG.friendshipYear}.0.0`, desc: 'Shared cache since day one' },
];

// ═══════════════════════════════════════════════════════════════
//  Boot sequence logs
// ═══════════════════════════════════════════════════════════════
const BOOT_LOGS = [
  { text: '[OK] Initializing Birthday Kernel 5.26.0...', cls: 'boot-ok', delay: 400 },
  { text: '[OK] Loading childhood memory modules... 847 MB recovered', cls: 'boot-ok', delay: 350 },
  { text: `[OK] Mounting /dev/friendship — linked since ${CONFIG.friendshipYear}`, cls: 'boot-info', delay: 300 },
  { text: `[OK] User profile: ${CONFIG.friendName} (Senior SWE · ML enthusiast)`, cls: 'boot-info', delay: 350 },
  { text: `[OK] Loading ${CONFIG.photo} ... profile picture mounted ✓`, cls: 'boot-ok', delay: 280 },
  { text: '[OK] Skills: JavaScript, TypeScript, ML, TensorFlow, PyTorch, Bad Jokes', cls: 'boot-dim', delay: 250 },
  { text: `[OK] Sidechiks module loaded — ${CONFIG.sidechiks} online 🍜`, cls: 'boot-info', delay: 300 },
  { text: '[OK] Chomchomi.dll — verified authentic (100% chaos, 100% love)', cls: 'boot-dim', delay: 280 },
  { text: `[OK] Friendship module loaded: ${CONFIG.yourName}.dll`, cls: 'boot-ok', delay: 300 },
  { text: '[OK] Running life diagnostics... 0 critical bugs found ✓', cls: 'boot-success', delay: 400 },
  { text: '[OK] Happiness.service started — status: MAXIMUM', cls: 'boot-success', delay: 300 },
  { text: '[OK] Cake.exe queued — will open FIRST (surprise mode 🎂)', cls: 'boot-warn', delay: 250 },
  { text: '[OK] Git Life repository mounted at ~/memories', cls: 'boot-dim', delay: 300 },
  { text: `[OK] npm publish sagnik-ghosh@${getCurrentAge()}.0.0 — ${NPM_PACKAGE.weeklyDownloads.toLocaleString()} weekly downloads`, cls: 'boot-info', delay: 350 },
  { text: '', cls: '', delay: 200 },
  { text: `>>> Launching Birthday Desktop for ${CONFIG.friendName}...`, cls: 'boot-success', delay: 500 },
  { text: '>>> SYSTEM READY. Welcome to your special day! 🎂', cls: 'boot-success', delay: 600 },
];

// Life milestones as git commits
const LIFE_COMMITS = [
  { hash: 'a1b2c3d', msg: 'Born into the world v1.0.0 🌍', date: `${CONFIG.birthYear}-01-15`, level: 4 },
  { hash: 'e4f5g6h', msg: 'First day of school — init education branch', date: `${CONFIG.birthYear + 5}-09-01`, level: 2 },
  { hash: 'i7j8k9l', msg: 'Met bestie — merged friendship branch with ' + CONFIG.yourName, date: `${CONFIG.friendshipYear}-06-20`, level: 4 },
  { hash: 'm0n1o2p', msg: 'First "Hello, World!" program — career path unlocked', date: `${CONFIG.birthYear + 12}-03-10`, level: 3 },
  { hash: 'q3r4s5t', msg: 'Graduated high school — major version bump v2.0.0', date: `${CONFIG.birthYear + 18}-06-15`, level: 3 },
  { hash: 'u6v7w8x', msg: 'First software engineering job — production deploy', date: `${CONFIG.birthYear + 22}-08-01`, level: 4 },
  { hash: 'y9z0a1b', msg: 'Promoted to Senior Software Engineer 🚀', date: `${CONFIG.birthYear + 28}-01-10`, level: 4 },
  { hash: 'ml9x2k1', msg: 'Went full ML mode — loss curves became personality', date: `${CONFIG.birthYear + 26}-04-01`, level: 4 },
  { hash: 'sd7c4h1', msg: 'Joined Sidechiks™ — merged with ' + CONFIG.sidechiks, date: `${CONFIG.birthYear + 24}-11-15`, level: 4 },
  { hash: 'c2d3e4f', msg: 'Still tight with ' + CONFIG.yourName + ' — zero merge conflicts', date: `${new Date().getFullYear()}-01-01`, level: 4 },
  { hash: 'g5h6i7j', msg: `Happy Birthday ${CONFIG.friendFirstName}! 🎂🎉 — release v${new Date().getFullYear() - CONFIG.birthYear}.0.0`, date: new Date().toISOString().slice(0, 10), level: 4 },
];

const MEMORIES = [
  { photo: true, title: 'The Birthday Boy', desc: 'Sagnik Ghosh — certified legend.' },
  { emoji: '🧠', title: 'ML Enthusiast Mode', desc: 'When he says "just one more epoch" at 3 AM and means it.' },
  { emoji: '🍜', title: 'Sidechiks Squad', desc: `Late-night plans with ${CONFIG.sidechiks} — chaos, chai, and pure gold.` },
  { emoji: '🏫', title: 'School Days', desc: 'Where it all started — shared lunches and secret notes.' },
  { emoji: '💻', title: 'First Code Together', desc: 'Two kids with a dream and a broken computer.' },
  { emoji: '🌙', title: 'Late Night Talks', desc: 'Debugging life & hypothetically overfitting jokes.' },
  { emoji: '🎓', title: 'Career Wins', desc: 'Senior SWE unlocked — we knew you would.' },
];

// ═══════════════════════════════════════════════════════════════
//  State
// ═══════════════════════════════════════════════════════════════
let bootSkipped = false;
let bootComplete = false;
let birthdayFlowComplete = false;
let cakeAutoShown = false;
let cakeCandlesBlown = false;
let windowZIndex = 60;
let openWindows = {};

// ═══════════════════════════════════════════════════════════════
//  Boot Screen
// ═══════════════════════════════════════════════════════════════
async function runBootSequence() {
  const logEl = document.getElementById('boot-log');
  const bootScreen = document.getElementById('boot-screen');

  for (const entry of BOOT_LOGS) {
    if (bootSkipped) break;
    await sleep(entry.delay);
    if (bootSkipped) break;
    if (entry.text) {
      const line = document.createElement('div');
      line.className = entry.cls;
      line.textContent = entry.text;
      logEl.appendChild(line);
      logEl.parentElement.scrollTop = logEl.parentElement.scrollHeight;
    }
  }

  if (!bootSkipped) await sleep(800);
  finishBoot();
}

function finishBoot() {
  if (bootComplete) return;
  bootComplete = true;

  const bootScreen = document.getElementById('boot-screen');
  const desktop = document.getElementById('desktop');
  const banner = document.getElementById('welcome-banner');
  const title = document.getElementById('welcome-title');

  // Stop boot overlay from blocking desktop clicks
  bootScreen.style.pointerEvents = 'none';
  bootScreen.style.opacity = '0';
  bootScreen.classList.add('hidden');

  desktop.classList.remove('hidden');
  desktop.classList.add('desktop--cake-first');
  title.textContent = `Happy Birthday, ${CONFIG.friendFirstName}! 🎂`;
  generateCodeRain();
  initDesktopIcons();

  setTimeout(() => openCakeFirst(), 350);
}

function openCakeFirst() {
  if (cakeAutoShown || birthdayFlowComplete) return;
  cakeAutoShown = true;
  openApp('cake-exe', { hero: true });
  const wow = document.getElementById('cake-wow');
  if (wow) {
    requestAnimationFrame(() => wow.classList.add('cake-wow--show'));
  }
}

function showWelcomeBanner() {
  const banner = document.getElementById('welcome-banner');
  const sub = document.getElementById('welcome-sub');
  if (!banner) return;
  if (sub) {
    sub.textContent = '🕯️ Wishes sent to the cloud · Click the apps on the left to explore your gift';
  }
  banner.style.opacity = '1';
  setTimeout(() => { banner.style.opacity = '0'; }, 5500);
}

function buildWishesCandles(count) {
  return Array.from({ length: count }, () =>
    '<div class="wishes-candle"><span class="wishes-candle__flame">🔥</span><span class="wishes-candle__stick"></span></div>'
  ).join('');
}

function showBirthdayWishesOverlay() {
  const overlay = document.getElementById('birthday-wishes');
  const candlesEl = document.getElementById('wishes-candles');
  const wishesTitle = document.getElementById('wishes-title');
  const wishesMessage = document.getElementById('wishes-message');
  if (!overlay) return;

  if (candlesEl) candlesEl.innerHTML = buildWishesCandles(7);
  if (wishesTitle) {
    wishesTitle.textContent = `Happy Birthday, ${CONFIG.friendFirstName}! 🎂`;
  }
  if (wishesMessage) {
    wishesMessage.textContent = `WOW — ${CONFIG.friendFirstName}! Hardcore ML brain, Sidechiks heart (${CONFIG.sidechiks}), and an absolute legend. May your models converge and your birthday be overfitting-level amazing!`;
  }

  const wishesPhoto = document.getElementById('wishes-photo');
  if (wishesPhoto && wishesPhoto.tagName === 'IMG') {
    wishesPhoto.src = CONFIG.photo;
    wishesPhoto.alt = CONFIG.friendName;
  }

  overlay.classList.remove('hidden');
  overlay.setAttribute('aria-hidden', 'false');
  requestAnimationFrame(() => overlay.classList.add('birthday-wishes--visible'));

  const enterBtn = document.getElementById('enter-birthday-os');
  if (enterBtn && !enterBtn.dataset.bound) {
    enterBtn.dataset.bound = '1';
    enterBtn.addEventListener('click', revealFullDesktopOS);
  }
}

function revealFullDesktopOS() {
  const overlay = document.getElementById('birthday-wishes');
  const desktop = document.getElementById('desktop');

  if (overlay) {
    overlay.classList.remove('birthday-wishes--visible');
    setTimeout(() => {
      overlay.classList.add('hidden');
      overlay.setAttribute('aria-hidden', 'true');
    }, 600);
  }

  if (desktop) desktop.classList.remove('desktop--cake-first');
  birthdayFlowComplete = true;

  closeApp('cake-exe');
  startConfetti();
  showWelcomeBanner();
}

function skipBoot() {
  if (bootComplete) return;
  bootSkipped = true;
  finishBoot();
}

function onBootKeydown(e) {
  skipBoot();
}

document.addEventListener('keydown', onBootKeydown);
document.getElementById('boot-screen').addEventListener('click', skipBoot);

// ═══════════════════════════════════════════════════════════════
//  Desktop & Windows
// ═══════════════════════════════════════════════════════════════
function openApp(appId, options = {}) {
  if (!appId) return;

  if (openWindows[appId]) {
    focusWindow(appId);
    return;
  }

  const content = getAppContent(appId);
  if (!content) return;

  windowZIndex++;
  const win = createWindow(appId, content.title, content.html, content.width, content.theme);
  if (!win) return;

  if (options.hero) {
    win.classList.add('app-window--hero');
  }

  if (appId === 'cake-exe') {
    win.classList.add('app-window--cake');
    layoutAppWindow(win, content.width);
  }

  openWindows[appId] = win;
  addTaskbarPill(appId, content.title, content.icon);
  focusWindow(appId);

  if (appId === 'git-life') initGitLife();
  if (appId === 'npm-package') setTimeout(initNpmPackage, 50);
  if (appId === 'memory-gallery') setTimeout(initMemoryGallery, 50);
  if (appId === 'sagnik-photo') { /* static content */ }
  if (appId === 'cake-exe') initCake();
}

function isMobileView() {
  return window.innerWidth <= 768;
}

function layoutAppWindow(win, widthStr) {
  const widthPx = parseInt(widthStr, 10) || 680;
  win.dataset.width = widthStr;

  if (isMobileView()) {
    win.classList.add('app-window--mobile');
    win.style.width = 'calc(100vw - 16px)';
    win.style.maxWidth = 'calc(100vw - 16px)';
    win.style.left = '8px';
    if (win.classList.contains('app-window--cake')) {
      win.style.top = '8px';
      win.style.maxHeight = 'calc(100dvh - 16px)';
    } else {
      win.style.top = `${56 + Object.keys(openWindows).length * 12}px`;
    }
    return;
  }

  win.classList.remove('app-window--mobile');
  const offset = Object.keys(openWindows).length * 28;
  const left = Math.max(16, (window.innerWidth - widthPx) / 2 + offset);
  const top = Math.max(48, 72 + offset);
  win.style.width = widthStr;
  win.style.maxWidth = '95vw';
  win.style.left = `${left}px`;
  win.style.top = `${top}px`;
}

function relayoutOpenWindows() {
  Object.keys(openWindows).forEach((id) => {
    const win = openWindows[id];
    if (win?.dataset.width) layoutAppWindow(win, win.dataset.width);
  });
}

function createWindow(id, title, html, width = '680px', theme = 'win-theme-dark') {
  const container = document.getElementById('windows-container');
  if (!container) return null;

  const win = document.createElement('div');
  win.className = `app-window active ${theme}`;
  win.id = `window-${id}`;
  win.style.zIndex = String(windowZIndex);

  layoutAppWindow(win, width);

  win.innerHTML = `
    <div class="window-titlebar" data-drag="${id}">
      <button type="button" class="window-btn window-btn-close" data-close="${id}" aria-label="Close"></button>
      <button type="button" class="window-btn window-btn-minimize" data-minimize="${id}" aria-label="Minimize"></button>
      <button type="button" class="window-btn window-btn-maximize" aria-label="Maximize"></button>
      <span class="window-titlebar__title">${title}</span>
    </div>
    <div class="window-content">${html}</div>
  `;

  container.appendChild(win);
  setupDrag(win, id);
  setupWindowButtons(win, id);

  return win;
}

function setupDrag(win, id) {
  const titlebar = win.querySelector('[data-drag]');
  let dragging = false;
  let startX, startY, origX, origY;

  function startDrag(clientX, clientY) {
    if (isMobileView()) return;
    dragging = true;
    focusWindow(id);
    startX = clientX;
    startY = clientY;
    origX = win.offsetLeft;
    origY = win.offsetTop;
  }

  function moveDrag(clientX, clientY) {
    if (!dragging) return;
    win.style.left = `${origX + clientX - startX}px`;
    win.style.top = `${Math.max(8, origY + clientY - startY)}px`;
  }

  function endDrag() {
    dragging = false;
  }

  titlebar.addEventListener('mousedown', (e) => {
    if (e.target.closest('[data-close]') || e.target.closest('[data-minimize]')) return;
    startDrag(e.clientX, e.clientY);
  });

  titlebar.addEventListener('touchstart', (e) => {
    if (e.target.closest('[data-close]') || e.target.closest('[data-minimize]')) return;
    if (isMobileView()) return;
    const t = e.touches[0];
    startDrag(t.clientX, t.clientY);
  }, { passive: true });

  document.addEventListener('mousemove', (e) => moveDrag(e.clientX, e.clientY));
  document.addEventListener('mouseup', endDrag);

  document.addEventListener('touchmove', (e) => {
    if (!dragging || !e.touches[0]) return;
    moveDrag(e.touches[0].clientX, e.touches[0].clientY);
  }, { passive: true });

  document.addEventListener('touchend', endDrag);
}

function setupWindowButtons(win, id) {
  const closeBtn = win.querySelector('[data-close]');
  const minBtn = win.querySelector('[data-minimize]');

  if (closeBtn) {
    closeBtn.addEventListener('mousedown', (e) => e.stopPropagation());
    closeBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      e.preventDefault();
      closeApp(id);
    });
  }

  if (minBtn) {
    minBtn.addEventListener('mousedown', (e) => e.stopPropagation());
    minBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      e.preventDefault();
      win.style.display = 'none';
      document.querySelector(`[data-taskbar="${id}"]`)?.classList.remove('active');
    });
  }
}

function focusWindow(id) {
  windowZIndex++;
  Object.values(openWindows).forEach((w) => {
    w.classList.remove('active');
    w.classList.add('inactive');
  });
  const win = openWindows[id];
  if (win) {
    win.classList.remove('inactive');
    win.classList.add('active');
    win.style.zIndex = String(windowZIndex);
    win.style.display = '';
  }
  document.querySelectorAll('.taskbar-pill').forEach(p => p.classList.remove('active'));
  document.querySelector(`[data-taskbar="${id}"]`)?.classList.add('active');
}

function closeApp(id) {
  const win = openWindows[id];
  if (!win) return;

  win.remove();
  delete openWindows[id];
  document.querySelector(`[data-taskbar="${id}"]`)?.remove();

  if (id === 'cake-exe') {
    onCakeWindowClosed();
  }
}

function onCakeWindowClosed() {
  const desktop = document.getElementById('desktop');
  const overlay = document.getElementById('birthday-wishes');

  if (desktop) desktop.classList.remove('desktop--cake-first');

  if (cakeCandlesBlown && overlay && !overlay.classList.contains('hidden')) {
    return;
  }

  if (!birthdayFlowComplete) {
    birthdayFlowComplete = true;
    if (overlay) {
      overlay.classList.add('hidden');
      overlay.classList.remove('birthday-wishes--visible');
      overlay.setAttribute('aria-hidden', 'true');
    }
    showWelcomeBanner();
  }
}

function addTaskbarPill(id, title, icon) {
  const pill = document.createElement('button');
  pill.type = 'button';
  pill.className = 'taskbar-pill active';
  pill.dataset.taskbar = id;
  pill.innerHTML = `<span>${icon}</span><span class="taskbar-pill__title">${title}</span>`;
  pill.addEventListener('click', () => {
    const win = openWindows[id];
    if (win.style.display === 'none') {
      win.style.display = '';
      focusWindow(id);
    } else if (win.classList.contains('active')) {
      win.style.display = 'none';
      pill.classList.remove('active');
    } else {
      focusWindow(id);
    }
  });
  document.getElementById('taskbar-apps').appendChild(pill);
}

function getAppContent(appId) {
  const apps = {
    'git-life': {
      title: 'Git Life — Contribution Graph',
      icon: '📊',
      width: '720px',
      theme: 'win-theme-github',
      html: `
        <div class="git-app">
          <div class="git-app__header">
            <div class="git-app__avatar git-app__avatar--photo">${photoImg('git-app__avatar-img', CONFIG.friendName)}</div>
            <div>
              <div class="git-app__title">${CONFIG.friendName}'s Life Repository</div>
              <div class="git-app__meta">${LIFE_COMMITS.length} commits · main branch · Always shipping 🚀</div>
            </div>
          </div>
          <p class="git-app__hint">${LIFE_COMMITS.length} contributions in the last year</p>
          <div id="contrib-graph"></div>
          <div class="git-commits-box">
            <div class="git-commits-box__label">
              <span class="git-commits-box__branch">⎇</span> main — recent commits
            </div>
            <div id="commit-log"></div>
          </div>
        </div>
      `,
    },
    'sagnik-photo': {
      title: 'Sagnik.jpg',
      icon: '📷',
      width: '420px',
      theme: 'win-theme-dark',
      html: `
        <div class="photo-app">
          ${photoImg('photo-app__hero', CONFIG.friendName)}
          <h2 class="photo-app__name">${CONFIG.friendName}</h2>
          <p class="photo-app__tagline">Senior SWE · Hardcore ML enthusiast · Sidechiks™</p>
          <ul class="photo-app__facts">
            <li>🧠 Trains models for fun. Actually enjoys reading papers.</li>
            <li>🍜 Proud member of <strong>Sidechiks</strong> with ${CONFIG.sidechiks}</li>
            <li>😂 Chomchomi-certified chaos &amp; comedy module installed</li>
            <li>💻 Childhood bestie — best commit of my life</li>
          </ul>
        </div>
      `,
    },
    'memory-gallery': {
      title: 'Memory Gallery',
      icon: '🖼️',
      width: '640px',
      theme: 'win-theme-dark',
      html: `
        <h2 class="gallery-app__title">Our Greatest Hits</h2>
        <p class="gallery-app__sub">A gallery of memories from ${CONFIG.friendshipYear} to today</p>
        <div class="memory-grid" id="memory-grid"></div>
      `,
    },
    'friend-messages': {
      title: 'Friend Messages',
      icon: '💌',
      width: '520px',
      theme: 'win-theme-rose',
      html: `
        <div class="messages-app">
          <div class="messages-app__icon">💌</div>
          <h2 class="messages-app__title">A Message From ${CONFIG.yourName}</h2>
          <div class="messages-app__box">${CONFIG.birthdayMessage}</div>
          <p class="messages-app__footer">Sent with ❤️ · End-to-end encrypted friendship</p>
        </div>
      `,
    },
    'npm-package': {
      title: 'npm — sagnik-ghosh',
      icon: '📦',
      width: '800px',
      theme: 'win-theme-light',
      html: `
        <div class="npm-page">
          <div class="npm-header">
            <span class="npm-header__logo">npm</span>
            <span class="npm-header__url">registry.npmjs.org</span>
          </div>
          <div class="npm-body">
            <main class="npm-main">
              <div class="npm-title-row">
                <h1 class="npm-title">${NPM_PACKAGE.name}</h1>
                <span class="npm-badge-latest">latest</span>
              </div>
              <p class="npm-meta">
                <span id="npm-version-label">${getCurrentAge()}.0.0</span> · Public · Published <strong>today</strong>
              </p>
              <div class="npm-install-box">
                <code id="npm-install-cmd">npm install ${NPM_PACKAGE.name}</code>
                <button type="button" id="npm-copy-btn" class="npm-copy-btn">Copy</button>
              </div>
              <p class="npm-desc">${NPM_PACKAGE.description}</p>
              <section class="npm-section">
                <h2 class="npm-section__title">Dependencies</h2>
                <ul id="npm-deps-list" class="npm-deps"></ul>
              </section>
              <section class="npm-section">
                <h2 class="npm-section__title">Version History</h2>
                <p class="npm-section__hint">Major versions map to life milestones (age in semver)</p>
                <div id="npm-versions-list"></div>
              </section>
            </main>
            <aside class="npm-aside">
              <div class="npm-sidebar">
                <h3>Package metadata</h3>
                <dl>
                  <div>
                    <dt>Weekly Downloads</dt>
                    <dd class="npm-downloads-big" id="npm-downloads">—</dd>
                  </div>
                  <div>
                    <dt>License</dt>
                    <dd class="mono">${NPM_PACKAGE.license}</dd>
                  </div>
                  <div>
                    <dt>Maintainer</dt>
                    <dd>${CONFIG.yourName}</dd>
                  </div>
                  <div>
                    <dt>Export</dt>
                    <dd>${CONFIG.friendName}</dd>
                  </div>
                  <div>
                    <dt>Unpacked Size</dt>
                    <dd>∞ childhood memories</dd>
                  </div>
                  <div>
                    <dt>Issues</dt>
                    <dd class="npm-issues">0 open · forever</dd>
                  </div>
                </dl>
              </div>
              <div class="npm-trust">
                ⭐ <strong>Trusted package.</strong> Installed since ${CONFIG.friendshipYear}. No vulnerabilities found in ${new Date().getFullYear() - CONFIG.friendshipYear}+ years.
              </div>
            </aside>
          </div>
        </div>
      `,
    },
    'cake-exe': {
      title: 'Cake.exe — SURPRISE!',
      icon: '🎂',
      width: '520px',
      theme: 'win-theme-pink',
      html: `
        <div class="cake-app" id="cake-container">
          <div class="cake-app__main">
            <div id="cake-wow" class="cake-wow">
              <span class="cake-wow__label">WOW!</span>
              <span class="cake-wow__emoji">🎉✨</span>
            </div>
            <p class="cake-wow__sub">Hey ${CONFIG.friendFirstName} — surprise time!</p>
            <div class="cake-app__photo-wrap">
              ${photoImg('cake-app__photo', 'Birthday boy ' + CONFIG.friendFirstName)}
              <span class="cake-app__photo-badge">👑</span>
            </div>
            <p class="cake-app__cmd">cake.exe --birthday-mode</p>
            <div class="cake-visual" id="cake-visual">
              <div class="cake-candles" id="candles">
                ${[1, 2, 3, 4, 5].map(() => '<div class="cake-candle"><div class="candle-flame">🔥</div><div class="candle-stick"></div></div>').join('')}
              </div>
              <div class="cake-layer-main"></div>
              <div class="cake-layer-bottom"></div>
            </div>
            <p class="cake-app__wish">🕯️ Make a wish, ${CONFIG.friendFirstName}!</p>
          </div>
          <div class="cake-app__footer">
            <p id="cake-status" class="cake-app__status">5 candles lit · tap below</p>
            <div class="cake-app__actions">
              <button type="button" id="blow-candles" class="cake-btn cake-btn--blow">🌬️ Blow Candles</button>
              <button type="button" id="cake-close-btn" class="cake-btn cake-btn--close">✕ Close</button>
            </div>
          </div>
        </div>
      `,
    },
  };
  return apps[appId];
}

// ═══════════════════════════════════════════════════════════════
//  Git Life — Contribution Graph
// ═══════════════════════════════════════════════════════════════
function initGitLife() {
  const graph = document.getElementById('contrib-graph');
  const log = document.getElementById('commit-log');
  if (!graph || !log) return;

  // 52 weeks × 7 days grid
  const weeks = 52;
  const days = 7;
  let html = '<div class="contrib-grid">';

  for (let w = 0; w < weeks; w++) {
    html += '<div class="contrib-week">';
    for (let d = 0; d < days; d++) {
      const rand = Math.random();
      let level = 0;
      if (rand > 0.55) level = 1;
      if (rand > 0.75) level = 2;
      if (rand > 0.88) level = 3;
      if (rand > 0.95) level = 4;
      // Highlight milestone weeks
      if (w % 13 === 0 && d === 3) level = 4;
      html += `<div class="contrib-cell contrib-level-${level}" title="${rand > 0.5 ? 'Life activity' : 'Quiet day'}"></div>`;
    }
    html += '</div>';
  }
  html += '</div>';
  graph.innerHTML = html;

  // Commit log
  LIFE_COMMITS.forEach((c, i) => {
    const row = document.createElement('div');
    row.className = 'commit-row';
    row.style.animationDelay = `${i * 0.08}s`;
    row.innerHTML = `
      <span class="commit-hash">${c.hash}</span>
      <span class="commit-label">git commit -m</span>
      <span class="commit-msg">"${c.msg}"</span>
      <span class="commit-date">${c.date}</span>
    `;
    log.appendChild(row);
  });
}

// ═══════════════════════════════════════════════════════════════
//  NPM Package — fake npmjs.com page
// ═══════════════════════════════════════════════════════════════
function initNpmPackage() {
  const depsList = document.getElementById('npm-deps-list');
  const versionsList = document.getElementById('npm-versions-list');
  const downloadsEl = document.getElementById('npm-downloads');
  const copyBtn = document.getElementById('npm-copy-btn');
  const installCmd = document.getElementById('npm-install-cmd');

  if (!depsList || !versionsList) return;

  NPM_DEPENDENCIES.forEach((dep) => {
    const li = document.createElement('li');
    li.className = 'npm-dep-item';
    li.innerHTML = `
      <a href="#" onclick="return false">${dep.name}</a>
      <span class="npm-dep-range">${dep.range}</span>
      <span class="npm-dep-desc">${dep.desc}</span>
    `;
    depsList.appendChild(li);
  });

  getNpmVersions().forEach((v, i) => {
    const row = document.createElement('div');
    row.className = 'npm-version-row';
    row.style.animationDelay = `${i * 0.06}s`;
    row.innerHTML = `
      <div class="npm-version-tags">
        <span class="npm-version-num">v${v.version}</span>
        ${v.latest ? '<span class="npm-badge-latest">latest</span>' : ''}
        <span class="npm-version-age">age ${v.age}</span>
      </div>
      <div class="npm-version-title">${v.title}</div>
      <div class="npm-version-date">${v.date}</div>
    `;
    versionsList.appendChild(row);
  });

  if (downloadsEl) {
    const target = NPM_PACKAGE.weeklyDownloads;
    let current = 0;
    const step = Math.ceil(target / 40);
    const timer = setInterval(() => {
      current = Math.min(current + step, target);
      downloadsEl.textContent = current.toLocaleString();
      if (current >= target) clearInterval(timer);
    }, 30);
  }

  if (copyBtn && installCmd) {
    copyBtn.addEventListener('click', async () => {
      const text = installCmd.textContent;
      try {
        await navigator.clipboard.writeText(text);
        copyBtn.textContent = 'Copied!';
        setTimeout(() => { copyBtn.textContent = 'Copy'; }, 2000);
      } catch {
        copyBtn.textContent = 'Copied!';
        setTimeout(() => { copyBtn.textContent = 'Copy'; }, 2000);
      }
    });
  }
}

// ═══════════════════════════════════════════════════════════════
//  Memory Gallery
// ═══════════════════════════════════════════════════════════════
function initMemoryGallery() {
  const grid = document.getElementById('memory-grid');
  if (!grid) return;
  MEMORIES.forEach((m, i) => {
    const card = document.createElement('div');
    card.className = 'memory-card' + (m.photo ? ' memory-card--photo' : '');
    card.style.animationDelay = `${i * 0.1}s`;
    if (m.photo) {
      card.innerHTML = `
        ${photoImg('memory-card__img', m.title)}
        <h3 class="memory-card__title">${m.title}</h3>
        <p class="memory-card__desc">${m.desc}</p>
      `;
    } else {
      card.innerHTML = `
        <div class="memory-card__emoji">${m.emoji}</div>
        <h3 class="memory-card__title">${m.title}</h3>
        <p class="memory-card__desc">${m.desc}</p>
      `;
    }
    grid.appendChild(card);
  });
}

// ═══════════════════════════════════════════════════════════════
//  Cake.exe
// ═══════════════════════════════════════════════════════════════
function initCake() {
  const btn = document.getElementById('blow-candles');
  const closeBtn = document.getElementById('cake-close-btn');
  if (!btn || btn.dataset.bound) return;
  btn.dataset.bound = '1';

  if (closeBtn && !closeBtn.dataset.bound) {
    closeBtn.dataset.bound = '1';
    closeBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      closeApp('cake-exe');
    });
  }

  btn.addEventListener('click', () => {
    const candles = document.getElementById('candles');
    const status = document.getElementById('cake-status');
    if (candles) candles.classList.add('candle-blown');
    if (status) status.textContent = 'Status: wish granted ✓ · Close window (✕) or wait for wishes...';
    btn.textContent = '🎉 Wishes come true!';
    btn.disabled = true;
    cakeCandlesBlown = true;

    startConfetti();

    setTimeout(() => {
      if (!birthdayFlowComplete) {
        showBirthdayWishesOverlay();
      }
    }, 1200);
  });
}

// ═══════════════════════════════════════════════════════════════
//  Confetti (vanilla JS canvas)
// ═══════════════════════════════════════════════════════════════
let confettiParticles = [];
let confettiAnimating = false;

function startConfetti() {
  const canvas = document.getElementById('confetti-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const colors = ['#ff6b6b', '#ffd93d', '#6bcb77', '#4d96ff', '#ff85a2', '#c084fc'];
  confettiParticles = Array.from({ length: 180 }, () => ({
    x: Math.random() * canvas.width,
    y: -20 - Math.random() * canvas.height * 0.5,
    w: 6 + Math.random() * 6,
    h: 4 + Math.random() * 4,
    color: colors[Math.floor(Math.random() * colors.length)],
    vx: (Math.random() - 0.5) * 4,
    vy: 2 + Math.random() * 5,
    rot: Math.random() * 360,
    rotV: (Math.random() - 0.5) * 12,
  }));

  if (!confettiAnimating) {
    confettiAnimating = true;
    animateConfetti(ctx, canvas);
  }
}

function animateConfetti(ctx, canvas) {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  confettiParticles = confettiParticles.filter((p) => p.y < canvas.height + 30);

  confettiParticles.forEach((p) => {
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.06;
    p.rot += p.rotV;
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate((p.rot * Math.PI) / 180);
    ctx.fillStyle = p.color;
    ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
    ctx.restore();
  });

  if (confettiParticles.length > 0) {
    requestAnimationFrame(() => animateConfetti(ctx, canvas));
  } else {
    confettiAnimating = false;
  }
}

// ═══════════════════════════════════════════════════════════════
//  Code rain background
// ═══════════════════════════════════════════════════════════════
function generateCodeRain() {
  const el = document.getElementById('code-rain');
  const snippets = ['const joy = true;', 'if (friend) hug();', 'model.fit(epochs=999);', 'Sidechiks.assemble();', 'git push origin life;', 'npm install cake', 'console.log("🎂");', 'export default Sagnik;'];
  let text = '';
  for (let i = 0; i < 200; i++) {
    text += snippets[Math.floor(Math.random() * snippets.length)] + '  ';
  }
  el.textContent = text.repeat(20);
}

// ═══════════════════════════════════════════════════════════════
//  Clock
// ═══════════════════════════════════════════════════════════════
function updateClock() {
  const el = document.getElementById('clock');
  if (!el) return;
  const now = new Date();
  el.textContent = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}
setInterval(updateClock, 1000);
updateClock();

// Desktop icon clicks (delegated — works after boot shows desktop)
let desktopIconsReady = false;

function initDesktopIcons() {
  if (desktopIconsReady) return;
  desktopIconsReady = true;

  document.removeEventListener('keydown', onBootKeydown);

  const desktop = document.getElementById('desktop');
  if (!desktop) return;

  desktop.addEventListener('click', (e) => {
    const icon = e.target.closest('.desktop-icon');
    if (!icon?.dataset.app) return;
    e.preventDefault();
    e.stopPropagation();
    openApp(icon.dataset.app);
  });
}

// ═══════════════════════════════════════════════════════════════
//  Utils
// ═══════════════════════════════════════════════════════════════
function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

let resizeTimer;
window.addEventListener('resize', () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(relayoutOpenWindows, 150);
});

window.addEventListener('orientationchange', () => {
  setTimeout(relayoutOpenWindows, 200);
});

// Start boot!
runBootSequence();
