const mathSkills=[
  ['点数到 5','找相同','比多少'],['点数到 10','找规律','比多少'],['10 以内加法','找规律','10 以内减法'],
  ['两位数加法','两位数减法','比较大小'],['乘法口诀','整除','厘米和米'],
  ['两位数乘一位数','长方形面积','长方形周长'],['小数加法','角度','乘法分配律'],
  ['小数乘法','长方体体积','同分母分数加法']
];
function mathMenu(){
  app.innerHTML=header('数学乐园')+challengeLink('math')+`<section class="feature math">${guide('math')}<div><h2>${grades[grade]}</h2>
    <a class="pill" href="#quiz/math/all">🎯 综合练习</a> <a class="pill" href="#parking">🅿️ 停车场</a></div></section>
    <nav class="topics">${mathSkills[grade].map((s,i)=>`<a href="#quiz/math/${i}"><span class="emoji">${(grade<3?['🍎','🧩','🐣']:['🔢','📐','📏'])[i]}</span>${s}</a>`).join('')}</nav>`;
}
function mathQuestion(skill) {
  const rand=max=>1+Math.floor(Math.random()*max);
  let a=rand(9), b=rand(9), count, prompt, ask='算一算', answer, choices;
  const fruit=pick(['🍎','🍓','🍊','🐟','🐥']);
  switch(skill){
    case '点数到 5': case '点数到 10':
      answer=rand(grade?10:5);
      count=answer;prompt=fruit.repeat(answer);ask='数一数，有几个？';
      choices=[answer,answer===1?2:answer=== (grade?10:5)?answer-1:answer+pick([-1,1])];break;
    case '找相同': case '找规律': {
      const [x,y]=shuffled(['🔴','🟡','🔵','🟢']);
      prompt=grade?x+y+x+y+x+'❓':x;
      ask=grade?'下一个是什么颜色？':'找出一样的颜色';
      choices=grade?[y,x]:[x,y];break;
    }
    case '比多少':
      a=rand(4);ask='哪一组更多？';prompt='👀';choices=[fruit.repeat(a+1),fruit.repeat(a)];break;
    case '10 以内加法': a=rand(5);b=rand(5);prompt=fruit.repeat(a)+' + '+fruit.repeat(b);answer=a+b;break;
    case '10 以内减法': a=rand(10);b=rand(a);prompt=a+' − '+b;answer=a-b;break;
    case '两位数加法': a=rand(39)+10;b=rand(39)+10;prompt=a+' + '+b;answer=a+b;break;
    case '两位数减法': a=rand(40)+51;b=rand(39)+10;prompt=a+' − '+b;answer=a-b;break;
    case '比较大小': a=rand(95);ask='哪个数更大？';prompt='🔢';choices=[a+rand(5),a];break;
    case '两位数乘一位数': a+=10; // Same operation as the times table.
    case '乘法口诀': prompt=a+' × '+b;answer=a*b;break;
    case '整除': prompt=(a*b)+' ÷ '+a;answer=b;break;
    case '厘米和米': prompt=a+' 米 = ? 厘米';answer=a*100;break;
    case '长方形面积': case '长方形周长':
      prompt='长 '+a+'，宽 '+b;ask='求'+skill;answer=skill.endsWith('面积')?a*b:2*(a+b);break;
    case '小数加法':prompt=a/10+' + '+b/10;answer=(a+b)/10;break;
    case '角度': a=pick([30,45,60,90,105,120,135]);prompt=a+'°';ask='这是什么角？';
      answer=a===90?'直角':a>90?'钝角':'锐角';choices=[answer,...['锐角','直角','钝角'].filter(x=>x!==answer)];break;
    case '乘法分配律':prompt=a+' × 99 + '+a;answer=a*100;break;
    case '小数乘法':prompt=a/10+' × '+b/10;answer=(a*b)/100;break;
    case '长方体体积': {const h=rand(7);prompt='长 '+a+'，宽 '+b+'，高 '+h;ask='求长方体体积';answer=a*b*h;break;}
    case '同分母分数加法':a=rand(7);b=rand(7);prompt=a+'/17 + '+b+'/17';choices=[(a+b)+'/17',(a+b)+'/34',(a+b+1)+'/17'];break;
    default:{
      const problem=advancedMath(skill,a,b);
      if(!problem) throw Error('未知数学练习');
      [prompt,answer]=problem;
      choices=[answer,answer+pick([1,2,3]),answer-pick([1,2,3])];
    }
  }
  if(!choices){
    const unit=skill==='小数乘法' ? 0.01 : skill==='小数加法' ? 0.1 : 1;
    choices=[answer,Number((answer+unit).toFixed(2)),Number((answer>=unit?answer-unit:answer+2*unit).toFixed(2))];
  }
  const detail=['比多少','比较大小'].includes(skill)?choices.join(' / '):prompt;
  return {subject:'math',key:'math:'+skill+':'+detail,label:skill+' · '+detail,expected:String(choices[0]),
    prompt, count, fruit, instruction:ask,audio:[ask],options:choices.map(n=>({label:String(n),html:String(n)}))};
}
function mathPractice(mode) {
  const skills=mathSkills[grade], skill=skills[Number(mode)];
  const items=[];
  for(let i=0;i<60 && items.length<3;i++){
    const q=mathQuestion(skill||skills[items.length]);
    if(!items.some(prev=>prev.key===q.key)) items.push(q);
  }
  runPractice(skill||'综合练习','数学',items,'math');
}
const robotParts=[
  ['📷','摄像头','看清前面的路'],['🔋','电池','给机器人供电'],['🛞','轮子','在地面上滚动'],
  ['🦾','机械臂','抓起积木'],['🎤','麦克风','听到你的声音'],['⚙️','电机','带动轮子转动']
];
function robotMenu(){
  app.innerHTML=header('机器人乐园')+challengeLink('robot')+`<section class="feature robot">${guide('robot')}<div><h2>帮我找星星</h2><a href="#maze/0" class="pill">▶ 出发</a></div></section>
    <div class="bar"><h2>认识机器人</h2><a href="#quiz/robot" class="pill">🎯 试一试</a></div>
    <p id="explain" aria-live="polite">点一点，听听它能做什么。</p>
    <div class="topics">${robotParts.map(([icon,name])=>`<button><span class="emoji">${icon}</span>${name}</button>`).join('')}</div>`;
  app.querySelectorAll('.topics button').forEach((el,i)=>el.onclick=()=>{
    const [,part]=robotParts[i], [what,use]=Dictionary.nouns[part];
    $('explain').textContent=part+'是'+what+'。'+use;
    say($('explain').textContent);
  });
}
function robotPractice(){
  const questions=shuffled(robotParts).slice(0,3).map(item=>{
    const [,name,job]=item;
    return {key:'part:'+name,label:job,subject:'robot',expected:name,prompt:'🤖',instruction:'谁能'+job+'？',audio:['谁能'+job+'？'],
      options:[item,...shuffled(robotParts.filter(x=>x!==item)).slice(0,grade<3?1:3)].map(([icon,n])=>({label:n,html:icon+'<small>'+n+'</small>'}))};
  });
  runPractice('认识机器人','功能配对',questions,'robot');
}
function maze(level){
  if(![0,1,2].includes(level)) return robotMenu();
  const size=grade<3?3:grade<6?4:grade<9?5:grade<12?6:7;
  const target=grade===0?[1,2,4][level]:level===0?size-1:level===1?size*2-1:size*size-1;
  const walls=grade===0?[]:level===2?[1,...(size>3?[size*2+1]:[])]:[];
  if(grade>=2 && level===1) walls.push(size-2);
  if(grade>=4 && level===2) walls.push(size*2);
  if(grade>=5 && level===2) walls.push(size*2+2);
  if(grade>=7 && level===2) walls.push(size*2+4);
  if(grade>=9 && level===2) walls.push(size*3+3,size*4+1);
  if(grade>=12 && level===2) walls.push(size*5+4,size*4+5);
  let pos=0, commands=[], timer, running=false, fault=-1;
  const round=Progress.start('robot','找星星','路线挑战',1,grade);
  app.innerHTML=header('找星星','robot',`<b>${level+1} / 3</b>`)+
    `<section class="panel"><p id="hint">先点箭头排好路线，再点出发。</p>
    <div class="maze" style="--size:${size}" id="grid"></div><div id="queue" aria-live="polite"></div>
    <div class="actions" id="moves">${['⬅️','⬆️','⬇️','➡️'].map(d=>`<button class="pill">${d}</button>`).join('')}</div>
    <div class="actions">${grade>=2?'<button class="pill" id="repeat">🔁 重复上一步</button>':''}<button class="pill" id="undo">↶ 撤销</button><button class="primary" id="run">▶ 出发</button>
    <a id="finish" class="primary" href="#${level===2?'robot':'maze/'+(level+1)}" hidden>${level===2?'完成 ⭐':'下一关 ▶'}</a></div></section>`;
  function draw(){
    $('grid').innerHTML=Array.from({length:size*size},(_,i)=>`<span>${i===pos?'🤖':i===target?'⭐':walls.includes(i)?'🌳':''}</span>`).join('');
    $('queue').innerHTML=commands.map((d,i)=>`<button aria-label="删除第${i+1}步" class="command ${fault===i?'fault':''}">${d}</button>`).join('')||'…';
    [...$('queue').children].forEach((button,i)=>button.onclick=()=>{
      if(!running){commands.splice(i,1);fault=-1;pos=0;draw();}
    });
  }
  draw();say($('hint').textContent);
  for(const b of $('moves').children) b.onclick=()=>{
    if(running) return;
    if(commands.length>=16&&fault<0){
      $('hint').textContent='最多 16 步。点一条指令删掉它，再试试。';
      return;
    }
    if(fault>=0) commands[fault]=b.textContent;
    else commands.push(b.textContent);
    fault=-1;pos=0;draw();
  };
  if($('repeat')) $('repeat').onclick=()=>{
    if(!running&&commands.length&&commands.length<16){fault=-1;pos=0;commands.push(commands.at(-1));draw();}
  };
  $('undo').onclick=()=>{if(!running){commands.pop();fault=-1;pos=0;draw();}};
  $('run').onclick=()=>{
    if(!commands.length||running) return;
    running=true;fault=-1;pos=0;draw();
    let step=0;
    timer=setInterval(()=>{
      const d=commands[step++];
      const next=pos+({'⬅️':-1,'➡️':1,'⬆️':-size,'⬇️':size})[d];
      const bad=next<0||next>=size*size||Math.abs(next%size-pos%size)>1||walls.includes(next);
      if(!bad) pos=next;
      draw();
      if(!bad&&pos!==target&&step<commands.length) return;
      clearInterval(timer);
      const ok=pos===target;
      const question={key:'maze:'+grade+':'+level,label:'找星星 · 第'+(level+1)+'关',expected:'到达星星'};
      Progress.answer(round,question,commands.join(''),ok);
      const message=Feedback.answer({ok,kind:'robot',row:round.answers.find(a=>a.key===question.key),
        cue:[bad?'第 '+step+' 步走不通。点方向替换红色指令，或点指令删除。':'还没到，继续加指令。再出发时从起点重放。']});
      $('hint').textContent=message.text;
      say(...message.lines);
      if(ok){
        if($('repeat')) $('repeat').hidden=true;
        $('run').hidden=$('undo').hidden=$('moves').hidden=true;
        $('finish').hidden=false;
      }else{running=false;fault=bad?step-1:-1;draw();}
    },420);
  };
  cleanup=()=>clearInterval(timer);
}
function daily(){
  const day=Math.floor(Date.now()/86400000);
  const en=topics['level'+grade].words, zh=topics['zh'+grade].words;
  const tasks=[['zh','中文',wordQuestion(zh[day%zh.length])],['en','英语',wordQuestion(en[day%en.length])],
    ['math','数学',mathQuestion(mathSkills[grade][day%3])]];
  const completed=Progress.rounds().filter(r=>r.grade===grade && Progress.date(r.start)===Progress.date(Date.now()) &&
    r.answers.every(a=>a.ok||a.fixed));
  const t=nextLab();
  app.innerHTML=header('今日冒险')+(grade<3?Adventure.shelf():'')+fieldBanner()+`<section class="paper"><h2>围绕今天的发现</h2>
    <button class="pill" id="dailyEn">🔊 ${t.english}</button>
    <p>中文 · ${t.next}</p><p>动手记录 · ${labGroups[t.group][3]}</p>
    <a class="pill" href="#create">🛠️ 跨学科项目</a></section><h2>每日练习</h2><div class="topics">${tasks.map(([s,name])=>`<button>${guide(s)}${name} ${completed.some(r=>r.title==='每日'+name)?'⭐':''}</button>`).join('')}
    <a href="#maze/0">${guide('robot')}找星星 ${completed.some(r=>r.title==='找星星')?'⭐':''}</a></div>`;
  $('dailyEn').onclick=()=>say(t.english);
  app.querySelectorAll('.topics button').forEach((b,i)=>b.onclick=()=>runPractice('每日'+tasks[i][1],'今日冒险',[tasks[i][2]],'daily'));
}

