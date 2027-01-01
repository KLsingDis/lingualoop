'use strict';

const Study = (() => {
  const dailyLimit = 5;
  const intervals = [1, 3, 7, 15, 30];

  function dayKey(date = new Date()) {
    const pad = n => String(n).padStart(2, '0');
    return [date.getFullYear(), pad(date.getMonth() + 1), pad(date.getDate())].join('-');
  }

  function after(day, days) {
    const date = new Date(day + 'T12:00:00');
    date.setDate(date.getDate() + days);
    return dayKey(date);
  }

  function itemsFor(lang, rows) {
    const items = new Map();
    for (const row of rows) {
      const [word, meaning] = Array.isArray(row) ? row :
        [row?.word ?? row?.term ?? row?.expression, row?.meaning ?? row?.definition ?? row?.gloss];
      if (typeof word !== 'string' || typeof meaning !== 'string') continue;
      const answer = word.trim().normalize();
      const gloss = meaning.trim();
      if (!answer || !gloss) continue;
      const id = JSON.stringify([lang, answer, gloss]);
      // 日语题里“水 みず mizu”这样的提示需要去掉与答案相同的汉字。
      const prompt = gloss.startsWith(answer + ' ') ? gloss.slice(answer.length).trim() : gloss;
      items.set(id, { id, lang, answer, meaning: gloss, prompt });
    }
    return [...items.values()];
  }

  function matches(value, answer) {
    return value.trim().normalize().toLowerCase() === answer.normalize().toLowerCase();
  }

  function dailyItems(bank, all, records, day) {
    const ids = new Set(bank.map(item => item.id));
    return all.filter(item => {
      if (ids.has(item.id)) return true;
      const r = records[item.id];
      return r && r.started < day && (r.stage === 'review' || r.relearning);
    });
  }

  function plan(items, records, day) {
    const pending = [], fresh = [], reviews = [];
    let completed = 0, introduced = 0, nextDue = null;
    for (const item of items) {
      const r = records[item.id];
      if (!r) {
        fresh.push(item);
        continue;
      }
      if (r.started === day) introduced++;
      if (r.stage !== 'review') {
        (r.relearning ? reviews : pending).push(item);
      } else if (r.fsrs.due <= day) {
        reviews.push(item);
      } else {
        if (r.completed === day) completed++;
        if (!nextDue || r.fsrs.due < nextDue) nextDue = r.fsrs.due;
      }
    }
    const newCount = Math.min(fresh.length, Math.max(0, dailyLimit - introduced));
    pending.push(...fresh.slice(0, newCount));
    // 最近答过的词排到队尾。刷新后仍按同一顺序继续。
    const queue = reviews.length ? reviews : pending;
    queue.sort((a, b) => (records[a.id]?.last_seen ?? 0) - (records[b.id]?.last_seen ?? 0));
    const item = queue[0];
    return {
      item, stage: item && (records[item.id]?.stage ?? 'copy'),
      completed, total: completed + pending.length + reviews.length,
      reviews: reviews.length, nextDue
    };
  }

  function answer(item, previous, result, day, now = Date.now(), copies = 3) {
    const r = previous ? { ...previous } : {
      item_id: item.id, started: day, correct: 0, wrong: 0, stage: 'copy',
      box: 0, fsrs: { D: null, S: null, R: null, due: null }
    };
    r.last_seen = now;
    if (result !== 'right') {
      if (r.stage === 'review') r.relearning = true;
      r.wrong++;
      r.stage = 'copy';
      r.copies = 0;
      delete r.copyGoal;
      r.box = 0;
      r.fsrs = { ...r.fsrs, due: null };
      r.completed = null;
    } else if (r.stage === 'copy') {
      // 从第一次正确跟打开始固定本轮目标，旧默写和复习记录不回退。
      r.copyGoal ??= [3, 4, 5].includes(copies) ? copies : 3;
      r.copies = (r.copies ?? 0) + 1;
      if (r.copies >= r.copyGoal) r.stage = 'recall';
    } else if (r.stage === 'recall') {
      r.correct++;
      r.stage = 'retest';
    } else {
      r.correct++;
      r.stage = 'review';
      r.completed = day;
      r.relearning = false;
      r.fsrs = { ...r.fsrs, due: after(day, intervals[r.box]) };
      r.box = Math.min(r.box + 1, intervals.length - 1);
    }
    return r;
  }

  function habit(history, records, day, time, goal, reminder) {
    const dates = new Set(history);
    let count = 0;
    for (const record of Object.values(records)) {
      if (record.completed) dates.add(record.completed);
      if (record.completed === day) count++;
    }
    let streak = 0;
    let cursor = count ? day : after(day, -1);
    while (dates.has(cursor)) {
      streak++;
      cursor = after(cursor, -1);
    }
    return {
      days: [...dates], count, streak,
      remind: !!reminder && time >= reminder && count < goal
    };
  }

  return { habit, dayKey, after, itemsFor, dailyItems, matches, plan, answer };
})();

if (typeof module !== 'undefined') module.exports = Study;
