// 1. Game State Variables
let studioName = "Unnamed Studio";
let beats = 0;
let totalClicks = 0;
let beatsPerSecond = 0;
let beatsPerClick = 1;

// 2A. Click Power Upgrades with Custom Icons
const clickUpgrades = [
  { id: 0, icon: "🥁", name: "Heavy Drumsticks", cost: 40, bonus: 1, purchased: false, unlocked: false },
  { id: 1, icon: "🔌", name: "Gold-Plated Cable", cost: 180, bonus: 3, purchased: false, unlocked: false },
  { id: 2, icon: "💎", name: "Diamond Stylus", cost: 750, bonus: 8, purchased: false, unlocked: false },
  { id: 3, icon: "🎛️", name: "MPC Velocity Pads", cost: 3000, bonus: 25, purchased: false, unlocked: false },
  { id: 4, icon: "🎚️", name: "Analog Preamp", cost: 12000, bonus: 75, purchased: false, unlocked: false },
  { id: 5, icon: "🎹", name: "Mechanical Synth", cost: 50000, bonus: 250, purchased: false, unlocked: false },
  { id: 6, icon: "💿", name: "Dual Turntables", cost: 200000, bonus: 900, purchased: false, unlocked: false },
  { id: 7, icon: "🏆", name: "Platinum Console", cost: 850000, bonus: 3500, purchased: false, unlocked: false },
  { id: 8, icon: "⚛️", name: "Quantum Audio Core", cost: 4000000, bonus: 15000, purchased: false, unlocked: false }
];

// 2B. Passive Studio Upgrades with Custom Icons
const upgrades = [
  { id: 0, icon: "⏱️", name: "Metronome", baseCost: 15, bps: 0.5, count: 0, unlocked: true },
  { id: 1, icon: "📼", name: "Lo-Fi Cassette Deck", baseCost: 85, bps: 2.5, count: 0, unlocked: true },
  { id: 2, icon: "🔊", name: "808 Sub-Bass", baseCost: 400, bps: 10, count: 0, unlocked: false },
  { id: 3, icon: "🎹", name: "MIDI Keyboard", baseCost: 1800, bps: 40, count: 0, unlocked: false },
  { id: 4, icon: "🎙️", name: "Vocal Booth", baseCost: 7500, bps: 150, count: 0, unlocked: false },
  { id: 5, icon: "🤖", name: "Auto-Tune Suite", baseCost: 30000, bps: 550, count: 0, unlocked: false },
  { id: 6, icon: "▶️", name: "YouTube Producer", baseCost: 125000, bps: 2100, count: 0, unlocked: false },
  { id: 7, icon: "🎧", name: "Mastering Engineer", baseCost: 550000, bps: 8500, count: 0, unlocked: false },
  { id: 8, icon: "🏢", name: "Indie Record Label", baseCost: 2400000, bps: 34000, count: 0, unlocked: false },
  { id: 9, icon: "🏟️", name: "World Stadium Tour", baseCost: 12000000, bps: 150000, count: 0, unlocked: false }
];

