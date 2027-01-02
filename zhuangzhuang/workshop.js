// Simulations and artwork live in the unscored notebook. Only indices into
// local palettes are stored. Never render markup from a restored notebook.
const Workshop=(()=>{
  const experiments=[
    ['water','🌊','沉浮水箱','放进水里会怎样？',['🌊 浮在水面','⬇️ 沉到水底'],[
      ['🍎','新鲜苹果',0],['🪨','实心石头',1],['🪵','干松木',0],['🥄','实心钢勺',1],
      ['🧊','冰块',0],['🔑','实心铜钥匙',1],['🏓','完好的乒乓球',0],['🔩','实心铁螺母',1]
    ]],
    ['machine','🧲','磁铁侦探','磁铁靠近它会怎样？',['🧲 吸过来','✋ 留在原地'],[
      ['📎','铁回形针',0],['🖍️','蜡笔',1],['🔩','铁螺母',0],['🧱','黏土砖',1],
      ['✂️','铁剪刀',0],['🥄','塑料勺',1],['🔧','铁扳手',0],['🥢','木筷子',1]
    ]],
    ['light','🔦','影子剧场','灯和墙不动，影子怎么变？',['🐘 变大','🐭 变小'],[
      ['🐇','小兔靠近灯',0],['🐈','小猫靠近墙',1],['🦖','恐龙靠近灯',0],['🐌','蜗牛靠近墙',1],
      ['🦋','蝴蝶靠近灯',0],['🦕','长颈龙靠近墙',1],['🦆','小鸭靠近灯',0],['🌳','小树靠近墙',1]
    ]],
    ['motion','🏁','小车跑道','同一辆车，一样推一下，能跑多远？',['🏁 比较远','🚩 比较近'],[
      ['🚗','光滑木地板',0],['🚙','厚绒毯',1],['🚕','光滑瓷砖',0],['🚓','松软的沙地',1],
      ['🚚','平整硬路',0],['🚌','长草地',1],['🏎️','光滑塑料跑道',0],['🚐','厚毛巾',1]
    ]],
    ['life','🌱','长大以后','过些日子，长成了谁？',null,[
      ['🐛','蝴蝶的幼虫','🦋 蝴蝶'],['🥚','能孵化的小鸡蛋','🐥 小鸡'],
      ['🌰','栗子发芽','🌳 栗树'],['🐣','小鸡继续长大','🐔 大鸡'],
      ['🌱','向日葵的幼苗','🌻 向日葵'],['🐈','小猫宝宝','🐱 大猫'],
      ['🪺','能孵化的鸭蛋','🦆 小鸭'],['🌿','西红柿苗开花结果','🍅 西红柿']
    ]]
  ];
  const studios=[
    ['🌼','花园印章','garden','🌻 🌹 🌷 🍄 🪴 🐛 🐝 🦋 🐌 🌳 🐞 ☀️',[
      '种一朵喜欢的花','让小虫来散步','给花园加一棵树','给蝴蝶做一条花路','让蜜蜂找到两种花','在树下开个小聚会','种两排不一样的花','从左到右讲讲毛毛虫的一天','给花园设计一扇对称的门','用花和叶子拼出一张脸','给小虫设计一条弯弯的路','让蝴蝶飞过三个地方'
    ]],
    ['🚜','造车小镇','town','🚗 🚙 🚕 🚌 🚚 🚜 🚧 🚦 🏠 🏫 🌳 🏁',[
      '把喜欢的小车停在路上','给小车找个家','让大车和小车见面','给学校门口装上红绿灯','给施工队安排一个工地','排出一列彩色车队','给两所房子之间修条路','安排从家到学校的路线','让车队绕开施工区','用两种车交替排队','修一条穿过树林的路','造一个有入口和出口的停车场'
    ]],
    ['🐳','海底故事','ocean','🐟 🐠 🐬 🐙 🐡 🐢 🦀 🐚 🪸 🪼 🐳 🫧',[
      '放一条小鱼游泳','给海龟找伙伴','让螃蟹在海底散步','给章鱼找个藏身的地方','让海豚跳到水面','让小鱼绕着珊瑚游','给大鲸鱼找三个朋友','画出一条从海面到海底的路','编一个贝壳不见了的故事','画两群不同的小鱼','请海龟带着大家去旅行','画出小鱼找到家的三个画面'
    ]],
    ['🧵','彩色织布机','paper','🔴 🟠 🟡 🟢 🔵 🟣 🟤 ⚪ ⭐ 🌙 💛 💎',[
      '用喜欢的颜色点一点','做一串彩色糖果','点亮夜空的星星','用两种颜色做条围巾','给月亮镶上花边','试试左右一起画','造一双彩色翅膀','设计一只对称的蝴蝶','设计一顶皇冠','做一块有边框的地毯','给夜空做倒影','设计一扇彩色玻璃窗'
    ]]
  ];
  function register(g,s,code,icon,title,group,items){
    const list=Preschool.courses[g][s],offset=list.length;
    Preschool.chapter(g,s,code,icon,title,items,1);
    list.slice(offset).forEach(l=>{
      const t=l.tasks[0],id=(s==='create'?'mural':'wonder')+(100*g+l.index+1);
      l.journal=id;
      labs[id]={id,stop:l,icon,group,title:t.label,next:s==='create'?'把画里的故事讲给一个朋友听吧。':'换一个条件，你觉得结果还一样吗？'};
    });
  }
  for(let g=0;g<3;g++){
    experiments.forEach(([group,icon,title,ask,choices,objects])=>{
      const items=objects.slice(0,g===0?3:4).map((_,i)=>{
        const start=g===0?i:g===1?i+3:i;
        const pair=g===2?[objects[start],objects[7-i]]:[objects[start]];
        const trials=pair.map(([pic,name,result],k)=>{
          const options=choices||[result,objects[(start+k+1)%8][2]];
          if(group==='motion'&&g===2) pic=pair[0][0];
          if(group==='light'&&g===2&&k){
            pic=pair[0][0];
            name=pair[0][1].split('靠近')[0]+name.slice(-3);
          }
          return {pic,name,options,result:choices?result:0,why:Learn.reason(group,k?7-i:start,result)};
        });
        const label=title+' · '+trials.map(t=>t.name).join('和');
        return {group,label,ask,trials};
      });
      register(g,'science',group,icon,title,group,items);
    });
    studios.forEach(([icon,title,theme,palette,missions])=>{
      const tasks=missions.slice([0,3,7][g],[3,7,12][g]).map((label,i)=>({
        label,theme,palette:palette.split(' '),mirror:theme==='paper'&&(g===2||g===1&&i>=2)
      }));
      register(g,'create',theme,icon,title,'make',tasks);
    });
  }
  function play(l,finish){
    const j=draftFor(l.journal)||newJournal(l.journal);
    j.source='child';
    const q=l.tasks[0];
    function complete(){
      j.step=3;j.done=Date.now();Progress.saveJournal(j);
      finish(l,`<a class="pill" href="#entry/${j.id}">📔 看作品</a>`);
    }
    app.innerHTML=header(l.title,l.s,`<b>第 ${l.index+1} 关</b>`)+`
      <section class="trail trail-${l.s} game atelier">
        <div class="coach">${guide(l.s)}<button id="explainIt"></button></div>
        <div id="playBench"></div></section>`;
    function voice(label,...lines){
      $('explainIt').textContent='🔊 '+label;
      $('explainIt').onclick=()=>say(...lines);
      $('explainIt').onclick();
    }
    if(l.s==='create') makeArt(q,j,voice,complete);
    else experiment(q,j,voice,complete);
  }
  function display(t,type,ran){
    const [symbol,tell]=t.options[t.result].split(' ');
    return `<div class="mini-lab sim-${type} outcome-${t.result} ${t.pic==='🧊'?'ice':''} ${ran?'ran':''}">
      <span>${{machine:'🧲',water:'🫧',motion:'🏁',light:'🔦',life:'☀️'}[type]}</span>
      <b>${t.pic}</b>${type==='life'?`<em>${symbol}</em>`:''}</div>
      <p>${t.name}${ran?' → '+tell:''}</p>`;
  }
  function experiment(q,j,voice,complete){
    const bench=$('playBench'),pair=q.trials;
    // Each experiment records prediction and observations separately. Reopening
    // a draft starts at its first unobserved trial, including a pending guess.
    let index=j.result?j.result.split('、').length:0;
    const guesses=j.guess?j.guess.split('、'):[];
    const replay=()=>{
      const t=pair[index];
      const predict=grade>0&&!guesses[index];
      bench.innerHTML=`<small>模拟实验 · ${index+1} / ${pair.length}</small>
        ${display(t,q.group,false)}
        <div class="actions" id="labButtons"></div>`;
      const buttons=$('labButtons');
      if(predict){
        const options=shuffled(t.options);
        voice(q.ask,t.name,q.ask,'先猜一猜。左边是'+options[0].split(' ')[1]+'，右边是'+options[1].split(' ')[1]+'。');
        buttons.innerHTML=options.map(o=>`<button class="predict"><span>${o.split(' ')[0]}</span>${o.slice(o.indexOf(' ')+1)}</button>`).join('');
        buttons.querySelectorAll('button').forEach(b=>b.onclick=()=>{
          guesses[index]=b.textContent;
          j.guess=guesses.join('、');j.step=1;Progress.saveJournal(j);replay();
        });
      }else{
        buttons.innerHTML='<button class="go" id="tryIt">▶ 试一试</button>';
        const words={machine:'移近磁铁',water:'放进水里',motion:'推一下小车',light:'移动小玩偶',life:'让时间快进'};
        voice(t.name,t.name,'点绿色按钮，'+words[q.group]+'。');
        $('tryIt').onclick=()=>{
          bench.querySelector('.mini-lab').classList.add('ran');
          const outcome=t.options[t.result].split(' ')[1];
          index++;
          j.step=2;j.result=pair.slice(0,index).map(v=>v.name+'→'+v.options[v.result].split(' ')[1]).join('、');
          Progress.saveJournal(j);
          bench.querySelector('p').textContent=t.name+' → '+outcome;
          voice(outcome,Feedback.next('observe'),t.name,outcome,t.why,index<pair.length?'换一个，比比有什么不同。':'点绿色按钮看看发现。');
          bench.querySelector('p').insertAdjacentHTML('afterend',Learn.whyBox(t.why));
          buttons.innerHTML='<button class="go" id="seeMore">'+(index<pair.length?'再试一次':'看发现')+' ▶</button>';
          $('seeMore').onclick=()=>index<pair.length?replay():review();
        };
      }
    };
    function review(){
      bench.innerHTML=`<div class="observed">${pair.map(t=>`<div>${display(t,q.group,true)}</div>`).join('')}</div>
        ${Learn.panel(q.group,pair)}
        <div class="actions"><button class="go" id="note">📔 收好发现</button></div>`;
      voice('我的发现',...pair.map(t=>t.name+'，'+t.options[t.result].split(' ')[1]),'点喇叭听原因，点绿色按钮把发现放进作品屋。');
      $('note').onclick=complete;
    }
    if(index>=pair.length) review();else replay();
  }
  function marks(q,j){
    const cells=Array(25).fill(null);
    for(const pair of j.data.split(',')){
      if(!/^\d{1,2}:\d{1,2}$/.test(pair)) continue;
      const [pos,n]=pair.split(':').map(Number);
      if(pos>=25||n>=q.palette.length) continue;
      cells[pos]=q.palette[n];
      if(q.mirror) cells[pos+4-2*(pos%5)]=cells[pos];
    }
    return cells;
  }
  function canvas(q,j,edit){
    const tag=edit?'button':'i';
    return `<div class="mural mural-${q.theme} ${q.mirror?'mirror':''}">${marks(q,j).map((v,i)=>
      `<${tag} aria-label="第${1+Math.floor(i/5)}行第${i%5+1}列">${v||''}</${tag}>`).join('')}</div>`;
  }
  function makeArt(q,j,voice,complete){
    let picked=0;
    const history=j.data?j.data.split(','):[];
    $('playBench').innerHTML=`<div id="myArt"></div>
      <div class="stamps">${q.palette.map(v=>`<button>${v}</button>`).join('')}</div>
      <div class="actions"><button class="pill" id="undoArt" aria-label="撤销">↶</button>
      <button class="go" id="keepArt">✓ 收好画</button></div>`;
    const stamps=app.querySelectorAll('.stamps button');
    const choose=i=>{picked=i;stamps.forEach((b,k)=>b.setAttribute('aria-pressed',i===k));};
    function paint(){
      j.data=history.join(',');
      $('myArt').innerHTML=canvas(q,j,true);
      $('keepArt').disabled=!history.length;
      $('undoArt').disabled=!history.length;
      $('myArt').querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{
        history.push(i+':'+picked);save();
      });
    }
    function save(){
      j.step=1;
      paint();
      Progress.saveJournal(j);
    }
    $('undoArt').onclick=()=>{history.pop();save();};
    $('keepArt').onclick=()=>{
      j.result='贴了 '+marks(q,j).filter(Boolean).length+' 个图案';
      complete();
    };
    stamps.forEach((b,i)=>b.onclick=()=>choose(i));
    choose(0);paint();
    voice(q.label,q.label,'先选下面的小图案，再点画纸。',q.mirror?'两边会一起画哦！':'想放在哪儿都可以。','画完点绿色按钮。');
  }
  function preview(l,j){
    const q=l.tasks[0];
    if(l.s==='create') return canvas(q,j,false)+Learn.whyBox(Learn.rule(l),'画画小发现');
    const observed=q.trials.slice(0,j.result?j.result.split('、').length:0);
    return `<div class="observed">${observed.map(t=>`<div>${display(t,q.group,true)}</div>`).join('')}</div>${observed.length?Learn.panel(q.group,observed):''}`;
  }
  return {play,preview};
})();
