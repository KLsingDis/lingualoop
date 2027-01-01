'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const lessons = require('../data/lessons.js');
test('两套基本假名各覆盖 46 字，英式教学音标覆盖 44 音', () => {
  for (const [track, count] of [['hiragana', 46], ['katakana', 46], ['ipa', 44]]) {
    assert.equal(new Set(lessons.filter(x => x.track === track).flatMap(x => x.phrases.map(p => p[0]))).size, count);
  }
});
test('三条考试路线均有专项任务及换题复测', () => {
  for (const track of ['n1', 'ielts', 'toefl']) {
    assert.ok(lessons.filter(x => x.track === track).length >= 2);
  }
});

test('两种语言各有十五个生活场景，日常词和场景的每个播放入口都有音频', () => {
  const fs = require('node:fs');
  const path = require('node:path');
  const window = {};
  for (const name of ['seed','voices']) {
    require('node:vm').runInNewContext(fs.readFileSync(path.join(__dirname, '../data', name + '.js'), 'utf8'), { window });
  }
  for (const [lang, locale] of [['en','en-US'],['ja','ja-JP']]) {
    const units = lessons.filter(l => l.lang === lang && (!l.track && l.level === '入门'));
    assert.deepEqual(units.map(l => l.id.slice(3,5)), ['01','02','03','04','05','06','07','08','09','11','12','13','14','15','16']);
    const texts = new Set(window.SEED[lang].map(row => row[0]));
    for (const unit of units) {
      for (const [word] of unit.phrases) texts.add(word);
      texts.add(unit.example.split('—')[0].trim());
      for (const round of [unit.practice, unit.retest]) {
        texts.add(round.listen.source);
        texts.add(round.speak.model);
      }
    }
    assert.deepEqual(Object.keys(window.VOICES[locale]).sort(), [...texts].sort());
    for (const text of texts) {
      const file = window.VOICES[locale][text];
      assert.ok(file, text);
      assert.ok(fs.statSync(path.join(__dirname, '..', file)).size > 1024, text);
    }
  }
});


test('寻找设施、确认库存和外送留言换题后，照搬初练句子不能过关', () => {
  const Course = require('../course.js');
  for (const lang of ['en', 'ja']) {
    for (const suffix of ['14-facilities', '15-stock', '16-delivery']) {
      const unit = lessons.find(u => u.id === lang + '-' + suffix);
      assert.ok(unit, lang + '-' + suffix);
      for (const round of [unit.practice, unit.retest]) {
        assert.ok(round.write.answers.length >= 2);
        for (const answer of round.write.answers) {
          assert.ok(Course.grade('write', round.write, answer));
          const other = round === unit.practice ? unit.retest : unit.practice;
          assert.equal(Course.grade('write', other.write, answer), false);
        }
      }
    }
  }
});
