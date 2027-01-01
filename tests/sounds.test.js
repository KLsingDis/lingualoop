'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const Voice = require('../voice.js');
const lessons = require('../data/lessons.js');

test('英式音标、两套假名与扩展课都有本地单音、例词、对照和全套任务音频', () => {
  const window = {};
  vm.runInNewContext(fs.readFileSync(path.join(__dirname, '../data/sounds.js'), 'utf8'), {window});
  const seen = new Set();
  for (const unit of lessons.filter(u => u.level === '零基础')) {
    const bank = window.SOUNDS[unit.lang === 'ja' ? 'ja-JP' : 'en-GB'];
    function clip(text) {
      const file = bank[text];
      assert.ok(file, unit.id + ' 缺音频 ' + text);
      if (!seen.has(file)) assert.ok(fs.statSync(path.join(__dirname, '..', file)).size > 800, file);
      seen.add(file);
    }
    for (const text of [unit.exampleAudio, ...[unit.practice, unit.retest].flatMap(r =>
      [r.listen.source, r.speak.model])]) {
      for (const part of text.split(/、|, /)) clip(part);
    }
    if (!unit.track) continue;
    for (const [symbol] of unit.phrases) {
      const info = unit.sounds[symbol];
      assert.ok(info.word && info.gloss && info.compare);
      clip(unit.lang === 'ja' ? symbol : '/' + symbol + '/');
      clip(info.word);
      clip(info.compare);
    }
  }
});

test('日语扩展涵盖浊音、半浊音、拗音、促音和长音，辨听不混用同音选项', () => {
  const units = lessons.filter(u => u.track === 'kanaPlus');
  const symbols = new Set(units.flatMap(u => u.phrases.map(p => p[0])));
  for (const s of ['が','ぢ','づ','ぱ','きゃ','しゅ','ぴょ','きって','おばあさん','ガ','ピョ','キッテ','ビール']) {
    assert.ok(symbols.has(s), s);
  }
  for (const u of units) for (const r of [u.practice,u.retest]) {
    assert.equal(r.listen.answer, r.listen.source);
    assert.ok(!r.listen.options.includes('じ') || !r.listen.options.includes('ぢ'));
    assert.ok(!r.listen.options.includes('ず') || !r.listen.options.includes('づ'));
  }
});

test('慢速和重复只在整组播完时完成一次，切题终止后续片段', () => {
  let clip, count = 0;
  const player = Voice.create({Audio: class {
    constructor(src) { this.src = src; clip = this; }
    play() {} pause() {}
  }}, {'ja-JP':{'か':'ka','が':'ga'}},assert.fail);
  const play = () => player.play('ja-JP',['か','が'],()=>count++, {rate:0.75,repeat:2});
  play();
  const first = clip;
  for (const name of ['ka','ga','ka','ga']) {
    assert.equal(clip.src,name);
    assert.equal(clip.playbackRate,0.75);
    assert.equal(count,0);
    clip.onended();
  }
  first.onended();
  assert.equal(count,1);
  play();
  const stale = clip;
  player.stop();
  stale.onended();
  assert.equal(clip,stale);
  assert.equal(count,1);
});

test('音标单音损坏时不朗读音标字符串，不解锁听力', () => {
  let warned = 0;
  const player = Voice.create({speechSynthesis:{cancel(){},speak:assert.fail}}, {}, () => warned++);
  player.play('en-GB','/p/',assert.fail);
  assert.equal(warned,1);
});
