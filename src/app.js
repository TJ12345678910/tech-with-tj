/* Tech With TJ: render + router.
   Part 1 is pure (string in, string out) and is also run by build.mjs to pre-render every page.
   Part 2 (bottom) only runs in a browser: History API routing, hydration and events. */

const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const safeUrl = u => /^https?:\/\//i.test(u) ? u : '#';

function inline(s){
  s = esc(s);
  return s.replace(/`([^`]+)`/g,'<code>$1</code>')
          .replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>')
          .replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g,(m,t,u)=>`<a href="${safeUrl(u)}" target="_blank" rel="noopener">${t}</a>`);
}
function md(src){
  const lines = src.split('\n'); let out = '', list = null, code = false, buf = [];
  const close = () => { if(list){ out += `</${list}>`; list = null; } };
  for(const l of lines){
    if(l.trim().startsWith('```')){ if(code){ out += `<pre><code>${esc(buf.join('\n'))}</code></pre>`; buf=[]; code=false; } else { close(); code=true; } continue; }
    if(code){ buf.push(l); continue; }
    let m;
    if((m = l.match(/^##\s+(.*)/))){ close(); out += `<h2>${inline(m[1])}</h2>`; }
    else if((m = l.match(/^[-*]\s+(.*)/))){ if(list!=='ul'){ close(); out += '<ul>'; list='ul'; } out += `<li>${inline(m[1])}</li>`; }
    else if((m = l.match(/^\d+\.\s+(.*)/))){ if(list!=='ol'){ close(); out += '<ol>'; list='ol'; } out += `<li>${inline(m[1])}</li>`; }
    else if(l.trim()===''){ close(); }
    else { close(); out += `<p>${inline(l)}</p>`; }
  }
  close(); return out;
}

const ytThumb = id => `https://i.ytimg.com/vi/${encodeURIComponent(id)}/hqdefault.jpg`;
const ytBig = id => `https://i.ytimg.com/vi/${encodeURIComponent(id)}/maxresdefault.jpg`;
const playIcon = '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';
const svg = p => `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const ic = {
  server: svg('<rect x="3" y="4" width="18" height="7" rx="2"/><rect x="3" y="13" width="18" height="7" rx="2"/><path d="M7 7.5h.01M7 16.5h.01"/>'),
  pc: svg('<rect x="4" y="3" width="16" height="18" rx="2"/><circle cx="12" cy="10" r="3.2"/><path d="M8 17h8"/>'),
  desk: svg('<rect x="3" y="4" width="18" height="11" rx="2"/><path d="M8 20h8M12 15v5"/>'),
  yt: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8zM10 15V9l5.2 3z"/></svg>'
};

const fmtDate = d => new Date(d+'T12:00:00Z').toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric',timeZone:'UTC'});
const fmtDateLong = d => new Date(d+'T12:00:00Z').toLocaleDateString('en-US',{month:'long',day:'numeric',year:'numeric',timeZone:'UTC'});
const fmtViews = n => n>=10000 ? (n/1000).toFixed(0)+'K' : n>=1000 ? (n/1000).toFixed(1).replace(/\.0$/,'')+'K' : String(n);
const isoDuration = d => { const p = d.split(':').map(Number); const [h,m,s] = p.length===3 ? p : [0,p[0],p[1]]; return 'PT'+(h?h+'H':'')+(m?m+'M':'')+(s?s+'S':''); };

/* ---------- data ---------- */
const slugify = t => { let s = t.toLowerCase().replace(/&/g,' and ').replace(/['’]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,''); if(s.length>64){ s = s.slice(0,64); const i = s.lastIndexOf('-'); if(i>30) s = s.slice(0,i); } return s.replace(/-+$/,''); };
const V = VIDEOS.map(([id,title,date,type,dur,views]) => ({id,title,date,short:type==='S',dur,views}));
(() => { const used = new Set(); V.forEach(v => { let s = slugify(v.title) || 'video'; if(used.has(s)) s += '-' + v.id.replace(/[^a-z0-9]/gi,'').slice(0,5).toLowerCase(); used.add(s); v.slug = s; v.path = `/videos/${s}/`; }); })();
POSTS.forEach(p => { p.path = `/guides/${p.slug}/`; });
const LONG = V.filter(v=>!v.short), SHORTS = V.filter(v=>v.short);
const totalViews = V.reduce((a,v)=>a+v.views,0);
const PAGE_SIZE = 24;

/* ---------- routing ---------- */
const PAGES = {home:'/', videos:'/videos/', about:'/about/', sponsorship:'/sponsorship/', contact:'/contact/'};
function resolve(path){
  const p = (path.replace(/\/+$/,'') || '/');
  if(p==='/') return {name:'home'};
  let m;
  if(p==='/videos') return {name:'videos'};
  if((m = p.match(/^\/videos\/([^/]+)$/))){ const v = V.find(x=>x.slug===m[1]); return v ? {name:'video', v} : {name:'notfound'}; }
  if((m = p.match(/^\/guides\/([^/]+)$/))){ const g = POSTS.find(x=>x.slug===m[1]); return g ? {name:'guide', g} : {name:'notfound'}; }
  for(const k of ['about','sponsorship','contact']) if(p==='/'+k) return {name:k};
  return {name:'notfound'};
}
const routePath = r => r.name==='video' ? r.v.path : r.name==='guide' ? r.g.path : (PAGES[r.name] || '/');
const navActive = r => ({home:'home',videos:'videos',video:'videos',guide:'videos',about:'about',sponsorship:'sponsorship',contact:'contact'}[r.name] || '');
const NAV = [['home','Home'],['videos','Videos'],['about','About'],['sponsorship','Sponsorship'],['contact','Contact']];
const navHTML = active => NAV.map(([k,l])=>`<a href="${PAGES[k]}" data-r="${k}"${k===active?' class="on" aria-current="page"':''}>${l}</a>`).join('');

/* ---------- page metadata (title, description, share image, structured data) ---------- */
function meta(r){
  const base = SITE.url, name = SITE.name;
  const org = {"@type":"Organization","name":name,"url":base+'/',"logo":base+'/assets/logo.webp',"sameAs":[SITE.channelUrl]};
  const crumbs = items => ({"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":items.map(([n,u],i)=>({"@type":"ListItem","position":i+1,"name":n,"item":base+u}))});
  let m = {title:name, description:SITE.tagline, image:base+'/assets/og.jpg', type:'website', noindex:false, ld:[]};
  switch(r.name){
    case 'home':
      m.title = `${name} | PC builds, homelab gear & honest tech reviews`;
      m.description = `${SITE.tagline} ${V.length} videos on PC builds, networking, 3D printing, keyboards, mics and more.`;
      m.ld = [{"@context":"https://schema.org","@type":"WebSite","name":name,"url":base+'/'}, Object.assign({"@context":"https://schema.org"}, org)];
      break;
    case 'videos':
      m.title = `All videos | ${name}`;
      m.description = `Browse all ${V.length} videos from ${name}: ${LONG.length} long-form reviews, builds and tutorials plus ${SHORTS.length} Shorts. Search by product or topic.`;
      m.ld = [crumbs([['Home','/'],['Videos','/videos/']])];
      break;
    case 'video': {
      const v = r.v, kind = v.short ? 'Short' : 'video';
      m.title = `${v.title} | ${name}`;
      m.description = `${v.title}. A ${v.dur} ${kind} from ${name}, published ${fmtDateLong(v.date)}. Hands-on tech reviews, PC builds and homelab gear.`;
      m.image = ytBig(v.id); m.type = 'video.other';
      m.ld = [{"@context":"https://schema.org","@type":"VideoObject","name":v.title,"description":m.description,"thumbnailUrl":[ytBig(v.id), ytThumb(v.id)],"uploadDate":v.date,"duration":isoDuration(v.dur),"embedUrl":`https://www.youtube.com/embed/${v.id}`,"url":base+v.path,"publisher":org,"interactionStatistic":{"@type":"InteractionCounter","interactionType":{"@type":"WatchAction"},"userInteractionCount":v.views}},
              crumbs([['Home','/'],['Videos','/videos/'],[v.title,v.path]])];
      break; }
    case 'guide':
      m.title = `${r.g.title} | ${name}`; m.description = r.g.summary; m.type = 'article';
      if(r.g.video) m.image = ytBig(r.g.video);
      m.ld = [{"@context":"https://schema.org","@type":"Article","headline":r.g.title,"description":r.g.summary,"url":base+r.g.path,"author":{"@type":"Person","name":"TJ"},"publisher":org}];
      break;
    case 'about':
      m.title = `About | ${name}`;
      m.description = `Welcome to ${name}. Hands-on tech like PC builds, homelab gear, desk setups, and honest reviews of the tools I actually use.`;
      m.ld = [crumbs([['Home','/'],['About','/about/']])]; break;
    case 'sponsorship':
      m.title = `Sponsor ${name} | Media kit & audience`;
      m.description = `Partner with ${name}. Real channel stats, audience breakdown and sponsorship formats for tech brands.`;
      m.ld = [crumbs([['Home','/'],['Sponsorship','/sponsorship/']])]; break;
    case 'contact':
      m.title = `Contact | ${name}`; m.description = `Get in touch with ${name} for questions, video ideas, or sponsorships.`;
      m.ld = [crumbs([['Home','/'],['Contact','/contact/']])]; break;
    default:
      m.title = `Page not found | ${name}`; m.description = 'That page does not exist.'; m.noindex = true;
  }
  m.url = base + routePath(r);
  return m;
}

