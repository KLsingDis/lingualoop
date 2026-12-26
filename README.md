# 打出来 · 语言拼写练习

认得不算会，打出来才算。给「看得懂 T-shirt、打不出来」的人做的极简拼写练习：英语 + 日语，看中文打 / 听音打，逐字母标红绿，错题本自动收集。

## 直接用
打开 `index.html` 即可（iPhone / 安卓 / 电脑浏览器）。发音用浏览器自带语音合成，不下载音频、不联网、进度只存本机。

部署到 GitHub Pages：仓库 Settings → Pages → Deploy from branch → `main` / root。

## 导入现成题库
点「导入题库」，支持 CSV / TSV / JSON，每行两列：`单词,中文意思`。导入后替换当前语言的种子词（存在浏览器里）。

可用的开源题库来源（导入前请看各自许可证，署名/相同方式共享等）：
- 日语 JLPT：OpenJLPT（CC BY-SA 4.0，N5–N1 词表 JSON/CSV）https://github.com/evanclan/OpenJLPT
- 日语词典：JMdict / EDRDG（CC BY-SA 4.0）https://www.edrdg.org/dokuwiki/doku.php
- 英语词表：Oxford 3000 类词表有多个社区整理版，许可证不一；官方词表本身非开源，整包再分发前请核对来源许可证。也可以用 Anki 牌组导出为 TSV 后导入（Anki → 导出 → 纯文本）。

`tools/convert.py` 可把三列以上 CSV 转成两列导入格式：`python3 tools/convert.py in.csv out.csv 单词列号 意思列号`（列号从 0 数）。

## 为什么不内置大词库
教材/词表大多有版权或 CC BY-SA 约束。内置的是原创日常种子词（英 60 + 日 60）；大题库走导入，既合规又能换自己正在学的教材。

## License
MIT（代码与种子词）。导入的第三方题库归其原许可证。
