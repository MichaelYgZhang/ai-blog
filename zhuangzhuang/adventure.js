// Each stop has a stable identity across devices. Scored missions use rounds,
// open experiments and drawings use the existing family notebook.
const Adventure=(()=>{
  const books={
    rescue:{
      title:'雨后工地救援',short:'工地救援',icon:'🚜',cover:2,library:'construction',
      pages:['大雨把土路淋湿了。','小红车陷进了泥里。','拖车赶来帮忙。','太阳出来了，两辆车一起出发！'],
      read:['雨 yǔ','泥 ní','车 chē','晴 qíng'],
      ask:['小红车怎么了？','小红车为什么开不动？谁来帮忙了？','如果没有拖车，你还想怎样帮助它？'],
      target:'修路',words:['Excavator','Dump truck','Roller','Crane'],
      actions:['Bring the excavator.','Send the dump truck.','Bring the roller.','Send the crane.'],
      parts:[[1,2],[2,3],[3,4]],bins:['🚚','🚛'],unit:'块石头',item:'🪨',goal:'🚗',send:'把石头运到小红车旁。',hero:'🚚',
      test:'哪种路跑得远？',options:['泥地','草地','硬地'],marks:['🟫','🌱','⬜'],dist:[25,48,86],
      setup:'同一辆车从同一个坡上滑下，只换下面的路面。',
      why:'软泥会被车轮压出坑，车轮要推开泥土，跑起来很费劲。平整的硬地不容易被压出坑，小车能滑得更远。',
      tryIt:'让同一辆玩具车从同一个小坡滑到毛巾和地板上，比一比。',
      build:'设计救援站',stickers:['🚜','🚧','🏗️','🛻','🏠','🌳'],ending:'路修好了，小红车平安到家！'
    },
    garage:{
      title:'小小汽车修理厂',short:'修理厂',icon:'🚗',cover:1,library:'cars',
      pages:['小红车的轮胎瘪了。','修理师找来新的轮胎。','车子被顶起来，装好了轮胎。','小红车又能跑啦！'],
      read:['瘪 biě','轮 lún','装 zhuāng','跑 pǎo'],
      ask:['小红车哪里坏了？','修理师先找来什么？后来做了什么？','如果小车又开不动了，你会问司机什么？'],
      target:'试车',words:['Car','Taxi','Race car','Bus'],
      actions:['Park the car.','Bring the taxi.','Park the race car.','Bring the bus.'],
      parts:[[1,1],[1,3],[4,2]],bins:['🧰','📦'],unit:'个轮子',item:'🛞',goal:'🛠️',send:'把小车开到工具旁。',hero:'🚗',
      test:'从哪里出发滑得远？',options:['低处','半坡','高处'],marks:['▂','▅','▇'],dist:[24,53,88],
      setup:'同一辆玩具车，同一条斜坡，只换松手的高度。',
      why:'从高处松手，小车下坡时能加速更久，到坡底时通常更快。平路一样，它往往能滑得更远。',
      tryIt:'用纸板搭一个小坡，从两个高度松开同一辆玩具车。不要用手推。',
      build:'布置修理厂',stickers:['🛞','⛽','🚙','🧰','🚦','🏁'],ending:'轮子转起来啦，小红车带着朋友去兜风！'
    },
    zoo:{
      title:'动物园的一天',short:'动物园',icon:'🦆',cover:3,library:'animals',
      pages:['小鸭来到干干的池塘边。','下雨了，池塘里积起了水。','小鸭跳进水里游泳。','两只小伙伴也游来啦！'],
      read:['鸭 yā','水 shuǐ','游 yóu','两 liǎng'],
      ask:['谁在水里游泳？','池塘里的水从哪里来？后来谁来了？','假如你是小鸭，会怎样邀请朋友一起玩？'],
      target:'集合',words:['Duck','Panda','Elephant','Tiger'],
      actions:['Find the duck.','Call the panda.','Find the elephant.','Call the tiger.'],
      parts:[[2,1],[3,2],[4,4]],bins:['🐰','🐇'],unit:'根胡萝卜',item:'🥕',goal:'🐰',send:'把胡萝卜送给兔子。',hero:'🤖',
      test:'太阳在哪里，树影最长？',options:['太阳低','太阳升高','太阳很高'],marks:['🌅','🌤️','☀️'],dist:[84,49,23],
      setup:'让树站在原地，只改变太阳的高度。',
      why:'树挡住了阳光，地上就有影子。太阳低，光斜着照，影子伸得远。太阳高，光从上面照，影子就短了。',
      tryIt:'和家人看看早晨和中午同一棵树的影子，哪一次更长？',
      build:'建造动物家园',stickers:['🦆','🌳','🪷','🐘','🐢','🌻'],ending:'小伙伴都到齐了，池塘边真热闹！'
    }
  };
  const order=['zh','en','math','robot','science','create'];
  const skillsByStop={zh:'故事排序',en:'听指令',math:'分一分',robot:'规划路线',science:'对比实验',create:'自由创作'};
  const icons=['📖','🎧','🧺','🤖','🔬','🎨'];
  const tiers=['启蒙','进阶','挑战'];
  const journalIds={rescue:['story1','story2'],garage:['story3','story4'],zoo:['story5','story6']};
  const task=(id,s)=>journalIds[id][s==='science'?0:1];
  for(const [id,b] of Object.entries(books)){
    for(const s of ['science','create']){
      const key=task(id,s),lab=s==='science';
      labs[key]={id:key,story:id,station:s,icon:lab?'🔬':'🎨',title:b.title+' · '+(lab?b.test:b.build),
        group:lab?(id==='zoo'?'light':'motion'):'make',next:lab?b.tryIt:b.ask[1],why:lab?b.why:b.ending};
    }
  }
  function state(g,rounds=Progress.rounds(),entries=Progress.journals()){
    const runs=rounds.filter(r=>r.grade===g&&Object.hasOwn(books,r.story));
    const notes=entries.filter(j=>j.grade===g&&labs[j.task]?.story);
    const routes=Object.keys(books).map(id=>{
      const stops=order.map(s=>{
        const open=s==='science'||s==='create';
        const records=open?notes.filter(j=>j.task===task(id,s)):runs.filter(r=>r.story===id&&r.subject===s);
        const complete=r=>open?r.done:r.answers.length===r.total&&r.answers.every(a=>a.ok||a.fixed);
        const last=records.slice().sort((a,b)=>b.start-a.start)[0];
        const draft=last&&!complete(last)?last:null;
        return {s,done:records.some(complete),draft,at:last?.start||0};
      });
      const done=stops.filter(t=>t.done).length;
      const recent=stops.slice().sort((a,b)=>b.at-a.at);
      const next=recent.find(t=>t.draft)||stops.find(t=>!t.done)||stops[0];
      return {id,stops,done,next,at:recent[0].at};
    });
    const active=routes.filter(t=>t.next.draft||t.done<order.length);
    const current=active.sort((a,b)=>Number(!!b.next.draft)-Number(!!a.next.draft)||b.at-a.at)[0]||routes.slice().sort((a,b)=>a.at-b.at)[0];
    return {routes,current,runs};
  }
  // A new setting revisits the same skill. Other subjects never change its tier.
  function tier(g,s,runs){
    const recent=runs.filter(r=>r.grade===g&&r.subject===s&&r.story&&r.answers.length===r.total&&r.answers.every(a=>a.ok||a.fixed))
      .sort((a,b)=>b.updated-a.updated).slice(0,2);
    if(!recent.length) return g;
    const level=recent[0].tier;
    if(!recent[0].answers.every(Progress.independent)) return Math.max(0,level-1);
    if(recent.length===2&&recent.every(r=>r.tier===level&&r.answers.every(Progress.independent))) return Math.min(2,level+1);
    return level;
  }
  const href=(id,s)=>'#story/'+id+(s?'/'+s:'');
  function link(section){
    const [id,b]=Object.entries(books).find(([,b])=>b.library===section);
    return `<a class="pill" href="${href(id)}">📖 ${b.short}</a>`;
  }
  function shelf(){
    const {routes,current}=state(grade);
    return `<nav class="bookshelf" aria-label="故事冒险">${routes.map(({id,next,done})=>{
      const b=books[id],lead=current.id===id;
      return `<a href="${href(id)}" class="book-cover ${lead?'featured':''}" aria-label="${b.title}，已完成 ${done} 站">
        ${StoryArt.scene(id,b.cover)}<strong>${b.short}</strong>
        ${lead?`<b>▶ ${next.draft||done&&done<6?'继续':'出发'}</b>`:done?`<b>⭐ ${done}/6</b>`:''}</a>`;
    }).join('')}</nav>`;
  }
  function shortcuts(s){
    const {routes,current}=state(grade);
    const r=[current,...routes].find(r=>r.stops.some(t=>t.s===s&&(t.draft||!t.done)))||current;
    const b=books[r.id];
    const extra={zh:['#lab/make11','🗣️ 看图说话'],en:['#lab/make12','🎭 英语小剧场'],
      math:[href(r.id,'split'),'🧺 自由分物'],robot:[href(r.id,'create'),'🎨 造个场景'],
      science:['#library/science','🔬 亲子实验'],create:['#journal','📔 作品屋']}[s];
    return `<div class="story-links"><a href="${href(r.id,s)}">${b.icon} ${b.short} · ${skillsByStop[s]}</a>
      <a href="${extra[0]}">${extra[1]}</a><a href="${href(r.id)}">🗺️ 故事地图</a></div>`;
  }
  const retryCode=r=>'retry'+r.tier+(r.offset?'-'+r.offset:'');
  function retries(rounds){
    const recent=new Map();
    for(const r of rounds){
      if(r.grade>=3) continue;
      for(const a of r.answers){
        if(!a.skill) continue;
        const key=JSON.stringify([r.grade,a.key,a.skill]);
        if(!recent.has(key)||recent.get(key).a.at<=a.at) recent.set(key,{a,r});
      }
    }
    const tasks=new Map();
    for(const {a,r} of recent.values()){
      if(Progress.independent(a)) continue;
      const id=r.story,course=Preschool.courses[r.grade]?.[r.subject];
      const l=r.trail&&course?.find(t=>t.id===r.trail);
      if(!Object.hasOwn(books,id)&&!l) continue;
      const url=l?'#play/'+l.s+'/'+l.id:href(id,r.subject)+'/'+retryCode(r);
      const label=l?l.title:books[id].short+' · '+skillsByStop[r.subject]+' · '+tiers[r.tier];
      tasks.set(r.grade+url,{url,label,g:r.grade});
    }
    return Array.from(tasks.values());
  }
  function report(scope,rounds,subject){
    const notes=Progress.journals();
    return [0,1,2].filter(g=>scope==='all'||String(g)===scope).map(g=>{
      const {routes,runs}=state(g,rounds,notes);
      if(!routes.some(r=>r.at)) return '';
      const lines=order.slice(0,4).filter(s=>!subject||s===subject).map(s=>{
        const rows=runs.filter(r=>r.subject===s).flatMap(r=>r.answers);
        if(!rows.length) return '';
        const target=routes.find(r=>r.stops.some(t=>t.s===s&&t.draft))||
          routes.find(r=>r.stops.some(t=>t.s===s&&!t.done))||routes[0];
        const level=target.stops.find(t=>t.s===s).draft?.tier??tier(g,s,runs);
        return `<p>${skillsByStop[s]} · 首次独立答对 ${rows.filter(Progress.independent).length}/${rows.length} · 提示 ${rows.filter(a=>a.hinted).length} 次
          <button class="pill" data-retry="${g}" data-stop="${href(target.id,s)}">${books[target.id].short} · ${tiers[level]} ▶</button></p>`;
      }).join('');
      const again=retries(runs.filter(r=>!subject||r.subject===subject)).map(t=>
        `<button class="pill" data-retry="${g}" data-stop="${t.url}">${t.label} ↻</button>`);
      return `<div class="adventure-report"><h3>${grades[g]} · 故事冒险</h3>
        <p>${routes.map(r=>books[r.id].short+' '+r.done+'/6').join('　')}</p>${lines}
        ${again.length?`<p>回到需要巩固的任务 ${again.join(' ')}</p>`:''}
        <p>各项从所选年级起步。同一难度连续两站独立答对会升一级，用提示或订正后，下一站降低一级。讲述、实验与作品不评分。</p></div>`;
    }).join('');
  }
  // Link the story skill back to the same grade's curriculum without awarding
  // a regular level for finishing the story (or the reverse).
  function practice(id,s,g){
    if(s==='science'||s==='create'){
      const lab=(s==='science'?{rescue:'motion1',garage:'motion2',zoo:'light2'}:{rescue:'make4',garage:'make3',zoo:'make2'})[id];
      return {url:'#lab/'+lab,label:labs[lab].title};
    }
    const code={zh:'tales',en:id==='zoo'?'listen1x':id==='rescue'&&g?'listen8x':'listen5x',
      math:['feed','share','balance'][g],robot:g?'path1x':'path0x'}[s];
    const list=Preschool.courses[g][s].filter(l=>l.code===code);
    const done=Trail.state(g,s).done;
    const step=list.find(l=>!done.has(l.id))||list[0];
    return {url:'#play/'+s+'/'+step.id,label:step.title};
  }
  function open(id,s,retry){
    if(grade>=3||!Object.hasOwn(books,id)) return subjectMenu();
    const b=books[id],{routes,runs}=state(grade);
    const r=routes.find(t=>t.id===id);
    if(s==='split') return splitGame(b,grade,null);
    const stop=r.stops.find(t=>t.s===s);
    if(!stop) return map(r,b);
    const title=skillsByStop[s];
    const intro=header(b.title,'story/'+id,'<a class="pill" href="#subjects">学科</a>');
    function finish(){
      cancelNext();
      const {routes,current}=state(grade);
      const route=routes.find(t=>t.id===id),done=route.done===6;
      const next=done?href(current.id):href(id,route.next.s);
      const retell=s==='zh'||done;
      const exercise=practice(id,s,grade);
      const prompt=retell?b.ask[grade]:s==='science'?b.tryIt:'下一站，'+skillsByStop[route.next.s]+'。';
      app.innerHTML=intro+`<section class="adventure closing">
        <h2>${done?'🏆 '+b.ending:'⭐ '+title+'完成啦！'}</h2>
        ${retell?film(id):StoryArt.scene(id,b.cover)}
        <button id="listenStory" class="story-cue">🔊 ${prompt}</button>
        <div class="actions">${retell?'<button class="pill" id="modelStory">📖 听示范</button>':''}
          <a class="primary" href="${next}">${done?'下个故事':'下一站 · '+skillsByStop[route.next.s]} ▶</a></div>
        <div class="actions"><a class="pill" href="${exercise.url}">${icons[order.indexOf(s)]} ${exercise.label}</a>
          <a class="pill" href="${href(id)}">🗺️ 故事地图</a><button class="pill" id="replayStory">↻ 再玩</button>
        ${s==='math'?'<button class="pill" id="moreWays">🧺 换个分法</button>':''}
        ${s==='create'?`<a class="pill" href="${href(id,'robot')}">🤖 绕开我的贴纸</a>`:''}
        ${s==='zh'?'<a class="pill" href="#lab/make11">🗣️ 亲子讲故事</a>':''}</div></section>`;
      if(retell){
        $('modelStory').onclick=()=>say(...b.pages);
        app.querySelectorAll('[data-panel]').forEach((btn,i)=>btn.onclick=()=>{
          const word=b.read[i].split(' ')[0];
          const w=topics['zh'+grade].words.find(w=>w.e===word);
          if(w) Progress.view(w);
          say(word,b.pages[i]);
        });
      }
      $('listenStory').onclick=()=>say(prompt);
      $('replayStory').onclick=()=>{cleanup?.();open(id,s);};
      if(s==='math') $('moreWays').onclick=()=>splitGame(b,level,null);
      window.scrollTo(0,0);
      say(done?b.ending:Feedback.finish(s),...(retell?['点图听故事，试着自己讲一讲。']:[]),prompt);
    }
    if(s==='science'||s==='create'){
      const j=stop.draft||newJournal(task(id,s));
      const save=()=>Progress.saveJournal(j);
      const keep=()=>{j.done=Date.now();save();finish();};
      app.innerHTML=intro+'<section class="adventure" id="studioStage"></section>';
      if(s==='science') return experiment(id,b,j,save,keep);
      return decorate(id,b,j,save,keep);
    }
    // A parent can revisit the particular failed challenge from the report.
    const repeat=runs.find(r=>retryCode(r)===retry&&r.story===id&&r.subject===s);
    const level=stop.draft?.tier??repeat?.tier??tier(grade,s,runs);
    const round=stop.draft||{...Progress.start(s,b.title,title+' · '+tiers[level],s==='en'?level+1:1,grade),story:id,tier:level};
    if(s==='en'&&!stop.draft){
      const last=runs.filter(r=>r.story===id&&r.subject===s).at(-1);
      round.offset=repeat?repeat.offset||0:last?((last.offset||0)+last.total)%b.words.length:0;
    }
    const station=order.indexOf(s);
    let solved=false,hinted=false;
    function setup(cue,audio){
      solved=hinted=false;
      app.innerHTML=intro+`<section class="adventure mission trail trail-${s}">
        <div class="station-no">${icons[station]} ${title} · ${tiers[level]}</div>
        <div class="coach"><button class="story-cue" id="listenStory">🔊 ${cue}</button><button id="tip" aria-label="提示">💡</button></div>
        <div id="prop"></div><p id="response" role="status"></p><button class="go" id="advance" hidden>继续 ▶</button></section>`;
      $('listenStory').onclick=()=>say(...audio);
      $('tip').addEventListener('click',()=>{hinted=true;});
      $('listenStory').onclick();
    }
    function tell(text,...voice){
      $('response').textContent=text;
      say(...(voice.length?voice:[text]));
    }
    function attempt(item,value,ok,feedback,next=finish,review=[]){
      if(solved) return;
      const question={key:'story:'+id+':'+s+':'+level,label:title,skill:title,...item};
      Progress.answer(round,question,value,ok,hinted);
      const message=Feedback.answer({ok,hinted,hasHint:true,row:round.answers.find(a=>a.key===question.key),
        kind:s==='zh'?'story':s==='en'?'correct':s,
        detail:ok&&(s==='en'||s==='math')?[feedback]:[],cue:[feedback,...review]});
      if(!ok) return tell(message.text,...message.lines);
      solved=true;
      $('prop').querySelectorAll('button').forEach(btn=>btn.disabled=true);
      $('tip').hidden=true;
      $('response').textContent='⭐ '+message.text;
      afterCorrect($('advance'),next,...message.lines);
    }
    if(s==='zh') return picturePlay(id,b,level,setup,tell,attempt);
    if(s==='en') return commands(b,level,round,setup,tell,attempt);
    if(s==='math') return splitGame(b,level,{setup,tell,attempt});
    const q=robotTask(id,level);
    const artwork=Progress.journals().filter(j=>j.grade===grade&&j.task===task(id,'create')&&j.done).sort((a,b)=>b.done-a.done)[0];
    if(artwork){
      const pieces=[...readLayout(artwork.data)].filter(n=>n!=='0').map(n=>b.stickers[n-1]);
      if(pieces.length) q.blocks=q.walls.map((_,i)=>pieces[i%pieces.length]);
    }
    setup(q.cue,[q.cue,...(q.blocks?['绕开你布置的东西。']:[]),level?'排好箭头，点绿色三角出发。':'点一次箭头，走一格。']);
    Trail.bot(q,(value,ok,feedback)=>attempt({expected:q.expected},value,ok,ok?q.success:feedback),tell,level);
  }
  function map(r,b){
    const {id,next,done}=r;
    const message=done===6?b.ending:b.pages[0]+' '+b.pages[1];
    app.innerHTML=header(b.title,'subjects','<a class="pill" href="#journal">📔 作品</a>')+
      `<section class="adventure world-map"><div class="story-cover">${StoryArt.scene(id,done===6?3:b.cover)}
      <div><button class="story-cue" id="listenStory">🔊 ${message}</button>
        <a class="primary" href="${href(id,next.s)}">▶ ${next.draft?'继续':done===6?'重玩':skillsByStop[next.s]}</a></div></div>
      <nav class="stepping" aria-label="故事地图">${r.stops.map((t,i)=>`
        <a href="${href(id,t.s)}" ${t===next?'aria-current="step"':''}><span>${icons[i]}<b>${t.done?'⭐':i+1}</b></span>${skillsByStop[t.s]}</a>`).join('')}</nav>
      <div class="actions"><a class="pill" href="${href(id,'create')}">🎨 自由玩</a>
        <a class="pill" href="#${b.library}">${b.icon} 看词卡</a><a class="pill" href="#subjects">🗺️ 选学科</a></div>
      </section>${shelf()}`;
    $('listenStory').onclick=()=>say(message,'点绿色按钮，'+skillsByStop[next.s]+'。也可以自己选一站。');
    $('listenStory').onclick();
  }
  function film(id){
    const b=books[id];
    return `<div class="story-film">${b.pages.map((page,i)=>{
      const [word,py]=b.read[i].split(' ');
      return `<button data-panel="${i}" aria-label="点读第${i+1}幅，${page}">${StoryArt.scene(id,i)}
        <span>${grade===1?`<small>${py} </small>`:''}${grade===2?page:word}</span></button>`;
    }).join('')}</div>`;
  }
  function picturePlay(id,b,level,setup,tell,attempt){
    const pages=[[0,3],[0,1,3],[0,1,2,3]][level];
    const sequence=pages.map(i=>b.pages[i]);
    const cue='按先后顺序，点故事图。';
    setup(cue,[...b.pages,cue]);
    const choices=shuffled(pages);
    if(choices.every((v,i)=>v===pages[i])) choices.push(choices.shift());
    $('prop').innerHTML=`<div class="story-order">${choices.map(i=>`<button aria-label="${b.pages[i]}">${StoryArt.scene(id,i)}<b></b></button>`).join('')}</div>`;
    const buttons=[...$('prop').querySelectorAll('button')];
    let n=0;
    buttons.forEach((btn,i)=>btn.onclick=()=>{
      const chosen=choices[i];
      if(chosen!==pages[n]){
        return attempt({expected:sequence.join('')},b.pages[chosen],false,'再想想，'+(n?'接下来发生什么？':'最开始发生什么？'));
      }
      btn.disabled=true;
      btn.classList.remove('show-me');
      btn.querySelector('b').textContent=++n;
      if(n===pages.length) attempt({expected:sequence.join('')},sequence.join(''),true,'你把故事排好啦！');
      else tell(b.pages[chosen],b.pages[chosen],'接下来呢？');
    });
    $('tip').onclick=()=>{
      buttons[choices.indexOf(pages[n])].classList.add('show-me');
      tell(b.pages[pages[n]]);
    };
  }
  function englishPlan(b,level,offset=0){
    const order=b.words.map((_,i)=>(i+offset)%b.words.length);
    const words=order.map(i=>topics[b.library==='animals'?'animals':'vehicles'].words.find(w=>w.e===b.words[i]));
    const actions=order.map(i=>b.actions[i]);
    const audio=[words[0].e,actions.slice(0,2).join(' '),
      'First, '+actions[0].toLowerCase()+' Then, '+actions[1].toLowerCase()+' Finally, '+actions[2].toLowerCase()][level];
    return {assigned:words.slice(0,level+1),pool:shuffled(words.slice(0,level+2)),audio};
  }
  function commands(b,level,round,setup,tell,attempt){
    const {assigned,pool,audio}=englishPlan(b,level,round.offset);
    function show(){
      const n=round.answers.filter(a=>a.ok||a.fixed).length;
      const target=assigned[n];
      setup(audio,[n?'接下来呢？':'听英语，点图片，或者拖到上面，让它们来'+b.target+'。',audio]);
      $('prop').innerHTML=`<div class="dispatch ${b.library}">${assigned.map((w,i)=>`<span>${i<n?illustration(w):i+1}</span>`).join('')}</div>
        <div class="picks objects">${pool.map(w=>`<button aria-label="${w.z}" ${assigned.indexOf(w)>=0&&assigned.indexOf(w)<n?'disabled':''}>${illustration(w)}</button>`).join('')}</div>`;
      const buttons=[...$('prop').querySelectorAll('button')];
      buttons.forEach((btn,i)=>btn.onclick=()=>{
        const w=pool[i],ok=w===target;
        if(ok){
          btn.classList.add('hit');
          $('prop').querySelectorAll('.dispatch>span')[n].innerHTML=illustration(w);
        }
        attempt({key:target.key,label:target.label,expected:target.e,skill:level?'听指令':'听音认图'},
          w.e,ok,ok?target.e:'再听听指令，找一找。',n===level?undefined:show,ok?[]:[audio]);
      });
      buttons.forEach(btn=>allowDrop(btn,$('prop').querySelector('.dispatch')));
      $('tip').onclick=()=>{
        buttons[pool.indexOf(target)].classList.add('show-me');
        tell(target.z,target.e,target.z);
      };
    }
    show();
  }
  // Keep a tap and native keyboard activation equivalent to dropping an object.
  function allowDrop(btn,dest){
    if(btn.disabled) return;
    let start=null,moving=false,dropped=false;
    const choose=btn.onclick;
    btn.onclick=e=>{if(!e.detail||!dropped) choose();};
    btn.onpointerdown=e=>{
      if(!e.isPrimary||e.button!==0) return;
      dropped=false;
      start=[e.clientX,e.clientY];
      btn.setPointerCapture(e.pointerId);
    };
    btn.onpointermove=e=>{
      if(!start||!e.isPrimary) return;
      const x=e.clientX-start[0],y=e.clientY-start[1];
      if(!moving&&Math.hypot(x,y)<12) return;
      moving=true;
      btn.style.transform=`translate(${x}px,${y}px)`;
      btn.classList.add('held');
    };
    btn.onpointerup=btn.onpointercancel=e=>{
      if(!start||!e.isPrimary) return;
      const rect=dest.getBoundingClientRect();
      const inside=e.clientX>=rect.left&&e.clientX<=rect.right&&e.clientY>=rect.top&&e.clientY<=rect.bottom;
      dropped=moving;
      btn.style.transform='';
      btn.classList.remove('held');
      start=null;moving=false;
      if(dropped&&inside&&e.type==='pointerup') choose();
    };
  }
  function mathGoal(b,level){
    const [left,right]=b.parts[level],total=left+right;
    const qty=n=>(n===2?'两':String(n))+b.unit;
    const more=left===right?'两边一样多。':(left>right?'左边比右边':'右边比左边')+'多'+qty(Math.abs(left-right))+'。';
    const ask=[`左边放${qty(left)}，右边放${qty(right)}。`,`一共${qty(total)}，左边放${qty(left)}，其余放右边。`,
      `分完${qty(total)}，${more}`][level];
    return {total,left,ask};
  }
  function splitGame(b,level,game){
    const {total,left,ask}=mathGoal(b,level);
    const free='还有别的分法吗？点两边试试看。';
    if(game) game.setup(ask,[ask,'点下面的大图放一个，按减号拿回来。分好了，点对勾。']);
    else{
      app.innerHTML=header('换个分法','story/'+Object.keys(books).find(id=>books[id]===b),'<a class="pill" href="#subjects">学科</a>')+
        `<section class="adventure trail trail-math"><button class="story-cue" id="listenStory">🔊 ${free}</button>
          <div id="prop"></div><p id="response" role="status"></p></section>`;
      $('listenStory').onclick=()=>say(free);
      say(free);
    }
    let counts=[0,0];
    $('prop').innerHTML=`<div class="supply"></div><div class="loads">${b.bins.map((pic,i)=>`
      <div><button class="bin" aria-label="${i?'右':'左'}边放一个"><span>${pic}</span><strong></strong><b></b></button>
        <button class="less" aria-label="${i?'右':'左'}边拿回一个">−</button></div>`).join('')}</div>
      <div class="actions"><button class="pill" id="clearLoad" aria-label="重新分配">↻</button>
      ${game?'<button class="go" id="sendLoad">✓ 分好了</button>':''}</div>`;
    const bins=[...$('prop').querySelectorAll('.bin')],less=[...$('prop').querySelectorAll('.less')];
    function update(){
      const remaining=total-counts[0]-counts[1];
      $('prop').querySelector('.supply').textContent=b.item.repeat(remaining)||'✓';
      bins.forEach((bin,i)=>{
        bin.querySelector('strong').textContent=b.item.repeat(counts[i])||'＋';
        bin.querySelector('b').textContent=counts[i];
        less[i].disabled=!counts[i];bin.disabled=!remaining;
      });
      $('response').textContent=remaining?'还剩 '+remaining+b.unit:counts.join(' + ')+' = '+total;
      if(!remaining) say('左边'+counts[0]+'，右边'+counts[1]+'，合起来是'+total+'。');
    }
    bins.forEach((bin,i)=>{
      bin.onclick=()=>{counts[i]++;say(String(counts[i]));update();};
      less[i].onclick=()=>{counts[i]--;say(String(counts[i]));update();};
    });
    $('clearLoad').onclick=()=>{counts=[0,0];update();};
    if(game){
      $('tip').onclick=()=>game.tell(b.item.repeat(left)+' ｜ '+b.item.repeat(total-left),'左边放'+left+'，右边放'+(total-left)+'。');
      $('sendLoad').onclick=()=>{
        const expected=[left,total-left].join(' + '),value=counts.join(' + '),ok=value===expected;
        game.attempt({expected,label:ask},value,ok,ok?'左边'+left+'，右边'+(total-left)+'。':counts[0]+counts[1]<total?'还有没分完的。':counts[0]>left?'左边多了，拿回来一个。':'左边少了，从右边移一个过来。');
      };
    }
    update();
  }
  function robotTask(id,level){
    const b=books[id],size=level===2?4:3;
    const path={rescue:['RD','RRDD','RDDRRD'],garage:['RR','DDRR','DRRRDD'],zoo:['DR','RDRD','RRDDDR']}[id][level];
    const route=[0];
    for(const d of path) route.push(Preschool.step(route.at(-1),d,size));
    const walls=Array.from({length:size*size},(_,i)=>i).filter(i=>!route.includes(i)).slice(0,level+1);
    return {path,size,route,walls,via:level===2?route[3]:null,hero:b.hero,goal:b.goal,success:'送到啦！',
      cue:(level===2?'先拿电池。':'')+b.send,expected:(level===2?'先拿电池。':'')+b.send};
  }

  // Only the palette indices stored by this game are rendered, never saved HTML.
  function readLayout(data){
    return /^[0-6]{15}$/.test(data)?data:'0'.repeat(15);
  }
  function landscape(id,layout,editable){
    const b=books[id],tag=editable?'button':'span';
    return `<div class="mini-world ${id}"><div class="building">${[...readLayout(layout)].map((n,i)=>
      `<${tag} ${editable?`aria-label="第${Math.floor(i/5)+1}排第${i%5+1}格" data-cell="${i}"`:''}>${b.stickers[n-1]||''}</${tag}>`).join('')}</div>
      <div class="mini-road"><b>${id==='zoo'?'🦆':vehicleArt(id==='garage'?'car':'dump')}</b></div></div>`;
  }
  function decorate(id,b,j,save,keep){
    let selected=1;
    const cue=['挑一张贴纸，点空地装饰。','在路边放两件喜欢的东西，再点试跑。','给朋友安排出发点和终点，说说沿途看到了什么。'][grade];
    const stage=$('studioStage');
    stage.innerHTML=`<button id="listenStory" class="story-cue">🔊 ${b.build}</button>
      ${landscape(id,j.data,true)}
      <div class="paintbox">${['🧽',...b.stickers].map((sticker,i)=>`<button data-stamp="${i}" aria-pressed="${i===selected}">${sticker}</button>`).join('')}</div>
      <p id="response" role="status">${cue}</p>
      <div class="actions"><button id="drive" class="pill">▶ 试跑</button><button id="keep" class="primary">📔 收好</button></div>`;
    $('listenStory').onclick=()=>say(b.build,cue,'点贴纸，再点空地。海绵能擦掉贴纸。');
    $('listenStory').onclick();
    const stamps=stage.querySelectorAll('[data-stamp]');
    stamps.forEach((btn,i)=>btn.onclick=()=>{
      selected=i;stamps.forEach(el=>el.setAttribute('aria-pressed',el===btn));
      say(i?'点空地放上去。':'点一下想擦掉的地方。');
    });
    const layout=[...readLayout(j.data)];
    $('keep').disabled=!layout.some(n=>n!=='0');
    stage.querySelectorAll('[data-cell]').forEach((cell,i)=>cell.onclick=()=>{
      layout[i]=String(selected);
      cell.textContent=b.stickers[selected-1]||'';
      j.data=layout.join('');
      j.result='摆放了 '+layout.filter(n=>n!=='0').length+' 个物件';
      $('keep').disabled=!layout.some(n=>n!=='0');
      save();
    });
    $('drive').onclick=()=>{
      const car=stage.querySelector('.mini-road b');
      car.classList.remove('driving');void car.offsetWidth;car.classList.add('driving');
      const question='出发啦！路上遇见了谁？';
      $('response').textContent=question;say(question);
    };
    $('keep').onclick=keep;
  }
  function track(id,i){
    const b=books[id],shadow=id==='zoo';
    return `<div class="test-track ${id} test-${i}" style="--distance:${b.dist[i]}%">
      <b>${b.marks[i]} ${b.options[i]}</b>
      ${shadow?'<span class="tree-shadow"></span><span class="shade-tree">🌳</span>':`<span class="rolling">${vehicleArt('car')}</span>`}
    </div>`;
  }
  function trials(data){
    return /^[012]{1,3}$/.test(data)?Array.from(new Set(data),Number):[];
  }
  function experiment(id,b,j,save,keep){
    const stage=$('studioStage'),seen=trials(j.data);
    const choices=grade===0?[0,2]:[0,1,2];
    function show(){
      const predict=!j.guess,ready=seen.length>=(grade===2?3:2);
      const message=predict?'先猜一猜。':ready?'比一比。':grade===2?'每一个都试试看。':'换一换，试一试。';
      stage.innerHTML=`<button id="listenStory" class="story-cue">🔊 ${b.test}</button>
        <p>${b.setup}</p><div class="observations-box">${seen.map(i=>track(id,i)).join('')}</div>
        <p id="response" role="status">${message}${predict?'':' 我猜 · '+escapeText(j.guess)}</p>
        <div class="test-options">${choices.map(i=>`<button data-exp="${i}" aria-pressed="${seen.includes(i)}"><span>${b.marks[i]}</span>${b.options[i]}${seen.includes(i)?' ✓':''}</button>`).join('')}</div>
        ${ready?'<div class="actions"><button class="primary" id="keep">📔 收好发现</button></div>'+Learn.whyBox(b.why):''}
        <small>模拟实验 · 比较变化，不代表实际测量值</small>`;
      $('listenStory').onclick=()=>say(b.test,b.setup,message,...choices.map(i=>b.options[i]));
      if(predict) $('listenStory').onclick();
      stage.querySelectorAll('[data-exp]').forEach(btn=>btn.onclick=()=>{
        const i=Number(btn.dataset.exp);
        if(predict) j.guess=b.options[i];
        else{
          if(!seen.includes(i)) seen.push(i);
          j.data=seen.join('');
          j.result=seen.map(n=>b.options[n]+(id==='zoo'?'影子':'滑行')+['短','中等','长'][id==='zoo'?2-n:n]).join('，');
        }
        save();show();
        if(predict) say('你猜的是'+j.guess+'。现在选一个试一试。');
        else{
          stage.querySelector('.test-'+i).classList.add('testing');
          const notice=Feedback.next('observe');
          $('response').textContent=notice+' '+b.options[i];
          say(notice,b.options[i],seen.length>=(grade===2?3:2)?b.why:'换一个条件，比比有什么不同。');
        }
      });
      if(ready) $('keep').onclick=keep;
    }
    show();
    if(j.guess) $('listenStory').onclick();
  }
  function preview(j){
    const {story,station}=labs[j.task];
    return station==='create'?landscape(story,j.data,false):trials(j.data).map(i=>track(story,i)).join('');
  }
  return {open,shelf,link,shortcuts,books,state,tier,mathGoal,robotTask,preview,report,practice,retries,englishPlan};
})();
