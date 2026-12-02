"use strict";

const $ = id => document.getElementById(id);
const money = v => v.toLocaleString("ko-KR") + "원";
const serial = id => String(id).padStart(3, "0");
const art = (type, n) => "assets/art/" + type + "-" + n + ".webp";
const icons = {
  store: "M3 9l2-5h14l2 5v2a3 3 0 0 1-5 2 3 3 0 0 1-4 0 3 3 0 0 1-4 0 3 3 0 0 1-5-2z M5 14v6h14v-6 M10 20v-5h4v5",
  upgrade: "M4 20V12h3v8z M10 20V8h3v12z M16 20V4h3v16z",
  book: "M12 6C9 4 6 4 3 5v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1z M12 6v14",
  sound: "M3 9h4l5-4v14l-5-4H3z M15 8q4 4 0 8 M18 5q7 7 0 14",
  muted: "M3 9h4l5-4v14l-5-4H3z M16 9l5 6 M21 9l-5 6",
  gear: "M10 3h4l1 3 3-1 2 3-2 3 2 2-1 4-4 0-1 3h-4l-1-3-3 0-2-3 2-3-2-3 2-3 3 1z M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0z",
  moon: "M19 15A8 8 0 0 1 9 4a8.5 8.5 0 1 0 10 11z M17 3v4m-2-2h4",
  sun: "M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0z M12 2v2m0 16v2M2 12h2m16 0h2M5 5l2 2m10 10 2 2M5 19l2-2M17 7l-2-2",
  sunrise: "M2 16h20M5 20h14M7 16a5 5 0 0 1 10 0M12 9V2m-3 3 3-3 3 3M3 10l2 1m14 0 2-1",
  sunset: "M2 16h20M5 20h14M7 16a5 5 0 0 1 10 0M12 2v7m-3-3 3 3 3-3M3 10l2 1m14 0 2-1",
  ticket: "M4 5h16v5a2 2 0 0 0 0 4v5H4v-5a2 2 0 0 0 0-4z M14 6v2m0 3v2m0 3v2",
  coin: "M19 12a7 7 0 1 1-14 0 7 7 0 0 1 14 0z M10 9h4v6h-4z",
  people: "M14 8a3 3 0 1 1-6 0 3 3 0 0 1 6 0z M4 20v-2a6 6 0 0 1 12 0v2z M17 5a3 3 0 0 1 0 6m1 3q3 1 3 5",
  star: "M12 3l2.7 5.8 6.3.8-4.6 4.5 1.1 6.4-5.5-3.1-5.5 3.1 1.1-6.4L3 9.6l6.3-.8z",
  trophy: "M7 3h10v7a5 5 0 0 1-10 0z M7 5H3v2a4 4 0 0 0 4 4 M17 5h4v2a4 4 0 0 1-4 4 M12 15v5m-4 1h8",
  target: "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0z M12 12h.01",
  pan: "M3 10h13v3a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5z M16 11l5-5 M6 6q-2-2 0-4m4 4q-2-2 0-4",
  chevron: "M9 5l7 7-7 7", clock: "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z M12 7v6h4",
  close: "M5 5l14 14M19 5L5 19", check: "M4 12l5 5L20 6", menu: "M5 3v7m3-7v7m3-7v7M5 8v1a3 3 0 0 0 6 0 M8 12v9 M19 3q-5 3-4 10h4m0-10v18",
  fire: "M13 3q1 5 4 7l1-3q6 10-2 14H8Q1 18 5 11l3-3q-1 5 2 5 3-4 3-10z",
  leaf: "M20 4Q3 3 4 14q2 8 10 3 4-3 6-13z M5 20l10-11",
  bell: "M3 16h18 M5 14a7 7 0 0 1 14 0z M12 5V3 M3 20h18",
  timer: "M12 5a8 8 0 1 1 0 16 8 8 0 0 1 0-16z M9 2h6m-3 0v3m0 4v4l3 2",
  stove: "M3 12h18v8H3z M6 12V9h12v3 M9 6q-2-2 0-4m5 4q-2-2 0-4 M6 16h1m4 0h1",
  heart: "M12 20s-7-4.4-9-8.7C1.5 8.1 3.7 5 6.9 5c1.9 0 3.5 1 5.1 2.7C13.6 6 15.2 5 17.1 5c3.2 0 5.4 3.1 3.9 6.3C19 15.6 12 20 12 20z",
  rain: "M7 14h10a4 4 0 0 0 .5-8A5.5 5.5 0 0 0 6.8 5 3.8 3.8 0 0 0 7 14z M8 17l-1 3 M12 17l-1 3 M16 17l-1 3",
  wind: "M3 8h11a2.5 2.5 0 1 0-2.5-2.5 M3 13h15a2.5 2.5 0 1 1-2.5 2.5 M3 18h8a2 2 0 1 1-2 2",
  flag: "M5 21V4m0 1h12l-2.5 4L17 13H5",
  spark: "M12 2l2.2 6.8L21 11l-6.8 2.2L12 20l-2.2-6.8L3 11l6.8-2.2z",
  gift: "M4 11h16v9H4z M3 7h18v4H3z M12 7v13 M12 7c-2.5 0-4-1.5-4-3s2-2 4 1c2-3 4-2.5 4-1s-1.5 3-4 3z",
  lock: "M6 11h12v9H6z M9 11V8a3 3 0 0 1 6 0v3",
  crown: "M3 18h18l-2-10-4.5 4L12 6l-2.5 6L5 8z",
  box: "M4 8l8-4 8 4v8l-8 4-8-4z M4 8l8 4 8-4 M12 12v8",
  tray: "M3 14h18l-2 4H5z M6 14a6 6 0 0 1 12 0 M12 6v2"
};
const propSvgs = {
  "sticky-notes": '<svg viewBox="0 0 28 18"><rect x="1" y="2" width="8" height="8" rx="1" fill="#ffe082" stroke="#70512a" stroke-width="1"/><rect x="10" y="1" width="8" height="8" rx="1" fill="#ffb8c9" stroke="#733949" stroke-width="1"/><rect x="19" y="3" width="8" height="8" rx="1" fill="#a8e6cf" stroke="#2f6653" stroke-width="1"/><rect x="5" y="9" width="8" height="8" rx="1" fill="#ffd29d" stroke="#734d2c" stroke-width="1"/></svg>',
  "flower-pot": '<svg viewBox="0 0 24 28"><path d="M6 16h12l-2 10H8z" fill="#c96b4b" stroke="#4d261a" stroke-width="1.3"/><rect x="5" y="14" width="14" height="3" rx="1" fill="#df825d" stroke="#4d261a" stroke-width="1.2"/><path d="M12 14V7M12 12l-4-3M12 11l4-3" stroke="#5fa363" stroke-width="1.8" stroke-linecap="round"/><circle cx="12" cy="5.5" r="3" fill="#ff9eb5"/><circle cx="7.5" cy="8.5" r="2.5" fill="#ffd873"/><circle cx="16.5" cy="8" r="2.5" fill="#ffb8d1"/><circle cx="12" cy="5.5" r="1.1" fill="#fff2b2"/></svg>',
  "lucky-cat": '<svg viewBox="0 0 24 28"><path d="M6 25c0-6 1-11 6-11s6 5 6 11z" fill="#fff5e0" stroke="#4f3728" stroke-width="1.3"/><circle cx="12" cy="10" r="5.5" fill="#fff5e0" stroke="#4f3728" stroke-width="1.3"/><path d="M7.5 7l-1-4 3.5 2M16.5 7l1-4-3.5 2" fill="#f7b7a3" stroke="#4f3728" stroke-width="1.1"/><circle cx="10" cy="10" r=".9" fill="#3a251d"/><circle cx="14" cy="10" r=".9" fill="#3a251d"/><rect x="8.5" y="15" width="7" height="2.4" rx="1" fill="#d94e4e"/><circle cx="12" cy="18.2" r="2.2" fill="#ffd15c" stroke="#7c5218" stroke-width=".9"/><path d="M17 13c2-2 2.5-4.5 1.5-6" stroke="#fff5e0" stroke-width="2.6" stroke-linecap="round"/></svg>',
  "photo-frame": '<svg viewBox="0 0 24 26"><rect x="2" y="2" width="20" height="22" rx="2" fill="#fff4df" stroke="#5a4332" stroke-width="1.4"/><rect x="4.5" y="4.5" width="15" height="13" fill="#2c314b"/><circle cx="15" cy="8.5" r="2" fill="#ffe29a"/><path d="M4.5 17.5l4.5-4.5 3.5 3 2.5-2 4.5 3.5z" fill="#6d4f49"/><rect x="6" y="20" width="12" height="1.5" rx=".7" fill="#c7b095"/></svg>',
  "cookie-jar": '<svg viewBox="0 0 24 26"><rect x="5" y="7" width="14" height="16" rx="4" fill="#d7eef2cc" stroke="#5b6f7a" stroke-width="1.3"/><rect x="7" y="4" width="10" height="3.5" rx="1.2" fill="#b86b42" stroke="#4f2d1b" stroke-width="1.1"/><circle cx="10" cy="18" r="2.7" fill="#d99a59"/><circle cx="14.5" cy="18.5" r="2.6" fill="#c88344"/><circle cx="12" cy="14" r="2.7" fill="#e2a866"/><circle cx="11.5" cy="13.5" r=".6" fill="#4f2c1b"/><circle cx="13" cy="14.6" r=".6" fill="#4f2c1b"/><circle cx="9.6" cy="17.8" r=".6" fill="#4f2c1b"/></svg>',
  "mini-books": '<svg viewBox="0 0 26 20"><rect x="2" y="13" width="22" height="5" rx="1" fill="#4c7a6b" stroke="#223b34" stroke-width="1.1"/><rect x="4" y="8" width="19" height="5" rx="1" fill="#c75d4f" stroke="#4f221d" stroke-width="1.1"/><rect x="3" y="3" width="17" height="5" rx="1" fill="#e2b45d" stroke="#5e441c" stroke-width="1.1"/><path d="M6 15.5h8M7 10.5h7M6 5.5h6" stroke="#fff3d6" stroke-width="1.1" stroke-linecap="round"/></svg>',
  "porcelain-vase": '<svg viewBox="0 0 22 28"><path d="M8 6h6l-1 4c3 2.5 4.5 6 3 11-.8 2.5-2.5 4-5 4s-4.2-1.5-5-4c-1.5-5 0-8.5 3-11z" fill="#8bc9be" stroke="#315e57" stroke-width="1.3"/><path d="M7.5 6c0-1.5 7-1.5 7 0" fill="#a8ded4" stroke="#315e57" stroke-width="1.1"/><path d="M11 6V2M11 4l3-2" stroke="#6f4d36" stroke-width="1.2" stroke-linecap="round"/><circle cx="14.5" cy="2" r="1.3" fill="#ffd9e3"/></svg>',
  "golden-emblem": '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9.5" fill="#f7c85c" stroke="#6b4413" stroke-width="1.6"/><circle cx="12" cy="12" r="6.8" fill="none" stroke="#fff2b5" stroke-width="1.1"/><path d="M12 6.8l1.6 3.5 3.8.5-2.8 2.6.7 3.8-3.3-1.8-3.3 1.8.7-3.8-2.8-2.6 3.8-.5z" fill="#fff6cc" stroke="#8a5917" stroke-width=".8"/></svg>'
};

