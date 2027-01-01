// Each subject has its own guide. All artwork is local.
function guide(name) {
  const face = `<g fill="#253558">
    <ellipse cx="98" cy="105" rx="6" ry="9"/><ellipse cx="152" cy="105" rx="6" ry="9"/>
    <g fill="white"><circle cx="100" cy="102" r="2"/><circle cx="154" cy="102" r="2"/></g>
    <path d="M114 119Q125 134 136 119" stroke="#253558" stroke-linecap="round" stroke-width="5" fill="none"/>
    <g fill="#ff8986"><ellipse cx="82" cy="120" rx="10" ry="6"/><ellipse cx="168" cy="120" rx="10" ry="6"/></g></g>`;
  const figures={
    en:`<g fill="#fa8536" stroke="#de5e27" stroke-width="3">
    ${Array.from({length:10},(_,i)=>`<circle transform="rotate(${36*i} 125 96)" cx="125" cy="33" r="29"/>`).join('')}
    </g><circle fill="#fa8536" cx="125" cy="96" r="81"/>
    <g fill="#ffcf51"><circle cx="72" cy="57" r="21"/><circle cx="178" cy="57" r="21"/>
    <rect x="61" y="42" width="128" height="116" rx="56"/></g>
    <path fill="#f3912e" d="M112 42q5 44 36 25-13-3-13-25"/>
    <ellipse fill="#fff4ce" cx="125" cy="125" rx="25" ry="22"/>
    <path fill="#743c32" d="M116 110q9-5 18 0l-9 10Z"/>${face}`,
    zh:`<g fill="#243458"><circle cx="68" cy="54" r="32"/><circle cx="182" cy="54" r="32"/></g>
    <rect x="42" y="37" width="166" height="127" fill="#fff" rx="63"/>
    <g fill="#354163"><ellipse transform="rotate(33 94 102)" cx="94" cy="102" rx="18" ry="25"/>
    <ellipse transform="rotate(-33 156 102)" cx="156" cy="102" rx="18" ry="25"/></g>
    ${face}<g fill="white"><circle cx="97" cy="100" r="5"/><circle cx="153" cy="100" r="5"/></g>
    <path fill="#429e68" d="M118 44Q76 34 90 8Q124 10 118 44M118 42Q119 2 160 12Q151 44 118 42"/>`,
    math:`<g fill="#5f94df"><circle cx="55" cy="92" r="47"/><circle cx="195" cy="92" r="47"/></g>
    <g fill="#ffa8b9"><circle cx="55" cy="92" r="32"/><circle cx="195" cy="92" r="32"/></g>
    <rect x="61" y="31" width="128" height="129" fill="#84c4ff" rx="60"/>${face}
    <path d="M126 128Q127 182 165 144" fill="none" stroke="#508edc" stroke-width="28" stroke-linecap="round"/>
    <path d="M124 126Q127 173 163 141" fill="none" stroke="#84c4ff" stroke-width="23" stroke-linecap="round"/>
    <path fill="#ff8042" d="M90 41L119 4 151 37Z"/><circle cx="119" cy="10" r="9" fill="#f85055"/>`,
    robot:`<path stroke="#474d9c" stroke-width="9" d="M125 20v40"/><circle fill="#ffcb32" cx="125" cy="19" r="13"/>
    <rect x="25" y="79" width="200" height="46" fill="#7062cc" rx="15"/>
    <rect x="42" y="43" width="166" height="119" rx="44" fill="#dce0ff"/>
    <rect x="42" y="38" width="166" height="116" rx="44" fill="white"/>
    <rect x="57" y="59" width="136" height="79" rx="36" fill="#293965"/>
    ${face.replaceAll('#253558','#72f5ee')}`
  };
  if(name==='science') figures.science=owl();
  if(name==='create') figures.create=palette();
  return `<svg viewBox="0 0 250 178" aria-hidden="true">
    <path fill="#fff" opacity=".85" d="M30 20l4 12 12 4-12 4-4 12-4-12-12-4 12-4zm191 17 3 8 9 3-9 3-3 9-3-9-9-3 9-3z"/>
    ${figures[name]}</svg>`;
}
function illustration(word) {
  if(word.id) return vehicleArt(word.id);
  return `<span class="emoji" aria-hidden="true">${word.i}</span>`;
}

// The three silhouettes match the spoken clues on the grade screen.
function gradePlant(i){
  const leaves=`<path fill="#49c579" d="M100 87Q97 52 60 56Q60 89 100 87Z"/>
    <path fill="#71d969" d="M100 80Q107 45 139 48Q138 83 100 80Z"/>`;
  const tops=[
    `<path fill="#52c67c" d="M100 72Q102 27 46 32Q49 76 100 72Z"/>
     <path fill="#8bdf61" d="M100 60Q101 13 152 16Q151 62 100 60Z"/>
     <path fill="none" stroke="#28996b" d="M75 55l25 17 26-37"/>`,
    `${leaves}<path fill="#fa8197" stroke="#cf4763" d="M73 20Q82 21 88 29L100 12L113 29Q119 21 127 20L127 36Q127 61 100 61Q73 61 73 36Z"/>
     <path fill="none" stroke="white" d="M82 35q0 11 8 14"/>`,
    `${leaves}<g fill="#ffcf38" stroke="#f39a22" stroke-width="2">
      ${Array.from({length:10},(_,n)=>`<ellipse cx="100" cy="17" rx="9" ry="13" transform="rotate(${36*n} 100 36)"/>`).join('')}
      <circle fill="#ff9855" cx="100" cy="36" r="18"/></g>
     <path fill="none" stroke="#ffe69b" stroke-width="5" stroke-dasharray="0 9" d="M91 32h18M95 40h12"/>`
  ];
  return `<svg viewBox="0 0 200 157" aria-hidden="true">
    <ellipse cx="100" cy="146" rx="62" ry="8" fill="#30516b" opacity=".14"/>
    <g stroke="#218861" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">
      <path stroke-width="7" d="M100 105V${i===0?58:50}"/>${tops[i]}</g>
    <g stroke="#ac5034" stroke-width="4"><path fill="#ff995e" d="M50 99L58 133Q61 146 76 146H124Q139 146 142 133L150 99Z"/>
      <rect fill="#ffc182" x="44" y="88" width="112" height="17" rx="8"/></g>
    <g fill="#233452"><ellipse cx="80" cy="120" rx="4" ry="6"/><ellipse cx="120" cy="120" rx="4" ry="6"/></g>
    <path fill="none" stroke="#233452" stroke-width="4" stroke-linecap="round" d="M92 125q8 10 16 0"/>
    <g fill="#ff6654"><ellipse cx="72" cy="129" rx="7" ry="4"/><ellipse cx="128" cy="129" rx="7" ry="4"/></g>
    <path fill="#fff" d="M26 60l4 11 11 4-11 4-4 11-4-11-11-4 11-4zm140-37 3 9 9 3-9 3-3 9-3-9-9-3 9-3z"/>
  </svg>`;
}
