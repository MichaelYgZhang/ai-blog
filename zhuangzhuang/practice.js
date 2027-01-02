function readWord(w){
  if(w.topic==='zh3') say(w.e);
  else say(lesson(w,grade).line,w.z);
}
function cards(topic,start=0,filter){
  if(!Object.hasOwn(topics,topic)) return home();
  const {label,words,group}=collection(topic,filter);
  const site=playgrounds[topic], lang=words[0].subject;
  const suffix=group?'/'+group:'';
  const listenLink='#quiz/'+topic+'/listen'+suffix;
  const filters=site?['',...Object.keys(collections[topic])].map(key=>{
    const name=key?collections[topic][key][0]:'全部';
    return `<a href="#${topic}${key?'/'+key:''}" ${key===group?'aria-current="true"':''}>${name}</a>`;
  }).join(''):'';
  let index=0;
  app.innerHTML=header(site?.title||label,site?'subjects':lang,`<a class="pill" href="${listenLink}">🎧 ${site?.quiz||'练习'} · ${words.length}</a>`)+
    `${lang==='en'?levelBar(site?topic:'en'):''}
    <section class="stage ${site?.scene||''}">
      <button class="arrow" id="prev" aria-label="上一个">‹</button>
      <button id="picture" aria-label="点图听发音"></button>
      <div class="caption"><span id="counter"></span><h2 id="word"></h2><p id="meaning"></p>
      <div class="model" id="model"></div><div class="actions"><button class="primary" id="read">🔊 点读</button>
      <button class="pill" id="what" hidden>🔍 是什么</button><button class="pill" id="more"></button></div>
      <div id="job" aria-live="polite"></div></div>
      <button class="arrow" id="next" aria-label="下一个">›</button>
    </section>
    <div class="bar"><h2>${site?.list||'点一点'}</h2><div class="actions">
    ${lang==='en'?'<button id="zhOnly" class="pill">只听中文</button>':''}
    <a class="pill" href="#match/${topic}${suffix}">🧩 配对</a></div></div>
    ${site?`<nav class="collection-tabs" aria-label="选择分类">${filters}</nav>`:''}
    <div class="garage">${words.map(w=>`<button>${illustration(w)}${site?w.z:w.e}</button>`).join('')}</div>
    <div class="actions">${lang==='en'?'<button class="pill" id="enOnly">🔊 只听英文</button>':''}
    <a class="primary" href="${listenLink}">🎧 ${lang==='en'&&grade>=3?levelNames[grade]:'听音选图'} · 全部 ${words.length} 张</a>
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
    const info=Dictionary.info(w);
    $('what').hidden=!info;
    $('more').textContent=info?(site?.action.split(' ')[0]||'💡')+' '+info[2]:(lang==='en'?'只听英文':'听一听');
    if($('enOnly')) $('enOnly').hidden=!info;
    $('model').textContent=w.py|| (lang==='en'&&grade>=2?lesson(w,grade).line:'');
    $('job').textContent='';
    if(!site && grade>2 && w.p) $('job').textContent=w.p;
    tiles.forEach((t,i)=>t.setAttribute('aria-pressed',String(i===index)));
    if(play) listen();
  }
  $('read').onclick=$('picture').onclick=listen;
  function explain(w,line){
    Progress.view(w);
    $('job').textContent=line;
    say(w.z,line);
  }
  $('what').onclick=()=>explain(words[index],Dictionary.info(words[index])[0]);
  $('more').onclick=()=>{
    const w=words[index];
    const info=Dictionary.info(w);
    if(info) explain(w,info[1]);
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
  const seen=new Set([word.id||word.i]);
  const others=shuffled(source).filter(w=>{
    const picture=w.id||w.i;
    if(seen.has(picture)||w.z===word.z||w.e===word.e) return false;
    seen.add(picture);
    return true;
  });
  const choices=[word,...others.slice(0,Math.min(grade+1,3))];
  if(!chinese && grade>=2){
    const task=englishTask(word,choices,text,grade);
    return {key:word.key,label:word.label,expected:word.label,subject:'en',skill:task.instruction,...task};
  }
  return {key:word.key,label:word.label,expected:word.label,subject:word.subject,skill:text?'看图选词':advanced?'搭配':'听音认图',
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
    if(!Progress.independent(last)) return true;
    const streak=records.slice(records.findLastIndex(a=>!Progress.independent(a))+1).length;
    return Date.now()-last.at>=[1,3,7,14,30][Math.min(4,streak-1)]*86400000;
  }).sort((a,b)=>{
    const left=rows.get(a.key)?.at(-1),right=rows.get(b.key)?.at(-1);
    return Number(!!right&&!Progress.independent(right))-Number(!!left&&!Progress.independent(left)) || (left?.at||0)-(right?.at||0);
  });
}
function review(){
  const due=reviewWords();
  const drills=grade<3?Adventure.retries(Progress.rounds().filter(r=>r.grade===grade)):[];
  const groups=['zh','en'].map(s=>{
    const words=due.filter(w=>w.subject===s);
    return words.length?`<section class="panel"><h2>${subjects[s]} · ${words.length} 项</h2>
    <p>${words.slice(0,5).map(w=>w.e).join('、')}${words.length>5?'…':''}</p>
    <a class="primary" href="#quiz/review-${s}">▶ 开始复习</a></section>`:'';
  });
  app.innerHTML=header('复习一下','subjects','<a class="pill" href="#report">📊 报表</a>')+
    (drills.length?`<section class="panel"><h2>再试一次</h2><p>再来试一试，需要时也可以看提示。</p>
      <div class="actions">${drills.map(t=>`<a class="pill" href="${t.url}">▶ ${t.label}</a>`).join('')}</div></section>`:'')+
    (due.length?groups.join(''):drills.length?'':'<div class="panel">🌱 今天没有到期的词。<div class="actions"><a class="primary" href="#sample">试试词汇抽检</a></div></div>');
}
function seenEnglish(){
  const views=allViews(),history=Progress.history(Progress.rounds());
  return vocabulary.filter(w=>w.subject==='en' && atLevel(w) && (views[w.key]||history.has(w.key)));
}
function sampleMenu(){
  const seen=seenEnglish();
  app.innerHTML=header('词汇抽检')+`<section class="panel">
    <h2>🎧 ${levelNames[grade]}</h2><p>每轮抽取最多 ${grade<3?3:5} 题。想练完整组，可从词卡或乐园进入听音选图。</p>
    <div class="topics">
    ${seen.length?`<a href="#quiz/seen/spot"><span class="emoji">🌱</span>已学词 · ${seen.length}</a>`:'<a href="#en"><span class="emoji">🌱</span>先去点读</a>'}
    <a href="#quiz/level${grade}/spot"><span class="emoji">🎒</span>本阶段 · ${topics['level'+grade].label}</a>
    ${Object.keys(playgrounds).map(key=>`<a href="#quiz/${key}/spot">${illustration(topics[key].words[0])}${topics[key].label}</a>`).join('')}
    <a href="#quiz/sample/spot"><span class="emoji">🌍</span>综合词库 · ${vocabulary.filter(w=>w.subject==='en'&&atLevel(w)).length}</a>
    </div><div class="actions"><a href="#review" class="pill">到期复习</a><a class="pill" href="#report">📊 家长报表</a></div></section>`;
}
function listeningDeck(topic,group,words,text=false){
  const scope=[topic,group||'',text?'text':'listen'].join('/');
  const keys=new Set(words.map(w=>w.key));
  const saved=Progress.rounds().reverse().find(r=>r.grade===grade&&r.deck?.scope===scope&&
    r.total===keys.size&&r.deck.keys.every(k=>keys.has(k)));
  if(saved&&(saved.answers.some(a=>!a.ok&&!a.fixed)||saved.answers.length<saved.total)){
    return {round:saved,words:saved.deck.keys.map(k=>byKey.get(k))};
  }
  return {scope,words:shuffled(words)};
}
function preschoolWords(lang){
  return [...new Set(Preschool.courses[grade][lang].flatMap(l=>l.tasks.map(t=>byKey.get(t.key))).filter(Boolean))];
}
function quiz(topic,mode,filter){
  if(topic==='math') return mathPractice(mode);
  if(topic==='robot') return robotPractice();
  const sample=topic==='sample',seen=topic==='seen',due=topic?.startsWith('review-');
  const garden=grade<3&&['garden-en','garden-zh'].includes(topic);
  const mixed=sample||seen||due||garden;
  if(!mixed && !Object.hasOwn(topics,topic)) return home();
  const scope=mixed?null:collection(topic,filter);
  const words=garden?preschoolWords(topic.slice(7)):sample?vocabulary.filter(w=>w.subject==='en'&&atLevel(w)):seen?seenEnglish():
    due?reviewWords().filter(w=>w.subject===topic.slice(7)):scope.words;
  if(!words.length) return due?review():sampleMenu();
  const title=garden?subjects[topic.slice(7)]+'全班词卡':sample?'综合词库':seen?'已学词':due?'到期复习':scope.label;
  const spot=mode==='spot'||seen||sample;
  const back=garden?topic.slice(7):spot?'sample':due?'review':collectionBack(topic,scope.group);
  const deck=spot||due?null:listeningDeck(topic,scope?.group,words,mode==='text');
  const selected=deck?deck.words:due?words:shuffled(words).slice(0,grade<3?3:5);
  const questions=selected.map(w=>wordQuestion(w,mode==='text',mixed?undefined:words));
  const graded=questions[0].subject==='en'&&grade>=3;
  const name=mode==='text'?(graded?(grade>=8?'读词选描述':'看图选句'):'看图选词'):(graded?levelNames[grade]:'听音选图');
  runPractice(title,spot?'抽检 · '+name:name,questions,back,deck);
}
function runPractice(title,mode,questions,back,deck){
  const round=deck?.round||Progress.start(questions[0].subject,title,mode,questions.length,grade);
  if(deck?.scope) round.deck={scope:deck.scope,keys:questions.map(q=>q.key)};
  let n=round.answers.filter(a=>a.ok||a.fixed).length;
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
    let solved=false;
    const buttons=[...app.querySelectorAll('.choices button')];
    buttons.forEach((button,i)=>button.onclick=()=>{
      if(solved||button.disabled) return;
      const ok=options[i]===q.options[0];
      Progress.answer(round,q,options[i].label,ok);
      const row=round.answers.find(a=>a.key===q.key);
      const message=Feedback.answer({ok,row,detail:ok?(q.subject==='en'?[q.options[0].label.split(' · ')[0]]:[q.expected]):[],
        cue:q.count?['点一点图片，一个一个数，再选数量。']:['再听听题目，看看哪个能对上。',...q.audio]});
      button.disabled=true;
      if(ok){
        solved=true;
        buttons.forEach(b=>b.disabled=true);
        button.classList.add('correct');
        $('feedback').textContent='⭐ '+message.text;
        afterCorrect($('continue'),()=>++n===questions.length?result(round,back):show(),...message.lines);
      } else {
        button.classList.add('miss');
        $('feedback').textContent=message.text;
        say(...message.lines);
      }
    });
    window.scrollTo(0,0);
  }
  show();
}
function result(round,back){
  say(Feedback.finish(round.subject));
  window.scrollTo(0,0);
  const missed=round.answers.filter(a=>!Progress.independent(a));
  app.innerHTML=header('这一轮的发现',back,'<a class="pill" href="#report">📊 报表</a>')+
    `<section class="panel"><div class="big">🏆</div><h2>这一轮探索收好啦！</h2><p>首次独立答对 ${round.total-missed.length} / ${round.total}</p>
    <p>${missed.length?'再练一练：'+missed.map(a=>escapeText(a.label)).join('、'):'这一轮都对上啦，可以再去探索！'}</p>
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
    <div id="names">${right.map(w=>`<button>${w.subject==='en'&&grade>=3?lesson(w,grade).short:w.e}</button>`).join('')}</div></div><button id="matchNext" class="primary" hidden>看看发现 ▶</button></div>`;
  const photos=[...$('pictures').children];
  photos.forEach((b,i)=>b.onclick=()=>{
    active=i;
    photos.forEach(el=>el.classList.toggle('chosen',el===b));
    say(lesson(words[i],grade).line);
  });
  [...$('names').children].forEach((b,i)=>b.onclick=()=>{
    if(b.disabled) return;
    if(active===null){say('先点一张图片，听听它的名字。');return;}
    const w=words[active],ok=w===right[i];
    Progress.answer(round,{key:w.key,label:w.label,expected:w.label,skill:'图词配对'},right[i].label,ok);
    const message=Feedback.answer({ok,kind:'match',row:round.answers.find(a=>a.key===w.key),
      detail:ok?[w.e]:[],cue:['再听听这张图，找找对应的词。',w.e]});
    $('hint').textContent=message.text;
    if(ok){
      photos[active].disabled=b.disabled=true;
      active=null;
      if(++pairs===words.length){
        afterCorrect($('matchNext'),()=>result(round,back),...message.lines);return;
      }
    }
    say(...message.lines);
  });
}
