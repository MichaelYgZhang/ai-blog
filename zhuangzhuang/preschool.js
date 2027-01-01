// Each chapter is split into short, replayable stops. Keep chapter codes stable:
// they are part of the child's saved route, independent of display order.
const Preschool=(()=>{
  const courses=Array.from({length:3},()=>({zh:[],en:[],math:[],robot:[],science:[],create:[]}));
  function chapter(g,s,code,icon,title,items,size=4){
    const course=courses[g][s];
    for(let i=0;i<items.length;i+=size){
      const id=code+(1+i/size);
      const tasks=items.slice(i,i+size).map((t,j)=>({
        key:`garden:${s}:${g}:${id}:${j}`, ...t
      }));
      course.push({g,s,code,id,icon,title,tasks,index:course.length});
    }
  }
  const series=(n,fn)=>Array.from({length:n},(_,i)=>fn(i));
  const rotate=(list,i)=>list.slice(i).concat(list.slice(0,i));
  const option=(label,face=label,voice=label)=>({label,face,voice});
  function choose(label,cue,audio,options,extra={}){
    return {kind:'choose',label,cue,audio,options,expected:options[0].label,...extra};
  }
  function order(label,cue,audio,tiles,extra={}){
    return {kind:'order',label,cue,audio,tiles,expected:tiles.map(t=>t.label).join(' → '),...extra};
  }
  function pairBank(g,rows,fn){
    return rows.map((row,i)=>fn(row,rotate(rows,i).slice(0,g===0?2:3),i));
  }

  // Spoken cues always use Chinese anchors, so the browser won't read pinyin as English.
  const vowels=[
    ['a','啊','嘴巴张大','👄'],['o','哦','嘴巴圆圆','🐓'],['e','鹅','小白鹅','🪿'],
    ['i','衣','穿上衣服','👕'],['u','屋','小木屋','🏠'],['ü','鱼','小鱼游','🐟']
  ];
  const blends=[
    ['妈','m','ā','妈妈','👩'],['爸','b','à','爸爸','👨'],['马','m','ǎ','小马','🐴'],['八','b','ā','八个','8️⃣'],
    ['米','m','ǐ','大米','🍚'],['笔','b','ǐ','画笔','🖌️'],['兔','t','ù','白兔','🐰'],['鹿','l','ù','小鹿','🦌'],
    ['牛','n','iú','小牛','🐮'],['狗','g','ǒu','小狗','🐶'],['猫','m','āo','小猫','🐱'],['口','k','ǒu','嘴巴','👄'],
    ['山','sh','ān','高山','⛰️'],['手','sh','ǒu','小手','✋'],['车','ch','ē','汽车','🚗'],['船','ch','uán','小船','⛵'],
    ['树','sh','ù','大树','🌳'],['书','sh','ū','图书','📖'],['花','h','uā','小花','🌷'],['瓜','g','uā','西瓜','🍉'],
    ['天','t','iān','天空','🌤️'],['风','f','ēng','大风','🌬️'],['灯','d','ēng','台灯','💡'],['星','x','īng','星星','⭐']
  ];
  const tones=[
    ['mā','妈','妈妈','👩'],['má','麻','芝麻','🫘'],['mǎ','马','小马','🐴'],['mà','骂','责骂','😠'],
    ['yī','衣','衣服','👕'],['yí','姨','阿姨','👩'],['yǐ','椅','椅子','🪑'],['yì','翼','机翼','✈️']
  ];
  const initials=[
    ['b','爸爸','👨'],['p','苹果','🍎'],['m','妈妈','👩'],['f','风车','🌬️'],
    ['d','大象','🐘'],['t','兔子','🐇'],['n','牛奶','🥛'],['l','鹿','🦌'],
    ['g','公鸡','🐓'],['k','口袋','👖'],['h','花朵','🌸'],['j','积木','🧱'],
    ['q','气球','🎈'],['x','西瓜','🍉'],['zh','蜘蛛','🕷️'],['ch','车子','🚗'],
    ['sh','树叶','🍃'],['r','日出','🌅'],['z','早晨','🌄'],['c','草地','🌱'],
    ['s','松树','🌲'],['y','衣服','👕'],['w','乌龟','🐢']
  ];
  const zhBanks=[
    '人rén 口kǒu 手shǒu 足zú 耳ěr 目mù 爸bà 妈mā 牙yá 心xīn|头tóu 眼yǎn 鼻bí 脸liǎn 家jiā 宝bǎo 哥gē 姐jiě 奶nǎi 饭fàn|衣yī 鞋xié 帽mào 床chuáng 球qiú 车chē 门mén 书shū 包bāo 灯dēng|猫māo 狗gǒu 兔tù 鸭yā 鱼yú 鸟niǎo 牛niú 马mǎ 羊yáng 虫chóng',
    '日rì 月yuè 山shān 水shuǐ 火huǒ 木mù 花huā 云yún 雨yǔ 星xīng|天tiān 风fēng 雪xuě 石shí 土tǔ 草cǎo 树shù 叶yè 果guǒ 林lín|大dà 小xiǎo 上shàng 下xià 左zuǒ 右yòu 多duō 少shǎo 开kāi 关guān|米mǐ 笔bǐ 本běn 船chuán 伞sǎn 瓜guā 车chē 书shū 包bāo 灯dēng',
    '马mǎ 牛niú 羊yáng 鱼yú 鸟niǎo 虫chóng 兔tù 狗gǒu 猫māo 象xiàng|鸡jī 鸭yā 鹅é 鹿lù 猪zhū 虎hǔ 龙lóng 熊xióng 猴hóu 蛙wā|走zǒu 跑pǎo 跳tiào 飞fēi 游yóu 吃chī 喝hē 看kàn 笑xiào 哭kū|山shān 水shuǐ 花huā 草cǎo 雨yǔ 雪xuě 天tiān 星xīng 日rì 月yuè'
  ];
  const phrases=[
    '头 头顶 👦|眼 眼睛 👀|鼻 鼻子 👃|脸 笑脸 😊|家 房子 🏡|宝 宝宝 👶|哥 哥哥 👦🏻|姐 姐姐 👧|奶 牛奶 🥛|饭 米饭 🍚|衣 衣服 👕|鞋 鞋子 👟|帽 帽子 🧢|床 小床 🛏️|球 足球 ⚽|车 汽车 🚗|门 房门 🚪|书 图书 📖|包 书包 🎒|灯 电灯 💡|猫 小猫 🐱|狗 小狗 🐶|兔 小兔 🐰|鸭 小鸭 🦆|鱼 小鱼 🐟|鸟 小鸟 🐦|牛 奶牛 🐮|马 小马 🐴|羊 小羊 🐑|虫 小虫 🐛',
    '天 天空 🌤️|风 大风 🌬️|雪 雪花 ❄️|石 石头 🪨|土 泥土 🟫|草 小草 🌱|树 大树 🌳|叶 树叶 🍃|果 苹果 🍎|林 森林 🌲🌲|大 大球 🏀|小 小球 🔸|上 向上 ⬆️|下 向下 ⬇️|左 向左 ⬅️|右 向右 ➡️|多 很多 🐥🐥🐥|少 很少 🐥|开 开锁 🔓|关 关锁 🔒|米 大米 🍚|笔 画笔 🖌️|本 本子 📒|船 小船 ⛵|伞 雨伞 ☂️|瓜 西瓜 🍉|车 小车 🚗|书 图书 📖|包 书包 🎒|灯 电灯 💡',
    '鸡 小鸡 🐥|鸭 小鸭 🦆|鹅 白鹅 🪿|鹿 小鹿 🦌|猪 小猪 🐷|虎 老虎 🐯|龙 小龙 🐲|熊 小熊 🐻|猴 猴子 🐵|蛙 青蛙 🐸|走 走路 🚶|跑 跑步 🏃|跳 跳舞 💃|飞 飞机起飞 🛫|游 游泳 🏊|吃 吃饭 🍽️|喝 喝水 🥤|看 看书 📖|笑 微笑 😊|哭 流泪 😢|山 大山 ⛰️|水 水滴 💧|花 鲜花 🌷|草 小草 🌱|雨 下雨 🌧️|雪 下雪 🌨️|天 蓝天 🌤️|星 星星 ⭐|日 太阳 ☀️|月 月亮 🌙'
  ];
  function chinese(g){
    const add=(...args)=>chapter(g,'zh',...args);
    const words=topics['zh'+g].words;
    const pinyin=zhBanks[g].split('|').join(' ').split(' ');
    for(const w of parseSet(phrases[g])){
      const word={...w,topic:'zh'+g,key:'zh'+g+':'+w.e,subject:'zh',label:w.e+' · '+w.z};
      words.push(word);
      vocabulary.push(word);
      byKey.set(word.key,word);
    }
    words.forEach((w,i)=>w.py=pinyin[i].slice(1));
    if(g===0){
      const sounds='喵喵喵 猫|汪汪汪 狗|嘎嘎嘎 鸭|咩咩咩 羊|哞哞哞 牛|叽叽喳喳 鸟|嘟嘟嘟 车|咴儿咴儿 马'.split('|').map(x=>x.split(' '));
      add('sound','🎧','谁在叫',pairBank(g,sounds,([sound,key],choices)=>choose(sound,'谁在叫？',[sound,'谁在叫？'],
        choices.map(([,k])=>{const w=words.find(x=>x.e===k);return option(w.z,w.i);}))));
    }
    if(g<2){
      const pool=g?vowels.concat([['ai','爱','爱心','❤️'],['ao','奥','奥运会','🏅']]):vowels;
      add('vowel','👄',g?'韵母捉迷藏':'嘴巴变魔术',pairBank(g,pool,([v,sound,hint,pic],choices)=>
        choose(v+' · '+hint,hint,[hint,sound+'，'+sound+'，'+sound,'找到这个音。'],
          choices.map(([p,s])=>option(p,p,s)),{visual:pic,teach:v,tip:hint+'，'+sound})),g?4:3);
    }
    if(g>0){
      const sounds=g===1?initials.slice(0,12):initials.slice(8);
      add('initial','🎤',g===1?'听开头的音':'声母大侦探',pairBank(g,sounds,([letter,word,pic],choices)=>
        choose(word+' · '+letter,'听开头的音',[word,word,'找开头的声母。'],
          choices.map(([p,w])=>option(p,p,w)),{visual:pic,teach:letter,tip:word+'的开头'})),g===1?4:3);
      add('tones','🎢','声调滑梯',pairBank(g,tones,([py,c,word,pic],_,i)=>{
        const set=tones.slice(i-i%4,i-i%4+4);
        return choose(word+' · '+py,word,[word+'的'+c,'听声调，找拼音。'],
          rotate(set,i%4).map(([p,s],k)=>option(p,p,s)),{visual:pic,teach:py,tip:['一声平平','二声上扬','三声拐弯','四声往下'][i%4]});
      }));
      add('join','🚂','拼音小火车',blends.slice(g===1?0:8,g===1?16:24).map(([c,a,b,word,pic])=>
        order(word+' · '+a+b,'拼一拼',[word+'的'+c,'先点车头，再点车尾。'],
          [option(a,a,'车头'),option(b,b,c)],{visual:pic,teach:a+' · '+b+' → '+a+b,reply:[word,c],
            spare:option(a==='m'?'b':'m',a==='m'?'b':'m','换个车头试试')})));
      const pieces=g===1?blends.slice(0,16):blends.slice(8);
      add('spell','🧲','找对车尾',pairBank(g,pieces,([c,a,b,w,p],choices)=>
        choose(w+' · '+a+b,'还差哪一半？',[w+'的'+c,'给车头找朋友。'],
          [...new Set(choices.map(v=>v[2]))].map(v=>option(v,v,v===b?c:'换个音试试')),{visual:p+' '+a+'＿',teach:a+b,tip:w+'的'+c})));
    }
    const titles=[['我的身体','我的家','生活小物','动物邻居'],['日月山水','森林寻宝','相反的字','书包和远方'],['小小动物园','森林大会','动起来','四季变换']][g];
    titles.forEach((title,i)=>{
      const group=words.slice(i*10,i*10+10);
      add('word'+i+'x',group[0].i,title,pairBank(g,group,(w,choices)=>{
        const listen=g===0;
        const opts=choices.map(v=>option(v.e,listen?v.i:v.e,v.e+'，'+v.z));
        return choose(w.label,listen?'听音找图':'看图找字',[w.e+'，'+w.z,listen?'点一点图片。':'点一点这个字。'],opts,
          {key:w.key,visual:listen?w.e:w.i,teach:w.e,tip:w.e+'，'+w.z,reading:!listen&&g===1?choices.map(v=>v.py):null});
      }),5);
    });
    if(g===1){
      add('bare','🎋','摘掉拼音帽',pairBank(g,words, (w,choices)=>choose(w.label,'只看字',[w.z+'的'+w.e,'它藏在哪儿？'],
        choices.map(v=>option(v.e,v.e,v.z)),{key:w.key,tip:w.z,teach:w.e})),5);
    }
    languagePlay(g,add);
  }

  function languagePlay(g,add){
    const clues=[
      '用什么听歌 耳朵 👂|用什么看书 眼睛 👀|用什么拍球 手 ✋|用什么走路 脚 🦶|咬苹果用什么 牙齿 🦷|用什么闻花香 鼻子 👃|头上戴什么 帽子 🧢|脚上穿什么 鞋子 👟',
      '天黑了打开什么 灯 💡|出门下雨带什么 伞 ☂️|去河对岸可以坐什么 船 ⛵|画画拿什么 笔 🖌️|书本放进哪里 书包 🎒|从树枝上飘下什么 叶 🍃|晚上弯弯的像小船 月 🌙|红红的挂在苹果树上 果 🍎',
      '小鸟展开翅膀 飞 🐦|小鱼摆动尾巴 游 🐟|小朋友迈开腿快快向前 跑 🏃|青蛙蹬腿离开荷叶 跳 🐸|看到有趣的笑话 笑 😄|委屈得掉眼泪 哭 😢|口渴了拿起杯子 喝 🥤|肚子饿了拿起面包 吃 🍞'
    ][g].split('|').map(s=>s.split(' '));
    add('clue','💭',g===2?'动作猜猜看':'听谜语',pairBank(g,clues,([q,answer,pic],choices)=>
      choose(q,'猜猜看',[q+'？'],choices.map(([,v,p])=>option(v,g===0?p:v)),{visual:g===2?pic:'💭',tip:answer})));
    if(g===0){
      const pairs='小兔 萝卜 🐇 🥕|乌云 雨滴 ☁️ 💧|小车 轮子 🚗 🛞|牙齿 牙刷 🦷 🪥|脚丫 袜子 🦶 🧦|小狗 骨头 🐶 🦴|小猫 毛线球 🐱 🧶|小猴 香蕉 🐒 🍌|蜜蜂 鲜花 🐝 🌷|小鸟 鸟巢 🐦 🪺|蜡笔 画纸 🖍️ 📄|帽子 脑袋 🧢 👦'.split('|').map(s=>s.split(' '));
      add('friend','🧸','找朋友',pairBank(g,pairs,([a,b,pic],choices)=>choose(a+'和'+b,'谁是好朋友？',[a+'的好朋友是'+b,'把它找出来吧。'],
        choices.map(([,name,,v])=>option(name,v)),{visual:pic})));
      const story=['起床穿衣服 👕|刷牙 🪥|吃早餐 🍞','出门戴帽子 🧢|坐汽车 🚗|到公园 🛝','拿起书包 🎒|找到图书 📖|拿出画笔 🖌️','吃晚饭 🍚|关灯 💡|上床睡觉 🛏️'];
      add('listen','👂','先听再点',story.flatMap(row=>{
        const parts=row.split('|').map(v=>v.split(' '));
        return [parts.slice(0,2),parts.slice(1)].map(pair=>{
          const cue='先'+pair[0][0]+'，再'+pair[1][0];
          return order(cue,'按顺序点',[cue],pair.map(([label,pic])=>option(label,pic)));
        });
      }));
      stories(g,add);
      return;
    }
    const compounds=(g===1?
      '火 车 🚂|手 心 ✋|星 空 🌌|雨 伞 ☂️|树 叶 🍃|书 包 🎒|水 果 🍎|大 山 ⛰️|小 船 ⛵|白 云 ☁️|月 亮 🌙|西 瓜 🍉':
      '小 鸭 🦆|青 蛙 🐸|大 象 🐘|山 羊 🐐|白 兔 🐇|小 鸟 🐦|木 马 🎠|金 鱼 🐠|雪 人 ⛄|花 草 🌷🌿|大 雨 🌧️|星 空 🌌').split('|');
    add('compound','🧩','两个字做朋友',compounds.map(row=>{
      const [a,b,pic]=row.split(' ');
      return order(a+b,'拼成词',[a+b,'按顺序点两个字。'],[option(a),option(b)],{visual:pic});
    }));
    const sentences=(g===1?
      '小鱼 游泳 🐟|小鸟 飞翔 🐦|花儿 开了 🌷|太阳 出来啦 ☀️|星星 眨眼 ⭐|小车 出发 🚗|小雨 落下 🌧️|树叶 飘落 🍂':
      '我 爱 妈妈 👩|小狗 吃 骨头 🐶🦴|小猫 捉 老鼠 🐱🐭|小兔 拔 萝卜 🐰🥕|大象 喝 水 🐘💧|小猴 吃 香蕉 🐵🍌|小鸟 在 天上飞 🐦☁️|小鱼 在 水里游 🐟💧|天上 有 白云 🌤️|草地上 有 小花 🌱🌷|小羊 爱 吃草 🐑🌿|弟弟 在 看书 👦📖').split('|');
    add('line','📖','句子排排队',sentences.map(row=>{
      const parts=row.split(' '),pic=parts.pop(),line=parts.join('');
      return order(line,'说一句话',[line,'按听到的顺序点一点。'],parts.map(s=>option(s)),{visual:pic});
    }));
    stories(g,add);
    if(g!==2) return;
    const measures='匹 马 🐴|条 鱼 🐟|辆 车 🚗|只 兔子 🐇|头 牛 🐂|本 书 📖|把 伞 ☂️|座 山 ⛰️|朵 花 🌷|棵 树 🌳|双 鞋 👟|颗 星 ⭐|杯 水 🥛|支 笔 🖌️|艘 船 🚢|扇 门 🚪'.split('|').map(s=>s.split(' '));
    add('measure','🛶','量词来搭桥',pairBank(g,measures,([unit,noun,pic],options)=>
      choose('一'+unit+noun,'中间填什么？',['一，什么，'+noun+'？'],options.map(([u])=>option(u)),{visual:pic+' 一＿'+noun,teach:'一'+unit+noun,tip:'一'+unit+noun})));
    const parts='日 月 明|女 子 好|人 木 休|木 木 林|口 鸟 鸣|小 土 尘|门 口 问|门 日 间|白 水 泉|田 力 男|鱼 羊 鲜|山 石 岩'.split('|').map(s=>s.split(' '));
    add('parts','🧱','汉字积木',pairBank(g,parts,([a,b,c],choices)=>choose(a+'和'+b+'变成'+c,'合起来是什么字？',
      [a+'和'+b,'拼起来是什么字？'],choices.map(([,,v])=>option(v)),{visual:a+' ＋ '+b,teach:c,tip:c})));
    const poems=[
      ['咏鹅','鹅鹅鹅','曲项向天歌','白毛浮绿水','红掌拨清波','🪿 ☁️ 🪶 🌊'],
      ['静夜思','床前明月光','疑是地上霜','举头望明月','低头思故乡','🛏️ ❄️ 🌕 🏡'],
      ['春晓','春眠不觉晓','处处闻啼鸟','夜来风雨声','花落知多少','😴 🐦 🌧️ 🌸'],
      ['悯农','锄禾日当午','汗滴禾下土','谁知盘中餐','粒粒皆辛苦','☀️ 💧 🍚 🌾']
    ];
    add('poem','🏮','古诗小剧场',poems.flatMap(([name,a,b,c,d,pics])=>{
      const lines=[a,b,c,d],pictures=pics.split(' ');
      return [0,2].map(i=>choose(name+' · '+lines[i],'下一句呢？',['听一首诗。',...lines,lines[i]+'，下一句是什么？'],
        [i+1,3-i].map(n=>option(lines[n],pictures[n],lines[n])),{visual:pictures[i],captions:true,tip:lines[i+1]}));
    }));
  }

  function stories(g,add){
    const tales=[
      ['🐰','小兔出门时下雨了。它撑着一把黄伞，走到奶奶家。','小兔撑着什么','伞 ☂️|帽子 🧢|书包 🎒','路上是什么天气','雨天 🌧️|晴天 🌞|雪天 🌨️'],
      ['🚜','小熊开拖拉机去菜园，摘了一筐西红柿，送给小猪。','谁收到礼物','小猪 🐷|小熊 🐻|小猫 🐱','小熊开哪辆车','拖拉机 🚜|小汽车 🚗|消防车 🚒'],
      ['🚌','小猫先坐公交车，再坐小船，最后步行来到小岛的灯塔下。','坐完公交车就坐什么','小船 ⛵|飞机 ✈️|火车 🚂','最后怎样到达灯塔','走路 🚶|坐船 ⛵|坐公交 🚌'],
      ['🐦','大风吹走了松鼠的红围巾。小鸟从树枝上取下来，送回给松鼠。','谁找回了围巾','小鸟 🐦|松鼠 🐿️|小鹿 🦌','围巾是什么颜色','红色 🔴|黄色 🟡|蓝色 🔵'],
      ['🐘','小象提着水桶来到花园。乌云飘来，下起大雨。它放下了水桶，笑了。','它原来想给谁喝水','小花 🌷|小鱼 🐟|小狗 🐶','谁替它浇了水','大雨 🌧️|太阳 ☀️|月亮 🌙'],
      ['🦊','狐狸说，我没去过鸡舍。可鸡舍门口的泥地上，有一串脚印通向狐狸家。','狐狸的话让人疑惑，线索是什么','脚印 🐾|羽毛 🪶|鸡蛋 🥚','脚印留在哪里','泥地 🟫|草地 🌱|石头 🪨'],
      ['🏗️','积木房子快盖好了，还差屋顶。起重机吊来最后一块积木，小车却被挡在外面。','谁把屋顶送上去','起重机 🏗️|汽车 🚗|火车 🚂','想让小车进去，要留什么','门 🚪|窗户 🪟|灯 💡'],
      ['🌱','两个花盆都在窗边。姐姐每天只给红盆浇水，一周后，蓝盆的叶子耷拉了。','哪一盆需要水','蓝盆 🔵|红盆 🔴|两盆都不缺 🙅','两盆的什么条件不同','浇水 💧|阳光 ☀️|窗户 🪟']
    ];
    add('tales','🎭',g===2?'听故事找线索':'故事小耳朵',tales.slice(g===0?0:g===1?1:2,[2,5,8][g]).flatMap(([pic,story,...pairs])=>
      [0,2].map(i=>choose(pairs[i],'听故事，找一找',[story,pairs[i]+'？'],
        pairs[i+1].split('|').slice(0,g?3:2).map(s=>option(...s.split(' '))),{visual:pic,tip:story}))),2);
  }

  function english(g){
    const add=(...args)=>chapter(g,'en',...args);
    const sets=[
      ['level0','🥛','早餐和玩具','Milk|Water|Bread|Egg|Rice|Ball|Book|Bed'],
      ['animals','🐱','动物朋友','Cat|Dog|Duck|Rabbit|Cow|Pig|Bear|Fish|Horse|Sheep|Bird|Panda'],
      ['fruits','🍎','水果篮','Apple|Banana|Orange|Grape|Strawberry|Watermelon|Pear|Peach'],
      ['colors','🟢','彩色气球','Red|Blue|Yellow|Green|Orange|Purple|Black|White'],
      ['body','👃','跟我指一指','Eyes|Nose|Mouth|Ear|Hand|Foot|Teeth|Tongue'],
      ['vehicles','🚜','车车出发','Car|Bus|Truck|Train|Airplane|Excavator|Fire truck|Tractor'],
      ['level1','👏','动起来','Run|Swim|Dance|Sleep|Eat|Sing|Clap|Read'],
      ['animals','🐯','动物表演','Tiger|Monkey|Elephant|Giraffe|Penguin|Frog|Lion|Butterfly'],
      ['vehicles','🚧','工地开工','Crane|Dump truck|Bulldozer|Concrete mixer|Roller|Loader|Forklift|Tower crane'],
      ['level2','🌦️','天气与心情','Sunny|Rainy|Cloudy|Snowy|Windy|Sad|Angry|Scared']
    ];
    const sequences=[];
    const opts=w=>option(w.e,w.i||w.z,w.e);
    sets.forEach(([topic,icon,name,raw],i)=>{
      if((g===0&&i>=6)||(g===1&&i===9)) return;
      const group=raw.split('|').map(e=>topics[topic].words.find(w=>w.e===e));

      const cards=pairBank(g,group,(w,choices)=>{
        const line=g===0?w.e:g===1?(topic==='level1'?'Can you '+w.e.toLowerCase()+'?':
          topic==='body'?'Point to your '+w.e.toLowerCase()+'.':'Find '+(topic==='colors'?'':'the ')+w.e.toLowerCase()+'.'):
          lesson(w,3).short;
        const options=choices.map(v=>({...opts(v),art:v.id}));
        return choose(w.label,g?'听英语，找一找':'听一听，点图片',[line],options,
          {key:w.key,line,tip:w.z,reply:[w.e,w.z]});
      });
      add('listen'+i+'x',icon,name,cards);
      if(g>0){
        const count=g+1;
        for(let k=0;k<group.length;k+=2){
          const parts=rotate(group,k).slice(0,count);
          const tiles=parts.map(v=>({...opts(v),art:v.id}));
          const names=tiles.map(t=>t.label.toLowerCase());
          const text=names[0]+', then '+names.slice(1).join(', then ')+'.';
          sequences.push(order(text,'按顺序点',['按听到的顺序点图片。',text],tiles,{line:text,reply:[text]}));
        }
      }
    });
    if(g===0) return;
    const scenes=[
      ['Bed','level0','I am sleepy. Where can I sleep?','😴'],['Water','level0','I am thirsty. Can I have some water?','🥵'],
      ['Ball','level0','Let’s kick a ball!','🦶'],['Book','level0','Read me a story, please.','🧒'],
      ['Hat','level0','Put it on your head.','👧'],['Shoes','level0','Put them on your feet.','🦶'],
      ['Egg','level0','Crack an egg for breakfast.','🍳'],['Milk','level0','A cow gives us milk.','🐄']
    ];
    add('scene','🏡','生活小对话',pairBank(g,scenes,([key,t,line,pic],choices)=>choose(line,'听听他想要什么',[line],
      choices.map(([e])=>opts(topics[t].words.find(w=>w.e===e))),{line,visual:pic,tip:topics[t].words.find(w=>w.e===key).z})));
    if(g===2){
      const riddles=[
        ['Rabbit','I have long ears. I hop.'],['Elephant','I have a long trunk.'],['Giraffe','I have a very long neck.'],
        ['Duck','I swim and say quack.'],['Fish','I have fins. I live in water.'],['Bird','I have wings. I can fly.'],
        ['Cat','I say meow.'],['Cow','I say moo. I give you milk.'],
        ['Panda','I am black and white. I eat bamboo.'],['Monkey','I climb trees and like bananas.'],
        ['Frog','I am green. I hop and swim.'],['Lion','I have a mane. I roar.']
      ];
      add('guess','🔎','Who am I?',pairBank(g,riddles,([answer,line],choices)=>choose(line,'猜动物',[line,'Who am I?'],
        choices.map(([e])=>opts(topics.animals.words.find(w=>w.e===e))),{line,tip:answer})));
    }
    add('sequence','🚂',g===1?'听两个词':'三步小任务',sequences);
  }

  function math(g){
    const add=(...args)=>chapter(g,'math',...args);
    const treats=[['🐰','🥕','胡萝卜'],['🐵','🍌','香蕉'],['🐱','🐟','小鱼'],['🐼','🍎','苹果']];
    const max=[5,8,10][g];
    function tray(i,n,start,cue,visual,share=false){
      const [pet,food,name]=treats[i%4];
      const measure=['根','根','条','个'][i%4];
      const ask=cue.replaceAll('个果子',measure+name).replaceAll('个',measure);
      return {kind:'tray',label:ask,expected:String(n),start,food,pet,share,visual,cue:ask,audio:[ask,share?'点盘子分果子，点对勾送出。':'点食物放进去，点盘子拿回来。送好点对勾。']};
    }
    const shapes=[['圆形','🔵','🟡','⚽'],['正方形','🟧','🟪','🟩'],['三角形','🔺','🔺','🔺'],['菱形','🔷','🔶','🔶']];
    if(g<2){
      add('shapes','🔷',g?'形状变颜色':'形状找朋友',series(8,i=>{
        const [name,icon,alt]=shapes[i%4],sample=i<4?icon:alt;
        return choose(name+' · '+sample,'找一样的形状',['找一找，哪个也是'+name+'？'],
          rotate(shapes,i%4).slice(0,g+2).map(([n,a,b])=>option(n,g?(i<4?b:a):(i<4?a:b))),{visual:sample});
      }));
    }
    add('feed','🥕',g===0?'喂饱小动物':'点心铺开张',series(12,i=>{
      const n=1+Math.floor(i*(max-g)/12)+g;
      return tray(i,n,0,'送'+n+'个果子',g===0?'●'.repeat(n):String(n));
    }));
    add('count','🐣',g===0?'数一数':'数一数，认数字',series(12,i=>{
      const n=1+(i*3+g)%max;
      const other=[n===max?n-1:n+1,n===1?3:n===max?n-2:n-1];
      const icon=['🐥','🍎','⭐','🚗','🐛'][i%5];
      const opts=[n,...other.slice(0,g?2:1)].map(k=>option(String(k),g===0?'●'.repeat(k):String(k)));
      return choose('数一数 '+icon+' × '+n,g?'有几个？':'找一样多的点',['数一数，'+(g?'有几个？':'哪边的点一样多？')],opts,{visual:icon.repeat(n),tip:'一共有'+n+'个'});
    }));
    add('more','⚖️','谁多谁少',series(12,i=>{
      const n=1+i%(max-1),m=n+1+(i%2&&n+1<max?1:0);
      const less=i>=6,ask=less?'哪边更少？':'哪边更多？';
      const icon=['🐞','🐠','🍐','🍄'][i%4];
      return choose(n+' 和 '+m,ask,[ask],(less?[n,m]:[m,n]).map(k=>option(String(k),icon.repeat(k))),{small:true,tip:'左边右边分别数一数。'});
    }));
    const patterns=[['01','10'],['01','001','011','012'],['012','001','0110','0121']];
    const symbols=[['🍓','🍋','🍇'],['🔴','🔵','🟡'],['🐶','🐱','🐰'],['🚙','🚕','🚗']];
    add('pattern','🍓','接长龙',patterns[g].flatMap((pattern,k)=>series(4,i=>{
      const set=symbols[i],row=pattern.repeat(3).slice(0,2*pattern.length+(i%2));
      const missing=g===2&&i%2===1?row.length-3:row.length-1;
      const visual=[...row].map((n,j)=>j===missing?'❔':set[n]).join('');
      return choose(visual,'这里放什么？',['找规律，问号这里放什么？'],rotate(set,Number(row[missing])).slice(0,g?3:2).map(v=>option(v,v,'')),{visual,tip:'从头开始，一组一组看。'});
    })));
    if(g===0){
      add('sort','🪴','长高啦',series(8,i=>{
        const icon=['🧁','🧱','🪵','📦'][i%4];
        const nums=i<4?[1,2,3]:[3,2,1],ask=i<4?'从矮到高':'从高到矮';
        return order(ask+icon,ask,[ask+'，点一点。'],nums.map(v=>option(String(v),Array(v).fill(icon).join('<br>'))));
      }));
      return;
    }
    add('ordinal','🚂','排第几',series(12,i=>{
      const row=rotate(['🐶','🐱','🐰','🐻','🐼'],i%5),right=g===2&&i>5;
      const n=i%5+1;
      const ask='从'+(right?'右':'左')+'边数，第'+n+'个是谁？';
      return choose(ask,ask,[ask],rotate(row,right?5-n:n-1).slice(0,3).map(v=>option(v,v,'')),{visual:(right?'':'➡️')+row.join('')+(right?'⬅️':'')});
    }));
    add('number','🔢','数字排队',series(12,i=>{
      const begin=1+(i%6),step=(g===2&&i>=6)?-1:1;
      const nums=series(g+2,n=>begin+(step===1?n:g+1-n));
      const ask=step===1?'从小到大':'从大到小';
      return order(ask+' '+nums.join(' '),ask,[ask+'，按顺序点数字。'],nums.map(v=>option(String(v))));
    }));
    for(const subtract of [false,true]){
      add(subtract?'take':'give',subtract?'🐾':'🧺',subtract?'拿走几个':'再来几个',series(g===1?12:20,i=>{
        const total=2+i%(g===1?4:9),part=1+(Math.floor(i/(g===1?4:9))+i)% (total-1);
        const n=subtract?total-part:total,a=subtract?total:total-part;
        const cue=`有${a}个，${subtract?'拿走':'再放'}${part}个`;
        return tray(i,n,a,cue,g===1?(subtract?'−':'+')+treats[i%4][1].repeat(part):a+(subtract?' − ':' + ')+part+' = ?');
      }));
    }
    add('share','🍽️','分得一样多',series(8,i=>{
      const each=1+i%(g===2?5:3);
      return tray(i,each,each*2,'把'+each*2+'个果子平分给两个朋友',treats[i%4][1].repeat(2*each),true);
    }));
    if(g===2){
      add('ten','👐','凑满十个',series(9,i=>tray(i,10,i+1,'还要添几个才到十？',`${i+1} ＋ ? ＝ 10`)),3);
      add('balance','🧮','找另一半',series(12,i=>{
        const n=5+i%6,a=1+i%(n-1),b=n-a;
        return choose(a+' + ? = '+n,'还缺几个？',['已经有'+a+'个，还差几个才到'+n+'？'],[b,b+1,b-1].map(v=>option(String(v))),{visual:a+' ＋ ? ＝ '+n});
      }));
    }
  }

  // Paths are authoring fixtures and also provide step-by-step help if requested.
  const directions={R:[1,0,'➡️','右'],D:[0,1,'⬇️','下'],L:[-1,0,'⬅️','左'],U:[0,-1,'⬆️','上']};
  function step(pos,d,size){
    const [dx,dy]=directions[d],x=pos%size+dx,y=Math.floor(pos/size)+dy;
    return x<0||x>=size||y<0||y>=size?-1:y*size+x;
  }
  function robots(g){
    const paths=[
      ['R D RR DD','RD DR RRD DDR','RDR DRD RDDL DRRU','RRDD DDRR DRRD RDDR'],
      ['RRD DDR RDR DRD','RRDD DDRR RDRD DRDR','RDDL DRRU RRDL DDRU','RDDLU DRRUL RRDDL DDRRU','DRURDD RDLDRR RRDLDR DDRURD'],
      ['RRRD DDDR RRDD RDDR','RRRDD DDDRR RDRDR DRDRD','RRRDDL DDRRRU RDDDRU DRRRDL','RRDLDDR DDRURRD RDDRRUL DRRDDLU','RRRDLDD RDLDDRR DRURRDD RDRDDLL','RRRDDLLU DDRRRUUL RDDDRRUU DRRRDDLL']
    ][g];
    paths.forEach((set,k)=>{
      const size=g===2?4:3;
      const titles=g===0?['向前一步','拐个弯','绕开石头','穿过果园']:['排好箭头','绕开石头','先充电','沿途取货','弯弯小路','修好程序'];
      const items=set.split(' ').map((path,i)=>{
        const route=[0];
        for(const d of path) route.push(step(route.at(-1),d,size));
        const free=series(size*size,j=>j).filter(v=>!route.includes(v));
        const walls=rotate(free,i%free.length).slice(0,Math.min(k+(g===2?1:0),free.length));
        const via=k>=2&&g?route[Math.ceil(path.length/2)]:null;
        const debug=k===5;
        const cue=g===0?'点箭头，走到星星':debug?'修好箭头，先拿电池再到星星':via?'先拿电池，再到星星':'排好箭头，去找星星';
        return {kind:'bot',path,route,size,walls,via,debug,fault:1+2*i,label:titles[k]+' '+(i+1),cue,audio:[cue,g===0?'每点一次走一格。':debug?'点错的箭头就能换方向，再点绿色三角。':'排好后，点绿色三角出发。'],expected:'到达星星'+(via?'并拿到电池':'')};
      });
      chapter(g,'robot','path'+k+'x',['🛞','🪨','🔋','📦','🗺️','🔧'][k],titles[k],items,1);
    });
  }
  for(let g=0;g<3;g++){
    chinese(g);
    english(g);
    math(g);
    robots(g);
  }
  return {courses,chapter,directions,step};
})();