// Each activity starts with a shared situation, then three short decisions.
const challenges={
  zh:[
    ['听声音','小猫喵喵叫，小狗汪汪叫。',['谁在喵喵叫？','🐱','🐶'],['谁在汪汪叫？','🐶','🐱'],['小猫在哪里？','🐱','🐟']],
    ['听故事','小兔带着胡萝卜去找小熊。小熊请它吃苹果。',['谁去做客？','🐰','🐻'],['小兔带了什么？','🥕','🍎'],['小熊请客吃什么？','🍎','🍌']],
    ['排顺序','早上小鸭先刷牙，再喝牛奶，最后背上书包。',['最先用什么？','🪥','🎒'],['接着喝什么？','🥛','💧'],['最后背什么？','🎒','🧸']],
    ['读一句话','小雨撑着一把红伞，走过小桥去上学。',['谁撑着伞？','小雨','小桥','妈妈'],['伞是什么颜色？','红色','蓝色','白色'],['她要去哪儿？','学校','公园','商店']],
    ['找出经过','小猫在河边捡到一顶帽子。它看见小狗正着急地找帽子，就跑过去问：“这是你的吗？”小狗点点头。',['这是谁的帽子？','小狗的','小猫的','小兔的'],['“它”指的是谁？','小猫','小狗','帽子'],['小狗为什么着急？','帽子丢了','找不到河','想去游泳']],
    ['理解因果','桥边的木板松了。小林没有直接走上去，而是拦住后面的同学，并告诉了老师。第二天，木板被修好了。',['小林发现了什么？','木板松了','下雨了','桥不见了'],['为什么拦住同学？','提醒大家注意安全','想独自过桥','让大家看风景'],['哪句话能概括故事？','发现危险，及时提醒','排队过桥，欣赏景色','学习修桥，自己动手']],
    ['读懂比喻','雨停了，叶尖上挂着一排小灯笼。风轻轻一吹，灯笼落进水塘，点出一圈圈波纹。',['“小灯笼”指什么？','水珠','叶子','小虫'],['哪处最能说明它落下了？','水面出现波纹','雨停了','挂在叶尖'],['作者主要写了什么？','雨后水珠的变化','制作灯笼的方法','池塘里有鱼']],
    ['证据与推断','班级图书角改成自助借阅后，登记本上每周的借书次数从二十次变成三十五次。小禾说：“看来大家读完的书更多了。”小川翻开登记本，发现上面只有借出日期，没有读完日期。',['可以确定什么？','借书次数增加了','每人读完三十五本','每人都借过书'],['小禾的结论缺少什么？','读完书的记录','图书价格','登记本颜色'],['如何补充证据？','增加阅读完成记录','只数书架数量','改用彩色封面']]
  ],
  math:[
    ['分水果','🍎 🍎 🍌',['苹果有几个？','2','1'],['香蕉有几个？','1','2'],['哪种水果多？','🍎','🍌']],
    ['装车','🚚 🪨🪨🪨 · 🚛 🪨🪨',['左边这一组有几块石头？','3','2'],['右边这一组有几块？','2','3'],['两组一共几块？','5','4']],
    ['分苹果','篮子里有六个苹果。',['拿走两个，还剩几个？','4','3'],['六个苹果分成两份，一份是三个，另一份呢？','3','2'],['原来的六个再放进两个，一共有几个？','8','7']],
    ['公交车','车上有十二人。第一站下去三人，第二站上来五人。',['第一站后有几人？','9','15','8'],['第二站后有几人？','14','10','17'],['比出发时多几人？','2','3','5']],
    ['装箱','每箱装六辆玩具车，装满四箱。',['共有几辆车？','24','10','18'],['每人分三辆，能分给几人？','8','6','4'],['另有十二辆，还需要几箱？','2','3','6']],
    ['小花园','长方形花园长八米，宽五米。',['面积是多少平方米？','40','26','13'],['周长是多少米？','26','40','13'],['留两米宽的门，围栏多长？','24 米','38 米','28 米']],
    ['买文具','一支笔二点五元，一个本子三点八元。',['各买一件花多少元？','6.3','5.3','6.5'],['十元找回多少元？','3.7','4.7','3.3'],['两支笔比一个本子贵多少元？','1.2','1.3','2.5']],
    ['水箱','长方体水箱内部长五分米，宽四分米，高三分米。一立方分米等于一升。',['容量是多少升？','60','20','12'],['水深一点五分米时有多少升？','30','15','45'],['再加十升，水深多少分米？','2','2.5','3']]
  ],
  robot:[
    ['认方向','🤖 ⭐',['星星在机器人的哪边？','➡️','⬅️'],['机器人往哪边走到星星？','➡️','⬆️'],['要原路返回呢？','⬅️','➡️']],
    ['排指令','🤖 ⬜ ⭐',['第一步往哪走？','➡️','⬅️'],['一共走几步？','2','1'],['哪组指令能到星星？','➡️➡️','➡️⬅️']],
    ['找错误','🤖 ⬜ ⬜ ⭐',['先走两步，到了吗？','还没有','到了'],['还差几步？','1','2'],['用什么指令补上？','➡️','⬇️']],
    ['重复动作','机器人每走一步前进一格，目标在右边四格。',['重复哪条指令？','➡️','⬆️','⬇️'],['需要重复几次？','4','3','5'],['重复两次后还差几格？','2','1','3']],
    ['传感器','机器人遇到红灯就停，遇到绿灯就走。',['红灯时做什么？','停','前进','转圈'],['哪种部件可以看灯？','摄像头','轮子','电池'],['红灯变绿后呢？','前进','继续停','倒退']],
    ['条件判断','如果前面有障碍就右转，否则向前一步。右转只改变朝向。',['前面空着时？','前进','右转','倒退'],['面向北，遇到树后面向哪？','东','西','南'],['转完后前面空着，下一次做什么？','向东走','向北走','右转']],
    ['循环路线','机器人重复三次“向右两格，再向下一格”。',['一共向右几格？','6','3','9'],['一共向下几格？','3','6','1'],['共走了几格？','9','6','12']],
    ['变量追踪','开始时能量为七。每走一步消耗二，能量不足二就停止。',['两步后能量为多少？','3','5','1'],['最多能走几步？','3','4','2'],['停止时剩余多少能量？','1','0','2']]
  ]
};
function challengeLink(subject){
  return `<div class="level-bar"><span>${grades[grade]} · 情境练习</span><a class="pill" href="#challenge/${subject}">💡 ${challenges[subject][grade][0]}</a></div>`;
}
function challenge(subject){
  if(!Object.hasOwn(challenges,subject)) return home();
  const [title,story,...rows]=challenges[subject][grade];
  const qs=rows.map(([ask,...choices],i)=>({subject,key:'activity:'+subject+':'+grade+':'+i,label:ask,
    expected:choices[0],instruction:ask,prompt:story,audio:[story,ask],
    options:choices.map(label=>({label,html:label}))}));
  runPractice(title,'情境练习',qs,subject);
}
