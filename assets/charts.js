const Charts={
  bars(rows,f){const max=Math.max(...rows.map(r=>r[1]));return `<div class="bars anim">${rows.map(([k,v])=>`<div><span>${k}</span><i><b style="width:${100*v/max}%"></b></i><em>${f(v)}</em></div>`).join('')}</div>`},
  line(labels,series){const W=600,H=230,L=46,max=Math.max(...series.flatMap(s=>s[1]))*1.08,x=i=>L+i*(W-L-14)/(labels.length-1),y=v=>H-26-v/max*(H-44),col=['var(--b)','var(--a)'],M=v=>'$'+(v/1e6).toFixed(v<1e7?1:0)+'M';
    const c=series.length>1?col:['var(--a)'];
    return `<figure class="line anim">${series.length>1?`<figcaption>${series.map((s,i)=>`<span><i style="background:${c[i]}"></i>${s[0]}</span>`).join('')}</figcaption>`:''}<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${series.map(s=>s[0]).join(' and ')} line chart">${[0,.5,1].map(t=>`<line x1="${L}" x2="${W-8}" y1="${y(max*t/1.08)}" y2="${y(max*t/1.08)}" class="gl"/><text x="0" y="${y(max*t/1.08)+4}">${M(max*t/1.08)}</text>`).join('')}${labels.map((l,i)=>`<text x="${x(i)}" y="${H-6}" text-anchor="middle">${l}</text>`).join('')}${series.map((s,i)=>`<path pathLength="1" d="M${s[1].map((v,j)=>x(j)+','+y(v)).join('L')}" stroke="${c[i]}"/>`+s[1].map((v,j)=>`<circle cx="${x(j)}" cy="${y(v)}" r="4" fill="${c[i]}"><title>${s[0]} ${labels[j]}: $${Math.round(v).toLocaleString('en-US')}</title></circle>`).join('')).join('')}</svg></figure>`}
};
const ICON={briefcase:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18"/>',dollar:'<path d="M12 2v20M17 6H9.5a3 3 0 0 0 0 6h5a3 3 0 0 1 0 6H6"/>',cart:'<circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2 3h3l3 12h10l3-8H6"/>',wrench:'<path d="M14.5 6.5a4.5 4.5 0 0 0-6 5.6L3 17.6 6.4 21l5.5-5.5a4.5 4.5 0 0 0 5.6-6L14 13l-3-3z"/>',
 sheet:'<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M3 15h18M9 3v18"/>',query:'<path d="M3 4h18l-7 8v6l-4 2v-8z"/>',pivot:'<circle cx="12" cy="5" r="2.5"/><circle cx="5" cy="19" r="2.5"/><circle cx="19" cy="19" r="2.5"/><path d="M11 7.3 6 16.8M13 7.3l5 9.5M7.5 19h9"/>',dax:'<path d="M17 4H7l7 8-7 8h10"/>',db:'<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>'};
Object.assign(ICON,{
 trend:'<path d="M3 17 9 11l4 4 8-9M15 6h6v6"/>',percent:'<path d="M19 5 5 19"/><circle cx="6.5" cy="6.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/>',receipt:'<path d="M5 3h14v18l-3-2-2 2-2-2-2 2-2-2-3 2zM9 8h6M9 12h6"/>',users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.6-3.6 3.2-5.5 6.5-5.5s5.900 1.900 6.500 5.500M16 4.800a3.500 3.500 0 0 1 0 6.400M18 14.800c2 .7 3.200 2.500 3.500 5.200"/>',repeat:'<path d="M17 2l4 4-4 4M3 11V9a3 3 0 0 1 3-3h15M7 22l-4-4 4-4M21 13v2a3 3 0 0 1-3 3H3"/>',box:'<path d="M12 3 21 7.500v9L12 21l-9-4.500v-9zM3 7.500l9 4.500 9-4.500M12 12v9"/>',store:'<path d="M4 10v10h16V10M3 10l2-6h14l2 6zM9 20v-6h6v6"/>'});
Object.assign(ICON,{
mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
profile:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2.5"/><path d="M5.5 17a4 4 0 0 1 7 0M15 9h3M15 13h3"/>',
branch:'<circle cx="6" cy="5" r="2.5"/><circle cx="6" cy="19" r="2.5"/><circle cx="18" cy="8" r="2.5"/><path d="M6 7.5v9M18 10.5c0 4-6 3.5-12 6"/>',
folder:'<path d="M3 6a2 2 0 0 1 2-2h4l2 3h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
code:'<path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/>',
send:'<path d="M21 3L10 14M21 3l-7 18-4-7-7-4z"/>',
pin:'<path d="M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
chart:'<path d="M4 3v18h17M8 17v-5M13 17V7M18 17v-8"/>',
user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
file:'<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9zM14 3v6h6M8 13h8M8 17h8"/>',
percent:'<path d="M19 5L5 19"/><circle cx="7" cy="7" r="2.5"/><circle cx="17" cy="17" r="2.5"/>'
});
const TREND=d=>`<svg class="trend" viewBox="0 0 48 28" aria-hidden="true">${d==='down'?'<path class="tl" pathLength="1" d="M3 5 14 12 22 9 43 24"/><path class="th" d="M34 25h10V15"/>':'<path class="tl" pathLength="1" d="M3 14h38"/><path class="th" d="M34 7l8 7-8 7"/>'}</svg>`;
const fmtN=(v,f)=>{const s=v<0?'−':'',x=Math.abs(v),d=+f[1]||0,n=x.toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d});
  return f==='int'?Math.round(v).toLocaleString('en-US'):f==='usd'?'$'+x.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2}):f[0]==='M'?'$'+n+'M':f[0]==='P'?s+n+'%':s+n};
const icon=n=>`<svg class="ic i-${n}" viewBox="0 0 24 24" aria-hidden="true">${ICON[n]}</svg>`;

const T=(head,rows)=>`<div class="scroll"><table><tr>${head.map(h=>`<th>${h}</th>`).join("")}</tr>${rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join("")}</tr>`).join("")}</table></div>`;
const more=(t,h)=>`<details><summary>${t}</summary>${h}</details>`;
const code=(n,f,why)=>`<h4>${n}</h4><pre>${f}</pre><p class="mut">${why}</p>`;
const STATS=a=>`<div class="metrics">${a.map(([ic,to,f,label,from=0,dir])=>`<div class="m ${dir||''}">${icon(ic)}${dir?TREND(dir):''}<b data-to="${to}" data-from="${from}" data-f="${f}">${fmtN(to,f)}</b><small>${label}</small></div>`).join('')}</div>`;
const DOWN=v=>`<span class="dn">▼ ${v}</span>`;
const EDA=(t,q,how,met,chart,res,means)=>`<div class="card"><h3>${t}</h3><dl><dt>Question</dt><dd>${q}</dd><dt>Approach</dt><dd>${how}</dd><dt>Metrics</dt><dd>${met}</dd></dl>${chart}<p><b class="a">Result:</b> ${res}</p><p><b class="g">What it means:</b> ${means}</p></div>`;
