// 防止缺少技能、复测抄题、看答案后误过关，或把口语自评记成客观成绩。
'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const Course = require('../course.js');
const lessons = require('../data/lessons.js');

test('两种语言均先提供零基础课程，并允许在跟打前阅读发音与输入提示', () => {
  for (const lang of ['en', 'ja']) {
    const first = lessons.find(unit => unit.lang === lang);
    assert.equal(first.level, '零基础');
    assert.ok(first.tip.includes('输入'));
    assert.ok(first.exampleAudio);
  }
});

test('英语、日语场景均有完整课程和独立复测', () => {
  Course.validate(lessons);
  for (const lang of ['en', 'ja']) {
    assert.ok(lessons.filter(l => l.lang === lang).length >= 2);
  }
  for (const lesson of lessons) {
    for (const key of ['listen', 'speak', 'read', 'write']) {
      const copy = structuredClone(lesson);
      copy.retest[key] = copy.practice[key];
      assert.throws(() => Course.validate([copy]), /复测/);
      delete copy.retest[key];
      assert.throws(() => Course.validate([copy]), /缺少/);
    }
  }
});

test('校验重复编号、无效选项和空白书写答案', () => {
  const lesson = structuredClone(lessons[0]);
  assert.throws(() => Course.validate([lesson, lesson]), /编号/);
  lesson.practice.listen.answer = '不在选项中';
  assert.throws(() => Course.validate([lesson]), /选项/);
  lesson.practice.listen = lessons[0].practice.listen;
  lesson.practice.write.answers = [' '];
  assert.throws(() => Course.validate([lesson]), /答案/);
});

test('听力必须播放，口语只记自评，四项齐全才排七天复测，复测独立计数', () => {
  const state = {};
  const day = '2026-12-30';
  assert.equal(Course.round(state, day), 'practice');
  const tasks = lessons[0].practice;
  assert.equal(Course.grade('listen', tasks.listen, tasks.listen.answer, false), false);
  assert.equal(Course.grade('listen', tasks.listen, tasks.listen.answer, true), true);
  assert.equal(Course.grade('write', tasks.write, ''), false);
  assert.ok(Course.grade('write', tasks.write, tasks.write.answers[0].toUpperCase() + '！'));
  for (const k of ['listen', 'read', 'write']) Course.mark(state, k, day);
  assert.equal(state.due, undefined);
  Course.mark(state, 'speak', day);
  assert.equal(state.practice.speak, 'self');
  assert.equal(state.due, '2027-01-06');
  assert.equal(Course.round(state, '2027-01-05'), 'waiting');
  assert.equal(Course.round(state, '2027-01-06'), 'retest');
  Course.mark(state, 'speak', state.due);
  assert.equal(Course.round(state, state.due), 'retest');
  for (const k of ['listen', 'read', 'write']) Course.mark(state, k, state.due);
  assert.equal(Course.round(state, '2027-02-01'), 'finished');
});
