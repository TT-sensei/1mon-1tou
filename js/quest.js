import { StorageManager, AnswerChecker } from 'https://tt-sensei.github.io/edu-components/index.js';
import { renderCard, cardImage } from './card-render.js';
import { ensureFourChoices } from './four-choice.js';
import '../data/questions/all-grades.js';
import '../data/questions/additional-math.js';
import '../data/questions/additional-core.js';
import '../data/questions/additional-grade1.js';
import '../data/questions/additional-grade2.js';
import '../data/questions/additional-grade3.js';
import '../data/questions/additional-grade4.js';
import '../data/questions/additional-grade5.js';
import '../data/questions/additional-grade6.js';
import '../data/questions/additional-core-round2.js';
import '../data/questions/additional-core-round3.js';
import '../data/questions/additional-core-round4.js';
import '../data/questions/additional-core-round5.js';
import '../data/questions/additional-core-round6.js';
import '../data/questions/additional-core-round7.js';
import '../data/questions/additional-core-round8.js';
import '../data/questions/additional-core-round9.js';
import '../data/questions/additional-core-round10.js';
import '../data/questions/additional-core-round11.js';
import '../data/questions/additional-core-round12.js';
import '../data/questions/additional-core-round13.js';
// 2026-12-15：漢字の書き取り問題（第14弾）を廃止したため読み込まない。
import '../data/questions/additional-core-round15.js';
import '../data/questions/additional-core-round16.js';
import '../data/questions/additional-core-round17.js';
import '../data/questions/additional-core-round18.js';
import '../data/questions/additional-core-round19.js';
import '../data/questions/additional-core-round20.js';
import '../data/questions/additional-core-round21.js';
import '../data/questions/additional-core-round22.js';
import '../data/questions/additional-core-round23.js';
import '../data/questions/additional-core-round24.js';
import '../data/questions/additional-core-round25.js';
import '../data/questions/additional-core-round26.js';
import '../data/questions/additional-core-round27.js';
import '../data/questions/additional-core-round28.js';
import '../data/questions/additional-core-round29.js';
import '../data/questions/additional-core-round30.js';
import '../data/questions/additional-core-round31.js';
import '../data/questions/additional-core-round32.js';
import '../data/questions/additional-core-round33.js';
import '../data/questions/additional-core-round34.js';
import '../data/questions/additional-core-round35.js';
import '../data/questions/additional-core-round36.js';

const $ = (selector) => document.querySelector(selector);
const store = new StorageManager('1mon-1tou-quest');
const checker = new AnswerChecker({ eventTarget: window });
const QUESTION_CATALOG = {
  1: ['国語', '算数', '生活'],
  2: ['国語', '算数', '生活'],
  3: ['国語', '算数', '理科', '社会', '英語'],
  4: ['国語', '算数', '理科', '社会', '英語'],
  5: ['国語', '算数', '理科', '社会', '英語', '家庭'],
  6: ['国語', '算数', '理科', '社会', '英語', '家庭']
};
const BG_BASE = 'https://tt-sensei.github.io/navi-character-/assets/fantasy/cards/backgrounds/';
const WORLDS = [
  { id: 'forest', name: 'はじまりの森', icon: '🌲', bg: 'forest.jpeg', hpBonus: 0 },
  { id: 'sea', name: 'なみの海辺', icon: '🌊', bg: 'sea.jpeg', hpBonus: 0 },
  { id: 'volcano', name: 'ほのおの火山', icon: '🌋', bg: 'volcano-light.jpeg', hpBonus: 2 },
  { id: 'snow', name: 'こおりの雪原', icon: '❄', bg: 'snowfield.jpeg', hpBonus: 2 }
];
const STARTER_CARDS = ['purun-little-magic-slime', 'komorin-little-night-bat', 'kinoko-apple-mushroom'];
const SUBJECT_ICON = { '国語': '📖', '算数': '＋', '理科': '✦', '社会': '⌖', '英語': 'A', '生活': '❀', '家庭': '🏠' };
const RANK_NAME = { zako: 'ナビアン', evolved: 'エボナビ', lastevo: 'ラスエボ', boss: 'ボスナビ' };
const STAGE_NAME = ['ナビアン', 'エボナビ', 'ラスエボ'];
const EVOLVE_XP = [30, 100];
const CARD_DAMAGE = { zako: 2, evolved: 3, lastevo: 4, boss: 4 };
const LAST_EVOLUTION_MAP = (typeof window !== 'undefined' && window.LAST_EVOLUTION_MAP) || {};
const MAX_TEAM = 5;
// カードのスキルはモンスターごとに固定。IDから決まるので、図鑑でもバトルでも同じスキルになる。
const SKILLS = {
  attack: { name: 'こうげき', icon: '⚔', short: '大きなダメージ', role: 'パワー型' },
  heal: { name: 'かいふく', icon: '✚', short: 'チームパワーを回復', role: 'サポート型' },
  guard: { name: 'まもり', icon: '⛨', short: '次の攻撃をふせぐ', role: 'ガード型' },
  wise: { name: 'さくせん', icon: '✦', short: 'ヒントを先に見られる', role: 'テクニック型' },
  cheer: { name: 'おうえん', icon: '♪', short: '次のカードを2倍に', role: 'サポート型' }
};
const SKILL_POOL = ['attack', 'attack', 'attack', 'attack', 'heal', 'guard', 'wise', 'cheer'];
const CHARGE_COST = { zako: 4, evolved: 5, lastevo: 3, boss: 6 };
function skillFor(monster) {
  const text = String((monster && monster.id) || '');
  let hash = 0;
  for (let i = 0; i < text.length; i += 1) hash = (hash * 31 + text.charCodeAt(i)) >>> 0;
  return SKILL_POOL[hash % SKILL_POOL.length];
}
const monsterCatalog = Array.isArray(window.BATTLE_MONSTERS) ? window.BATTLE_MONSTERS : [];
const monsterById = new Map(monsterCatalog.map((monster) => [monster.id, monster]));
// 図鑑に並ぶのは「系統（ザコ）」と「ボス」。エボル・ラスエボは系統の進化形として扱う。
const collectionLines = monsterCatalog.filter((monster) => monster.rank === 'zako' || monster.rank === 'boss');
const COLLECTIBLE_TOTAL = collectionLines.length;
function baseIdOf(id) {
  if (!id) return id;
  if (id.endsWith('-evolved')) {
    const base = id.slice(0, -'-evolved'.length);
    if (monsterById.has(base)) return base;
  }
  if (id.endsWith('-lastevo')) {
    const base = Object.keys(LAST_EVOLUTION_MAP).find((key) => LAST_EVOLUTION_MAP[key] === id);
    if (base) return base;
  }
  return id;
}
function stageOf(id) {
  const monster = monsterById.get(id);
  if (!monster || monster.rank !== 'zako') return 0;
  const stage = Number(state && state.stage ? state.stage[id] : 0) || 0;
  return Math.max(0, Math.min(2, stage));
}
function formMonsterFor(id, stage) {
  const base = monsterById.get(id);
  if (!base || base.rank !== 'zako') return base || null;
  if (stage >= 2) {
    const lastId = LAST_EVOLUTION_MAP[id];
    const last = lastId && monsterById.get(lastId);
    if (last) return last;
  }
  if (stage >= 1) {
    const evolved = monsterById.get(id + '-evolved');
    if (evolved) return evolved;
  }
  return base;
}
function evolveNeedXp(id) {
  const stage = stageOf(id);
  if (stage >= 2) return null;
  return EVOLVE_XP[stage];
}
function canEvolve(id) {
  const monster = monsterById.get(id);
  if (!monster || monster.rank !== 'zako') return false;
  if (!state.owned.includes(id)) return false;
  const need = evolveNeedXp(id);
  if (need === null) return false;
  return (Number(state.xp[id]) || 0) >= need;
}
const defaults = {
  points: 0,
  owned: STARTER_CARDS.slice(),
  team: STARTER_CARDS.slice(),
  xp: {},
  stage: {},
  world: 'forest',
  favorites: [],
  review: {},
  dailyRewards: {},
  stats: { totalCorrect: 0, firstTryCorrect: 0, questsCleared: 0, masteredReview: 0, sessions: 0, wrongAttempts: 0 }
};
// 効果音（sounds-recipe- のレシピを利用。読み込めなくても学習本体は続く）
let soundOn = true;
let furiganaOn = true;
try {
  soundOn = localStorage.getItem('edu:1mon-1tou-quest:sound') !== 'off';
  furiganaOn = localStorage.getItem('edu:1mon-1tou-quest:furigana') !== 'off';
} catch (e) { /* 既定値のまま */ }
let soundRecipes = [];
import('https://tt-sensei.github.io/sounds-recipe-/sounds.js')
  .then((mod) => { soundRecipes = Array.isArray(mod.soundList) ? mod.soundList : []; })
  .catch(() => { soundRecipes = []; });
let audioCtx = null;
function playSe(id) {
  if (!soundOn || !soundRecipes.length) return;
  const recipe = soundRecipes.find((item) => item.id === id);
  if (!recipe) return;
  try {
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      audioCtx = new AC();
    }
    if (audioCtx.state === 'suspended') audioCtx.resume();
    recipe.play(audioCtx, 0.7);
  } catch (e) { /* 音が出なくても続ける */ }
}
function syncHeaderToggles() {
  const fb = $('#furiganaBtn');
  if (fb) { fb.textContent = 'ふりがな ' + (furiganaOn ? 'ON' : 'OFF'); fb.setAttribute('aria-pressed', String(furiganaOn)); }
  const sb = $('#soundBtn');
  if (sb) { sb.textContent = soundOn ? '🔊 音 ON' : '🔇 音 OFF'; sb.setAttribute('aria-pressed', String(soundOn)); }
}
function syncFuriganaMode() {
  const on = furiganaOn && active && (Number(active.grade) <= 2 || active.subject === '理科' || active.subject === '社会');
  document.body.dataset.furigana = on ? 'on' : 'off';
  if (window.NaviFurigana) window.NaviFurigana.refresh();
}

let state = readState();
let selectedGrade = 1;
let selectedSubject = '国語';
let selectedCategory = '';
let setupBanks = {};
let selectedWorld = state.world || 'forest';
let runMode = 'quest';
let active = null;
let lastConfig = null;
let collectionFilter = 'all';
let collectionLimit = 24;
let collectionSearch = '';
let toastTimer = null;
let setupCounts = {};
let setupRenderId = 0;

function readState() {
  const saved = store.load('progress', null) || {};
  const validIds = new Set(monsterCatalog.map((monster) => monster.id));
  // 進化形（エボル・ラスエボ）を単独カードとして所持していた旧データは、系統（ベース）＋進化段階へ移行する。
  const stage = {};
  if (saved.stage && typeof saved.stage === 'object') {
    Object.entries(saved.stage).forEach(([id, value]) => {
      const monster = monsterById.get(id);
      if (monster && monster.rank === 'zako') stage[id] = Math.max(0, Math.min(2, Number(value) || 0));
    });
  }
  const lineIdOf = (id) => {
    if (!validIds.has(id)) return null;
    const monster = monsterById.get(id);
    if (monster && (monster.rank === 'evolved' || monster.rank === 'lastevo')) {
      const base = baseIdOf(id);
      return monsterById.has(base) ? base : null;
    }
    return id;
  };
  const noteFormStage = (id) => {
    const monster = monsterById.get(id);
    if (!monster || (monster.rank !== 'evolved' && monster.rank !== 'lastevo')) return;
    const base = lineIdOf(id);
    if (base) stage[base] = Math.max(stage[base] || 0, monster.rank === 'lastevo' ? 2 : 1);
  };
  const ownedSaved = Array.isArray(saved.owned) ? saved.owned.filter((id) => validIds.has(id)).map((id) => { noteFormStage(id); return lineIdOf(id); }).filter(Boolean) : [];
  const owned = Array.from(new Set(ownedSaved.length ? ownedSaved : STARTER_CARDS)).filter((id) => validIds.has(id)).slice(0, COLLECTIBLE_TOTAL);
  const teamSaved = Array.isArray(saved.team) ? saved.team.map(lineIdOf).filter((id) => id && owned.includes(id)) : [];
  const team = Array.from(new Set(teamSaved)).slice(0, MAX_TEAM);
  const xp = {};
  if (saved.xp && typeof saved.xp === 'object') {
    Object.entries(saved.xp).forEach(([id, value]) => {
      const line = lineIdOf(id);
      if (!line) return;
      const amount = Math.max(0, Number(value) || 0);
      xp[line] = Math.max(xp[line] || 0, amount);
    });
  }
  const favorites = Array.isArray(saved.favorites) ? Array.from(new Set(saved.favorites.map(lineIdOf).filter(Boolean))) : [];
  return {
    ...defaults,
    ...saved,
    points: Math.max(0, Number(saved.points) || 0),
    owned: owned.length ? owned : STARTER_CARDS.filter((id) => validIds.has(id)),
    team: team.length ? team : owned.slice(0, MAX_TEAM),
    xp,
    stage,
    review: saved.review && typeof saved.review === 'object' ? saved.review : {},
    dailyRewards: saved.dailyRewards && typeof saved.dailyRewards === 'object' ? saved.dailyRewards : {},
    world: WORLDS.some((w) => w.id === saved.world) ? saved.world : 'forest',
    favorites,
    stats: { ...defaults.stats, ...(saved.stats || {}) }
  };
}

