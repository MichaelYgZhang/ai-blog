// Preschool routes use the same rounds and journals as the family report.
// A corrected answer opens the next stop but never changes first-try accuracy.
const Trail=(()=>{
  const themes={
    zh:['熊猫故事林','🎋','点击绿色按钮，和熊猫一起学中文。'],
    en:['狮子听听岛','🎈','点绿色按钮，跟小狮子听英语。'],
    math:['大象点心铺','🍊','点绿色按钮，来帮小象分点心。'],
    robot:['星际小车队','🪐','点绿色按钮，帮机器人找星星。'],
    science:['猫头鹰实验湾','🫧','点绿色按钮，动手试试。'],
    create:['彩虹画室','🌈','点绿色按钮，一起变出一幅画。']
  };
  const course=s=>Preschool.courses[grade]?.[s];
  const complete=r=>r.answers.length===r.total&&r.answers.every(a=>a.ok||a.fixed);
  function state(g,s,rounds=Progress.rounds(),entries=Progress.journals()){
    const list=Preschool.courses[g][s];
    const done=new Set(), drafts=new Map();
    for(const r of rounds){
      if(r.grade!==g||r.subject!==s||!r.trail) continue;
      if(complete(r)) done.add(r.trail);
      else drafts.set(r.trail,r);
    }
    for(const j of entries){
      const l=labs[j.task]?.stop;
      if(j.grade!==g||!l||l.s!==s||l.g!==g) continue;
      if(j.done) done.add(l.id);
      else drafts.set(l.id,j);
    }
    const next=list.find(l=>!done.has(l.id)&&drafts.has(l.id))||list.find(l=>!done.has(l.id));
    return {done,drafts,next,count:list.filter(l=>done.has(l.id)).length};
  }
  const link=l=>'#play/'+l.s+'/'+l.id;
  const className=s=>'trail trail-'+s;
  const library=s=>({
    zh:`<a class="pill" href="#cards/zh${grade}">📚 看字卡</a><a class="pill" href="#quiz/zh${grade}">🎧 听音找图</a><a class="pill" href="#lab/make11">🐰 看图讲故事</a>`,
    en:'<a class="pill" href="#library/en">📖 英语词库</a><a class="pill" href="#book/en">📕 听绘本</a><a class="pill" href="#phonics">🔤 自然拼读</a>',
    math:'<a class="pill" href="#parking">🅿️ 停车场</a><a class="pill" href="#library/math">🔢 更多练习</a>',
    robot:'<a class="pill" href="#library/robot">🦾 认识机器人</a>',
    science:'<a class="pill" href="#library/science">🔬 亲子实验</a><a class="pill" href="#journal">📔 作品屋</a>',
    create:'<a class="pill" href="#library/create">🛠️ 亲子项目</a><a class="pill" href="#journal">📔 作品屋</a>'
  })[s];
  function menu(s){
    const list=course(s),[name,icon,voice]=themes[s];
    const {done,drafts,next,count}=state(grade,s),current=next||list[0];
    const groups=new Map();
    for(const l of list){
      if(!groups.has(l.code)) groups.set(l.code,[]);
      groups.get(l.code).push(l);
    }
    const action=!next?'再玩一遍':drafts.has(current.id)?'继续':'出发';
    app.innerHTML=header(worlds[s]+'乐园')+`<section class="${className(s)}">
      <div class="trail-hero">
        <div class="buddy-scene">${guide(s)}<span>${icon}</span></div>
        <div class="trail-title"><div><h2>${name}</h2><button id="mapVoice" aria-label="听提示">🔊</button></div>
          <p>${current.icon} ${current.title} · 第 ${current.index+1} 关</p>
          <a class="go" id="go" href="${link(current)}">▶ ${action}</a></div>
      </div>
      ${Adventure.shortcuts(s)}
      <div class="route-score"><strong>⭐ ${count} / ${list.length} 关</strong><progress value="${count}" max="${list.length}"></progress></div>
      ${s==='science'?Learn.questionsPanel():''}
      ${s==='en'||s==='zh'?`<div class="actions"><a class="pill" href="#quiz/garden-${s}">🎧 听音选图 · 随机练完 ${preschoolWords(s).length} 张</a></div>`:''}
      <nav class="journey" aria-label="闯关路线">${[...groups.values()].map(stops=>`
        <div class="chapter">
          <h3><span>${stops[0].icon}</span> ${stops[0].title}</h3>
          <div class="steps-path">${stops.map(l=>`<a href="${link(l)}" aria-label="第${l.index+1}关 ${l.title}" class="${done.has(l.id)?'earned':''}" ${l===next?'aria-current="step"':''}>
            ${done.has(l.id)?'⭐':drafts.has(l.id)?'▶':l.index+1}</a>`).join('')}</div>
        </div>`).join('')}</nav>
      <div class="actions">${library(s)}</div></section>`;
    $('mapVoice').onclick=()=>say(name,current.title,voice);
    $('mapVoice').onclick();
  }
  function report(scope,rounds,s){
    const rows=[],entries=Progress.journals();
    for(const g of [0,1,2]){
      if(scope!=='all'&&String(g)!==scope) continue;
      for(const key of Object.keys(themes)){
        if(s&&key!==s) continue;
        const list=Preschool.courses[g][key],{count,next}=state(g,key,rounds,entries);
        const history=Progress.history(rounds.filter(r=>r.grade===g&&r.subject===key&&r.trail));
        const review=list.filter(l=>l.tasks.some(t=>{
          const last=history.get(t.key)?.filter(a=>!a.skill||a.skill===skillFor(l))?.at(-1);
          return last&&!Progress.independent(last);
        }));
        if(scope==='all'&&!count&&!history.size&&!entries.some(j=>j.grade===g&&labs[j.task]?.stop?.s===key)) continue;
        rows.push(`<div class="trail-record"><strong>${grades[g].slice(3)} · ${worlds[key]}　${count} / ${list.length} 关</strong>
          <span>${next?'下一关　'+next.title:'全部完成'}</span>
          ${review.length?`<small>可再练　${review.map(l=>`<button data-retry="${g}" data-stop="${link(l)}">第 ${l.index+1} 关</button>`).join('')}</small>`:''}</div>`);
      }
    }
    return rows.length?`<h3>幼儿园闯关</h3>${rows.join('')}<p>订正后可以过关。科学和创作保存在作品屋，不计分。</p>`:'';
  }
  function finish(l,extra=''){
    const list=course(l.s);
    const next=list[l.index+1]||state(grade,l.s).next;
    app.innerHTML=header(l.title,l.s,'<span></span>')+`<div class="${className(l.s)} victory">
      <div class="prize">⭐</div><h2>第 ${l.index+1} 关完成！</h2>${extra}
      ${Learn.rule(l)?Learn.whyBox(Learn.rule(l),'我学会了什么？'):''}
      <div class="actions">${next?`<a class="go" href="${link(next)}">下一关 ▶</a>`:`<a class="go" href="#subjects">🏆 全部通关</a>`}
      <a href="#${l.s}" class="pill">🗺️ 地图</a><button class="pill" id="again">↻ 再玩</button></div></div>`;
    $('again').onclick=()=>play(l.s,l.id);
    say(Feedback.finish(l.s),next?'点绿色按钮，去下一关。':'整张地图都走完啦！');
    window.scrollTo(0,0);
  }
  const tile=o=>o.art?vehicleArt(o.art):o.face;
  // Teach the sound-picture link before testing it. Listening to a model
  // counts as a view only, including when a child repeats it several times.
  function model(l,start){
    const examples=l.tasks.map(q=>{
      const word=byKey.get(q.key);
      if(word){
        const text=l.s==='zh'?`<small>${word.py}</small>${word.e}`:word.e;
        const voice=l.s==='zh'?[word.e,word.z]:[word.e,word.z,q.line];
        return {word,text,voice,picture:illustration(word)};
      }
      return {text:q.teach,picture:q.visual,voice:q.reply||[q.tip||q.label]};
    });
    app.innerHTML=header(l.title,l.s,`<b>第 ${l.index+1} 关</b>`)+`
      <section class="${className(l.s)} game">
        <div class="coach">${guide(l.s)}<button id="showModel">🔊 跟我读</button></div>
        <div class="examples">${examples.map(e=>`<button><span>${e.picture}</span><strong>${e.text}</strong></button>`).join('')}</div>
        <div id="modelNote"></div><button class="go" id="tryNow">▶ 试一试</button>
      </section>`;
    const buttons=app.querySelectorAll('.examples button');
    buttons.forEach((b,i)=>b.onclick=()=>{
      const e=examples[i];
      const info=e.word&&Dictionary.info(e.word);
      $('modelNote').innerHTML=info?Learn.whyBox(info[0]+info[1],e.word.z+'是什么？'):'';
      buttons.forEach((btn,k)=>btn.setAttribute('aria-pressed',i===k));
      if(e.word) Progress.view(e.word);
      say(...e.voice);
    });
    $('showModel').onclick=()=>say('先点图片，听一听，跟我读。准备好了，点绿色按钮。',...examples[0].voice);
    $('tryNow').onclick=start;
    $('showModel').onclick();
  }
  function skillFor(l){
    if(l.s==='zh'&&l.code.startsWith('word')) return ['听音认图','看图带拼音识字','看图识字'][l.g];
    if(l.s==='en'&&l.code.startsWith('listen')) return l.g?'听句认图':'听音认图';
    return l.code==='bare'?'独立识字':l.title;
  }
  function play(s,id){
    const list=Object.hasOwn(themes,s)&&course(s);
    const l=list&&list.find(v=>v.id===id);
    if(!l){location.replace('#subjects');return;}
    if(l.journal) return Workshop.play(l,finish);
    const {tasks}=l;
    const draft=state(grade,s).drafts.get(id);
    const round=draft||{...Progress.start(s,l.title,'闯关 '+(l.index+1),tasks.length,grade),trail:id};
    let n=tasks.findIndex(t=>!round.answers.some(a=>a.key===t.key&&(a.ok||a.fixed)));
    function draw(){
      if(n<0||n===tasks.length) return finish(l);
      const q=tasks[n];
      const clues=q.visual||q.line||'';
      const wide=clues.length>7||q.line;
      app.innerHTML=header(l.title,s,`<b>第 ${l.index+1} 关</b>`)+`
        <section class="${className(s)} game game-${q.kind}">
          <div class="stars" aria-label="第 ${n+1} 题，共 ${tasks.length} 题">${tasks.map((_,i)=>i<n?'⭐':i===n?'🟠':'○').join('　')}</div>
          <div class="coach">${guide(s)}<button id="hear">🔊 ${q.cue}</button><button id="tip" aria-label="提示">💡</button></div>
          ${clues?`<div class="clue ${wide?'wide':''}">${clues}</div>`:''}
          <div id="prop"></div>
          <div class="response" role="status" id="response"></div>
          <button hidden class="go" id="advance">下一个 ▶</button>
          <details class="read-along"><summary>家长读题</summary>${q.audio.map(line=>`<p>${escapeText(line)}</p>`).join('')}</details>
        </section>`;
      let solved=false,hinted=false;
      $('tip').addEventListener('click',()=>{hinted=true;});
      const tell=(text,...voice)=>{
        $('response').textContent=text;
        say(...(voice.length?voice:[text]));
      };
      function answer(selected,ok,feedback,reply){
        if(solved) return;
        Progress.answer(round,{...q,skill:skillFor(l)},selected,ok,hinted);
        const row=round.answers.find(a=>a.key===q.key);
        const message=Feedback.answer({ok,row,hinted,hasHint:true,
          kind:q.kind==='tray'?'math':q.kind==='bot'?'robot':q.kind==='order'?'order':'correct',
          detail:ok?(reply||q.reply||[q.expected]):[],
          cue:feedback?[feedback]:q.kind==='order'?['再听听顺序，先接好这一步。',...q.audio]:['再听听题目，找一找。',...q.audio]});
        if(!ok){tell(message.text,...message.lines);return;}
        solved=true;
        $('prop').querySelectorAll('button').forEach(el=>el.disabled=true);
        $('tip').hidden=true;
        const next=$('advance');
        next.textContent=n===tasks.length-1?'领星星 ⭐':'下一个 ▶';
        $('response').textContent='⭐ '+message.text;
        afterCorrect(next,()=>{n++;draw();},...message.lines);
      }
      $('hear').onclick=()=>say(...q.audio);
      const hint=()=>tell(q.teach||q.tip||q.expected,q.tip||'看亮起来的那一个。');
      if(q.kind==='tray') tray(q,answer,tell);
      else if(q.kind==='bot') bot(q,answer,tell);
      else if(q.kind==='order') arrange(q,answer,tell);
      else{
        const choices=shuffled(q.options.map((o,i)=>({...o,index:i})));
        $('prop').innerHTML=`<div class="picks ${q.small?'piles':''}">${choices.map(o=>
          `<button aria-label="${escapeText(o.label)}">${q.reading?`<small>${q.reading[o.index]}</small>`:''}
          ${tile(o)}${q.captions?`<small>${o.label}</small>`:''}</button>`).join('')}</div>`;
        const buttons=Array.from($('prop').querySelectorAll('button'));
        buttons.forEach((b,i)=>b.onclick=()=>{
          const o=choices[i],ok=o.index===0;
          b.classList.add(ok?'hit':'oops');
          answer(o.label,ok,ok?(q.line?o.label:q.expected):null,q.reply||[o.voice||q.expected]);
        });
        $('tip').onclick=()=>{
          buttons[choices.findIndex(o=>!o.index)].classList.add('show-me');
          hint();
        };
      }
      $('hear').onclick();
      window.scrollTo(0,0);
    }
    if(!draft&&l.code!=='bare'&&tasks.every(q=>q.teach||byKey.has(q.key))) model(l,draw);
    else draw();
  }
  function arrange(q,answer,tell){
    const pieces=shuffled(q.spare?[...q.tiles,q.spare]:q.tiles);
    $('prop').innerHTML=`<div class="wagons">${q.spare?'<span>🚂</span>':''}${q.tiles.map(()=>'<i></i>').join('')}</div>
      <div class="picks">${pieces.map(o=>`<button aria-label="${o.label}">${tile(o)}</button>`).join('')}</div>`;
    const slots=$('prop').querySelectorAll('i'),buttons=$('prop').querySelectorAll('button');
    let step=0;
    buttons.forEach((b,i)=>b.onclick=()=>{
      const o=pieces[i];
      if(o!==q.tiles[step]){
        b.classList.add('oops');
        return answer(o.label,false);
      }
      slots[step++].innerHTML=tile(o);
      b.disabled=true;
      if(step===q.tiles.length) answer(q.expected,true,q.teach||q.label,q.reply||[q.label]);
      else say(o.voice||'继续');
    });
    $('tip').onclick=()=>{
      buttons[pieces.indexOf(q.tiles[step])].classList.add('show-me');
      tell(q.teach||'点亮起来的那一个',...q.audio);
    };
  }
  function tray(q,answer,tell){
    const target=Number(q.expected);
    let left=q.share?0:q.start,right=0;
    const plate=(i,pet)=>`<button class="plate" data-plate="${i}" aria-label="盘子${i+1}"><span>${pet}</span><b></b></button>`;
    $('prop').innerHTML=`<div class="plates">${plate(0,q.pet)}${q.share?plate(1,'🐻'):''}</div>
      <div class="toys">${q.share?'':`<button id="addOne" aria-label="放一个">＋${q.food}</button>`}
      <button id="undoFood" aria-label="重新分">↶</button><button class="send" id="serve" aria-label="送出">✓</button></div>`;
    const plates=$('prop').querySelectorAll('.plate');
    function update(){
      plates.forEach((p,i)=>p.querySelector('b').textContent=q.food.repeat(i?right:left)||'⋯');
      if(q.share) app.querySelector('.clue').textContent=q.food.repeat(q.start-left-right)||'✓';
      else $('addOne').disabled=left>=10;
    }
    function change(n){
      if(q.share&&left+right>=q.start){tell('↶ 重新分','点弯箭头，再分一次。');return;}
      if(n) right++;
      else left=Math.max(0,left+(q.share?1:-1));
      update();
      say(String(n?right:left));
    }
    plates.forEach((p,i)=>p.onclick=()=>change(i));
    if(!q.share) $('addOne').onclick=()=>{left++;update();say(String(left));};
    $('undoFood').onclick=()=>{left=q.share?0:q.start;right=0;update();say('重新来。');};
    $('serve').onclick=()=>{
      const ok=left===target&&(!q.share||right===target);
      const feedback=q.share?(left+right===q.start?'点弯箭头，重新分得一样多。':'还有没分完的。'):left>target?'多了，点盘子拿走一个。':'还不够，再放一个。';
      answer(q.share?left+' / '+right:String(left),ok,ok?'正好！':feedback,[q.share?'每盘'+target+'个。':'正好'+left+'个。']);
    };
    $('tip').onclick=()=>tell('●'.repeat(target),'每盘要有'+target+'个。');
    update();
  }

  function bot(q,answer,tell,level=grade){
    const {directions,step}=Preschool, arrows=Object.keys(directions);
    const arrow=d=>directions[d][2],text=arr=>arr.map(d=>directions[d][3]).join('');
    let timer,running=false,pos=0,energy=false,queue=[],visited=[0];
    if(q.debug){
      queue=Array.from(q.path);
      const index=q.fault;
      queue[index]=arrows[(arrows.indexOf(queue[index])+1)%4];
    }
    cleanup=()=>clearTimeout(timer);
    $('prop').innerHTML=`<div class="bot-board" style="--grid:${q.size}"></div>
      <div class="code-strip" aria-live="polite"></div>
      <div class="toys arrows">${['L','U','D','R'].map(d=>`<button data-dir="${d}" aria-label="向${directions[d][3]}">${arrow(d)}</button>`).join('')}</div>
      <div class="toys"><button id="popMove" aria-label="退一步">↶</button>
      ${level===2?'<button id="twice" aria-label="重复一步">🔁</button>':''}
      ${level?'<button id="launch" class="send">▶ 出发</button>':''}</div>`;
    const field=app.querySelector('.bot-board'),strip=app.querySelector('.code-strip');
    const goal=q.route.at(-1);
    function show(at=-1){
      field.innerHTML=Array.from({length:q.size*q.size},(_,i)=>{
        const content=pos===i?(q.hero||'🤖'):i===goal?(q.goal||'⭐'):q.walls.includes(i)?(q.blocks?.[q.walls.indexOf(i)]||'🪨'):i===q.via&&!energy?'🔋':visited.includes(i)?'·':'';
        return `<i class="${i===pos?'on':''}">${content}</i>`;
      }).join('');
      strip.innerHTML=queue.map((d,i)=>`<button aria-label="第${i+1}步向${directions[d][3]}" class="${at===i?'active':''}" ${!level||running?'disabled':''}>${arrow(d)}</button>`).join('')+(energy?'🔋':'');
      strip.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{
        if(running||!level) return;
        queue[i]=arrows[(arrows.indexOf(queue[i])+1)%4];show();say(directions[queue[i]][3]);
      });
    }
    function reset(){
      visited=[0];pos=0;energy=false;running=false;
    }
    function move(i){
      const next=step(pos,queue[i],q.size);
      if(next<0||q.walls.includes(next)){
        answer(text(queue),false,next<0?'出界啦，换个方向。':'前面挡住了，绕过去。');
        running=false;
        if(level===0) queue.pop();
        show(i);return;
      }
      pos=next;visited.push(pos);
      if(pos===q.via) energy=true;
      show(i);
      if(level&&i+1<queue.length){timer=setTimeout(()=>move(i+1),360);return;}
      running=false;
      if(pos===goal&&(!q.via||energy)){
        answer(text(queue),true,'到啦！',[q.success||'机器人拿到星星了！']);
      }else if(level){
        answer(text(queue),false,pos===goal?'还没拿到电池。':'还没到，继续加箭头，或点箭头换方向。');
        show();
      }
    }
    function append(d){
      if(running||!d) return;
      if(queue.length>=12){tell('↶','点弯箭头，退一步。');return;}
      queue.push(d);
      if(level===0) move(queue.length-1);
      else {reset();show();say(directions[d][3]);}
    }
    app.querySelectorAll('[data-dir]').forEach(b=>b.onclick=()=>append(b.dataset.dir));
    $('popMove').onclick=()=>{
      if(running) return;
      queue.pop();
      if(level) reset();
      else {if(visited.length>1) visited.pop();pos=visited.at(-1);}
      show();
    };
    if(level===2) $('twice').onclick=()=>append(queue.at(-1));
    if(level) $('launch').onclick=()=>{
      if(running||!queue.length) return;
      reset();running=true;show();timer=setTimeout(()=>move(0),300);
    };
    $('tip').onclick=()=>{
      const path=Array.from(q.path);
      tell(path.map(arrow).join(''),'从起点走。',text(path));
    };
    show();
  }
  return {menu,play,report,state,bot,skillFor};
})();
