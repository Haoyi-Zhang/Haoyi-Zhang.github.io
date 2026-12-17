'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { icon, figure } = require("./graphics.cjs");
const { distinctions, experience, links, models, publications, accepted, preprints, equalContribution, competitions, resources, shortCourses, copy } = require('./content.cjs');
const notes = require('./papers.cjs');
const {interests,studies,ongoing} = require('./research.cjs');
function study(item,zh,open) {
  return `<details${open?' open':''}><summary>${e(item[Number(zh)])}</summary><p>${e(item[2+Number(zh)])}</p></details>`;
}
const origin = 'https://haoyi-zhang.github.io/';
const e = (s) => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const anchor = (url, title, cls = '') => '<a' + (cls ? ' class="' + cls + '"' : '') + ' href="' + e(url) + '">' + e(title) + '</a>';
const labelProfiles = [
  ['Google Scholar', links.scholar],
  ['GitHub', links.github],
  ['ORCID', links.orcid],
  ['Researchr', links.conference], ['LinkedIn', links.linkedin],
];
const sections = ['about','news','research','publications','education','contact'];
const news = [
  ['2026', 'Four first-author papers accepted for ICSE 2027 SEIP, AAAI 2027 Main Technical Track, and EACL 2027 Findings.', '四篇第一作者论文获 ICSE 2027 SEIP、AAAI 2027 Main Technical Track 和 EACL 2027 Findings 录用。'],
  ['2026', 'Completed a BEng (Hons) in Data Science and Big Data Technology with First-Class Honours.', '完成数据科学与大数据技术工学学士课程，获一等荣誉学位。'],
  ['2025', 'Presented research on automated compliance detection at RANLP 2025.', '在 RANLP 2025 报告自动化合规检测研究。'],
  ['2024', 'Co-authored EGGesture, published in ACM Multimedia 2024.', '合作论文 EGGesture 发表于 ACM Multimedia 2024。'],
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
    ...(source === 'competition' ? [[words.competitionLink, ref]] : []),
    ...(resources[id] || []).map(([key, url]) => [words.resource[key], url]),
  ];
  const zh = words===copy.zh;
  const feature = notes[id]?.[zh?'zh':'en'];
  const idx = accepted.findIndex(item=>item[0]===id);
  return `
    <li class="paper" id="work-${id}">
      <span class="paper-type">${feature?`<b>${venue.split(' · ')[0].replace(' Findings','')}</b>${['SEIP','Main Technical Track','Main Technical Track','Findings'][idx]}`:e(words.label[kind])}</span>
      <div>
        <h4 lang="en">${titleMarkup}</h4>
        <p class="authors">${byline}</p>
        <p class="venue">${e(venue)}${status ? ' <span class="work-status">' + e(words.status[status]) + '</span>' : ''}</p>
        ${feature ? `<p class="result">${e(feature[0])}</p>
        <details class="explanation"><summary>${e(feature[1])}</summary><div>
          <div><p>${e(feature[2])}</p><p>${e(feature[3])}</p></div>${figure(idx,zh)}
        </div></details>` : ''}
        ${source!=='competition'?`<button class="cite" hidden data-cite="${e(names.join(', ')+'. '+title+(title.endsWith('?')?' ':'. ')+venue+(source==='accepted'?' (accepted)':source==='publication'?'. https://doi.org/'+ref:'. '+ref))}">${words===copy.en?'Copy citation':'复制引用'}</button>`:''}
        ${words.notes[id] ? '<p class="work-note">' + e(words.notes[id]) + '</p>' : ''}
        ${related.length ? '<ul class="resource-links">' + related.map(([label,url]) => '<li>' + anchor(url,label) + '</li>').join('') + '</ul>' : ''}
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
  <script src="portfolio.js" defer></script>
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
  <link rel="stylesheet" href="portfolio.css">
</head>
<body id="top">
  <a class="skip-link" href="#content">${e(w.skip)}</a>
  <header>
    <div class="wrap bar">
      <a class="brand" href="#top" aria-label="Haoyi Zhang"><img src="monogram.svg" width="48" height="35" alt=""><span class="brand-name">Haoyi Zhang<small>${zh?'研究者主页':'Research notes'}</small></span></a>
      <nav aria-label="${zh?'主导航':'Main navigation'}">${sections.map((id,i)=>anchor('#'+id,w.nav[i])).join('')}</nav>
      <a class="lang" href="${zh?'index':'zh'}.html" hreflang="${zh?'en':'zh-Hans'}" lang="${zh?'en':'zh-Hans'}">${icon('globe')}${zh?'English':'中文'}</a>
    </div>
  </header>
  <main id="content">
    <section class="wrap hero" id="about" aria-labelledby="name">
      <div class="bio">
        <p class="kicker">${w.tagline}</p>
        <h1 id="name">${w.name}</h1>
        <p class="intro">${w.intro}</p>
        <p class="degree">${zh?'我在西交利物浦大学完成本科课程，获利物浦大学一等荣誉工学学士学位。':'I earned a first-class BEng from the University of Liverpool through Xi’an Jiaotong-Liverpool University.'}</p>
        <div class="profiles">
          <a class="primary" href="mailto:${links.email}">${icon('email')}${zh?'联系我':'Email me'}</a>
          <a href="${links.scholar}">${icon('scholar')}Google Scholar</a>
          <a href="${links.github}">${icon('github')}GitHub</a>
          <a href="${links.orcid}">ORCID ${icon('out')}</a>
        </div>
        <div class="hero-facts" aria-label="${zh?'学术概览':'Academic snapshot'}">
          <div><strong>4</strong><span>${zh?'第一作者录用论文':'first-author papers accepted'}</span></div>
          <div><strong>10</strong><span>${zh?'已发表作品':'published works'}</span></div>
          <div><strong>3</strong><span>${zh?'公开稿件':'public manuscripts'}</span></div>
        </div>
      </div>
      <aside class="profile-card">
        <p class="profile-label">${zh?'研究概览':'Research at a glance'}</p>
        <ul>
          <li>${zh?'软件工程与可靠性':'Software engineering & reliability'}</li>
          <li>${zh?'程序分析与软件安全':'Program analysis & software security'}</li>
          <li>${zh?'鲁棒算法与可验证证明':'Robust algorithms & certifiable proofs'}</li>
          <li>${zh?'代码智能与评测':'AI for code & evaluation'}</li>
        </ul>
        <div class="profile-rule"></div>
        <p class="profile-label">${zh?'教育经历':'Education'}</p>
        <p class="profile-value">${zh?'利物浦大学一等荣誉工学学士':'First-Class BEng (Hons)'}</p>
        <p class="profile-muted">${zh?'西交利物浦大学完成课程':'University of Liverpool · XJTLU'}</p>
      </aside>
    </section>
    <section class="wrap news" id="news" aria-labelledby="news-heading">
      <div class="section-kicker"><h2 id="news-heading">${zh?'最新消息':'News'}</h2><span>${zh?'按时间倒序':'Recent updates'}</span></div>
      <ol class="news-list">${news.map(([date,en,cn])=>'<li><time>'+e(date)+'</time><p>'+e(zh?cn:en)+'</p></li>').join('')}</ol>
    </section>
    <section class="wrap highlights" id="research">
      <div class="heading"><h2>${zh?'研究':'Research'}</h2><span>${zh?'四个正在推进的问题':'Four questions I am pursuing'}</span></div>
      <p class="research-lead">${zh?'我的研究围绕一个共同目标展开：让软件系统、算法结论和代码智能的结果更容易被检查、复现和信任。下面四项工作分别从运行时观测、概率推断、鲁棒优化和语言学习切入。':'Across my work, I ask how software systems, algorithmic conclusions, and code intelligence can become easier to inspect, reproduce, and trust. These four projects approach that goal through runtime observation, probabilistic inference, robust optimization, and language learning.'}</p>
      <div class="index">${accepted.map(([id],i)=>`
        <a href="#work-${id}">
          <span>${['ICSE · SEIP','AAAI · Main Track','AAAI · Main Track','EACL · Findings'][i]}${icon('arrow')}</span>
          <strong>${zh?['异步追踪的计时边界','条件概率的精确上界','不确定成本下的路径验证','从正例学习语法'][i]:['Tracing async Python','Certifying credal ratios','Checking a chosen path','Learning from positive data'][i]}</strong>
        </a>`).join('')}
      </div>
    </section>
    <section class="wrap section" id="publications">
      <div class="heading"><h2>${w.nav[3]}</h2><span class="contribution-key">† ${w.contribution}</span></div>
      <div class="filters" hidden>
        ${[['all',zh?'全部':'All',accepted.length+publications.length+preprints.length],['accepted',zh?'已录用':'Accepted',accepted.length],['published',zh?'已发表':'Published',publications.length],['preprints',zh?'公开稿件':'Preprints',preprints.length]].map(([id,text,n])=>`<button data-filter="${id}" aria-pressed="${id==='all'}">${text} <small>${n}</small></button>`).join('')}
        <label>${icon('search')}<input type="search" aria-label="${zh?'搜索论文':'Search papers'}" placeholder="${zh?'标题、作者、会议':'Title, author, venue'}"></label>
      </div>
      <p class="match-count" aria-live="polite"></p>
      <p role="status" id="no-results" hidden>${zh?'没有匹配的论文，请更换关键词或分类。':'No matching papers. Try a different keyword or category.'}</p>
      <section class="work-group" id="accepted" aria-labelledby="accepted-heading">
        <div class="work-head"><h3 id="accepted-heading">${e(w.accepted)}</h3></div>
        <ol class="papers">${accepted.map(row => workRow(row,w,'accepted')).join('')}</ol>
      </section>
      <section class="work-group" id="published" aria-labelledby="published-heading">
        <div class="work-head"><h3 id="published-heading">${e(w.published)}</h3></div>
        <ol class="papers">${publications.map(row => workRow(row,w)).join('')}</ol>
      </section>
      <section class="work-group" id="preprints" aria-labelledby="preprints-heading">
        <div class="work-head"><h3 id="preprints-heading">${e(w.preprints)}</h3><p>${e(w.preprintIntro)}</p></div>
        <ol class="papers">${preprints.map(row => workRow(row,w,'public')).join('')}</ol>
      </section>
    </section>
    <section class="wrap topics">
      <h2>${zh?'研究方向':'Research interests'}</h2>
      <div>${interests.map(a=>`<div><h3>${a[+zh]}</h3><p>${a[2+Number(zh)]}</p></div>`).join('')}</div>
    </section>
    <section class="wrap section" id="experience">
      <div class="heading"><h2>${zh?'研究合作':'Research collaborations'}</h2></div>
      ${experience.map(([uni,cn,who,m],i)=>`
      <article class="entry"${i===3?' id="collaboration"':''}>
        <div><span class="time">${zh?'2026 年 '+m+' 月至今':(m===8?'Aug':'Mar')+' 2026 – Present'}</span>
          <h3>${zh?cn:uni}</h3><p class="with">${zh?'合作者：':'With '}${who}</p></div>
        <div>${studies[i].map((item,j)=>study(item,zh,j===0)).join('')}
          ${i===3?'<div class="models">'+models.map(([name,url])=>anchor(url,name+' ↗')).join('')+'</div>':''}</div>
      </article>`).join('')}
      <article class="entry">
        <div><h3>${zh?'其他在研问题':'Other work in progress'}</h3></div>
        <div>${ongoing.map(item=>study(item,zh,false)).join('')}</div>
      </article>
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
          <p>${zh?'毕业设计：':'Final year project: '}${anchor(links.code,'CodeMarkBench ↗')} · ${zh?'导师：':'Supervised by '}Md Maruf Hasan · 81/100</p>
          <p>${zh?'我构建了 CodeMarkBench，对四种水印方法、五个代码模型和七组任务进行交叉评测。在 140 次运行中，STONE 标记的程序测试通过率最高，但只有它的检测器误报了未加水印的程序。':'I built CodeMarkBench to compare four watermarking methods across five code models and seven task groups. Across 140 runs, programs marked with STONE passed tests most often. Yet only the STONE detector flagged unmarked programs as watermarked.'}</p>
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
      <dl>${distinctions.map(([label,en,cn,url])=>`<div><dt>${url?anchor(url,label+' ↗'):label}</dt><dd>${zh?cn:en}</dd></div>`).join('')}</dl>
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
      <div class="heading"><h2>${w.nav[5]}</h2>${anchor('#top',w.back+' ↑')}</div>
      <a class="address" href="mailto:${links.email}">${links.email} ${icon('out')}</a>
      <div class="profiles">${labelProfiles.map(([name,url])=>anchor(url,name+' ↗')).join('')}</div>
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
<link rel="stylesheet" href="/portfolio.css"></head>
<body><main class="wrap not-found"><p class="eyebrow">404</p><h1>Page not found</h1>
<p>This address does not point to a page on the site.</p><p><a href="/">Go to the homepage</a> · <a href="/zh.html" lang="zh-Hans">返回中文主页</a></p></main></body></html>
`);
