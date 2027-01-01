// Shared with the original vehicle word list. Keep English keys stable for existing records.
const constructionVehicles = [
  {id:'excavator', e:'Excavator', z:'挖掘机', p:'[ˈɛkskəveɪtər]', i:'🦾', job:'我用长长的手臂挖土！'},
  {id:'dump', e:'Dump truck', z:'翻斗车', p:'[dʌmp trʌk]', i:'🪣', job:'我抬起车斗，倒出石头！'},
  {id:'mixer', e:'Concrete mixer', z:'搅拌车', p:'[ˈkɑːnkriːt ˈmɪksər]', i:'🚛', job:'我的大罐子转呀转，搅拌混凝土！'},
  {id:'dozer', e:'Bulldozer', z:'推土机', p:'[ˈbʊldoʊzər]', i:'🚧', job:'我用大铲子把土推平！'},
  {id:'crane', e:'Crane', z:'起重机', p:'[kreɪn]', i:'🏗️', job:'我伸长吊臂，吊起重物！'},
  {id:'roller', e:'Roller', z:'压路机', p:'[ˈroʊlər]', i:'🛣️', job:'我的大滚筒把路压平！'},
  {id:'loader', e:'Loader', z:'装载机', p:'[ˈloʊdər]', i:'🚜', job:'我铲起沙子，装进卡车！'},
  {id:'forklift', e:'Forklift', z:'叉车', p:'[ˈfɔːrklɪft]', i:'📦', job:'我用两根长叉子搬箱子！'},
  {id:'drill', e:'Drilling rig', z:'钻孔机', p:'[ˈdrɪlɪŋ rɪɡ]', i:'🔩', job:'我的钻头转呀转，钻出深深的洞！'},
  {id:'tower', e:'Tower crane', z:'塔吊', p:'[ˈtaʊər kreɪn]', i:'🏗️', job:'我站得高，把材料吊到楼顶！'},
  {id:'backhoe', e:'Backhoe loader', z:'两头忙', i:'🚜', job:'我前面有大铲斗，后面有挖斗，两头都能干活！'},
  {id:'breaker', e:'Rock breaker', z:'破碎锤挖机', i:'🔨', job:'咚咚咚！我用尖尖的大锤敲碎岩石。'},
  {id:'paver', e:'Asphalt paver', z:'摊铺机', i:'🛣️', job:'我一边往前走，一边把沥青铺在路面上。'},
  {id:'grader', e:'Motor grader', z:'平地机', i:'🚧', job:'我的长肚子下面有块刮板，能把地面刮平。'},
  {id:'milling', e:'Road milling machine', z:'铣刨机', i:'⚙️', job:'我用带小齿的滚筒，刨掉破旧的路面。'},
  {id:'water', e:'Water truck', z:'洒水车', i:'💧', job:'我把水洒在路上，让灰尘不再飞起来。'},
  {id:'liner', e:'Road marking truck', z:'划线车', i:'🖌️', job:'我在路面上画出一条条车道线。'},
  {id:'scissor', e:'Scissor lift', z:'剪叉升降机', i:'✂️', job:'我的支架像一把把剪刀，撑起来就能升高平台。'},
  {id:'bucket', e:'Bucket truck', z:'高空作业车', i:'💡', job:'我把小篮子举到路灯旁，方便工人换灯泡。'},
  {id:'pump', e:'Concrete pump truck', z:'混凝土泵车', i:'🏗️', job:'我展开折叠的长管子，把混凝土送到楼上。'},
  {id:'pile', e:'Pile driver', z:'打桩机', i:'🔨', job:'我把长长的桩打进地下，帮大楼打好基础。'},
  {id:'flatbed', e:'Flatbed truck', z:'平板车', i:'🚛', job:'我的车板又长又平，能运走大机器。'},
  {id:'log', e:'Log truck', z:'运木车', i:'🪵', job:'我的车身两边有立柱，能拦住圆滚滚的木头。'},
  {id:'tele', e:'Telehandler', z:'伸缩臂叉装车', i:'📦', job:'我的长臂能伸出去，把货物叉到高处。'},
  {id:'tractor',e:'Tractor',z:'拖拉机',p:'[ˈtræktər]',i:'🚜',job:'我拉着犁翻开泥土，帮农民准备播种。'},
  {id:'mini',e:'Mini excavator',z:'迷你挖掘机',i:'🪣',job:'我能开进小院子，挖一条窄窄的水沟。'},
  {id:'wheeled',e:'Wheeled excavator',z:'轮式挖掘机',i:'🛞',job:'我能沿着马路换地方，停稳了就挖沟修水管。'},
  {id:'grab',e:'Grapple excavator',z:'抓料机',i:'🦾',job:'我张开大爪子抓住木头，把它搬进卡车。'},
  {id:'crawler',e:'Crawler crane',z:'履带吊',i:'🏗️',job:'我的宽履带能分散重量，让我在工地上稳稳地吊钢梁。'},
  {id:'knuckle',e:'Truck-mounted crane',z:'随车吊',i:'🪝',job:'我用折叠吊臂把货物吊上自己的车厢，再运走。'},
  {id:'skid',e:'Skid-steer loader',z:'滑移装载机',i:'🚜',job:'两边车轮转得不一样快，我就能在小地方转身铲土。'},
  {id:'saw',e:'Road saw',z:'路面切割机',i:'🛣️',job:'我用转动的大圆片在路面切出整齐的缝，方便修路。'},
  {id:'plow',e:'Snowplow',z:'除雪车',i:'❄️',job:'下雪后，我用前面的弯铲把雪推到路边。'},
  {id:'fog',e:'Mist cannon truck',z:'雾炮车',i:'💦',job:'我把水吹成细雾，小水滴碰到灰尘，帮它落到地上。'},
];

