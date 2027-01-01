// Run with node --test scripts/test-zhuangzhuang.js. No browser data is touched.
const {test}=require('node:test');
const assert=require('node:assert/strict');
const vm=require('node:vm');
const fs=require('node:fs');
const path=require('node:path');

function setup(store=new Map(),extras={}){
  const warning={hidden:true};
  const localStorage={
    get length(){return store.size;},
    key:i=>[...store.keys()][i],
    getItem:k=>store.get(k)??null,
    setItem:(k,v)=>store.set(k,v)
  };
  const context=vm.createContext({localStorage,document:{getElementById:()=>warning},warning,...extras});
  const run=code=>vm.runInContext(code,context);
  for(const name of ['construction-vehicles','words','progress','sync','levels','art','practice','activities','report']){
    run(fs.readFileSync(path.join(__dirname,'../zhuangzhuang/'+name+'.js'),'utf8'));
  }
  run('let grade=1; const pick=a=>a[0],shuffled=a=>a.slice()');
  return run;
}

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
  assert.equal(run('topics.cars.words.length'),24);
  assert.equal(run('topics.animals.words.length'),66);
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
  assert.equal(run('constructionVehicles.length'),24);
  assert.ok(run('constructionVehicles.every(w=>w.job)'));
  assert.equal(run('new Set([...constructionVehicles,...roadVehicles].map(w=>vehicleArt(w.id))).size'),48);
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
    return captured.back===topic+'/'+group && captured.questions.length===3 &&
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

test('eight levels cover every English word and all three playgrounds',()=>{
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
      new Set([3,4,5,6,7].map(g=>lesson(w,g).line)).size===5
  }))`));
  assert.ok(run(`[readers.en,readers.animals,readers.cars,readers.construction].every(list=>list.length===5 &&
    list.every(([story,...questions])=>story.length>5 && questions.length===3))`));
  assert.ok(run('Object.values(challenges).every(levels=>levels.length===8&&levels.every(row=>row.length===5))'));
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
});
