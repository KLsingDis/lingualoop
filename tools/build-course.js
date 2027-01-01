// 在构建时读取 JSON，浏览器双击打开本地页面时无需请求文件或启动服务。
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const Course = require('../course.js');
const dir = path.join(__dirname, '../lessons');
const dest = path.join(__dirname, '../data/lessons.js');
const files = fs.readdirSync(dir).filter(name => name.endsWith('.json')).sort();
if (!files.length) throw Error('没有课程文件');
const lessons = files.map(file => {
  const lesson = JSON.parse(fs.readFileSync(path.join(dir, file), 'utf8'));
  if (file !== lesson.id + '.json') throw Error(file + ' 文件名与课程编号不符');
  return lesson;
});
Course.validate(lessons);
const content = '// 由 node tools/build-course.js 生成，请编辑 lessons/*.json。\n' +
  'const LESSONS = ' + JSON.stringify(lessons, null, 2) +
  ';\nif (typeof module !== "undefined") module.exports = LESSONS;\n';
if (process.argv.includes('--check')) {
  if (fs.readFileSync(dest, 'utf8').replace(/\r\n/g, '\n') !== content) {
    throw Error('课程包未同步，请执行 node tools/build-course.js');
  }
} else {
  fs.writeFileSync(dest, content);
}
console.log('课程校验通过，共 ' + lessons.length + ' 课');