function icon(key) {
  return '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="' + (icons[key] || icons.star) + '"/></svg>';
}
function load() {
  try { return restore(JSON.parse(localStorage.getItem(storageKey))); } catch { return fresh(); }
}
let game = load(), page = "play", noticeTimeout, audio;
let adPending = false;
let lastFrame = performance.now(), lastSave = lastFrame, running = !document.hidden;
const bgm = $("bgm");
bgm.volume = .65;
let musicActivated = false;
const markup = new WeakMap();
function paint(el, html) {
  if (markup.get(el) !== html) { el.innerHTML = html; markup.set(el, html); }
}
function positionNotice() {
  const notice = $("notice");
  if (!notice.classList.contains("visible")) return;
  notice.classList.toggle("in-play", page === "play");
  if (page !== "play") return;
  const main = document.querySelector("main").getBoundingClientRect();
  const queue = document.querySelector(".queue-panel").getBoundingClientRect();
  const storefrontBottom = document.querySelector("#play .storefront").getBoundingClientRect().bottom;
  const top = Math.max(0, main.top, storefrontBottom) + 8;
  const bottom = Math.min(innerHeight, main.bottom) - 8;

  notice.style.setProperty("--notice-left", queue.left + queue.width / 2 + "px");
  notice.style.setProperty("--notice-width", queue.width - 16 + "px");
  const height = notice.offsetHeight;
  const queueTop = Math.max(top, queue.top + 8);
  const queueBottom = Math.min(bottom, queue.bottom - 8);
  const y = queueBottom - queueTop >= height ? (queueTop + queueBottom - height) / 2 : top;
  notice.style.setProperty("--notice-top", y + "px");
  notice.classList.toggle("offscreen", y + height > bottom);
}
function notify(message, variant = "") {
  const notice = $("notice");
  notice.textContent = message;
  notice.dataset.variant = variant;
  notice.classList.add("visible");
  positionNotice();
  clearTimeout(noticeTimeout);
  noticeTimeout = setTimeout(() => $("notice").classList.remove("visible"), 2800);
}
function save() {
  try { localStorage.setItem(storageKey, JSON.stringify(game)); }
  catch { notify("진행 상황을 저장할 수 없어요."); }
  lastSave = performance.now();
}
function updateMusic() {
  if (!game.music || document.hidden) bgm.pause();
  else if (musicActivated && bgm.paused) bgm.play().catch(() => {});
}
function haptic(kind = "tap") {
  if (!game.haptics) return;
  try {
    if (window.AndroidHaptics?.vibrate) {
      window.AndroidHaptics.vibrate(kind);
      return;
    }
    if (navigator.vibrate) {
      const patterns = {
        tap: 14,
        "timing-hit": [18, 28, 28],
        serve: 26,
        fever: [22, 32, 30, 32, 48],
        celebrate: [22, 32, 30, 32, 48],
        "rank-up": [22, 32, 30, 32, 48],
        burnt: [48, 36, 56],
        error: [40, 30, 40],
        event: [26, 44, 42],
        upgrade: [16, 26, 26]
      };
      navigator.vibrate(patterns[kind] || 14);
    }
  } catch {}
}
function playNotes(notes) {
  if (!game.sound) return;
  try {
    audio ||= new (window.AudioContext || window.webkitAudioContext)();
    audio.resume().catch(() => {});
    const now = audio.currentTime;
    for (const [hz, offset, dur, type = "sine", vol = .1, glide = null] of notes) {
      const osc = audio.createOscillator();
      const gain = audio.createGain();
      const t = now + offset;
      osc.type = type;
      osc.frequency.setValueAtTime(hz, t);
      if (glide) osc.frequency.exponentialRampToValueAtTime(glide, t + dur);
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(vol, t + Math.min(0.015, dur * 0.25));
      gain.gain.exponentialRampToValueAtTime(0.0008, t + dur);
      osc.connect(gain);
      gain.connect(audio.destination);
      osc.start(t);
      osc.stop(t + dur + 0.02);
    }
  } catch {}
}
function sfx(kind) {
  const patterns = {
    place: [[360, 0, .08, "triangle", .09], [480, .055, .1, "triangle", .09]],
    step: [[440, 0, .08, "sine", .09], [554, .05, .09, "sine", .08]],
    prepared: [[660, 0, .09, "sine", .08], [880, .065, .13, "sine", .09]],
    "timing-hit": [[784, 0, .09, "triangle", .1], [988, .055, .09, "triangle", .1], [1318, .11, .16, "triangle", .11]],
    "timing-miss": [[270, 0, .1, "triangle", .09], [200, .07, .14, "triangle", .08]],
    topping: [[880, 0, .07, "sine", .09], [1175, .05, .08, "triangle", .1], [1568, .1, .14, "sine", .1]],
    plate: [[523, 0, .07, "triangle", .08], [784, .05, .1, "sine", .09]],
    serve: [[587, 0, .08, "triangle", .1], [880, .05, .1, "triangle", .1], [1175, .11, .18, "sine", .1]],
    fever: [[523, 0, .09, "triangle", .1], [659, .06, .09, "triangle", .1], [784, .12, .09, "triangle", .1], [1046, .18, .22, "triangle", .12]],
    burnt: [[195, 0, .16, "sawtooth", .07, 130], [140, .12, .22, "sawtooth", .06, 95]],
    arrival: [[1046, 0, .09, "sine", .05], [1318, .07, .14, "sine", .05]],
    event: [[587, 0, .08, "triangle", .1], [784, .07, .08, "triangle", .1], [988, .14, .16, "triangle", .11]],
    upgrade: [[523, 0, .08, "triangle", .09], [659, .06, .09, "triangle", .09], [784, .12, .16, "triangle", .1]],
    celebrate: [[523, 0, .09, "triangle", .09], [659, .07, .09, "triangle", .09], [784, .14, .1, "triangle", .1], [1046, .21, .24, "sine", .11]],
    "rank-up": [[659, 0, .09, "sine", .09], [880, .07, .1, "sine", .09], [1175, .14, .2, "triangle", .1]],
    "staff-auto": [[523, 0, .07, "sine", .06], [659, .055, .09, "sine", .06]],
    error: [[230, 0, .1, "triangle", .08, 185]]
  };
  playNotes(patterns[kind] || [[560, 0, .12, "sine", .09]]);
}
function spawnFloat(text, variant = "gold", x = 42, y = 44, delay = 0) {
  const host = $("float-layer");
  if (!host || page !== "play") return;
  const el = document.createElement("span");
  el.className = "float-pop " + variant;
  el.textContent = text;
  el.style.left = x + "%";
  el.style.top = y + "%";
  if (delay) el.style.animationDelay = delay + "ms";
  host.append(el);
  const cleanup = () => el.remove();
  el.addEventListener("animationend", cleanup, { once: true });
  setTimeout(cleanup, 1700 + delay);
}
function stoveAnchorX(slot) {
  return game.stoveLevels.length === 2 ? (slot === 0 ? 73 : 84) : 78;
}
const dish = (index, cls = "") => '<img class="' + cls + '" src="' + art("dish", index) + '" alt="">';
const portrait = q => '<span class="portrait guest-' + q.guest + '"><img src="' + art("guest", q.guest) + '" alt=""></span>';
const temperament = q => '<span class="temper ' + q.temper + '">' + icon({ hasty: "fire", easy: "leaf", regular: "clock" }[q.temper]) + tempers[q.temper].name + '</span>';
const meter = q => '<div class="meter" data-meter="' + q.id + '"><span></span></div>';
const timer = q => '<span class="remaining" data-time="' + q.id + '"></span>';
const shortTime = ms => { const sec = Math.ceil(Math.max(0, ms) / 1000); return Math.floor(sec / 60) + ":" + String(sec % 60).padStart(2, "0"); };

function drawDecor(host, choice) {
  const title = achievements.find(a => a.id === choice.title);
  const validProps = new Set(unlockedProps(game).map(p => p.id));
  const props = (choice.props || []).filter(id => validProps.has(id));
  host.dataset.awning = choice.awning;
  host.dataset.sign = choice.sign;
  host.dataset.interior = game.interior;
  host.dataset.grade = game.shopGrade || 0;
  host.setAttribute("role", "img");
  host.setAttribute("aria-label", (choice.name || defaultName) + ", " + interiors[game.interior] + " 인테리어, " +
    shopStyles.awning.find(item => item.id === choice.awning).name + " 차양, " +
    shopStyles.sign.find(item => item.id === choice.sign).name + " 간판" + (title ? ", 칭호 " + title.title : ""));
  const propHtml = props.map(id => {
    const info = shopProps.find(p => p.id === id);
    return info && propSvgs[id] ? '<span class="shop-prop prop-' + id + '" title="' + info.name + '">' + propSvgs[id] + '</span>' : '';
  }).join("");
  paint(host, (choice.awning === "red" ? "" : '<span class="awning-fabric"></span>') +
    '<span class="shop-lettering"><i>✦</i><b></b><i>✦</i></span>' +
    (game.interior ? '<span class="counter-finish"></span><span class="kitchen-wall"></span>' : '') +
    propHtml +
    (title ? '<span class="shop-plaque">' + icon("trophy") + title.title + '</span>' : ""));
  host.querySelector(".shop-lettering b").textContent = choice.name;
}
const storefrontArt = part => "assets/art/" + part.image + ".webp";

const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
let ownerStation = -1, ownerDestination = null, ownerWalk = null;
reducedMotion.addEventListener("change", () => {
  if (reducedMotion.matches && ownerWalk) ownerWalk.finish();
});
function renderOwner() {
  const owner = $("shop-owner");
  const busy = k => k && !k.burnt && k.finish != null;
  let slot = game.stations.findIndex(busy);
  if (busy(game.stations[ownerStation])) slot = ownerStation;
  if (slot < 0) {
    const unfinished = k => {
      if (!k || k.burnt) return false;
      const m = stationMenu(game, k);
      return m !== null && k.step < menus[m].steps.length;
    };
    slot = unfinished(game.stations[ownerStation]) ? ownerStation : game.stations.findIndex(unfinished);
  }
  if (game.closed) slot = -1;
  const stirring = busy(game.stations[slot]);
  owner.dataset.action = stirring ? "cook" : "rest";
  const atBoard = slot >= 0 && stationMenu(game, game.stations[slot]) === 0;
  owner.setAttribute("aria-label", slot < 0 ? "주문을 기다리는 사장님" :
    (atBoard ? "김밥 조리대에서 " : (slot + 1) + "번 화구에서 ") + (stirring ? "요리하는 사장님" : "다음 조리 단계를 기다리는 사장님"));
  ownerStation = slot;
  const target = slot < 0 ? "var(--owner-home)" : "calc(var(" + (atBoard ? "--prep-board" : "--burner-" + (slot + 1)) + ") - 3.6%)";
  if (target === ownerDestination) return;

  const worldWidth = owner.offsetParent.clientWidth;
  const from = parseFloat(getComputedStyle(owner).left) * 100 / worldWidth;
  const firstRender = ownerDestination === null;
  ownerDestination = target;
  ownerWalk?.cancel();
  ownerWalk = null;
  delete owner.dataset.walk;
  owner.style.left = target;
  if (firstRender || game.closed || !worldWidth || reducedMotion.matches) return;
  const distance = parseFloat(getComputedStyle(owner).left) * 100 / worldWidth - from;
  if (Math.abs(distance) < .4) return;
  owner.dataset.walk = distance < 0 ? "left" : "right";
  ownerWalk = owner.animate([{ left: from + "%" }, { left: target }], {
    duration: Math.min(1050, 300 + Math.abs(distance) * 31), easing: "cubic-bezier(.38,.04,.28,1)"
  });
  ownerWalk.onfinish = () => { delete owner.dataset.walk; ownerWalk = null; };
  if (!running) ownerWalk.pause();
}

function renderScene() {
  drawDecor($("shop-decor"), game.decor);
  const host = $("patrons");
  for (const el of Array.from(host.children))
    if (!game.queue.some(q => q.id === +el.dataset.id)) el.remove();
  game.queue.forEach((q, i) => {
    let el = host.querySelector('[data-id="' + q.id + '"]');
    if (!el) {
      el = document.createElement("div"); el.className = "patron"; el.dataset.id = q.id;
      el.innerHTML = '<div class="person"><span class="bubble"></span><img class="sprite" src="' + art("guest", q.guest) + '" alt=""></div>';
      host.append(el);
    }
    el.style.setProperty("--place", i);
    el.classList.toggle("first", i === 0);
    el.classList.toggle("special", !!q.special);
    el.classList.toggle("vip", !!q.vip);
    el.classList.toggle("bulk", !!q.bulk);
    const fav = guestProfiles[q.guest].favorite === q.menu;
    const dishLabel = q.set ? q.set.name : menus[q.menu].name;
    const prefix = q.vip ? "맛집 블로거 · " : q.bulk ? "단체 주문 · " : q.special ? "특별 손님 · " : "";
    el.title = (i + 1) + "번째 · " + prefix + guests[q.guest] + " · " + dishLabel + (fav ? " (최애)" : "");
    el.setAttribute("role", "img"); el.setAttribute("aria-label", el.title);
    const bubble = el.querySelector(".bubble");
    bubble.classList.toggle("set-bubble", i === 0 && !!q.set);
    paint(bubble, i === 0
      ? (q.set ? dish(q.menu) + dish(q.set.sideMenu) : dish(q.menu))
      : (q.vip ? "★" : q.bulk ? "×2" : String(i + 1)));
  });
  const stationMenus = game.stations.map(k => k ? stationMenu(game, k) : undefined);
  const board = stationMenus.some(m => m === 0) ? '<img class="prep-board" src="assets/art/board.webp" alt="김밥을 마는 도마">' : '';
  paint($("equipment"), board + game.stations.map((k, slot) => {
    const menu = stationMenus[slot];
    const vessel = menu === undefined || menu === 0 ? "" : [1, 2, 3, 5].includes(menu) ? "pot" : "pan";
    const heat = vessel && (k.burnt ? ' smoking' : k.finish != null ? ' cooking' : '');
    return '<div class="stove' + heat + '"><img src="' + art("stove", game.stoveLevels[slot]) + '" alt="' +
      (slot + 1) + '번 조리대 · ' + equipment[game.stoveLevels[slot]] + '">' +
      (vessel ? '<img class="cookware" src="assets/art/' + vessel + '.webp" alt="">' : '') + '</div>';
  }).join(""));
  const scene = $("scene");
  scene.dataset.stoves = game.stoveLevels.length;
  scene.dataset.weather = isNightMarket(game) ? "clear" : game.weather;
  scene.dataset.fever = isFever(game) ? "true" : "false";
  scene.dataset.mode = isNightMarket(game) ? "night-market" : "main";
  scene.dataset.rush = isRush(game) ? "true" : "false";
  scene.dataset.viral = isViral(game) ? "true" : "false";
  $("nm-exit").hidden = !isNightMarket(game);
  renderOwner();
  $("staff-sprite").hidden = !game.staff || game.closed;
}

function showGuestReaction(ticket, stars) {
  const patron = $("patrons").querySelector('[data-id="' + ticket + '"]');
  if (!patron) return;
  const happy = stars >= 4;
  const label = (happy ? "만족" : "실망") + " · " + stars + "점";
  patron.classList.remove("first");
  patron.classList.add("leaving");
  patron.dataset.mood = happy ? "happy" : "sad";
  patron.setAttribute("aria-label", label);
  const bubble = patron.querySelector(".bubble");
  bubble.classList.remove("set-bubble");
  bubble.textContent = happy ? "😊" : "😞";
  bubble.title = label;
  $("departures").append(patron);
  patron.addEventListener("animationend", event => {
    if (event.animationName === "guest-exit") patron.remove();
  });
}

