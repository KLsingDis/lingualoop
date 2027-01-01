'use strict';

const Course = (() => {
  const study = typeof module === 'undefined' ? Study : require('./study.js');
  const skills = ['listen', 'speak', 'read', 'write'];
  const text = s => typeof s === 'string' && s.trim().length > 0;
  const clean = s => s.normalize('NFKC').trim().toLowerCase().replace(/[.!?。！？]+$/u, '').trim();

  function validate(lessons) {
    const ids = new Set();
    for (const unit of lessons) {
      function check(ok, reason) {
        if (!ok) throw Error(unit.id + ' · ' + reason);
      }
      check(['en', 'ja'].includes(unit.lang) && /^[a-z]{2}-[a-z0-9-]+$/.test(unit.id) &&
        unit.id.startsWith(unit.lang + '-') && !ids.has(unit.id), '编号无效或重复');
      ids.add(unit.id);
      for (const field of ['title', 'goal', 'level', 'example', 'tip', 'license']) {
        check(text(unit[field]), '缺少 ' + field);
      }
      check(Array.isArray(unit.phrases) && unit.phrases.length >= 2 && unit.phrases.length <= 5 &&
        study.itemsFor(unit.lang, unit.phrases).length === unit.phrases.length, '需要 2 至 5 个不同的必背表达');
      for (const phase of ['practice', 'retest']) {
        for (const key of skills) {
          const task = unit[phase]?.[key];
          const label = phase + '.' + key;
          check(text(task?.prompt), '缺少 ' + label + ' 任务');
          if (key === 'listen' || key === 'read') {
            check(text(task.source), '缺少 ' + label + ' 材料');
            check(Array.isArray(task.options) && task.options.length >= 3 && task.options.every(text) &&
              new Set(task.options.map(clean)).size === task.options.length &&
              task.options.includes(task.answer), label + ' 选项或答案无效');
          } else if (key === 'write') {
            check(Array.isArray(task.answers) && task.answers.length && task.answers.every(a => text(a) && clean(a)),
              label + ' 需要有效答案');
          } else {
            check(text(task.model) && text(task.criteria), '缺少口语示例或自评标准');
          }
          if (phase === 'retest') {
            const original = unit.practice[key];
            check(clean(task.source ?? task.prompt) !== clean(original.source ?? original.prompt),
              '复测必须更换材料或任务 ' + key);
          }
        }
      }
    }
  }

  function grade(skill, task, value, played) {
    if (skill === 'write') return task.answers.some(answer => clean(value) === clean(answer));
    if (skill === 'listen' && !played) return false;
    return (skill === 'listen' || skill === 'read') && value === task.answer;
  }

  function complete(result) {
    return skills.every(key => result?.[key] === (key === 'speak' ? 'self' : 'correct'));
  }

  function round(state, day) {
    if (!complete(state.practice)) return 'practice';
    if (complete(state.retest)) return 'finished';
    return day >= state.due ? 'retest' : 'waiting';
  }

  function mark(state, skill, day) {
    const phase = round(state, day);
    if (!['practice', 'retest'].includes(phase) || !skills.includes(skill)) return;
    state[phase] ??= {};
    state[phase][skill] = skill === 'speak' ? 'self' : 'correct';
    if (phase === 'practice' && complete(state.practice)) state.due = study.after(day, 7);
  }

  return { skills, validate, grade, round, mark };
})();

if (typeof module !== 'undefined') module.exports = Course;
