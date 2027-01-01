function readWord(w){
  if(w.topic==='zh3') say(w.e);
  else say(lesson(w,grade).line,w.z);
}
function cards(topic,start=0,filter){
  if(!Object.hasOwn(topics,topic)) return home();
  const {label,words,group}=collection(topic,filter);
  const site=playgrounds[topic], lang=words[0].subject;
  const suffix=group?'/'+group:'';
  const listenLink='#quiz/'+topic+(group?'/listen'+suffix:'');
  const filters=site?['',...Object.keys(collections[topic])].map(key=>{
    const name=key?collections[topic][key][0]:'全部';
    return `<a href="#${topic}${key?'/'+key:''}" ${key===group?'aria-current="true"':''}>${name}</a>`;
  }).join(''):'';
  let index=0;
  app.innerHTML=header(site?.title||label,site?'subjects':lang,`<a class="pill" href="${listenLink}">🎧 ${site?.quiz||'抽检'}</a>`)+
    `${lang==='en'?levelBar(site?topic:'en'):''}
    <section class="stage ${site?.scene||''}">
      <button class="arrow" id="prev" aria-label="上一个">‹</button>
      <button id="picture" aria-label="点图听发音"></button>
      <div class="caption"><span id="counter"></span><h2 id="word"></h2><p id="meaning"></p>
      <div class="model" id="model"></div><div class="actions"><button class="primary" id="read">🔊 点读</button>
      <button class="pill" id="more">${site?.action||(lang==='en'?'只听英文':'听一听')}</button></div>
      <div id="job" aria-live="polite"></div></div>
      <button class="arrow" id="next" aria-label="下一个">›</button>
    </section>
    <div class="bar"><h2>${site?.list||'点一点'}</h2><div class="actions">
    ${lang==='en'?'<button id="zhOnly" class="pill">只听中文</button>':''}
    <a class="pill" href="#match/${topic}${suffix}">🧩 配对</a></div></div>
    ${site?`<nav class="collection-tabs" aria-label="选择分类">${filters}</nav>`:''}
    <div class="garage">${words.map(w=>`<button>${illustration(w)}${site?w.z:w.e}</button>`).join('')}</div>
    <div class="actions">${site?'<button class="pill" id="enOnly">🔊 只听英文</button>':''}
    <a class="primary" href="${listenLink}">🎧 ${lang==='en'&&grade>=3?levelNames[grade]:'听音选图'}</a>
    <a class="pill" href="#quiz/${topic}/text${suffix}">🎯 ${lang==='en'&&grade>=8?'读词选描述':lang==='en'&&grade>=3?'看图选句':'看图选词'}</a></div>`;
  const tiles=[...app.querySelectorAll('.garage button')];
  function listen(){
    const w=words[index];
    Progress.view(w);
    readWord(w);
    $('picture').classList.remove('pop');
    void $('picture').offsetWidth;
    $('picture').classList.add('pop');
  }
  function select(n,play=true) {
    index=(n+words.length)%words.length;
    const w=words[index];
    $('counter').textContent=(index+1)+' / '+words.length;
    $('picture').innerHTML=illustration(w);
    $('word').textContent=w.e;
    $('meaning').textContent=w.z;
    $('model').textContent=w.py|| (lang==='en'&&grade>=2?lesson(w,grade).line:'');
    $('job').textContent='';
    if(!site && grade>2 && w.p) $('job').textContent=w.p;
    tiles.forEach((t,i)=>t.setAttribute('aria-pressed',String(i===index)));
    if(play) listen();
  }
  $('read').onclick=$('picture').onclick=listen;
  $('more').onclick=()=>{
    const w=words[index];
    if(site){
      const fact=w.fact||w.job;
      Progress.view(w);
      $('job').textContent=fact;
      say(w.z,fact);
    }
    else if(lang==='en'){Progress.view(w);say(w.e);}
    else {Progress.view(w);say(w.topic==='zh3'?w.e:w.z);}
  };
  if($('enOnly')) $('enOnly').onclick=()=>{Progress.view(words[index]);say(words[index].e);};
  if($('zhOnly')) $('zhOnly').onclick=()=>{Progress.view(words[index]);say(words[index].z);};
  $('prev').onclick=()=>select(index-1);
  $('next').onclick=()=>select(index+1);
  tiles.forEach((t,i)=>t.onclick=()=>{
    select(i);
    if($('picture').getBoundingClientRect().top<0) window.scrollTo(0,0);
  });
  const keys=e=>{
    if(e.key==='ArrowLeft') select(index-1);
    if(e.key==='ArrowRight') select(index+1);
  };
  document.addEventListener('keydown',keys);
  cleanup=()=>document.removeEventListener('keydown',keys);
  select(Number.isInteger(Number(start)) && words[start] ? Number(start) : 0,false);
}