/* ---------- page bodies ---------- */
function videoCard(v, i=0){
  return `<a class="card rise" style="animation-delay:${Math.min(i,8)*55}ms" href="${v.path}">
    <div class="thumb"><img class="yt" src="${ytThumb(v.id)}" alt="" width="480" height="360" loading="lazy" onerror="this.remove()">
      <span class="play">${playIcon}</span>
      ${v.short?'<span class="badge short">Short</span>':''}<span class="badge dur">${esc(v.dur)}</span></div>
    <div class="body"><h3>${esc(v.title)}</h3><div class="meta">${fmtDate(v.date)} · ${fmtViews(v.views)} views</div></div></a>`;
}
function guideCard(p, i=0){
  return `<a class="card rise" style="animation-delay:${i*70}ms" href="${p.path}">
    <div class="thumb">${p.video?`<img class="yt" src="${ytThumb(p.video)}" alt="" loading="lazy" onerror="this.remove()">`:'<img class="mark" src="/assets/logo.webp" alt="">'}<span class="badge short">Guide</span></div>
    <div class="body"><div class="meta">${esc(p.date)}</div><h3>${esc(p.title)}</h3><p>${esc(p.summary)}</p>
    ${(p.tags||[]).map(t=>`<span class="tag">${esc(t)}</span>`).join('')}</div></a>`;
}

