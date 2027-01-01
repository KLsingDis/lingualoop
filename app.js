'use strict';

const $ = selector => document.querySelector(selector);
const input = $('#answer');
const warning = $('#warning');

function warn(message) {
  warning.hidden = false;
  warning.textContent = message;
}

function read(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    warn('无法读取本机记录，请检查浏览器的存储权限。');
    return fallback;
  }
}

function save(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    warn('无法保存到本机，请检查浏览器存储空间和权限。');
    return false;
  }
}

const library = { ...window.VOICES };
for (const [locale, clips] of Object.entries(window.SOUNDS ?? {})) {
  library[locale] = { ...clips, ...library[locale] };
}
const voice = Voice.create(window, library, warn);
// 复习和错题本可能没有当前课程，用完整条目编号匹配，避免把普通单词当音标。
const soundCards = new Map();
for (const unit of LESSONS.filter(u => u.level === '零基础')) {
  for (const item of Study.itemsFor(unit.lang, unit.phrases)) {
    const symbol = unit.lang === 'ja' ? item.answer :
      '/' + (unit.track === 'ipa' ? item.answer : item.meaning.match(/\/(.+?)\//)?.[1]) + '/';
    soundCards.set(item.id, { symbol, unit });
  }
}
const custom = read('lt-custom', {});
const records = read('lt-study-v1', {});
const courses = read('lt-courses-v1', {});
let lesson = null;
const isStudy = () => tab === 'daily' || tab === 'course';
let wrong = read('lt-wrong', []);
let lang = read('lt-language', 'en') === 'ja' ? 'ja' : 'en';
let tab = 'daily', mode = 'meaning';
let allItems, bank, deck, card, stage, day, checked, score, index;
const steps = ['copy', 'recall', 'retest'];
const labels = { copy: '照着上方内容输入', recall: '凭记忆拼写', retest: '再默写一遍' };

const habit = read('lt-habit-v1', {});
const goal = $('#goal'), clock = $('#clock'), notify = $('#notify');
goal.value = String(habit.goal ?? 3);
const copies = $('#copies');
copies.value = String(habit.copies ?? 3);
function copyTarget() {
  return records[card?.id]?.copyGoal ?? Number(copies.value);
}

function showCopyStep() {
  const current = (records[card.id]?.copies ?? 0) + 1;
  $('#steps span').textContent = '跟打 ' + current + '/' + copyTarget();
  $('#feedback').textContent = current === copyTarget()
    ? '最后一遍跟打，接下来遮住答案。' : '边读边打，记住拼写。';
}
clock.value = habit.time || '19:00';
notify.checked = !!habit.enabled;

function refreshHabit() {
  const now = new Date();
  const today = Study.dayKey(now);
  const status = Study.habit(habit.days ?? [], records, today, now.toTimeString().slice(0, 5),
    Number(goal.value), notify.checked ? clock.value : '');
  if (status.days.length !== habit.days?.length && status.days.length) {
    habit.days = status.days;
    save('lt-habit-v1', habit);
  }
  clock.disabled = !notify.checked;
  $('#streak').textContent = status.streak ? '连续 ' + status.streak + ' 天' : '今天开始打卡';
  const left = Number(goal.value) - status.count;
  const label = left <= 0 ? '✓ 目标达成' : status.count ? '✓ 已打卡' : '今日目标';
  const target = label + ' · ' + status.count + ' / ' + goal.value + ' 词';
  if ($('#target').textContent !== target) $('#target').textContent = target;
  $('#nudge').hidden = !status.remind || habit.dismissed === today;
  $('#nudge span').textContent = status.count ? '再过关 ' + left + ' 词就达标了。' :
    status.streak ? '今天过关 1 词，就能连续学习 ' + (status.streak + 1) + ' 天。' : '到学习时间了，先过关一个词吧。';
}
for (const control of [goal, clock, notify, copies]) {
  control.onchange = () => {
    if (!clock.value) clock.value = '19:00';
    Object.assign(habit, { copies: Number(copies.value), goal: Number(goal.value), enabled: notify.checked, time: clock.value });
    save('lt-habit-v1', habit);
    refreshHabit();
    if (control === copies && stage === 'copy' && !checked && !$('#spelling').hidden) showCopyStep();
  };
}
$('#nudge button').onclick = () => {
  habit.dismissed = Study.dayKey();
  save('lt-habit-v1', habit);
  refreshHabit();
};
refreshHabit();
setInterval(refreshHabit, 30000);

function isWrong(item) {
  return wrong.some(w => w.lang === item.lang && w.word === item.answer &&
    (!w.meaning || w.meaning === item.meaning));
}

function updateCount() {
  $('#wrongCount').textContent = allItems.filter(isWrong).length;
}

function start() {
  voice.stop();
  const rows = custom[lang]?.length ? custom[lang] : window.SEED[lang];
  const units = LESSONS.filter(unit => unit.lang === lang);
  allItems = Study.itemsFor(lang, [...rows, ...units.flatMap(unit => unit.phrases)]);
  updateCount();
  bank = tab === 'wrong' ? allItems : Study.itemsFor(lang, lesson?.phrases ?? rows);
  if (tab === 'daily') bank = Study.dailyItems(bank, allItems, records, Study.dayKey());
  for (const button of document.querySelectorAll('[data-lang],[data-tab]')) {
    const active = button.dataset.lang === lang || button.dataset.tab === tab;
    button.setAttribute('aria-pressed', String(active));
  }
  index = score = 0;
  deck = tab === 'wrong' ? bank.filter(isWrong) : [...bank];
  $('#course').hidden = tab !== 'course';
  $('#spelling').hidden = tab === 'course' && !lesson;
  if (tab === 'course' && !lesson) {
    $('#note').textContent = '先背表达，再完成听、说、读、写四项任务。';
    LessonUI.catalog(units, courses, records, selected => {
      lesson = selected;
      start();
    });
    return;
  }
  if (!isStudy()) {
    for (let i = deck.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [deck[i], deck[j]] = [deck[j], deck[i]];
    }
  }
  render();
}

function progress(done, total) {
  $('#bar').max = total || 1;
  $('#bar').value = done;
  $('#progress').textContent = isStudy()
    ? (lesson ? '本课今日 ' : '今日完成 ') + done + ' / ' + total + ' 词'
    : '已练 ' + done + ' / ' + total + ' · 答对 ' + score;
}

function render() {
  voice.stop();
  day = Study.dayKey();
  const daily = isStudy();
  const plan = Study.plan(bank, records, day);
  if (lesson) {
    $('#spelling').hidden = !plan.item;
    const state = courses[lesson.id] ??= {};
    LessonUI.open(lesson, state, plan, () => {
      lesson = null;
      start();
    }, () => save('lt-courses-v1', courses));
    if (!plan.item) return;
  }
  card = daily ? plan.item : deck[index];
  stage = daily ? plan.stage : 'practice';
  checked = false;
  input.value = '';
  input.readOnly = false;
  $('#feedback').className = '';
  $('#feedback').textContent = '';
  $('#check').textContent = '检查';
  $('#check').disabled = true;
  $('#practice').hidden = !card;
  const phoneticKeys = $('#phoneticKeys');
  phoneticKeys.replaceChildren();
  if (card?.meaning.startsWith('英式教学音标 · ')) LessonUI.phoneticKeys(phoneticKeys, input);
  Handwriting.reset(lesson?.level === '零基础' && card && stage !== 'review',
    stage === 'copy' ? card?.answer : '');
  $('#speak').hidden = !card;
  const sound = soundCards.get(card?.id);
  const panel = $('#soundPractice');
  panel.replaceChildren();
  panel.hidden = !sound;
  if (sound) LessonUI.soundPractice(panel, sound.unit, sound.symbol, stage === 'copy');
  if (card) {
    const { locale, text } = pronunciation(card);
    const local = Object.hasOwn(library[locale] ?? {}, text);
    $('#speak').title = local ? '播放本地合成发音' : '播放系统合成发音';
    $('#speak').setAttribute('aria-label', $('#speak').title);
  }
  $('#show').hidden = !card || stage === 'copy';
  $('#show').textContent = daily ? '想不起来' : '看答案';
  $('#again').hidden = !!card || daily || !deck.length;
  $('#modeBtn').hidden = !card || stage === 'copy';
  $('#modeBtn').textContent = mode === 'meaning' ? '切换到听写' : '切换到看中文打';
  $('#steps span').textContent = '跟打';
  $('#steps').hidden = !steps.includes(stage);
  document.querySelectorAll('#steps span').forEach((el, i) => {
    el.className = i === steps.indexOf(stage) ? 'current' : i < steps.indexOf(stage) ? 'done' : '';
  });
  progress(daily ? plan.completed : index, daily ? plan.total : deck.length);
  $('#note').textContent = daily
    ? '跟打后独立默写 2 遍，次日复习。'
    : '加练不改变今日背诵进度。';
  if (!card) {
    $('#prompt').textContent = daily ? '今日背诵已完成' : deck.length ? '这轮练完了' : '错题本是空的';
    $('#hint').textContent = daily
      ? (plan.nextDue ? '下次复习 · ' + plan.nextDue : '可以导入新题库继续练习')
      : deck.length ? '独立答对 ' + score + ' 词' : '答错或查看答案的词会出现在这里';
    return;
  }
  const copy = stage === 'copy';
  const listening = !copy && mode === 'listen';
  if (plan.reviews && daily) $('#note').textContent = '先复习到期词，还剩 ' + plan.reviews + ' 词。';
  $('#prompt').textContent = copy ? card.answer : listening ? '听发音，写出单词' : card.prompt;
  if (listening && sound) {
    const kind = sound.unit.lang === 'en' ? (sound.unit.track === 'ipa' ? '音标' : '字母') :
      (/[ァ-ヿ]/.test(card.answer) ? '片假名' : '平假名');
    $('#prompt').textContent = '听发音，写' + kind;
  }
  $('#prompt').lang = copy ? lang : 'zh-CN';
  $('#hint').textContent = copy ? card.meaning :
    (stage === 'review' ? '到期复习 · ' : '') + [...card.answer].length + ' 个字符';
  input.placeholder = labels[stage] || (listening ? '听音拼写' : '写出对应的单词');
  input.lang = lang;
  if (copy) showCopyStep();
  else $('#feedback').textContent = stage === 'retest' ? '这是第二次默写，答对就过关。' : '写完再检查。';
  input.focus({ preventScroll: true });
  if (listening) speak();
}

function pronunciation(item) {
  const sound = soundCards.get(item.id);
  if (sound) return { locale: item.lang === 'ja' ? 'ja-JP' : 'en-GB', text: sound.symbol };
  const exemplar = item.meaning.startsWith('英式教学音标 · ');
  return {
    locale: item.lang === 'ja' ? 'ja-JP' : exemplar ? 'en-GB' : 'en-US',
    text: exemplar ? item.meaning.split(' · ').at(-1) : item.answer
  };
}

function speak() {
  if (!card) return;
  const { locale, text } = pronunciation(card);
  // 同音假名加读例词，避免仅凭相同的声音猜写法。
  const info = soundCards.get(card.id)?.unit.sounds?.[card.answer];
  const cue = info && /^[おをじぢずづオヲジヂズヅ]$/.test(text) ? [text, info.word] : text;
  voice.play(locale, soundCards.get(card.id)?.unit.track === 'ipa'
    ? Voice.demo(text, info?.word, stage === 'copy') : cue);
}

function playText(text, done) {
  const basic = lesson?.level === '零基础';
  const parts = basic ? text.split(/、|, /) : text;
  voice.play(lang === 'ja' ? 'ja-JP' : basic ? 'en-GB' : 'en-US', parts, done);
}

function submit(reveal = false) {
  if (!card || checked || (!reveal && !input.value.trim())) return;
  const daily = isStudy();
  if (daily && day !== Study.dayKey()) return start();
  const right = !reveal && Study.matches(input.value, card.answer);
  const result = right ? 'right' : reveal ? 'reveal' : 'wrong';
  checked = true;
  input.readOnly = true;
  $('#show').hidden = $('#modeBtn').hidden = true;
  $('#check').disabled = false;
  $('#check').textContent = '继续 →';
  let passed = right;
  if (daily) {
    const record = Study.answer(card, records[card.id], result, day, Date.now(), Number(copies.value));
    records[card.id] = record;
    save('lt-study-v1', records);
    refreshHabit();
    passed = record.stage === 'review';
    const plan = Study.plan(bank, records, day);
    progress(plan.completed, plan.total);
  } else {
    if (right) score++;
    progress(index + 1, deck.length);
  }

  if (!right && !isWrong(card)) wrong.push({ lang, word: card.answer, meaning: card.meaning });
  if (passed) wrong = wrong.filter(w => w.lang !== lang || w.word !== card.answer ||
    (w.meaning && w.meaning !== card.meaning));
  save('lt-wrong', wrong);
  updateCount();
  const feedback = $('#feedback');
  feedback.className = right ? 'ok' : 'bad';
  if (!right) {
    feedback.textContent = card.answer + ' · ' + card.meaning +
      (daily ? '。已加入错题本，从跟打重练。' : '。已加入错题本。');
  } else if (passed) {
    feedback.textContent = daily ? '已通过，下次复习 ' + records[card.id].fsrs.due : '拼写正确';
  } else {
    const record = records[card.id];
    feedback.textContent = stage !== 'copy' ? '第一次默写正确，还差一次默写。' :
      record.stage === 'copy' ? '跟打正确，还需跟打 ' + (record.copyGoal - record.copies) + ' 遍。' :
        '跟打完成，接下来独立默写两遍。';
  }
  if (right) speak();
  $('#check').focus({ preventScroll: true });
}

$('#practice').onsubmit = event => {
  event.preventDefault();
  if (!checked) return submit();
  if (!isStudy()) index++;
  render();
};
$('#practice').onkeydown = event => {
  if (event.key === 'Enter' && event.repeat && !event.isComposing) event.preventDefault();
};
input.oninput = () => { $('#check').disabled = !input.value.trim(); };
$('#show').onclick = () => submit(true);
$('#speak').onclick = speak;
$('#again').onclick = start;
$('#modeBtn').onclick = () => {
  mode = mode === 'meaning' ? 'listen' : 'meaning';
  render();
};
document.querySelectorAll('[data-lang]').forEach(button => button.onclick = () => {
  lesson = null;
  lang = button.dataset.lang;
  save('lt-language', lang);
  if (tab !== 'course') tab = 'daily';
  start();
});
document.querySelectorAll('[data-tab]').forEach(button => button.onclick = () => {
  lesson = null;
  tab = button.dataset.tab;
  start();
});

$('#import').onclick = () => $('#file').click();
$('#file').onchange = async event => {
  const file = event.target.files[0];
  if (!file) return;
  event.target.value = '';
  const target = lang;
  try {
    const text = (await file.text()).trim();
    const rows = text.startsWith('[') ? JSON.parse(text) :
      text.split(/\r?\n/).map(line => line.split(/\t|,/).slice(0, 2));
    const items = Study.itemsFor(target, rows);
    if (!items.length) return warn('没读到题，请检查每行是否有单词和中文意思。');
    const next = items.map(item => [item.answer, item.meaning]);
    if (!save('lt-custom', { ...custom, [target]: next })) return;
    custom[target] = next;
    warning.hidden = true;
    if (target === lang) {
      lesson = null;
      tab = 'daily';
      start();
    }
  } catch {
    warn('导入失败，请检查文件是否为两列 CSV、TSV 或 JSON 数组。');
  }
};
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) refreshHabit();
  if (!document.hidden && isStudy() && day !== Study.dayKey()) start();
});
start();