function orderTags(q) {
  const tags = [];
  if (q.vip) tags.push('<span class="order-tag vip-tag">' + icon("crown") + '블로거 ★4.5↑ 입소문</span>');
  if (q.bulk) tags.push('<span class="order-tag bulk-tag">' + icon("box") + '단체 ×2배</span>');
  if (q.set) tags.push('<span class="order-tag set-tag">' + icon("tray") + '세트 +' + money(q.set.bonus) + '</span>');
  if (q.topping) tags.push('<span class="order-tag topping-tag">' + icon("spark") + q.topping.name + ' +' + money(q.topping.bonus) + '</span>');
  const rank = guestRank(game.records.guestAffinity[q.guest] || 0);
  if (rank.level >= 1) tags.push('<span class="order-tag rank-tag">' + rank.name + '</span>');
  const fav = guestProfiles[q.guest].favorite === q.menu || (q.set && guestProfiles[q.guest].favorite === q.set.sideMenu);
  if (fav) tags.push('<span class="order-tag fav-tag">' + icon("heart") + '최애</span>');
  if (!isNightMarket(game) && (game.featuredMenu === q.menu || (q.set && game.featuredMenu === q.set.sideMenu))) {
    tags.push('<span class="order-tag feat-tag">추천</span>');
  }
  if (!isNightMarket(game) && (weathers[game.weather]?.menus.includes(q.menu) || (q.set && weathers[game.weather]?.menus.includes(q.set.sideMenu)))) {
    tags.push('<span class="order-tag weather-tag">인기</span>');
  }
  return tags.length ? '<div class="order-tags">' + tags.join("") + '</div>' : '';
}

function setProgressHtml(q) {
  if (!q.set) return '';
  const r = setOrderReadiness(game, q);
  const pill = (done, cooking, menuIdx) => '<span class="set-pill' + (done ? ' done' : cooking ? ' cooking' : '') + '">' +
    (done ? '✓ ' : cooking ? '🔥 ' : '· ') + menus[menuIdx].name + '</span>';
  return '<div class="set-progress">' +
    pill(r.mainReady, !!r.mainSt && !r.mainReady, q.menu) +
    pill(r.sideReady, !!r.sideSt && !r.sideReady, q.set.sideMenu) + '</div>';
}

function orderDisplayPrice(q) {
  if (q.set) return salePrice(game, q.menu) + salePrice(game, q.set.sideMenu) + q.set.bonus;
  return salePrice(game, q.menu) * (q.bulk ? 2 : 1) + (q.topping ? q.topping.bonus : 0);
}

function renderQueue() {
  const head = game.queue[0];
  $("queue-count").textContent = game.queue.length + " / " + capacity + "명";
  if (head) {
    const cls = head.vip ? ' vip-ticket' : head.bulk ? ' bulk-ticket' : head.set ? ' set-ticket' : head.special ? ' special-ticket' : '';
    const leadIcon = head.vip ? "crown" : head.bulk ? "box" : head.set ? "tray" : head.special ? "star" : "ticket";
    const leadLabel = head.vip ? "맛집 블로거" : head.bulk ? "단체 포장 주문" : head.set ? head.set.name : head.special ? "특별 손님" : "첫 주문";
    const dishHeading = head.set ? head.set.name : menus[head.menu].name;
    paint($("current-order"), '<div class="ticket' + cls + '"><div class="ticket-top"><span class="first-label">' + icon(leadIcon) +
      leadLabel + '</span><span class="order-id">NO. ' + serial(head.id) + '</span></div><div class="ticket-main">' + portrait(head) +
      '<div class="customer"><small>' + guests[head.guest] + '</small><h3>' + dishHeading + '</h3>' +
      (head.set ? setProgressHtml(head) : '') + orderTags(head) + '</div>' +
      '<b class="ticket-price">' + money(orderDisplayPrice(head)) + '</b></div><div class="patience-line">' + temperament(head) +
      '<span class="deadline">' + icon("timer") + '남은 시간 ' + timer(head) + '</span></div>' + meter(head) + '</div>');
  } else {
    paint($("current-order"), '<div class="empty-ticket">' + icon(game.closed ? "moon" : "store") +
      '<b>' + (game.closed ? (isNightMarket(game) ? "야시장 챌린지 종료!" : "오늘 영업을 마쳤어요") : "다음 손님을 기다리는 중") + '</b></div>');
  }
  paint($("waiting"), Array.from({ length: capacity - 1 }, (_, i) => {
    const q = game.queue[i + 1], rank = '<span class="rank">' + String(i + 2).padStart(2, "0") + '</span>';
    if (!q) return '<li class="waiting-order vacant" aria-hidden="true">' + rank + '<span>빈 자리</span></li>';
    const fav = guestProfiles[q.guest].favorite === q.menu ? ' ♥' : '';
    const mark = q.vip ? '👑 ' : q.bulk ? '📦 ' : q.set ? '🍽 ' : q.topping ? '✨ ' : '';
    const title = q.set ? q.set.name : menus[q.menu].name;
    const wCls = (q.special ? ' special' : '') + (q.vip ? ' vip' : '') + (q.bulk ? ' bulk' : '') + (q.set ? ' set-item' : '');
    return '<li class="waiting-order' + wCls + '">' + rank + portrait(q) +
      '<div class="queued-dish"><b>' + mark + title + fav + '</b><small>' + (q.vip ? '블로거 · ' : q.special ? '★ 특별 손님 · ' : '') + guests[q.guest] + '</small></div>' +
      '<div class="queued-time">' + temperament(q) + timer(q) + meter(q) + '</div></li>';
  }).join(""));
}

function timingButton(station, slot, menu) {
  const label = station.timingResult === "missed" ? "일반" : "노란 구간";
  const to = Math.min(100, menu.timing.from + timingWindowFor(game));
  return '<button class="step-button active timing-button" data-timing="' + station.ticket + '" data-slot="' + slot + '" ' +
    (station.timingResult ? 'disabled' : '') + ' style="--timing-from:' + menu.timing.from + '%;--timing-to:' +
    to + '%"><strong>' + menu.timing.action + '</strong><span class="timing-label">' +
    label + '</span><span class="timing-track" aria-hidden="true"></span></button>';
}

function stationMarkup(k, slot) {
  const title = (slot + 1) + "번 조리대";
  if (!k) {
    const available = pendingItems(game).length > 0;
    const autoHint = game.staff >= 3 && available ? ' · 직원 준비 중' : '';
    const tutPulse = game.tutorialStep === 0 && available && !isNightMarket(game) ? ' tutorial-pulse' : '';
    return '<button class="empty-station' + tutPulse + '" data-choose="' + slot + '" aria-label="' + title + ' 메뉴 선택" ' +
      (available ? '' : 'disabled') + '><span class="station-title">' + title + autoHint + '</span><img src="' +
      art("stove", game.stoveLevels[slot]) + '" alt=""><b>' + (available ? '메뉴 선택 ' + icon("chevron") : '주문 대기 중') + '</b></button>';
  }
  const order = game.queue.find(q => q.id === k.ticket);
  const menuIndex = stationMenu(game, k);
  const menu = menus[menuIndex];
  const step = k.step, busy = k.finish != null, ready = k.burnt || step >= menu.steps.length;
  const first = game.queue[0] === order;
  const tut = game.tutorialStep !== null && !isNightMarket(game);

  let controls = "";
  if (ready) {
    if (k.burnt) {
      const serveBtn = '<button class="primary ready" data-serve="' + order.id + '" data-slot="' + slot + '" ' + (first ? '' : 'disabled') + '>' + icon("bell") + '손님에게 건네기</button>';
      controls = '<div class="burnt-actions">' + serveBtn + '<button class="remake" data-remake="' + order.id + '" data-slot="' + slot + '">다시 조리하기</button></div>';
    } else if (order.set) {
      const readiness = setOrderReadiness(game, order);
      if (first && readiness.bothReady) {
        controls = '<button class="primary ready set-ready" data-serve="' + order.id + '" data-slot="' + slot + '">' + icon("bell") + '세트 건네기 (+' + money(order.set.bonus) + ')</button>';
      } else {
        controls = '<button class="primary ready plate-btn" data-plate="' + order.id + '" data-slot="' + slot + '">' + icon("tray") + '쟁반에 담아두기</button>';
      }
    } else if (order.topping && !k.topped) {
      controls = '<div class="topping-actions"><button class="topping-btn" data-topping="' + order.id + '" data-slot="' + slot + '">' +
        icon("spark") + '<span>' + order.topping.name + '</span><b>+' + money(order.topping.bonus) + '</b></button>' +
        '<button class="primary ready" data-serve="' + order.id + '" data-slot="' + slot + '" ' + (first ? '' : 'disabled') + '>' + icon("bell") + '바로 건네기</button></div>';
    } else {
      const pulse = tut && first ? ' tutorial-pulse' : '';
      controls = '<button class="primary ready' + pulse + '" data-serve="' + order.id + '" data-slot="' + slot + '" ' + (first ? '' : 'disabled') + '>' + icon("bell") + '손님에게 건네기</button>';
    }
  } else {
    controls = '<div class="step-controls" aria-label="조리 동작">' + menu.steps.map((name, i) => {
      if (i === step && timingProgress(game, k) !== null) return timingButton(k, slot, menu);
      const isNext = i === step && !busy;
      const pulse = tut && isNext ? ' tutorial-pulse' : '';
      return '<button class="step-button ' + (i === step ? 'active' : '') + pulse + '" data-ticket="' + order.id + '" data-slot="' + slot + '" data-step="' + i +
        '" ' + (i < step || busy ? "disabled" : "") + '><span class="step-num">' + (i < step ? icon("check") : "0" + (i + 1)) + '</span><b>' +
        name + '</b>' + (i === step ? icon(busy ? "timer" : "chevron") : "") + '</button>';
    }).join("") + '</div>';
  }

  const heat = k.burnt ? '평점 1점 · 0원' : '<span class="heat" data-heat-slot="' + slot + '">타기까지 <b></b></span>';
  const timingHit = !k.burnt && k.timingResult === "hit";
  const stageLabel = k.burnt ? "음식이 탔어요"
    : k.topped ? icon("check") + order.topping.name + " 완료!"
    : timingHit ? icon("check") + "타이밍 성공 (팁 +" + money(dishTimingTip(game, menuIndex)) + ")"
    : ready ? (order.set ? order.set.name + " 준비 완료" : "조리 완료")
    : (step + 1) + ' / ' + menu.steps.length + '단계';
  const nextStepClass = timingHit && step === 2 && !busy ? ' timing-complete' : '';
  const setBadge = order.set ? '<span class="station-tag">' + order.set.name + '</span>' : order.bulk ? '<span class="station-tag bulk">×2</span>' : '';
  return '<section class="loaded-station' + (k.burnt ? ' burnt' : '') + nextStepClass + '" aria-label="' + title + '"><div class="station-title">' + title + setBadge + '<small>NO. ' +
    serial(order.id) + '</small></div><div class="recipe"><div class="plated">' + dish(menuIndex) + '</div><div><small>' + guests[order.guest] + '</small><h3>' +
    menu.name + '</h3><span class="stage-label' + (timingHit || k.topped ? ' timing-success' : '') + '">' + stageLabel +
    '</span></div></div><div class="prep-heading"><h3>' + (ready ? (order.set ? "세트 조리 완료" : (first ? "서빙 가능" : "앞 주문 대기")) : busy ? "조리 중…" : "조리 순서") +
    '</h3><small>' + heat + '</small></div>' + controls + '</section>';
}

function renderKitchen() {
  const panel = document.querySelector(".kitchen-panel");
  panel?.classList.toggle("fever-active", isFever(game));
  if (game.closed) {
    if (isNightMarket(game)) {
      paint($("kitchen"), '<div class="empty-kitchen">' + icon("moon") + '<h3>야시장 챌린지 완료!</h3></div>' +
        '<button class="primary" data-nm-finish>야시장 결산 보기 ' + icon("chevron") + '</button>');
    } else {
      paint($("kitchen"), '<div class="empty-kitchen">' + icon("moon") + '<h3>오늘의 조리 완료</h3></div>' +
        '<button class="primary" data-settle>오늘의 정산 ' + icon("chevron") + '</button>');
    }
    return;
  }
  const head = game.queue[0];
  const trayReady = head?.set && head.set.mainPlated && head.set.sidePlated;
  const trayBanner = trayReady
    ? '<button class="primary ready tray-serve" data-serve="' + head.id + '">' + icon("bell") + head.set.name + ' 쟁반 완성! 손님에게 건네기 (+' + money(head.set.bonus) + ')</button>'
    : '';
  paint($("kitchen"), trayBanner + '<div class="stations" data-count="' + game.stations.length + '">' +
    game.stations.map(() => '<div class="station-slot"></div>').join("") + '</div>');
  $("kitchen").querySelectorAll(".station-slot").forEach((el, slot) => paint(el, stationMarkup(game.stations[slot], slot)));
}

function renderTutorial() {
  const bar = $("tutorial-bar");
  const show = page === "play" && !isNightMarket(game) && game.day === 1 && game.tutorialStep !== null && !game.closed && game.queue.length > 0;
  bar.hidden = !show;
  if (!show) return;
  const k = game.stations[0];
  let stepNum = 1, text = "첫 손님이 왔어요! 아래 [메뉴 선택]을 눌러 주문을 시작하세요.";
  if (k && !k.burnt) {
    if (k.step === 0) { stepNum = 2; text = "1단계 조리 중! 끝나면 2단계 조리 버튼을 눌러주세요."; }
    else if (k.step === 1 && k.finish == null) { stepNum = 2; text = "2단계 조리 버튼을 눌러 다음 단계를 시작하세요!"; }
    else if (k.step === 1 && k.finish != null) { stepNum = 3; text = "표시가 노란 구간에 올 때 눌러 타이밍 팁을 받으세요!"; }
    else if (k.step === 2) { stepNum = 4; text = "마지막 3단계를 마치면 음식이 완성돼요!"; }
    else { stepNum = 4; text = "완성! [손님에게 건네기]를 눌러 첫 서빙을 마치세요."; }
  }
  paint(bar, '<span class="tut-step">' + stepNum + '/4</span><span class="tut-copy">' + text + '</span><button id="skip-tutorial" class="tut-skip">건너뛰기</button>');
  const skip = $("skip-tutorial");
  if (skip) skip.onclick = () => { dismissTutorial(game); save(); render(); };
}

