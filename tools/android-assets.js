'use strict';
// 只收录应用运行时需要的资源，构建脚本和测试共用这份清单。
const fs = require('node:fs');
const path = require('node:path');
const root = path.join(__dirname,'..');
const files = ['index.html','style.css','app.js','study.js','voice.js','handwriting.js',
  'lesson-ui.js','course.js','data/seed.js','data/lessons.js','data/voices.js',
  'data/sounds.js','samples/compare/index.html'];
for (const dir of ['data/audio','data/sounds','samples/compare']) {
  for (const file of fs.readdirSync(path.join(root,dir))) {
    if (/^[\w-]+\.mp3$/.test(file)) files.push(dir+'/'+file);
  }
}
process.stdout.write(JSON.stringify(files.sort()));