function saveState() {
  store.save('progress', state);
  updateHeader();
}

function levelFor(xp) {
  return Math.min(5, 1 + Math.floor(Math.max(0, Number(xp) || 0) / 5));
}

function cardFor(id) {
  const monster = monsterById.get(id);
  if (!monster) return null;
  const stage = stageOf(id);
  const form = formMonsterFor(id, stage) || monster;
  const questLevel = levelFor(state.xp[monster.id] || 0);
  const skill = skillFor(monster);
  return {
    ...form,
    id: monster.id,
    monsterId: form.id,
    formId: form.id,
    stage,
    subject: monster.subject,
    rarity: form.rank === 'boss' ? 'boss' : (form.rank === 'evolved' || form.rank === 'lastevo') ? 'rare' : 'normal',
    skill,
    questLevel,
    skillName: (questLevel >= 5 ? '真・' : '') + (SKILLS[skill] || SKILLS.attack).name,
    skillIcon: (SKILLS[skill] || SKILLS.attack).icon,
    effect: form.rank === 'boss' ? 'rainbow' : form.rank === 'lastevo' ? 'rainbow' : form.rank === 'evolved' ? 'holo' : 'normal',
    background: form.rank === 'boss' ? 'palace' : (form.rank === 'evolved' || form.rank === 'lastevo') ? 'hill' : 'forest'
  };
}

function rawCardFor(id) {
  const monster = monsterById.get(id);
  if (!monster) return null;
  const skill = skillFor(monster);
  return {
    ...monster,
    id: monster.id,
    monsterId: monster.id,
    formId: monster.id,
    stage: 0,
    rarity: monster.rank === 'boss' ? 'boss' : (monster.rank === 'evolved' || monster.rank === 'lastevo') ? 'rare' : 'normal',
    skill,
    questLevel: 0,
    skillName: (SKILLS[skill] || SKILLS.attack).name,
    skillIcon: (SKILLS[skill] || SKILLS.attack).icon,
    effect: monster.rank === 'boss' ? 'rainbow' : monster.rank === 'evolved' ? 'holo' : 'normal',
    background: monster.rank === 'boss' ? 'palace' : monster.rank === 'evolved' ? 'hill' : 'forest'
  };
}

function teamIds() {
  const valid = state.team.filter((id) => state.owned.includes(id) && monsterById.has(id)).slice(0, MAX_TEAM);
  return valid.length ? valid : state.owned.filter((id) => monsterById.has(id)).slice(0, MAX_TEAM);
}

function updateHeader() {
  const points = String(state.points);
  const ownedCount = state.owned.length;
  if ($('#topPoints')) $('#topPoints').textContent = points;
  if ($('#topOwned')) $('#topOwned').innerHTML = ownedCount + '<small> / ' + COLLECTIBLE_TOTAL + '</small>';
  if ($('#statCorrect')) $('#statCorrect').textContent = String(state.stats.totalCorrect || 0);
  if ($('#statClears')) $('#statClears').textContent = String(state.stats.questsCleared || 0);
  if ($('#statCollection')) $('#statCollection').textContent = ownedCount + ' / ' + COLLECTIBLE_TOTAL;
  if ($('#statMistakes')) $('#statMistakes').textContent = String(Object.keys(state.review).length);
  if ($('#collectionPoints')) $('#collectionPoints').textContent = points;
  fillHomeExtras();
}

function fillHomeExtras() {
  const today = worldFor(todayWorldId());
  const tImg = $('#todayWorldImg');
  if (tImg) { tImg.src = BG_BASE + today.bg; tImg.alt = today.name; }
  const tName = $('#todayWorldName');
  if (tName) tName.textContent = today.icon + ' ' + today.name;
  const tNote = $('#todayWorldNote');
  if (tNote) tNote.textContent = today.hpBonus ? '敵が少し強いワールド。育ったカードで挑戦！' : '敵の強さはふつう。はじめての冒険にもぴったり。';
  const ownedCount = state.owned.length;
  const total = COLLECTIBLE_TOTAL;
  const bar = $('#collectionProgressBar');
  if (bar) bar.style.width = Math.round(ownedCount / total * 100) + '%';
  const pText = $('#collectionProgressText');
  if (pText) pText.textContent = ownedCount + ' / ' + total;
  const pNote = $('#collectionProgressNote');
  if (pNote) {
    const milestones = [10, 30, 50, 100, 150, 200, total];
    const next = milestones.find((m) => ownedCount < m);
    pNote.textContent = next ? ('あと ' + (next - ownedCount) + ' 体で ' + next + ' 体に届くよ。クエストやカードパックで、仲間を増やそう。') : 'ぜんぶ集まった！ 図鑑コンプリート、おめでとう！';
  }
}

function showScreen(id) {
  if (id !== 'screen-battle' && id !== 'screen-result') {
    document.body.dataset.furigana = 'off';
    if (window.NaviFurigana) window.NaviFurigana.refresh();
  }
  document.querySelectorAll('.screen').forEach((screen) => {
    screen.classList.toggle('active', screen.id === id);
    screen.hidden = screen.id !== id;
  });
  window.scrollTo({ top: 0, behavior: 'auto' });
  if (id === 'screen-home') renderHome();
  if (id === 'screen-training') renderTraining();
  if (id === 'screen-team') renderTeam();
  if (id === 'screen-collection') renderCollection();
  updateHeader();
}

function notify(message) {
  const el = $('#toast');
  if (!el) return;
  el.textContent = message;
  el.classList.add('show');
  if (toastTimer) window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => el.classList.remove('show'), 2200);
}

function renderHome() {
  updateHeader();
  const ids = teamIds();
  $('#heroCardStack').innerHTML = ids.map((id) => {
    const card = cardFor(id);
    return '<div class="hero-card">' + renderCard(card, { showInfo: false }) + '<span class="hero-card-name">' + card.name + '</span></div>';
  }).join('');
  const favEl = $('#homeFavorites');
  if (favEl) {
    const favs = (state.favorites || []).filter((id) => state.owned.includes(id)).slice(0, 5);
    favEl.innerHTML = favs.length
      ? favs.map((id) => { const c = cardFor(id); return '<div class="home-fav-item">' + renderCard(c, { mini: true, showInfo: false }) + '<span>' + c.name + ' Lv.' + c.questLevel + '</span></div>'; }).join('')
      : '<p class="muted home-fav-empty">まだいないよ。カード図鑑で、気に入ったカードの☆を押してみよう。</p>';
  }
}

function openSetup(mode) {
  runMode = mode || 'quest';
  if (!QUESTION_CATALOG[selectedGrade]) selectedGrade = Number(Object.keys(QUESTION_CATALOG)[0]) || 1;
  showScreen('screen-setup');
  renderSetup();
}

async function loadQuestions(grade, subjectName) {
  const subject = window.GAME_SUBJECTS && window.GAME_SUBJECTS[subjectName];
  if (!subject) return [];
  const key = String(grade) + '-' + subject.id;
  const normalize = (bank) => {
    const extra = window.QUESTION_BANK_EXTRA && Array.isArray(window.QUESTION_BANK_EXTRA[key])
      ? window.QUESTION_BANK_EXTRA[key]
      : [];
    const seenQuestions = new Set();
    const unique = (Array.isArray(bank) ? bank : []).concat(extra)
      .map((q) => ({ ...q, grade: q.grade || grade, subject: q.subject || subjectName }))
      .filter((q) => {
        const answerKey = String(q.answer || '').replace(/\s+/g, '').replace(/^([0-9][0-9.,]*)(m|cm|mm|km|g|kg|L|mL|円|個|人|枚|本|台|度|℃|%|％)$/, '$1');
        const key = String(q.question || '').replace(/\s+/g, '') + '|' + answerKey;
        if (seenQuestions.has(key)) return false;
        seenQuestions.add(key);
        return true;
      });
    return ensureFourChoices(unique);
  };
  if (window.QUESTION_BANK && Array.isArray(window.QUESTION_BANK[key])) {
    return normalize(window.QUESTION_BANK[key]);
  }
  try {
    await import('../data/questions/grade' + grade + '/' + subject.id + '.js');
  } catch (_) {
    return normalize([]);
  }
  const bank = window.QUESTION_BANK && window.QUESTION_BANK[key];
  return normalize(bank);
}

function createButton(label, className, attrs) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = className;
  button.textContent = label;
  Object.keys(attrs || {}).forEach((key) => button.setAttribute(key, attrs[key]));
  return button;
}

async function renderSetup() {
  const thisRender = ++setupRenderId;
  const gradeForRender = selectedGrade;
  const availableGrades = Object.keys(QUESTION_CATALOG).map(Number);
  $('#gradeChoices').innerHTML = '';
  availableGrades.forEach((grade) => {
    const button = createButton(grade + '年生', 'grade-choice' + (grade === gradeForRender ? ' selected' : ''), { 'data-grade': grade, 'aria-pressed': String(grade === gradeForRender) });
    const note = document.createElement('small');
    note.textContent = (QUESTION_CATALOG[grade] || []).length + '教科から選べます';
    button.appendChild(note);
    $('#gradeChoices').appendChild(button);
  });
  const names = QUESTION_CATALOG[gradeForRender] || [];
  const results = await Promise.all(names.map(async (name) => ({ name, questions: await loadQuestions(gradeForRender, name) })));
  if (thisRender !== setupRenderId || gradeForRender !== selectedGrade) return;
  setupCounts = {};
  results.forEach((result) => { setupCounts[result.name] = result.questions.length; });
  const usable = results.filter((result) => result.questions.length > 0);
  if (!usable.some((result) => result.name === selectedSubject) && selectedSubject !== '__mix') {
    selectedSubject = usable.length ? usable[0].name : '__mix';
  }
  $('#subjectChoices').innerHTML = '';
  usable.forEach((result) => {
    const button = createButton('', 'subject-choice' + (selectedSubject === result.name ? ' selected' : ''), { 'data-subject': result.name, 'aria-pressed': String(selectedSubject === result.name) });
    button.innerHTML = '<span class="subject-symbol">' + (SUBJECT_ICON[result.name] || '✦') + '</span><span>' + result.name + '</span><small>' + result.questions.length + '問</small>';
    $('#subjectChoices').appendChild(button);
  });
  const mixedCount = results.reduce((sum, result) => sum + result.questions.length, 0);
  const mixed = createButton('', 'subject-choice mix' + (selectedSubject === '__mix' ? ' selected' : ''), { 'data-subject': '__mix', 'aria-pressed': String(selectedSubject === '__mix') });
  mixed.innerHTML = '<span class="subject-symbol">✧</span><span>ミックス</span><small>全教科から出題</small>';
  $('#subjectChoices').appendChild(mixed);
  setupBanks = {};
  results.forEach((result) => { setupBanks[result.name] = result.questions; });
  const catCounts = {};
  if (selectedSubject !== '__mix') {
    (setupBanks[selectedSubject] || []).forEach((q) => { const c = q.cat || 'その他'; catCounts[c] = (catCounts[c] || 0) + 1; });
  }
  const catNames = Object.keys(catCounts).filter((c) => catCounts[c] >= 3).sort((a, b) => (a === 'その他' ? 1 : 0) - (b === 'その他' ? 1 : 0));
  if (selectedCategory && !catNames.includes(selectedCategory)) selectedCategory = '';
  const catBlock = $('#categoryBlock');
  if (catBlock) {
    catBlock.hidden = catNames.length === 0;
    if (catNames.length) {
      $('#categoryChoices').innerHTML = [''].concat(catNames).map((c) => '<button type="button" class="category-choice' + (selectedCategory === c ? ' selected' : '') + '" data-category="' + c + '" aria-pressed="' + String(selectedCategory === c) + '">' + (c === '' ? 'おまかせ（全部）' : c + ' <small>' + catCounts[c] + '問</small>') + '</button>').join('');
    }
  }
  const worldBlock = $('#worldBlock');
  if (worldBlock) {
    worldBlock.hidden = runMode !== 'quest';
    const wsn = $('#worldStepNum');
    if (wsn) wsn.textContent = catBlock && !catBlock.hidden ? '04' : '03';
    if (runMode === 'quest') {
      const today = todayWorldId();
      $('#worldChoices').innerHTML = WORLDS.map((w) => '<button type="button" class="world-choice' + (selectedWorld === w.id ? ' selected' : '') + '" data-world="' + w.id + '" aria-pressed="' + String(selectedWorld === w.id) + '"><img src="' + BG_BASE + w.bg + '" alt=""><span class="world-choice-body"><strong>' + w.icon + ' ' + w.name + '</strong><small>' + (w.hpBonus ? '敵が少し強い' : '敵の強さはふつう') + '</small></span>' + (today === w.id ? '<span class="world-today">今日のおすすめ</span>' : '') + '</button>').join('');
    }
  }
  const count = selectedSubject === '__mix' ? mixedCount : (setupCounts[selectedSubject] || 0);
  const effectiveCount = selectedCategory ? (catCounts[selectedCategory] || 0) : count;
  const subjectLabel = (selectedSubject === '__mix' ? 'ミックス' : selectedSubject) + (selectedCategory ? '・' + selectedCategory : '');
  const questionCount = Math.min(8, effectiveCount);
  $('#setupQuestionCount').textContent = runMode === 'quest' ? '全3戦' : questionCount + '問';
  $('#setupModeText').textContent = runMode === 'quest' ? '・クエストバトル' : '・特訓モード';
  $('#startSetupButton').innerHTML = (runMode === 'quest' ? 'クエスト開始' : '特訓をはじめる') + ' <span class="button-arrow">→</span>';
  $('#setupMessage').textContent = effectiveCount ? (runMode === 'quest'
    ? (gradeForRender + '年生・' + subjectLabel + '、' + worldFor(selectedWorld).name + 'の敵3体を、全部倒すまでバトルします。')
    : (gradeForRender + '年生・' + subjectLabel + 'から、' + questionCount + '問出題します。')) : 'この学年には、まだ選べる問題がありません。';
  $('#startSetupButton').disabled = effectiveCount < 1;
}