function refreshSceneBadges() {
  const host = $("scene-badges");
  if (!host) return;
  const badges = [];
  if (isNightMarket(game)) {
    badges.push('<span class="scene-badge nm-badge">' + icon("moon") + '야시장 ×' + (game.nmMult || 1).toFixed(1) + '배</span>');
  } else {
    const feat = menus[game.featuredMenu];
    if (feat) {
      const synergy = weathers[game.weather]?.menus.includes(game.featuredMenu);
      badges.push('<span class="scene-badge featured' + (synergy ? ' synergy' : '') + '" title="오늘의 추천 메뉴 · 판매가 +' + money(featuredPriceBonus) + '">' +
        icon("star") + '추천 ' + feat.name + '</span>');
    }
    if (game.activeBuff && prepCardMap[game.activeBuff]) {
      const buff = prepCardMap[game.activeBuff];
      badges.push('<span class="scene-badge buff-badge" title="' + buff.desc + '">' + icon(buff.icon) + buff.name + '</span>');
    }
    if (isRush(game)) {
      const sec = Math.max(1, Math.ceil((game.rushUntil - game.elapsed) / 1000));
      badges.push('<span class="scene-badge rush-badge">' + icon("fire") + '러시 ' + sec + '초 · ' + (game.rushServed || 0) + '/' + (game.rushTarget || rushTargetDefault) + '</span>');
    }
    if (isViral(game)) {
      const sec = Math.max(1, Math.ceil((game.viralUntil - game.elapsed) / 1000));
      badges.push('<span class="scene-badge viral-badge">' + icon("spark") + '입소문 ' + sec + '초 · 팁+' + viralServeTip + '</span>');
    }
  }
  if (isFever(game)) {
    const sec = Math.max(1, Math.ceil((game.feverUntil - game.elapsed) / 1000));
    badges.push('<span class="scene-badge fever">' + icon("fire") + '피버 ' + sec + '초 · ' + game.combo + '콤보</span>');
  } else if (game.combo >= 2) {
    badges.push('<span class="scene-badge combo">' + icon("spark") + game.combo + ' 콤보</span>');
  }
  paint(host, badges.join(""));
}

function refreshClock() {
  const scene = $("scene");
  const image = $("shop-image");
  if (isNightMarket(game)) {
    const remain = Math.max(0, nightMarketDuration - game.elapsed);
    const time = shortTime(remain);
    if ($("time").textContent !== time) $("time").textContent = time;
    const src = "assets/art/storefront.webp";
    if (image.getAttribute("src") !== src) image.src = src;
    if (scene.dataset.period !== "storefront") {
      scene.dataset.period = "storefront";
      scene.style.setProperty("--shop-art", 'url("' + src + '")');
    }
    image.alt = "야시장 챌린지 " + game.decor.name;
    paint($("shift-icon"), icon("moon"));
    paint($("scene-period"), icon("moon") + '<span>야시장 챌린지 · 90초 러시</span>');
    $("scene-period").title = "90초 동안 최대한 많이 판매하세요!";
  } else {
    const minutes = clockMinutes(game), part = daypartAt(minutes);
    const time = String(Math.floor(minutes / 60)).padStart(2, "0") + ":" + String(minutes % 60).padStart(2, "0");
    if ($("time").textContent !== time) $("time").textContent = time;
    const src = storefrontArt(part);
    if (image.getAttribute("src") !== src) image.src = src;
    if (scene.dataset.period !== part.image) {
      scene.dataset.period = part.image;
      scene.style.setProperty("--shop-art", 'url("' + src + '")');
    }
    image.alt = part.name + "의 " + game.decor.name + " 가게와 골목";
    paint($("shift-icon"), icon(part.icon));
    const w = weathers[game.weather] || weathers.clear;
    const periodHtml = icon(w.icon) + '<span>' + w.name + ' · ' + part.name + ' · ' + crowds[game.crowd].name + '</span>';
    paint($("scene-period"), periodHtml);
    $("scene-period").title = w.name + ": " + w.desc;
  }
  scene.dataset.weather = isNightMarket(game) ? "clear" : game.weather;
  scene.dataset.fever = isFever(game) ? "true" : "false";
  scene.dataset.rush = isRush(game) ? "true" : "false";
  scene.dataset.viral = isViral(game) ? "true" : "false";
  refreshSceneBadges();
}

function refreshTimers() {
  refreshClock();
  refreshPickerOrders();
  for (const q of game.queue) {
    const remain = q.expires - game.elapsed;
    const bar = document.querySelector('[data-meter="' + q.id + '"]');
    if (!bar) continue;
    const fraction = Math.max(0, remain / (q.expires - q.entered));
    bar.firstElementChild.style.transform = "scaleX(" + fraction + ")";
    bar.dataset.urgency = fraction < .25 ? "low" : fraction < .55 ? "mid" : "high";
    const timeEl = document.querySelector('[data-time="' + q.id + '"]');
    if (timeEl) timeEl.textContent = shortTime(remain);
  }
  $("arrival").textContent = game.closed ? "마감" : game.queue.length >= capacity ? "만석" :
    game.nextArrival === null ? "입장 마감" : "다음 입장 " + Math.max(1, Math.ceil((game.nextArrival - game.elapsed) / 1000)) + "초";
  for (const [slot, k] of game.stations.entries()) {
    if (k && !k.burnt) {
      const heat = $("kitchen").querySelector('[data-heat-slot="' + slot + '"]');
      if (heat) {
        const left = Math.max(0, k.burnAt - game.elapsed);
        heat.firstElementChild.textContent = (Math.ceil(left / 100) / 10).toFixed(1) + "초";
        heat.classList.toggle("urgent", left <= 3000);
      }
    }
    if (k?.finish == null) continue;
    const order = game.queue.find(q => q.id === k.ticket);
    const menuIndex = stationMenu(game, k);
    const timing = $("kitchen").querySelector('[data-timing][data-slot="' + slot + '"]');
    if (timing && order && menuIndex !== null) {
      const progress = timingProgress(game, k);
      timing.style.setProperty("--timing-progress", progress + "%");
      if (!timing.disabled) {
        const inWindow = hitTimingWindow(menuIndex, progress, timingWindowFor(game));
        const label = inWindow ? "지금!" : progress > menus[menuIndex].timing.from ? "지났어요" : "노란 구간";
        timing.classList.toggle("in-window", inWindow);
        const text = timing.querySelector(".timing-label");
        if (text.textContent !== label) text.textContent = label;
      }
      continue;
    }
    const active = $("kitchen").querySelector('.step-button.active[data-slot="' + slot + '"]');
    if (active && order && menuIndex !== null) {
      const dur = stepDuration(game, slot, menuIndex, !!order.bulk);
      active.style.setProperty("--cooked", Math.min(100, Math.max(0, 100 * (1 - (k.finish - game.elapsed) / dur))) + "%");
    }
  }
}

const row = (label, value) => '<div class="stat"><span>' + label + '</span><b>' + value + '</b></div>';
const ratingText = s => s.reviewCount ? (s.reviewStars / s.reviewCount).toFixed(1) + " / 5" : "평가 없음";
const goalProgressText = goal => goal.progress + "/" + dailyGoals[goal.id].target;
function goalStats(s) {
  if (!s.goal || !dailyGoals[s.goal.id]) return "";
  const title = dailyGoals[s.goal.id].name + " " + goalProgressText(s.goal);
  const reward = goalReward(s.goal);
  return row("오늘 목표", title) + row("목표 보상", reward ? money(reward) : s.closed ? "미달성" : "달성 시 " + money(dailyGoalReward));
}
function dayStats(s) {
  const w = weathers[s.weather] || weathers.clear;
  const buff = s.activeBuff && prepCardMap[s.activeBuff] ? row("오늘의 준비", prepCardMap[s.activeBuff].name) : "";
  return row("오늘 날씨", w.name) + row("오늘 추천 메뉴", menus[s.featuredMenu]?.name || "—") + buff +
    row("판매 완료", s.served + "건") + row("최고 콤보", (s.dayBestCombo || 0) + "콤보") +
    row("탄 음식 제공", s.burntServed + "건") +
    row("시간 초과", s.missed + "건") + row("마감 미제공", s.unservedAtClose + "건") +
    row("오늘 평점", ratingText(s) + " · " + s.reviewCount + "건") + row("오늘 매출", money(s.sales));
}
function staffLevelDesc(level) {
  if (level === 0) return 'Lv.1 채용 · 모든 조리대 단계당 -0.5초 단축';
  if (level === 1) return 'Lv.2 불 조절 · 음식 타기 +3초 · 타이밍 구간 +12%';
  if (level === 2) return 'Lv.3 자동 밑준비 · 빈 화구 1.5초 후 첫 주문 자동 시작';
  return '최고 숙련 · 단계 -0.5초 · 보온 +3초 · 구간 +12% · 자동 밑준비';
}

function renderManage() {
  const busy = game.stations.some(Boolean);
  const gradeSt = shopGradeStatus(game);
  const gradeCard = '<div class="grade-card' + (gradeSt.ready ? ' ready' : '') + '"><div class="grade-top">' +
    '<span class="grade-badge">' + icon("crown") + 'Lv.' + (gradeSt.current.level + 1) + ' ' + gradeSt.current.name + '</span>' +
    (gradeSt.next ? '<small>다음: ' + gradeSt.next.name + '</small>' : '<small>최고 등급 달성!</small>') + '</div>' +
    '<p class="grade-desc">' + gradeSt.current.desc + '</p>' +
    (gradeSt.next ? '<ul class="grade-reqs">' + gradeSt.checks.map(c =>
      '<li class="' + (c.met ? 'met' : '') + '">' + icon(c.met ? "check" : "target") + '<span>' + c.label + '</span><b>' + c.text + '</b></li>').join("") +
      '</ul><button class="primary promote-btn" id="promote-shop" ' + (gradeSt.ready ? '' : 'disabled') + '>' +
      (gradeSt.ready ? '🏆 ' + gradeSt.next.name + ' 승급하기! (+' + money(gradeSt.next.level * 5000) + ')' : '조건을 달성하면 승급할 수 있어요') + '</button>' : '') + '</div>';

  const nmUnlocked = isNightMarketUnlocked(game);
  const nmCard = '<div class="nm-card"><div class="nm-card-copy"><b>' + icon("moon") + '야시장 90초 챌린지</b>' +
    '<small>' + (nmUnlocked
      ? '최고 매출 ' + money(game.records.nightMarketBestSales || 0) + ' · 최고 ' + (game.records.nightMarketBestCombo || 0) + '콤보 · 매출 25% 자금 적립'
      : '2일차 또는 누적 판매 10건 달성 시 해금됩니다.') + '</small></div>' +
    '<button class="buy nm-launch" id="launch-nm" ' + (nmUnlocked ? '' : 'disabled') + '>' + (nmUnlocked ? '도전하기' : '잠김') + '</button></div>';

  const lockedMenus = menuUnlockOrder.filter(idx => !isMenuUnlocked(game, idx));
  const unlockHtml = lockedMenus.length
    ? '<div class="unlock-list">' + lockedMenus.map(idx => {
        const m = menus[idx];
        const canAfford = game.balance >= m.unlockCost;
        return '<div class="item unlock-item"><div class="upgrade-art locked-art">' + dish(idx) + '</div>' +
          '<div class="item-copy"><b>' + m.name + ' <em>판매가 ' + money(salePrice(game, idx)) + '</em></b><small>' + m.trait + '</small></div>' +
          '<button class="buy" data-unlock-menu="' + idx + '" ' + (canAfford ? '' : 'disabled') + '>개발 ' + money(m.unlockCost) + '</button></div>';
      }).join("") + '</div>'
    : '<p class="all-unlocked">' + icon("check") + ' 9가지 모든 분식 메뉴를 개발 완료했어요!</p>';

  const stoves = game.stoveLevels.map((level, slot) => {
    const max = level === equipment.length - 1, cost = stoveUpgradeCost(level);
    return '<div class="item"><div class="upgrade-art"><img src="' + art("stove", level) + '" alt=""></div>' +
      '<div class="item-copy"><b>' + (slot + 1) + '번 · ' + equipment[level] + '</b><small>' + (level + 1) +
      '단계 · 화구 1개 · 기본 단계당 ' + stepDuration(game, slot) / 1000 + '초</small></div>' +
      '<button class="buy" data-stove="' + slot + '" ' + (max || game.stations[slot] || game.balance < cost ? 'disabled' : '') + '>' +
      (max ? '최고 단계' : game.stations[slot] ? '조리 중' : '개선 ' + money(cost)) + '</button></div>';
  }).join("");
  const descriptions = {
    interior: interiors[game.interior] + (game.interior < 2 ? ' → ' + interiors[game.interior + 1] : '') + ' · 카운터와 주방 벽 마감',
    quality: '레벨당 모든 메뉴 판매가 +' + money(menuPriceBoost),
    staff: staffLevelDesc(game.staff),
    promotion: '레벨당 손님 입장 간격 ' + promotionBoost + '% 단축',
    hospitality: '레벨당 정상 음식 평점 +' + hospitalityBonus / 10 + '점 · 최대 5점'
  };
  const immediateFeatured = !game.closed && game.arrived === 0 && game.served === 0;
  const activeFeatured = immediateFeatured ? game.featuredMenu : (game.nextFeaturedMenu ?? game.featuredMenu);
  const forecast = weathers[immediateFeatured ? game.weather : game.nextWeather] || weathers.clear;
  const featuredGrid = '<div class="featured-box"><div class="featured-head"><b>' +
    (immediateFeatured ? '오늘의 추천 메뉴 선택' : '내일의 추천 메뉴 예약') +
    '</b><small>' + (immediateFeatured ? '오늘 날씨: ' : '내일 예보: ') + forecast.name + ' (' + forecast.desc + ')</small></div>' +
    '<div class="featured-grid">' + menus.map((m, i) => {
      const unlocked = isMenuUnlocked(game, i);
      const selected = unlocked && activeFeatured === i;
      const synergy = unlocked && forecast.menus.includes(i);
      return '<button class="featured-tile' + (selected ? ' active' : '') + (synergy ? ' synergy' : '') + (unlocked ? '' : ' locked') +
        '" data-featured="' + i + '" aria-pressed="' + selected + '" ' + (unlocked ? '' : 'disabled') + '>' + dish(i) +
        '<span>' + m.name + '</span>' + (!unlocked ? '<small>미개발</small>' : synergy ? '<em>시너지</em>' : '<small>+' + money(featuredPriceBonus) + '</small>') + '</button>';
    }).join("") + '</div></div>';
  $("manage").innerHTML = '<h2>' + icon("upgrade") + '가게 관리</h2><div class="summary">' +
    row("가게 등급", gradeSt.current.name) +
    row("개발한 메뉴", game.unlockedMenus.length + " / " + menus.length + "종") +
    row("조리 직원", game.staff ? "Lv." + game.staff + " / 3" : "미채용") +
    row("보유 자금", money(game.balance)) + '</div>' +
    gradeCard + nmCard +
    '<button class="decor-entry" id="open-decor"><span class="upgrade-art">' + icon("store") +
    '</span><span class="item-copy"><b>가게 꾸미기</b><small>가게 이름 · 차양 · 간판 · 칭호 · 단골 선물 소품 (' + unlockedProps(game).length + '/' + shopProps.length + ')</small></span>' + icon("chevron") + '</button>' +
    '<h3>신메뉴 개발</h3>' + unlockHtml +
    '<h3>추천 메뉴</h3>' + featuredGrid + '<h3>가스레인지</h3>' + stoves +
    (game.stoveLevels.length < stoveLimit ? '<div class="item"><div class="item-copy"><b>2번 렌지 설치</b><small>1단계 단일 화구 · 두 주문 동시 조리 · 세트 주문 해금</small></div><button class="buy" data-install ' +
      (game.balance < installCost ? 'disabled' : '') + '>설치 ' + money(installCost) + '</button></div>' : '') + '<h3>가게 개선</h3>' +
    upgrades.map(u => {
      const max = game[u.key] >= u.max;
      const level = ' <em>Lv.' + game[u.key] + '/' + u.max + '</em>';
      const done = u.key === "staff" ? "최고 숙련" : "개선 완료";
      const cost = upgradeCost(game, u);
      return '<div class="item"><div class="upgrade-art">' + icon(u.icon) +
        '</div><div class="item-copy"><b>' + u.name + level + '</b><small>' + descriptions[u.key] +
        '</small></div><button class="buy" data-buy="' + u.key + '" ' + (max || (busy && u.key !== "interior") || game.balance < cost ? "disabled" : "") + '>' +
        (max ? done : money(cost)) + '</button></div>';
    }).join("") + (busy ? '<p>조리 중인 주문을 마치면 개선할 수 있어요.</p>' : '');
}

