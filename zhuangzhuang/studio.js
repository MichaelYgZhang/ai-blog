// A project links a pair of investigations to a design brief.
// Progress comes from actual entries in this grade, not from opening a page.
const projects=[
 ['🏙️','小小城市','machine5','earth4','给学校和公园修一条路','🚌 公交优先','🚶 步行优先','画出家、公园和学校。|积木当街区，留出人行道和车道。|同伴扮演行人和司机，轮流试走。','画地图时要选定方向和比例。','哪条路更方便？怎样照顾走得慢的人？','Draw a map of our town.'],
 ['🐼','动物家园','life5','life3','为鸭子设计一个家','🌿 先找食物','💧 先找水源','翻看鸭子生活的照片。|用纸画水面、草地和休息区。|给小鸭规划一条能休息也能觅食的路线。','动物需要与其习性匹配的空间。','游客的路线如何避开休息区？','Where can the duck rest?'],
 ['🏎️','汽车设计师','motion1','machine1','造一辆送货车','📦 多装货','🛞 好转弯','画出车轮、车厢和驾驶室。|把小纸盒放到玩具车上试运货。|让车经过一个弯道，看看货物有没有移动。','评价一个设计要先明确需求。','给你的车起个名字，怎么防止货物滑落？','The truck carries a box.'],
 ['🌉','桥梁工程师','build1','build3','造一座能通车的桥','📐 加斜撑','🧱 加桥墩','用薄书和纸搭一座低桥。|试着让小车通过。|只改一处再试，画下两版设计。','桥面强度与桥下净空都要考虑。','如果下面还有船通过，你会改哪里？','Can a boat pass underneath?'],
 ['🚀','太空任务','space2','space3','设计一张太空旅行图','🌕 先看月亮','🪐 先看行星','用大小纸圆代表天体。|从地球出发画路线，标明返回点。|讲给搭档听，请他指出图上没有体现的距离。','示意图可以突出顺序，大小和距离可能失真。','如果按真实比例表示，哪些部分会看不见？','Plan a trip through space.'],
 ['🌾','我的农场','water5','life2','设计一个节水菜园','🌳 遮阴','💧 改变浇水时间','画出菜地和水源。|画两条浇水路线，数要走多少格。|考虑光照和水分，给搭档介绍方案。','设计需要兼顾植物的需要。','下雨天计划要怎样调整？','Save water in our garden.']
];
const studioTasks=[
 ['🎨','颜色心情画','用颜色讲今天的心情','🌞 暖色','🌊 冷色','选一个今天记得最清楚的瞬间。|用颜色和线条画下感受。|为画起一个名字，说出你这样选色的理由。','同一种颜色可以表达不同的感受。','换个颜色，故事会变吗？','I feel calm.'],
 ['🤝','一起玩','两个人都想玩一辆车怎么办？','⏳ 轮流开车','🛣️ 合作修路','用玩具扮演两个想开车的朋友。|轮流说出感受，先听完再回答。|交换角色，试试另一种约定。','说清需要和听懂对方同样重要。','如果朋友还没有玩够，可以怎么说？','Can we take turns?'],
 ['🧺','整理玩具','怎样更快找到玩具？','🎨 按颜色','🧸 按用途','把几件大玩具摆好。|自己定规则分组，给每组画标记。|请家人按标记找车，再换一种分法。','分类标准和使用目的有关。','一个红色玩具车可以放进几组？','Put the toys away.'],
 ['🗺️','认识世界','怎样给朋友介绍一个新地方？','🗺️ 画地图','📷 讲风景','在地图上挑两个城市。|找出河流、山和道路，画一条路线。|扮演导游，解释为什么这样走。','地图符号可以传递真实地理信息。','如果要跨河，你会去哪里找桥？','Follow the river.'],
 ['📚','看图讲故事','小兔捡到了谁的伞？','🐻 小熊','🐥 小鸡','🐰 🌧️ 小兔出门，路上开始下雨。|🌂 🐾 它看见一把伞，旁边有脚印。|🏠 💬 它敲开一扇门。你来编结尾，再按顺序讲一遍。','故事里的线索能帮助听者理解结局。','换成失主的视角，再讲一遍好吗？','Whose umbrella is this?'],
 ['🗣️','英语小剧场','小车要开到哪里？','🌳 公园','🏠 家里','轮流点读下面的英语，模仿司机和乘客。|乘客发指令，司机把车开到对应的地方。|换角色，试着换一个地点或颜色。','动作和情境能帮助理解句子。','只听英文，你能把车停在指定位置吗？','Find the red car. Go to the park. Stop! Now drive home.']
];
[...projects.map(([icon,name,a,b,...rest])=>[icon,name,...rest]),...studioTasks].forEach(([icon,name,title,a,b,steps,why,next,english],i)=>{
  const id='make'+(i+1);
  labs[id]={id,icon,name,title,group:'make',mins:15,materials:'纸笔、玩具、身边的搭档',options:[a,b],steps:steps.split('|'),why,next,english};
});
labGroups.make=['🎨','创作与生活','家长陪伴，选用适龄的画笔和大件玩具，在平地完成模型。','先画草图，再试用，请搭档给一条反馈并修改。'];
function studio(){
  app.innerHTML=header('创作与生活')+`<div class="bar"><h2>今天创作什么？</h2><a class="pill" href="#journal">📔 作品屋</a></div>
    <nav class="topics studio">${Object.values(labs).filter(t=>t.group==='make'&&Number(t.id.slice(4))>projects.length)
      .map(t=>`<a href="#lab/${t.id}"><span class="emoji">${t.icon}</span>${t.name}</a>`).join('')}</nav>
    ${projectList()}`;
}
function projectList(){
  const done=new Set(Progress.journals().filter(j=>j.grade===grade&&j.done).map(j=>j.task));
  return `<div class="bar"><h2>🛠️ 跨学科项目</h2></div><div class="project-list">${projects.map(([icon,name,a,b],i)=>{
    const ids=[a,b,'make'+(i+1)];
    return `<details class="paper"><summary><strong>${icon} ${name}</strong>${ids.filter(id=>done.has(id)).length} / 3</summary>
      ${ids.map((id,k)=>`<a class="project-step" href="#lab/${id}">${done.has(id)?'✅':k+1+' ·'} ${labs[id].title} ›</a>`).join('')}</details>`;
  }).join('')}</div>`;
}
function phonics(){
  const pairs=[['B','🐻','bear','ball','car'],['C','🐈','cat','cup','dog'],['F','🐟','fish','frog','bird'],['M','🌙','moon','milk','sun'],['S','☀️','sun','sock','moon'],['T','🐯','tiger','toy','fish']];
  const pictures={ball:'⚽',car:'🚗',cup:'🥤',dog:'🐶',frog:'🐸',bird:'🐦',milk:'🥛',sun:'☀️',sock:'🧦',moon:'🌙',toy:'🧸',fish:'🐟'};
  const qs=shuffled(pairs).slice(0,3).map(([letter,pic,word,a,b])=>({
    key:'sound:'+letter,label:letter+' · '+word,subject:'en',expected:a,instruction:'听一听，哪个词的开头声音一样？',
    prompt:pic+' '+word+' · '+letter,audio:[word,...shuffled([a,b])],options:[a,b].map(label=>({label,html:pictures[label]+' '+label}))
  }));
  runPractice('自然拼读 · 首音','找朋友',qs,'en');
}
function parking(){
  const capacity=grade<2?3:grade<4?5:grade<8?8:10;
  const count=capacity+1+Math.floor(Math.random()*3);
  const parked=new Set();
  app.innerHTML=header('停车场','math','<span></span>')+`<section class="panel">
    <button id="hearParking">🔊 点小车，把车停好</button><p id="parkingCount" aria-live="polite"></p>
    <div class="parking" id="spaces"></div><div class="parking lot" id="cars"></div>
    <p id="parkingHint"></p><button class="primary" id="countQuiz" hidden>数一数 ▶</button></section>`;
  function draw(){
    $('parkingCount').textContent=`${count} 辆车，${capacity} 个车位，停好了 ${parked.size} 辆。`;
    $('spaces').innerHTML=Array.from({length:capacity},(_,i)=>i<parked.size?`<button aria-label="开出第${i+1}辆车">🚗</button>`:'<span>Ｐ</span>').join('');
    $('cars').innerHTML=Array.from({length:count},(_,i)=>parked.has(i)?'':`<button data-car="${i}" aria-label="停入第${i+1}辆车">🚗</button>`).join('');
    const full=parked.size===capacity;
    $('parkingHint').textContent=full?'车位满了。看看外面还有几辆车？':'点停好的车，可以开出来。';
    $('countQuiz').hidden=!full;
    [...$('spaces').querySelectorAll('button')].forEach((b,i)=>b.onclick=()=>{parked.delete([...parked][i]);draw();});
    [...$('cars').children].forEach(b=>b.onclick=()=>{if(!full){parked.add(b.dataset.car);draw();say(parked.size===capacity?'停满啦':String(parked.size));}});
  }
  $('hearParking').onclick=()=>say('点小车，把车停好。',$('parkingCount').textContent,$('parkingHint').textContent);
  draw();$('hearParking').click();
  $('countQuiz').onclick=()=>{
    const n=count-capacity;
    runPractice('停车场','实物操作',[{subject:'math',key:'parking:'+count,label:'还差几个车位',expected:String(n),
      instruction:'还差几个车位？',prompt:'🚗'.repeat(n),audio:['还差几个车位？'],
      options:[n,n+1,n+2].map(v=>({label:String(v),html:String(v)}))}],'math');
  };
}

