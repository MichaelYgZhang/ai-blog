// Run with node --test scripts/test-zhuangzhuang.js. No browser data is touched.
const {test}=require('node:test');
const assert=require('node:assert/strict');
const vm=require('node:vm');
const fs=require('node:fs');
const path=require('node:path');

function setup(store=new Map(),extras={},loadApp=false){
  const warning={hidden:true};
  const localStorage={
    get length(){return store.size;},
    key:i=>[...store.keys()][i],
    getItem:k=>store.get(k)??null,
    setItem:(k,v)=>store.set(k,v)
  };
  const context=vm.createContext({localStorage,document:{getElementById:()=>warning},warning,...extras});
  const run=code=>vm.runInContext(code,context);
  for(const name of ['construction-vehicles','words','progress','sync','levels','art','feedback','practice','activities','secondary','learn','dictionary','science','studio','explore','field-art','report','preschool','workshop','trail','story-art','adventure']){
    run(fs.readFileSync(path.join(__dirname,'../zhuangzhuang/'+name+'.js'),'utf8'));
  }
  if(loadApp){
    run('Backup.init=()=>{}');
    run(fs.readFileSync(path.join(__dirname,'../zhuangzhuang/app.js'),'utf8'));
  }else run('let grade=1; const pick=a=>a[0],shuffled=a=>a.slice(),escapeText=String');
  return run;
}