function renderRegulars() {
  const visits = game.records.guestVisits;
  const affinities = game.records.guestAffinity;
  const metCount = visits.filter(v => v > 0).length;
  const regularCount = affinities.filter(a => guestRank(a).level >= 1).length;
  const familyCount = affinities.filter(a => guestRank(a).level >= 3).length;
  const propsUnlocked = unlockedProps(game);
  const cards = guestProfiles.map((profile, idx) => {
    const visited = (visits[idx] || 0) > 0;
    const aff = affinities[idx] || 0;
    const rank = guestRank(aff);
    const nextRank = affinityRanks.find(r => r.min > aff);
    const progressMax = nextRank ? nextRank.min : affinityRanks[affinityRanks.length - 1].min;
    const rankLabel = !visited ? "미방문" : rank.name;
    const perk = rank.level === 0 ? "만족 서빙으로 친밀도 쌓기" :
      rank.level === 1 ? "최애 메뉴 서빙 팁 +" + money(rank.tip) :
      rank.level === 2 ? "모든 메뉴 서빙 팁 +" + money(rank.tip) :
      "모든 메뉴 팁 +" + money(rank.tip) + " · 평점 +0.2";
    const giftProp = shopProps.find(p => p.guest === idx);
    const giftDone = giftProp && propsUnlocked.some(p => p.id === giftProp.id);
    const giftHtml = giftProp
      ? '<p class="regular-gift' + (giftDone ? ' done' : '') + '">' + icon("gift") + (giftDone
          ? '선물 완료: ' + giftProp.name
          : (idx === 12 ? '찐단골' : '단골') + ' 달성 시 ‘' + giftProp.name + '’ 선물') + '</p>'
      : '';
    const unlockedStories = rank.level >= 1
      ? profile.stories.slice(0, rank.level).map((line, i) =>
          '<p class="story-line"><em>' + affinityRanks[i + 1].name + '</em> “' + line + '”</p>').join("")
      : '<p class="story-line locked">단골(호감도 3)이 되면 이야기가 열려요.</p>';
    const favUnlocked = isMenuUnlocked(game, profile.favorite);
    return '<li class="regular-card rank-' + (visited ? rank.level : 'none') + '">' +
      '<div class="regular-top"><span class="portrait guest-' + idx + '"><img src="' + art("guest", idx) + '" alt=""></span>' +
      '<div class="regular-meta"><div class="regular-title"><strong>' + profile.name + '</strong><span class="regular-badge">' + rankLabel + '</span></div>' +
      '<small class="regular-bio">' + profile.bio + '</small>' +
      '<div class="regular-fav">' + dish(profile.favorite) + '<span>최애: <b>' + menus[profile.favorite].name + '</b>' + (favUnlocked ? '' : ' (미개발)') + '</span></div></div></div>' +
      '<div class="regular-progress"><progress value="' + Math.min(aff, progressMax) + '" max="' + progressMax + '"></progress>' +
      '<span>' + (nextRank ? '호감도 ' + aff + ' / ' + nextRank.min : '최고 친밀도 (' + aff + ')') + ' · 방문 ' + (visits[idx] || 0) + '회</span></div>' +
      '<p class="regular-perk">' + perk + '</p>' + giftHtml +
      '<div class="regular-stories">' + unlockedStories + '</div></li>';
  }).join("");
  $("regulars").innerHTML = '<div class="achievement-head"><h2>' + icon("heart") + '단골 도감</h2><b>단골 ' +
    regularCount + ' / ' + guestProfiles.length + '명</b></div><div class="summary">' +
    row("만난 이웃", metCount + " / " + guestProfiles.length + "명") +
    row("단골 손님", regularCount + "명") +
    row("골목 가족", familyCount + "명") +
    row("단골 선물 소품", propsUnlocked.length + " / " + shopProps.length + "개 (배치당 팁 +" + propTipEach + "원)") +
    '</div><p>평점 4점 이상 서빙 시 호감도 +1, 손님의 최애 메뉴를 만족시키면 +2 오릅니다. 단골이 되면 이야기와 가게 선물 소품이 열려요.</p><ul class="regular-list">' + cards + '</ul>';
}

function openDecor() {
  const titles = earnedTitles(game);
  const ownedProps = unlockedProps(game);
  const choice = {
    name: game.decor.name, awning: game.decor.awning, sign: game.decor.sign,
    title: game.decor.title, props: (game.decor.props || []).slice()
  };
  const groupNames = { awning: "차양", sign: "간판" };
  const groups = Object.entries(shopStyles).map(([group, options]) =>
    '<fieldset class="decor-group"><legend>' + groupNames[group] + '</legend><div class="decor-options">' +
    options.map(item => '<label><input type="radio" name="' + group + '" value="' + item.id + '"' +
      (choice[group] === item.id ? " checked" : "") + '><span class="decor-option"><i class="swatch ' + item.id + '"></i><b>' +
      item.name + '</b><small>' + (game.decor.owned.includes(item.id) ? "보유" : money(item.cost)) +
      '</small></span></label>').join("") + '</div></fieldset>').join("");
  const propChecks = '<fieldset class="decor-group"><legend>단골 선물 소품 (' + ownedProps.length + '/' + shopProps.length + ' · 배치당 팁 +' + propTipEach + '원)</legend>' +
    (ownedProps.length
      ? '<div class="prop-options">' + ownedProps.map(p =>
          '<label><input type="checkbox" name="prop" value="' + p.id + '"' + (choice.props.includes(p.id) ? ' checked' : '') + '>' +
          '<span class="prop-option"><i>' + propSvgs[p.id] + '</i><b>' + p.name + '</b></span></label>').join("") + '</div>'
      : '<p class="decor-hint">이웃 손님과 친밀도를 높여 단골이 되면 가게에 놓을 소품을 선물받아요.</p>') + '</fieldset>';
  dialog("가게 꾸미기", '<div class="decor-preview"><div class="shop-decor" id="preview-decor"></div>' +
    '<div class="shop-owner" aria-hidden="true"><span class="owner-figure"></span></div><div class="counter-edge"></div></div>' +
    '<label class="title-select">가게 이름 (1~4글자)<input id="shop-name" type="text" autocomplete="off"></label>' + groups + propChecks +
    '<label class="title-select">칭호 명패<select id="decor-title"><option value="">걸지 않기</option>' +
    titles.map(a => '<option value="' + a.id + '"' + (choice.title === a.id ? " selected" : "") + '>' + a.title + '</option>').join("") +
    '</select></label>' + (titles.length ? '' : '<p class="decor-hint">첫 주문을 판매하면 ‘첫 장사’ 명패를 걸 수 있어요.</p>') +
    '<div class="decor-wallet">보유 자금 <b>' + money(game.balance) + '</b></div><button class="primary" id="apply-decor"></button>', "decor");
  const preview = $("preview-decor"), apply = $("apply-decor");
  const part = daypartAt(clockMinutes(game));
  preview.parentElement.dataset.period = part.image;
  preview.parentElement.style.setProperty("--shop-art", 'url("' + storefrontArt(part) + '")');
  function updatePreview() {
    drawDecor(preview, choice);
    const cost = decorPrice(game, choice);
    const prevProps = [...(game.decor.props || [])].sort().join(",");
    const nextProps = [...choice.props].sort().join(",");
    const changed = game.decor.name !== choice.name || game.decor.awning !== choice.awning ||
      game.decor.sign !== choice.sign || game.decor.title !== choice.title || prevProps !== nextProps;
    apply.disabled = !changed || cost === null || cost > game.balance;
    apply.textContent = !shopName(choice.name) ? "이름을 1~4글자로 입력하세요" : !changed ? "현재 가게 모습" : cost > game.balance ? money(cost - game.balance) + " 부족" :
      cost ? money(cost) + "에 구매하고 적용" : "가게에 적용";
  }
  $("shop-name").value = choice.name;
  $("shop-name").oninput = e => { choice.name = e.target.value.trim().normalize("NFC"); updatePreview(); };
  for (const radio of $("dialog-body").querySelectorAll('input[type="radio"]')) {
    radio.onchange = () => { choice[radio.name] = radio.value; updatePreview(); };
  }
  for (const cb of $("dialog-body").querySelectorAll('input[type="checkbox"][name="prop"]')) {
    cb.onchange = () => {
      if (cb.checked && !choice.props.includes(cb.value)) choice.props.push(cb.value);
      if (!cb.checked) choice.props = choice.props.filter(id => id !== cb.value);
      updatePreview();
    };
  }
  $("decor-title").onchange = e => { choice.title = e.target.value; updatePreview(); };
  apply.onclick = () => {
    if (apply.disabled || !applyDecor(game, choice)) return;
    save(); render(); $("modal").close(); sfx("upgrade"); haptic("upgrade"); notify("가게 꾸미기를 적용했어요.");
    $("open-decor")?.focus();
  };
  updatePreview();
}

function renderJournal() {
  $("journal").innerHTML = '<h2>' + icon("book") + '영업 일지</h2><h3>' + game.day + '일차 장부</h3><div class="summary">' +
    row("방문한 손님", game.arrived + "명") + dayStats(game) + goalStats(game) +
    row("누적 판매", game.total + "건 (세트 " + (game.records.setsServed || 0) + "건)") +
    row("역대 최고 콤보", (game.records.bestCombo || 0) + "콤보") +
    row("야시장 최고 매출", money(game.records.nightMarketBestSales || 0) + " (" + (game.records.nightMarketPlays || 0) + "회 도전)") +
    '</div><h3>지난 영업</h3>' +
    (game.history.length ? game.history.slice().reverse().map(d => {
      const w = d.weather && weathers[d.weather] ? ' · ' + weathers[d.weather].name : '';
      const comboText = d.bestCombo ? ' · 최고 ' + d.bestCombo + '콤보' : '';
      const buffText = d.buff && prepCardMap[d.buff] ? ' · ' + prepCardMap[d.buff].name : '';
      return '<div class="item"><div class="item-copy"><b>' + d.day + '일차' + w + '</b><small>판매 ' +
        d.served + '건 · 시간 초과 ' + d.missed + '건' + comboText + buffText + (d.bonus ? ' · 분점 수익 ' + money(d.bonus) : '') + '</small>' +
        (d.reviewCount === undefined ? '' : '<small>평점 ' + ratingText(d) + ' (' + d.reviewCount + '건) · 탄 음식 ' + d.burntServed +
          '건 · 마감 미제공 ' + d.unservedAtClose + '건</small>') +
        (d.goalReward ? '<small>목표 보상 +' + money(d.goalReward) + '</small>' : '') +
        '</div><strong>' + money(d.sales + (d.bonus || 0) + (d.goalReward || 0)) + '</strong></div>';
    }).join("")
      : '<p>하루를 정산하면 영업 기록이 남아요.</p>');
}

