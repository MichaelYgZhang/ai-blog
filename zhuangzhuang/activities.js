const mathSkills=[
  ['点数到 5','找相同','比多少'],['点数到 10','找规律','比多少'],['10 以内加法','找规律','10 以内减法'],
  ['两位数加法','两位数减法','比较大小'],['乘法口诀','整除','厘米和米'],
  ['两位数乘一位数','长方形面积','长方形周长'],['小数加法','角度','乘法分配律'],
  ['小数乘法','长方体体积','同分母分数加法']
];
function mathMenu(){
  app.innerHTML=header('数学乐园')+`<section class="feature math">${guide('math')}<div><h2>${grades[grade]}</h2>
    <a class="pill" href="#quiz/math/all">🎯 综合练习</a></div></section>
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
  app.innerHTML=header('机器人乐园')+`<section class="feature robot">${guide('robot')}<div><h2>帮我找星星</h2><a href="#maze/0" class="pill">▶ 出发</a></div></section>
    <div class="bar"><h2>认识机器人</h2><a href="#quiz/robot" class="pill">🎯 试一试</a></div>
    <p id="explain" aria-live="polite">点一点，听听它能做什么。</p>
    <div class="topics">${robotParts.map(([icon,name])=>`<button><span class="emoji">${icon}</span>${name}</button>`).join('')}</div>`;
  app.querySelectorAll('.topics button').forEach((el,i)=>el.onclick=()=>{
    const [,part,job]=robotParts[i]; $('explain').textContent=part+'能'+job+'。';say($('explain').textContent);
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
  const size=grade<3?3:grade<6?4:5;
  const target=grade===0?[1,2,4][level]:level===0?size-1:level===1?size*2-1:size*size-1;
  const walls=grade===0?[]:level===2?[1,...(size>3?[size*2+1]:[])]:[];
  if(grade>=2 && level===1) walls.push(size-2);
  if(grade>=4 && level===2) walls.push(size*2);
  if(grade>=5 && level===2) walls.push(size*2+2);
  if(grade>=7 && level===2) walls.push(size*2+4);
  let pos=0, commands=[], timer, running=false;
  const round=Progress.start('robot','找星星','路线挑战',1,grade);
  app.innerHTML=header('找星星','robot',`<b>${level+1} / 3</b>`)+
    `<section class="panel"><p id="hint">先点箭头排好路线，再点出发。</p>
    <div class="maze" style="--size:${size}" id="grid"></div><div id="queue" aria-live="polite"></div>
    <div class="actions" id="moves">${['⬅️','⬆️','⬇️','➡️'].map(d=>`<button class="pill">${d}</button>`).join('')}</div>
    <div class="actions">${grade>=2?'<button class="pill" id="repeat">🔁 重复上一步</button>':''}<button class="pill" id="undo">↶ 撤销</button><button class="primary" id="run">▶ 出发</button>
    <a id="finish" class="primary" href="#${level===2?'robot':'maze/'+(level+1)}" hidden>${level===2?'完成 ⭐':'下一关 ▶'}</a></div></section>`;
  function draw(){
    $('grid').innerHTML=Array.from({length:size*size},(_,i)=>`<span>${i===pos?'🤖':i===target?'⭐':walls.includes(i)?'🌳':''}</span>`).join('');
    $('queue').textContent=commands.join(' ')||'…';
  }
  draw();say($('hint').textContent);
  for(const b of $('moves').children) b.onclick=()=>{
    if(running||commands.length>=16) return;
    commands.push(b.textContent);draw();
  };
  if($('repeat')) $('repeat').onclick=()=>{
    if(!running&&commands.length&&commands.length<16){commands.push(commands.at(-1));draw();}
  };
  $('undo').onclick=()=>{if(!running){commands.pop();draw();}};
  $('run').onclick=()=>{
    if(!commands.length||running) return;
    running=true;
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
      Progress.answer(round,{key:'maze:'+grade+':'+level,label:'找星星 · 第'+(level+1)+'关',expected:'到达星星'},commands.join(''),ok);
      $('hint').textContent=ok?'找到星星啦！':'从起点再试一次吧！';
      say($('hint').textContent);
      if(ok){
        if($('repeat')) $('repeat').hidden=true;
        $('run').hidden=$('undo').hidden=$('moves').hidden=true;
        $('finish').hidden=false;
      }else{running=false;pos=0;commands=[];draw();}
    },420);
  };
  cleanup=()=>clearInterval(timer);
}
function daily(){
  const day=Math.floor(Date.now()/86400000);
  const en=topics['level'+grade].words, zh=topics['zh'+grade].words;
  const tasks=[['en','英语',wordQuestion(en[day%en.length])],['zh','中文',wordQuestion(zh[day%zh.length])],
    ['math','数学',mathQuestion(mathSkills[grade][day%3])]];
  const completed=Progress.rounds().filter(r=>r.grade===grade && Progress.date(r.start)===Progress.date(Date.now()) &&
    r.answers.every(a=>a.ok||a.fixed));
  app.innerHTML=header('今日冒险')+`<div class="topics">${tasks.map(([s,name])=>`<button>${guide(s)}${name} ${completed.some(r=>r.title==='每日'+name)?'⭐':''}</button>`).join('')}
    <a href="#maze/0">${guide('robot')}找星星 ${completed.some(r=>r.title==='找星星')?'⭐':''}</a></div>`;
  app.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>runPractice('每日'+tasks[i][1],'今日冒险',[tasks[i][2]],'daily'));
}
