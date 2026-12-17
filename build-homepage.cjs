'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { icon, figure, terrain } = require("./graphics.cjs");
const { distinctions, experience, links, models, publications, accepted, preprints, equalContribution, competitions, resources, shortCourses, copy } = require('./content.cjs');
const notes = require('./papers.cjs');
const {interests,studies,ongoing,teams,people,projectCredits} = require('./research.cjs');
function study(item,zh,open,credit='') {
  return `<details${open?' open':''}><summary>${e(item[Number(zh)])}</summary>${credit?'<p class="credit">'+e(credit)+'</p>':''}<p>${e(item[2+Number(zh)])}</p></details>`;
}
const origin = 'https://haoyi-zhang.github.io/';
const e = (s) => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const anchor = (url, title, cls = '') => '<a' + (cls ? ' class="' + cls + '"' : '') + ' href="' + e(url) + '">' + e(title) + '</a>';
const person = name => '<span class="person">'+e(name)+'</span>';
const labelProfiles = [
  ['Google Scholar', links.scholar],
  ['GitHub', links.github],
  ['ORCID', links.orcid],
  ['Researchr', links.conference], ['LinkedIn', links.linkedin],
];
const records = new Map([...publications, ...accepted, ...preprints, ...competitions].map(row => [row[0], row]));
if (records.size !== publications.length + accepted.length + preprints.length + competitions.length) {
  throw new Error('Duplicate research output ID');
}
for (const [id, names] of Object.entries(equalContribution)) {
  const authors = records.get(id)?.[2];
  if (names.length < 2 || !authors || new Set(names).size !== names.length || !names.every(n => authors.includes(n))) {
    throw new Error('Invalid equal-contribution group: ' + id);
  }
}

function workRow(row, words, source = 'publication') {
  const [id, title, names, venue, ref, kind, status] = row;
  const equal = new Set(equalContribution[id] || []);
  const byline = names.map(n => {
    const name = n === 'Haoyi Zhang' ? '<strong>' + e(n) + '</strong>' : e(n);
    return name + (equal.has(n) ? '<sup class="contribution-mark" aria-label="' + e(words.contribution) + '">†</sup>' : '');
  }).join(', ');
  const titleMarkup = source === 'competition' || !ref ? e(title) : anchor(source === 'publication' ? 'https://doi.org/' + ref : ref, title);
  const related = [
    ...(source === 'publication' ? [['DOI', 'https://doi.org/' + ref]] : []),
    ...(source === 'public' ? [[ref.includes('arxiv.org')?'arXiv':'ResearchGate',ref]] : []),
    ...(source === 'competition' ? [[words.competitionLink, ref]] : []),
    ...(resources[id] || []).map(([key, url]) => [words.resource[key], url]),
  ];
  const zh = words===copy.zh;
  const feature = notes[id]?.[zh?'zh':'en'];
  const venueParts = venue.split(' · ');
  const cite = names.join(', ') + '. ' + title + (title.endsWith('?') ? ' ' : '. ') + venue +
    (source==='accepted' ? ' (accepted)' : source==='publication' ? '. https://doi.org/'+ref : '. '+ref);
  const shortVenue = venue.replace('Software Engineering in Practice (SEIP)','SEIP').replace('Main Technical Track','Main Track');
  const metadata = feature
    ? `<span class="venue-full">${e(venue)}</span><span class="venue-short" title="${e(venue)}">${e(shortVenue)}</span>`
    : e(venueParts.slice(1).join(' · '));
  const format = feature ? '' : `<div class="paper-type"><b>${e(venueParts[0])}</b>${e(words.label[kind])}</div>`;
  return `
    <li class="paper" id="work-${id}"${names.includes('Daniel Tang')?' data-alias="Xunzhu Tang"':names.includes('Xunzhu Tang')?' data-alias="Daniel Tang"':''}>
      ${feature ? figure(id,zh) : format}
      <div class="paper-body">
        ${metadata ? `<p class="venue">${metadata}${status ? ' <span class="work-status">' + e(words.status[status]) + '</span>' : ''}</p>` : ''}
        <h4 lang="en">${feature?`<span class="plain-title" data-note="note-${id}">${titleMarkup}</span>`:titleMarkup}</h4>
        <p class="authors">${byline}</p>
        ${feature ? `<p class="result">${e(feature[0])}</p>` : ''}
        ${words.notes[id] ? '<p class="work-note">' + e(words.notes[id]) + '</p>' : ''}
        <div class="actions">
          ${feature ? `<details class="explanation" id="note-${id}"><summary>${e(feature[1])}</summary><p>${e(feature[2])}</p><p>${e(feature[3])}</p></details>` : ''}
          ${related.length ? '<ul class="resource-links">' + related.map(([label,url]) => '<li>' + anchor(url,label) + '</li>').join('') + '</ul>' : ''}
          ${source!=='competition' ? `<button class="cite" hidden data-cite="${e(cite)}" aria-live="polite">${icon('copy')}<span>${zh?'复制引用':'Copy citation'}</span></button>
          <button class="permalink" hidden aria-live="polite">${icon('link')}<span>${zh?'复制链接':'Copy link'}</span></button>` : ''}
        </div>
      </div>
    </li>`;
}

