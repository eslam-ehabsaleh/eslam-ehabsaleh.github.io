const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* each number counts when it scrolls into view */
const counter=new IntersectionObserver(es=>es.forEach(x=>{if(!x.isIntersecting)return;counter.unobserve(x.target);const c=x.target,b=$('b',c);c.classList.add('in');if(still)return;
  const to=+b.dataset.to,from=+b.dataset.from,t0=performance.now();(function f(now){const k=Math.min(Math.max((now-t0)/1700,0),1),e=1-Math.pow(1-k,3);b.textContent=fmtN(from+(to-from)*e,b.dataset.f);if(k<1)requestAnimationFrame(f)})(t0)}),{threshold:.6});

/* portfolio statistics: published + verified projects, each dataset counted once */
function totals(list){const p=list.filter(x=>x.status==='published'&&x.verified),sets={},tools=new Map();
  p.forEach(x=>{const s=sets[x.datasetId]||(sets[x.datasetId]={});for(const [k,v] of Object.entries(x.metrics||{}))s[k]=Math.max(s[k]||0,v);(x.tools||[]).forEach(t=>tools.set(t.toLowerCase(),t))});
  const sum=k=>Object.values(sets).reduce((a,s)=>a+(s[k]||0),0);
  return {published:p,projects:p.length,revenue:sum('revenue'),orders:sum('orders'),customers:sum('customers'),tools:tools.size}}
const PT=totals(PROJECTS);
const fmt={int:v=>Math.round(v).toLocaleString('en-US'),money:v=>'$'+(v/1e6).toFixed(2)+'M'};
$('#stats').innerHTML=[['Projects completed',PT.projects,'int','briefcase'],['Revenue analyzed',PT.revenue,'money','dollar'],['Orders analyzed',PT.orders,'int','cart'],['Customers analyzed',PT.customers,'int','users']].map(([l,v,f,i])=>`<div class="k ${i==='dollar'?'up':''}">${icon(i)}<span data-v="${v}" data-f="${f}">${fmt[f](v)}</span><small>${l}</small><svg class="trend" viewBox="0 0 48 28" aria-hidden="true"><path class="tl" pathLength="1" d="M3 24 14 17 22 20 43 5"/><path class="th" d="M34 4h10v10"/></svg></div>`).join('');
function count(){const n=$$('#stats span'),lines=$$('#stats .tl'),heads=$$('#stats .th');if(still)return;const t0=performance.now();
  (function f(now){const k=Math.min(Math.max((now-t0)/1600,0),1),e=1-Math.pow(1-k,3);
    n.forEach(el=>el.textContent=fmt[el.dataset.f](el.dataset.v*e));lines.forEach(l=>l.style.strokeDashoffset=1-e);heads.forEach(h=>{h.style.transform=`translate(${-30*(1-e)}px,${16*(1-e)}px)`;h.style.opacity=e});
    if(k<1)requestAnimationFrame(f)})(t0)}
new IntersectionObserver((es,o)=>{if(es.some(x=>x.isIntersecting)){count();o.disconnect()}},{threshold:.4}).observe($('#stats'));

const newest=PT.published.slice().reverse();
$('#cards').innerHTML=newest.map((p,n)=>`<article class="card project rv"><img src="${p.image}" alt="${p.title} dashboard preview"><small class="a">Project ${newest.length-n}${n?'':' <span class="latest">Latest</span>'}</small><h3>${p.title}</h3><p class="mut">${p.subtitle}</p><p class="sum">${p.summary||''}</p><ul class="hl">${(p.highlights||[]).map(([i,v,l])=>`<li>${icon(i)}<b>${v}</b><small>${l}</small></li>`).join('')}</ul><div class="tags">${p.tools.map(t=>`<span>${t}</span>`).join('')}</div><a class="btn f" href="#dashboards">View dashboard</a><a class="btn" href="#project-${p.id}">Read the case study</a>${p.repo?`<a class="btn" href="${p.repo}" target="_blank" rel="noopener">${icon('branch')} GitHub</a>`:''}<button type="button" class="btn share" data-id="${p.id}">${icon('send')} Share</button></article>`).join('');