function bodyHome(){
  const latest = LONG.slice(0,3);
  const popular = [...LONG].sort((a,b)=>b.views-a.views).slice(0,3);
  return `<div class="wrap">
    <section class="hero">
      <div class="rise"><div class="eyebrow"><i></i>New videos every week</div>
        <h1>Hands-on <span>tech</span>, honestly reviewed.</h1>
        <p>${esc(SITE.tagline)}</p>
        <a class="btn" href="${safeUrl(SITE.channelUrl)}" target="_blank" rel="noopener">${ic.yt} Subscribe on YouTube</a>
        <a class="btn ghost" href="/videos/">Browse all videos</a>
        <div class="heroStats"><span><b>${V.length}</b> videos</span><span><b>${fmtViews(totalViews)}</b> views</span><span><b>${esc(SPONSOR.stats.subscribers)}</b> subscribers</span></div></div>
      <div class="hero-logo rise" style="animation-delay:120ms"><img src="/assets/logo.webp" alt="Tech With TJ logo" width="720" height="720"></div>
    </section>
    <h2 class="sec">What I cover</h2>
    <div class="topics">
      <div class="topic"><div class="ic">${ic.pc}</div><h3>PC builds</h3><p>Cases, parts, and full builds, from picking components to cable management.</p></div>
      <div class="topic"><div class="ic">${ic.server}</div><h3>Homelab gear</h3><p>NAS boxes, networking, and self-hosted setups I actually run.</p></div>
      <div class="topic"><div class="ic">${ic.desk}</div><h3>Desk setups &amp; reviews</h3><p>Keyboards, mics, monitors, and the gear on my desk, reviewed honestly.</p></div>
    </div>
    <h2 class="sec">Latest videos</h2><div class="grid">${latest.map(videoCard).join('')}</div>
    <h2 class="sec">Most watched</h2><div class="grid">${popular.map(videoCard).join('')}</div>
    <div class="band"><h2>Never miss an upload.</h2><p>New videos land on YouTube every week. Subscribe so you don't miss one.</p>
      <a class="btn" href="${safeUrl(SITE.channelUrl)}" target="_blank" rel="noopener">${ic.yt} Subscribe</a>
      <a class="btn ghost" href="/sponsorship/">Partner with me</a></div>
  </div>`;
}

/* The videos page shows PAGE_SIZE cards. Pre-rendered HTML also carries a plain list of every
   other video as links (hidden) so crawlers find all of them without running JavaScript. */