// 2C. Studio Achievements (24 Creative Trophies)
const achievements = [
  { id: 0, name: "Soundcheck", desc: "Tap the vinyl record for the very first time.", unlocked: false, check: () => totalClicks >= 1 },
  { id: 1, name: "Signed & Sealed", desc: "Give your music studio an official name.", unlocked: false, check: () => studioName !== "Unnamed Studio" },
  { id: 2, name: "On-Beat", desc: "Click the vinyl 25 times without losing the groove.", unlocked: false, check: () => totalClicks >= 25 },
  { id: 3, name: "Finger Drummer", desc: "Click the vinyl 150 times like an MPC pro.", unlocked: false, check: () => totalClicks >= 150 },
  { id: 4, name: "Wrist Brace Required", desc: "Click the vinyl 500 times.", unlocked: false, check: () => totalClicks >= 500 },
  { id: 5, name: "Human Metronome", desc: "Click the vinyl 2,000 times.", unlocked: false, check: () => totalClicks >= 2000 },
  { id: 6, name: "Hardware Junkie", desc: "Buy your first Click Upgrade.", unlocked: false, check: () => clickUpgrades.some(c => c.purchased) },
  { id: 7, name: "Cable Management", desc: "Unlock 4 Click Upgrades.", unlocked: false, check: () => clickUpgrades.filter(c => c.purchased).length >= 4 },
  { id: 8, name: "Custom Battlestation", desc: "Unlock 7 Click Upgrades.", unlocked: false, check: () => clickUpgrades.filter(c => c.purchased).length >= 7 },
  { id: 9, name: "God-Tier Rig", desc: "Max out all 9 Click Upgrades.", unlocked: false, check: () => clickUpgrades.every(c => c.purchased) },
  { id: 10, name: "Tick-Tock", desc: "Own 5 Metronomes.", unlocked: false, check: () => upgrades[0].count >= 5 },
  { id: 11, name: "Basement Shaker", desc: "Own 5 808 Sub-Bass units.", unlocked: false, check: () => upgrades[2].count >= 5 },
  { id: 12, name: "Pitch Perfect", desc: "Own 3 Auto-Tune Suites.", unlocked: false, check: () => upgrades[5].count >= 3 },
  { id: 13, name: "Algorithm Approved", desc: "Hire your first YouTube Producer.", unlocked: false, check: () => upgrades[6].count >= 1 },
  { id: 14, name: "Full House", desc: "Own at least 1 of every Studio Gear tier.", unlocked: false, check: () => upgrades.every(u => u.count >= 1) },
  { id: 15, name: "Gear Hoarder", desc: "Own 40 total pieces of Studio Gear.", unlocked: false, check: () => upgrades.reduce((s, u) => s + u.count, 0) >= 40 },
  { id: 16, name: "Bedroom Producer", desc: "Accumulate 1,000 Beats.", unlocked: false, check: () => beats >= 1000 },
  { id: 17, name: "Viral Snippet", desc: "Accumulate 50,000 Beats.", unlocked: false, check: () => beats >= 50000 },
  { id: 18, name: "RIAA Gold Plaque", desc: "Accumulate 500,000 Beats.", unlocked: false, check: () => beats >= 500000 },
  { id: 19, name: "Diamond Certified", desc: "Accumulate 10,000,000 Beats.", unlocked: false, check: () => beats >= 10000000 },
  { id: 20, name: "Lo-Fi Study Stream", desc: "Reach 50 Beats Per Second.", unlocked: false, check: () => beatsPerSecond >= 50 },
  { id: 21, name: "Club Banger", desc: "Reach 1,000 Beats Per Second.", unlocked: false, check: () => beatsPerSecond >= 1000 },
  { id: 22, name: "Festival Headliner", desc: "Reach 25,000 Beats Per Second.", unlocked: false, check: () => beatsPerSecond >= 25000 },
  { id: 23, name: "Global Phenom", desc: "Reach 250,000 Beats Per Second.", unlocked: false, check: () => beatsPerSecond >= 250000 }
];

// 3. Low-Latency Web Audio API Setup
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
let kickBuffer = null;
let chimeBuffer = null;
let trophyBuffer = null;

async function loadSoundEffect(url) {
  try {
    const response = await fetch(url);
    const arrayBuffer = await response.arrayBuffer();
    return await audioCtx.decodeAudioData(arrayBuffer);
  } catch (err) {
    return null;
  }
}

loadSoundEffect('kick.mp3').then(buf => kickBuffer = buf);
loadSoundEffect('chime.mp3').then(buf => chimeBuffer = buf);
loadSoundEffect('trophy.mp3').then(buf => trophyBuffer = buf);

const fallbackKick = new Audio('kick.mp3');
const fallbackChime = new Audio('chime.mp3');
const fallbackTrophy = new Audio('trophy.mp3');

function playBuffer(buffer, fallbackAudio, offset = 0.5) {
  if (audioCtx.state === 'suspended') audioCtx.resume();
  if (buffer) {
    const source = audioCtx.createBufferSource();
    const gainNode = audioCtx.createGain();
    source.buffer = buffer;
    gainNode.gain.value = 0.7;
    source.connect(gainNode);
    gainNode.connect(audioCtx.destination);
    source.start(0, offset);
  } else {
    fallbackAudio.currentTime = offset;
    fallbackAudio.volume = 0.35;
    fallbackAudio.play().catch(() => {});
  }
}

const bgMusic = new Audio('bg-music.mp3');
bgMusic.loop = true;
bgMusic.volume = 0.10;
let isMusicMuted = false;
let musicStarted = false;

// 4. DOM Elements & Tabs
const studioNameBtn = document.getElementById('studio-name-btn');
const beatsEl = document.getElementById('beats');
const bpsEl = document.getElementById('bps');
const bpcEl = document.getElementById('bpc');
const drumPadBtn = document.getElementById('drum-pad');
const metronomeOrbitEl = document.getElementById('metronome-orbit');
const studioVisualStageEl = document.getElementById('studio-visual-stage');
const clickUpgradesEl = document.getElementById('click-upgrades-list');
const upgradesListEl = document.getElementById('upgrades-list');
const achievementsListEl = document.getElementById('achievements-list');
const trophyCountEl = document.getElementById('trophy-count');
const trophyTotalEl = document.getElementById('trophy-total');

