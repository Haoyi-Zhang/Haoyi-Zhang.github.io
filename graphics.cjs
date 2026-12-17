'use strict';
const paths = {
  globe:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M3 12h18M12 3c-5 4-5 14 0 18 5-4 5-14 0-18',
  email:'M2 5h20v14H2zM2 6l10 7 10-7',
  scholar:'M1 9l11-6 11 6-11 6zM5 12v5q7 6 14 0v-5M22 10v7',
  out:'M5 19 19 5M6 5h13v13',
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
    <path fill="${ink}" d="M20 39h112v14H20zM20 90h169v14H20z"/>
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
