'use strict';
const zh = document.documentElement.lang.startsWith('zh');
for (const button of document.querySelectorAll('.cite')) {
  button.hidden=false;
  const label=button.textContent;
  button.addEventListener('click',async()=>{
    try {
      await navigator.clipboard.writeText(button.dataset.cite);
      button.textContent=zh?'已复制':'Copied';
      setTimeout(()=>button.textContent=label,1800);
    } catch {
      const text=document.createElement('textarea');
      text.value=button.dataset.cite;
      text.setAttribute('aria-label',label);
      text.readOnly=true;
      button.after(text);
      text.select();
      text.onblur=()=>text.remove();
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
menu.addEventListener('click',()=>toggleNav(!nav.classList.contains('open')));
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
const buttons = [...filters.querySelectorAll('button')];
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
  if (projects.every(item=>item.open)) params.set('projects','all');
  if (atPaper && target.querySelector('details[open]')) params.set('expand','1');
  event.currentTarget.search=params.toString();
});
if(params.get('projects')==='all') projects.forEach(project=>project.open=true);
projectLabel();
update();
if(location.hash!=='#publications') reveal(location.hash);
if(params.get('expand')==='1') {
  const note = document.getElementById(location.hash.slice(1))?.querySelector('.explanation');
  if(note) note.open=true;
}
