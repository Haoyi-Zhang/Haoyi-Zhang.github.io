'use strict';
const root=document.documentElement;
const zh=root.lang.startsWith('zh');
const darkSystem=matchMedia('(prefers-color-scheme: dark)');
const theme=document.querySelector('.theme');
const density=document.querySelector('.density');
const read=(key)=>{try{return localStorage.getItem(key)}catch{return null}};
const save=(key,value)=>{try{localStorage.setItem(key,value)}catch{}};
function setTheme(dark=(read('hz-theme') || (darkSystem.matches?'dark':'light'))==='dark') {
  root.dataset.theme=dark?'dark':'light';
  theme.setAttribute('aria-pressed',String(dark));
  theme.title=dark?(zh?'切换至浅色模式':'Use light mode'):(zh?'切换至深色模式':'Use dark mode');
}
theme.hidden=false;
theme.addEventListener('click',()=>{
  const dark=root.dataset.theme!=='dark';
  save('hz-theme',dark?'dark':'light');
  setTheme(dark);
});
darkSystem.addEventListener('change',()=>setTheme());
setTheme();
function compact(enabled) {
  document.querySelector('#publications').classList.toggle('compact',enabled);
  density.setAttribute('aria-pressed',String(enabled));
  density.title=enabled?(zh?'显示摘要与插图':'Show summaries and figures'):(zh?'紧凑列表':'Compact list');
}
density.hidden=false;
compact(read('hz-view')==='compact');
density.addEventListener('click',()=>{
  const enabled=density.getAttribute('aria-pressed')!=='true';
  compact(enabled);
  save('hz-view',enabled?'compact':'full');
});
for (const title of document.querySelectorAll('[data-note]')) {
  const note=document.getElementById(title.dataset.note);
  const button=document.createElement('button');
  button.className='read-note';
  button.textContent=title.textContent;
  button.setAttribute('aria-controls',note.id);
  const sync=()=>button.setAttribute('aria-expanded',String(note.open));
  note.addEventListener('toggle',sync);
  button.addEventListener('click',()=>{note.open=!note.open;sync()});
  sync();
  title.replaceWith(button);
}
for (const button of document.querySelectorAll('.cite,.permalink')) {
  button.hidden=false;
  const caption=button.querySelector('span');
  const label=caption.textContent;
  let timer;
  button.addEventListener('click',async()=>{
    const value=button.dataset.cite || document.querySelector('link[rel=canonical]').href+'#'+button.closest('.paper').id;
    try {
      await navigator.clipboard.writeText(value);
      clearTimeout(timer);
      caption.textContent=zh?'已复制':'Copied';
      button.classList.add('copied');
      timer=setTimeout(()=>{caption.textContent=label;button.classList.remove('copied')},1600);
    } catch {
      const box=document.createElement('textarea');
      box.value=value;
      box.setAttribute('aria-label',label);
      box.readOnly=true;
      button.after(box);
      box.focus();
      box.select();
      box.onblur=()=>box.remove();
    }
  });
}
const menu = document.querySelector('.menu');
const nav = document.querySelector('#nav');
menu.hidden = false;
nav.parentElement.classList.add('has-menu');
function toggleNav(open) {
  menu.setAttribute('aria-expanded',String(open));
  nav.classList.toggle('open',open);
}
menu.addEventListener('click',()=>{
  const opening=!nav.classList.contains('open');
  toggleNav(opening);
  if (opening) nav.querySelector('a').focus({preventScroll:true});
});
nav.addEventListener('focusout',event=>{
  if (event.relatedTarget && !nav.contains(event.relatedTarget) && event.relatedTarget!==menu) toggleNav(false);
});
document.addEventListener('click',event=>{
  if (!menu.contains(event.target)) toggleNav(false);
});
document.addEventListener('keydown',event=>{
  if (event.key==='Escape' && nav.classList.contains('open')) {
    toggleNav(false);
    menu.focus();
  }
});
const filters = document.querySelector('.filters');
const search = filters.querySelector('input');
const groups = [...document.querySelectorAll('#publications .work-group')];
const buttons = [...filters.querySelectorAll('[data-filter]')];
const projects=[...document.querySelectorAll('#experience details')];
const expand=document.querySelector('.expand-projects');
function projectLabel() {
  const open=projects.every(project=>project.open);
  expand.setAttribute('aria-expanded',String(open));
  expand.textContent=open ? (zh?'收起全部项目':'Collapse all projects') : (zh?'展开全部项目':'Expand all projects');
}
expand.hidden=false;
expand.addEventListener('click',()=>{
  const open=expand.getAttribute('aria-expanded')!=='true';
  projects.forEach(project=>project.open=open);
  projectLabel();
});
projects.forEach(project=>project.addEventListener('toggle',projectLabel));
const params = new URLSearchParams(location.search);
let category = buttons.find(b=>b.dataset.filter===params.get('category'))?.dataset.filter || 'all';
search.value=params.get('q')||'';
const rows = new Map(groups.map(g=>[g,[...g.querySelectorAll('.paper')].map(row=>({
  row, text: [row.textContent,row.dataset.alias||'',row.querySelector('.cite').dataset.cite].join(' ').toLowerCase()
}))]));
function update() {
  document.querySelector('#publications').classList.toggle('filtered',category!=='all'||!!search.value);
  const terms = search.value.toLowerCase().trim().split(/\s+/);
  buttons.forEach(b=>b.setAttribute('aria-pressed',b.dataset.filter===category));
  let found=0, equal=false;
  for (const group of groups) {
    let count=0;
    for (const {row,text} of rows.get(group)) {
      row.hidden = (category!=='all' && category!==group.id) || !terms.every(t=>text.includes(t));
      if (!row.hidden) {
        count++;
        if (row.querySelector('.contribution-mark')) equal=true;
      }
    }
    group.hidden = !count;
    found+=count;
  }
  document.querySelector('.contribution-key').hidden = !equal;
  document.querySelector('.match-count').textContent=search.value && found ? (zh?'找到 '+found+' 项':found+' result'+(found===1?'':'s')):'';
  document.querySelector('#no-results').hidden = !!found;
}
filters.hidden = false;
document.querySelector('.reset-results').addEventListener('click',()=>{
  category='all';
  search.value='';
  update();
  search.focus();
});
document.addEventListener('keydown',event=>{
  if (event.ctrlKey || event.metaKey || event.altKey || event.target.matches('textarea,input,[contenteditable]')) return;
  if (event.key==='/') {
    event.preventDefault();
    toggleNav(false);
    filters.scrollIntoView({block:'center'});
    search.focus({preventScroll:true});
    search.select();
  }
});
search.addEventListener('input',()=>{
  category = 'all';
  update();
});
buttons.forEach(b=>b.addEventListener('click',()=>{
  category=b.dataset.filter;
  if(category==='all') search.value='';
  update();
}));
function reveal(hash) {
  const target = document.getElementById(hash.slice(1));
  if (!target?.closest('#publications')) return;
  if (target.id==='news' || target.closest('[hidden]')) {
    category=target.id==='news'?'accepted':'all';
    search.value='';
    update();
    target.scrollIntoView();
  }
}
document.addEventListener('click',event=>{
  const link=event.target.closest('a[href^="#"]');
  if (link) reveal(link.hash);
});
window.addEventListener('hashchange',()=>reveal(location.hash));
document.querySelector('.lang').addEventListener('click',event=>{
  const filtering = category!=='all'||search.value.trim();
  const target = document.getElementById(location.hash.slice(1));
  const atPaper = target?.matches('.paper') && !target.closest('[hidden]');
  event.currentTarget.hash = filtering && !atPaper && (!target || target.closest('#publications')) ? '#publications' : location.hash;
  const params = new URLSearchParams();
  if (filtering) {
    params.set('category',category);
    params.set('q',search.value);
  }
  const openProjects=projects.flatMap((project,i)=>project.open?[i]:[]);
  params.set('projects',openProjects.length===projects.length?'all':openProjects.join(','));
  if (atPaper && target.querySelector('details[open]')) params.set('expand','1');
  event.currentTarget.search=params.toString();
});
if(params.has('projects')) {
  const openProjects=params.get('projects').split(',');
  projects.forEach((item,i)=>item.open=openProjects.includes('all')||openProjects.includes(String(i)));
}
projectLabel();
update();
if(location.hash!=='#publications') reveal(location.hash);
if(params.get('expand')==='1') {
  const note = document.getElementById(location.hash.slice(1))?.querySelector('.explanation');
  if(note) note.open=true;
}
// Navigation follows the reader. Recalculate only when the page moves or changes size.
const sections=[...nav.querySelectorAll('a')].map(link=>[link,document.getElementById(link.hash.slice(1))]);
const bar=document.querySelector('header');
const progress=bar.querySelector('.progress');
let scheduled=false;
function paintReadingPosition() {
  scheduled=false;
  const max=Math.max(1,root.scrollHeight-innerHeight);
  const position=Math.max(0,Math.min(1,scrollY/max));
  const stop=Math.min(innerHeight*.35,190);
  let active;
  for (const [link,section] of sections) if(section.getBoundingClientRect().top<=stop) active=link;
  if(position>=.998) active=sections.at(-1)[0];
  for(const [link] of sections) {
    if (link===active) link.setAttribute('aria-current','location');
    else link.removeAttribute('aria-current');
  }
  bar.classList.toggle('raised',scrollY>12);
  progress.style.transform='scaleX('+position+')';
}
function schedule() {
  if (!scheduled) {scheduled=true;requestAnimationFrame(paintReadingPosition)}
}
window.addEventListener('scroll',schedule,{passive:true});
window.addEventListener('resize',schedule);
if ('ResizeObserver' in window) new ResizeObserver(schedule).observe(document.body);
schedule();

const terrain=document.querySelector('.terrain');
const motion=matchMedia('(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)');
const lens=document.querySelector('.bar');
for (const element of [terrain,lens]) {
  const reset=()=>{element.style.removeProperty('--px');element.style.removeProperty('--py')};
  element.addEventListener('pointermove',event=>{
    if (!motion.matches || event.pointerType==='touch') return;
    const b=element.getBoundingClientRect();
    element.style.setProperty('--px',((event.clientX-b.left)/b.width).toFixed(3));
    element.style.setProperty('--py',((event.clientY-b.top)/b.height).toFixed(3));
  },{passive:true});
  element.addEventListener('pointerleave',reset);
  motion.addEventListener('change',reset);
}