function renderAchievements() {
  const counts = achievementCounts(game);
  const completed = achievements.filter(a => achievementProgress(counts, a) >= a.target).length;
  const renderCard = a => {
    const progress = Math.min(achievementProgress(counts, a), a.target);
    const unlocked = progress === a.target;
    return '<li class="achievement-card' + (unlocked ? ' unlocked' : '') + '"><span class="achievement-icon">' + icon(a.icon) +
      '</span><div><strong class="achievement-title">' + a.title + '</strong><p class="achievement-condition">' + a.name +
      '</p><progress value="' + progress + '" max="' + a.target + '" aria-label="' + a.name +
      ' 진행도"></progress></div><b>' + (unlocked ? icon("check") + " 달성" : progress + " / " + a.target) + '</b></li>';
  };
  $("achievements").innerHTML = '<div class="achievement-head"><h2>' + icon("trophy") + '업적</h2><b>' +
    completed + ' / ' + achievements.length + ' 달성</b></div><h3>가게 운영 · 도전</h3><ul class="achievement-list">' +
    achievements.filter(a => a.menu === undefined).map(renderCard).join("") +
    '</ul><h3>메뉴별 판매</h3><ul class="achievement-list">' +
    achievements.filter(a => a.menu !== undefined).map(renderCard).join("") + '</ul>';
}

function menuTiles(selected = null, onlyUnlocked = false) {
  const indices = onlyUnlocked
    ? [...new Set([...game.unlockedMenus, ...pendingItems(game).map(p => p.menu)])].sort((a, b) => a - b)
    : allMenuIds;
  return indices.map(i => {
    const m = menus[i];
    const unlocked = isMenuUnlocked(game, i);
    const feat = !isNightMarket(game) && game.featuredMenu === i;
    const hot = !isNightMarket(game) && weathers[game.weather]?.menus.includes(i);
    const mark = !unlocked ? ' ·잠김' : feat ? ' ★추천' : hot ? ' ·인기' : '';
    return '<button class="menu-tile' + (feat ? ' featured' : '') + (unlocked ? '' : ' locked') + '" data-menu="' + i + '" aria-pressed="' + (selected === i) + '">' +
      dish(i) + '<span>' + m.name + '</span><small>' + (unlocked ? money(salePrice(game, i)) : '개발 ' + money(m.unlockCost)) + mark + '</small></button>';
  }).join("");
}

function updateManageBadge() {
  const dot = $("manage-dot");
  if (!dot) return;
  const canPromote = !isNightMarket(game) && shopGradeStatus(game).ready;
  const canUnlockMenu = !isNightMarket(game) && menuUnlockOrder.some(m => !isMenuUnlocked(game, m) && game.balance >= menus[m].unlockCost);
  dot.hidden = !(canPromote || canUnlockMenu);
}

function render() {
  const nm = isNightMarket(game);
  $("day").textContent = nm ? "야시장" : game.day + "일차";
  $("served-label").textContent = nm ? "서빙" : "판매";
  $("balance-label").textContent = nm ? "야시장 매출" : "보유 자금";
  const goal = nm ? null : game.goal;
  const done = goal && goalReward(goal) > 0;
  const goalBar = $("daily-goal");
  if (nm) {
    paint(goalBar, '<span class="goal-kicker">야시장</span><span class="goal-name">최고 ' + money(game.records.nightMarketBestSales || 0) + '</span><b>×' + (game.nmMult || 1).toFixed(1) + '</b>');
    goalBar.classList.remove("complete");
  } else {
    paint(goalBar, goal && dailyGoals[goal.id] ? '<span class="goal-kicker">오늘 목표</span><span class="goal-name">' + dailyGoals[goal.id].name +
      '</span><b>' + (done ? '✓ ' : '') + goalProgressText(goal) + '</b>' : '');
    goalBar.classList.toggle("complete", !!done);
    goalBar.title = goal && dailyGoals[goal.id] ? (done ? "목표 달성 · " : "달성 시 ") + "마감 보상 " + money(dailyGoalReward) : "";
  }
  $("served").textContent = game.served + "건";
  const reviews = game.history.reduce((n, d) => n + (d.reviewCount || 0), game.reviewCount);
  const stars = game.history.reduce((n, d) => n + (d.reviewStars || 0), game.reviewStars);
  if (nm) {
    $("rating").textContent = "×" + (game.nmMult || 1).toFixed(1);
    $("grade-hud").title = "야시장 콤보 배수";
  } else {
    $("rating").textContent = reviews ? (stars / reviews).toFixed(1) : "—";
    $("grade-hud").title = "가게 평점 " + (reviews ? $("rating").textContent + " / 5 · " + reviews + "건" : "평가 없음");
  }
  $("balance").textContent = money(nm ? game.sales : game.balance);
  $("menu-count").textContent = game.unlockedMenus.length + "/" + menus.length;
  $("night-market-tool").hidden = !isNightMarketUnlocked(game);
  $("night-market-tool").classList.toggle("active", nm);
  $("sound").title = game.sound ? "효과음 끄기" : "효과음 켜기";
  $("sound").setAttribute("aria-label", $("sound").title);
  paint($("sound"), icon(game.sound ? "sound" : "muted"));
  updateManageBadge();
  if (page === "manage") { renderManage(); return; }
  if (page === "regulars") { renderRegulars(); return; }
  if (page === "journal") { renderJournal(); return; }
  if (page === "achievements") { renderAchievements(); return; }
  renderScene(); renderTutorial(); renderQueue(); renderKitchen();
  refreshTimers();
  positionNotice();
}

function sync() {
  const now = performance.now(), delta = now - lastFrame;
  lastFrame = now;
  if (!running || game.closed) return;
  const events = advance(game, delta);
  if (events.length) {
    const left = events.filter(e => e.type === "left");
    for (const event of left) showGuestReaction(event.order.id, 1);
    save(); render();
    const burntEvent = events.find(e => e.type === "burnt");
    const autoEvent = events.find(e => e.type === "staff-auto");
    const rushStart = events.find(e => e.type === "event-rush");
    const vipStart = events.find(e => e.type === "event-vip");
    const bulkStart = events.find(e => e.type === "event-bulk");
    const rushEnd = events.find(e => e.type === "rush-end");
    if (burntEvent) {
      sfx("burnt"); haptic("burnt");
      const slot = game.stations.findIndex(k => k?.ticket === burntEvent.ticket && (k.part || "main") === burntEvent.part);
      spawnFloat("음식이 탔어요!", "burnt", stoveAnchorX(slot < 0 ? 0 : slot), 42);
      notify("음식이 탔어요! 다시 조리하거나 손님에게 건넬 수 있어요.");
    } else if (rushStart) {
      sfx("event"); haptic("event");
      spawnFloat("🔥 30초 러시 타임!", "fever", 50, 26);
      notify("하교·퇴근 러시 타임! 30초 동안 " + rushStart.target + "건 서빙 시 +" + money(rushClearReward) + "!", "timing-success");
    } else if (vipStart) {
      sfx("event"); haptic("event");
      spawnFloat("👑 맛집 블로거 방문!", "vip", 46, 26);
      notify("맛집 블로거가 찾아왔어요! ★4.5 이상 서빙 시 입소문 폭발!", "timing-success");
    } else if (bulkStart) {
      sfx("event"); haptic("event");
      spawnFloat("📦 단체 포장 ×2배!", "gold", 46, 26);
      notify("동네 단체 포장 주문! 판매가 2배 보너스 기회예요!", "timing-success");
    } else if (rushEnd) {
      notify(rushEnd.cleared ? "러시 타임 대성공! 손님들이 만족하며 돌아갔어요." : "러시 타임 종료 (" + rushEnd.served + "건 서빙)");
    } else if (left.length === 1) {
      sfx("error"); haptic("error");
      spawnFloat("★1 시간 초과", "burnt", 41, 44);
      notify(guests[left[0].order.guest] + " 손님이 기다리다 떠났어요. ★ 1점");
    } else if (left.length > 1) {
      sfx("error"); haptic("error");
      spawnFloat("손님 " + left.length + "명 퇴장", "burnt", 41, 44);
      notify("손님 " + left.length + "명이 기다리다 떠났어요. 각각 ★ 1점");
    } else if (autoEvent) {
      sfx("staff-auto");
      spawnFloat("직원 자동 준비!", "mint", stoveAnchorX(autoEvent.slot), 42);
      notify("직원이 " + menus[autoEvent.menu].name + " 1단계를 시작했어요.");
    } else if (events.some(e => e.type === "prepared")) {
      sfx("prepared");
    } else if (events.some(e => e.type === "arrival")) {
      sfx("arrival");
    }
    if (game.closed) {
      if (isNightMarket(game)) finishAndShowNightMarket(false);
      else settlement();
    }
  } else {
    refreshTimers();
    if (now - lastSave > 3000) save();
  }
}

function setClock() {
  const modal = $("modal");
  running = !document.hidden && page === "play" && !game.celebration && !game.pendingTip &&
    (!modal.open || modal.dataset.kind === "picker");
  $("scene").toggleAttribute("data-paused", !running || game.closed);
  if (ownerWalk) {
    if (running) ownerWalk.play();
    else ownerWalk.pause();
  }
  lastFrame = performance.now();
}

function changePage(next) {
  if (isNightMarket(game) && next !== "play") {
    notify("야시장 챌린지 중에는 영업 화면에서 집중해 주세요!");
    return;
  }
  sync(); page = next;
  document.querySelectorAll("nav button").forEach(b => {
    $(b.dataset.page).hidden = b.dataset.page !== next;
    if (b.dataset.page === next) b.setAttribute("aria-current", "page"); else b.removeAttribute("aria-current");
  });
  setClock(); save(); render(); document.querySelector("main").scrollTop = 0; window.scrollTo(0, 0);
  positionNotice();
  if (next === "play") showPrepModal();
}

function dialog(title, html, kind = "") {
  $("dialog-title").textContent = title;
  $("dialog-body").innerHTML = html;
  $("modal").dataset.kind = kind;
  if (!$("modal").open) $("modal").showModal();
  setClock();
}

function showPrepModal() {
  if (page !== "play" || isNightMarket(game) || game.closed || game.prepResolved ||
      !game.prepChoices?.length || game.celebration || game.pendingTip || $("modal").open) return;
  const w = weathers[game.weather] || weathers.clear;
  const feat = menus[game.featuredMenu];
  const cardsHtml = game.prepChoices.map(id => {
    const c = prepCardMap[id];
    if (!c) return "";
    const afford = game.balance >= c.cost;
    return '<button type="button" class="prep-card" data-prep="' + c.id + '" ' + (afford ? '' : 'disabled') + '>' +
      '<span class="prep-icon">' + icon(c.icon) + '</span>' +
      '<div class="prep-copy"><strong>' + c.name + '</strong><small>' + c.desc + '</small></div>' +
      '<b class="prep-cost' + (c.cost === 0 ? ' free' : '') + '">' + (c.cost === 0 ? '무료' : money(c.cost)) + '</b></button>';
  }).join("");
  dialog(game.day + "일차 오픈 준비 (3택 1)",
    '<div class="forecast-card">' + icon(w.icon) + '<div><strong>오늘 날씨 · ' + w.name + ' · 추천 ' + (feat ? feat.name : '') +
    '</strong><small>' + w.desc + '</small></div></div>' +
    '<p>오늘 하루 적용할 영업 전략을 하나 고르세요. (보유 자금 <b>' + money(game.balance) + '</b>)</p>' +
    '<div class="prep-grid">' + cardsHtml + '</div>' +
    '<button type="button" class="secondary" id="skip-prep">준비 없이 바로 오픈</button>', "prep");
  for (const btn of $("dialog-body").querySelectorAll("[data-prep]")) {
    btn.onclick = () => {
      if (!choosePrepCard(game, btn.dataset.prep)) return;
      save(); $("modal").close(); render();
      sfx("upgrade"); haptic("upgrade");
      notify("오늘의 전략: " + prepCardMap[game.activeBuff].name + " 적용!");
    };
  }
  $("skip-prep").onclick = () => {
    choosePrepCard(game, "skip");
    save(); $("modal").close(); render();
  };
}

function showCelebration() {
  const pending = game.celebration;
  if (!pending || $("modal").open) return;
  const goal = pending.goalId ? dailyGoals[pending.goalId] : null;
  const unlocked = achievements.filter(a => (pending.unlocked || []).includes(a.id));
  const rankUps = pending.rankUps || [];
  const giftedProps = (pending.props || []).map(id => shopProps.find(p => p.id === id)).filter(Boolean);
  const grade = pending.grade;

  const title = grade ? "가게 등급 승급!" : goal ? "오늘 목표 달성!" : unlocked.length ? "업적 달성!" : giftedProps.length ? "단골 선물 도착!" : "단골 승급!";
  let entries = "";
  if (grade) {
    entries += '<li class="cel-grade">' + icon("crown") + '<div><strong>Lv.' + (grade.level + 1) + ' ' + grade.name + ' 달성!</strong><small>승급 축하금 +' + money(grade.reward) + '</small></div></li>';
  }
  if (goal) {
    entries += '<li>' + icon("target") + '<div><strong>' + goal.name + '</strong><small>마감 정산 보상 +' + money(dailyGoalReward) + '</small></div></li>';
  }
  for (const ru of rankUps) {
    entries += '<li class="cel-story">' + portrait({ guest: ru.guest }) + '<div><strong>' + guests[ru.guest] + ' · ' + ru.name + ' 달성!</strong><small class="story-quote">“' + ru.story + '”</small></div></li>';
  }
  for (const prop of giftedProps) {
    entries += '<li class="cel-prop"><span class="cel-prop-art">' + propSvgs[prop.id] + '</span><div><strong>선물 소품: ' + prop.name + '</strong><small>' + prop.from + '의 선물! 매장에 장식되어 팁 +' + propTipEach + '원</small></div></li>';
  }
  for (const a of unlocked) {
    entries += '<li>' + icon("trophy") + '<div><strong>' + a.title + '</strong><small class="achievement-condition">' + a.name + '</small></div></li>';
  }
  sfx("celebrate"); haptic("celebrate");
  dialog(title, '<ul class="celebration-list">' + entries + '</ul><p>확인할 때까지 영업이 멈춰요.</p>' +
    '<button class="primary" id="confirm-celebration">확인하고 계속하기</button>', "celebration");
  const confirm = $("confirm-celebration");
  confirm.onclick = () => $("modal").close();
  confirm.focus();
}

