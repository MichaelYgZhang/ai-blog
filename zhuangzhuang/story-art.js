// A small wordless picture book. The same landmarks carry across each spread.
const StoryArt=(()=>{
  const at=(x,y,w,art)=>`<svg x="${x}" y="${y}" width="${w}" height="${w*.7}">${art}</svg>`;
  const vehicle=(id,x,y,w)=>at(x,y,w,vehicleArt(id));
  const cloud=(x,y,s=1,tone='white')=>`<g transform="translate(${x} ${y}) scale(${s})" fill="${tone}">
    <rect y="17" width="102" height="23" rx="12"/><circle cx="30" cy="19" r="16"/><circle cx="59" cy="14" r="23"/></g>`;
  const tree=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-6" y="-56" width="12" height="56" rx="6" fill="#a56538"/>
    <path d="M-36-58Q-34-108 0-111Q32-109 35-58Q36-32 1-32Q-36-32-36-58" fill="#24986a"/>
    <path d="M-34-59Q-29-106 0-111Q23-107 21-76Q19-40-34-59" fill="#6bc65e"/>
    <path d="M-20-76Q-16-92-5-95" stroke="#bce66c" stroke-width="7" fill="none" stroke-linecap="round"/></g>`;
  const cone=x=>`<g transform="translate(${x} 155)">
    <path d="M-15 33L-4 2Q0-3 4 2L15 33" fill="#ff693b"/><path d="M-10 20H10L7 11H-7" fill="white"/>
    <rect x="-19" width="38" y="31" height="7" rx="3" fill="#ce4835"/></g>`;
  const rain=Array.from({length:19},(_,i)=>`<path d="M${16+i*25} ${56+i*41%67}l-7 14" stroke="#4289bd" stroke-width="5" stroke-linecap="round"/>`).join('');
  const sun=`<circle cx="390" cy="53" r="42" fill="#fff5ae"/><circle cx="390" cy="53" r="34" fill="#ffce41"/>
    <path d="M379 48v4m22-4v4m-17 8q6 6 12 0" fill="none" stroke="#b1672c" stroke-width="5" stroke-linecap="round"/>`;
  const garage=`<path d="M36 163V57H221V163" fill="#ffbd52"/><path d="M62 163V78H193V163" fill="#385878"/>
    <rect x="23" y="32" width="211" height="36" rx="9" fill="#eb6151"/><rect x="24" y="32" width="209" height="9" rx="4" fill="#ff9073"/>
    <path d="M62 87H193M62 100H193" stroke="#80a8b9" stroke-width="9"/>
    <circle cx="127" cy="47" r="28" fill="#fff8e1" stroke="#dc5542" stroke-width="5"/>
    <path d="M114 60L134 40" stroke="#536784" stroke-width="9" stroke-linecap="round"/>
    <path d="M137 26a14 14 0 1 0 11 12l-10 6-7-8z" fill="#536784"/>`;
  const tire=(x,y,r)=>`<g transform="translate(${x} ${y}) scale(${r/40})">
    <circle r="40" fill="#24374e"/><circle r="32" fill="#516482"/><circle r="23" fill="#e0edf4"/><circle r="10" fill="#ef9830"/></g>`;
  const duck=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})" stroke-linejoin="round">
    <path d="M-56 -16Q-32-3-4-16L27-29Q52-23 43-5C28 29-44 29-56-16Z" fill="#ffcc35" stroke="#e88e18" stroke-width="3"/>
    <circle cx="26" cy="-37" r="32" fill="#ffe261" stroke="#e88e18" stroke-width="3"/>
    <path d="M49-32Q85-33 66-22Q50-18 45-26" fill="#fa8129"/>
    <circle cx="35" cy="-42" r="5" fill="#24374e"/><circle cx="37" cy="-44" r="1.8" fill="white"/>
    <ellipse cx="19" cy="-29" rx="8" ry="5" fill="#ffae59"/><path d="M-32-6Q4-21 7-3Q2 12-25 5" fill="#ffea78"/></g>`;
  function scene(id,page){
    const zoo=id==='zoo',repair=id==='garage',wet=zoo?page===1:!repair&&page===0;
    let front='';
    if(zoo){
      front=`<ellipse cx="255" cy="179" rx="204" ry="43" fill="#ebc07a"/>
        <ellipse cx="248" cy="180" rx="188" ry="38" fill="${page===0?'#bd8c56':page===1?'#85d7e8':'#45c4e4'}"/>
        ${page>0?'<path d="M92 176h30m202 19h78m-185-8h45m78-24h29" stroke="white" stroke-width="5" stroke-linecap="round"/>':''}
        ${tree(40,159,1.32)}${tree(441,167,1.25)}
        ${page<2?duck(92,146,1.2):duck(254,163,1.4)}
        ${page===3?duck(169,179,.76)+duck(96,164,.61):''}
        <g fill="#45985c"><ellipse cx="375" cy="180" rx="29" ry="9"/><ellipse cx="324" cy="202" rx="20" ry="6"/></g>
        <path d="M375 180Q348 159 368 164Q375 141 384 164Q407 158 375 180" fill="#ff96b0"/>`;
    }else if(repair){
      front=garage+`<ellipse cx="318" cy="193" rx="139" ry="14" fill="#465775" opacity=".32"/>`;
      if(page===3) front+='<path d="M167 163H266M219 140H276" stroke="white" stroke-width="9" stroke-linecap="round"/>';
      if(page===2) front+='<path d="M275 134l66 57M341 134l-66 57" stroke="#169887" stroke-width="16" stroke-linecap="round"/><path d="M254 134h108M254 195h108" stroke="#16786f" stroke-width="12"/>';
      const car=vehicle('car',page===3?230:180,page===2?-16:26,264);
      front+=page===0?`<g transform="rotate(5 244 169)">${car}</g>
        <path d="M336 178h75v28h-75" fill="#7c8c9d"/>
        <ellipse cx="374" cy="184" rx="40" ry="9" fill="#24374e"/>
        <path d="M419 160l29-18m-26 30h33m-36 11l29 16" stroke="#fc5034" stroke-linecap="round" stroke-width="9"/>`:car;
      if(page===1) front+=tire(122,155,49)+tire(65,174,30);
    }else{
      front=cone(31)+cone(438)+`<ellipse cx="270" cy="193" rx="140" ry="23" fill="${page===3?'#f3c477':'#ad754e'}"/>`;
      if(page===0) front+=vehicle('car',54,62,201);
      if(page===1||page===2) front+=(page===2?vehicle('tow',4,50,215):'')+
        vehicle('car',page===1?134:218,61,225)+'<path d="M142 203Q198 173 263 194Q314 172 400 195Q332 224 142 203" fill="#8f6041"/>';
      if(page===3) front+=vehicle('tow',238,37,230)+vehicle('car',42,67,191);
    }
    return `<svg viewBox="0 0 480 224" aria-hidden="true" class="spread">
      <rect width="480" height="224" fill="${wet?'#acd8e6':repair?'#ffe2ae':'#a8e8ff'}"/>
      ${wet?cloud(209,12,1.45,'#748caa')+cloud(43,14,1.15,'#8198b2'):sun+cloud(52,22,.97)}
      ${cloud(312,42,.69,wet?'#8399b2':'#fffcf3')}
      <path d="M0 125Q77 32 201 128Q327 45 480 102V187H0" fill="#75c7a4"/>
      <path d="M0 120Q145 102 250 148Q373 123 480 132V224H0Z" fill="#aeda6b"/>
      ${tree(27,146,.86)}${tree(416,142,.75)}${tree(461,141,.92)}
      ${zoo?'':`<path d="M0 164H480V224H0" fill="${repair?'#7c8c9d':'#f3c477'}"/>`}
      ${front}${wet?rain:''}</svg>`;
  }
  return {scene};
})();