document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById(btn.dataset.tab).classList.add('active');
  });
});

// 5. Helper & Visual Stage Render Functions
function getUpgradeCost(upgrade) {
  return Math.floor(upgrade.baseCost * Math.pow(1.15, upgrade.count));
}

function recalculateStats() {
  beatsPerSecond = upgrades.reduce((total, item) => total + (item.bps * item.count), 0);
  beatsPerClick = 1 + clickUpgrades.reduce((total, item) => item.purchased ? total + item.bonus : total, 0);
}

function renderVisualStage() {
  metronomeOrbitEl.innerHTML = '';
  const metronomeCount = Math.min(upgrades[0].count, 36);
  for (let i = 0; i < metronomeCount; i++) {
    const angle = (360 / metronomeCount) * i;
    const needle = document.createElement('span');
    needle.className = 'orbit-needle';
    needle.textContent = '⏱️';
    needle.style.transform = `translate(-50%, -50%) rotate(${angle}deg) translateY(-142px)`;
    metronomeOrbitEl.appendChild(needle);
  }

  studioVisualStageEl.innerHTML = '';
  const ownedGear = upgrades.slice(1).filter(u => u.count > 0);
  if (ownedGear.length === 0 && upgrades[0].count === 0) {
    studioVisualStageEl.innerHTML = '<p style="color:#64748b; font-size:0.78rem; margin:auto;">Buy Studio Gear to fill your studio stage with instruments...</p>';
    return;
  }
  if (ownedGear.length === 0 && upgrades[0].count > 0) {
    studioVisualStageEl.innerHTML = `<p style="color:#38bdf8; font-size:0.78rem; margin:auto;">${upgrades[0].count} Metronome${upgrades[0].count > 1 ? 's' : ''} orbiting your vinyl!</p>`;
    return;
  }

  ownedGear.forEach(gear => {
    const row = document.createElement('div');
    row.className = 'visual-row';
    const displayCount = Math.min(gear.count, 16);
    row.innerHTML = `<span class="visual-row-label">${gear.name}:</span> ${gear.icon.repeat(displayCount)}${gear.count > 16 ? ' +' + (gear.count - 16) : ''}`;
    studioVisualStageEl.appendChild(row);
  });
}

function renderClickUpgrades() {
  clickUpgradesEl.innerHTML = '';
  const visibleItems = clickUpgrades.filter(item => item.unlocked || item.purchased);

  if (visibleItems.length === 0) {
    clickUpgradesEl.innerHTML = '<p style="color:#9ca3af; font-size:0.8rem; grid-column:1/-1;">Buy your first Studio Gear to unlock click upgrades...</p>';
    return;
  }

  visibleItems.forEach((item) => {
    const btn = document.createElement('button');
    btn.className = item.purchased ? 'click-tile purchased' : 'click-tile';
    btn.dataset.id = item.id;
    btn.disabled = item.purchased || beats < item.cost;
    btn.innerHTML = `<span class="tile-icon">${item.icon}</span><h3>${item.name}</h3><p>${item.purchased ? 'OWNED (+' + item.bonus.toLocaleString() + ')' : item.cost.toLocaleString() + ' (+' + item.bonus.toLocaleString() + ')'}</p>`;
    btn.addEventListener('click', () => buyClickUpgrade(item.id));
    clickUpgradesEl.appendChild(btn);
  });
}

function renderShop() {
  upgradesListEl.innerHTML = '';
  const visibleUpgrades = upgrades.filter(u => u.unlocked || u.count > 0);

  visibleUpgrades.forEach((upgrade) => {
    const cost = getUpgradeCost(upgrade);
    const btn = document.createElement('button');
    btn.className = 'upgrade-card';
    btn.dataset.id = upgrade.id;
    btn.disabled = beats < cost;
    btn.innerHTML = `<div class="gear-icon-badge">${upgrade.icon}</div><div class="upgrade-info"><h3>${upgrade.name}</h3><p>Cost: ${cost.toLocaleString()} | +${upgrade.bps.toLocaleString()} BPS</p></div><div class="upgrade-count">${upgrade.count}</div>`;
    btn.addEventListener('click', () => buyUpgrade(upgrade.id));
    upgradesListEl.appendChild(btn);
  });
}