const phone=matchMedia('(max-width:700px)').matches;
$('#dashlist').innerHTML=newest.filter(p=>p.dashboard).map(p=>`<div class="card"><h3>${p.subtitle}</h3><a class="btn" style="margin:6px 0 14px" href="#project-${p.id}">Read the case study →</a><div class="frame tall" data-src="${p.dashboard}"><button class="btn fs" type="button">${phone?'Open dashboard':'Full screen'}</button></div><p class="hint">For the best experience, view this dashboard on a laptop or tablet.</p><p class="mut">${p.note||"Built with the help of an AI tool."}</p></div>`).join('');
const skill=(i,n,d,c)=>`<div class="skill rv" style="--c:${c}">${icon(i)}<b>${n}</b><small>${d}</small></div>`;
$('#skillbox').innerHTML=`<h3>Excel &amp; Data Analysis</h3><div class="skills">${skill('sheet','Microsoft Excel','PivotTables, charts, analysis','#5cc98a')}${skill('sheet','Google Sheets','Spreadsheets and data analysis','#8bd17c')}${skill('query','Power Query','Preparation inside Excel','#4fd1c5')}${skill('pivot','Power Pivot','Data modelling inside Excel','#d4af5f')}${skill('dax','DAX','Measures and calculated columns','#e2946b')}</div><h3 style="margin-top:30px">Database &amp; Querying</h3><div class="skills">${skill('db','SQL','Querying databases','#7fb2e8')}${skill('db','PostgreSQL','Relational database','#7fb2e8')}</div>`;
if(SITE.tracks&&SITE.tracks.length)$('#skillbox').insertAdjacentHTML('beforeend',`<h3 style="margin-top:30px">Courses &amp; Tracks</h3><div class="skills">${SITE.tracks.map(t=>skill('sheet',t.name,t.provider+' · Completed track','#d4af5f')).join('')}</div>`);


/* reveal and chart animations run once */
const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.12});
const frames=new IntersectionObserver(es=>es.forEach(x=>{if(!x.isIntersecting)return;const d=x.target,f=document.createElement('iframe');f.src=d.dataset.src;f.title='Interactive dashboard';f.allow='fullscreen';d.appendChild(f);frames.unobserve(d)}),{rootMargin:'300px'});
function watch(root){$$('.m',root).forEach(e=>counter.observe(e));$$('.rv,.anim,section h2',root).forEach(e=>io.observe(e));$$('.frame',root).forEach(d=>{if(!$('iframe',d))frames.observe(d)})}
document.addEventListener('click',e=>{
  const fs=e.target.closest('.fs');
  if(fs){const d=fs.parentElement;if(phone){window.open(d.dataset.src,'_blank','noopener');return}const on=d.classList.toggle('full');fs.textContent=on?'Close':'Full screen';document.body.style.overflow=on?'hidden':'';if(on)d.requestFullscreen?.().catch(()=>{});else if(document.fullscreenElement)document.exitFullscreen();return}
  const j=e.target.closest('[data-go]');if(j)$('#sec-'+j.dataset.go).scrollIntoView({behavior:still?'auto':'smooth'});
  const c=e.target.closest('.copy');if(c){const done=t=>{c.textContent=t;setTimeout(()=>c.textContent='Copy',2000)};Promise.resolve().then(()=>navigator.clipboard.writeText(c.dataset.copy)).then(()=>done('Copied'),()=>done('Select the text above'))}});
document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement)$$('.frame.full').forEach(d=>{d.classList.remove('full');$('.fs',d).textContent='Full screen';document.body.style.overflow=''})});

let shown=null;
function render(id){if(shown===id)return;shown=id;const p=PROJECTS.find(x=>x.id===id),s=CASES[id];
  $('#case').innerHTML=`<a class="btn" href="#projects">← Back to projects</a><h1>${p.title}</h1><p class="mut">${p.subtitle}</p><nav class="toc" aria-label="Sections">${s.map(x=>`<button type="button" data-go="${x[0]}">${x[1]}</button>`).join('')}</nav>`+s.map(x=>`<div class="part" id="sec-${x[0]}"><h2>${x[1]}</h2>${x[2]}</div>`).join('');watch($('#case'))}