function shuffle(items) {
  const list = items.slice();
  for (let i = list.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
  return list;
}

async function questionsForSetup() {
  const grade = selectedGrade;
  const selectedNames = selectedSubject === '__mix' ? (QUESTION_CATALOG[grade] || []) : [selectedSubject];
  const groups = await Promise.all(selectedNames.map(async (name) => ({ name, questions: await loadQuestions(grade, name) })));
  if (grade !== selectedGrade) return [];
  return groups.flatMap((group) => group.questions.map((q) => ({ ...q, grade: q.grade || grade, subject: q.subject || group.name })));
}

async function beginSetupRun() {
  const button = $('#startSetupButton');
  if (button.disabled) return;
  button.disabled = true;
  const startGrade = selectedGrade;
  const startSubject = selectedSubject;
  const startCategory = selectedCategory;
  const poolAll = await questionsForSetup();
  const pool = startCategory ? poolAll.filter((q) => (q.cat || 'その他') === startCategory) : poolAll;
  if (startGrade !== selectedGrade || startSubject !== selectedSubject || startCategory !== selectedCategory) {
    button.disabled = false;
    return;
  }
  if (!pool.length) {
    $('#setupMessage').textContent = '問題を読み込めませんでした。ホームにもどって、もう一度ためしてください。';
    button.disabled = false;
    return;
  }
  const limit = runMode === 'quest' ? pool.length : 8;
  const questions = shuffle(pool).slice(0, Math.min(limit, pool.length));
  lastConfig = { mode: runMode, grade: selectedGrade, subject: selectedSubject, cat: selectedCategory };
  startRun(runMode, questions, selectedGrade, selectedSubject);
  button.disabled = false;
}

function worldFor(id) { return WORLDS.find((w) => w.id === id) || WORLDS[0]; }
function todayWorldId() {
  const now = new Date();
  const day = Math.floor((now - new Date(now.getFullYear(), 0, 0)) / 86400000);
  return WORLDS[day % WORLDS.length].id;
}
function waveRoleFor(index, worldId) {
  if (index <= 0) return '見張り番';
  if (index === 1) return '守護者';
  return worldFor(worldId).name + 'のボス';
}
function enemyMaxHpFor(rank, worldId) {
  return (ENEMY_HP[rank] || 8) + (worldId ? (worldFor(worldId).hpBonus || 0) : 0);
}
const ENEMY_HP = { zako: 7, evolved: 12, lastevo: 15, boss: 18 };
const ENEMY_STARS = { zako: '⭐', evolved: '⭐⭐', lastevo: '🌟🌟🌟', boss: '⭐⭐⭐' };

function pickEnemyOfRank(rank, subject, excluded) {
  let pool = monsterCatalog.filter((m) => m.rank === rank && !excluded.includes(m.id));
  if (subject && subject !== '__mix' && subject !== 'まちがい特訓') {
    const matching = pool.filter((m) => m.subject === subject);
    if (matching.length) pool = matching;
  }
  if (!pool.length) pool = monsterCatalog.filter((m) => !excluded.includes(m.id));
  return pool[Math.floor(Math.random() * pool.length)] || monsterCatalog[0] || null;
}

function waveRanksFor(grade) {
  // 敵の姿は学年で決まる：1・2年=ナビアン、3・4年=エボナビ、5・6年=ラスエボ。
  // ボスナビは学年に関係なく、各戦10%の確率でランダムに差し替わる。
  const band = grade <= 2 ? 'zako' : grade <= 4 ? 'evolved' : 'lastevo';
  return [band, band, band].map((rank) => (Math.random() < 0.10 ? 'boss' : rank));
}

function enemyPatternFor(monster) {
  const text = String((monster && monster.id) || '');
  let hash = 0;
  for (let i = 0; i < text.length; i += 1) hash = (hash * 17 + text.charCodeAt(i)) >>> 0;
  return hash % 5 < 2 ? 'charger' : 'steady';
}

function buildWaves(grade, subject) {
  const waves = [];
  const excluded = [];
  for (const rank of waveRanksFor(grade)) {
    const enemy = pickEnemyOfRank(rank, subject, excluded);
    if (enemy) {
      waves.push(enemy);
      excluded.push(enemy.id);
    }
  }
  return waves;
}

function enemyNextAction() {
  if (!active || !active.enemy) return { type: 'attack', damage: 1 };
  const rankDamage = { zako: 1, evolved: 2, lastevo: 2, boss: 3 }[active.enemy.rank] || 1;
  const boost = Number(active.enemyBoost) || 0;
  if (active.enemyPattern === 'charger') {
    if (active.enemyCharged) return { type: 'big', damage: rankDamage * 2 + boost };
    if (active.enemyTurn % 3 === 1) return { type: 'charge', damage: 0 };
  }
  return { type: 'attack', damage: rankDamage + boost };
}

function startRun(mode, questions, grade, subject) {
  playSe('start');
  const cleanQuestions = Array.isArray(questions) ? questions.filter((q) => q && q.question && q.answer !== undefined) : [];
  if (!cleanQuestions.length) {
    notify('出題できる問題がありません。');
    return;
  }
  const selectedTeam = teamIds();
  const waves = mode === 'quest' ? buildWaves(grade, subject) : [];
  const enemy = waves[0] || null;
  runSequence += 1;
  active = {
    runToken: runSequence,
    mode,
    grade,
    subject,
    world: mode === 'quest' ? selectedWorld : null,
    questions: cleanQuestions,
    index: 0,
    question: cleanQuestions[0],
    displayChoices: [],
    attempts: 0,
    locked: false,
    correctCount: 0,
    firstTryCount: 0,
    combo: 0,
    comboBonusUsed: false,
    maxCombo: 0,
    cardStats: {},
    leveledCards: [],
    skillUsed: [],
    team: selectedTeam,
    cardIndex: 0,
    selectedCard: 0,
    handUsed: [],
    guardBlocks: 0,
    cheerMult: 0,
    charges: {},
    panel: null,
    enemyBoost: 0,
    teamMaxHp: 24,
    teamHp: 24,
    teamDown: false,
    waves,
    waveIndex: 0,
    enemy,
    enemyPattern: enemy ? enemyPatternFor(enemy) : 'steady',
    enemyCharged: false,
    enemyTurn: 0,
    questCleared: false,
    enemyMaxHp: enemy ? enemyMaxHpFor(enemy.rank, mode === 'quest' ? selectedWorld : null) : 0,
    enemyHp: enemy ? enemyMaxHpFor(enemy.rank, mode === 'quest' ? selectedWorld : null) : 0,
    pointsEarned: 0,
    rewardKey: ['quest', 'practice'].includes(mode) ? (new Date().toLocaleDateString('sv-SE') + '-grade-' + grade) : null,
    rewardEligible: ['quest', 'practice'].includes(mode) && !state.dailyRewards[new Date().toLocaleDateString('sv-SE') + '-grade-' + grade],
    rewardMultiplier: Math.max(1, Math.min(3, Number(grade) || 1)),
    levelUps: [],
    masteredThisRun: 0
  };
  if (mode === 'review') {
    lastConfig = { mode: 'review' };
  } else {
    lastConfig = { mode, grade, subject };
  }
  active.bossHits = 0;
  active.weaknessOpen = false;
  const startLog = $('#battleLog');
  if (startLog) { startLog.hidden = true; startLog.textContent = ''; }
  showScreen('screen-battle');
  renderBattle();
  if (mode === 'quest') drawAllyStage(true);
  if (mode === 'quest') showStageBanner('第1戦 ' + waveRoleFor(0, active.world));
}

function renderBattle() {
  syncFuriganaMode();
  if (!active) return;
  const isQuest = active.mode === 'quest';
  $('#battleLayout').classList.toggle('practice-layout', !isQuest);
  $('#battleLayout').dataset.world = isQuest ? (active.world || 'forest') : '';
  $('#battleLayout').style.setProperty('--world-bg', 'url(' + BG_BASE + (isQuest ? worldFor(active.world).bg : 'forest.jpeg') + ')');
  $('#enemyPanel').hidden = !isQuest;
  $('#practiceBuddy').hidden = isQuest;
  $('#battleModeEyebrow').textContent = isQuest ? 'NAVIAN QUEST' : 'PRACTICE STUDIO';
  $('#battleTitle').textContent = isQuest ? 'クエストバトル' : '特訓モード';
  $('#teamPower').hidden = !isQuest;
  $('#partyHelp').textContent = isQuest
    ? 'カードを1枚えらんで、問題に正解すると発動。使う順番が勝負のポイント。'
    : '問題ごとにカードが交代。正解すると経験値がたまります。';
  if (isQuest && active.enemy) drawEnemy();
  drawPartyArea();
  drawQuestion();
}

function drawPartyArea() {
  if (!active) return;
  drawAllyStage(false);
  if (active.mode === 'quest') {
    drawHand();
    drawTeamPower();
  } else {
    drawParty();
  }
}

function drawTeamPower() {
  if (!active) return;
  $('#teamHp').textContent = String(Math.max(0, active.teamHp));
  $('#teamMaxHp').textContent = String(active.teamMaxHp);
  $('#teamHpBar').style.width = Math.max(0, (active.teamHp / active.teamMaxHp) * 100) + '%';
  const status = [];
  if (active.guardBlocks > 0) status.push('⛨ まもり中：あと' + active.guardBlocks + '回ふせげる');
  if (active.cheerMult > 0) status.push('♪ おうえん中：次のカードのダメージ' + active.cheerMult + '倍');
  $('#teamStatus').textContent = status.join('　');
}

function drawHand() {
  if (!active) return;
  $('#teamRail').innerHTML = active.team.map((id, index) => {
    const card = cardFor(id);
    if (!card) return '';
    const level = levelFor(state.xp[id] || 0);
    const skill = SKILLS[card.skill] || SKILLS.attack;
    const used = active.handUsed.includes(id);
    const selected = index === active.selectedCard && !used;
    const cost = CHARGE_COST[card.rank] || 4;
    const charge = Math.min(cost, Number(active.charges[id]) || 0);
    const charged = charge >= cost;
    const pips = '●'.repeat(charge) + '○'.repeat(Math.max(0, cost - charge));
    return '<button type="button" data-skill="' + card.skill + '" class="hand-card skill-' + card.skill + (selected ? ' selected' : '') + (used ? ' used' : '') + (charged && !used ? ' charged' : '') + (active.leveledCards && active.leveledCards.includes(id) ? ' leveled' : '') + '" data-action="select-card" data-index="' + index + '"' + (used || active.locked ? ' disabled' : '') + ' aria-pressed="' + selected + '">' +
      '<span class="hand-card-art">' + renderCard(card, { showInfo: false, mini: true }) + '</span>' +
      '<span class="hand-card-info"><strong>' + card.name + '</strong><small>得意：' + card.subject + ' ・ Lv.' + level + ' ・ ' + skill.role + '</small>' +
      '<span class="skill-chip">' + skill.icon + ' ' + card.skillName + '：' + skill.short + '</span>' +
      (card.rank === 'lastevo' ? '<span class="lastevo-note">⚡ チャージが はやい（ひっさつが たまりやすい）</span>' : '') +
      '<span class="charge-pips' + (charged ? ' full' : '') + '">' + (charged ? (level >= 5 ? '真ひっさつOK！ ' : 'ひっさつOK！ ') : 'ひっさつ ') + pips + '</span>' +
      (used ? '<span class="used-label">休憩中</span>' : '') + '</span></button>';
  }).join('');
}

function drawEnemy() {
  if (!active || !active.enemy) return;
  const enemy = active.enemy;
  const card = rawCardFor(enemy.id);
  $('#enemyName').textContent = enemy.name;
  $('#enemyRank').textContent = (RANK_NAME[enemy.rank] || 'ナビアン') + ' ' + (ENEMY_STARS[enemy.rank] || '');
  const waveEl = $('#enemyWave');
  if (waveEl) waveEl.textContent = '第' + (active.waveIndex + 1) + '戦 · ' + waveRoleFor(active.waveIndex, active.world);
  const layoutEl = $('#battleLayout');
  if (layoutEl) layoutEl.dataset.boss = active.enemy && active.enemy.rank === 'boss' ? 'true' : '';
  const weakEl = $('#enemyWeak');
  if (weakEl) weakEl.hidden = !(active.weaknessOpen && active.enemy && active.enemy.rank === 'boss');
  $('#enemyCard').innerHTML = renderCard({ ...card, questLevel: 0 }, { showInfo: true, className: active.enemyHp <= 0 ? 'enemy-defeated' : '' });
  const worldBgImg = $('#enemyCard').querySelector('.card-bg');
  if (worldBgImg && active.mode === 'quest') worldBgImg.src = BG_BASE + worldFor(active.world).bg;
  $('#enemySubject').textContent = enemy.subject || 'とくになし';
  $('#enemyHp').textContent = String(active.enemyHp);
  $('#enemyMaxHp').textContent = String(active.enemyMaxHp);
  $('#enemyHpBar').style.width = (active.enemyHp / active.enemyMaxHp * 100) + '%';
  if (active.enemyHp <= 0) {
    $('#enemyStatus').textContent = '撃破！';
  } else if (active.enemyPattern === 'charger') {
    $('#enemyStatus').textContent = '力をためて、大きなこうげきをすることがある。『まもり』が効くよ。';
  } else {
    $('#enemyStatus').textContent = '毎回こうげきしてくる。油断しないで進もう。';
  }
  const nextEl = $('#enemyNext');
  if (nextEl) {
    if (active.enemyHp <= 0) {
      nextEl.innerHTML = '';
      nextEl.dataset.intent = 'down';
    } else {
      const next = enemyNextAction();
      const isCharger = active.enemyPattern === 'charger';
      const lit = !isCharger ? 1 : next.type === 'big' ? 3 : next.type === 'charge' ? 2 : 1;
      const total = isCharger ? 3 : 1;
      const label = next.type === 'charge'
        ? '力をためる'
        : next.type === 'big'
          ? '大こうげき ' + next.damage + '！'
          : 'こうげき ' + next.damage;
      const note = next.type === 'big' ? '<small>『まもり』でふせげる</small>' : next.type === 'charge' ? '<small>その次は大こうげき</small>' : '';
      nextEl.dataset.intent = next.type;
      nextEl.innerHTML = '<span class="enemy-next-label">つぎの番</span><strong>' + label + '</strong>' + note +
        '<span class="enemy-intent-pips" aria-label="敵の行動ゲージ ' + lit + ' / ' + total + '">' +
        Array.from({ length: total }, (_, i) => '<i class="' + (i < lit ? 'lit' : '') + '"></i>').join('') + '</span>';
    }
  }
  const enemyCardEl = $('#enemyCard');
  if (enemyCardEl && active.stageEnemyId !== enemy.id) {
    active.stageEnemyId = enemy.id;
    enemyCardEl.classList.remove('enemy-enter');
    void enemyCardEl.offsetWidth;
    enemyCardEl.classList.add('enemy-enter');
  }
  $('#enemyCard').classList.toggle('is-defeated', active.enemyHp <= 0);
}

function drawParty() {
  if (!active) return;
  $('#teamRail').innerHTML = active.team.map((id, index) => {
    const card = cardFor(id);
    if (!card) return '';
    const level = levelFor(state.xp[id] || 0);
    return '<div class="battle-team-card' + (index === active.cardIndex ? ' active' : '') + '">' +
      '<div class="battle-team-art">' + renderCard(card, { showInfo: false, mini: true }) + '</div>' +
      '<div class="battle-team-info"><strong>' + card.name + '</strong><small>得意：' + card.subject + '</small><span class="level-pill">Lv.' + level + '</span></div></div>';
  }).join('');
}

function drawQuestion() {
  if (!active || !active.question) return;
  const q = active.question;
  active.displayChoices = Array.isArray(q.choices) ? shuffle(q.choices) : [];
  active.locked = false;
  if (active.mode === 'quest') {
    active.panel = { colors: randomPanelColors() };
  }
  $('#battleQuestionCount').textContent = active.mode === 'quest'
    ? '第' + (active.waveIndex + 1) + '戦 ・ ' + (active.index + 1) + '問目'
    : (active.index + 1) + ' / ' + active.questions.length;
  $('#battleSubjectLabel').textContent = (q.grade || active.grade) + '年・' + (q.subject || active.subject);
  $('#questionNumber').textContent = String(active.index + 1).padStart(2, '0');
  $('#questionBadge').textContent = (q.grade || active.grade) + '年・' + (q.subject || active.subject);
  const isReadingQuestion = /読み方|読みは|読むと|読みかた|音読み|訓読み/.test(q.question || '');
  const questionText = $('#questionText');
  questionText.textContent = q.question;
  if (isReadingQuestion) questionText.dataset.noFurigana = '1';
  else delete questionText.dataset.noFurigana;
  updateComboBadge();
  $('#runProgress').innerHTML = active.mode === 'quest'
    ? active.waves.map((_, index) => '<span class="progress-step' + (index < active.waveIndex || (index === active.waveIndex && active.enemyHp <= 0) ? ' done' : index === active.waveIndex ? ' current' : '') + '"></span>').join('')
    : active.questions.map((_, index) => '<span class="progress-step' + (index < active.index ? ' done' : index === active.index ? ' current' : '') + '"></span>').join('');
  $('#feedbackPanel').hidden = true;
  $('#feedbackPanel').classList.remove('miss');
  const choices = $('#answerChoices');
  if (isReadingQuestion) choices.dataset.noFurigana = '1';
  else delete choices.dataset.noFurigana;
  choices.innerHTML = '';
  if (active.displayChoices.length) {
    active.displayChoices.forEach((choice, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'answer-choice';
      button.dataset.answerIndex = String(index);
      const letter = document.createElement('span');
      letter.className = 'answer-letter';
      letter.textContent = String.fromCharCode(65 + index);
      const label = document.createElement('span');
      label.textContent = String(choice);
      button.append(letter, label);
      choices.appendChild(button);
    });
  } else {
    const row = document.createElement('div');
    row.className = 'typed-answer-row';
    const input = document.createElement('input');
    input.id = 'typedAnswer';
    input.type = 'text';
    input.autocomplete = 'off';
    input.setAttribute('aria-label', '答えを入力');
    input.inputMode = typeof q.answer === 'number' ? 'decimal' : 'text';
    input.placeholder = typeof q.answer === 'number' ? '数字を入力しよう' : '答えを入力しよう';
    input.addEventListener('keydown', (event) => {
      if (event.key === 'Enter') {
        event.preventDefault();
        handleAnswer(input.value);
      }
    });
    const submit = createButton('答える →', 'button primary', { 'data-action': 'submit-typed' });
    row.append(input, submit);
    choices.appendChild(row);
  }
  drawPanels();
  drawPreHint();
  drawPartyArea();
  const questionPanel = document.querySelector('.question-panel');
  if (questionPanel) {
    questionPanel.classList.remove('question-enter');
    void questionPanel.offsetWidth;
    questionPanel.classList.add('question-enter');
  }
}

function randomPanelColors() {
  const r = Math.random();
  return r < 0.5 ? 1 : r < 0.85 ? 2 : 3;
}

function drawPanels() {
  const box = $('#panelChoices');
  if (!box) return;
  if (!active || active.mode !== 'quest' || !active.panel) { box.hidden = true; box.innerHTML = ''; return; }
  const colors = active.panel.colors;
  const label = colors === 1 ? 'あんしんパネル' : colors === 2 ? 'かいしんパネル（当たれば2倍）' : '大かいしんパネル（必ず2倍！）';
  box.innerHTML = '<span class="panel-choices-label">この問題のパネル</span><div class="panel-indicator colors-' + colors + '"><span class="panel-orbs">' + '<i></i>'.repeat(colors) + '</span><strong>' + label + '</strong></div>';
  box.hidden = false;
}

function drawPreHint() {
  const box = $('#preHint');
  if (!box) return;
  if (!active || active.mode !== 'quest' || active.locked) { box.hidden = true; return; }
  const card = cardFor(active.team[active.selectedCard]);
  if (card && card.skill === 'wise' && !active.handUsed.includes(card.id)) {
    if (/読み方|読みは|読むと|読みかた|音読み|訓読み/.test(active.question.question || '')) box.dataset.noFurigana = '1';
    else delete box.dataset.noFurigana;
    box.textContent = '✦ ' + card.name + 'の「さくせん」： ' + hintText(active.question);
    box.hidden = false;
  } else {
    box.hidden = true;
  }
}

function feedback(title, body, actions, isMiss) {
  const panel = $('#feedbackPanel');
  panel.hidden = false;
  panel.classList.toggle('miss', Boolean(isMiss));
  $('#feedbackSymbol').textContent = isMiss ? '？' : '✓';
  $('#feedbackTitle').textContent = title;
  $('#feedbackBody').textContent = body || '';
  $('#feedbackActions').innerHTML = actions.map((action) => '<button type="button" class="button ' + action.className + '" data-action="' + action.name + '">' + action.label + '</button>').join('');
}

function hintText(q) {
  if (q.hint) {
    const answer = String(q.answer || '').trim();
    const hint = answer.length >= 2 ? String(q.hint).split(answer).join('○○') : q.hint;
    return 'ヒント：' + hint;
  }
  return '問題をもう一度ゆっくり読んで、分かっていることに注目してみよう。';
}

function explanationText(q) {
  if (q.explanation) return '考え方：' + q.explanation;
  if (q.hint) return '考え方のヒント：' + q.hint;
  return '正解を確認して、次の問題に進もう。';
}

const REVIEW_INTERVALS = [1, 3, 7, 14, 30];

function reviewDueAt(entry) {
  return Number(entry.nextReviewAt) || 0;
}

function scheduleReview(entry, days) {
  entry.intervalDays = days;
  entry.nextReviewAt = Date.now() + days * 24 * 60 * 60 * 1000;
}

function recordMistake(q) {
  const id = q.id || ('q-' + (q.grade || active.grade) + '-' + (q.subject || active.subject) + '-' + String(q.question).slice(0, 20));
  if (!q.id) q.id = id;
  const old = state.review[id] || {};
  state.review[id] = {
    ...old,
    ...q,
    id,
    wrongCount: (Number(old.wrongCount) || 0) + 1,
    correctStreak: 0,
    reviewLevel: 0,
    lastWrongAt: Date.now(),
    nextReviewAt: Date.now(),
    intervalDays: 0
  };
  state.stats.wrongAttempts = (Number(state.stats.wrongAttempts) || 0) + 1;
}

function applyReviewCorrect(q, firstTry) {
  if (!q.id || !state.review[q.id]) return;
  const entry = state.review[q.id];
  entry.lastReviewedAt = Date.now();
  if (!firstTry) {
    entry.correctStreak = 0;
    entry.reviewLevel = 0;
    scheduleReview(entry, 0);
    entry.nextReviewAt = Date.now() + 10 * 60 * 1000;
    return;
  }
  entry.correctStreak = (Number(entry.correctStreak) || 0) + 1;
  const previousLevel = Number(entry.reviewLevel) || 0;
  entry.reviewLevel = Math.min(REVIEW_INTERVALS.length, previousLevel + 1);
  if (previousLevel < REVIEW_INTERVALS.length && entry.reviewLevel >= REVIEW_INTERVALS.length) {
    state.stats.masteredReview = (Number(state.stats.masteredReview) || 0) + 1;
    state.points += 3;
    active.pointsEarned += 3;
    active.masteredThisRun += 1;
  }
  scheduleReview(entry, REVIEW_INTERVALS[Math.min(entry.reviewLevel - 1, REVIEW_INTERVALS.length - 1)]);
}

function checkLevelUp(cardId) {
  const oldXp = Number(state.xp[cardId]) || 0;
  const oldLevel = levelFor(oldXp);
  state.xp[cardId] = oldXp + 1;
  const newLevel = levelFor(state.xp[cardId]);
  if (newLevel > oldLevel) {
    playSe('levelup');
    if (active && !active.leveledCards.includes(cardId)) active.leveledCards.push(cardId);
    state.points += 3;
    active.pointsEarned += 3;
    active.levelUps.push({ id: cardId, name: (cardFor(cardId) || {}).name || 'ナビアン', from: oldLevel, to: newLevel });
  }
}

const CHAIN_TIERS = [
  { at: 6, name: 'スーパーチェイン！', cls: 'tier-3' },
  { at: 4, name: 'スーパーコンボ！', cls: 'tier-2' },
  { at: 2, name: 'コンボ！', cls: 'tier-1' }
];
let chainBannerTimer = null;
function chainTierFor(combo) {
  return CHAIN_TIERS.find((tier) => combo >= tier.at) || null;
}
function updateComboBadge() {
  const badge = $('#comboBadge');
  if (!badge || !active) return;
  badge.textContent = '連続正解 ' + active.combo;
  const tier = chainTierFor(active.combo);
  badge.classList.remove('tier-1', 'tier-2', 'tier-3');
  if (tier) badge.classList.add(tier.cls);
}
function showChainBanner(tier) {
  const banner = $('#chainBanner');
  if (!banner) return;
  banner.textContent = tier.name;
  banner.className = 'chain-banner show ' + tier.cls;
  banner.hidden = false;
  if (chainBannerTimer) clearTimeout(chainBannerTimer);
  chainBannerTimer = setTimeout(() => { banner.hidden = true; banner.className = 'chain-banner'; }, 1150);
}
function trackChain() {
  if (!active) return;
  active.maxCombo = Math.max(active.maxCombo || 0, active.combo);
  const tier = chainTierFor(active.combo);
  if (tier && active.combo === tier.at) showChainBanner(tier);
  updateComboBadge();
}
function trackCardStat(cardId, key, amount) {
  if (!active || !cardId || !amount) return;
  if (!active.cardStats[cardId]) active.cardStats[cardId] = { damage: 0, heal: 0 };
  active.cardStats[cardId][key] += amount;
}

function castAnswer(value, expected) {
  if (typeof expected === 'number') {
    const numeric = Number(value);
    return Number.isFinite(numeric) ? numeric : value;
  }
  if (typeof expected === 'boolean') {
    if (String(value).toLowerCase() === 'true') return true;
    if (String(value).toLowerCase() === 'false') return false;
  }
  return String(value).trim();
}

function flashStage(kind) {
  const el = $('#battleLayout'); if (!el) return;
  el.classList.remove('fx-hit', 'fx-hurt', 'fx-special');
  void el.offsetWidth; el.classList.add(kind);
}
function showStageBanner(text) {
  const b = $('#stageBanner'); if (!b) return;
  b.hidden = true; void b.offsetWidth;
  b.textContent = text; b.hidden = false;
  setTimeout(() => { b.hidden = true; }, 1250);
}
function spawnFloater(anchor, text, className) {
  if (!anchor) return;
  const el = document.createElement('span');
  el.className = 'floater' + (className ? ' ' + className : '');
  el.textContent = text;
  el.style.left = (50 + (Math.random() * 16 - 8)) + '%';
  anchor.appendChild(el);
  setTimeout(() => el.remove(), 1000);
}


const SKILL_FX = {
  attack: { color: '#ff7a59', soft: '#ffe3d9', symbol: '✦', label: 'こうげき！' },
  heal: { color: '#35b779', soft: '#dcf7e8', symbol: '✚', label: 'かいふく！' },
  guard: { color: '#3a8dde', soft: '#e0f0ff', symbol: '⛨', label: 'まもり！' },
  wise: { color: '#8b6fe8', soft: '#eee8ff', symbol: '✦', label: 'さくせん！' },
  cheer: { color: '#f2a81d', soft: '#fff1cf', symbol: '♪', label: 'おうえん！' }
};
let skillBannerTimer = null;
let cheerCutinTimer = null;
let stageFxTimer = null;
let feedbackTimer = null;
let runSequence = 0;

function prefersReducedMotion() {
  return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function currentStageCard() {
  if (!active || !active.team || !active.team.length) return null;
  const index = active.mode === 'quest' ? active.selectedCard : active.cardIndex;
  return cardFor(active.team[index] || active.team[0]);
}

function drawAllyStage(summon) {
  const stage = $('#allyStage');
  if (!stage || !active) return;
  const isQuest = active.mode === 'quest';
  stage.hidden = !isQuest;
  if (!isQuest) return;
  const card = currentStageCard();
  if (!card) return;
  const skill = SKILLS[card.skill] || SKILLS.attack;
  const fx = SKILL_FX[card.skill] || SKILL_FX.attack;
  stage.dataset.skill = card.skill;
  stage.style.setProperty('--ally-color', fx.color);
  stage.style.setProperty('--ally-soft', fx.soft);
  const img = $('#allyStageImg');
  const nextSrc = cardImage(card);
  if (img && img.getAttribute('src') !== nextSrc) img.src = nextSrc;
  if (img) img.alt = card.name;
  const nameEl = $('#allyStageName');
  if (nameEl) nameEl.textContent = card.name;
  const skillEl = $('#allyStageSkill');
  if (skillEl) skillEl.textContent = skill.icon + ' ' + card.skillName + '：' + skill.short;
  if (summon || active.stageCardId !== card.id) {
    active.stageCardId = card.id;
    stage.classList.remove('ally-summon');
    void stage.offsetWidth;
    stage.classList.add('ally-summon');
    spawnStageParticles(card.skill, 'ally', 12);
  }
}

function flyCardToStage(sourceRect, card) {
  const target = $('#allyStageImg');
  if (!sourceRect || !target || !card || prefersReducedMotion()) return;
  const targetRect = target.getBoundingClientRect();
  if (!targetRect.width || !targetRect.height) return;
  const ghost = document.createElement('div');
  ghost.className = 'flying-card';
  const img = document.createElement('img');
  img.src = cardImage(card);
  img.alt = '';
  ghost.appendChild(img);
  ghost.style.left = sourceRect.left + 'px';
  ghost.style.top = sourceRect.top + 'px';
  ghost.style.width = Math.min(92, sourceRect.width) + 'px';
  ghost.style.height = Math.min(92, sourceRect.width) + 'px';
  document.body.appendChild(ghost);
  const dx = targetRect.left + targetRect.width / 2 - (sourceRect.left + Math.min(92, sourceRect.width) / 2);
  const dy = targetRect.top + targetRect.height / 2 - (sourceRect.top + Math.min(92, sourceRect.width) / 2);
  ghost.style.transform = 'translate(0,0) rotate(-5deg) scale(.82)';
  ghost.style.opacity = '.95';
  requestAnimationFrame(() => {
    ghost.style.transition = 'transform .56s cubic-bezier(.2,.8,.25,1), opacity .56s ease';
    ghost.style.transform = 'translate(' + dx + 'px,' + dy + 'px) rotate(0deg) scale(1.18)';
    ghost.style.opacity = '0';
  });
  setTimeout(() => ghost.remove(), 760);
}

function spawnStageParticles(skill, target, count) {
  const layer = $('#stageFx');
  const layout = $('#battleLayout');
  if (!layer || !layout || prefersReducedMotion()) return;
  const fx = SKILL_FX[skill] || SKILL_FX.attack;
  const anchor = target === 'enemy' ? $('#enemyCard') : target === 'team' ? $('#teamPower') : $('#allyStageImg');
  if (!anchor) return;
  const layoutRect = layout.getBoundingClientRect();
  const rect = anchor.getBoundingClientRect();
  const cx = rect.left - layoutRect.left + rect.width / 2;
  const cy = rect.top - layoutRect.top + rect.height / 2;
  for (let i = 0; i < count; i += 1) {
    const particle = document.createElement('span');
    particle.className = 'stage-particle skill-' + skill;
    particle.textContent = fx.symbol;
    const angle = (Math.PI * 2 * i) / count + Math.random() * .45;
    const distance = 34 + Math.random() * 58;
    particle.style.left = cx + 'px';
    particle.style.top = cy + 'px';
    particle.style.setProperty('--dx', Math.cos(angle) * distance + 'px');
    particle.style.setProperty('--dy', Math.sin(angle) * distance - 24 + 'px');
    particle.style.setProperty('--particle-color', fx.color);
    particle.style.animationDelay = (Math.random() * 90) + 'ms';
    particle.style.fontSize = (13 + Math.random() * 15) + 'px';
    layer.appendChild(particle);
    setTimeout(() => particle.remove(), 1050);
  }
}

function showSkillBanner(text, skill, strong) {
  const banner = $('#skillBanner');
  if (!banner) return;
  const fx = SKILL_FX[skill] || SKILL_FX.attack;
  banner.textContent = text;
  banner.className = 'skill-banner show skill-' + skill + (strong ? ' strong' : '');
  banner.style.setProperty('--banner-color', fx.color);
  banner.hidden = false;
  if (skillBannerTimer) clearTimeout(skillBannerTimer);
  skillBannerTimer = setTimeout(() => { banner.hidden = true; banner.className = 'skill-banner'; }, strong ? 1250 : 950);
}

function showCheerCutin(card, combo) {
  const cutin = $('#cheerCutin');
  if (!cutin || !active || !card) return;
  const mates = active.team.map((id) => cardFor(id)).filter((mate) => mate && mate.id !== card.id);
  const mate = mates.length ? mates[Math.floor(Math.random() * mates.length)] : card;
  const img = $('#cheerCutinImg');
  if (img) { img.src = cardImage(mate); img.alt = mate.name; }
  const tag = $('#cheerCutinTag');
  if (tag) tag.textContent = combo >= 2 ? combo + 'れんぞく正解！' : 'おうえん！';
  const text = $('#cheerCutinText');
  if (text) text.textContent = mate.name + '「そのちょうし！」';
  cutin.classList.remove('show');
  void cutin.offsetWidth;
  cutin.hidden = false;
  cutin.classList.add('show');
  if (cheerCutinTimer) clearTimeout(cheerCutinTimer);
  cheerCutinTimer = setTimeout(() => { cutin.hidden = true; cutin.classList.remove('show'); }, 1450);
}

function restartClass(el, className) {
  if (!el) return;
  el.classList.remove(className);
  void el.offsetWidth;
  el.classList.add(className);
}

function playBattleFx(card, skill, options = {}) {
  if (!card) return;
  const strong = Boolean(options.special || options.crit);
  const ally = $('#allyStage');
  const enemy = $('#enemyCard');
  restartClass(ally, 'ally-attacking');
  restartClass(enemy, 'enemy-hit');
  spawnStageParticles(skill, skill === 'heal' || skill === 'guard' || skill === 'cheer' ? 'ally' : 'enemy', strong ? 30 : 19);
  if (skill === 'guard') restartClass(ally, 'ally-guarded');
  if (skill === 'heal') spawnStageParticles('heal', 'team', 12);
  const label = options.special ? 'ひっさつわざ！' : options.crit ? 'かいしん！' : (SKILL_FX[skill] || SKILL_FX.attack).label;
  showSkillBanner(label, skill, strong);
  if (skill === 'cheer' || [2, 4, 6].includes(options.combo)) showCheerCutin(card, options.combo || 0);
}

function playEnemyFx(kind) {
  const ally = $('#allyStage');
  const enemy = $('#enemyCard');
  if (kind === 'charge') {
    restartClass(enemy, 'enemy-charging');
    spawnStageParticles('wise', 'enemy', 16);
    showSkillBanner('力をためている…', 'wise', false);
    return;
  }
  if (kind === 'guard') {
    restartClass(ally, 'ally-guarded');
    spawnStageParticles('guard', 'ally', 18);
    showSkillBanner('まもりでふせいだ！', 'guard', false);
    return;
  }
  restartClass(enemy, 'enemy-lunging');
  restartClass(ally, 'ally-hurt');
  spawnStageParticles('attack', 'ally', kind === 'big' ? 26 : 15);
  if (kind === 'big') showSkillBanner('大こうげき！', 'attack', true);
}

function markAnswerChoice(isCorrect) {
  if (!active || active.selectedAnswerIndex === null || active.selectedAnswerIndex === undefined) return;
  const button = document.querySelector('.answer-choice[data-answer-index="' + active.selectedAnswerIndex + '"]');
  if (button) button.classList.add(isCorrect ? 'is-correct' : 'is-wrong');
}

function markCorrectChoice(q) {
  if (!active || !Array.isArray(active.displayChoices)) return;
  const index = active.displayChoices.findIndex((choice) => String(choice) === String(q.answer));
  if (index < 0) return;
  const button = document.querySelector('.answer-choice[data-answer-index="' + index + '"]');
  if (button) button.classList.add('is-correct');
}

function scheduleFeedback(show) {
  const token = active && active.runToken;
  if (feedbackTimer) clearTimeout(feedbackTimer);
  feedbackTimer = setTimeout(() => {
    if (active && active.runToken === token) show();
  }, prefersReducedMotion() ? 60 : 520);
}

function handleAnswer(selected, answerIndex = null) {
  if (!active || active.locked) return;
  if (selected === undefined || selected === null || String(selected).trim() === '') {
    notify('答えを選ぶか、入力してね。');
    return;
  }
  const q = active.question;
  const expected = q.answer;
  const picked = castAnswer(selected, expected);
  const correct = checker.check(picked, expected, { detail: { questionId: q.id, grade: q.grade || active.grade, subject: q.subject || active.subject } });
  active.locked = true;
  active.selectedAnswerIndex = answerIndex;
  document.querySelectorAll('.answer-choice').forEach((button) => { button.disabled = true; });
  if ($('#typedAnswer')) $('#typedAnswer').disabled = true;
  if (correct) {
    handleCorrect(q, active.attempts === 0);
  } else {
    handleWrong(q);
  }
}

function handleCorrect(q, firstTry) {
  active.correctCount += 1;
  if (firstTry) active.firstTryCount += 1;
  state.stats.totalCorrect = (Number(state.stats.totalCorrect) || 0) + 1;
  if (firstTry) state.stats.firstTryCorrect = (Number(state.stats.firstTryCorrect) || 0) + 1;

  const isQuest = active.mode === 'quest';
  const cardId = isQuest ? active.team[active.selectedCard] : active.team[active.cardIndex];
  checkLevelUp(cardId);
  const basePoints = isQuest ? (firstTry ? 3 : 2) : (firstTry ? 2 : 1);
  // The first completed run per grade each day earns full rewards. Repeating easier grades is practice, not a point-farming shortcut.
  const points = active.rewardEligible ? basePoints : Math.max(1, Math.floor(basePoints / 5));
  state.points += points;
  active.pointsEarned += points;

  const notes = ['カードP +' + points + '。'];
  if (isQuest && active.enemyHp > 0) {
    active.combo = firstTry ? active.combo + 1 : 0;
    trackChain();
    const card = cardFor(cardId);
    const skill = card ? (card.skill || 'attack') : 'attack';
    const skillInfo = SKILLS[skill] || SKILLS.attack;
    const level = levelFor(state.xp[cardId] || 0);
    const qSubject = q.subject || active.subject;
    const subjectMatch = Boolean(card && card.subject === qSubject);
    active.handUsed.push(cardId);
    if (active.enemy && active.enemy.rank === 'boss' && !active.weaknessOpen) {
      active.bossHits = (active.bossHits || 0) + 1;
      if (active.bossHits >= 2) {
        active.weaknessOpen = true;
        notes.push('弱点オープン！ ダメージ+1！');
      }
    }
    const chargeCost = CHARGE_COST[card.rank] || 4;
    const special = (Number(active.charges[cardId]) || 0) >= chargeCost;
    if (special) active.charges[cardId] = 0;
    const trueSpecial = special && level >= 5;
    let damage = 0;
    if (skill === 'attack') {
      damage = (CARD_DAMAGE[card.rank] || 2) + (level >= 3 ? 1 : 0) + (level >= 5 ? 1 : 0);
    } else if (skill === 'wise') {
      damage = 3;
    } else {
      damage = 1;
    }
    if (subjectMatch) damage += 1;
    const chainBonus = active.combo >= 6 ? 2 : active.combo >= 3 ? 1 : 0;
    damage += chainBonus;
    if (active.weaknessOpen) damage += 1;
    // 回答の速さではなく、ヒントなしの正解と連続正解を評価する。
    if (!firstTry) damage = Math.max(1, Math.ceil(damage / 2));
    let crit = false;
    if (active.panel && firstTry) {
      if (active.panel.colors === 3) crit = true;
      else if (active.panel.colors === 2) crit = Math.random() < 0.5;
    }
    let effectNote = '';
    if (special) {
      damage = damage * 2 + 2 + (trueSpecial ? 2 : 0);
      effectNote = trueSpecial ? '真ひっさつわざ！' : 'ひっさつわざ！';
    } else if (crit) {
      damage *= 2;
      effectNote = 'かいしん！';
    } else if (active.cheerMult > 0 && damage > 0) {
      damage *= active.cheerMult;
      effectNote = 'おうえん効果で' + active.cheerMult + '倍！';
      active.cheerMult = 0;
    }
    active.enemyHp = Math.max(0, active.enemyHp - damage);
    trackCardStat(cardId, 'damage', damage);
    notes.push(card.name + 'の「' + skillInfo.name + '」！ ' + damage + 'ダメージ。' + (subjectMatch ? '（得意教科 +1）' : '') + (chainBonus ? '（チェイン +' + chainBonus + '）' : '') + (active.weaknessOpen ? '（弱点 +1）' : '') + effectNote);
    if (active.enemyHp <= 0) {
      if (active.waveIndex >= active.waves.length - 1) {
        active.questCleared = true;
        notes.push('さいごの敵を倒した！');
      } else {
        notes.push('撃破！ 次の敵が近づいてくる…（進むとチームパワー+4）');
      }
    }
    let healedAmount = 0;
    if (skill === 'heal') {
      const before = active.teamHp;
      active.teamHp = Math.min(active.teamMaxHp, active.teamHp + (firstTry ? 5 : 3) * (special ? 2 : 1) + (trueSpecial ? 2 : 0));
      healedAmount = active.teamHp - before;
      notes.push('チームパワーが ' + healedAmount + ' 回復した。');
    }
    if (healedAmount > 0) trackCardStat(cardId, 'heal', healedAmount);
    if (skill === 'guard') {
      active.guardBlocks = special ? (trueSpecial ? 3 : 2) : 1;
      notes.push(special ? '次の' + active.guardBlocks + '回の攻撃をふせぐよ。' : '次の相手の攻撃をふせぐよ。');
    }
    if (skill === 'cheer') {
      active.cheerMult = special ? (trueSpecial ? 4 : 3) : 2;
      notes.push('次のカードのダメージが' + active.cheerMult + '倍になるよ。');
    }
    if (active.handUsed.length >= active.team.length) {
      active.handUsed = [];
      notes.push('全員のカードが戻ってきた！');
    }
    active.charges[cardId] = Math.min(chargeCost, (Number(active.charges[cardId]) || 0) + 2 + (firstTry && active.combo >= 3 ? 1 : 0));
    drawEnemy();
    spawnFloater($('#enemyCard'), '-' + damage, (special || crit) ? 'big' : '');
    const enemyEl = $('#enemyCard');
    enemyEl.classList.remove('hit-shake');
    void enemyEl.offsetWidth;
    enemyEl.classList.add('hit-shake');
    flashStage((special || crit) ? 'fx-special' : 'fx-hit');
    active.firedIndex = active.selectedCard;
    if (skill === 'heal' && healedAmount > 0) spawnFloater($('#teamPower'), '+' + healedAmount, 'heal');
    playSe(special ? 'finale' : crit ? 'bonus' : active.combo >= 3 ? 'combo3' : 'correct');
    if (skill === 'guard') spawnFloater($('#teamPower'), 'まもり！', 'buff');
    if (skill === 'cheer') spawnFloater($('#teamPower'), 'おうえん！', 'buff');
    playBattleFx(card, skill, { special, crit, combo: active.combo });
  } else {
    active.combo = firstTry ? active.combo + 1 : 0;
    trackChain();
  }
  applyReviewCorrect(q, firstTry);
  saveState();
  drawPartyArea();
  if (isQuest && active.firedIndex !== undefined && active.firedIndex !== null) {
    const handEl = document.querySelector('.hand-card[data-index="' + active.firedIndex + '"]');
    if (handEl) {
      handEl.classList.remove('fired');
      void handEl.offsetWidth;
      handEl.classList.add('fired');
    }
    active.firedIndex = null;
  }
  updateComboBadge();
  markAnswerChoice(true);
  scheduleFeedback(() => feedback(firstTry ? '正解！' : 'よく考えたね！', notes.join(' ') + ' ' + explanationText(q), [
    { name: 'next-question', label: '次の問題へ →', className: 'primary' }
  ], false));
}

function handleWrong(q) {
  recordMistake(q);
  markAnswerChoice(false);
  if (active.attempts === 0) {
    active.attempts = 1;
    active.combo = 0;
    updateComboBadge();
    let damageNote = '';
    if (active.mode === 'quest') {
      const damage = 2;
      active.teamHp = Math.max(0, active.teamHp - damage);
      damageNote = ' 相手の攻撃！ チームパワー -' + damage + '。';
      drawTeamPower();
      flashStage('fx-hurt');
      playEnemyFx('attack');
      spawnFloater($('#teamPower'), '-' + damage, '');
      const teamPowerEl = $('#teamPower');
      if (teamPowerEl) {
        teamPowerEl.classList.remove('hit-shake');
        void teamPowerEl.offsetWidth;
        teamPowerEl.classList.add('hit-shake');
      }
    }
    saveState();
    playSe('softFail');
    if (active.mode === 'quest' && active.teamHp <= 0) {
      active.teamDown = true;
      finishRun();
      return;
    }
    scheduleFeedback(() => feedback('おしい！ ヒントを見よう', hintText(q) + damageNote, [
      { name: 'retry-question', label: 'もう一度こたえる', className: 'primary' },
      { name: 'show-answer', label: '答えを見て次へ', className: 'secondary' }
    ], true));
  } else {
    active.combo = 0;
    updateComboBadge();
    saveState();
    markCorrectChoice(q);
    scheduleFeedback(() => feedback('答えを確認しよう', '正解：' + String(q.answer) + '\n' + explanationText(q), [
      { name: 'next-question', label: '次の問題へ →', className: 'primary' }
    ], true));
  }
}

function revealAnswer() {
  playSe('answer');
  if (!active) return;
  const q = active.question;
  markCorrectChoice(q);
  scheduleFeedback(() => feedback('答えを確認しよう', '正解：' + String(q.answer) + '\n' + explanationText(q), [
    { name: 'next-question', label: '次の問題へ →', className: 'primary' }
  ], true));
}

function advanceQuestion() {
  if (!active) return;
  active.leveledCards = [];
  active.index += 1;
  if (active.mode === 'quest' && active.questCleared) {
    finishRun();
    return;
  }
  if (active.index >= active.questions.length) {
    finishRun();
    return;
  }
  if (active.mode === 'quest' && active.enemyHp <= 0 && active.waveIndex < active.waves.length - 1) {
    active.waveIndex += 1;
    active.enemy = active.waves[active.waveIndex];
    active.enemyMaxHp = enemyMaxHpFor(active.enemy.rank, active.world);
    active.enemyHp = active.enemyMaxHp;
    active.enemyPattern = enemyPatternFor(active.enemy);
    active.enemyCharged = false;
    active.bossHits = 0;
    active.weaknessOpen = false;
    active.enemyTurn = 0;
    active.handUsed = [];
    const heal = Math.min(4, active.teamMaxHp - active.teamHp);
    active.teamHp += heal;
    playSe('stageClear');
    showStageBanner('第' + (active.waveIndex + 1) + '戦 ' + waveRoleFor(active.waveIndex, active.world));
    drawEnemy();
    drawPartyArea();
    if (heal > 0) spawnFloater($('#teamPower'), '+' + heal, 'heal');
  } else if (active.mode === 'quest' && active.enemyHp > 0) {
    const next = enemyNextAction();
    if (next.type === 'charge') {
      active.enemyCharged = true;
      playEnemyFx('charge');
      const enemyCard = $('#enemyCard');
      if (enemyCard) {
        enemyCard.classList.remove('enemy-attacking');
        void enemyCard.offsetWidth;
        enemyCard.classList.add('enemy-attacking');
      }
    } else if (active.guardBlocks > 0) {
      active.guardBlocks -= 1;
      active.enemyBoost = 0;
      if (next.type === 'big') active.enemyCharged = false;
      playEnemyFx('guard');
      spawnFloater($('#teamPower'), 'ふせいだ！', 'buff');
    } else {
      playSe('bossHit');
      flashStage('fx-hurt');
      playEnemyFx(next.type === 'big' ? 'big' : 'attack');
      active.teamHp = Math.max(0, active.teamHp - next.damage);
      active.enemyBoost = 0;
      if (next.type === 'big') active.enemyCharged = false;
      spawnFloater($('#teamPower'), '-' + next.damage, next.type === 'big' ? 'big' : '');
      const teamPowerEl = $('#teamPower');
      teamPowerEl.classList.remove('hit-shake');
      void teamPowerEl.offsetWidth;
      teamPowerEl.classList.add('hit-shake');
      const enemyCard = $('#enemyCard');
      if (enemyCard) {
        enemyCard.classList.remove('enemy-attacking');
        void enemyCard.offsetWidth;
        enemyCard.classList.add('enemy-attacking');
      }
    }
    active.enemyTurn += 1;
    drawEnemy();
    if (active.teamHp <= 0) {
      active.teamDown = true;
      finishRun();
      return;
    }
  }
  if (active.mode === 'quest') {
    const nextFree = active.team.findIndex((id) => !active.handUsed.includes(id));
    active.selectedCard = nextFree >= 0 ? nextFree : 0;
  } else {
    active.cardIndex = (active.cardIndex + 1) % Math.max(1, active.team.length);
  }
  active.question = active.questions[active.index];
  active.attempts = 0;
  active.locked = false;
  renderBattle();
}

function finishRun() {
  if (!active) return;
  const isQuest = active.mode === 'quest';
  if (isQuest && active.index < active.questions.length) {
    active.questions = active.questions.slice(0, Math.max(1, active.index));
  }
  const cleared = isQuest && active.enemyHp <= 0;
  const finishReward = isQuest ? (cleared ? (active.rewardEligible ? 8 : 3) : (active.rewardEligible ? 2 : 1)) : 0;
  if (finishReward) {
    state.points += finishReward;
    active.pointsEarned += finishReward;
  }
  const bossDefeated = cleared && active.waves && active.waves.length > 0 && active.waves[active.waves.length - 1].rank === 'boss';
  if (bossDefeated) {
    active.bossBonus = active.rewardEligible ? 7 : 2;
    state.points += active.bossBonus;
    active.pointsEarned += active.bossBonus;
  }
  playSe(cleared ? 'clear' : 'practice');
  state.stats.sessions = (Number(state.stats.sessions) || 0) + 1;
  if (active.rewardEligible && active.rewardKey) state.dailyRewards[active.rewardKey] = true;
  if (cleared) state.stats.questsCleared = (Number(state.stats.questsCleared) || 0) + 1;
  saveState();
  renderResult(cleared);
  showScreen('screen-result');
}

function renderResult(cleared) {
  const isQuest = active.mode === 'quest';
  $('#resultMark').textContent = isQuest ? (cleared ? '✦' : '↗') : '◎';
  $('#resultMark').style.background = isQuest && !cleared ? 'var(--amber-soft)' : 'var(--green-soft)';
  $('#resultMark').style.color = isQuest && !cleared ? 'var(--amber)' : 'var(--green)';
  $('#resultEyebrow').textContent = isQuest ? 'QUEST REPORT' : 'PRACTICE REPORT';
  $('#resultTitle').textContent = isQuest ? (cleared ? 'クエストクリア！' : (active.teamDown ? 'おつかれさま！' : 'あと少し！')) : '特訓完了！';
  if (isQuest && cleared) {
    $('#resultLead').textContent = '敵を全部倒してクエストクリア！問題に向き合ったことが、次の力になる。';
  } else if (isQuest && active.teamDown) {
    $('#resultLead').textContent = 'チームが休憩に入ったよ。受け取ったカードPはそのまま使える。特訓して、カードを育てて、また挑戦しよう。';
  } else if (isQuest) {
    $('#resultLead').textContent = 'あと少しでクリア。今回のポイントは受け取り、特訓してから再挑戦しよう。';
  } else {
    $('#resultLead').textContent = '落ち着いて考えられたね。正解した問題は、カードの経験値にもなったよ。';
  }
  const stats = [
    { value: active.correctCount + ' / ' + active.questions.length, label: '正解した問題' },
    { value: active.firstTryCount, label: 'ヒントなしで正解' },
    { value: active.maxCombo || 0, label: 'さいこう連続正解' },
    { value: '+' + active.pointsEarned, label: 'カードP' }
  ];
  $('#resultStats').innerHTML = stats.map((item) => '<div class="result-stat"><strong>' + item.value + '</strong><span>' + item.label + '</span></div>').join('');
  const mvpEl = $('#resultMvp');
  if (mvpEl) {
    const entries = Object.entries(active.cardStats || {}).map(([id, s]) => ({ id, damage: s.damage || 0, heal: s.heal || 0, total: (s.damage || 0) + (s.heal || 0) })).filter((e) => e.total > 0).sort((a, b) => b.total - a.total);
    if (entries.length) {
      const top = entries[0];
      const mvpCard = cardFor(top.id);
      const parts = [];
      if (top.damage) parts.push(top.damage + 'ダメージ');
      if (top.heal) parts.push(top.heal + '回復');
      mvpEl.textContent = 'いちばん活躍したのは ' + ((mvpCard && mvpCard.name) || 'ナビアン') + '（' + parts.join('・') + '）';
      mvpEl.hidden = false;
    } else {
      mvpEl.hidden = true;
    }
  }
  $('#resultLevelUps').innerHTML = active.levelUps.map((item) => '<div class="levelup-note">' + item.name + 'が Lv.' + item.to + ' にレベルアップ！ +3P</div>').join('');
  if (active.bossBonus) $('#resultLevelUps').innerHTML += '<div class="levelup-note">ボス撃破ボーナス！ カードP +' + active.bossBonus + '</div>';
  let note = isQuest ? (cleared ? '得意教科のカードと、連続正解が勝利を助けたよ。次は別の教科にも挑戦してみよう。' : 'まちがえた問題は復習リストに保存されます。ヒントを使って練習し、時間をおいてもう一度挑戦しよう。') : '正解した問題は、1日後・3日後・7日後・14日後・30日後と復習の間隔が広がります。';
  if (active.masteredThisRun > 0) note += '\n' + active.masteredThisRun + '問が定着レベルに到達したよ。これからも間隔をあけて復習しよう。';
  $('#resultLearningNote').textContent = note;
}

async function beginReviewRun() {
  const now = Date.now();
  const due = Object.values(state.review)
    .filter((q) => reviewDueAt(q) <= now)
    .sort((a, b) => (a.nextReviewAt || 0) - (b.nextReviewAt || 0));
  if (!due.length) {
    notify('いま復習する問題はないよ。次の復習時間を待つか、教科別の特訓に進もう。');
    renderTraining();
    return;
  }
  const selected = shuffle(due).slice(0, 8);
  const pools = await Promise.all(selected.map((q) => loadQuestions(q.grade || selectedGrade, q.subject || selectedSubject)));
  const questions = selected.map((q, index) => {
    const current = pools[index].find((item) => item.id && item.id === q.id);
    return current ? { ...q, ...current } : ensureFourChoices([q, ...pools[index]])[0];
  });
  lastConfig = { mode: 'review' };
  startRun('review', questions, questions[0].grade || selectedGrade, 'まちがい特訓');
}

function renderTraining() {
  updateHeader();
  const all = Object.values(state.review);
  const now = Date.now();
  const due = all.filter((q) => reviewDueAt(q) <= now)
    .sort((a, b) => (a.nextReviewAt || 0) - (b.nextReviewAt || 0));
  const later = all.filter((q) => reviewDueAt(q) > now)
    .sort((a, b) => (a.nextReviewAt || 0) - (b.nextReviewAt || 0));
  $('#trainingDueCount').textContent = due.length + '問';
  $('#startMistakesButton').disabled = due.length === 0;
  $('#startMistakesButton').textContent = due.length ? 'いま復習する（' + due.length + '問） →' : '復習する問題はありません';
  const list = $('#mistakeList');
  list.innerHTML = '';
  if (!all.length) {
    const empty = document.createElement('div');
    empty.className = 'empty-state';
    empty.textContent = 'まだ特訓する問題はありません。クエストでまちがえた問題は、ここに保存されるよ。';
    list.appendChild(empty);
    return;
  }
  const visible = due.concat(later).slice(0, 5);
  visible.forEach((q) => {
    const item = document.createElement('article');
    item.className = 'mistake-item';
    const title = document.createElement('strong');
    title.textContent = q.question || '問題';
    const detail = document.createElement('small');
    const isDue = reviewDueAt(q) <= now;
    const status = isDue ? '復習どき' : '次の復習：' + new Date(q.nextReviewAt).toLocaleDateString('ja-JP');
    detail.textContent = (q.grade || '?') + '年・' + (q.subject || '教科') + '　まちがい ' + (q.wrongCount || 1) + '回　・　' + status;
    item.append(title, detail);
    list.appendChild(item);
  });
  if (all.length > 5) {
    const more = document.createElement('p');
    more.className = 'muted';
    more.textContent = 'ほか ' + (all.length - 5) + '問';
    list.appendChild(more);
  }
}

function renderTeam() {
  const ids = state.owned.slice();
  $('#teamSelectedCount').textContent = teamIds().length + ' / ' + MAX_TEAM + '枚 選択中';
  const grid = $('#teamGrid');
  grid.innerHTML = '';
  ids.forEach((id) => {
    const card = cardFor(id);
    if (!card) return;
    const selected = state.team.includes(id);
    const item = document.createElement('article');
    item.className = 'owned-card-item' + (selected ? ' is-selected' : '');
    const art = document.createElement('div');
    art.className = 'owned-card-art';
    art.innerHTML = renderCard(card, { showInfo: false });
    const info = document.createElement('div');
    info.className = 'owned-card-info';
    const name = document.createElement('strong');
    name.textContent = card.name;
    const meta = document.createElement('small');
    meta.textContent = card.subject + '　・　Lv.' + levelFor(state.xp[id] || 0);
    info.append(name, meta);
    const baseMonster = monsterById.get(id);
    if (baseMonster && baseMonster.rank === 'zako') {
      const grow = document.createElement('small');
      grow.className = 'grow-line';
      grow.textContent = card.rank === 'lastevo'
        ? 'ラスエボ到達！ ⚡チャージが はやい'
        : '進化まで 経験値 ' + (Number(state.xp[id]) || 0) + ' / ' + evolveNeedXp(id);
      info.append(grow);
    }
    const button = createButton(selected ? 'チームからはずす' : 'チームに入れる', selected ? 'button secondary' : 'button', { 'data-action': 'toggle-team', 'data-id': id });
    button.setAttribute('aria-pressed', String(selected));
    item.append(art, info, button);
    if (canEvolve(id)) {
      const evoButton = createButton('✨ 進化できる！', 'button evolve-button', { 'data-action': 'evolve', 'data-id': id });
      item.append(evoButton);
    }
    grid.appendChild(item);
  });
}

function renderCollection() {
  updateHeader();
  const packButton = $('#packButton');
  const allCollected = state.owned.length >= COLLECTIBLE_TOTAL;
  if (packButton) {
    packButton.disabled = state.points < PACK_COST || allCollected;
    packButton.textContent = allCollected ? '図鑑コンプリート！' : '100Pでパックを開く';
  }
  const packDescription = $('#packDescription');
  if (packDescription) {
    packDescription.textContent = allCollected
      ? 'すべての仲間と出会えたよ。クエストでカードPを集めて、カードを育てよう。'
      : 'まだ出会っていない仲間が出てきます。レアなボスナビが出ることも。かぶりは出ません。';
  }
  const search = collectionSearch.trim().toLocaleLowerCase('ja');
  let list = collectionLines.filter((monster) => {
    const owned = state.owned.includes(monster.id);
    if (collectionFilter === 'owned' && !owned) return false;
    if (collectionFilter === 'unowned' && owned) return false;
    if (collectionFilter === 'favorite' && !state.favorites.includes(monster.id)) return false;
    if (!search) return true;
    return (monster.name + ' ' + (monster.subject || '') + ' ' + (RANK_NAME[monster.rank] || '')).toLocaleLowerCase('ja').includes(search);
  });
  list = list.slice().sort((a, b) => {
    const ownedDiff = Number(state.owned.includes(b.id)) - Number(state.owned.includes(a.id));
    if (ownedDiff) return ownedDiff;
    const rankOrder = { zako: 1, evolved: 2, lastevo: 3, boss: 4 };
    return (rankOrder[a.rank] || 9) - (rankOrder[b.rank] || 9) || a.name.localeCompare(b.name, 'ja');
  });
  $('#collectionCount').textContent = list.length + '体を表示　・　仲間 ' + state.owned.length + '体';
  const displayList = list.slice(0, collectionLimit);
  $('#collectionGrid').innerHTML = displayList.map((monster) => {
    const owned = state.owned.includes(monster.id);
    const selected = state.team.includes(monster.id);
    const card = cardFor(monster.id);
    const level = levelFor(state.xp[monster.id] || 0);
    const xpNow = Number(state.xp[monster.id]) || 0;
    const fav = state.favorites.includes(monster.id);
    const favButton = owned ? '<button class="fav-toggle' + (fav ? ' is-fav' : '') + '" data-favorite="' + monster.id + '" aria-pressed="' + String(fav) + '" aria-label="お気に入り">' + (fav ? '⭐' : '☆') + '</button>' : '';
    const isLine = monster.rank === 'zako';
    const chainHtml = isLine ? '<span class="evo-chain">' + [0, 1, 2].map((s) => '<span class="evo-step' + (card.stage >= s ? ' reached' : '') + (card.stage === s ? ' current' : '') + '">' + STAGE_NAME[s] + '</span>').join('<span class="evo-arrow">→</span>') + '</span>' : '';
    const growText = !isLine ? '' : (card.stage >= 2 ? '・ラスエボ到達！ ⚡チャージが はやい' : '・経験値 ' + xpNow + ' / ' + evolveNeedXp(monster.id));
    const action = owned
      ? (canEvolve(monster.id) ? '<button class="button evolve-button" data-action="evolve" data-id="' + monster.id + '">✨ 進化できる！</button>' : '') + '<button class="button ' + (selected ? 'secondary' : '') + '" data-action="toggle-team" data-id="' + monster.id + '">' + (selected ? 'チームからはずす' : 'チームに入れる') + '</button>'
      : '<span class="pack-hint">🎁 ランダムパックで出会えるよ</span>';
    return '<article class="collection-item' + (owned ? ' owned' : '') + '">' +
      '<div class="collection-art">' + renderCard(card, { showInfo: true }) + '</div>' +
      '<div class="collection-meta"><strong>' + card.name + '</strong><small>' + (monster.subject || 'とくになし') + '・' + (RANK_NAME[card.rank] || 'ナビアン') + '・スキル：' + ((SKILLS[card.skill] || SKILLS.attack).name) + '（' + ((SKILLS[card.skill] || SKILLS.attack).role || '') + '）' + (owned ? '・Lv.' + level + growText : '') + '</small>' + chainHtml + '</div>' +
      '<div class="collection-actions">' + favButton + action + '</div></article>';
  }).join('');
  if (!displayList.length) {
    $('#collectionGrid').innerHTML = collectionFilter === 'favorite'
      ? '<div class="empty-state">まだお気に入りがいないよ。カードの☆を押して登録しよう。</div>'
      : '<div class="empty-state">見つかりませんでした。検索する言葉を変えてみよう。</div>';
  }
  $('#moreCardsButton').hidden = list.length <= collectionLimit;
  document.querySelectorAll('[data-filter]').forEach((button) => button.classList.toggle('active', button.dataset.filter === collectionFilter));
}

function toggleFavorite(id) {
  if (!state.owned.includes(id)) return;
  state.favorites = state.favorites.includes(id)
    ? state.favorites.filter((x) => x !== id)
    : [...state.favorites, id];
  saveState();
  renderCollection();
}

function toggleTeam(id) {
  if (!state.owned.includes(id)) return;
  const team = state.team.slice();
  if (team.includes(id)) {
    if (team.length <= 1) {
      notify('チームには、少なくとも1枚のカードが必要です。');
      return;
    }
    state.team = team.filter((item) => item !== id);
  } else {
    if (team.length >= MAX_TEAM) {
      notify('チームは' + MAX_TEAM + '枚まで。先にはずすカードを選んでね。');
      return;
    }
    state.team = team.concat(id);
  }
  saveState();
  renderTeam();
  renderCollection();
  renderHome();
}

function evolveCard(id) {
  if (!canEvolve(id)) return;
  const before = cardFor(id);
  state.stage[id] = stageOf(id) + 1;
  saveState();
  const after = cardFor(id);
  playSe('finale');
  notify('✨ ' + (before ? before.name : 'ナビアン') + ' が ' + (after ? after.name : '進化形') + ' に進化した！');
  renderTeam();
  renderCollection();
  renderHome();
}

const PACK_COST = 100;
const PACK_SIZE = 3;
const PACK_BONUS_POINTS = 10;
const CARD_BACK_URL = 'https://tt-sensei.github.io/1mon-1tou/assets/cards/backs/card-back.jpeg';
let packSlots = [];

function drawPackMonster(excluded) {
  // 新しい仲間は系統（通常の姿）で出会う。エボル・ラスエボは育てて進化させる形に一本化。
  // ボスナビは従来どおり低確率（6%）で出会える。
  const unowned = collectionLines.filter((m) => !state.owned.includes(m.id) && !excluded.includes(m.id));
  if (!unowned.length) return null;
  const roll = Math.random();
  const rank = roll < 0.06 ? 'boss' : 'zako';
  const order = [rank, 'zako', 'boss'];
  for (const r of order) {
    const pool = unowned.filter((m) => m.rank === r);
    if (pool.length) return pool[Math.floor(Math.random() * pool.length)];
  }
  return unowned[Math.floor(Math.random() * unowned.length)];
}

function buyPack() {
  if (state.owned.length >= COLLECTIBLE_TOTAL) {
    notify('図鑑コンプリート！ すべての仲間と出会えたよ。');
    return;
  }
  if (state.points < PACK_COST) {
    notify('カードPが足りないよ。クエストで集めよう。');
    return;
  }
  state.points -= PACK_COST;
  packSlots = [];
  const drawn = [];
  for (let i = 0; i < PACK_SIZE; i += 1) {
    const monster = drawPackMonster(drawn);
    if (monster) {
      drawn.push(monster.id);
      packSlots.push({ type: 'monster', id: monster.id });
    } else {
      packSlots.push({ type: 'bonus' });
    }
  }
  drawn.forEach((id) => { if (!state.owned.includes(id)) state.owned.push(id); });
  const bonusCount = packSlots.filter((slot) => slot.type === 'bonus').length;
  if (bonusCount) state.points += bonusCount * PACK_BONUS_POINTS;
  saveState();
  updateHeader();
  renderPack();
  $('#packOverlay').hidden = false;
}

function renderPack() {
  $('#packCards').innerHTML = packSlots.map((slot, index) => {
    const front = '<button type="button" class="pack-face front" data-action="flip-pack" data-index="' + index + '" aria-label="カードを開く"><img src="' + CARD_BACK_URL + '" alt=""></button>';
    if (slot.type === 'bonus') {
      return '<div class="pack-slot" data-pack-slot="' + index + '"><div class="pack-flip">' + front + '<div class="pack-face back"><div class="pack-bonus"><span>カードP</span><strong>+' + PACK_BONUS_POINTS + 'P</strong><small>全員集合済みのボーナス</small></div></div></div></div>';
    }
    const card = cardFor(slot.id);
    return '<div class="pack-slot" data-pack-slot="' + index + '"><div class="pack-flip">' + front + '<div class="pack-face back">' + renderCard(card, { showInfo: true }) + '<span class="pack-new">NEW!</span></div></div></div>';
  }).join('');
}

function startTrainingFromSetup() {
  runMode = 'practice';
  openSetup('practice');
}

function handleAction(action, button) {
  if (action === 'toggle-furigana') {
    furiganaOn = !furiganaOn;
    try { localStorage.setItem('edu:1mon-1tou-quest:furigana', furiganaOn ? 'on' : 'off'); } catch (e) { /* 保存できなくても続ける */ }
    syncHeaderToggles();
    syncFuriganaMode();
    return;
  }
  if (action === 'toggle-sound') {
    soundOn = !soundOn;
    try { localStorage.setItem('edu:1mon-1tou-quest:sound', soundOn ? 'on' : 'off'); } catch (e) { /* 保存できなくても続ける */ }
    syncHeaderToggles();
    if (soundOn) playSe('soundOn');
    return;
  }
  if (action === 'home') { showScreen('screen-home'); return; }
  if (action === 'setup') { openSetup('quest'); return; }
  if (action === 'today-world') {
    selectedWorld = todayWorldId();
    state.world = selectedWorld;
    saveState();
    openSetup('quest');
    return;
  }
  if (action === 'choose-practice') { startTrainingFromSetup(); return; }
  if (action === 'training' || action === 'review') { showScreen('screen-training'); return; }
  if (action === 'team') { showScreen('screen-team'); return; }
  if (action === 'collection') { showScreen('screen-collection'); return; }
  if (action === 'leave-run') { showScreen('screen-home'); return; }
  if (action === 'practice-mistakes') { beginReviewRun(); return; }
  if (action === 'retry-question') {
    if (!active) return;
    active.locked = false;
    $('#feedbackPanel').hidden = true;
    document.querySelectorAll('.answer-choice').forEach((choice) => { choice.disabled = false; choice.classList.remove('is-wrong'); });
    if ($('#typedAnswer')) { $('#typedAnswer').disabled = false; $('#typedAnswer').focus(); }
    return;
  }
  if (action === 'show-answer') { revealAnswer(); return; }
  if (action === 'next-question') { advanceQuestion(); return; }
  if (action === 'select-card') {
    if (!active || active.mode !== 'quest' || active.locked) return;
    const index = Number(button.dataset.index);
    const id = active.team[index];
    if (id && !active.handUsed.includes(id) && index !== active.selectedCard) {
      const sourceRect = button.getBoundingClientRect();
      active.selectedCard = index;
      drawHand();
      drawPreHint();
      drawAllyStage(true);
      flyCardToStage(sourceRect, cardFor(id));
      playSe('card');
    }
    return;
  }
  if (action === 'submit-typed') {
    if ($('#typedAnswer')) handleAnswer($('#typedAnswer').value);
    return;
  }
  if (action === 'replay') {
    if (!lastConfig) { openSetup('quest'); return; }
    if (lastConfig.mode === 'review') { beginReviewRun(); return; }
    selectedGrade = lastConfig.grade;
    selectedSubject = lastConfig.subject;
    openSetup(lastConfig.mode);
    return;
  }
  if (action === 'toggle-team') { toggleTeam(button.dataset.id); return; }
  if (action === 'evolve') { evolveCard(button.dataset.id); return; }
  if (action === 'more-cards') { collectionLimit += 24; renderCollection(); return; }
  if (action === 'buy-pack') { playSe('chest'); buyPack(); return; }
  if (action === 'flip-pack') { playSe('pageTurn');
    const slot = document.querySelector('[data-pack-slot="' + button.dataset.index + '"]');
    if (slot) slot.classList.add('flipped');
    return;
  }
  if (action === 'close-pack') {
    $('#packOverlay').hidden = true;
    renderCollection();
    return;
  }
}

document.addEventListener('click', (event) => {
  const button = event.target.closest('button');
  if (!button || button.disabled) return;
  if (button.dataset.action) { handleAction(button.dataset.action, button); return; }
  if (button.dataset.grade) {
    selectedGrade = Number(button.dataset.grade);
    selectedCategory = '';
    renderSetup();
    return;
  }
  if (button.dataset.subject) {
    selectedSubject = button.dataset.subject;
    selectedCategory = '';
    renderSetup();
    return;
  }
  if ('category' in button.dataset) {
    selectedCategory = button.dataset.category || '';
    renderSetup();
    return;
  }
  if (button.dataset.world) {
    selectedWorld = button.dataset.world;
    state.world = selectedWorld;
    saveState();
    renderSetup();
    return;
  }
  if (button.dataset.favorite) {
    toggleFavorite(button.dataset.favorite);
    return;
  }
  if (button.dataset.filter) {
    collectionFilter = button.dataset.filter;
    collectionLimit = 24;
    renderCollection();
    return;
  }
  if (button.dataset.answerIndex !== undefined && active) {
    const index = Number(button.dataset.answerIndex);
    handleAnswer(active.displayChoices[index], index);
  }
});

$('#startSetupButton').addEventListener('click', beginSetupRun);
$('#collectionSearch').addEventListener('input', (event) => {
  collectionSearch = event.target.value || '';
  collectionLimit = 24;
  renderCollection();
});
$('#collectionSearch').addEventListener('keydown', (event) => {
  if (event.key === 'Enter') {
    event.preventDefault();
    renderCollection();
  }
});

renderHome();
updateHeader();
syncHeaderToggles();
