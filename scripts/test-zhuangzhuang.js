// Run with node --test scripts/test-zhuangzhuang.js. No browser data is touched.
const {test}=require('node:test');
const assert=require('node:assert/strict');
const vm=require('node:vm');
const fs=require('node:fs');
const path=require('node:path');

function setup(store=new Map()){
  const warning={hidden:true};
  const localStorage={
    get length(){return store.size;},
    key:i=>[...store.keys()][i],
    getItem:k=>store.get(k)??null,
    setItem:(k,v)=>store.set(k,v)
  };
  const context=vm.createContext({localStorage,document:{getElementById:()=>warning},warning});
  const run=code=>vm.runInContext(code,context);
  for(const name of ['construction-vehicles','words','progress','art','practice','activities','report']){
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