function page(lang) {
  const w = copy[lang], zh = lang === 'zh';
  const pageLang = zh ? 'zh-Hans' : 'en';
  const canonical = origin + (zh ? 'zh.html' : '');
  const title = zh ? '张郝伊 · 学术主页' : 'Haoyi Zhang | Academic Homepage';
  return `<!doctype html>
<html lang="${pageLang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${e(title)}</title>
  <meta name="description" content="${e(w.intro)}">
  <meta name="author" content="Haoyi Zhang">
  <meta property="og:title" content="${e(title)}">
  <meta property="og:description" content="${e(w.intro)}">
  <script>try{const p=localStorage.getItem('hz-theme');if(p==='light'||p==='dark')document.documentElement.dataset.theme=p}catch{}</script>
  <script src="portfolio.js?v=20261217c" defer></script>
  <link rel="alternate" hreflang="x-default" href="${origin}">
  <meta property="og:type" content="profile">
  <meta property="og:url" content="${canonical}">
  <meta property="og:locale" content="${zh ? 'zh_CN' : 'en_US'}">
  <meta property="profile:first_name" content="Haoyi">
  <meta property="profile:last_name" content="Zhang">
  <link rel="canonical" href="${canonical}">
  <link rel="alternate" hreflang="en" href="${origin}">
  <link rel="alternate" hreflang="zh-Hans" href="${origin}zh.html">
  <link rel="icon" href="monogram.svg" type="image/svg+xml">
  <link rel="stylesheet" href="portfolio.css?v=20261217c">
</head>
<body id="top">
  <a class="skip-link" href="#content">${e(w.skip)}</a>
  <header>
    <div class="progress" aria-hidden="true"></div>
    <div class="wrap bar">
      <a class="brand" href="#about" aria-label="Haoyi Zhang"><img src="monogram.svg" width="44" height="30" alt=""></a>
      <nav id="nav" aria-label="${zh?'主导航':'Main navigation'}">${Object.entries(w.nav).map(([id,name])=>anchor('#'+id,name)).join('')}</nav>
      <button class="theme" hidden aria-label="${zh?'深色模式':'Dark mode'}" aria-pressed="false">${icon('moon')}${icon('sun')}</button>
      <a class="lang" href="${zh?'index':'zh'}.html" hreflang="${zh?'en':'zh-Hans'}" lang="${zh?'en':'zh-Hans'}">${icon('globe')}${zh?'English':'中文'}</a>
      <button class="menu" aria-expanded="false" aria-controls="nav" hidden>${zh?'目录':'Menu'} <span></span></button>
    </div>
  </header>
  <main id="content">
    <section class="wrap hero" id="about" aria-labelledby="name">
      <div>
        <h1 id="name">${w.name} <span lang="${zh?'en':'zh-Hans'}">${zh?copy.en.name:copy.zh.name}</span></h1>
        <p class="intro">${w.intro}</p>
        <p class="now">${zh
          ? '我正与 '+anchor('#collaborators','Huaijin Ran')+' 等合作者研究软件测试与程序分析，也在 '+anchor('#collaboration','AutoTrust AI')+' 参与决策模型训练。'
          : 'I work with '+anchor('#collaborators','Huaijin Ran')+' and colleagues on software testing and program analysis. I also train decision models with '+anchor('#collaboration','AutoTrust AI')+'.'}</p>
        <p class="degree">${zh?'我在西交利物浦大学完成本科课程，获利物浦大学一等荣誉工学学士学位。':'I studied at Xi’an Jiaotong-Liverpool University and earned a first-class BEng from the University of Liverpool.'}</p>
        <div class="profiles">
          <a href="mailto:${links.email}">${icon('email')}${zh?'邮箱':'Email'}</a>
          <a href="${links.scholar}">${icon('scholar')}Google Scholar</a>
          <a href="${links.github}">${icon('github')}GitHub</a>
          <a href="${links.orcid}">${icon('orcid')}ORCID</a>
        </div>
      </div>
      ${terrain(accepted,zh)}
    </section>
    <section class="wrap section" id="publications">
      <div class="heading pub-heading">
        <h2>${w.nav.publications}</h2>
        <div class="filters" hidden>
          <div class="segments" role="group" aria-label="${zh?'论文分类':'Publication type'}">
          ${[['all',zh?'全部':'All'],['accepted',zh?'已录用':'Accepted'],['published',zh?'已发表':'Published'],['preprints',zh?'公开稿':'Manuscripts']].map(([id,text])=>`<button data-filter="${id}" aria-pressed="${id==='all'}">${text}</button>`).join('')}
          </div>
          <label>${icon('search')}<input type="search" aria-label="${zh?'按标题、作者或会议搜索全部成果':'Search all titles, authors and venues'}" placeholder="${zh?'搜索全部论文':'Search all work'}"></label>
          <button class="density" hidden aria-pressed="false" aria-label="${zh?'紧凑列表':'Compact list'}">${icon('list')}${icon('panels')}</button>
        </div>
      </div>
      <p class="match-count" aria-live="polite"></p>
      <p role="status" id="no-results" hidden>${zh?'没有匹配的论文，请更换关键词或分类。':'No matching papers. Try a different keyword or category.'} <button class="reset-results">${zh?'清除筛选':'Clear filters'}</button></p>
      <div id="news"></div>
      <section class="work-group" id="accepted" aria-labelledby="accepted-heading">
        <h3 class="sr-only" id="accepted-heading">${e(w.accepted)}</h3>
        <ol class="papers">${accepted.map(row => workRow(row,w,'accepted')).join('')}</ol>
      </section>
      <p class="contribution-key">† ${w.contribution}</p>
      <section class="work-group" id="published" aria-labelledby="published-heading">
        <div class="work-head"><h3 id="published-heading">${e(w.published)}</h3></div>
        <ol class="papers">${publications.map(row => workRow(row,w)).join('')}</ol>
      </section>
      <section class="work-group" id="preprints" aria-labelledby="preprints-heading">
        <div class="work-head"><h3 id="preprints-heading">${e(w.preprints)}</h3></div>
        <ol class="papers">${preprints.map(row => workRow(row,w,'public')).join('')}</ol>
      </section>
    </section>
    <section class="wrap section topics" id="research">
      <h2>${zh?'研究方向':'Research interests'}</h2>
      <div>${interests.map(a=>`<div><h3>${a[+zh]}</h3><p>${a[2+Number(zh)]}</p></div>`).join('')}</div>
    </section>
    <section class="wrap section" id="experience">
      <div class="heading">
        <h2>${zh?'当前的合作研究':'Current research'}</h2>
        <button class="expand-projects" hidden aria-controls="groups ongoing" aria-expanded="false">${zh?'展开全部项目':'Expand all projects'}</button>
      </div>
      <div class="jump-links">${teams.map(({id},i)=>anchor('#'+id,zh?experience[i][1]:['NTU','Zhejiang University','DGIST','AutoTrust AI'][i])).join('')}${anchor('#ongoing',zh?'其他在研课题':'Other projects')}</div>
      <div id="groups">${experience.map(([uni,cn,,m],i)=>{
        const {id,people:members,focus}=teams[i];
        return `
        <article class="entry" id="${id}">
          <div>
            <span class="time">${zh?'2026 年 '+m+' 月至今':(m===8?'Aug':'Mar')+' 2026 – Present'}</span>
            <h3>${e(zh?cn:uni)}</h3>
            <p class="with">${zh?'合作者：':'With '}${members.map(name=>person(name==='Xunzhu Tang'?'Xunzhu (Daniel) Tang':name)).join(zh?'、':', ')}</p>
          </div>
          <div>
            <p class="focus">${e(focus[+zh])}</p>
            ${studies[i].map((item,j)=>study(item,zh,j===0)).join('')}
            ${id==='collaboration'?`<div class="models">${anchor('#work-spanlife','SpanLife · ICSE SEIP')}${models.map(([name,url])=>anchor(url,name)).join('')}</div>`:''}
          </div>
        </article>`;
      }).join('')}</div>
      <article class="entry" id="ongoing">
        <div><h3>${zh?'其他在研课题':'Other work in progress'}</h3></div>
        <div>${ongoing.map((item,i)=>study(item,zh,i===0,projectCredits[i][+zh])).join('')}</div>
      </article>
    </section>
    <section class="wrap section" id="collaborators">
      <div class="heading"><h2>${zh?'合作者与共同成果':'Collaborators & joint work'}</h2></div>
      ${people.map(([names,en,cn,body,bodyZh,works])=>`
        <article class="entry">
          <div><h3>${e(zh?cn:en)}</h3><p class="with">${names.split(' · ').map(person).join(' · ')}</p></div>
          <div><p>${e(zh?bodyZh:body)}</p>
            <ul class="resource-links">${works.map(([id,title,local])=>'<li>'+anchor('#work-'+id,zh&&local?local:title)+'</li>').join('')}</ul>
          </div>
        </article>`).join('')}
    </section>
    <section class="wrap section education" id="education" aria-labelledby="education-heading">
      <div class="heading"><h2 id="education-heading">${e(zh?"教育经历":"Education")}</h2></div>
      <div class="education-row">
        <p class="time">${e(w.dates)}</p>
        <div>
          <h3>${e(w.liverpool)}</h3>
          <p class="degree-name">${e(w.degree)}</p>
          <p class="honors">${e(w.honors)}</p>
          <p class="muted">${e(w.study)}</p>
          <p>${zh?'毕业设计：':'Final year project: '}${anchor(links.benchmark,'CodeMarkBench')} · ${zh?'导师：':'Supervised by '}Md Maruf Hasan · 81/100</p>
          <p class="project-title" lang="en">CodeMark: Benchmarking, Provenance, Attribution, and Risk Auditing for Source-Code Watermarking in Code Generation Models</p>
          <p>${zh?'我构建了 CodeMarkBench，对四种水印方法、五个代码模型和七组任务进行交叉评测。在 140 次运行中，STONE 标记的程序测试通过率最高，但只有它的检测器误报了未加水印的程序。':'I built CodeMarkBench to compare four watermarking methods across five code models and seven task groups. Across 140 runs, programs marked with STONE passed tests most often. Yet only the STONE detector flagged unmarked programs as watermarked.'}</p>
          <p class="resource-links">${anchor(links.benchmark,zh?'评测基准与结果':'Benchmark and results')}${anchor(links.code,zh?'毕业设计代码版本':'Project code snapshot')}</p>
        </div>
      </div>
      <section class="training" id="short-courses" aria-labelledby="training-heading">
        <h3 id="training-heading">${e(w.training)}</h3>
        <div>
          <p class="training-title">${anchor(shortCourses.url, w.trainingTitle)}</p>
          <p class="venue">${e(shortCourses.organizer)}</p>
          <ul class="course-list">
            ${shortCourses.tracks.map(([name,when]) => `<li><span lang="en">${e(name)}</span><span class="venue">${e(when[zh ? 1 : 0])}</span></li>`).join('')}
          </ul>
        </div>
      </section>
    </section>
    <section class="wrap section" id="activities">
      <div class="heading"><h2>${zh?'服务与荣誉':'Service & recognition'}</h2></div>
      <dl>${distinctions.map(([label,en,cn,url])=>`<div><dt>${url?anchor(url,label+''):label}</dt><dd>${zh?cn:en}</dd></div>`).join('')}</dl>
      <section class="work-group" id="talks" aria-labelledby="talks-heading">
        <div class="work-head"><h3 id="talks-heading">${e(w.talks)}</h3></div>
        <article class="paper" id="talk-ranlp">
          <span class="paper-type">RANLP</span>
          <div>
            <h4>${e(w.ranlpTitle)}</h4>
            <p class="venue">${e(w.ranlpEvent)}</p>
            <p class="work-note">${e(w.ranlpDescription)}</p>
            <ul class="resource-links"><li>${anchor('#work-gdpr-bench', w.ranlpLink)}</li></ul>
          </div>
        </article>
      </section>
      <section class="work-group" id="src" aria-labelledby="src-heading">
        <div class="work-head"><h3 id="src-heading">${e(w.competition)}</h3></div>
        <ol class="papers">${competitions.map(row => workRow(row,w,'competition')).join('')}</ol>
      </section>
    </section>
    <section class="wrap section" id="contact">
      <div class="heading"><h2>${w.nav.contact}</h2>${anchor('#top',w.back)}</div>
      <a class="address" href="mailto:${links.email}">${links.email}</a>
      <div class="profiles">${labelProfiles.map(([name,url])=>anchor(url,name+'')).join('')}</div>
    </section>
  </main>
  <footer class="wrap">© 2026 Haoyi Zhang <span>${zh?'更新于 2026 年 12 月':'Updated December 2026'}</span></footer>
</body>
</html>
`.replace(/^[ \t]+\n/gm, '');
}

fs.writeFileSync(path.join(__dirname,'index.html'), page('en'));
fs.writeFileSync(path.join(__dirname,'zh.html'), page('zh'));
fs.writeFileSync(path.join(__dirname,'404.html'), `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex"><title>Page not found · Haoyi Zhang</title>
<link rel="stylesheet" href="/portfolio.css?v=20261217c"></head>
<body><main class="wrap not-found"><p class="eyebrow">404</p><h1>Page not found</h1>
<p>This address does not point to a page on the site.</p><p><a href="/">Go to the homepage</a> · <a href="/zh.html" lang="zh-Hans">返回中文主页</a></p></main></body></html>
`);