function showSpecialTip() {
  const pending = game.pendingTip;
  if (!pending || $("modal").open) return;
  const available = !!window.AndroidAds?.showRewardedAd;
  dialog("특별 손님의 팁", '<div class="special-reward">' + icon("star") + '<strong>팁 +' +
    money(pending.amount) + '</strong><span>' + guests[pending.guest] + ' 손님이 ' + menus[pending.menu].name +
    ' 음식값의 ' + specialTipMultiplier + '배를 팁으로 드려요.</span></div><p>광고를 끝까지 보면 팁을 받아요. 선택하는 동안 영업 시간은 멈춥니다.</p>' +
    '<button class="primary" id="watch-special-ad"' + (available ? '' : ' disabled') + '>광고 보고 팁 받기</button>' +
    (available ? '<p id="ad-status" role="status"></p>' : '<p>광고 시청은 Android 앱에서 이용할 수 있어요.</p>') +
    '<button class="secondary" id="skip-special-ad">취소하고 계속하기</button>', "special-tip");
  $("watch-special-ad").onclick = () => {
    if (adPending || !game.pendingTip) return;
    adPending = true;
    $("watch-special-ad").disabled = true;
    $("skip-special-ad").disabled = true;
    $("dismiss").disabled = true;
    $("ad-status").textContent = "광고를 준비하고 있어요…";
    try { window.AndroidAds.showRewardedAd(pending.ticket); }
    catch { window.onRewardedAdResult(pending.ticket, false, "unavailable"); }
  };
  $("skip-special-ad").onclick = () => $("modal").close();
  $("watch-special-ad").focus();
}

window.onRewardedAdResult = (ticket, rewarded, reason) => {
  if (!adPending || !game.pendingTip || game.pendingTip.ticket !== ticket) return;
  adPending = false;
  if (rewarded) {
    const amount = resolveSpecialTip(game, ticket, true);
    save();
    $("modal").close();
    render();
    sfx("celebrate"); haptic("celebrate");
    spawnFloat("특별 팁 +" + money(amount), "fever", 42, 36);
    notify("특별 손님 팁 +" + money(amount) + "을 받았어요!");
  } else if ($("modal").open && $("modal").dataset.kind === "special-tip") {
    $("watch-special-ad").disabled = false;
    $("skip-special-ad").disabled = false;
    $("dismiss").disabled = false;
    $("ad-status").textContent = reason === "unavailable" ? "광고를 불러오지 못했어요. 다시 시도하거나 취소하세요." :
      "광고 시청이 완료되지 않았어요. 다시 시도하거나 취소하세요.";
    $("watch-special-ad").focus();
  } else showSpecialTip();
  setClock();
};

function openNightMarketModal() {
  if (isNightMarket(game)) {
    dialog("야시장 챌린지를 종료할까요?",
      '<p>지금 중단하면 보너스 정산 없이 본 가게 영업으로 바로 돌아갑니다.</p>' +
      '<button class="primary" id="nm-keep">계속 도전하기</button>' +
      '<button class="secondary" id="nm-abort">중단하고 본 가게로 돌아가기</button>', "nm-exit");
    $("nm-keep").onclick = () => $("modal").close();
    $("nm-abort").onclick = () => {
      finishNightMarket(game, true);
      save(); $("modal").close(); render();
      notify("본 가게 영업으로 돌아왔어요.");
    };
    return;
  }
  if (!isNightMarketUnlocked(game)) {
    notify("2일차 또는 누적 판매 10건 달성 시 야시장 챌린지가 열려요!");
    return;
  }
  dialog("야시장 90초 챌린지",
    '<div class="special-reward nm-intro">' + icon("moon") + '<strong>90초 야시장 러시</strong>' +
    '<span>쉬지 않고 몰려드는 밤 야시장 손님을 서빙하세요!</span></div>' +
    '<div class="summary">' +
    row("역대 최고 매출", money(game.records.nightMarketBestSales || 0)) +
    row("역대 최고 판매", (game.records.nightMarketBestServed || 0) + "건") +
    row("역대 최고 콤보", (game.records.nightMarketBestCombo || 0) + "콤보") + '</div>' +
    '<p>· 콤보를 쌓을수록 매출 배수 최대 <b>×2.5배</b> · 5콤보마다 피버 연장!<br>· 완주 시 야시장 매출의 <b>25%</b>(+신기록 +5,000원)를 본 가게 자금으로 받습니다.<br>· 본 가게 진행 시간과 평점은 그대로 보존됩니다.</p>' +
    '<button class="primary" id="start-nm">🌙 야시장 도전 시작!</button>', "nm-intro");
  $("start-nm").onclick = () => {
    if (!startNightMarket(game)) return;
    page = "play";
    document.querySelectorAll("nav button").forEach(b => {
      $(b.dataset.page).hidden = b.dataset.page !== "play";
      if (b.dataset.page === "play") b.setAttribute("aria-current", "page"); else b.removeAttribute("aria-current");
    });
    save(); $("modal").close(); render();
    sfx("fever"); haptic("event");
    notify("야시장 90초 챌린지 시작! 콤보를 이어가세요!", "timing-success");
  };
}

function finishAndShowNightMarket(aborted = false) {
  const res = finishNightMarket(game, aborted);
  if (!res) return;
  save(); render();
  if (aborted) return;
  sfx("celebrate"); haptic("celebrate");
  dialog("야시장 챌린지 결산",
    '<div class="special-reward nm-result"><span class="nm-rank rank-' + res.rank + '">' + res.rank + '</span>' +
    '<strong>' + money(res.sales) + '</strong>' +
    (res.newRecord ? '<em class="new-record">✨ NEW RECORD! (+5,000원)</em>' : '<span>야시장 완주 성공!</span>') + '</div>' +
    '<div class="summary">' +
    row("야시장 서빙", res.served + "건") +
    row("최고 콤보", res.bestCombo + "콤보") +
    row("본 가게 적립 자금", "+" + money(res.payout)) + '</div>' +
    '<button class="primary" id="nm-retry">🌙 한 판 더 도전!</button>' +
    '<button class="secondary" id="nm-return">본 가게로 돌아가기</button>', "nm-result");
  $("nm-retry").onclick = () => {
    $("modal").close();
    if (startNightMarket(game)) { save(); render(); sfx("fever"); haptic("event"); }
  };
  $("nm-return").onclick = () => {
    $("modal").close();
    showCelebration(); showPrepModal();
  };
}

function settlement() {
  const forecast = weathers[game.nextWeather] || weathers.clear;
  const unlockedForecastMenus = forecast.menus.filter(m => isMenuUnlocked(game, m));
  let chosen = game.nextFeaturedMenu && isMenuUnlocked(game, game.nextFeaturedMenu)
    ? game.nextFeaturedMenu
    : (unlockedForecastMenus[0] ?? game.featuredMenu);
  const pickerHtml = '<div class="forecast-card">' + icon(forecast.icon) + '<div><strong>내일 예보 · ' +
    forecast.name + '</strong><small>' + forecast.desc + '</small></div></div>' +
    '<h3>내일의 추천 메뉴 선택 (+' + money(featuredPriceBonus) + ')</h3><div class="featured-grid" id="settle-featured">' +
    menus.map((m, i) => {
      const unlocked = isMenuUnlocked(game, i);
      const synergy = unlocked && forecast.menus.includes(i);
      return '<button type="button" class="featured-tile' + (chosen === i ? ' active' : '') + (synergy ? ' synergy' : '') + (unlocked ? '' : ' locked') +
        '" data-pick-featured="' + i + '" aria-pressed="' + (chosen === i) + '" ' + (unlocked ? '' : 'disabled') + '>' + dish(i) +
        '<span>' + m.name + '</span>' + (!unlocked ? '<small>미개발</small>' : synergy ? '<em>시너지</em>' : '<small>+' + money(featuredPriceBonus) + '</small>') + '</button>';
    }).join("") + '</div>';
  dialog(game.day + "일차 영업 마감", '<div class="summary">' + row("방문한 손님", game.arrived + "명") +
    dayStats(game) + goalStats(game) + '</div>' + pickerHtml +
    '<button class="primary" id="next-day">다음 날 영업 시작 ' + icon("chevron") + '</button>', "settlement");
  $("settle-featured").onclick = e => {
    const btn = e.target.closest("[data-pick-featured]");
    if (!btn || btn.disabled) return;
    chosen = +btn.dataset.pickFeatured;
    for (const tile of $("settle-featured").querySelectorAll("[data-pick-featured]")) {
      const active = +tile.dataset.pickFeatured === chosen;
      tile.classList.toggle("active", active);
      tile.setAttribute("aria-pressed", active);
    }
    sfx("step"); haptic("tap");
  };
  $("next-day").onclick = () => {
    if (!game.closed) return;
    settleDay(game, chosen);
    save(); $("modal").close(); render();
    sfx("upgrade"); haptic("upgrade");
    notify(game.day + "일차 영업 시작! " + weathers[game.weather].name + " · 추천 " + menus[game.featuredMenu].name);
    showCelebration(); showPrepModal();
  };
}

function cookbook(selected = 0) {
  const m = menus[selected];
  const unlocked = isMenuUnlocked(game, selected);
  const stepSec = (stepDuration(game, 0, selected) / 1000).toFixed(2).replace(/\.?0+$/, "");
  const burnSec = (burnDuration(game, selected) / 1000).toFixed(1).replace(/\.0$/, "");
  const tipVal = dishTimingTip(game, selected);
  const badges = [];
  if (!unlocked) badges.push('<span class="order-tag lock-tag">' + icon("lock") + '미개발 · ' + money(m.unlockCost) + '</span>');
  if (unlocked && !isNightMarket(game) && game.featuredMenu === selected) badges.push('<span class="order-tag feat-tag">오늘의 추천 +' + money(featuredPriceBonus) + '</span>');
  if (unlocked && !isNightMarket(game) && weathers[game.weather]?.menus.includes(selected)) badges.push('<span class="order-tag weather-tag">' + weathers[game.weather].name + ' +' + money(weathers[game.weather].priceBonus) + '</span>');
  const toppingsText = m.toppings.map(t => t.name + '(+' + money(t.bonus) + ')').join(' · ');
  const timingHint = '<p>특징: <b>' + m.trait + '</b> · 단계당 ' + stepSec + '초 · 타기까지 ' + burnSec + '초 · 타이밍 팁 ' + money(tipVal) + '</p>' +
    '<p>맞춤 토핑: <b>' + toppingsText + '</b></p>' +
    '<p>두 번째 단계의 표시가 노란 구간에 오면 ‘' + m.timing.action + '’ 버튼을 누르세요. 성공하면 바로 3단계로 넘어가고 팁을 받아요.</p>';
  dialog("메뉴판 (" + game.unlockedMenus.length + "/" + menus.length + " 개발)",
    '<div class="book-grid">' + menuTiles(selected, false) + '</div><div class="book-detail"><div class="book-detail-head"><b>' +
    m.name + '</b>' + (badges.length ? '<div class="order-tags">' + badges.join("") + '</div>' : '') + '</div><ol>' +
    m.steps.map(s => '<li>' + s + '</li>').join("") + '</ol>' + timingHint + '</div>', "book");
  for (const b of $("dialog-body").querySelectorAll("[data-menu]")) {
    b.onclick = () => cookbook(+b.dataset.menu);
  }
}

function toggleSound() { game.sound = !game.sound; save(); render(); sfx("prepared"); }

function refreshPickerOrders() {
  if (!$("modal").open || $("modal").dataset.kind !== "picker") return;
  const items = pendingItems(game);
  const list = $("picker-orders");
  const html = items.length ? items.map((item, idx) => menus[item.menu].name +
    (item.order.set ? '(세트)' : '') +
    ' <small data-picker-time="' + idx + '" aria-hidden="true"></small>').join(" · ") : "새 주문 대기 중";
  if (markup.get(list) !== html) {
    paint(list, html);
    const hint = $("picker-hint");
    hint.hidden = !items.length;
    hint.textContent = "조리할 주문";
    $("dialog-body").querySelectorAll("[data-menu]").forEach(tile => { tile.disabled = !items.length; });
  }
  items.forEach((item, idx) => {
    const t = list.querySelector('[data-picker-time="' + idx + '"]');
    if (!t) return;
    const remaining = shortTime(item.order.expires - game.elapsed);
    if (t.textContent !== remaining) t.textContent = remaining;
  });
}

function chooseDish(slot) {
  if (game.stations[slot] !== null || !pendingItems(game).length) return;
  dialog((slot + 1) + "번 조리대 · 메뉴 선택", '<p class="picker-orders"><span id="picker-hint" role="status">조리할 주문</span>' +
    '<b id="picker-orders" role="status"></b></p><div class="book-grid">' + menuTiles(null, true) + '</div>', "picker");
  refreshPickerOrders();
  $("dialog-body").querySelector(".book-grid").onclick = e => {
    const tile = e.target.closest("[data-menu]");
    if (!tile || tile.disabled) return;
    sync();
    if (!$("modal").open || $("modal").dataset.kind !== "picker") return;
    if (!placeDish(game, slot, +tile.dataset.menu)) {
      $("picker-hint").textContent = "주문을 확인하세요";
      sfx("error"); haptic("error"); return;
    }
    save(); $("modal").close(); sfx("place"); haptic("tap"); render();
  };
}