test('home asks for a grade first and keeps the selected grade across subjects',()=>{
  const store=new Map(),nodes={},buttons=Array.from({length:15},(_,i)=>({dataset:{grade:String(i)}}));
  const app={
    addEventListener(){},querySelector:()=>({textContent:''}),
    querySelectorAll:selector=>selector==='[data-grade]'?buttons:[]
  };
  const location={hash:'',replace(hash){this.hash=hash;}};
  const env={
    location,clearTimeout,setTimeout,window:{addEventListener(){},scrollTo(){}},
    document:{body:{dataset:{}},querySelector:()=>app,getElementById:id=>nodes[id]??={}}
  };
  const run=setup(store,env,true);
  assert.equal((app.innerHTML.match(/data-grade="/g)||[]).length,15);
  assert.doesNotMatch(app.innerHTML,/class="worlds"|id="lastGrade"/);
  location.hash='#subjects';
  run('route()');
  assert.equal(location.hash,'#home');
  run('route()');
  for(const [i,name] of [[1,'幼儿园中班'],[6,'四年级'],[14,'高三']]){
    buttons[i].onclick();
    assert.equal(location.hash,'#subjects');
    run('route()');
    assert.ok(app.innerHTML.includes(name));
    assert.deepEqual([...app.innerHTML.matchAll(/class="world (\w+)"/g)].map(m=>m[1]),['zh','en','math','robot','science','create']);
    assert.equal(store.get('zz.grade'),String(i));
    location.hash='#zh';
    run('route()');
    assert.match(app.innerHTML,/href="#subjects"/);
    assert.ok(app.innerHTML.includes('#cards/zh'+i+'"'));
    assert.equal((app.innerHTML.match(/href="#cards\/zh/g)||[]).length,1);
    location.hash='#home';
    run('route()');
  }
  setup(store,env,true);
  assert.match(app.innerHTML,/data-grade="14" aria-label="高三" aria-describedby="lastGrade"/);
  assert.doesNotMatch(app.innerHTML,/class="worlds"/);
});

test('unique keys, shared garage, unambiguous answers across grade levels',()=>{
  const run=setup();
  assert.equal(run('vocabulary.length'),run('byKey.size'));
  assert.equal(run('vocabulary.filter(w=>w.e==="Orange").length'),2);
  assert.ok(run('constructionVehicles.every(w=>byKey.get(w.key)===w && vehicleArt(w.id).includes("<path"))'));
  assert.ok(run(`grades.every((_,i)=>{
    grade=i;
    return vocabulary.every(w=>{
      const q=wordQuestion(w);
      return q.options.length >= 2 && q.options[0].label===w.label &&
        !q.options.slice(1).some(o=>o.html===q.options[0].html);
    })
  })`));
});
test('a partial round and its correction survive reload without inflating the score',()=>{
  const store=new Map();
  const run=setup(store);
  run(`const r=Progress.start('en','工程车','听音选图',3,1);
    const q=wordQuestion(constructionVehicles[0]);
    Progress.answer(r,q,'叉车',false);`);
  assert.equal(setup(store)('Progress.rounds()[0].answers.length'),1);
  run("Progress.answer(r,q,q.label,true)");
  const restored=setup(store);
  restored('const list=Progress.rounds(), answers=list[0].answers');
  assert.equal(restored('list.length'),1);
  assert.equal(restored('answers[0].selected'),'叉车');
  assert.equal(restored('answers[0].fixed'),true);
  assert.equal(restored('percent(answers)'),0);
  assert.equal(restored('Progress.status(answers)'),'待复习');
  assert.equal(restored('reviewWords()[0].key'),run('q.key'));
  assert.equal(restored('reviewWords().length'),1);
});
test('mastery needs three first attempts across dates and resets after a miss',()=>{
  const run=setup();
  run('const rows=[1,2,3].map(()=>({ok:true,at:Date.now()}))');
  assert.equal(run('Progress.status([])'),'未抽检');
  assert.equal(run('Progress.status(rows)'),'练习中');
  assert.equal(run('rows[0].at-=86400000;Progress.status(rows)'),'已掌握');
  assert.equal(run('Progress.status([...rows,{ok:false}])'),'待复习');
});
test('old listening log is not a test, and Orange keeps its original meaning',()=>{
  const run=setup();
  run(`Progress.write('babyEnglishLog_v2',[{en:'Orange',zh:'橘子',date:'2023-01-01'}])`);
  assert.equal(run('seenEnglish().length'),1);
  assert.equal(run('seenEnglish()[0].topic'),'fruits');
  assert.equal(run('Progress.rounds().length'),0);
  assert.equal(run('reviewWords().length'),1);
});
test('storage errors show a warning and preserve in-memory progress',()=>{
  const run=setup();
  run(`localStorage.setItem=()=>{throw Error('quota')};
      Progress.answer(Progress.start('en','test','quiz',1,1),wordQuestion(vocabulary[0]),'Cat',true);`);
  assert.equal(run('warning.hidden'),false);
  assert.equal(run('Progress.rounds().length'),1);
});
test('math generators always supply distinct options and a valid correct answer',()=>{
  assert.ok(setup()(`mathSkills.every((skills,n)=>{
    grade=n;
    return skills.every(skill=>Array.from({length:100},()=>mathQuestion(skill)).every(q=>{
      const labels=q.options.map(o=>o.label);
      return labels.length===new Set(labels).size && labels[0]===q.expected &&
        !labels.some(s=>/undefined|NaN/.test(s));
    }));
  })`));
});

test('car and animal games draw only from their own collections and reuse vocabulary records',()=>{
  const run=setup();
  assert.equal(run('topics.cars.words.length'),36);
  assert.equal(run('topics.animals.words.length'),84);
  assert.ok(run('topics.cars.words.every(w=>w.job && !constructionVehicles.includes(w) && !vehicleArt(w.id).includes("undefined"))'));
  assert.ok(run('topics.animals.words.every(w=>w.fact)'));
  assert.ok(run(`Object.keys(playgrounds).every(key=>{
    const {words}=topics[key];
    return words.every(w=>byKey.get(w.key)===w &&
      wordQuestion(w,false,words).options.every(o=>words.some(option=>option.label===o.label)));
  })`));
  run(`const car=topics.cars.words[0];
    Progress.view(car);
    const round=Progress.start('en','小汽车','听音选图',1,1);
    Progress.answer(round,wordQuestion(car),car.label,true);`);
  assert.equal(run('Progress.views()["vehicles:Car"].count'),1);
  assert.equal(run('Progress.history(Progress.rounds()).get("vehicles:Car").length'),1);
  assert.equal(run('seenEnglish().length'),1);
});

test('each themed card belongs to one group, including distinct vehicle artwork',()=>{
  const run=setup();
  assert.equal(run('constructionVehicles.length'),34);
  assert.ok(run('constructionVehicles.every(w=>w.job)'));
  assert.equal(run('new Set([...constructionVehicles,...roadVehicles].map(w=>vehicleArt(w.id))).size'),70);
  for(const topic of ['cars','construction','animals']){
    assert.ok(run(`(()=>{
      const topic='${topic}';
      const grouped=Object.keys(collections[topic]).flatMap(group=>{
        const {words}=collection(topic,group);
        if(words.length<5 || words.length!==collections[topic][group][1].split(' ').length) throw Error(group);
        return words;
      });
      return grouped.length===topics[topic].words.length && topics[topic].words.every(w=>grouped.includes(w));
    })()`),topic);
  }
});

test('subgroup quizzes use only the selected cards and return to the selected group',()=>{
  const run=setup();
  run('let captured; runPractice=(title,mode,questions,back)=>{captured={questions,back}}');
  assert.ok(run(`Object.keys(collections).every(topic=>Object.keys(collections[topic]).every(group=>{
    const {words}=collection(topic,group);
    quiz(topic,'listen',group);
    return captured.back===topic+'/'+group && captured.questions.length===words.length && new Set(captured.questions.map(q=>q.key)).size===words.length &&
      captured.questions.every(q=>words.includes(byKey.get(q.key)) &&
        q.options.every(o=>words.some(w=>w.label===o.label)));
  }))`));
});

test('old exports and repeated two-device merges keep corrections and count each view once',()=>{
  const store=new Map(), a=setup(store), b=setup();
  const add=`const w=constructionVehicles[0];Progress.view(w);
    const r=Progress.start('en','工程车','test',3,3);Progress.answer(r,wordQuestion(w),'other',false);`;
  a(add);
  b(add);
  const stale=a('JSON.stringify(Progress.snapshot())');
  a("Progress.answer(r,wordQuestion(w),w.e,true)");
  const backup=b('JSON.stringify({exportedAt:"2026",views:Progress.views(),rounds:Progress.rounds()})');
  for(let i=0;i<3;i++) a('Progress.restore('+backup+');Progress.restore('+stale+')');
  const restored=setup(store);
  assert.equal(restored('Progress.rounds().length'),2);
  assert.equal(restored('Progress.rounds().filter(r=>r.answers[0].fixed).length'),1);
  assert.equal(restored('Progress.views()["vehicles:Excavator"].count'),2);
  assert.throws(()=>a('Progress.restore({version:1,rounds:[{}],views:{}})'));
  assert.equal(restored('Progress.rounds().length'),2);
});

test('fifteen levels cover every English word and all three playgrounds',()=>{
  const run=setup();
  assert.ok(run(`vocabulary.filter(w=>w.subject==='en').every(w=>grades.every((_,n)=>{
    grade=n;
    const l=lesson(w,n);
    const q=wordQuestion(w);
    return l.line&&!l.line.includes("undefined")&&q.audio.length&&q.options[0].label===w.label &&
      (n<3 || (l.short && l.answer && l.clue && l.context));
  }))`));
  assert.ok(run(`Object.keys(playgrounds).every(key=>topics[key].words.every(w=>{
    return actions[w.id||w.e] && lesson(w,1).line===w.e &&
      new Set(grades.slice(3).map((_,n)=>lesson(w,n+3).line)).size===12
  }))`));
  assert.ok(run(`[readers.en,readers.animals,readers.cars,readers.construction].every(list=>list.length===12 &&
    list.every(([story,...questions])=>story.length>5 && questions.length===3))`));
  assert.ok(run('Object.values(challenges).every(levels=>levels.length===15&&levels.every(row=>row.length===5))'));
  assert.equal(run('lesson(topics.numbers.words.find(w=>w.e==="Hundred"),3).short'),'I see one hundred ducks.');
  assert.equal(run('lesson(topics.numbers.words.find(w=>w.e==="Third"),3).short'),'I came third in the race.');
});

test('private backup saves JSON, retries a conflict, restores offline work and refuses a public destination',async()=>{
  let file='',token=null,cloud={version:1,rounds:[],views:{}},writes=0,online=true,privateRepo=true;
  const dom={},events={},timers=new Map();
  const getElementById=id=>dom[id]??={blur(){}};
  const db={
    close(){},
    transaction(){
      const tx={objectStore:()=>({
        get:()=>({result:token}),put:t=>{token=t;return {};},delete:()=>{token=null;return {};}
      })};
      queueMicrotask(()=>tx.oncomplete());
      return tx;
    }
  };
  const env={
    navigator:{storage:{getDirectory:async()=>({getFileHandle:async()=>({
      getFile:async()=>({text:async()=>file}),
      createWritable:async()=>({write:async json=>{file=json;},close:async()=>{}})
    })})}},
    indexedDB:{open:()=>{const op={result:db};queueMicrotask(()=>op.onsuccess());return op;}},
    window:{addEventListener:(name,fn)=>events[name]=fn},location:{hash:'#home'},home(){},
    document:{getElementById,addEventListener(){}},btoa,atob,TextEncoder,TextDecoder,AbortController,
    setTimeout:(fn,delay)=>{timers.set(fn,delay);return fn;},clearTimeout:fn=>timers.delete(fn),
    fetch:async(url,opts)=>{
      if(!online) throw Error('offline');
      assert.ok(url.startsWith('https://api.github.com/repos/MichaelYgZhang/learning-records'));
      const ok=data=>({ok:true,json:async()=>data});
      if(url.endsWith('learning-records')) return ok({id:1520039474,private:privateRepo,visibility:privateRepo?'private':'public',has_pages:false});
      if(opts.method==='GET')return ok({sha:'a'.repeat(40),encoding:'base64',content:Buffer.from(JSON.stringify(cloud)).toString('base64')});
      writes++;
      if(writes===1){
        cloud.views['animals:Cat']={label:'猫咪',at:123,count:1};
        return {ok:false,status:409};
      }
      cloud=JSON.parse(Buffer.from(JSON.parse(opts.body).content,'base64').toString());
      return ok({});
    }
  };
  const run=setup(new Map(),env);
  run('Progress.view(constructionVehicles[0])');
  await run('Backup.init()');
  run('Backup.bind()');
  assert.equal(JSON.parse(file).views['vehicles:Excavator'].count,1);
  getElementById('access').value='github_pat_test_only';
  await dom.connectForm.onsubmit({preventDefault(){}});
  assert.equal(writes,2);
  assert.equal(cloud.views['animals:Cat'].count,1);
  assert.equal(cloud.views['vehicles:Excavator'].count,1);
  assert.ok(!JSON.stringify(cloud).includes('github_pat_'));
  await dom.syncNow.onclick();
  assert.equal(writes,2);
  online=false;
  run(`Progress.view(constructionVehicles[0]);
    grade=14;
    const logEntry=newJournal('study1');
    logEntry.data='1.9 2 2.1';
    Progress.saveJournal(logEntry);
    const round=Progress.start('en','工程车','简单句',3,3);
    const q=wordQuestion(constructionVehicles[0]);
    Progress.answer(round,q,'wrong',false);
    Progress.answer(round,q,q.expected,true);`);
  const fireTimer=async()=>{
    const [fn]=timers.keys();
    timers.delete(fn);
    await fn();
  };
  await fireTimer();
  assert.match(dom.syncStatus.textContent,/同步失败/);
  online=true;
  events.online();
  await fireTimer();
  assert.equal(cloud.views['vehicles:Excavator'].count,2);
  assert.equal(cloud.rounds[0].answers[0].fixed,true);
  assert.equal(cloud.version,2);
  assert.equal(cloud.journals[0].grade,14);
  assert.equal(cloud.journals[0].data,'1.9 2 2.1');
  assert.equal(JSON.parse(file).rounds[0].answers[0].tries,2);
  privateRepo=false;
  run('Progress.view(constructionVehicles[0])');
  await fireTimer();
  assert.equal(writes,3);
  assert.match(dom.syncStatus.textContent,/同步失败/);
  await dom.disconnect.onclick();
  assert.equal(token,null);
  const restored=setup(new Map(),env);
  await restored('Backup.init()');
  assert.equal(restored('Progress.rounds()[0].answers[0].tries'),2);
  assert.equal(restored('Progress.views()["vehicles:Excavator"].count'),3);
  assert.equal(restored('Progress.journals()[0].data'),'1.9 2 2.1');
});

test('all fifteen grades can build a daily set, exercises and valid report history',()=>{
  const run=setup();
  run(`const sessions=[];
    runPractice=(title,mode,qs,back)=>{
      if(!qs.length||!back) throw Error('empty '+title);
      const r=Progress.start(qs[0].subject,title,mode,qs.length,grade);
      for(const q of qs){
        const labels=q.options.map(o=>o.label);
        if(q.expected!==labels[0]||new Set(labels).size!==labels.length||!q.audio.length) throw Error(q.label);
        Progress.answer(r,q,q.expected,true);
      }
      sessions.push(r);
    }`);
  for(let i=0;i<15;i++){
    run(`grade=${i};
      for(const key of ['level'+grade,'zh'+grade,'animals','cars','construction']) quiz(key);
      for(const s of ['zh','robot','math']) challenge(s);
      mathPractice('all');
      if(grade>=3) for(const section of Object.keys(readers)) reader(section);
    `);
    assert.equal(run('Progress.validate(Progress.snapshot()).rounds.length'),run('sessions.length'));
    assert.equal(run('new Set(mathSkills[grade]).size'),3);
  }
  assert.equal(run('Progress.rounds().at(-1).grade'),14);
  assert.throws(()=>run('const invalid=Progress.snapshot();invalid.rounds[0].grade=15;Progress.restore(invalid)'));
  assert.equal(run('grade=1;atLevel(topics.level14.words[0])'),false);
  assert.equal(run('grade=12;atLevel(topics.level11.words[0])'),true);
});

test('48 activities, 6 projects and 56 grade-specific investigations are complete and reachable',()=>{
  const run=setup();
  assert.equal(run('labList.length'),48);
  assert.equal(run('projects.length'),6);
  assert.ok(run(`labList.every(t=>t.steps.length===3&&t.options.length===2&&t.materials&&t.why&&t.next&&t.english&&labGroups[t.group][2])`));
  assert.ok(run(`projects.every(([,name,a,b],i)=>labs[a]&&labs[b]&&labs['make'+(i+1)].name===name)`));
  assert.ok(run('Object.keys(studies).every(k=>labList.filter(t=>t.group===k).length===6)'));
  assert.equal(run('research().length'),0);
  assert.equal(run('nextLab().id'),'motion1');
  assert.equal(run(`new Set(grades.slice(8).flatMap((_,i)=>{
    grade=i+8;
    return research().filter(t=>t.context&&t.why&&t.steps.length===3).map(t=>t.title);
  })).size`),56);
  assert.equal(run('nextLab().id'),'study1');
  assert.equal(run('analysisOf("1.9 2 2.1\\n0 3 9 12\\nnotes")'),'第 1 组 · 平均 2 · 中位数 2 · 极差 0.2 ｜ 第 2 组 · 平均 6 · 中位数 6 · 极差 12');
  assert.ok(!run('fieldBanner().includes("undefined")'));
});

test('unscored observations survive reload, merge, export, invalid import and grade changes',()=>{
  const store=new Map(),run=setup(store);
  const old=run('JSON.stringify(Progress.snapshot())');
  const draft=run(`const j=newJournal('motion1');
    j.step=1;j.guess='🧶 地毯';Progress.saveJournal(j);
    JSON.stringify(Progress.snapshot())`);
  assert.equal(setup(store)('draftFor("motion1").step'),1);
  const final=run(`j.step=3;j.done=Date.now();j.result='🟫 地板';j.source='child';j.skills[1]=2;
    j.tracks=[6,2];j.pixels='1'.repeat(64);j.notes='& <test>';Progress.saveJournal(j);
    JSON.stringify(Progress.snapshot())`);
  const other=setup();
  other(`grade=14;Progress.saveJournal(newJournal('study2'));
    Progress.restore(${final});Progress.restore(${old});Progress.restore(${draft});Progress.restore(${final});`);
  assert.equal(other('Progress.journals().length'),2);
  assert.equal(other('nextLab().id'),'study2');
  assert.equal(other('grade=1;inGrade()[0].result'),'🟫 地板');
  assert.equal(other('inGrade()[0].notes'),'& <test>');
  assert.equal(other('inGrade()[0].tracks[1]'),2);
  assert.equal(other('draftFor("motion1")'),undefined);
  assert.equal(other('Progress.rounds().length'),0);
  assert.match(other('fieldReport("1")'),/独立完成/);
  assert.doesNotMatch(other('fieldReport("14")'),/独立完成/);
  for(const change of [{grade:15},{tracks:[1,55]},{skills:[4]},{pixels:'<img>'},{id:'" bad'}]){
    const broken=JSON.parse(final);
    Object.assign(broken.journals[0],change);
    assert.throws(()=>other('Progress.restore('+JSON.stringify(broken)+')'));
  }
  assert.equal(other('Progress.journals().length'),2);
});

test('all three preschool routes have distinct activities, stable IDs and usable picture choices',()=>{
  const run=setup();
  const courses=run('Preschool.courses');
  assert.equal(courses.length,3);
  const stages=new Set(),notebooks=new Set();
  for(const [g,subjects] of courses.entries()){
    assert.deepEqual(Object.keys(subjects),['zh','en','math','robot','science','create']);
    for(const [s,levels] of Object.entries(subjects)){
      assert.ok(levels.length>=12);
      for(const [i,l] of levels.entries()){
        const key=[g,s,l.id].join('/');
        assert.ok(!stages.has(key),key);
        stages.add(key);
        assert.equal(l.index,i);
        assert.ok(l.icon&&l.title&&l.tasks.length&&l.tasks.length<=5,key);
        assert.equal(new Set(l.tasks.map(t=>t.key)).size,l.tasks.length,key);
        for(const t of l.tasks){
          assert.ok(t.label&&!JSON.stringify(t).includes('undefined'),key);
          if(l.journal){
            assert.ok(!notebooks.has(l.journal)&&run(`labs['${l.journal}'].stop.g`)===g,key);
            notebooks.add(l.journal);
            if(s==='create') assert.equal(t.palette.length,12);
            else{
              assert.equal(t.trials.length,g===2?2:1);
              for(const trial of t.trials){
                assert.equal(new Set(trial.options).size,2,t.label);
                assert.ok(trial.options[trial.result]);
              }
            }
            continue;
          }
          assert.ok(t.audio.every(line=>typeof line==='string'&&line.length),key);
          if(t.kind==='choose'){
            assert.equal(t.expected,t.options[0].label);
            assert.ok(t.options.length>=2,t.label);
            const pictures=t.options.map(o=>o.art||o.face);
            assert.equal(new Set(pictures).size,t.options.length,t.label);
          }else if(t.kind==='order'){
            const choices=t.spare?[...t.tiles,t.spare]:t.tiles;
            assert.equal(new Set(choices.map(o=>o.art||o.face)).size,choices.length,t.label);
          }else if(t.kind==='tray'){
            assert.ok(+t.expected>=0&&+t.expected<=10);
            if(t.share) assert.equal(+t.expected*2,t.start);
          }else assert.equal(t.kind,'bot');
        }
      }
    }
  }
  assert.equal(run('topics.zh0.words.length'),40);
  assert.ok(run(`[0,1,2].every(g=>topics['zh'+g].words.every(w=>w.py&&byKey.get(w.key)===w))`));
  assert.ok(run('Preschool.courses[1].zh.some(l=>l.tasks[0].reading)&&Preschool.courses[1].zh.some(l=>l.code==="bare"&&!l.tasks[0].reading)'));
  assert.ok(!courses[0].zh.some(l=>l.code==='poem')&&courses[2].zh.some(l=>l.code==='poem'));
  assert.ok(courses[1].en.some(l=>l.tasks[0].tiles?.length===2));
  assert.ok(courses[2].en.some(l=>l.tasks[0].tiles?.length===3));
  assert.ok(courses[2].math.some(l=>l.code==='ten'));
});

test('every preschool robot route reaches the star with its battery and never crosses a wall',()=>{
  const run=setup();
  assert.equal(run(`Preschool.courses.flatMap(c=>c.robot).filter(l=>{
    const q=l.tasks[0];
    const moves=[...q.path];
    let pos=0,charged=false;
    for(const d of moves){
      pos=Preschool.step(pos,d,q.size);
      if(pos===-1||q.walls.includes(pos)) return false;
      if(pos===q.via) charged=true;
    }
    return moves.length<=12&&pos>0&&pos===q.route.at(-1)&&(!q.via||charged);
  }).length`),60);
});

test('a missed last question resumes after reload and a correction earns progress without rewriting accuracy',()=>{
  const store=new Map(),run=setup(store);
  run(`const level=Preschool.courses[1].zh[0];
    const r={...Progress.start('zh',level.title,'闯关 1',level.tasks.length,1),trail:level.id};
    for(const t of level.tasks.slice(0,-1)) Progress.answer(r,t,t.expected,true);
    Progress.answer(r,level.tasks.at(-1),'错了',false);`);
  const again=setup(store);
  assert.equal(again('Trail.state(1,"zh").count'),0);
  assert.equal(again('Trail.state(1,"zh").drafts.size'),1);
  again(`const l=Preschool.courses[1].zh[0], old=Trail.state(1,'zh').drafts.get(l.id);
    Progress.answer(old,l.tasks.at(-1),l.tasks.at(-1).expected,true);`);
  const other=setup();
  other('Progress.restore('+again('JSON.stringify(Progress.validate(Progress.snapshot()))')+')');
  assert.equal(other('Trail.state(1,"zh").count'),1);
  assert.equal(other('Trail.state(1,"zh").next.index'),1);
  assert.equal(other('Trail.state(2,"zh").count'),0);
  assert.equal(other('Trail.state(1,"en").count'),0);
  assert.equal(other('Progress.rounds()[0].answers.at(-1).ok'),false);
  assert.equal(other('Progress.rounds()[0].answers.at(-1).fixed'),true);
  assert.match(other('const worlds={zh:"中文"};Trail.report("1",Progress.rounds(),"zh")'),/可再练/);
});

test('simulations and stamp art restore through the family JSON without entering scored exercises',()=>{
  const run=setup();
  const exportJSON=run(`grade=2;
    const art=Preschool.courses[2].create.at(-1), experiment=Preschool.courses[2].science[0];
    const j=newJournal(art.journal);
    j.data='0:0,1:1';j.step=3;j.done=Date.now();Progress.saveJournal(j);
    const sim=newJournal(experiment.journal);
    sim.guess='浮';sim.result='水果浮起来';sim.step=2;Progress.saveJournal(sim);
    JSON.stringify(Progress.validate(Progress.snapshot()))`);
  const other=setup();
  other('grade=2;Progress.restore('+exportJSON+');');
  assert.equal(other('Trail.state(2,"create").count'),1);
  assert.equal(other('Trail.state(2,"science").drafts.size'),1);
  assert.equal(other('Trail.state(1,"create").count'),0);
  assert.equal(other('Progress.rounds().length'),0);
  assert.equal(other('nextLab().id'),'motion1');
  const preview=other(`const art=Preschool.courses[2].create.at(-1);
    Workshop.preview(art,Progress.journals().find(j=>j.task===art.journal))`);
  assert.equal((preview.match(/🔴/g)||[]).length,2);
  assert.doesNotMatch(other(`Workshop.preview(art,{data:'<script>,2:52,0:0'})`),/<script>/);
});

test('whole listening decks cover every item once, with separate short spot checks',()=>{
  const run=setup();
  run(`const worlds={zh:'中文',en:'英语'},subjects=worlds;
    let capture;
    runPractice=(title,mode,qs,back,deck)=>capture={mode,qs,back,deck};`);
  assert.ok(run(`[0,1,2,3,8,14].every(g=>{
    grade=g;
    for(const topic of ['animals','construction','cars','level'+g,'zh'+g]){
      quiz(topic);
      const keys=new Set(capture.qs.map(t=>t.key));
      if(keys.size!==topics[topic].words.length||keys.size!==capture.qs.length||
        topics[topic].words.some(w=>!keys.has(w.key))) return false;
      quiz(topic,'spot');
      if(capture.qs.length!==(g<3?3:5)||capture.deck) return false;
    }
    if(g<3) for(const lang of ['zh','en']){
      quiz('garden-'+lang);
      if(capture.qs.length!==preschoolWords(lang).length||capture.qs.length<40||capture.back!==lang) return false;
    }
    return true;
  })`));
});

test('ordered decks survive JSON merge and resume before the first uncorrected answer',()=>{
  const run=setup();
  const payload=run(`const pool=collection('cars','street').words;
    const r=Progress.start('en','常见车型','听音选图',pool.length,grade);
    r.deck={scope:'cars/street/listen',keys:pool.map(v=>v.key).reverse()};
    for(const key of r.deck.keys.slice(0,-1)){
      const q=wordQuestion(byKey.get(key));Progress.answer(r,q,q.expected,true);
    }
    const last=wordQuestion(byKey.get(r.deck.keys.at(-1)));
    Progress.answer(r,last,'答错了',false);
    JSON.stringify(Progress.validate(Progress.snapshot()));`);
  const other=setup();
  other(`Progress.restore(${payload});
    const pool=collection('cars','street').words;
    const resume=()=>listeningDeck('cars','street',pool);
    const {round,words}=resume();`);
  assert.equal(other('round.id'),run('r.id'));
  assert.equal(other('words.map(w=>w.key).join()'),run('r.deck.keys.join()'));
  assert.equal(other("listeningDeck('cars','street',pool,true).round"),undefined);
  assert.equal(other("grade=0;resume().round"),undefined);
  const invalid=JSON.parse(payload);
  invalid.rounds[0].deck.keys.fill('bad');
  assert.throws(()=>other('Progress.restore('+JSON.stringify(invalid)+')'));
  assert.equal(other(`grade=1;
    const last=wordQuestion(words.at(-1));
    Progress.answer(round,last,last.expected,true);
    resume().round`),undefined);
  assert.equal(other('Progress.rounds()[0].answers.at(-1).fixed'),true);
});

test('new vocabulary has picture, usage and grade-level clues, all science trials explain the outcome',()=>{
  const run=setup();
  assert.ok(run(`['cars','construction','animals','vehicles','level0','level3','fruits','body'].every(topic=>
    topics[topic].words.every(w=>{
      const info=Dictionary.info(w);
      return info?.length===3&&info.every(line=>line&&!line.includes('undefined'));
    }))`));
  assert.ok(run(`Preschool.courses.every(c=>c.science.every(l=>{
    const t=l.tasks[0];
    return t.trials.every(v=>v.why.length>18)&&Learn.panel(t.group,t.trials).includes('是什么');
  })&&c.math.every(l=>!!Learn.rule(l))&&c.robot.every(l=>!!Learn.rule(l)))`));
  assert.match(run('Learn.reason("water",4,0)'),/冰.*水轻/);
  assert.match(run('Learn.reason("water",3,1)'),/托.*不够/);
  assert.match(run('Learn.road'),/松软.*压实.*硬路/);
  assert.equal(run("byKey.get('vehicles:Tractor')===topics.construction.words.find(w=>w.id==='tractor')"),true);
});

test('answer auto-advance fires once and is cancelled when a child leaves',()=>{
  let ticket=0;
  const timers=new Map(),app={addEventListener(){},querySelector:()=>({textContent:''}),querySelectorAll:()=>[]};
  const run=setup(new Map(),{
    setTimeout(fn,ms){timers.set(++ticket,{fn,ms});return ticket;},
    clearTimeout(id){timers.delete(id);},location:{hash:''},
    window:{addEventListener(){},scrollTo(){}},
    document:{body:{dataset:{}},querySelector:()=>app,getElementById:()=>({})}
  },true);
  run(`let advanced=0;
    const btn={isConnected:true};
    const schedule=()=>afterCorrect(btn,()=>advanced++,'答对啦！');
    schedule()`);
  const findNext=()=>[...timers.values()].find(t=>t.ms<=1000)?.fn;
  const manual=findNext();
  run('btn.onclick()');
  manual();
  assert.equal(run('advanced'),1);
  run('schedule()');
  const stale=findNext();
  run('route()');
  stale();
  assert.equal(run('advanced'),1);
  run('schedule()');
  findNext()();
  assert.equal(run('advanced'),2);
});

test('all three picture books lead to reachable activities for every preschool grade',()=>{
  const run=setup();
  for(const g of [0,1,2]){
    run('grade='+g);
    const routes=run('Adventure.state(grade).routes');
    assert.deepEqual(Array.from(routes,r=>r.id),['rescue','garage','zoo']);
    for(const {id,stops} of routes){
      const b=run('Adventure.books.'+id);
      assert.equal(stops.length,6);
      assert.equal(b.pages.length,4);
      assert.equal(b.read.length,b.pages.length);
      assert.equal(new Set(b.pages.map((_,n)=>run(`StoryArt.scene('${id}',${n})`))).size,4);
      assert.equal(b.words.length,4);
      assert.ok(run(`Adventure.books.${id}.words.every(e=>topics['${id==='zoo'?'animals':'vehicles'}'].words.some(w=>w.e===e))`));
      for(const {s} of stops){
        const {url,label}=run(`Adventure.practice('${id}','${s}',grade)`);
        assert.ok(label);
        const [page,key,stop]=url.split('/');
        if(page==='#play'){
          assert.equal(key,s);
          assert.ok(run(`Preschool.courses[grade].${key}.some(l=>l.id==='${stop}')`),url);
        }else assert.ok(page==='#lab'&&run(`labs['${key}'].steps.length===3`),url);
      }
      const goal=run(`Adventure.mathGoal(Adventure.books.${id},grade)`);
      assert.ok(goal.left>0&&goal.left<goal.total&&goal.total<=10);
      assert.ok(!goal.ask.includes('undefined'));
      const q=run(`Adventure.robotTask('${id}',grade)`);
      assert.equal(q.route.length,q.path.length+1);
      assert.ok(q.route.every(v=>v>=0&&v<q.size**2&&!q.walls.includes(v)));
      if(g===2) assert.ok(q.route.includes(q.via));
    }
  }
});

test('independent word mastery keeps hinted answers and different prompts separate',()=>{
  const store=new Map(),run=setup(store);
  run(`let now=Date.now();Date.now=()=>++now;
    const levels=Preschool.courses[grade].zh;
    const visual=levels.find(l=>l.code==='word0x'),bare=levels.find(l=>l.code==='bare');
    const responses=[visual,visual,bare].map((l,i)=>{
      const q={...l.tasks[0],skill:Trail.skillFor(l)},round=Progress.start('zh',l.title,'闯关',1,grade);
      Progress.answer(round,q,q.expected,true,i===2);
      return round.answers[0];
    });
    responses[0].at-=86400000;`);
  assert.equal(run('new Set(responses.map(a=>a.key)).size'),1);
  assert.equal(run('Progress.bySkill(responses).size'),2);
  assert.equal(run('Progress.status(responses)'),'待复习');
  assert.equal(run('percent(responses)'),67);
  assert.equal(run('Progress.status(responses.map(a=>({...a,hinted:false})))'),'练习中');
  assert.equal(run("Progress.status([{ok:false,at:1},...responses.slice(0,2),responses[1]])"),'已掌握');
  const reload=setup(store);
  assert.equal(reload('Progress.validate(Progress.snapshot()).rounds.filter(r=>r.answers[0].hinted).length'),1);
  assert.equal(reload('reviewWords()[0].key'),run('responses[0].key'));
  assert.throws(()=>reload("const d=Progress.snapshot();d.rounds[0].answers[0].hinted='no';Progress.validate(d)"));
});

test('adventure recommendations only follow completed attempts in that skill and grade',()=>{
  const run=setup();
  run(`const runs=[],level=()=>Adventure.tier(grade,'math',runs);
    const add=(s,level,ok,hinted=false,fixed=false)=>runs.push({updated:runs.length,grade,story:'garage',
      tier:level,total:1,subject:s,answers:[{ok,hinted,fixed}]});`);
  assert.equal(run('level()'),1);
  assert.equal(run("add('math',1,true);add('zh',1,true);level()"),1);
  assert.equal(run("add('math',1,true);level()"),2);
  assert.equal(run("add('math',2,false);level()"),2);
  assert.equal(run("add('math',2,false,false,true);level()"),1);
  assert.equal(run("add('math',1,true,true);level()"),0);
  assert.equal(run("add('math',0,true,true);level()"),0);
  assert.equal(run("grade=2;level()"),2);
});

test('adventure drafts, completed steps and artwork survive a family JSON merge without phantom grades',()=>{
  const run=setup();
  const payload=run(`
    const r={...Progress.start('en','工地救援','听指令',2,grade),story:'rescue',tier:1};
    const q=wordQuestion(constructionVehicles[0]);
    Progress.answer(r,q,q.expected,true);
    const art=newJournal('story2');art.data='100400000000005';art.done=Date.now();
    Progress.saveJournal(art);
    const experiment=newJournal('story1');experiment.guess='泥地';experiment.data='0';
    Progress.saveJournal(experiment);
    JSON.stringify(Progress.validate(Progress.snapshot()));`);
  const other=setup();
  other(`const backup=JSON.parse(${JSON.stringify(payload)});
    Progress.restore(backup);Progress.restore(backup);
    const route=()=>Adventure.state(1).routes[0];`);
  assert.equal(other('Progress.rounds().length'),1);
  assert.equal(other('Progress.journals().length'),2);
  assert.equal(other("Adventure.state(0).routes[0].done"),0);
  assert.equal(other('route().done'),1);
  assert.equal(other('route().stops[1].draft.answers.length'),1);
  assert.match(other("Adventure.preview(Progress.journals().find(j=>j.done))"),/🏠/);
  assert.doesNotMatch(other("Adventure.preview({...Progress.journals().find(j=>j.done),data:'<alert>'})"),/<alert>/);
  assert.equal(other("nextLab().id"),'motion1');
  other(`const draft=route().stops[4].draft;
    draft.done=Date.now();Progress.saveJournal(draft);
    const round=route().stops[1].draft;
    const second=wordQuestion(constructionVehicles[1]);
    Progress.answer(round,second,'wrong',false);`);
  assert.equal(other("route().next.s"),'en');
  assert.equal(other("route().done"),2);
  assert.equal(other("Progress.answer(round,second,second.expected,true);route().done"),3);
  assert.equal(other("route().next.s"),'zh');
  assert.equal(other("Trail.state(1,'en').count"),0);
  assert.equal(other("Progress.validate(Progress.snapshot()).rounds.length"),1);
  assert.throws(()=>other("backup.rounds[0].tier=6;Progress.restore(backup)"));
});

test('English missions rotate all four targets and keep targeted retries separate from easier tasks',()=>{
  const run=setup();
  assert.ok(run(`Object.values(Adventure.books).every(b=>[0,1,2].every(g=>{
    const seen=new Set();
    for(let i=0;i<4;i++){
      const {assigned,pool,audio}=Adventure.englishPlan(b,g,(i*(g+1))%4);
      if(pool.length!==g+2||assigned.length!==g+1||!assigned.every(w=>pool.includes(w)&&audio.toLowerCase().includes(w.e.toLowerCase()))) return false;
      assigned.forEach(w=>seen.add(w.key));
    }
    return seen.size===4;
  }))`));
  run(`const rounds=[];
    const trial=(skill,at,hinted)=>rounds.push({grade:1,subject:'en',tier:1,offset:2,story:'garage',
      answers:[{key:'vehicles:Bus',skill,at,ok:true,hinted}]});
    trial('听指令',1,true);trial('听音认图',2,false);`);
  assert.equal(run('Adventure.retries(rounds)[0].url'),'#story/garage/en/retry1-2');
  assert.equal(run("trial('听指令',3,false);Adventure.retries(rounds).length"),0);
});

test('feedback varies without inventing effort and distinguishes retries from assisted success',()=>{
  const run=setup();
  for(const kind of ['correct','match','order','story','math','robot','wrong','support']){
    const lines=run(`Array.from({length:18},()=>Feedback.next('${kind}'))`);
    for(let i=1;i<lines.length;i++) assert.notEqual(lines[i],lines[i-1]);
    for(let i=0;i<lines.length;i+=3) assert.equal(new Set(lines.slice(i,i+3)).size,3);
    assert.ok(lines.every(s=>!/(做到了|聪明|最棒|比别人|认真|努力|一定能)/.test(s)));
  }
  const retry=run(`Feedback.answer({ok:true,row:{ok:false,fixed:true,tries:2},detail:['左边两块，右边三块。']})`);
  assert.match(retry.text,/这次|再试一次/);
  assert.match(retry.text,/左边两块/);
  const assisted=run(`Feedback.answer({ok:true,row:{ok:true,tries:1,hinted:true},detail:['Excavator']})`);
  assert.match(assisted.text,/提示/);
  assert.equal(assisted.lines.at(-1),'Excavator');
  const miss=run(`Feedback.answer({ok:false,row:{tries:3},cue:['左边多了一块，拿回一块试试。'],hasHint:true})`);
  assert.match(miss.text,/左边多了一块/);
  assert.match(miss.text,/小灯泡/);
  assert.doesNotMatch(miss.text,/答对|聪明|做到了/);
  assert.doesNotMatch(run(`Feedback.answer({ok:false,row:{tries:3,hinted:true},cue:['换个方向。'],hasHint:true}).text`),/点小灯泡/);
});

test('quiz feedback preserves first-try history and only schedules advancement after a correct answer',()=>{
  const nodes={},buttons=Array.from({length:2},()=>({classList:{add(){}},disabled:false}));
  const app={querySelectorAll:s=>s==='.choices button'?buttons:[]};
  const run=setup(new Map(),{window:{scrollTo(){}},setTimeout,clearTimeout});
  run(`const voice=[],advances=[];let nows=0;
    const say=(...lines)=>voice.push(lines),header=()=>'',route=()=>{};
    const afterCorrect=(btn,next,...lines)=>advances.push({next,lines});`);
  run('let app,$');
  // Install only DOM surfaces used by runPractice, with ordinary button events.
  nodes.prompt={click(){this.onclick();}};
  const contextDom={app,lookup:id=>nodes[id]??={}};
  // VM functions can be called with plain test DOM objects as arguments.
  run('(dom)=>{app=dom.app;$=dom.lookup;}')(contextDom);
  run(`const q={key:'test:cat',label:'Cat',expected:'Cat',subject:'en',instruction:'找小猫',prompt:'🎧',audio:['Cat'],
    options:[{label:'Cat',html:'🐱'},{label:'Dog',html:'🐶'}]};
    runPractice('小动物','听音选图',[q],'subjects');`);
  buttons[1].onclick();
  assert.equal(run('advances.length'),0);
  assert.match(nodes.feedback.textContent,/题目/);
  assert.equal(run('Progress.rounds()[0].answers[0].ok'),false);
  buttons[0].onclick();
  assert.equal(run('advances.length'),1);
  assert.match(nodes.feedback.textContent,/这次|再试一次/);
  assert.equal(run('Progress.rounds()[0].answers[0].fixed'),true);
  assert.equal(run('Progress.rounds()[0].answers[0].tries'),2);
  buttons[0].onclick();
  assert.equal(run('advances.length'),1);
});

test('long bilingual feedback waits for speech completion, and stale callbacks cannot advance a new page',()=>{
  let ticket=0;
  const timers=new Map(),spoken=[];
  const app={addEventListener(){},querySelector:()=>({textContent:''}),querySelectorAll:()=>[]};
  const synthesis={cancel(){},speak(msg){spoken.push(msg);}};
  const run=setup(new Map(),{
    setTimeout(fn,ms){timers.set(++ticket,{fn,ms});return ticket;},
    clearTimeout(id){timers.delete(id);},location:{hash:''},
    SpeechSynthesisUtterance:function(text){this.text=text;},speechSynthesis:synthesis,
    window:{addEventListener(){},scrollTo(){},speechSynthesis:synthesis,SpeechSynthesisUtterance:true},
    document:{body:{dataset:{}},querySelector:()=>app,getElementById:()=>({})}
  },true);
  run(`let advanced=0;
    const btn={isConnected:true};
    afterCorrect(btn,()=>advanced++,'跟着提示，你找到答案啦！','Concrete mixer');`);
  const fallback=[...timers.values()][0];
  assert.ok(fallback.ms>4500);
  assert.equal(run('advanced'),0);
  spoken[0].onend();
  assert.equal(spoken[1].text,'Concrete mixer');
  assert.equal(run('advanced'),0);
  spoken[1].onend();
  const done=[...timers.values()].find(t=>t.ms<=1000);
  assert.ok(done);
  done.fn();
  fallback.fn();
  assert.equal(run('advanced'),1);
  run(`afterCorrect(btn,()=>advanced++,'这次找到啦！');route();`);
  spoken.at(-1).onend();
  assert.equal(run('advanced'),1);
});
