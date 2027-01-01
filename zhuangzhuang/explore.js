// Shared field notebook for experiments, project work and open-ended creations.
const fieldGoals=[
 ['找一找','指一指你看见了什么，和家人轮流试。'],
 ['猜一猜','先猜一猜。试完用手指给家长看，哪里变了？'],
 ['排顺序','把刚才的过程分成先、再、最后三步。'],
 ['比较','说出两种情况的一处相同和一处不同。'],
 ['记录','用图画或符号记两次观察，给它们起名字。'],
 ['公平比较','找出一个要改变的条件，其他条件尽量保持一致。'],
 ['重复观察','做三次或找三个例子。结果完全一样吗？'],
 ['寻找证据','列出一条发现和两条支持它的观察，指出不确定的地方。'],
 ['整理数据','把两组记录整理成表，注明单位。用极差描述变化范围。'],
 ['变量与对照','写出改变的因素、观察指标和两个控制条件。如何排除其他因素？'],
 ['图表与趋势','设计横纵轴和单位。重复观察，用数据解释趋势和偏离趋势的点。'],
 ['检验假设','先写一个可检验的预测，说明哪一种结果会推翻它。比较预测和数据。'],
 ['定量模型','定义两个量，画图或提出一个数学关系。用新样本检查预测误差。'],
 ['误差与偏差','区分随机波动与系统偏差。改变一种测量方法复核，解释差异。'],
 ['论证与决策','比较两种竞争解释，列出证据和反例。界定结论范围，设计一次能区分它们的检验。']
];
const extension={
  motion:'测量从同一高度释放后，车在两种路面的滑行距离。若离坡速度相同且匀减速，用 v² = 2ad 估计两种减速度大小之比，检查假设。',
  water:'固定水量，比较两只直壁杯的底面积与水高。用体积 V = S × h 预测第三个杯子的水位，讨论杯壁倾斜的影响。',
  life:'用两组照片估计叶片覆盖率。比较随机取框和只看画面中心的结果，讨论视角偏差。',
  earth:'用两周的逐日降水记录比较均值和中位数。去掉雨量最大的一天，结论会变吗？',
  light:'固定光源到墙的距离，在三个位置量影宽。用相似三角形预测第四处，讨论光源大小的影响。',
  build:'比较两种相同用纸量的纸桥。用承重量与用纸量之比评价效率，解释桥面宽度造成的限制。',
  space:'用两个轨道半径作模型。若公转周期的平方与半径的立方成正比，半径变为四倍时，周期怎样变？',
  machine:'画出简化杠杆。用力与力臂的乘积预测平衡条件，解释支点摩擦和杆重造成的偏差。',
  make:'写出受众、限制条件与两个可检验的目标。收集两次试用意见，说明修改带来的取舍。'
};
const skills=['主动提问','观察差异','提出预测','动手实践','解释原因','提出新办法','表达发现','再次尝试'];
const stages=['暂未观察','在帮助下完成','独立完成','主动探索和解释'];
const origins={shared:'一起选的',child:'孩子自选',parent:'家长安排'};
const labList=Object.values(labs).filter(t=>t.group!=='make'&&!t.problems);
const research=()=>grade<8?[]:Object.values(labs).filter(t=>t.problems).map(t=>taskFor(t.id,grade));
const available=j=>Object.hasOwn(labs,j.task)&&(!labs[j.task].stop||labs[j.task].stop.g===j.grade)&&(!labs[j.task].problems||j.grade>=8);
const inGrade=()=>Progress.journals().filter(j=>j.grade===grade&&available(j));
const draftFor=id=>inGrade().reverse().find(j=>j.task===id&&!j.done);
function nextLab(){
  const history=inGrade().filter(j=>!labs[j.task].story&&!labs[j.task].stop&&labs[j.task].group!=='make').reverse();
  const ongoing=history.find(j=>!j.done);
  if(ongoing) return taskFor(ongoing.task,grade);
  const today=Progress.date(Date.now());
  const done=history.find(j=>Progress.date(j.done)===today);
  if(done) return taskFor(done.task,grade);
  const seen=new Set(history.map(j=>j.task));
  const pool=[...research(),...labList];
  const favorite=history.find(j=>j.source==='child');
  return (favorite&&pool.find(t=>t.group===labs[favorite.task].group&&!seen.has(t.id)))||
    pool.find(t=>!seen.has(t.id))||taskFor(history.at(-1).task,grade);
}
function fieldBanner(){
  const t=nextLab();
  const entry=inGrade().reverse().find(j=>j.task===t.id);
  const complete=entry?.done&&Progress.date(entry.done)===Progress.date(Date.now());
  return `<section class="field-banner">
    <div class="invitation"><div class="eyeline">${complete?'✓ 今日已探索':t.problems?grades[grade]+' · 数据研读':'今日科学任务'} · 约 ${t.mins} 分钟</div>
      <h2>${t.title}</h2><div class="field-actions">
      <a class="primary" href="#${complete?'entry/'+entry.id:'lab/'+t.id}">${complete?'看发现':draftFor(t.id)?'继续探索':'开始探索'} ▶</a>
      <button class="listen-field" aria-label="听今日问题" id="hearToday">🔊</button></div></div>
    ${fieldScene(t)}</section>`;
}
function science(group){
  if(!Object.hasOwn(labGroups,group)||group==='make'){
    const done=new Set(inGrade().filter(j=>j.done&&!labs[j.task].story&&!labs[j.task].stop&&labs[j.task].group!=='make').map(j=>j.task));
    const pool=[...labList,...research()];
    app.innerHTML=header('科学探索乐园')+fieldBanner()+Learn.questionsPanel()+`<div class="bar"><h2>探索地图 · ${done.size}/${pool.length}</h2><a class="pill" href="#journal">📔 作品屋</a></div>
      <nav class="topics map">${Object.entries(labGroups).filter(([k])=>k!=='make').map(([k,[icon,label]])=>`<a href="#science/${k}">
      <span class="emoji">${icon}</span>${label}<small>${pool.filter(t=>t.group===k&&done.has(t.id)).length} / ${grade>=8?7:6}</small></a>`).join('')}</nav>${projectList()}`;
    return;
  }
  const [icon,title]=labGroups[group];
  app.innerHTML=header(title,'science')+`<div class="level-bar"><span>${icon} ${fieldGoals[grade][0]} · ${fieldGoals[grade][1]}</span></div>
    <nav class="lab-index">${[...research(),...labList].filter(t=>t.group===group).map(t=>`<a href="#lab/${t.id}"><span>${t.icon}</span>
      <strong>${t.problems?'📊 '+t.name+' · ':''}${t.title}<small>${t.mins} 分钟 · ${t.materials}</small></strong>
      <b>${draftFor(t.id)?'继续':inGrade().some(j=>j.task===t.id&&j.done)?'✓':'›'}</b></a>`).join('')}</nav>`;
}
function newJournal(task){
  return {id:'j'+Date.now().toString(36)+Math.random().toString(36).slice(2),task,grade,start:Date.now(),
    step:0,done:0,guess:'',result:'',notes:'',data:'',source:'shared',skills:skills.map(()=>0)};
}
function parentFields(j){
  const options=(items,val)=>Object.entries(items).map(([k,v])=>`<option value="${k}" ${String(val)===k?'selected':''}>${v}</option>`).join('');
  return `<details class="parent"><summary>👨‍👩‍👦 家长观察 · 选填</summary>
    <p>只记今天看到的行为，未观察到的项目留空。预测和表达不计对错。</p>
    <div class="observations"><label>谁选的活动<select id="origin">${options(origins,j.source)}</select></label>
    ${skills.map((s,i)=>`<label>${s}<select data-skill="${i}">${options(stages,j.skills[i])}</select></label>`).join('')}</div></details>`;
}
function bindParent(j,save){
  $('origin').onchange=e=>{j.source=e.target.value;save();};
  app.querySelectorAll('[data-skill]').forEach(el=>el.onchange=()=>{j.skills[el.dataset.skill]=Number(el.value);save();});
}
function analysisOf(text){
  const rows=text.trim().split(/\n/);
  const output=[];
  for(const line of rows){
    const values=line.trim().split(/[,，、\s]+/);
    if(values.length<2||values.length>100||values.some(s=>!/^[-+]?\d+(\.\d+)?$/.test(s)||Math.abs(Number(s))>1e9)) continue;
    const nums=values.map(Number);
    const mean=nums.reduce((a,b)=>a+b,0)/nums.length;
    const sorted=nums.slice().sort((a,b)=>a-b),mid=Math.floor(nums.length/2);
    const median=(sorted[mid]+sorted[Math.floor((nums.length-1)/2)])/2;
    output.push(`第 ${output.length+1} 组 · 平均 ${+mean.toFixed(3)} · 中位数 ${+median.toFixed(3)} · 极差 ${+(sorted.at(-1)-sorted[0]).toFixed(3)}`);
  }
  return output.join(' ｜ ');
}
const inks=['#fff','#203759','#fc6d61','#ffbe3b','#3bb597','#4e99ee','#9275d3'];
function painting(j,editable=false){
  const pixels=j.pixels||'0'.repeat(64);
  const tag=editable?'button':'i';
  return `<div class="pixels ${editable?'draw':''}" aria-label="像素画">${Array.from(pixels,(c,i)=>`<${tag} aria-label="第${Math.floor(i/8)+1}行第${i%8+1}列" style="background:${inks[c]}"></${tag}>`).join('')}</div>`;
}
function drawing(j,save){
  let color=1;
  const pens=[...$('pens').children];
  pens.forEach((b,i)=>b.onclick=()=>{
    color=i;pens.forEach((p,n)=>p.setAttribute('aria-pressed',i===n));
  });
  app.querySelectorAll('.draw button').forEach((b,i)=>b.onclick=()=>{
    const old=j.pixels||'0'.repeat(64);
    j.pixels=old.slice(0,i)+color+old.slice(i+1);
    b.style.background=inks[color];
    save();
  });
}
function tracks(j,editable=false){
  return `<div class="distances"><b>停车位置 · 一格代表一块积木的长度</b>
    ${(j.tracks||[null,null]).map((value,i)=>{
      const name=['地板','地毯'][i];
      return `<div><span>${name}</span><input type="range" aria-label="${name}行驶距离" min="0" max="10"
        ${editable?'':'disabled'} value="${value??0}"><output>${value===null?'未标记':value+' 格'}</output></div>`;
    }).join('')}</div>`;
}
function labPage(id,resumeId){
  if(!Object.hasOwn(labs,id)) return science();
  if(labs[id].story) return Adventure.open(labs[id].story,labs[id].station);
  if(labs[id].stop) return Trail.play(labs[id].stop.s,labs[id].stop.id);
  if(labs[id].problems&&grade<8) return science(labs[id].group);
  const t=taskFor(id,grade), make=t.group==='make', study=Boolean(t.problems), open=study||make;
  const j=(resumeId?inGrade().find(v=>v.id===resumeId&&!v.done&&v.task===id):draftFor(id))||newJournal(id);
  const back=make?'create':'science/'+t.group;
  const phases=study?['读题','分析','论证','对照']:make?['想法','创作','作品','分享']:['预测','实践','观察','发现'];
  const save=()=>Progress.saveJournal(j);
  const group=labGroups[t.group];
  const [goal,task]=fieldGoals[grade];
  function render(){
    stopVoice();
    const q=j.step;
    const choices=q===0?[...t.options,'🤔 还不知道']:[...t.options,'🟰 差不多','🔎 还没看清','💡 其他发现'];
    const prompts=[study?t.context+t.title:t.title,t.steps.join(' '),study?t.title:make?'画一画你的作品，也可以用文字或口头介绍。':'刚才你看到了什么？'+t.title,t.next];
    const words=t.english.split(/(?<=[.!?])\s+/);
    app.innerHTML=header(group[1],back,`<a class="pill" href="#journal">📔 作品屋</a>`)+
      `<section class="field-book"><nav aria-label="探索步骤" class="steps">${phases.map((s,i)=>`<span ${i===q?'aria-current="step"':''}>${i<q?'✓':i+1} ${s}</span>`).join('')}</nav>
       <div class="experiment"><button class="read-prompt" id="readTask"><span>${t.icon}</span><h2>${t.title} 🔊</h2></button>
       ${study?`<p class="case-context">${t.context}</p>`:''}
       ${q===0?`<p>${grades[grade]} · 约 ${t.mins} 分钟 · ${study?'选择方法':make?'选个想法':'先猜一猜'}</p>
       ${grade<3?'<p>和大人一起，选用适龄材料。</p>':''}
       <div class="field-note">准备好 ${t.materials}</div>
       <div class="actions">${words.map((line,i)=>`<button class="pill" data-line="${i}">🔊 ${line}</button>`).join('')}</div>`:''}
       ${q===1?`<p class="safety">${study?goal:group[2]}${id==='build6'?' 少量水，成人全程伸手可及。':''}</p>
         <p>准备好 ${t.materials}</p>
         <ol>${t.steps.map((s,i)=>study&&i===1?'':`<li><button data-action="${i}">${s} 🔊</button></li>`).join('')}</ol>
         <div class="field-note"><b>${grades[grade]} · ${goal}</b><p>${task} ${grade>=4&&!study?group[3]:''}</p>
         ${grade>=9&&!study?`<p>拓展研究 · ${extension[t.group]}</p>`:''}</div>
         <details><summary>👨‍👩‍👦 家长引导</summary><p>先让孩子自己试，等一等再问“你注意到了什么？” 可以用中文讲、比画或画出来。</p><p>再问问 · ${t.next}</p></details>`:''}
       ${q===2?`<p>${study?'用数据回答问题，标明假设和单位。':make?'把你的想法画出来':'和猜想不一样也没关系，记录实际结果。'}</p>${id==='motion1'?tracks(j,true):''}`:''}
       ${q===0||q===2&&!open?`<div class="lab-options">${choices.map((s,i)=>`<button data-pick="${i}" aria-pressed="${(q?j.result:j.guess)===s}"><span>${s.split(' ')[0]}</span>${s.slice(s.indexOf(' ')+1)}</button>`).join('')}</div>`:''}
       ${q===2?`<details ${make?'open':''}><summary>🎨 画下发现 · 选填</summary><div class="pens" id="pens">
        ${inks.map((color,i)=>`<button style="background:${color}" aria-label="${['橡皮','蓝黑','红色','黄色','绿色','蓝色','紫色'][i]}" aria-pressed="${i===1}">${i?'':'✕'}</button>`).join('')}</div>${painting(j,true)}</details>
        <label>${grade>=8&&!make?'实验数据 · 每组一行，数字以空格分开':'观察记录 · 可以请家长代写'}<textarea id="measure" maxlength="1000" placeholder="${grade>=8&&!make?'例如 12 15 18，下一行输入另一组':'记下看见的变化或作品名称'}">${escapeText(j.data)}</textarea></label>
        <small>笔记和画作会随备份同步，请避开姓名、地址等个人信息。</small>
        <p id="calc" aria-live="polite">${analysisOf(j.data)}</p>`:''}
       ${q===3?`<div class="field-note">${study?'分析方法':make?'我的想法':'我猜'} · ${escapeText(j.guess)} ${!open?'　观察 · '+escapeText(j.result):''}</div>
        ${study?`<p>我的分析 · ${escapeText(j.data)||'口头作答'}</p>`:''}${Learn.whyBox(t.why,study?'参考思路':'为什么？')}<button id="askMore" class="pill">🔊 ${t.next}</button><p>${task}</p>
        <label>${grade>=8?'结论、证据和局限':'我想说 · 可以只讲给家人听'}<textarea id="notes" maxlength="1000" placeholder="选填，请不要填写姓名、地址等个人信息">${escapeText(j.notes)}</textarea></label>
        ${parentFields(j)}`:''}
       <div class="actions">${q?'<button class="pill" id="prevStep">‹ 上一步</button>':''}
       <button class="primary" id="nextStep">${q===3?'收入作品屋 ✓':q===1?(study?'写下推理 ▶':'试过了，记一记 ▶'):phases[q+1]+' ▶'}</button></div>
       <small>选择和填写后自动保存 · ${j.updated?'可在作品屋续做':'随时可暂停'}</small>
       </div></section>`;
    $('readTask').onclick=()=>say(prompts[q],...(q===0||q===2&&!open?choices:[]));
    app.querySelectorAll('[data-line]').forEach(b=>b.onclick=()=>say(words[b.dataset.line]));
    app.querySelectorAll('[data-action]').forEach(b=>b.onclick=()=>say(t.steps[b.dataset.action]));
    const update=()=>$('nextStep').disabled=(q===0&&!j.guess)||(q===2&&!open&&!j.result);
    update();
    const buttons=app.querySelectorAll('[data-pick]');
    buttons.forEach((b,i)=>b.onclick=()=>{
      j[q?'result':'guess']=choices[i];save();say(choices[i]);
      buttons.forEach(el=>el.setAttribute('aria-pressed',el===b));update();
    });
    if(q===2){
      drawing(j,save);
      app.querySelectorAll('.distances input').forEach((slider,i)=>{
        slider.oninput=()=>{
          j.tracks??=[null,null];
          j.tracks[i]=Number(slider.value);
          slider.nextElementSibling.textContent=slider.value+' 格';
          save();
        };
      });
      $('measure').oninput=e=>{j.data=e.target.value;$('calc').textContent=analysisOf(j.data);save();};
    }
    if(q===3){
      $('askMore').onclick=()=>say(t.next);
      $('notes').oninput=e=>{j.notes=e.target.value;save();};
      bindParent(j,save);
    }
    if(q) $('prevStep').onclick=()=>{j.step--;save();render();};
    $('nextStep').onclick=()=>{
      if(q===3){
        j.done=Date.now();save();location.hash='entry/'+j.id;
        return;
      }
      j.step++;save();render();
    };
    window.scrollTo(0,0);
    if(grade<3) say(...(q===1?[group[2],prompts[q]]:q===0||q===2&&!make?[prompts[q],...choices]:[t.why,prompts[q]]));
  }
  render();
}

