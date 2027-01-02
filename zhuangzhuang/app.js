const app=document.querySelector('#app');
const subjects={zh:'中文',en:'英语',math:'数学',robot:'机器人'};
const worlds={...subjects,science:'科学',create:'创作'};
const $=id=>document.getElementById(id);
const escapeText=value=>String(value).replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
const pick=list=>list[Math.floor(Math.random()*list.length)];
function shuffled(list) {
  const copy=[...list];
  for(let n=copy.length-1;n>0;n--){
    const i=Math.floor(Math.random()*(n+1));
    [copy[n],copy[i]]=[copy[i],copy[n]];
  }
  return copy;
}
const validGrade=value=>Number.isInteger(value)&&value>=0&&value<grades.length;
const previousGrade=Progress.read('zz.grade',null);
let pickedGrade=validGrade(previousGrade);
let grade=pickedGrade?previousGrade:1;
let announceGrade=false;
function selectGradeIndex(index){
  if(!validGrade(index)) return;
  grade=index;
  pickedGrade=true;
  Progress.write('zz.grade',grade);
}
let speechId=0, noticeTimer;
function stopVoice() {
  speechId++;
  window.speechSynthesis?.cancel();
}
function say(...lines){speakLines(lines);}
function speakLines(lines,finished=()=>{}) {
  stopVoice();
  $('notice').textContent='';
  const ticket=speechId;
  const unavailable=()=>{
    if(ticket!==speechId) return;
    finished();
    $('notice').textContent='语音暂不可用，请家长帮忙读题';
    clearTimeout(noticeTimer);
    noticeTimer=setTimeout(()=>$('notice').textContent='',3500);
  };
  if(!window.speechSynthesis || !window.SpeechSynthesisUtterance) return unavailable();
  function play() {
    if(ticket!==speechId) return;
    if(!lines.length) return finished();
    const line=lines.shift();
    const msg=new SpeechSynthesisUtterance(line);
    msg.lang=/[a-z]/i.test(line)&&!/[\u4e00-\u9fff]/.test(line)?'en-US':'zh-CN';
    msg.rate=.84;
    msg.onend=play;
    msg.onerror=event=>{
      if(event.error==='canceled'||event.error==='interrupted') return;
      if(event.error==='not-allowed'&&ticket===speechId){
        finished();
        $('notice').textContent='点一下喇叭，再听一次';
        noticeTimer=setTimeout(()=>$('notice').textContent='',3000);
      }else unavailable();
    };
    speechSynthesis.speak(msg);
  }
  play();
}
// Keep the praise audible, even when it includes two languages. A missing
// speech-end event must never strand the child or move a different screen.
let pendingNext;
function cancelNext(){
  if(pendingNext) clearTimeout(pendingNext.timer);
  pendingNext=null;
}
function afterCorrect(button,next,...praise){
  cancelNext();
  const job=pendingNext={started:Date.now(),page:location.hash};
  function advance(){
    if(pendingNext!==job) return;
    cancelNext();
    if(location.hash===job.page&&button.isConnected) next();
  }
  button.hidden=false;
  button.onclick=advance;
  job.timer=setTimeout(advance,Feedback.speechWait(praise));
  speakLines(praise,()=>{
    if(pendingNext!==job) return;
    clearTimeout(job.timer);
    job.timer=setTimeout(advance,Math.max(160,900-(Date.now()-job.started)));
  });
}
function gradePicker(){
  return `<select id="grade" aria-label="学习阶段">${grades.map((g,i)=>`<option value="${i}" ${grade===i?'selected':''}>${g}</option>`).join('')}</select>`;
}
function header(title,back='subjects',extra=gradePicker()){
  const label=back==='subjects'?'学科':back==='home'?'首页':'返回';
  return `<header><a class="pill" href="#${back}" aria-label="${label==='返回'?label:'返回'+label}">‹ <span>${label}</span></a><h1>${title}</h1>${extra}</header>`;
}
function home(){
  const button=i=>{
    const selected=pickedGrade&&grade===i;
    const name=grades[i];
    return `<button class="grade-tile" data-grade="${i}" aria-label="${name}" ${selected?'aria-describedby="lastGrade"':''}>
      ${i<3?gradePlant(i):''}<strong>${name.replace('幼儿园','')}</strong>
      ${selected?'<small id="lastGrade">上次</small>':''}</button>`;
  };
  const bands=[['小学',3,9],['初中',9,12],['高中',12,15]];
  app.innerHTML=`<header class="homebar"><h1 class="park-title">🌈 壮壮成长乐园</h1><a class="pill" href="#report/home">📊 家长报表</a></header>
    <section class="grade-garden">
      <div class="menu-question"><h2>你上哪个年级？</h2><button class="listen-field" id="hearGrades" aria-label="听年级提示">🔊</button></div>
      <h3>幼儿园</h3>
      <div class="preschool" role="group" aria-label="幼儿园">${[0,1,2].map(button).join('')}</div>
      <div class="school-years">${bands.map(([label,from,to])=>`<section aria-label="${label}"><h3>${label}</h3>
        <div>${grades.slice(from,to).map((_,i)=>button(from+i)).join('')}</div></section>`).join('')}</div>
    </section>`;
  $('hearGrades').onclick=()=>say('你上哪个年级？小班点小芽，中班点粉色小花，大班点向日葵。',...(pickedGrade?['上次选的是'+grades[grade]]:[]));
  app.querySelectorAll('[data-grade]').forEach(b=>b.onclick=()=>{
    selectGradeIndex(Number(b.dataset.grade));
    announceGrade=grade<3;
    location.hash='#subjects';
  });
}
function subjectMenu(){
  const stars=Progress.rounds().flatMap(r=>r.answers).filter(Progress.independent).length;
  app.innerHTML=`<header class="homebar"><a class="pill" href="#home">‹ 换年级</a>
    <h1 class="park-title">${grades[grade]}</h1><a class="pill" href="#report">📊 家长报表</a></header>
    <div class="menu-question"><h2>今天想学什么？</h2><button class="listen-field" id="hearSubjects" aria-label="听学科提示">🔊</button></div>
    ${grade<3?Adventure.shelf():''}
    <nav class="worlds" aria-label="选择学科">${Object.keys(worlds).map(s=>`<a href="#${s}" class="world ${s}">
      ${guide(s)}<strong>${worlds[s]}</strong></a>`).join('')}</nav>
    <section class="extras"><a href="#construction" class="site">${vehicleArt('excavator')}<strong>工程车乐园</strong><b>›</b></a>
    <a class="car-link" href="#cars">${vehicleArt('car')}<strong>小汽车乐园</strong><b>›</b></a>
    <a class="animal-link" href="#animals"><span>🐱</span><strong>动物乐园</strong><b>›</b></a>
    <a class="spot" href="#sample"><span>🎧</span><strong>词汇抽检</strong><b>›</b></a></section>
    <div class="actions"><a class="pill" href="#daily">☀️ 今日冒险</a><a class="pill" href="#journal">📔 作品屋</a><a class="pill" href="#review">🌱 复习一下</a><a class="pill" href="#awards" aria-label="我的贴纸，${stars} 颗星">⭐ ${stars}</a></div>`;
  $('hearSubjects').onclick=()=>say(grades[grade]+'，今天想学什么？','熊猫学中文，狮子学英语，小象学数学。',grade<3?'也可以点上面的大图，去工地、修理厂或动物园冒险。':'还可以选机器人、猫头鹰的科学，或者调色盘的创作。');
  if(announceGrade){
    announceGrade=false;
    $('hearSubjects').onclick();
  }
}
function awards(){
  const rounds=Progress.rounds();
  app.innerHTML=header('我的贴纸','subjects','<span></span>')+`<div class="panel"><p>每次不用提示，第一遍就答对，收集一颗星。集齐 3 颗星，点亮一张贴纸！</p><div class="stickers">${Object.keys(subjects).map(s=>{
    const score=rounds.filter(r=>r.subject===s).flatMap(r=>r.answers).filter(Progress.independent).length;
    return `<a href="#${s}"><div style="opacity:${score>=3?1:.28}">${guide(s)}</div>${subjects[s]} ⭐ ${score}</a>`;
  }).join('')}</div></div>`;
}
function levelBar(section){
  const links={cars:'motion',construction:'machine',animals:'life'};
  const story=grade>=3?`<a class="pill" href="#reader/${section}">📖 ${grade>=8?"研读案例":"小故事"}</a>`:`<a class="pill" href="#book/${section}">📖 听绘本</a>`;
  return `<div class="level-bar">${section==='en'&&['#en','#library/en'].includes(location.hash)?'':gradePicker()}
    <span>${levelGoals[grade]}</span>${grade<3&&links[section]?Adventure.link(section):''}${story}${links[section]?`<a class="pill" href="#science/${links[section]}">🔬 动手试试</a>`:""}</div>`;
}
function language(subject) {
  const en=subject==='en', level=en?'level'+grade:'zh'+grade;
  const list=Object.keys(CATEGORIES).filter(k=>!k.startsWith('level') && !playgrounds[k]);
  const library=en?`<h2>主题词库</h2><nav class="topics">
    ${Object.keys(playgrounds).map(key=>`<a href="#${key}">${illustration(topics[key].words[0])}${topics[key].label}</a>`).join('')}
    ${list.map(k=>`<a href="#cards/${k}">${illustration(topics[k].words[0])}${topics[k].label}</a>`).join('')}</nav>
    <div class="actions"><a class="primary" href="#sample">🎧 词汇抽检</a></div>`:'';
  app.innerHTML=header(subjects[subject]+'乐园')+(en?levelBar('en'):challengeLink('zh'))+`<section class="feature ${subject}">${guide(subject)}
    <div><h2>${topics[level].label}</h2><div class="actions"><a class="pill" href="#cards/${level}">🔊 学一学</a>
    <a class="pill" href="#quiz/${level}">🎯 试一试</a></div></div></section>
    <div class="actions">${en?'<a class="pill" href="#phonics">🔤 自然拼读</a><a class="pill" href="#lab/make12">🗣️ 英语小剧场</a>':'<a class="pill" href="#lab/make11">📚 看图讲故事</a>'}</div>
    ${library}`;
}
let cleanup;
function route(){
  cancelNext();
  clearTimeout(noticeTimer);
  $('notice').textContent='';
  cleanup?.();
  cleanup=null;
  stopVoice();
  const [page,arg,mode,group]=location.hash.slice(1).split('/');
  if(['subjects','play','story'].includes(page)&&!pickedGrade){
    location.replace('#home');
    return;
  }
  document.body.dataset.page=page||'home';
  const pages={
    story:()=>Adventure.open(arg,mode,group),home,subjects:subjectMenu,awards,sample:sampleMenu,reader:()=>reader(arg),challenge:()=>challenge(arg),en:()=>language('en'),zh:()=>language('zh'),
    cards:()=>cards(arg,mode),quiz:()=>quiz(arg,mode,group),match:()=>matching(arg,mode),review,report,
    math:mathMenu,robot:robotMenu,maze:()=>maze(Number(arg)||0),daily,
    science:()=>science(arg),lab:()=>labPage(arg,mode),create:studio,book:()=>pictureBook(arg),journal,entry:()=>entry(arg),parking,phonics
  };
  if(page==='play'){
    Trail.play(arg,mode);
    if(!app.querySelector('h1')) return;
  }else if(page==='library'&&Object.hasOwn(worlds,arg)) pages[arg]();
  else if(grade<3&&!arg&&Object.hasOwn(worlds,page)) Trail.menu(page);
  else if(Object.hasOwn(playgrounds,page)) cards(page,0,arg);
  else if(Object.hasOwn(pages,page)) pages[page](); else home();
  document.title=page && page!=='home' ? app.querySelector('h1').textContent+' · 壮壮成长乐园' : '壮壮成长乐园';
  window.scrollTo(0,0);
}
window.addEventListener('hashchange',route);
window.addEventListener('pagehide',stopVoice);
app.addEventListener('change',e=>{
  if(e.target.id!=='grade') return;
  selectGradeIndex(Number(e.target.value));
  if(location.hash.startsWith('#library/')){
    location.hash=location.hash.split('/')[1];
    return;
  }
  const unit=location.hash.match(/^#cards\/(level|zh)\d+/);
  if(unit&&location.hash!=='#cards/'+unit[1]+grade){
    location.hash='cards/'+unit[1]+grade;
    return;
  }
  route();
});
app.addEventListener('click',e=>{
  if(e.target.closest('#hearToday')) say(nextLab().title);
  const why=e.target.closest('[data-question]');
  if(why){
    const [,title,explanation]=Learn.questions[why.dataset.question];
    $('whyAnswer').innerHTML=Learn.whyBox(explanation,title);
    say(title,explanation);
  }
  const note=e.target.closest('[data-tell]');
  if(note) say(note.querySelector('span').textContent);
});
Backup.init();
route();
