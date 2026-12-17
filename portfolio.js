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
const filters = document.querySelector('.filters');
const search = filters.querySelector('input');
const groups = [...document.querySelectorAll('#publications .work-group')];
const buttons = [...filters.querySelectorAll('button')];
let category = 'all';
function update() {
  const terms = search.value.trim().toLowerCase().split(/\s+/);
  buttons.forEach(b=>b.setAttribute('aria-pressed',b.dataset.filter===category));
  for (const group of groups) {
    let count = 0;
    for (const row of group.querySelectorAll('.paper')) {
      const text = row.textContent.toLowerCase();
      row.hidden = !terms.every(term=>text.includes(term));
      if (!row.hidden) count++;
    }
    group.hidden = !count || (category!=='all' && group.id!==category);
  }
  const n = groups.reduce((sum,g)=>sum+(g.hidden?0:g.querySelectorAll('.paper:not([hidden])').length),0);
  document.querySelector('.match-count').textContent=search.value && n ? (zh?'找到 '+n+' 项':n+' result'+(n===1?'':'s')):'';
  document.querySelector('#no-results').hidden = groups.some(group=>!group.hidden);
}
filters.hidden = false;
search.addEventListener('input',update);
buttons.forEach(b=>b.addEventListener('click',()=>{
  category=b.dataset.filter;
  update();
}));
function reveal(hash) {
  const target = document.getElementById(hash.slice(1));
  if (target?.closest('#publications') && (target.closest('[hidden]') || target.id==='publications')) {
    category='all';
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
  event.currentTarget.hash = filtering && !atPaper ? '#publications' : location.hash;
  const params = new URLSearchParams();
  if (filtering) {
    params.set('category',category);
    params.set('q',search.value);
  }
  if (atPaper && target.querySelector('details[open]')) params.set('expand','1');
  event.currentTarget.search=params.toString();
});
const params=new URLSearchParams(location.search);
if(buttons.some(b=>b.dataset.filter===params.get('category'))) category=params.get('category');
search.value=params.get('q')||'';
update();
if(location.hash!=='#publications') reveal(location.hash);
if(params.get('expand')==='1') {
  const note = document.getElementById(location.hash.slice(1))?.querySelector('.explanation');
  if(note) note.open=true;
}
