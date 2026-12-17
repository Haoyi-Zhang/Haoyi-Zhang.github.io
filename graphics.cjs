'use strict';
const paths = {
  globe:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M3 12h18M12 3c-5 4-5 14 0 18 5-4 5-14 0-18',
  email:'M2 5h20v14H2zM2 6l10 7 10-7',
  scholar:'M1 9l11-6 11 6-11 6zM5 12v5q7 6 14 0v-5M22 10v7',
  sun:'M19 12a7 7 0 1 1-14 0 7 7 0 1 1 14 0M12 1v1m0 20v1M1 12h1m20 0h1M4 4l1 1m14 14 1 1M4 20l1-1M19 5l1-1',
  moon:'M20.7 14.1A9 9 0 0 1 9.9 3.3a9 9 0 1 0 10.8 10.8Z',
  orcid:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M7.5 10v6m0-9v.2M11 8v8h2a4 4 0 0 0 0-8z',
  copy:'M9 9h11v12H9zM5 15H3V3h11v2',
  list:'M4 6h16M4 12h16M4 18h16',
  panels:'M3 4h18v6H3zM3 14h18v6H3z',
  link:'M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-2 2M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l2-2',
  search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6',
  github:'M9 22v-4c-4 1-4-2-6-3m12 7v-3q0-2-1-2.6c4-.6 7-2 7-7 0-1.6-.7-3-2-4q.6-2-.1-3.4-2 .1-4 1.6a13 13 0 0 0-6 0Q7 2 5 2q-.6 1.5 0 3.4-2 1.7-2 4c0 5 3 6.4 7 7Q9 17 9 19'
};
exports.icon = key => `<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[key]}"/></svg>`;
// Small, schematic figures, drawn at the size at which they are read.
const frame = (label, body) => `<svg class="figure" viewBox="0 0 212 136" role="img" aria-label="${label}" fill="none" stroke-linejoin="round" stroke-linecap="round">${body}</svg>`;
const type = (x,y,s,fill='#254861') => `<text x="${x}" y="${y}" fill="${fill}">${s}</text>`;
const ink='#214868', fire='#bf4b24';
exports.figure = (id,zh) => {
  const t=(en,cn)=>zh?cn:en;
  if(id==='spanlife') return frame(t('Originally, cleanup continued beyond the span. The fix covers it.','修复前，清理工作超出了追踪区间；修复后，追踪覆盖了清理。'),`
    <path stroke="#c4d0cf" stroke-dasharray="2 4" d="M20 21v97M132 21v97M189 21v97"/>
    <path stroke="${fire}" fill="#f8ddca" d="M132 39h57v14h-57z" stroke-dasharray="3 3"/>
    <path fill="${ink}" d="M20 39h112v14H20z"/>
    <path class="fixed" fill="${ink}" d="M20 90h169v14H20z"/>
    <path stroke="${fire}" stroke-width="2" d="M132 35v22M189 86v22"/>
    ${type(20,30,t('Before','修复前'))}${type(138,30,t('cleanup','清理'),fire)}${type(20,81,t('After','修复后'))}
    <path stroke="#899fa7" d="M20 119h173l-5-3m5 3-5 3"/>`);
  if(id==='credal-ratio') return frame(t('The slope of the upper ray is attained at a point with positive evidence probability.','有一个证据概率为正的点能达到上界射线的斜率。'),`
    <path d="M28 14v95h166" stroke="#758f9d" stroke-width="1.25"/>
    <path d="M28 109 112 48 166 59 175 88 101 98Z" stroke="${ink}" stroke-width="1.5" fill="#bfd8df" fill-opacity=".62"/>
    <path d="M28 109 151 20" stroke="${fire}" stroke-width="2"/>
    <circle cx="28" cy="109" r="4" stroke="${ink}" fill="white" stroke-width="1.5"/>
    <circle cx="112" cy="48" r="4.5" fill="${fire}"/>
    ${type(37,24,'P(A ∩ E)')}${type(158,128,'P(E)')}${type(140,49,t('bound','上界'),fire)}`);
  if(id==='robust-path') {
    const points=[[19,68],[62,25],[68,86],[107,58],[105,116],[145,20],[151,93],[194,55]];
    return frame(t('A fixed route through a network of alternatives.','在多条可能的路线中验证一条选定的路径。'),`
      <path stroke="#8ba6ae" stroke-width="1.5" d="M19 68 62 25 68 86 105 116 107 58 62 25 145 20 151 93 107 58M105 116 151 93 194 55"/>
      <path stroke="${fire}" stroke-width="3.5" d="M19 68 68 86 107 58 145 20 194 55"/>
      ${points.map(([x,y],j)=>`<circle cx="${x}" cy="${y}" r="5" stroke="${ink}" stroke-width="2.5" fill="${[0,7].includes(j)?ink:'white'}"/>`).join('')}
      ${type(14,52,'s')}${type(190,39,'t')}`);
  }
  if(id==='eacl-code-before-curriculum') return frame(t('The same positive examples fit the target language and a larger language.','目标语言和更大的语言都包含相同的正例。'),`
    <ellipse cx="106" cy="68" rx="91" ry="54" stroke="${ink}" stroke-width="1.4" stroke-dasharray="4 4"/>
    <ellipse cx="78" cy="68" rx="47" ry="35" fill="#bfd8df" fill-opacity=".6" stroke="${ink}" stroke-width="1.5"/>
    ${type(48,63,'a   ab   abb')}${type(58,84,'abbb')}${type(144,63,'ba',fire)}${type(142,84,'bba',fire)}
    ${type(83,29,'L')}${type(143,39,'L′')}`);
  throw new Error('Missing illustration: '+id);
};