function renderAchievements() {
  achievementsListEl.innerHTML = '';
  let unlockedCount = 0;
  achievements.forEach((ach) => {
    if (ach.unlocked) unlockedCount++;
    const card = document.createElement('div');
    card.className = ach.unlocked ? 'achievement-card unlocked' : 'achievement-card';
    card.innerHTML = `<div class="achievement-badge">${ach.unlocked ? '&#127942;' : '&#128274;'}</div><div><h3>${ach.unlocked ? ach.name : '???'}</h3><p>${ach.desc}</p></div>`;
    achievementsListEl.appendChild(card);
  });
  trophyCountEl.textContent = unlockedCount;
  trophyTotalEl.textContent = achievements.length;
}

let achToastTimeout;
function showAchievementBanner(ach) {
  const toast = document.getElementById('achievement-toast');
  document.getElementById('achievement-title').textContent = ach.name;
  document.getElementById('achievement-desc').textContent = ach.desc;
  playBuffer(trophyBuffer, fallbackTrophy, 0.0);
  toast.classList.add('show');
  clearTimeout(achToastTimeout);
  achToastTimeout = setTimeout(() => toast.classList.remove('show'), 3500);
}

function checkAchievements() {
  let newlyUnlocked = false;
  achievements.forEach((ach) => {
    if (!ach.unlocked && ach.check()) {
      ach.unlocked = true;
      newlyUnlocked = true;
      showAchievementBanner(ach);
    }
  });
  if (newlyUnlocked) renderAchievements();
}