function settings() {
  dialog("설정", '<div class="stat"><span>배경음악</span><button id="toggle-music" class="buy" aria-label="배경음악" aria-pressed="' +
    game.music + '">' + (game.music ? "켜짐" : "꺼짐") +
    '</button></div><div class="stat"><span>효과음</span><button id="toggle-audio" class="buy">' + (game.sound ? "켜짐" : "꺼짐") +
    '</button></div><div class="stat"><span>진동 (햅틱)</span><button id="toggle-haptics" class="buy">' + (game.haptics ? "켜짐" : "꺼짐") +
    '</button></div><h3>영업 방법</h3><p>대표 분식 4종으로 시작해 자금을 모아 <b>신메뉴 5종</b>을 개발하고, <b>가게 등급</b>을 높여 전설의 백년분식으로 성장시키세요.</p>' +
    '<p>2일차부터 매일 아침 <b>오픈 준비 전략(3택 1)</b>을 고를 수 있으며, <b>맞춤 토핑 요청</b>, 2화구 <b>세트 주문</b>, <b>맛집 블로거·러시 타임·단체 포장</b> 돌발 이벤트가 찾아옵니다.</p>' +
    '<p>별점 5점 또는 타이밍 성공을 이어가면 <b>콤보</b>와 <b>피버 타임</b>이 발동합니다. 단골 친밀도를 올리면 이야기와 함께 가게에 장식할 <b>단골 선물 소품</b>을 받아요.</p>' +
    '<p>2일차 이후에는 <b>🌙 야시장 90초 챌린지</b>에서 콤보 배수로 기록을 겨루고 본 가게 자금도 벌 수 있습니다.</p>' +
    '<button id="reset" class="secondary">처음부터 시작</button>');
  $("toggle-music").onclick = e => {
    game.music = !game.music;
    e.currentTarget.textContent = game.music ? "켜짐" : "꺼짐";
    e.currentTarget.setAttribute("aria-pressed", game.music);
    save(); updateMusic();
  };
  $("toggle-audio").onclick = () => { toggleSound(); settings(); };
  $("toggle-haptics").onclick = () => { game.haptics = !game.haptics; save(); if (game.haptics) haptic("tap"); settings(); };
  $("reset").onclick = () => {
    dialog("처음부터 시작할까요?", '<p>가게 자금과 영업 기록을 지우고 1일차부터 시작합니다.</p><button id="cancel-reset" class="primary">계속 플레이</button><button id="confirm-reset" class="secondary">기록 지우고 새로 시작</button>');
    $("cancel-reset").onclick = () => $("modal").close();
    $("confirm-reset").onclick = () => { game = fresh(); save(); $("modal").close(); changePage("play"); updateMusic(); };
  };
}

$("kitchen").addEventListener("click", e => {
  const button = e.target.closest("button");
  if (!button || button.disabled) return;
  sync();
  if (button.hasAttribute("data-nm-finish")) { if (game.closed && isNightMarket(game)) finishAndShowNightMarket(false); return; }
  if (button.hasAttribute("data-settle")) { if (game.closed) settlement(); return; }
  if (button.hasAttribute("data-choose")) { chooseDish(+button.dataset.choose); return; }
  const slotAttr = button.hasAttribute("data-slot") ? +button.dataset.slot : null;
  if (button.hasAttribute("data-remake")) {
    if (remakeDish(game, +button.dataset.remake, slotAttr)) { save(); render(); sfx("place"); haptic("tap"); }
    return;
  }
  if (button.hasAttribute("data-topping")) {
    const ticket = +button.dataset.topping;
    const topped = applyTopping(game, ticket, slotAttr);
    if (!topped) return;
    save(); render();
    sfx("topping"); haptic("timing-hit");
    spawnFloat("✨ " + topped.name + " +" + money(topped.bonus), "mint", stoveAnchorX(slotAttr ?? 0), 38);
    notify(topped.name + " 완성! 이제 손님에게 건네세요.", "timing-success");
    return;
  }
  if (button.hasAttribute("data-plate")) {
    const ticket = +button.dataset.plate;
    const plated = plateSetItem(game, ticket, slotAttr);
    if (!plated) return;
    save(); render();
    sfx("plate"); haptic("tap");
    spawnFloat("쟁반 보관 ✓", "mint", stoveAnchorX(slotAttr ?? 0), 40);
    notify(plated.allPlated ? "세트 쟁반 완성! 손님에게 건네주세요." : menus[plated.menu].name + "을(를) 쟁반에 담아두었어요.");
    return;
  }
  if (button.hasAttribute("data-timing")) {
    const ticket = +button.dataset.timing;
    const slot = slotAttr ?? game.stations.findIndex(k => k?.ticket === ticket);
    const k = slot >= 0 ? game.stations[slot] : null;
    const menuIdx = k ? stationMenu(game, k) : null;
    const result = tryTiming(game, ticket, slotAttr);
    if (!result) return;
    save(); render();
    if (result === "hit") {
      sfx("timing-hit"); haptic("timing-hit");
      const bonus = menuIdx !== null ? dishTimingTip(game, menuIdx) : timingTip;
      spawnFloat("완벽! +" + money(bonus), "mint", stoveAnchorX(slot < 0 ? 0 : slot), 42);
      notify("타이밍 성공! 3단계로 넘어갔어요.", "timing-success");
    } else {
      sfx("timing-miss"); haptic("error");
      notify("타이밍을 놓쳤어요. 일반 메뉴로 완성돼요.");
    }
    return;
  }
  if (button.hasAttribute("data-serve")) {
    const ticket = +button.dataset.serve;
    const result = serve(game, ticket, slotAttr);
    if (!result) return;
    showGuestReaction(ticket, result.stars);
    save(); render();
    if (result.burnt) {
      sfx("burnt"); haptic("burnt");
      spawnFloat("탄 음식 ★1", "burnt", 41, 44);
    } else {
      const kind = result.feverTriggered || result.viralTriggered || result.rushClearedNow ? "fever" : result.rankUp ? "rank-up" : "serve";
      sfx(kind); haptic(kind);
      spawnFloat("+" + money(result.amount), "gold", 41, 44, 0);
      if (result.tip > 0) spawnFloat("TIP +" + money(result.tip), "mint", 45, 34, 100);
      if (result.set) spawnFloat("🍽 " + result.set.name + "!", "gold", 35, 30, 140);
      if (result.viralTriggered) spawnFloat("🌟 입소문 폭발! +" + money(result.vipBonus), "vip", 52, 20, 180);
      if (result.rushClearedNow) spawnFloat("🔥 러시 완주! +" + money(result.rushClearBonus), "fever", 52, 24, 200);
      else if (result.feverTriggered) spawnFloat("🔥 피버 타임!", "fever", 54, 24, 200);
      else if (result.combo >= 3) spawnFloat(result.combo + " COMBO!", "coral", 36, 32, 200);
      if (result.rankUp) spawnFloat("♥ " + result.rankUp.name + " 달성!", "heart", 48, 22, 260);
      else if (result.favorite && result.stars >= 4) spawnFloat("♥ 최애 만족!", "heart", 35, 24, 250);
    }
    const payout = result.burnt ? "탄 음식 0원" : "+" + money(result.amount);
    const extras = [];
    if (result.set) extras.push(result.set.name);
    if (result.toppingTip) extras.push("토핑 성공");
    if (result.missedTopping) extras.push("토핑 누락");
    if (result.viralTriggered) extras.push("입소문 폭발!");
    if (result.rushClearedNow) extras.push("러시 완주 보너스!");
    if (result.tip) extras.push("팁 " + money(result.tip));
    if (result.combo >= 3) extras.push(result.combo + "콤보");
    if (result.feverTriggered) extras.push("피버 발동!");
    if (result.rankUp) extras.push(guests[result.guest] + " " + result.rankUp.name + " 승급!");
    const suffix = extras.length ? " (" + extras.join(" · ") + ")" : "";
    notify(guests[result.guest] + " · " + result.stars + "점 · " + payout + suffix,
      result.feverTriggered || result.viralTriggered || result.rushClearedNow ? "timing-success" : "");
    showSpecialTip(); showCelebration();
  } else {
    const ticket = +button.dataset.ticket, order = game.queue.find(q => q.id === ticket);
    const k = slotAttr != null ? game.stations[slotAttr] : game.stations.find(st => st?.ticket === ticket);
    if (!k || !order) return;
    if (!prepareStep(game, ticket, +button.dataset.step, slotAttr)) {
      const m = stationMenu(game, k);
      const next = m !== null ? menus[m].steps[k.step] : null;
      if (next) notify("먼저 ‘" + next + "’ 단계를 진행하세요.");
      sfx("error"); haptic("error");
      return;
    }
    sfx("step"); haptic("tap"); save(); render();
  }
});

$("manage").onclick = e => {
  if (e.target.closest("#open-decor")) { openDecor(); return; }
  if (e.target.closest("#launch-nm")) { openNightMarketModal(); return; }
  if (e.target.closest("#promote-shop")) {
    const res = promoteShop(game);
    if (!res) return;
    save(); render(); sfx("celebrate"); haptic("celebrate");
    notify("🏆 " + res.grade.name + " 승급 완료! 축하금 +" + money(res.reward), "timing-success");
    showCelebration();
    return;
  }
  const unlockBtn = e.target.closest("[data-unlock-menu]");
  if (unlockBtn && !unlockBtn.disabled) {
    const menuIdx = +unlockBtn.dataset.unlockMenu;
    if (unlockMenu(game, menuIdx)) {
      save(); render(); sfx("celebrate"); haptic("upgrade");
      notify("🎉 신메뉴 ‘" + menus[menuIdx].name + "’ 개발 완료! 이제 손님이 주문합니다.", "timing-success");
      showCelebration();
    }
    return;
  }
  const feat = e.target.closest("[data-featured]");
  if (feat && !feat.disabled) {
    const menuIndex = +feat.dataset.featured;
    const immediate = !game.closed && game.arrived === 0 && game.served === 0;
    if (setFeaturedMenu(game, menuIndex, !immediate)) {
      save(); render(); sfx("step"); haptic("tap");
      notify(immediate
        ? "오늘의 추천 메뉴를 " + menus[menuIndex].name + "(으)로 바꿨어요."
        : "내일의 추천 메뉴를 " + menus[menuIndex].name + "(으)로 예약했어요.");
    }
    return;
  }
  const stove = e.target.closest("[data-stove], [data-install]");
  if (stove && !stove.disabled) {
    const install = stove.hasAttribute("data-install");
    if (install ? installStove(game) : upgradeStove(game, Number(stove.dataset.stove))) {
      save(); render(); sfx("upgrade"); haptic("upgrade");
      notify(install ? "두 번째 렌지 설치 완료! 이제 2인분 세트 주문도 들어와요." : "렌지를 한 단계 개선했어요.");
    }
    return;
  }
  const btn = e.target.closest("[data-buy]");
  if (!btn || btn.disabled) return;
  const u = upgrades.find(v => v.key === btn.dataset.buy);
  if (!u || !buyUpgrade(game, u.key)) return;
  save(); render(); sfx("upgrade"); haptic("upgrade");
  if (u.key === "staff") {
    const msgs = [
      "",
      "직원을 채용했어요! 모든 조리 단계가 0.5초 짧아져요.",
      "직원 불 조절 숙련! 음식 보온 +3초 · 타이밍 구간이 넓어져요.",
      "직원 자동 밑준비 습득! 빈 화구에서 첫 주문을 자동으로 시작해요."
    ];
    notify(msgs[game.staff] || "직원 숙련도가 올랐어요!");
  } else if (u.key === "interior") notify(interiors[game.interior] + " 인테리어를 완성했어요!");
  else notify(u.name + " 개선 완료!");
};

document.querySelectorAll("i[data-icon]").forEach(el => el.innerHTML = icon(el.dataset.icon));
document.querySelectorAll("nav button").forEach(b => b.onclick = () => changePage(b.dataset.page));
$("cookbook").onclick = () => { sync(); cookbook(); };
$("settings").onclick = () => { sync(); settings(); };
$("sound").onclick = toggleSound;
$("night-market-tool").onclick = () => { sync(); openNightMarketModal(); };
$("nm-exit").onclick = () => { sync(); openNightMarketModal(); };
$("dismiss").onclick = () => { if (!adPending) $("modal").close(); };
$("modal").onclick = e => { if (e.target === $("modal") && !adPending) $("modal").close(); };
$("modal").addEventListener("cancel", e => { if (adPending) e.preventDefault(); });
$("modal").addEventListener("close", () => {
  const modal = $("modal");
  if (modal.open) return;
  if (modal.dataset.kind === "special-tip" && game.pendingTip && !adPending) {
    resolveSpecialTip(game, game.pendingTip.ticket, false);
    save();
  }
  if (modal.dataset.kind === "celebration" && game.celebration) {
    game.celebration = null;
    save();
  }
  if (modal.dataset.kind === "prep" && !game.prepResolved) {
    choosePrepCard(game, "skip");
    save();
  }
  showSpecialTip(); showCelebration(); showPrepModal();
  setClock();
});
document.addEventListener("visibilitychange", () => {
  if (document.hidden && running) { sync(); save(); }
  setClock();
  updateMusic();
});
document.addEventListener("click", e => {
  if (!e.isTrusted) return;
  musicActivated = true;
  updateMusic();
});
window.addEventListener("pagehide", () => {
  if (running) { sync(); save(); }
  running = false;
  bgm.pause();
});
window.addEventListener("pageshow", () => { setClock(); updateMusic(); });
window.addEventListener("scroll", positionNotice, { capture: true, passive: true });
window.addEventListener("resize", positionNotice);
window.addEventListener("storage", e => {
  if (e.key !== storageKey) return;
  game = load();
  if ($("modal").open) {
    $("modal").dataset.kind = "";
    $("modal").close();
  }
  adPending = false;
  render(); showSpecialTip(); showCelebration(); showPrepModal(); setClock(); updateMusic();
});
save(); render(); showSpecialTip(); showCelebration(); showPrepModal(); setInterval(sync, 100);
