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
  {id:'tower', e:'Tower crane', z:'塔吊', p:'[ˈtaʊər kreɪn]', i:'🏗️', job:'我站得高，把材料吊到楼顶！'}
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