const secs=$$('main>section'),links=$$('header nav a'),head=$('header'),MAIN=['home','projects','skills','about','contact'];
let page=null;
const headH=()=>document.documentElement.style.setProperty('--hh',head.offsetHeight+'px');
function mark(id){links.forEach(a=>{if(a.getAttribute('href')!=='#'+id)return a.removeAttribute('aria-current');a.setAttribute('aria-current','page');const n=a.parentElement;n.scrollTo({left:a.offsetLeft-n.offsetLeft-n.clientWidth/2+a.offsetWidth/2})})}
let current='';
function spy(){if(page!=='main')return;const line=head.offsetHeight+innerHeight*.3;let id='home';MAIN.forEach(m=>{if($('#'+m).getBoundingClientRect().top<line)id=m});
  if(innerHeight+scrollY>=document.documentElement.scrollHeight-4)id='contact';if(id!==current){current=id;mark(id)}}
const go=(id,behavior)=>scrollTo({top:id==='home'?0:$('#'+id).getBoundingClientRect().top+scrollY-head.offsetHeight,behavior:still?'instant':behavior});
function show(){let h=location.hash.slice(1)||'home';if(h==='story')h='project-global-electronics';
  const pid=h.startsWith('project-')&&CASES[h.slice(8)]?h.slice(8):null,next=pid?'case':h==='dashboards'?'dashboards':'main',was=page,target=MAIN.includes(h)?h:'home';
  page=next;if(pid)render(pid);secs.forEach(s=>s.hidden=next==='main'?!MAIN.includes(s.id):s.id!==next);
  document.title=pid?PROJECTS.find(x=>x.id===pid).title+' | Eslam Ehab':next==='dashboards'?'Dashboards | Eslam Ehab':'Eslam Ehab | Data Analytics Portfolio';
  headH();if(next==='main'){go(target,was==='main'?'smooth':'instant');current=target;mark(target)}else{scrollTo({top:0,behavior:'instant'});current='';mark(next==='case'?'projects':'dashboards')}}
history.scrollRestoration='manual';
addEventListener('hashchange',show);addEventListener('scroll',spy,{passive:true});addEventListener('resize',headH);
addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(a&&page==='main'&&a.getAttribute('href')===location.hash){e.preventDefault();go(location.hash.slice(1),'smooth')}});
watch(document);show();
const tx=$('#tx'),line=tx.textContent;let i=line.length,del=true;
function type(){i+=del?-1:1;tx.textContent=line.slice(0,i);let t=del?15:40;if(!del&&i===line.length){del=true;t=6000}else if(del&&i===0){del=false;t=400}setTimeout(type,t)}
if(!still)setTimeout(type,5000);
const top_=$('#totop'),showTop=()=>top_.classList.toggle('on',scrollY>500);
addEventListener('scroll',showTop,{passive:true});showTop();
top_.onclick=()=>scrollTo({top:0,behavior:still?'auto':'smooth'});


for(const [id,ic] of Object.entries({projects:'folder',dashboards:'chart',skills:'code',about:'user',contact:'send'}))$('#'+id+' h2').insertAdjacentHTML('afterbegin',icon(ic));

const dlg=$('#maildlg');
document.addEventListener('click',e=>{
  const m=e.target.closest('a[href^="mailto:"]');
  if(m&&!('native' in m.dataset)&&dlg.showModal){e.preventDefault();dlg.showModal();return}
  if(e.target===dlg||e.target.closest('#maildlg a'))dlg.close();
});

document.addEventListener('click',e=>{
  const b=e.target.closest('.share');if(!b)return;
  const url=SITE.url+'#project-'+b.dataset.id,label=b.innerHTML,say=t=>{b.textContent=t;setTimeout(()=>b.innerHTML=label,2500)};
  const copy=()=>Promise.resolve().then(()=>navigator.clipboard.writeText(url)).then(()=>say('Link copied'),()=>prompt('Copy this link',url));
  if(navigator.share)navigator.share({title:'Eslam Ehab | Project',url}).catch(x=>{if(x.name!=='AbortError')copy()});else copy();
});
if(SITE.goat){const s=document.createElement('script');s.async=true;s.src='https://gc.zgo.at/count.js';s.dataset.goatcounter=`https://${SITE.goat}.goatcounter.com/count`;document.body.append(s)}