// Map the four recent results onto a path across a hand-defined elevation field.
// Only the SVG groups move: no canvas loop, remote assets or per-frame geometry.
exports.terrain = (items, zh) => {
  const nodes = [[102,235],[236,151],[361,198],[508,102]];
  const layers = [
    ['M-20 236 C70 216 102 170 160 182 S265 105 319 126 S399 171 466 114 S579 51 688 91', 14, 2.9],
    ['M-20 249 C55 263 142 189 206 207 S319 89 410 160 S521 215 584 163 S654 134 694 131', 20, 3],
    ['M-20 282 C87 285 157 189 233 233 S359 281 446 202 S568 104 686 170', 23, 3.9],
    ['M-20 351 C57 332 133 284 226 291 S343 330 486 224 S594 194 684 242', 15, 4.8],
  ];
  const path='M-4 278 L102 235 L236 151 L361 198 L508 102 L661 145';
  const ridge=([d,n,dy],i)=>`<g class="range r${i}">
      <path d="${d} V435 H-20Z" fill="url(#ridge-${i})"/>
      <g stroke="currentColor" fill="none" stroke-width="1.05">
      ${Array.from({length:n},(_,k)=>`<path d="${d}" transform="translate(0 ${(k*dy).toFixed(1)})" opacity="${(.84-.72*k/n).toFixed(2)}"/>`).join('')}
      </g></g>`;
  return `<div class="terrain" role="group" aria-label="${zh?'直达近期录用论文':'Jump to an accepted paper'}">
    <svg class="relief" viewBox="0 0 640 390" fill="none" aria-hidden="true" preserveAspectRatio="xMidYMid meet">
      <defs>
        <linearGradient id="sun" x2="0" y2="1">
          <stop stop-color="#ff6938"/><stop offset="1" stop-color="#ffba7a"/>
        </linearGradient>
        <pattern id="map-dots" width="16" height="16" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.2" fill="currentColor" opacity=".32"/>
        </pattern>
        ${layers.map((_,i)=>`<linearGradient id="ridge-${i}" x2="0" y2="1">
          <stop class="ridge-top-${i}"/><stop offset="1" class="ridge-end"/>
        </linearGradient>`).join('')}
      </defs>
      <rect x="10" y="16" width="620" height="338" fill="url(#map-dots)"/>
      <g class="solar"><circle cx="410" cy="109" r="95" fill="url(#sun)"/>
        <circle cx="410" cy="109" r="106" stroke="#ff8853" stroke-width="1" opacity=".4"/></g>
      ${layers.map(ridge).join('')}
      <path d="${path}" class="route-shadow" stroke-width="9"/>
      <path d="${path}" class="route" stroke-width="3.4" pathLength="1"/>
      <path d="${path}" class="trace" stroke-width="5" stroke-linecap="round" pathLength="100"/>
    </svg>
    ${items.map(([id,title,,venue],i)=>`<a class="pin" href="#work-${id}" aria-label="${venue}: ${title}" style="left:${nodes[i][0]*100/640}%;top:${nodes[i][1]*100/390}%">
      <span class="dot"></span><span class="pin-label">${['ICSE','AAAI','AAAI','EACL'][i]}<span>${(zh?['异步追踪','概率上界','鲁棒路径','语法学习']:['SpanLife','Credal ratios','Robust paths','Grammar learning'])[i]}</span></span></a>`).join('')}
  </div>`;
};
