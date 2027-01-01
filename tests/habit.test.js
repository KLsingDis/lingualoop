const test = require('node:test');
const assert = require('node:assert/strict');
const Study = require('../study');
const Voice = require('../voice');

test('旧记录仅按真实过关日续签，跨年、重复、漏日和目标提醒', () => {
  const day = '2027-01-01';
  const [item] = Study.itemsFor('ja', [['茶','茶叶']]);
  let record;
  const history = ['2026-12-30','2026-12-31'];
  const check = (time, date = day) => Study.habit(history, { a: record }, date, time, 1, '19:00');
  for (const result of ['right','right','reveal','right','wrong','right','right','right','right']) {
    record = Study.answer(item, record, result, day);
    assert.equal(check('18:59').count, 0);
    assert.equal(check('18:59').remind, false);
    assert.equal(check('19:00').remind, true);
    assert.equal(check('19:00').streak, 2);
  }
  record = Study.answer(item, record, 'right', day);
  const status = check('20:00');
  assert.equal(status.count, 1);
  assert.equal(status.remind, false);
  assert.equal(status.streak, 3);
  assert.deepEqual(Study.habit(status.days, {a:record}, day, '20:00', 1, '').days, status.days);
  assert.equal(check('20:00','2027-01-03').streak, 0);
  assert.equal(Study.habit([], {}, day, '23:59', 1, '').remind, false);
});

test('本地音频优先，取消后迟到的结束事件和失败不能解锁听力', () => {
  let clip, utter, completed = 0;
  const voice = Voice.create({ Audio: class {
    constructor(src) { clip = this; this.src = src; }
    play() {} pause() {}
  }, speechSynthesis: { cancel() {}, speak(u) { utter = u; } },
  SpeechSynthesisUtterance: class {} }, {'en-US':{'tea':'tea.mp3'}}, assert.fail);
  const play = () => voice.play('en-US','tea', () => completed++);
  play();
  assert.equal(clip.src,'tea.mp3');
  const late = clip.onended;
  voice.stop();
  late();
  assert.equal(completed,0);
  play();
  clip.onerror();
  assert.equal(utter.lang,'en-US');
  clip.onended();
  assert.equal(completed,0);
  utter.onend();
  play();
  clip.onended();
  assert.equal(completed,2);
});

test('音频损坏且无系统语音时，只告警一次且迟到的结束事件无效', () => {
  let clip, warnings = 0;
  const voice = Voice.create({ Audio: class {
    constructor() { clip = this; }
    play() {}
    pause() {}
  } }, {'ja-JP':{'水':'missing.mp3'}}, () => warnings++);
  voice.play('ja-JP','水', assert.fail);
  clip.onerror();
  clip.onerror();
  clip.onended();
  assert.equal(warnings, 1);
  voice.play('en-US','constructor', assert.fail);
  assert.equal(warnings, 2);
});