function bodyVideos(opts={}){
  const seo = opts.prerender ? `<nav class="seo-links" hidden aria-label="All videos">${V.slice(PAGE_SIZE).map(v=>`<a href="${v.path}">${esc(v.title)}</a>`).join(' ')}</nav>` : '';
  return `<div class="wrap"><h1 class="sec h1sec">All videos</h1>
    ${POSTS.length ? `<h2 class="sub">Written guides</h2><div class="grid" style="margin-bottom:34px">${POSTS.map(guideCard).join('')}</div><h2 class="sub">Videos</h2>` : ''}
    <div class="toolbar"><div class="filters" id="f">
      <button class="on" data-k="all" type="button">All <i>${V.length}</i></button><button data-k="long" type="button">Videos <i>${LONG.length}</i></button><button data-k="short" type="button">Shorts <i>${SHORTS.length}</i></button></div>
      <input class="search" id="q" type="search" placeholder="Search videos…" aria-label="Search videos"></div>
    <div class="grid" id="g">${V.slice(0,PAGE_SIZE).map(videoCard).join('')}</div>
    <div class="more"><span id="count" class="meta">Showing ${PAGE_SIZE} of ${V.length}</span><button class="btn ghost" id="more" type="button">Show more</button></div>${seo}</div>`;
}

function bodyVideo(v){
  const yt = `https://www.youtube.com/watch?v=${encodeURIComponent(v.id)}`;
  const guide = POSTS.find(p=>p.video===v.id);
  const idx = V.findIndex(x=>x.id===v.id);
  const related = V.filter(x=>x.short===v.short && x.id!==v.id).sort((a,b)=>Math.abs(V.indexOf(a)-idx)-Math.abs(V.indexOf(b)-idx)).slice(0,3);
  return `<div class="wrap"><article class="post rise">
    <nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a> › <a href="/videos/">Videos</a></nav>
    <div class="meta" style="margin-top:20px">${fmtDate(v.date)} · ${esc(v.dur)} · ${fmtViews(v.views)} views${v.short?' · Short':''}</div>
    <h1>${esc(v.title)}</h1>
    <div class="player${v.short?' vertical':''}" id="pl" data-id="${esc(v.id)}" data-title="${esc(v.title)}"><div class="thumb"><img class="yt" src="${ytThumb(v.id)}" alt="Thumbnail for ${esc(v.title)}" onerror="this.remove()"></div>
      <button class="go" type="button" aria-label="Play video"><span class="play">${playIcon}</span></button></div>
    <p><a class="btn" href="${yt}" target="_blank" rel="noopener">${ic.yt} Watch on YouTube</a>
    ${guide?`<a class="btn ghost" href="${guide.path}">Read the written guide</a>`:''}
    <a class="btn ghost" href="${safeUrl(SITE.channelUrl)}?sub_confirmation=1" target="_blank" rel="noopener">Subscribe</a></p></article>
    <h2 class="sec">More like this</h2><div class="grid">${related.map(videoCard).join('')}</div></div>`;
}

function bodyGuide(p){
  const vid = p.video ? `<p><a class="btn" href="${(V.find(x=>x.id===p.video)||{path:'/videos/'}).path}">${ic.yt} Watch the video</a></p>` : '';
  return `<div class="wrap"><article class="post rise">
    <nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a> › <a href="/videos/">Videos</a></nav>
    <div class="meta" style="margin-top:20px">${esc(p.date)} ${(p.tags||[]).map(t=>`· ${esc(t)}`).join(' ')}</div>
    <h1>${esc(p.title)}</h1>${vid}
    <div class="prose">${md(p.body)}</div></article></div>`;
}

function bodyAbout(){
  return `<div class="wrap rise"><h2 class="sec">About</h2>
    <div class="about-top"><img src="/assets/logo.webp" alt="Tech With TJ logo" width="720" height="720"><div class="about prose">
    <h1 class="about-h">Welcome to TechWithTJ</h1>
    <p>I'm TJ, and this channel focuses on hands-on tech like PC builds, homelab gear, desk setups, and honest reviews of the tools I actually use.</p>
    <p>If you enjoy seeing how tech fits into real setups, you're in the right place.</p></div></div></div>`;
}

