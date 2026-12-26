const $=s=>document.querySelector(s);
let lang='en',mode='meaning',deck=[],idx=0,score=0,done=0,current=null,wrongOnly=false;
const custom=JSON.parse(localStorage.getItem('lt-custom')||'{}');
const wrong=JSON.parse(localStorage.getItem('lt-wrong')||'[]');
function bank(){return (custom[lang]?.length?custom[lang]:window.SEED[lang]).map(x=>Array.isArray(x)?{word:x[0],meaning:x[1]}:x)}
function shuffle(a){return a.sort(()=>Math.random()-.5)}
function start(){let b=bank();if(wrongOnly)b=b.filter(x=>wrong.some(w=>w.lang===lang&&w.word===x.word));deck=shuffle([...b]);idx=0;score=0;done=0;next(true)}
function next(first){if(!first)idx++;if(idx>=deck.length){$('#prompt').textContent=deck.length?'这一轮打完了 🎉':'错题本是空的';$('#hint').textContent=deck.length?`答对 ${score}/${done}，点下一题再来一轮`:'';$('#slots').textContent='';current=null;if(deck.length)idx=-1;return}
current=deck[idx];$('#progress').textContent=`${idx+1} / ${deck.length}`;$('#score').textContent=`答对 ${score}/${done}`;
$('#prompt').textContent=mode==='meaning'?current.meaning:'听发音，打出来';
$('#hint').textContent=mode==='meaning'?`${current.word.length} 个字符`:'点发音可重复听';
$('#answer').value='';$('#feedback').textContent='';renderSlots();$('#answer').focus();if(mode==='listen')speak()}
function renderSlots(){if(!current)return;const v=$('#answer').value;$('#slots').innerHTML=[...current.word].map((c,i)=>v[i]==null?'<span>_</span>':`<span class="${v[i].toLowerCase()===c.toLowerCase()?'ok':'bad'}">${v[i]}</span>`).join('')}
function speak(){if(!current)return;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(current.word);u.lang=lang==='en'?'en-US':'ja-JP';u.rate=.85;speechSynthesis.speak(u)}
function check(){if(!current)return;const v=$('#answer').value.trim();const ok=v.toLowerCase()===current.word.toLowerCase();done++;if(ok){score++;const i=wrong.findIndex(w=>w.lang===lang&&w.word===current.word);if(i>=0)wrong.splice(i,1);$('#feedback').textContent='✅ 打对了';speak()}else{if(!wrong.some(w=>w.lang===lang&&w.word===current.word))wrong.push({lang,...current});$('#feedback').textContent=`❌ 正确是 ${current.word}（${current.meaning}），已进错题本`}
localStorage.setItem('lt-wrong',JSON.stringify(wrong));$('#wrongCount').textContent=wrong.length;$('#score').textContent=`答对 ${score}/${done}`;renderSlots()}
document.querySelectorAll('[data-lang]').forEach(b=>b.onclick=()=>{lang=b.dataset.lang;wrongOnly=false;document.querySelectorAll('[data-lang]').forEach(x=>x.classList.toggle('active',x===b));start()});
$('#modeBtn').onclick=()=>{mode=mode==='meaning'?'listen':'meaning';$('#modeBtn').textContent='模式：'+(mode==='meaning'?'看中文打':'听音打');start()};
$('#wrongBtn').onclick=()=>{wrongOnly=!wrongOnly;$('#wrongBtn').classList.toggle('active',wrongOnly);start()};
$('#speak').onclick=speak;$('#check').onclick=check;$('#next').onclick=()=>next();
$('#show').onclick=()=>{if(current)$('#feedback').textContent=`${current.word} = ${current.meaning}`};
$('#answer').oninput=renderSlots;$('#answer').onkeydown=e=>{if(e.key==='Enter')check()};
$('#file').onchange=async e=>{const f=e.target.files[0];if(!f)return;const t=await f.text();let rows;
try{rows=JSON.parse(t).map(x=>Array.isArray(x)?x:[x.word||x.term||x.expression,x.meaning||x.definition||x.gloss||''])}
catch{rows=t.split(/\r?\n/).filter(Boolean).map(l=>l.split(/\t|,/).slice(0,2))}
rows=rows.filter(r=>r[0]&&r[1]);if(!rows.length)return alert('没读到题：每行需要 单词,中文意思');
custom[lang]=rows;localStorage.setItem('lt-custom',JSON.stringify(custom));alert(`导入 ${rows.length} 题到${lang==='en'?'英语':'日语'}`);start()};
$('#wrongCount').textContent=wrong.length;start();