// Toy construction fleet, drawn in a shared 360 × 240 coordinate system.
function vehicleArt(id) {
  const ink='#203650', steel='#536d86', yellow='#ffb719', gold='#ed8115', sky='#95e3fc';
  const rect=(x,y,w,h,fill,r=5)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`;
  const path=(d,fill='none',width=5,stroke=ink)=>`<path d="${d}" fill="${fill}" stroke-width="${width}" stroke="${stroke}"/>`;
  const dot=(x,y,r,fill)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
  const group=(transform,art)=>`<g transform="${transform}">${art}</g>`;
  const wheel=(x,r=33)=>group(`translate(${x} ${224-r}) scale(${r/33})`,
    dot(0,0,33,ink)+dot(0,0,26,steel)+dot(0,0,18,'#d8ebf0')+dot(0,0,8,yellow));
  const tracks=rect(51,174,201,49,ink,25)+rect(58,181,187,35,steel,18)+
    [79,117,153,189,225].map(x=>dot(x,198,14,'#b1c7d7')+dot(x,198,4,ink)).join('');
  const light=rect(24,-9,18,15,'#ff643e',6)+rect(20,1,26,4,ink);
  const cab=(x,y,color=yellow,s=1)=>group(`translate(${x} ${y}) scale(${s})`,
    light+path('M0 94V14Q0 4 11 4H61Q72 4 75 16L90 69V94Z',color)+
    path('M10 64V16H59Q65 16 67 25L78 64Z',sky)+
    path('M16 36L30 22M17 51L46 22','none',5,'#e5faff')+
    [40,60].map(x=>dot(x,43,4,ink)).join('')+path('M44 53q6 6 12 0','none',3)+
    rect(10,74,14,2,ink)+rect(-3,1,79,8,color));
  const vents=(x,y)=>[0,10,20].map(dx=>rect(x+dx,y,2,16,ink)).join('');
  const chassis=(color)=>rect(33,139,286,49,color,10)+rect(28,174,301,16,steel)+
    rect(304,155,14,10,'#fff7bc')+wheel(73)+wheel(144)+wheel(269);
  const hook=path('M0 0v40m0 12v7q-14 9 0 15q9 2 10-8')+rect(-9,36,18,18,'#ff6837');
  const beacon=rect(134,32,42,20,'#ff534c')+rect(174,32,40,20,'#4297ff');
  const face=dot(196,87,4,ink)+dot(216,87,4,ink)+path('M200 98q6 7 12 0','none',3);
  const stripe=(y,color)=>path(`M41 ${y}H310`,'none',10,color);
  const bumper=rect(302,143,23,15,'#fff5b6')+rect(26,172,305,17,steel,8);
  let art;
  switch(id) {
    case 'tractor':
      art=path('M55 176L12 164 9 203H41L62 175',steel)+cab(89,42,'#7ece43')+
        rect(158,109,143,65,'#77c83b',18)+rect(222,55,15,56,steel)+rect(219,52,22,10,ink)+
        vents(248,124)+rect(270,136,26,13,'#fffda8')+wheel(106,62)+wheel(265,37);
      break;
    case 'mini':case 'wheeled':case 'grab':{
      const small=id==='mini',claw=id==='grab',body=claw?'#4ac2af':small?'#ffa939':'#ff7548';
      const base=small?group('translate(21 51) scale(.77)',tracks):
        rect(30,151,208,44,steel)+wheel(70,36)+wheel(196,36);
      const boom=claw?'M149 141L182 30 283 48V105':small?'M156 161L207 72 264 137':'M155 134L210 33 291 132';
      art=base+rect(39,117,141,47,body)+vents(55,133)+cab(88,small?81:55,body,small ? .85 : 1)+
        path(boom,'none',23)+path(boom,'none',13,body)+
        (claw?path('M283 100Q209 138 259 188L250 156 283 132 314 156 306 188Q358 138 283 100Z',yellow)+dot(283,111,10,steel):
          group(small?'translate(263 131) scale(.84)':'translate(289 128)',
            path('M-10 1H15Q44 65 0 73L-51 57 -10 49Z',body)+dot(1,12,7,steel)));
      break;
    }
    case 'skid':
      art=cab(121,49,'#ffd553')+rect(47,122,169,56,'#fb7643')+path('M137 66v42M154 65v43M128 85h64')+
        path('M71 161L60 84 220 141 269 192','none',26)+path('M71 161L60 84 220 141 269 192','none',14,'white')+
        wheel(95,39)+wheel(190,39)+path('M249 140Q280 196 333 201L331 218H256Z',steel);
      break;
    case 'crawler':
      art=tracks+rect(41,118,160,56,yellow)+cab(111,73)+vents(54,130)+
        path('M70 116L85 52 282 24')+
        group('translate(162 133) rotate(-40)',rect(0,-15,172,30,'#ffd658')+
          path('M3 13L23 -13 45 13 67 -13 89 13 111 -13 133 13 155 -13 169 13','none',4))+
        group('translate(293 29)',hook);
      break;
    case 'knuckle':
      art=chassis('#45a1ff')+cab(230,65,'#45a1ff')+rect(29,92,127,57,'#9bddfb')+
        path('M183 134L130 24 46 57','none',22)+path('M183 134L130 24 46 57','none',12,'#f85c3e')+
        dot(130,27,13,steel)+group('translate(44 59) scale(.73)',hook);
      break;
    case 'saw':
      art=path('M137 158L77 60H31','none',14)+rect(74,94,139,83,'#f45133')+
        rect(100,71,67,25,steel)+vents(97,115)+rect(54,151,212,31,yellow)+wheel(96,33)+
        dot(251,159,65,'#cfdee6')+dot(251,159,35,steel)+dot(251,159,10,yellow)+
        path('M177 146A75 75 0 0 1 326 146Z',yellow)+path('M205 192l12 -9M251 204v12M288 183l14 10');
      break;
    case 'plow':
      art=rect(31,86,151,87,'#ff8345')+cab(162,66,'#ff8345')+rect(32,156,226,29,steel)+
        rect(51,110,91,21,'white')+wheel(75,39)+wheel(197,39)+
        path('M255 126L319 116Q288 176 346 209L283 218Q240 183 255 126Z',yellow)+
        path('M8 214Q20 183 38 214M280 212Q286 176 300 193Q315 164 328 193Q346 187 354 218H280Z','white');
      break;
    case 'fog':
      art=chassis('#3ebee1')+cab(224,63,'#52c8f2')+rect(82,96,123,50,sky)+
        group('translate(136 68) rotate(22)',rect(-55,-25,135,50,'#64cffa')+rect(-65,-33,27,66,'white')+vents(36,-9))+
        dot(51,26,7,sky)+dot(33,14,6,sky)+dot(17,40,9,sky)+dot(44,52,4,sky);
      break;
    case 'electric':case 'sedan':case 'hatchback':case 'sports':case 'offroad':{
      const paint={electric:'#5ed6a0',sedan:'#556edb',hatchback:'#ff86ae',sports:'#f05140',offroad:'#9dbc43'}[id];
      const low=id==='sports',tall=id==='offroad',short=id==='hatchback';
      const x=short?90:40,y=tall?34:low?86:55;
      const roof=`M${x+14} 131L${x+32} ${y+10}Q${x+37} ${y} ${x+52} ${y}H210Q235 ${y} 270 130Z`;
      art=path(roof,paint)+path(`M${x+33} 113L${x+48} ${y+13}H168V113Z`,sky)+
        path(`M181 ${y+13}H210Q226 ${y+14} 248 113H181Z`,sky)+group(low?'translate(0 16)':'',face)+
        path(`M${x} 119H261Q314 119 329 149V178H${x}Z`,paint)+rect(x,129,13,12,'#ffb329')+rect(305,139,18,9,'white')+
        rect(x-6,170,340-x,14,steel);
      if(id==='electric') art+=path('M174 126H203L189 143H205L170 170 178 151H164Z','white',3);
      if(id==='sedan') art+=path('M169 119v48M119 128h15M193 128h15');
      if(short) art+=rect(99,51,35,9,paint)+path('M174 127h18');
      if(low) art+=path('M48 126L18 88H82','none',10)+path('M103 138H260L220 158H110Z','white');
      if(tall) art+=rect(21,70,31,75,steel)+rect(78,16,142,18,steel)+rect(99,5,61,20,yellow);
      const tire=tall?46:low?31:35;
      art+=wheel(x+43,tire)+wheel(265,tire);break;
    }
    case 'minivan':case 'minibus':case 'shuttle':{
      const open=id==='shuttle',small=id==='minivan',paint=small?'#8d85ed':open?'#2abb93':'#ffad35';
      art=rect(32,small?65:41,256,139-(small?24:0),paint,24)+
        [46,101,156].map(x=>rect(x,small?76:56,45,small?45:64,open?'#fffae3':sky)).join('')+
        path(`M210 ${small?66:42}H269Q286 ${small?66:42} 316 137V177H210Z`,paint)+
        path(`M221 ${small?76:56}H267L293 120H221Z`,sky)+group('translate(38 10)',face)+
        (open?rect(22,26,279,21,'#fff1ac')+[49,104,159].map(x=>path(`M${x} 89v27h25`,'none',10,'#ff8753')).join(''):
        small?path('M153 127v43M171 139h16M110 139h16'):stripe(144,'#fff7bb'))+
        bumper+wheel(80)+wheel(268);break;
    }
    case 'cold':case 'courier':case 'moving':case 'ladder':{
      const paint={cold:'#33b8fc',courier:'#fdc333',moving:'#8d75cc',ladder:'#f04b49'}[id];
      art=chassis(paint)+cab(227,68,paint)+rect(30,id==='moving'?24:56,189,id==='moving'?128:98,paint);
      if(id==='cold') art+=rect(153,38,56,34,'white')+vents(170,45)+
        path('M108 68v74M76 86l64 38M76 124l64-38M94 74l14 11 14-11M94 136l14-11 14 11','none',7,'white');
      if(id==='courier') art+=rect(80,73,88,65,'#ffdca4')+rect(111,73,25,32,'white')+path('M42 94h20M47 109h16M50 124h13');
      if(id==='moving') art+=rect(74,54,98,60,'#87e2d9',15)+rect(59,87,128,42,'#cff8e4',12)+path('M75 129v12M171 129v12M87 103h71');
      if(id==='ladder') art+=dot(128,106,33,'white')+dot(128,106,19,steel)+
        group('translate(35 65) rotate(-12)',rect(0,0,252,24,'#e2e9f9')+Array.from({length:12},(_,i)=>path(`M${10+20*i} 0v24`)).join(''));
      break;
    }
    case 'convertible': case 'pickup': {
      const open=id==='convertible', paint=open?'#f973b8':'#26b497';
      art=(open?rect(78,90,17,58,steel)+rect(159,85,19,55,steel):
        path('M125 138V61Q127 49 142 49H213L253 132Z',paint)+rect(139,64,29,53,sky))+
        path('M180 118V64H209L240 118Z',sky)+face+
        path('M27 118H251Q320 119 321 155V180H27Z',paint)+
        (open?stripe(147,'#ffe8f8'):rect(28,110,94,18,steel)+path('M128 124v44M148 136h16'))+
        bumper+wheel(84)+wheel(266);
      break;
    }
    case 'double': case 'coach': {
      const double=id==='double', paint=double?'#fe4c46':'#785bd3';
      art=rect(26,double?16:50,294,double?169:135,paint,25)+
        [41,89,137,185].map(x=>rect(x, double?88:66,39,double?42:54,sky)).join('')+
        rect(234,double?88:66,75,double?42:54,sky)+group('translate(63 12)',face)+
        (double?[41,89,137,185,233].map(x=>rect(x,31,x===233?76:39,40,sky)).join('')+stripe(145,'#ffe8a5'):
          rect(116,136,115,36,'#d9d4ff')+path('M173 137v33M134 146h15M195 146h15'))+
        bumper+wheel(76)+wheel(270);
      break;
    }
    case 'camper': case 'mail': case 'food': case 'icecream': {
      const paint={camper:'#ffe4aa',mail:'#48c88c',food:'#ffbc45',icecream:'#ff98c8'}[id];
      art=cab(228,64,paint)+chassis(paint)+rect(29,54,194,100,paint,12);
      if(id==='camper') art+=rect(27,25,265,35,'#fff0c9',14)+rect(46,78,92,48,sky)+
        path('M92 79v45')+rect(153,69,52,85,'#fff')+rect(163,80,32,32,sky)+dot(166,130,3,ink);
      if(id==='mail') art+=rect(65,74,118,64,'white')+path('M67 77l57 39 57-39');
      if(id==='icecream'||id==='food'){
        art+=rect(51,72,147,60,'#fffee6')+rect(43,124,162,12,steel)+
          Array.from({length:7},(_,i)=>rect(44+i*23,55,23,30,i%2?'white':'#ff6352',7)).join('');
        art+=id==='icecream'?path('M97 53L125 109 151 53Z','#e7a753')+
          dot(124,38,29,'#fff2c5')+rect(89,50,70,17,'#ff9fca',8):
          rect(76,23,94,77,'#ffa535',30)+rect(70,60,108,17,'#8d492c')+rect(68,50,113,11,'#88d25a');
      }
      break;
    }
    case 'tow':
      art=cab(219,54,'#ff8442')+chassis('#ff8442')+
        path('M193 136L87 47H30','none',25)+path('M193 136L87 47H30','none',15,yellow)+
        path('M66 135L116 72','none',11)+dot(176,124,16,steel)+group('translate(31 52)',hook);
      break;
    case 'sweeper':
      art=rect(54,56,141,109,'#6ad3c5',13)+vents(84,75)+cab(199,56,'#33b9d0')+
        rect(46,146,231,33,'#40b7c3')+wheel(92)+wheel(210)+path('M255 164l44 23','none',13)+
        path('M270 185L254 220H341L326 185Z','#ff9539')+rect(267,177,62,16,steel)+path('M285 199l-6 19M298 199v20M312 199l6 19');
      break;
    case 'tanker': case 'water': {
      const water=id==='water', paint=water?'#3cb8fc':'#ff7448';
      art=cab(226,62,paint)+chassis(paint)+rect(29,53,188,92,'#e0eef6',41)+
        rect(94,40,59,15,steel)+rect(72,54,13,91,paint)+rect(166,54,13,91,paint);
      if(water) art+=path('M124 64Q82 120 124 125Q166 120 124 64Z',paint)+
        path('M32 112L16 126V148','none',10)+path('M16 157v52M25 158l12 37M8 157L3 179','none',6,paint);
      else art+=path('M124 68L155 99 124 130 93 99Z',yellow);
      break;
    }
    case 'carrier': case 'flatbed': case 'log': case 'liner': {
      art=cab(225,71,id==='carrier'?'#418ae9':yellow)+chassis(steel)+rect(19,132,202,15,yellow);
      if(id==='carrier'){
        const mini=paint=>rect(19,24,154,30,paint,13)+path('M50 24L71 4H118L143 24Z',sky,4)+dot(55,54,11,ink)+dot(139,54,11,ink);
        art+=rect(20,64,199,10,steel)+group('translate(26 0)',mini('#fb5b62'))+group('translate(26 72) scale(.91)',mini('#5bcb97'));
      }
      if(id==='flatbed') art+=path('M23 137L7 81','none',12)+rect(60,102,115,30,'#b6c7db')+path('M86 103v29M151 103v29');
      if(id==='log') art+=[62,90,118].map(y=>rect(26,y-13,178,26,'#b96938',13)+dot(39,y,12,'#ffce84')).join('')+
        rect(69,42,12,89,steel)+rect(167,42,12,89,steel);
      if(id==='liner') art+=rect(42,64,66,69,'white')+rect(127,64,66,69,yellow)+path('M70 63V45H20V188','none',10)+
        path('M11 194L4 211H36L27 194Z',yellow)+path('M8 221H40M61 221H101M122 221H162','none',8,'#ffae14');
      break;
    }
    case 'backhoe':
      art=cab(121,67,yellow,.88)+rect(85,135,170,41,yellow)+wheel(128,45)+wheel(223,31)+
        path('M102 151L49 39 31 156M188 133L249 124 293 189','none',22)+
        path('M102 151L49 39 31 156M188 133L249 124 293 189','none',12,yellow)+
        path('M17 150Q0 208 78 187L50 175 42 151Z',gold)+path('M274 151Q309 201 348 207L296 217 267 190Z',gold)+dot(48,40,8,steel);
      break;
    case 'breaker':
      art=tracks+cab(93,71,'#ff9742')+rect(43,113,69,52,'#ff9742')+vents(63,130)+
        path('M165 142L213 39 291 75V132','none',32)+path('M165 142L213 39 291 75V132','none',20,yellow)+
        dot(214,39,10,steel)+path('M277 147H306L291 218Z',steel)+rect(266,106,50,68,'#ff674d')+path('M269 133H313');
      break;
    case 'paver': case 'milling':
      art=tracks+cab(105,49,'#47bcc4')+rect(60,129,199,47,'#47bcc4')+vents(79,139);
      if(id==='paver') art+=path('M206 95H342L297 176H217Z',yellow)+rect(15,201,66,18,steel)+path('M74 157L37 204','none',14);
      else art+=path('M215 145L326 36','none',24)+path('M215 145L326 36','none',12,steel)+
        dot(158,183,39,yellow)+dot(158,183,20,steel)+Array.from({length:10},(_,i)=>group('rotate('+i*36+' 158 183)',rect(153,141,10,13,ink))).join('');
      break;
    case 'grader':
      art=cab(74,63)+rect(20,120,134,47,yellow)+vents(35,131)+path('M140 141H254L306 182','none',22)+
        path('M140 141H254L306 182','none',13,yellow)+wheel(54,29)+wheel(120,29)+wheel(302,29)+
        path('M198 146V191M223 146V191','none',10)+path('M161 180L252 171 261 201 174 219Z',gold);
      break;
    case 'scissor':
      art=rect(62,160,233,40,'#5095ed')+wheel(95,26)+wheel(261,26)+
        path('M90 160L268 108 90 56M268 160L90 108 268 56','none',13,steel)+dot(179,134,7,yellow)+dot(179,82,7,yellow)+
        rect(61,43,236,16,'#ff7148')+path('M72 43V10H286V43M146 10V43M218 10V43','none',6);
      break;
    case 'bucket': case 'pump':
      art=cab(213,85,'#f36742',.84)+chassis('#f36742')+rect(57,108,83,39,yellow);
      if(id==='bucket') art+=path('M95 115L174 33 265 49','none',23)+path('M95 115L174 33 265 49','none',13,yellow)+
        dot(174,33,10,steel)+rect(256,20,65,51,'#fff3ad')+path('M256 39H321');
      else art+=path('M96 113L32 36 192 16 321 62V145','none',15)+path('M96 113L32 36 192 16 321 62','none',9,'#ff8052')+
        dot(32,36,10,steel)+dot(192,16,10,steel)+rect(312,137,18,21,steel);
      break;
    case 'pile':
      art=tracks+cab(103,75,yellow)+rect(45,115,65,53,yellow)+vents(61,128)+
        path('M182 142L229 24V162Z',steel)+rect(216,12,20,158,'#ff7448')+
        rect(252,99,29,123,'#d7dee8')+rect(235,24,63,78,yellow)+path('M241 43l15 19 18-19 17 19');
      break;
    case 'tele':
      art=cab(74,76,'#80cc4b')+rect(35,140,185,46,'#80cc4b')+wheel(76,38)+wheel(193,38)+
        path('M130 146L268 43V117H340','none',10)+path('M127 146L223 77','none',27)+
        path('M127 146L223 77','none',17,'#80cc4b')+rect(277,53,59,59,'#ecae57')+rect(299,53,14,19,'#ffe2a5');
      break;
    case 'car': case 'taxi': case 'police': case 'suv': case 'race': {
      const paint={car:'#ff5b50',taxi:yellow,police:'#ffffff',suv:'#349afa',race:'#ff8242'}[id];
      const tall=id==='suv', race=id==='race';
      const roof=tall?'M42 136V71Q42 43 67 43H202Q240 43 267 130Z':
        'M63 142L99 71Q108 52 135 52H207Q234 52 270 137Z';
      const body=path(roof,paint)+
        path(tall?'M58 111V65Q58 58 69 58H162V111Z':'M96 111L116 75Q120 68 133 68H162V111Z',sky)+
        path('M177 68H207Q226 68 245 111H177Z',sky)+
        path('M125 96L139 79M139 100L151 85','none',6,'#e9fbff')+face+
        path('M35 128Q43 117 77 117H254Q318 117 324 147V179H32Q18 162 35 128Z',paint)+
        rect(29,137,15,18,'#ff9a37')+rect(152,126,17,4,ink);
      art=(id==='police'?beacon:id==='taxi'?rect(146,30,52,22,yellow)+rect(157,38,28,4,ink):'')+
        (race?rect(33,95,14,61,ink)+rect(14,87,57,13,'#ef3938')+group('translate(0 49) scale(1 .72)',body):body)+
        (id==='police'?stripe(152,'#2361c5')+path('M167 138H199V157L183 170 167 157Z',yellow):
         id==='taxi'?Array.from({length:7},(_,i)=>rect(132+i*13,144+i%2*12,12,12,ink,0)).join(''):
         race?path('M162 132H194L181 147H201L161 178 170 155H149Z','#fff'): '')+
        bumper+wheel(88,tall?41:35)+wheel(266,tall?41:35);
      break;
    }
    case 'school': case 'bus': case 'van': {
      const color=id==='school'?yellow:id==='bus'?'#24c7be':'#b6a4ff';
      const windows=[51,101,151].map(x=>rect(x,64,42,52,sky)).join('');
      art=rect(33,44,234,142,color,21)+
        path('M204 45H262Q285 45 297 83L321 136V178H204Z',color)+
        (id==='van'?rect(52,66,137,92,'#d7ccff',12)+rect(160,107,16,4,ink):windows)+
        path('M209 64H263Q278 64 292 115H209Z',sky)+group('translate(20 0)',face)+
        (id==='school'?stripe(146,ink)+rect(100,31,95,19,yellow):id==='bus'?stripe(146,'white'):'')+
        bumper+wheel(86)+wheel(266);
      break;
    }
    case 'fire': case 'ambulance': case 'truck': case 'garbage': {
      const color={fire:'#ff4944',ambulance:'#fff',truck:'#468fee',garbage:'#5ac684'}[id];
      art=rect(36,58,176,109,color,10)+cab(221,61,color)+chassis(color);
      if(id==='fire') art+=rect(47,89,151,57,'#e2eef6')+dot(88,115,23,steel)+dot(88,115,13,'white')+
        rect(36,31,246,23,'#dceeff')+Array.from({length:10},(_,i)=>path(`M${48+i*24} 32v21`)).join('');
      if(id==='ambulance') art+=path('M110 75H137V94H156V119H137V138H110V119H91V94H110Z','#ff4646',0)+stripe(157,'#ff4646');
      if(id==='truck') art+=rect(53,76,139,51,'#a3dfff')+path('M84 102H159M145 89L159 102 145 115');
      if(id==='garbage') art+=path('M38 58L16 116 38 158Z',steel)+rect(62,69,127,65,'#defae2')+
        path('M96 117L122 82 151 117H96Z','none',9,'#328759');
      break;
    }
    case 'excavator':
      art=tracks+rect(92,152,110,23,steel)+rect(30,110,124,53,yellow,14)+
        rect(30,136,101,27,gold,9)+rect(42,144,76,10,ink)+vents(51,121)+cab(109,69)+
        path('M180 145L214 52 272 25','none',9)+path('M180 145L214 52','none',16,steel)+
        path('M159 145L207 66Q210 59 222 54L291 23Q305 20 307 37L304 125H286L280 55 235 82 204 158Z',yellow)+
        path('M178 135L222 69 281 39','none',5,'#ffe97c')+
        path('M311 45L318 114 302 137','none',7)+path('M288 92L295 149', 'none',11,steel)+
        dot(181,144,13,steel)+dot(181,144,5,'#c4dfec')+dot(294,37,8,steel)+
        '<g class="bucket">'+path('M289 130L317 143Q340 184 296 197L251 184 278 173Z',yellow)+
        path('M307 151Q330 187 296 197L251 184 278 173 296 183Z',gold)+
        path('M251 184L243 177M261 180L253 174M270 176L263 170','none',7)+dot(296,145,8,steel)+'</g>';
      break;
    case 'dump':
      art=cab(221,62,'#ff6641')+chassis('#f95535')+
        path('M22 84L50 58 81 76 116 41 157 67 178 50 206 79Z',steel)+
        path('M15 75H190L207 45H250V59H222L207 147H55Z',yellow)+
        path('M53 133H209L207 147H55Z',gold)+
        path('M66 91l12 28M101 91l8 28M136 91l5 28M171 91v28','none',9,gold);
      break;
    case 'mixer':
      art=cab(224,62,'#2296f4')+chassis('#2296f4')+
        path('M35 58L19 32H72L53 59V137H35Z',steel)+
        group('rotate(18 139 96)',path('M45 66L107 32H161Q179 32 186 45L223 94 190 142Q184 151 165 151H110L45 116Z','#fff')+
        path('M61 60L98 39Q149 72 141 148H111Q117 88 61 60ZM136 35H165Q209 81 188 141L166 148Q180 86 136 35Z','#24a7f7',0));
      break;
    case 'dozer':
      art=cab(75,51)+rect(170,67,12,64,steel)+rect(166,65,19,9,ink)+
        rect(41,121,197,57,yellow,13)+vents(190,133)+tracks+
        path('M164 180L281 191','none',21)+path('M164 180L281 191','none',11,gold)+
        path('M214 132L283 165','none',12)+path('M260 114L307 109Q286 178 338 212L277 219Q231 177 260 114Z',yellow)+
        path('M266 207L324 198 338 212 277 219Z',steel);
      break;
    case 'crane':
      art=rect(54,102,140,50,'#f85036')+cab(226,84,'#ff6641',.85)+chassis(yellow)+
        path('M115 116L305 24','none',25)+path('M115 116L305 24','none',14,steel)+
        path('M72 113L199 49 214 79 114 139Z',yellow)+dot(98,118,13,steel)+
        group('translate(306 30)',hook)+dot(306,26,12,yellow);
      break;
    case 'roller':
      art=cab(90,53,'#54ca9d')+rect(31,125,170,59,'#46bf8b',15)+vents(51,138)+wheel(89,41)+
        dot(251,166,57,steel)+dot(251,166,46,'#aec9d7')+dot(251,166,32,'#d3e5ef')+
        rect(153,154,113,28,yellow,12)+dot(249,168,9,steel);
      break;
    case 'loader':
      art=cab(86,53,'#ff8b28')+rect(21,119,181,61,'#ff8b28',16)+vents(38,136)+
        path('M147 143L211 123 279 192','none',24)+path('M147 143L211 123 279 192','none',14,yellow)+
        wheel(73,43)+wheel(184,40)+path('M248 174L252 126Q285 198 340 208L333 219H280Q246 219 248 174Z',yellow)+
        dot(269,189,9,steel);
      break;
    case 'forklift':
      art=cab(98,57,'#40bef4')+rect(56,127,148,59,'#36ace6',18)+vents(74,142)+
        rect(205,34,16,166,steel)+path('M224 99V181H332','none',11)+wheel(94,29)+wheel(189,33)+
        rect(235,99,83,75,'#f3a552')+rect(266,99,21,31,'#ffde94',1);
      break;
    case 'drill':
      art=tracks+cab(110,74,'#fc6344')+rect(47,123,66,48,'#fa593a')+vents(65,136)+
        path('M188 158L235 43V160Z',steel)+rect(222,16,22,162,yellow)+
        path('M272 58V202L272 210','none',12)+rect(240,25,51,51,'#ff6641')+
        [85,109,133,157,181].map(y=>group(`translate(272 ${y})`,path('M-17 0l34 15v10L-17 10Z',steel,4))).join('');
      break;
    case 'tower':
      art=path('M64 63L126 12 303 65M126 12V65')+rect(107,50,37,160,yellow)+
        path('M109 72L142 103 109 135 142 167 109 201')+
        rect(34,64,286,20,yellow)+path('M44 65l20 17 20-17 20 17 20-17 20 17 20-17 20 17 20-17 20 17 20-17 20 17 20-17 20 17', 'none',3)+
        rect(38,83,47,32,steel)+rect(63,203,130,20,steel)+cab(144,86,yellow,.59)+
        group('translate(274 86)',hook);
      break;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" viewBox="0 0 360 240" stroke="${ink}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
    <ellipse cx="180" cy="222" rx="158" ry="10" fill="#68412c" opacity=".18" stroke="none"/>${art}</svg>`;
}
