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

test('两种语言各有二十五个生活场景，日常词和场景的每个播放入口都有音频', () => {
  const fs = require('node:fs');
  const path = require('node:path');
  const window = {};
  for (const name of ['seed','voices']) {
    require('node:vm').runInNewContext(fs.readFileSync(path.join(__dirname, '../data', name + '.js'), 'utf8'), { window });
  }
  for (const [lang, locale] of [['en','en-US'],['ja','ja-JP']]) {
    const units = lessons.filter(l => l.lang === lang && (!l.track && l.level === '入门'));
    assert.deepEqual(units.map(l => l.id.slice(3,5)), ['01','02','03','04','05','06','07','08','09','11','12','13','14','15','16','17','18','19','20','21','22','23','24','25','26']);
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

test('首月场景换题不能复用初练写句，17～26 的同轮材料不直接给出写句', () => {
  const Course = require('../course.js');
  const clean = s => s.normalize('NFKC').toLowerCase().replace(/[。.!?！？]+$/u, '');
  for (const u of lessons.filter(u => !u.track && u.level === '入门')) {
    for (const answer of u.practice.write.answers) {
      assert.equal(Course.grade('write', u.retest.write, answer), false, u.id);
    }
    if (Number(u.id.slice(3, 5)) < 17) continue;
    for (const r of [u.practice, u.retest]) {
      const texts = [u.example, u.tip, r.speak.model, r.listen.source, r.read.source, r.write.prompt];
      for (const answer of r.write.answers) {
        assert.ok(!texts.some(t => clean(t).includes(clean(answer))), u.id + ' ' + answer);
      }
    }
  }
});

test('17～26 的两门语言不能照搬同一套选项位置', () => {
  function positions(lang) {
    return lessons.filter(u => u.lang === lang && /^(1[789]|2[0-6])$/.test(u.id.slice(3, 5)))
      .flatMap(u => [u.practice, u.retest])
      .flatMap(r => [r.listen, r.read].map(t => t.options.indexOf(t.answer)));
  }
  const en = positions('en'), ja = positions('ja');
  assert.equal(en.length, 40);
  assert.equal(ja.length, 40);
  assert.ok(en.filter((x, i) => x === ja[i]).length < en.length / 2);
});
