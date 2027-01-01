// Field guide and paint palette, designed to fit the existing subject portraits.
function owl(){
  return `<g stroke="#18455a" stroke-width="4" stroke-linejoin="round">
    <path fill="#369f96" d="M56 69Q39 48 45 16L85 34Q123 20 165 34L205 16Q211 48 194 69Q237 164 126 165Q13 164 56 69Z"/>
    <path fill="#fcf8de" d="M76 150Q78 108 125 102Q172 108 174 150Q126 173 76 150Z" stroke="none"/>
    <path fill="#ffb755" d="M82 160Q80 146 101 151Q119 156 109 167H84ZM141 163Q138 148 156 150Q176 149 174 164Q158 170 141 163Z"/>
    <path fill="#216f79" d="M47 91Q13 129 39 140Q61 147 82 108M199 87Q232 111 219 132Q207 147 175 110"/>
    ${[86,164].map(x=>`<circle cx="${x}" cy="79" r="41" fill="#fff5cc"/>
      <circle cx="${x}" cy="79" r="32" fill="white" stroke="#fbb45a"/>
      <circle cx="${x-2}" cy="80" r="17" fill="#183d58"/><circle cx="${x-7}" cy="73" r="6" fill="white" stroke="none"/>
      <ellipse cx="${x}" cy="125" rx="9" ry="5" fill="#fa9685" stroke="none"/>`).join('')}
    <path d="M114 105Q125 96 136 105L125 118Z" fill="#ffbb44"/>
    <path d="M108 133l16 6 16-6M118 146l6 3 6-3" stroke="#ecb350" fill="none" stroke-width="5" stroke-linecap="round"/>
    <g transform="rotate(-28 193 87)"><path stroke-width="12" d="M193 125v46"/><path stroke="#fcb849" stroke-width="7" d="M193 125v46"/>
    <circle cx="193" cy="87" r="40" fill="#9deeff" fill-opacity=".35" stroke-width="7"/>
    <path fill="none" stroke="white" stroke-width="6" stroke-linecap="round" d="M169 75q4-11 17-14"/></g></g>`;
}
function palette(){
  return `<g stroke="#5a3853" stroke-linejoin="round" stroke-width="4">
    <path fill="#fff2c9" d="M134 16C28 5 5 137 82 158C136 176 119 140 135 129C150 118 170 151 200 121C235 83 204 27 134 16Z"/>
    <circle fill="#ffae8b" cx="99" cy="126" r="12"/>
    ${['#fa6574','#ffbd32','#4fc8ab','#7e83ed'].map((color,i)=>`<circle fill="${color}" cx="${[65,99,143,181][i]}" cy="${[84,54,51,74][i]}" r="15" stroke="none"/>`).join('')}
    <path fill="#ff984f" d="M105 163L193 55L208 72Z"/><path fill="#ace6ff" d="M164 90l28-35 17 16-31 31Z"/>
    <path fill="#ef5478" d="M192 59Q173 36 207 29Q218 26 218 14Q242 66 207 70Z"/></g>`;
}
function fieldScene(item){
  const car=item.group==='motion'||item.id==='machine1';
  return `<svg class="field-scene" aria-hidden="true" viewBox="0 0 460 220">
    <circle cx="353" cy="62" r="40" fill="#ffce57"/><g fill="white">
    <path d="M10 55q-3-15 17-14 12-30 40-12 12-3 14 9 23-2 23 17Z"/>
    <path d="M345 87q-2-13 17-14 17-37 50-8 26-3 27 22Z"/></g>
    <path fill="#88d2c6" d="M0 220Q104 32 228 161Q344 53 480 143V228Z"/>
    <path fill="#74c9a4" d="M120 210Q375 68 505 151V230H120Z"/>
    <path fill="#b7e58d" d="M-80 224Q201 131 495 194V230Z"/>
    <g transform="translate(9 10) scale(1.17)">${owl()}</g>
    <path d="M10 203H496V223H10Z" fill="#ffca69"/><path d="M20 200H490" stroke="#ab6c41" stroke-width="5"/>
    ${car?`<path d="M261 155L452 199H261Z" fill="#ed965a" stroke="#a75c3d" stroke-width="3"/>
      <g transform="translate(293 70) rotate(13)"><svg width="142" height="96">${vehicleArt('car')}</svg></g>`:
      `<text x="354" y="182" text-anchor="middle" font-size="103">${item.icon}</text>`}
  </svg>`;
}
