// 防止跟打或看答案被算成默写，以及刷新、跨日后进度丢失。
'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { itemsFor, dailyItems, plan, answer, matches, dayKey } = require('../study.js');

const items = itemsFor('en', [['T-shirt', 'T恤'], ['shirt', '衬衫'], ['water', '水'],
  ['breakfast', '早餐'], ['morning', '早上'], ['evening', '晚上']]);
const today = '2026-12-31';
const tomorrow = '2027-01-01';
const id = items[0].id;

function passDay() {
  const records = {};
  for (let turn = 0; turn < 25; turn++) {
    const { item, stage } = plan(items, records, today);
    assert.equal(item.id, items[turn % 5].id);
    assert.equal(stage, ['copy', 'copy', 'copy', 'recall', 'retest'][Math.floor(turn / 5)]);
    records[item.id] = answer(item, records[item.id], 'right', today, turn + 1);
  }
  return records;
}

test('每组五个新词，分轮交错，跟打不计独立答对，隔天先复习', () => {
  const records = passDay();
  assert.equal(records[id].correct, 2);
  assert.equal(records[id].fsrs.due, tomorrow);
  assert.equal(plan(items, records, today).item, undefined);
  assert.equal(plan(items, records, today).completed, 5);
  assert.equal(plan(items, records, tomorrow).stage, 'review');
  for (const item of items.slice(0, 5)) {
    records[item.id] = answer(item, records[item.id], 'right', tomorrow, 20);
    assert.equal(records[item.id].fsrs.due, '2027-01-04');
  }
  assert.equal(plan(items, records, tomorrow).item.id, items[5].id);
});

test('只有一个词也要分五次提交，刷新后从未完成的阶段继续', () => {
  const one = items.slice(0, 1);
  const copy = answer(one[0], undefined, 'right', today, 1);
  assert.equal(copy.correct, 0);
  const records = JSON.parse(JSON.stringify({ [id]: copy }));
  assert.equal(plan(one, records, today).stage, 'copy');
  for (let i = 0; i < 2; i++) records[id] = answer(one[0], records[id], 'right', today);
  assert.equal(plan(one, records, today).stage, 'recall');
  records[id] = answer(one[0], records[id], 'right', today, 2);
  assert.equal(plan(one, records, tomorrow).stage, 'retest');
  records[id] = answer(one[0], records[id], 'right', tomorrow, 3);
  assert.equal(records[id].fsrs.due, '2027-01-02');
});

test('默写失败、复测看答案或复习失败都必须重新跟打并通过两轮', () => {
  const passed = passDay()[id];
  for (const result of ['wrong', 'reveal']) {
    for (const stage of ['recall', 'retest', 'review']) {
      let r = answer(items[0], { ...passed, stage }, result, tomorrow, 16);
      assert.equal(r.stage, 'copy');
      assert.equal(r.wrong, 1);
      assert.equal(r.fsrs.due, null);
      assert.equal(plan(items, { [id]: r }, tomorrow).completed, 0);
      for (const next of ['copy', 'copy', 'recall', 'retest', 'review']) {
        r = answer(items[0], r, 'right', tomorrow, 17);
        assert.equal(r.stage, next);
      }
      assert.equal(r.fsrs.due, '2027-01-02');
    }
  }
});

test('旧词逾期仍优先，答错后留在复习队列，不能借新词绕过', () => {
  const records = passDay();
  const later = '2027-01-05';
  records[id] = answer(items[0], records[id], 'wrong', later, 99);
  assert.equal(plan(items, records, later).item.id, items[1].id);
  for (const item of items.slice(1, 5)) {
    records[item.id] = answer(item, records[item.id], 'right', later, 100);
  }
  assert.equal(plan(items, records, later).item.id, id);
  assert.equal(plan(items, records, later).stage, 'copy');
});

test('场景表达次日进入每日复习，重练不丢失，也不提前加入未学内容', () => {
  const records = passDay();
  const daily = items.slice(4);
  assert.equal(dailyItems(daily, items, records, today).length, 2);
  const due = dailyItems(daily, items, records, tomorrow);
  assert.equal(due.length, 6);
  assert.equal(plan(due, records, tomorrow).reviews, 5);
  records[id] = answer(items[0], records[id], 'wrong', tomorrow, 55);
  assert.equal(dailyItems([], items, records, tomorrow).length, 5);
});

test('按语言和词义区分进度，去重并兼容旧题库，日语同形词不直接露出答案', () => {
  const bank = itemsFor('ja', [['水', '水 みず mizu'], { word: '水', meaning: '水 みず mizu' }]);
  assert.equal(bank.length, 1);
  assert.equal(bank[0].prompt, 'みず mizu');
  assert.notEqual(bank[0].id, itemsFor('en', [['水', '水 みず mizu']])[0].id);
  assert.notEqual(bank[0].id, itemsFor('ja', [['水', '水 みず']])[0].id);
  assert.ok(matches(' t-SHIRT ', 'T-shirt'));
  assert.ok(!matches('tshirt', 'T-shirt'));
  assert.ok(matches('か\u3099', 'が'));
  assert.equal(dayKey(new Date(2027, 0, 1, 0, 1)), tomorrow);
});

test('跟打可选三到五遍，刷新保留计数，中途改目标不跳过这一轮', () => {
  for (const n of [3, 4, 5]) {
    let record;
    for (let i = 1; i <= n; i++) {
      record = answer(items[0], record, 'right', today, i, i === 1 ? n : 3);
      record = JSON.parse(JSON.stringify(record));
      assert.equal(record.stage, i === n ? 'recall' : 'copy');
      assert.equal(record.correct, 0);
      assert.equal(record.copies, i);
    }
    const reset = answer(items[0], record, 'reveal', today, 9, n);
    assert.equal(reset.copies, 0);
    assert.equal(answer(items[0], reset, 'right', today, 10, 4).copyGoal, 4);
  }
});

test('旧存档沿用默写和复习进度，旧跟打记录从第一遍开始', () => {
  const old = {item_id:id, started:today, correct:0, wrong:0, box:0, fsrs:{due:null}};
  for (const [stage, next] of Object.entries({copy:'copy', recall:'retest', retest:'review',review:'review'})) {
    const record = answer(items[0], { ...old, stage }, 'right', today);
    assert.equal(record.stage, next);
    if (stage === 'copy') assert.equal(record.copies, 1);
  }
});