function updateUI() {
  beatsEl.textContent = Math.floor(beats).toLocaleString();
  bpsEl.textContent = beatsPerSecond.toLocaleString(undefined, { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  bpcEl.textContent = beatsPerClick.toLocaleString();
  studioNameBtn.innerHTML = `${studioName} &#9998;`;

  const totalGearOwned = upgrades.reduce((s, u) => s + u.count, 0);
  document.getElementById('stat-clicks').textContent = totalClicks.toLocaleString();
  document.getElementById('stat-gear').textContent = totalGearOwned.toLocaleString();
  document.getElementById('stat-click-upg').textContent = clickUpgrades.filter(c => c.purchased).length;
  document.getElementById('stat-bps').textContent = beatsPerSecond.toLocaleString(undefined, { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  document.getElementById('stat-bpc').textContent = beatsPerClick.toLocaleString();

  let newClickUpgRevealed = false;
  clickUpgrades.forEach((item, index) => {
    if (!item.unlocked) {
      if (index < 2 && totalGearOwned >= 1) {
        item.unlocked = true;
        newClickUpgRevealed = true;
      } else if (index >= 2 && beats >= item.cost * 0.5) {
        item.unlocked = true;
        newClickUpgRevealed = true;
      }
    }
  });
  if (newClickUpgRevealed) renderClickUpgrades();

  clickUpgradesEl.querySelectorAll('.click-tile').forEach(tile => {
    const item = clickUpgrades.find(u => u.id === Number(tile.dataset.id));
    if (item) tile.disabled = item.purchased || beats < item.cost;
  });

  let newShopItemRevealed = false;
  upgrades.forEach(u => {
    if (!u.unlocked && beats >= u.baseCost * 0.5) {
      u.unlocked = true;
      newShopItemRevealed = true;
    }
  });
  if (newShopItemRevealed) renderShop();

  upgradesListEl.querySelectorAll('.upgrade-card').forEach(btn => {
    const upgrade = upgrades.find(u => u.id === Number(btn.dataset.id));
    if (upgrade) btn.disabled = beats < getUpgradeCost(upgrade);
  });

  checkAchievements();
}

// 6. Player Actions
studioNameBtn.addEventListener('click', () => {
  const newName = prompt("Enter a name for your music studio:", studioName);
  if (newName !== null && newName.trim() !== "") {
    studioName = newName.trim().replace(/[<>]/g, '').slice(0, 28);
    saveGame(true);
    updateUI();
  }
});

drumPadBtn.addEventListener('click', (event) => {
  if (!musicStarted && !isMusicMuted) {
    bgMusic.play().catch(() => {});
    musicStarted = true;
  }
  beats += beatsPerClick;
  totalClicks += 1;
  playBuffer(kickBuffer, fallbackKick);
  spawnFloatingText(event.clientX, event.clientY, `+${beatsPerClick.toLocaleString()}`);
  updateUI();
});

function spawnFloatingText(x, y, text) {
  const plusEl = document.createElement('span');
  plusEl.className = 'floating-plus';
  plusEl.textContent = text;
  const rect = drumPadBtn.getBoundingClientRect();
  plusEl.style.left = (x || rect.left + rect.width / 2) + 'px';
  plusEl.style.top = (y || rect.top + rect.height / 2) + 'px';
  document.body.appendChild(plusEl);
  setTimeout(() => plusEl.remove(), 800);
}

function buyClickUpgrade(id) {
  const item = clickUpgrades.find(u => u.id === id);
  if (item && !item.purchased && beats >= item.cost) {
    beats -= item.cost;
    item.purchased = true;
    playBuffer(chimeBuffer, fallbackChime);
    recalculateStats();
    renderClickUpgrades();
    updateUI();
  }
}

function buyUpgrade(id) {
  const upgrade = upgrades.find(u => u.id === id);
  const cost = getUpgradeCost(upgrade);
  if (beats >= cost) {
    beats -= cost;
    upgrade.count += 1;
    playBuffer(chimeBuffer, fallbackChime);
    recalculateStats();
    renderShop();
    renderVisualStage();
    updateUI();
  }
}

// 7. Music, Save & Reset System
const musicBtn = document.getElementById('music-btn');
musicBtn.addEventListener('click', () => {
  isMusicMuted = !isMusicMuted;
  if (isMusicMuted) {
    bgMusic.pause();
    musicBtn.textContent = 'Music: OFF';
  } else {
    bgMusic.play().catch(() => {});
    musicStarted = true;
    musicBtn.textContent = 'Music: ON';
  }
});

let toastTimeout;
function saveGame(showToast = true) {
  const saveData = {
    studioName,
    beats,
    totalClicks,
    counts: upgrades.map(u => u.count),
    upgradesUnlocked: upgrades.map(u => u.unlocked),
    clickPurchased: clickUpgrades.map(c => c.purchased),
    clickUnlocked: clickUpgrades.map(c => c.unlocked),
    unlockedAchievements: achievements.map(a => a.unlocked)
  };
  localStorage.setItem('beatClickerSave', JSON.stringify(saveData));
  if (showToast) {
    const toast = document.getElementById('save-toast');
    if (toast) {
      toast.classList.add('show');
      clearTimeout(toastTimeout);
      toastTimeout = setTimeout(() => toast.classList.remove('show'), 2000);
    }
  }
}

document.getElementById('save-btn').addEventListener('click', () => saveGame(true));

document.getElementById('reset-btn').addEventListener('click', () => {
  if (confirm('Reset all progress?')) {
    localStorage.removeItem('beatClickerSave');
    studioName = "Unnamed Studio";
    beats = 0;
    totalClicks = 0;
    upgrades.forEach((u, i) => { u.count = 0; u.unlocked = i < 2; });
    clickUpgrades.forEach(c => { c.purchased = false; c.unlocked = false; });
    achievements.forEach(a => a.unlocked = false);
    recalculateStats();
    renderClickUpgrades();
    renderShop();
    renderVisualStage();
    renderAchievements();
    updateUI();
  }
});

function loadGame() {
  const saved = localStorage.getItem('beatClickerSave');
  if (saved) {
    const data = JSON.parse(saved);
    if (data.studioName) studioName = data.studioName;
    beats = data.beats || 0;
    totalClicks = data.totalClicks || 0;
    if (data.counts) data.counts.forEach((count, i) => { if (upgrades[i]) upgrades[i].count = count; });
    if (data.upgradesUnlocked) data.upgradesUnlocked.forEach((st, i) => { if (upgrades[i]) upgrades[i].unlocked = st || i < 2; });
    if (data.clickPurchased) data.clickPurchased.forEach((st, i) => { if (clickUpgrades[i]) clickUpgrades[i].purchased = st; });
    if (data.clickUnlocked) data.clickUnlocked.forEach((st, i) => { if (clickUpgrades[i]) clickUpgrades[i].unlocked = st; });
    if (data.unlockedAchievements) data.unlockedAchievements.forEach((st, i) => { if (achievements[i]) achievements[i].unlocked = st; });
    recalculateStats();
  }
}

// 8. Main Game Loop & 30-Second Auto-Save
setInterval(() => {
  if (beatsPerSecond > 0) {
    beats += beatsPerSecond / 10;
    updateUI();
  }
}, 100);

setInterval(() => saveGame(true), 30000);

// Initialize Game
loadGame();
renderClickUpgrades();
renderShop();
renderVisualStage();
renderAchievements();
updateUI();
