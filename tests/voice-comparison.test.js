'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

test('试听页的四种声音与三条对比音频均能离线找到，不写学习记录', () => {
  const dir = path.join(__dirname, '../samples/compare');
  const html = fs.readFileSync(path.join(dir, 'index.html'), 'utf8');
  const window = {};
  vm.runInNewContext(fs.readFileSync(path.join(dir, '../../data/voices.js'), 'utf8'), { window });
  const clips = [];
  function add(tag) {
    const node = { tag, append() {}, setAttribute() {} };
    if (tag === 'button') clips.push(node);
    return node;
  }
  const document = {
    createElement: add, querySelector: () => add("div"), querySelectorAll: () => [], addEventListener() {}
  };
  const played = [];
  class Audio {
    constructor(src) { this.src = src; }
    pause() {}
    play() { played.push(this.src); return Promise.resolve(); }
  }
  const script = html.match(/<script>([\s\S]*?)<\/script>/)[1];
  vm.runInNewContext(script, { document, window, Audio, addEventListener() {} });
  assert.equal(clips.length, 15);
  for (const button of clips.filter(b => b.textContent !== '▶ 连播四版')) button.onclick();
  assert.equal(new Set(played).size, 12);
  for (const src of [...played, 'compare-1.mp3','compare-2.mp3','compare-3.mp3']) {
    assert.ok(fs.statSync(path.join(dir, src)).size > 1024, src);
  }
});