function notebookItems(list){
  return list.filter(available).sort((a,b)=>b.updated-a.updated);
}
function entryList(list){
  return list.map(j=>{
    const t=taskFor(j.task,j.grade);
    return `<a href="#entry/${j.id}" class="entry-row"><span>${t.icon}</span><strong>${t.title}
      <small>${Progress.date(j.done||j.updated)} · ${grades[j.grade]} · ${origins[j.source]}</small></strong>
      <b>${j.done?'已完成':'待续'} ›</b></a>`;
  }).join('')||'<p>还没有记录。先挑一个想试的问题吧！</p>';
}
function journal(){
  const entries=notebookItems(inGrade());
  app.innerHTML=header('我的作品屋')+`<div class="actions"><a class="primary" href="#science">🔬 科学探索</a><a class="pill" href="#create">🎨 创作与生活</a></div>
    <section class="paper"><h2>继续上次</h2>${entryList(entries.filter(j=>!j.done))}</section>
    <section class="paper"><h2>我的作品</h2>${entryList(entries.filter(j=>j.done))}</section>`;
}
function entry(id){
  const j=notebookItems(Progress.journals()).find(v=>v.id===id);
  if(!j) return journal();
  const t=taskFor(j.task,j.grade), make=t.group==='make';
  app.innerHTML=header('探索手记','journal','<a class="pill" href="#subjects">学科</a>')+`<section class="panel record">
    <h2>${t.icon} ${t.title}</h2><p>${grades[j.grade]} · ${timestamp(j.done||j.updated)} · ${j.done?'已完成':'进行中'}</p>
    <div class="field-note">${(t.stop||t.story)&&!j.guess?(make?'我的画':'模拟实验'):(t.problems?'分析方法':make?'我的想法':'我猜')+' · '+(escapeText(j.guess)||'还没选')}
    ${j.result?'<p>观察 · '+escapeText(j.result)+'</p>':''}</div>${j.tracks?tracks(j):''}
    ${t.problems?`<p>${t.context}</p>${j.done?`<p>参考思路 · ${t.why}</p>`:''}`:''}${j.pixels?painting(j):''}${t.story?Adventure.preview(j):t.stop?Workshop.preview(t.stop,j):`<p>${escapeText(j.data)}</p><p>${analysisOf(j.data)}</p>`}<p>${escapeText(j.notes)}</p>
    ${j.done?`${!t.stop&&!t.problems?Learn.whyBox(t.why,t.story&&make?'故事结局':'为什么'):''}<p>${t.next}</p>${parentFields(j)}<p id="entryState" role="status"></p>`:''}
    <div class="actions"><button class="primary" id="returnTask">${j.done?'再试一次':'继续探索'} ▶</button>
      <a class="pill" href="#${t.story?'story/'+t.story:make?'create':'science/'+t.group}">更多活动</a>
      <a class="pill" href="#create">🛠️ 跨学科项目</a></div></section>`;
  $('returnTask').onclick=()=>{
    selectGradeIndex(j.grade);
    location.hash=t.story?'story/'+t.story+'/'+t.station:t.stop?'play/'+t.stop.s+'/'+t.stop.id:'lab/'+j.task+(j.done?'':'/'+j.id);
  };
  if(j.done) bindParent(j,()=>{Progress.saveJournal(j);$('entryState').textContent='已记录本次观察';});
}
function fieldReport(scope){
  const list=notebookItems(Progress.journals().filter(j=>scope==='all'||String(j.grade)===scope));
  const done=list.filter(j=>j.done).sort((a,b)=>b.done-a.done);
  const week=new Date();week.setHours(0,0,0,0);week.setDate(week.getDate()-6);
  const recent=done.filter(j=>j.done>=week);
  const counts=Object.entries(labGroups).map(([k,[icon,title]])=>{
    const entries=done.filter(j=>labs[j.task].group===k);
    return {icon,title,n:entries.length,own:entries.filter(j=>j.source==='child').length,assigned:entries.filter(j=>j.source==='parent').length};
  }).filter(x=>x.n).sort((a,b)=>b.n-a.n);
  return `<section class="paper growth"><div class="bar"><h2>实践成长</h2><a class="pill" href="#journal">📔 作品屋</a></div>
    <p>按所选阶段统计。实践不计入答题正确率。</p>
    <div class="metrics"><b>完成 ${done.length} 次</b><b>待续 ${list.length-done.length} 次</b><b>近 7 天完成 ${recent.length} 次</b><b>涉及 ${new Set(recent.map(j=>labs[j.task].group)).size} 个主题</b></div>
    ${recent.length?`<p>这周一起回顾 · ${taskFor(recent[0].task,recent[0].grade).next}</p>`:''}
    <details><summary>兴趣地图 · 自选、家长安排、一起选</summary>
    ${counts.map(c=>`<div class="interest"><strong>${c.icon} ${c.title}</strong><meter min="0" max="${counts[0].n}" value="${c.n}"></meter>${c.n} 次（${c.own} / ${c.assigned} / ${c.n-c.own-c.assigned}）</div>`).join('')||'<p>先完成一次实践。次数仅反映活动记录。</p>'}</details>
    <details><summary>家长观察 · 8 项能力</summary>${skills.map((s,i)=>{
      const records=done.filter(j=>j.skills[i]);
      return `<p><b>${s}</b>　${records.length?records.slice(0,3).reverse().map(j=>Progress.date(j.done)+' '+stages[j.skills[i]]).join(' → '):'暂未观察'}</p>`;
    }).join('')}</details>
    <details><summary>全部实践与作品 · ${list.length}</summary>${entryList(list)}</details></section>`;
}
