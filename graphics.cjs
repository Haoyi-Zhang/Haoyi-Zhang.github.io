'use strict';
const paths = {
  globe:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M3 12h18M12 3c-5 4-5 14 0 18 5-4 5-14 0-18',
  download:'M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4',
  email:'M2 5h20v14H2zM2 6l10 7 10-7',
  scholar:'M1 9l11-6 11 6-11 6zM5 12v5q7 6 14 0v-5M22 10v7',
  arrow:'M4 12h16m-6-6 6 6-6 6',
  out:'M5 19 19 5M6 5h13v13',
  search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6',
  github:'M9 22v-4c-4 1-4-2-6-3m12 7v-3q0-2-1-2.6c4-.6 7-2 7-7 0-1.6-.7-3-2-4q.6-2-.1-3.4-2 .1-4 1.6a13 13 0 0 0-6 0Q7 2 5 2q-.6 1.5 0 3.4-2 1.7-2 4c0 5 3 6.4 7 7Q9 17 9 19'
};
exports.icon = key => `<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[key]}"/></svg>`;
const frame=(body)=>`<svg class="diagram" viewBox="0 0 500 213" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
const text=(x,y,label,cls='')=>`<text x="${x}" y="${y}" class="${cls}" stroke="none" fill="currentColor">${label}</text>`;
const node=(x,y,cls='')=>`<circle cx="${x}" cy="${y}" r="7" class="${cls}" stroke-width="3" fill="white"/>`;
exports.figure=(i,zh)=>{
  const t=(en,cn)=>zh?cn:en;
  if (i===0) return frame(`
    <path d="M110 32v157M210 32v157M310 32v157M410 32v157" stroke-dasharray="3 6" opacity=".28"/>
    <rect class="miss" x="310" y="42" width="100" height="80" rx="5" fill="currentColor" opacity=".13"/>
    ${text(110,23,t('start','开始'))}${text(275,23,t('return','返回'))}${text(379,23,t('closed','关闭'))}
    ${text(5,64,t('Operation','操作'))}${text(5,112,t('Original','修复前'))}${text(5,174,t('Fixed','修复后'))}
    <path d="M110 59H410M110 169H410" stroke-width="12" class="good"/>
    <path d="M110 107H310" stroke-width="12" class="miss"/>
    ${node(110,59,'good')}${node(410,59,'good')}${node(310,107,'miss')}${node(410,169,'good')}
    ${text(320,91,t('cleanup','清理'),'miss')}${text(321,110,t('missed','遗漏'),'miss')}
    <path d="M110 201H475l-8-5m8 5-8 5" opacity=".45"/>`);
  if(i===1) return frame(`
    ${text(30,54,t('candidate bound','候选上界'))}${text(294,54,t('evidence weight','证据概率'))}
    <path d="M20 107H470M251 72V145" opacity=".4"/>
    ${text(42,95,'N + λ(1 − D)')}${text(346,95,'D','good')}
    ${text(40,136,t('upper bound','上界成立'))}${text(306,136,'D > 0','good')}
    ${text(65,188,t('No improvement + positive support','无法超越上界，且存在正支持'))}`);
  if(i===3) return frame(`
    <ellipse cx="244" cy="107" rx="225" ry="98" stroke-dasharray="5 5"/>
    <ellipse cx="155" cy="107" rx="115" ry="69" fill="#146f7615" class="good"/>
    ${text(78,95,t('Target language','目标语言'),'good')}${text(95,124,'a   ab   abb','good')}
    ${text(289,104,t('Also accepts','额外接受'))}${text(314,131,'ba   bba')}
    ${text(166,192,t('Larger language','更大的语言'))}`);
  return frame(`
    <path opacity=".45" stroke-dasharray="4 6" d="M28 110 119 32 232 96 119 168 119 32 338 45 460 110 359 165 232 96 338 45 359 165 119 168 28 110 232 96 460 110"/>
    <path class="good" stroke-width="5" d="M28 110 119 168 232 96 338 45 460 110"/>
    ${[[28,110],[119,32],[232,96],[119,168],[338,45],[460,110],[359,165]].map(([x,y],j)=>node(x,y,[1,6].includes(j)?'':'good')).join('')}
    ${text(10,84,'A')}${text(462,84,'B')}${text(176,201,t('Chosen path','给定路径'),'good')}`);
};
// A path across a contour field. Generate the linework once at build time.
exports.plate = () => {
  const contours = Array.from({length:51}, (_,i)=>{
    const t=i/50;
    const points = Array.from({length:65},(_,k)=>{
      const x=k*10;
      const hill=(center,r)=>Math.exp(-Math.pow((x-center)/r,2));
      const y=223+127*t-(80-44*t)*hill(125+240*t,96)
        -(137-52*t)*hill(500-90*t,128)
        +15*Math.sin(x/53+5*t)+14*Math.cos(x/81-6*t);
      return Math.round(y);
    });
    return '<path '+(i===0?'fill="#faf9f5" stroke="none" ':'')+'d="M'+points.map((y,k)=>k*10+','+y).join(' ')+(i===0?'V390H0Z':'')+'"/>';
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 375" fill="none" aria-hidden="true">
    <defs>
      <pattern width="14" height="14" patternUnits="userSpaceOnUse" id="grid"><circle cx="2" cy="2" r="1.1" fill="#9caeb8"/></pattern>
      <clipPath id="cut"><rect x="0" y="0" width="640" height="360" rx="6"/></clipPath>
    </defs>
    <g clip-path="url(#cut)">
      <rect x="42" y="24" width="572" height="173" fill="url(#grid)" opacity=".55"/>
      <circle cx="402" cy="113" r="88" fill="#e45632"/>
      <g stroke="#25476a" stroke-width="1.25">${contours.join('')}</g>
      <g stroke="#f9f7ef" stroke-width="7" stroke-linejoin="round">
        <path d="M39 237 136 175 237 228 332 166 449 121 539 172 607 139"/>
      </g>
      <path d="M39 237 136 175 237 228 332 166 449 121 539 172 607 139" stroke="#c04624" stroke-width="3"/>
      ${[[39,237],[136,175],[237,228],[332,166],[449,121],[539,172],[607,139]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="7" fill="#f9f7ef" stroke="#152f51" stroke-width="3"/>`).join('')}
    </g>
  </svg>`;
};
