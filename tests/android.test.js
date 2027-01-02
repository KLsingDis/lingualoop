'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

test('Android 离线包覆盖网页、课程和两份音频索引，排除开发文件', () => {
  const root = path.join(__dirname, '..');
  const read = file => fs.readFileSync(path.join(root,file),'utf8');
  const assets = new Set(JSON.parse(require('node:child_process').execFileSync(
    process.execPath, [path.join(root,'tools/android-assets.js')], {encoding:'utf8'})));
  for (const page of ['index.html','samples/compare/index.html']) {
    assert.ok(assets.has(page));
    for (const [,url] of read(page).matchAll(/(?:src|href)="([^"]+)"/g)) {
      assert.ok(assets.has(path.posix.join(path.posix.dirname(page),url)),url);
    }
  }
  const window = {};
  for (const name of ['voices','sounds']) {
    vm.runInNewContext(read('data/'+name+'.js'), {window});
    for (const bank of Object.values(window[name.toUpperCase()])) {
      for (const url of Object.values(bank)) assert.ok(assets.has(url),url);
    }
  }
  for (const file of assets) {
    assert.match(file,/^(?:[\w-]+\.(?:js|css|html)|data\/[\w-]+\.js|data\/(audio|sounds)\/[\w-]+\.mp3|samples\/compare\/[\w.-]+)$/);
    assert.ok(fs.statSync(path.join(root,file)).size);
  }
  assert.doesNotMatch(read('android/AndroidManifest.xml'), /uses-permission|debuggable="true"/);
});