function bodySponsorship(){
  const S = SPONSOR;
  const bars = rows => rows.map(([l,v]) => `<div class="bar"><span>${esc(l)}</span><span class="pct">${Number(v)}%</span><span class="track"><span class="fill" style="--v:${Number(v)}"></span></span></div>`).join('');
  return `<div class="wrap rise">
    <section class="hero" style="grid-template-columns:1fr;padding-bottom:0"><div><div class="eyebrow"><i></i>Media kit</div><h1>Partner with <span>Tech With TJ</span></h1><p>${esc(S.pitch)}</p></div></section>
    <div class="stats">
      <div><b>${esc(S.stats.subscribers)}</b><span>Subscribers</span></div>
      <div><b>${esc(S.stats.avgViews)}</b><span>Views, last 28 days</span></div>
      <div><b>${esc(S.stats.engagement)}</b><span>Engaged-view rate</span></div>
    </div>
    <span class="src">Source: YouTube Studio analytics, 28 days to Dec 19, 2026. Subscribers as of today.</span>

    <h2 class="sec">Brand integrations</h2>
    <div class="spon-grid">${S.integrations.length ? S.integrations.map(i=>`<div class="card"><div class="body">
      <span class="brand">${esc(i.brand)}</span><h3>${esc(i.title)}</h3><span class="fmt">${esc(i.format)}</span>
      <div class="result"><span>${esc(i.label)}</span><b>${esc(i.result)}</b></div></div></div>`).join('') : `<div class="card"><div class="body">
      <span class="brand">Open slot</span><h3>Be the first featured brand</h3><span class="fmt">Early partners get the most attention and a custom-built integration.</span>
      <div class="result"><span>Let's talk</span><a href="/contact/" class="fmt">Get in touch →</a></div></div></div>`}</div>

    <h2 class="sec">Audience</h2>
    <div class="spon-grid">${Object.entries(S.audience).map(([k,rows])=>`<div class="panel"><h3>${esc(k)}</h3>${bars(rows)}</div>`).join('')}</div>
    <span class="src">Source: YouTube Studio analytics, same 28 days. Country shares are of views YouTube attributes to a country.</span>

    <h2 class="sec">Sponsorship formats</h2>
    <div class="spon-grid">${S.formats.map(f=>`<div class="card tier"><div class="body">
      <span class="len">${esc(f.length)}${f.rate ? ' · ' + esc(f.rate) : ''}</span><h3>${esc(f.name)}</h3>
      <ul>${f.points.map(p=>`<li>${esc(p)}</li>`).join('')}</ul></div></div>`).join('')}</div>

    <h2 class="sec">Book a sponsorship</h2>
    <div class="contact"><h3>Let's plan your integration.</h3>
      <p>Send a short note with your product, goal, and timeline. ${esc(S.responseTime)}.</p>
      <div class="email-box">${esc(SITE.email)}</div>
      <button class="btn" type="button" id="copy">Copy Booking Email</button>
      <a class="btn ghost" href="${safeUrl(SITE.channelUrl)}" target="_blank" rel="noopener">YouTube channel ↗</a></div>
  </div>`;
}

function bodyContact(){
  return `<div class="wrap rise"><h2 class="sec">Contact</h2><div class="about prose">
    <h1 class="about-h">Get in touch</h1>
    <p>Questions, video ideas, or just want to say hi? Email me at <strong>${esc(SITE.email)}</strong>.</p>
    <p>Looking to sponsor a video? Check the <a href="/sponsorship/">Sponsorship</a> page.</p>
    <p><a class="btn" href="${safeUrl(SITE.channelUrl)}" target="_blank" rel="noopener">${ic.yt} YouTube channel</a></p></div></div>`;
}

function bodyNotFound(){
  return `<div class="wrap rise"><div class="about prose" style="margin-top:80px"><h1 class="about-h">Page not found</h1>
    <p>That page doesn't exist, or the video moved.</p>
    <p><a class="btn" href="/">Go home</a><a class="btn ghost" href="/videos/">Browse all videos</a></p></div></div>`;
}

function body(r, opts){
  switch(r.name){
    case 'home': return bodyHome();
    case 'videos': return bodyVideos(opts);
    case 'video': return bodyVideo(r.v);
    case 'guide': return bodyGuide(r.g);
    case 'about': return bodyAbout();
    case 'sponsorship': return bodySponsorship();
    case 'contact': return bodyContact();
    default: return bodyNotFound();
  }
}

/* ============ Part 2: browser only ============ */
if(typeof window !== 'undefined' && typeof document !== 'undefined'){
(() => {
  const $app = document.getElementById('app');
  const root = document.documentElement;
  let toastT;
  const toast = msg => { const t = document.getElementById('toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(()=>t.classList.remove('show'), 2200); };
  const setMeta = (id, attr, val) => { const el = document.getElementById(id); if(el) el.setAttribute(attr, val); };

  function bind(r){
    if(r.name==='sponsorship'){
      document.getElementById('copy').addEventListener('click', async () => {
        try { await navigator.clipboard.writeText(SITE.email); toast('Email copied: ' + SITE.email); }
        catch(e){ toast('Select and copy the email shown on the page'); }
      });
    }
    if(r.name==='video'){
      const pl = document.getElementById('pl');
      pl.querySelector('.go').addEventListener('click', () => {
        pl.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(pl.dataset.id)}?autoplay=1" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen title="${esc(pl.dataset.title)}"></iframe>`;
      });
    }
    if(r.name==='videos'){
      let kind = 'all', q = '', shown = PAGE_SIZE;
      const g = document.getElementById('g'), more = document.getElementById('more'), count = document.getElementById('count');
      const draw = () => {
        const needle = q.trim().toLowerCase();
        const list = V.filter(v => (kind==='all' || (kind==='short')===v.short) && (!needle || v.title.toLowerCase().includes(needle)));
        g.innerHTML = list.length ? list.slice(0,shown).map((v,i)=>videoCard(v,i)).join('') : '<div class="empty">No videos match that search.</div>';
        count.textContent = `Showing ${Math.min(shown,list.length)} of ${list.length}`;
        more.style.display = list.length>shown ? '' : 'none';
      };
      document.getElementById('f').addEventListener('click', e => {
        const b = e.target.closest('button'); if(!b) return; kind = b.dataset.k; shown = PAGE_SIZE;
        document.querySelectorAll('#f button').forEach(x=>x.classList.toggle('on',x===b)); draw();
      });
      document.getElementById('q').addEventListener('input', e => { q = e.target.value; shown = PAGE_SIZE; draw(); });
      more.addEventListener('click', () => { shown += PAGE_SIZE; draw(); });
    }
  }

  function render(path, first){
    const r = resolve(path), m = meta(r);
    document.title = m.title;
    setMeta('m-desc','content',m.description); setMeta('m-canon','href',m.url);
    setMeta('og-title','content',m.title); setMeta('og-desc','content',m.description);
    setMeta('og-url','content',m.url); setMeta('og-image','content',m.image); setMeta('og-type','content',m.type);
    setMeta('tw-image','content',m.image); setMeta('m-robots','content',m.noindex?'noindex':'index,follow');
    const ld = document.getElementById('ld'); if(ld) ld.textContent = JSON.stringify(m.ld);
    // first load: the page is already pre-rendered; skip replaying entrance animations
    if(first) root.classList.add('no-anim');
    $app.innerHTML = body(r);
    bind(r);
    document.getElementById('nav').innerHTML = navHTML(navActive(r));
    if(!first) window.scrollTo(0,0);
    else requestAnimationFrame(()=>requestAnimationFrame(()=>root.classList.remove('no-anim')));
  }

  function go(url){
    const u = new URL(url, location.origin);
    history.pushState(null, '', u.pathname + u.search);
    render(u.pathname, false);
  }

  // same-site links navigate without a page reload
  document.addEventListener('click', e => {
    if(e.defaultPrevented || e.button!==0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = e.target.closest('a[href]');
    if(!a || a.target==='_blank' || a.hasAttribute('download')) return;
    const u = new URL(a.href, location.href);
    if(u.origin!==location.origin || !a.getAttribute('href').startsWith('/')) return;
    e.preventDefault();
    if(u.pathname===location.pathname && !u.search){ window.scrollTo({top:0,behavior:'smooth'}); return; }
    go(a.href);
  });
  addEventListener('popstate', () => render(location.pathname, false));

  // old #hash links (shared before clean URLs existed) -> clean paths
  if(location.hash.length > 1){
    const h = location.hash.slice(1); let to = null, m;
    if(PAGES[h]) to = PAGES[h];
    else if((m = h.match(/^video-(.+)$/))){ const v = V.find(x=>x.id===m[1]); if(v) to = v.path; }
    else if((m = h.match(/^post-(.+)$/))){ const g = POSTS.find(x=>x.slug===m[1]); if(g) to = g.path; }
    if(to) history.replaceState(null,'',to);
  }
  document.getElementById('yr').textContent = new Date().getFullYear();
  render(location.pathname, true);
})();
}