// A read-aloud for each interest area. Point at a picture, listen, then retell.
const pictureBooks={
 en:['雨天的礼物',['☁️','Clouds','I see clouds.','Dark clouds cover the sun.','乌云来了。'],
   ['🌧️','Rain','It rains.','Rain falls on the garden.','雨落到花园里。'],
   ['🌷','Flower','A flower grows.','A pink flower opens after the rain.','一朵粉色的花开了。']],
 cars:['小车去郊游',['car','Car','A red car.','Our red car is ready to go.','我们坐上了小红车。'],
   ['🛑','Stop','We stop.','We stop at the sign.','看见停车牌，我们停下来。'],
   ['🏞️','Park','Here is the park.','We arrive at the park together.','我们一起到了公园。']],
 animals:['谁住在池塘边',['🐸','Frog','A frog jumps.','A little frog jumps into a pond.','小青蛙跳进池塘。'],
   ['🦆','Duck','A duck swims.','A duck swims past the frog.','小鸭从青蛙身边游过。'],
   ['🐢','Turtle','A turtle rests.','A turtle rests on a rock.','乌龟在石头上休息。']],
 construction:['一起修条路',['excavator','Excavator','It digs.','The excavator digs up soil.','挖掘机挖开泥土。'],
   ['dump','Dump truck','It carries rocks.','The dump truck brings rocks.','翻斗车运来石头。'],
   ['roller','Roller','It rolls.','The roller presses the road flat.','压路机把路压平。']]
};
function pictureBook(section){
  if(!Object.hasOwn(pictureBooks,section)) return home();
  const [title,...pages]=pictureBooks[section];
  const art=p=>/^[a-z]+$/.test(p[0])?vehicleArt(p[0]):`<span class="emoji">${p[0]}</span>`;
  const n=Math.min(grade+1,3);
  let page=0;
  function turn(){
    const line=pages[page],last=page===pages.length-1;
    app.innerHTML=header(title,section,`<b>${page+1} / ${pages.length}</b>`)+`<section class="panel picture-story">
      <button id="readPage">${art(line)}<strong>🔊 ${line[n]}</strong></button>
      <p>${line[4]}</p><div class="actions">${page?'<button class="pill" id="goBack">‹ 上一页</button>':''}
      <button class="primary" id="turn">${last?'听一听，找一找':'下一页 ›'}</button></div>
      ${last?'把三幅画连起来，给家人讲一讲。':''}</section>`;
    $('readPage').onclick=()=>say(line[n],line[4]);
    if(page) $('goBack').onclick=()=>{page--;turn();};
    $('turn').onclick=()=>{
      if(!last){page++;turn();return;}
      const qs=pages.map((p,i)=>({label:p[1],key:'book:'+section+':'+i,expected:p[1],subject:'en',
        instruction:'听一听，找一找',audio:[p[n]],prompt:p[n],
        options:[p,pages[(i+1)%pages.length]].map(item=>({label:item[1],html:art(item)}))}));
      runPractice(title,'绘本听读',qs,section);
    };
    $('readPage').click();
  }
  turn();
}
