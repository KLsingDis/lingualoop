'use strict';

const LessonUI = (() => {
  const root = document.querySelector('#course');
  const names = { listen: '听', speak: '说', read: '读', write: '写' };
  const titles = { practice: '场景练习', retest: '第 7 天复测', waiting: '等待复测', finished: '复测已完成' };

  function add(parent, tag, text, className = '') {
    const el = document.createElement(tag);
    el.className = className;
    el.textContent = text;
    parent.append(el);
    return el;
  }

  function button(parent, text, action, style = 'secondary') {
    const control = add(parent, 'button', text, style);
    control.type = 'button';
    control.onclick = action;
    return control;
  }

  const tracks = { starter: '启蒙首课', ipa: '英语音标', hiragana: '平假名', katakana: '片假名', scene: '生活场景', n1: 'JLPT N1', ielts: '雅思 Academic', toefl: '托福 iBT' };
  let selectedTrack;

  function catalog(units, courses, records, select) {
    root.replaceChildren();
    const group = unit => unit.track ?? (unit.level === '零基础' ? 'starter' : 'scene');
    const available = [...new Set(units.map(group))];
    if (!available.includes(selectedTrack)) selectedTrack = available[0];
    const filters = add(root, 'div', '', 'options');
    filters.setAttribute('aria-label', '课程分类');
    for (const key of available) {
      const control = button(filters, tracks[key], () => {
        selectedTrack = key;
        catalog(units, courses, records, select);
        root.querySelector('[aria-pressed="true"]')?.focus();
      });
      control.setAttribute('aria-pressed', String(key === selectedTrack));
    }
    const day = Study.dayKey();
    units.filter(unit => group(unit) === selectedTrack).forEach(unit => {
      const state = courses[unit.id] ?? {};
      const plan = Study.plan(Study.itemsFor(unit.lang, unit.phrases), records, day);
      const phase = Course.round(state, day);
      const panel = add(root, 'article', '', 'card unit');
      add(panel, 'p', unit.level + ' · ' + unit.phrases.length + ' 个必背项', 'eyebrow');
      add(panel, 'h2', unit.title);
      add(panel, 'p', unit.goal);
      const label = plan.item ? (plan.reviews ? '复习表达' : '背诵表达') :
        phase === 'waiting' ? state.due + ' 复测' : titles[phase];
      button(panel, label + ' →', () => select(unit), 'primary');
    });
  }

  function phoneticKeys(parent, input) {
    const keys = add(parent, 'div', '', 'options');
    keys.setAttribute('aria-label', '音标键盘');
    const symbols = [...new Set(LESSONS.filter(unit => unit.track === 'ipa')
      .flatMap(unit => unit.phrases.flatMap(pair => [...pair[0]])))].sort();
    for (const symbol of symbols) {
      button(keys, symbol, () => {
        input.setRangeText(symbol, input.selectionStart, input.selectionEnd, 'end');
        input.focus();
        input.dispatchEvent(new Event('input'));
      });
    }
  }

  function open(unit, state, plan, back, persist) {
    root.replaceChildren();
    const head = add(root, 'div', '', 'unit-head');
    button(head, '‹ 课程目录', back, 'link');
    add(head, 'strong', unit.title);
    if (plan.item) {
      if (unit.level === '零基础' && plan.stage === 'copy') {
        const guide = add(root, 'article', '', 'card task');
        add(guide, 'p', unit.tip);
        button(guide, '听示例 · ' + unit.example, () => playText(unit.exampleAudio));
      }
      return;
    }
    const day = Study.dayKey();
    const phase = Course.round(state, day);
    const final = phase === 'waiting' || phase === 'finished';
    const results = state[phase === 'waiting' ? 'practice' : phase === 'finished' ? 'retest' : phase] ?? {};
    const panel = add(root, 'article', '', 'card task');
    add(panel, 'p', titles[phase], 'eyebrow');
    const row = add(panel, 'div', '', 'skills');
    const body = add(panel, 'div', '', 'task-body');
    $('#note').textContent = '口语由你自评，不录音。写作按参考句核对。';

    if (final) {
      for (const key of Course.skills) add(row, 'span', names[key] + (key === 'speak' ? ' · 自评' : ' ✓'));
      add(body, 'h2', phase === 'waiting' ? state.due + ' 换题复测' : '四项任务已完成');
      add(body, 'p', '听力、阅读、写句已答对，口语已自评。请找同伴换个场景对话，确认对方能听懂。');
      add(body, 'p', unit.example, 'passage');
      add(body, 'p', unit.tip);
      button(body, '返回目录', back, 'primary');
      return;
    }

    function show(key) {
      voice.stop();
      body.replaceChildren();
      row.replaceChildren();
      for (const skill of Course.skills) {
        const status = results[skill] ? (skill === 'speak' ? ' · 自评' : ' ✓') : '';
        const control = button(row, names[skill] + status, () => show(skill));
        control.setAttribute('aria-pressed', String(key === skill));
      }
      const task = unit[phase][key];
      function finish() {
        if (day === Study.dayKey()) {
          Course.mark(state, key, day);
          persist();
        }
        start();
      }
      add(body, 'h2', task.prompt);
      const feedback = add(body, 'p', '', 'response');
      feedback.setAttribute('role', 'status');
      function check(value, played) {
        if (!Course.grade(key, task, value, played)) {
          feedback.className = 'bad';
          feedback.textContent = key === 'write'
            ? '与参考句不一致。请核对用词和语序，也可以换一种写法。'
            : '再试一次，留意数量、时间或地点。';
          return;
        }
        finish();
      }

      if (key === 'listen' || key === 'read') {
        let played = false;
        if (key === 'listen') {
          const play = button(body, '播放听力', () => playText(task.source, () => {
            played = true;
            play.textContent = '再听一次';
            options.disabled = false;
          }), 'primary');
        } else {
          add(body, 'p', task.source, 'passage');
        }
        const options = add(body, 'fieldset', '', 'options');
        options.disabled = key === 'listen';
        for (const value of task.options) {
          const choice = button(options, value, () => {
            choice.disabled = true;
            check(value, played);
          });
        }
      } else if (key === 'speak') {
        add(body, 'p', '请先脱稿说一遍，再对照示例。');
        const reveal = button(body, '我说完了，查看示例', () => {
          reveal.remove();
          add(body, 'p', task.model, 'passage');
          add(body, 'p', '自评要点　' + task.criteria);
          const actions = add(body, 'div', '', 'options');
          button(actions, '听示例', () => playText(task.model));
          button(actions, '再说一遍', () => show(key));
          button(actions, '自评达标', finish, 'primary');
        }, 'primary');
      } else {
        const form = add(body, 'form', '', 'entry');
        const input = add(form, 'input', '');
        input.placeholder = unit.level === '零基础' ? '输入答案' : '写下完整的消息';
        input.setAttribute('aria-label', input.placeholder);
        input.autocomplete = 'off';
        input.spellcheck = false;
        input.required = true;
        add(form, 'button', '检查', 'primary');
        if (unit.track === 'ipa') phoneticKeys(body, input);
        form.onsubmit = event => {
          event.preventDefault();
          check(input.value, false);
        };
        button(body, '查看参考句并重练', () => {
          form.remove();
          body.lastElementChild.remove();
          feedback.textContent = '参考写法　' + task.answers[0] + '　这次不计入完成。';
          button(body, '重新写', () => show(key), 'primary');
        }, 'link');
      }
    }

    if (phase === 'practice' && !state.intro) {
      add(body, 'h2', unit.level === '零基础' ? '认读示例' : '把表达连成一句话');
      add(body, 'p', unit.example, 'passage');
      add(body, 'p', unit.tip);
      button(body, '听示例', () => playText(unit.exampleAudio ?? unit.example.split('—')[0].trim()));
      button(body, '开始四项练习 →', () => {
        state.intro = true;
        persist();
        show('listen');
      }, 'primary');
    } else {
      show(Course.skills.find(skill => !results[skill]));
    }
  }

  return { catalog, open, phoneticKeys };
})();