function wordQuestion(word, text=false, source=topics[word.topic].words){
  const chinese=word.subject==='zh';
  const advanced=chinese && Number(word.topic.slice(2))>=4;
  const spoken=advanced?word.z:word.e;
  const others=shuffled(source.filter(w=>w!==word && (w.id||w.i)!==(word.id||word.i) && w.z!==word.z));
  const choices=[word,...others.slice(0,grade<3?1:3)];
  if(!chinese && grade>=2){
    const task=englishTask(word,choices,text,grade);
    return {key:word.key,label:word.label,expected:word.label,subject:'en',...task};
  }
  return {key:word.key,label:word.label,expected:word.label,subject:word.subject,
    prompt:text?illustration(word):`<strong>${spoken}</strong>`,
    instruction:text?'选出对应的词':advanced?'选一选，怎么搭配？':'听一听，找一找',
    audio:text?['选出对应的词']:[spoken],
    options:choices.map(w=>({label:w.label,html:text||advanced?w.e:illustration(w)+`<small>${w.z}</small>`}))};
}
function atLevel(word){
  const ranked=word.topic.match(/^(?:level|zh)(\d+)$/);
  return !ranked||Number(ranked[1])<=grade;
}
function reviewWords() {
  const rows=Progress.history(Progress.rounds().filter(r=>r.grade===grade)), views=allViews();
  const old=Progress.read('babyReviewLog_v1',{});
  return vocabulary.filter(w=>{
    const records=rows.get(w.key)||[], last=records.at(-1);
    if(!last) {
      if(!atLevel(w)) return false;
      const seen=views[w.key];
      const first=seen?.first||seen?.at;
      return seen && Date.now()-(old[w.e]?.lastReview||first)>=86400000;
    }
    if(!last.ok) return true;
    const streak=records.slice(records.findLastIndex(a=>!a.ok)+1).length;
    return Date.now()-last.at>=[1,3,7,14,30][Math.min(4,streak-1)]*86400000;
  }).sort((a,b)=>{
    const left=rows.get(a.key)?.at(-1),right=rows.get(b.key)?.at(-1);
    return Number(right?.ok===false)-Number(left?.ok===false) || (left?.at||0)-(right?.at||0);
  });
}
function review(){
  const due=reviewWords();
  const groups=['zh','en'].map(s=>{
    const words=due.filter(w=>w.subject===s);
    return words.length?`<section class="panel"><h2>${subjects[s]} · ${words.length} 项</h2>
    <p>${words.slice(0,5).map(w=>w.e).join('、')}${words.length>5?'…':''}</p>
    <a class="primary" href="#quiz/review-${s}">▶ 开始复习</a></section>`:'';
  });
  app.innerHTML=header('复习一下','subjects','<a class="pill" href="#report">📊 报表</a>')+
    (due.length?groups.join(''):'<div class="panel">🌱 今天没有到期的词。<div class="actions"><a class="primary" href="#sample">试试词汇抽检</a></div></div>');
}
function seenEnglish(){
  const views=allViews(),history=Progress.history(Progress.rounds());
  return vocabulary.filter(w=>w.subject==='en' && atLevel(w) && (views[w.key]||history.has(w.key)));
}
function sampleMenu(){
  const seen=seenEnglish();
  app.innerHTML=header('词汇抽检')+`<section class="panel">
    <h2>🎧 ${levelNames[grade]}</h2><p>每轮最多 ${grade<3?3:5} 题。答完自动保存到家长报表。</p>
    <div class="topics">
    ${seen.length?`<a href="#quiz/seen"><span class="emoji">🌱</span>已学词 · ${seen.length}</a>`:'<a href="#en"><span class="emoji">🌱</span>先去点读</a>'}
    <a href="#quiz/level${grade}"><span class="emoji">🎒</span>本阶段 · ${topics['level'+grade].label}</a>
    ${Object.keys(playgrounds).map(key=>`<a href="#quiz/${key}">${illustration(topics[key].words[0])}${topics[key].label}</a>`).join('')}
    <a href="#quiz/sample"><span class="emoji">🌍</span>综合词库 · ${vocabulary.filter(w=>w.subject==='en'&&atLevel(w)).length}</a>
    </div><div class="actions"><a href="#review" class="pill">到期复习</a><a class="pill" href="#report">📊 家长报表</a></div></section>`;
}
function quiz(topic,mode,filter){
  if(topic==='math') return mathPractice(mode);
  if(topic==='robot') return robotPractice();
  const sample=topic==='sample',seen=topic==='seen',due=topic?.startsWith('review-');
  const mixed=sample||seen||due;
  if(!mixed && !Object.hasOwn(topics,topic)) return home();
  const scope=mixed?null:collection(topic,filter);
  const words=sample?vocabulary.filter(w=>w.subject==='en'&&atLevel(w)):seen?seenEnglish():
    due?reviewWords().filter(w=>w.subject===topic.slice(7)):scope.words;
  if(!words.length) return due?review():sampleMenu();
  const title=sample?'综合词库':seen?'已学词':due?'到期复习':scope.label;
  const back=sample||seen?'sample':due?'review':collectionBack(topic,scope.group);
  const selected=(due?words:shuffled(words)).slice(0,grade<3?3:5);
  const questions=selected.map(w=>wordQuestion(w,mode==='text',mixed?undefined:words));
  const graded=questions[0].subject==='en'&&grade>=3;
  runPractice(title,mode==='text'?(graded?(grade>=8?'读词选描述':'看图选句'):'看图选词'):(graded?levelNames[grade]:'听音选图'),questions,back);
}
function runPractice(title,mode,questions,back){
  const round=Progress.start(questions[0].subject,title,mode,questions.length,grade);
  let n=0;
  function show(){
    const q=questions[n];
    const options=shuffled(q.options);
    const counters=q.count ? `<div class="counters">${Array.from({length:q.count},(_,i)=>`<button aria-label="数第 ${i+1} 个">${q.fruit}</button>`).join('')}</div>` : '';
    app.innerHTML=header(title,back,`<b>${n+1} / ${questions.length}</b>`)+
      `<section class="panel play"><h2>${q.instruction}</h2>
      <button class="prompt" id="prompt" aria-label="再听一次">${counters?"点一点，数一数":q.prompt} 🔊</button>${counters}
      <div class="choices">${options.map(opt=>`<button aria-label="${escapeText(opt.label)}">${opt.html}</button>`).join('')}</div>
      <p id="feedback" aria-live="polite">点一下，选出答案</p>
      <button id="continue" class="primary" hidden>${n===questions.length-1?'看结果 ⭐':'下一题 ▶'}</button></section>`;
    $('prompt').onclick=()=>say(...q.audio);
    $('prompt').click();
    let counted=0;
    app.querySelectorAll('.counters button').forEach(b=>b.onclick=()=>{
      b.disabled=true;
      b.textContent=++counted;
      say(String(counted));
    });
    const buttons=[...app.querySelectorAll('.choices button')];
    buttons.forEach((button,i)=>button.onclick=()=>{
      const ok=options[i]===q.options[0];
      Progress.answer(round,q,options[i].label,ok);
      button.disabled=true;
      if(ok){
        buttons.forEach(b=>b.disabled=true);
        button.classList.add('correct');
        $('feedback').textContent='⭐ 找到了！ '+q.expected;
        $('continue').hidden=false;
        say('答对啦！');
      } else {
        button.classList.add('miss');
        $('feedback').textContent='再试一次吧！';
        say('再试一次吧',...q.audio);
      }
    });
    $('continue').onclick=()=>++n===questions.length?result(round,back):show();
    window.scrollTo(0,0);
  }
  show();
}
function result(round,back){
  say('完成啦！');
  window.scrollTo(0,0);
  const missed=round.answers.filter(a=>!a.ok);
  app.innerHTML=header('完成啦！',back,'<a class="pill" href="#report">📊 报表</a>')+
    `<section class="panel"><div class="big">🏆</div><h2>第一次答对 ${round.total-missed.length} / ${round.total}</h2>
    <p>${missed.length?'再练一练：'+missed.map(a=>escapeText(a.label)).join('、'):'每一题都答对了！'}</p>
    <div class="actions"><button class="primary" id="again">再玩一次</button><a class="pill" href="#subjects">换学科</a></div></section>`;
  $('again').onclick=route;
}
function collectionBack(topic,group){
  if(!playgrounds[topic]) return 'cards/'+topic;
  return group?topic+'/'+group:topic;
}
function matching(topic,filter){
  if(!Object.hasOwn(topics,topic)) return home();
  const images=new Set();
  const scope=collection(topic,filter);
  const words=shuffled(scope.words).filter(w=>{
    const id=w.id||w.i;
    if(images.has(id)) return false;
    images.add(id);
    return true;
  }).slice(0,grade<3?3:5);
  const back=collectionBack(topic,scope.group);
  const round=Progress.start(words[0].subject,scope.label,'配对',words.length,grade);
  const right=shuffled(words);
  let active=null, pairs=0;
  app.innerHTML=header('找朋友',back,'<span></span>')+`<div class="panel"><p id="hint">先点图片，再选右边的词</p>
    <div class="pairs"><div id="pictures">${words.map(w=>`<button aria-label="${w.z}">${illustration(w)}</button>`).join('')}</div>
    <div id="names">${right.map(w=>`<button>${w.subject==='en'&&grade>=3?lesson(w,grade).short:w.e}</button>`).join('')}</div></div></div>`;
  const photos=[...$('pictures').children];
  photos.forEach((b,i)=>b.onclick=()=>{
    active=i;
    photos.forEach(el=>el.classList.toggle('chosen',el===b));
    say(lesson(words[i],grade).line);
  });
  [...$('names').children].forEach((b,i)=>b.onclick=()=>{
    if(active===null){say('请先选一张图片');return;}
    const w=words[active],ok=w===right[i];
    Progress.answer(round,{key:w.key,label:w.label,expected:w.label},right[i].label,ok);
    $('hint').textContent=ok?'找到了！':'再试试！';
    say($('hint').textContent);
    if(ok){
      photos[active].disabled=b.disabled=true;
      active=null;
      if(++pairs===words.length) result(round,back);
    }
  });
}
