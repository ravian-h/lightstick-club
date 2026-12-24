(window.Features=window.Features||[]).push(App=>{const{A,F,SCR,esc,btn,head}=App;
// Dates are stored as 'YYYY-MM-DD' and only compared as whole calendar days (Date.UTC on the parts), so time zones and clock changes can't shift them.
let showPast=false,sure='';
const st=()=>{const s=App.store('comeback',{l:[],n:1});if(!Array.isArray(s.l))s.l=[];let n=Math.max(1,Number(s.n)||1);for(const e of s.l)if(e&&Number(e.id)>=n)n=Number(e.id)+1;
const seen=new Set();for(const e of s.l)if(e){if(!e.id||seen.has(String(e.id)))e.id=n++;seen.add(String(e.id))}s.n=n;return s};
const parts=d=>{const m=/^(\d{4})-(\d\d)-(\d\d)$/.exec(d||'');if(!m)return null;const[y,mo,da]=m.slice(1).map(Number),x=new Date(Date.UTC(y,mo-1,da));
return y>=2000&&y<=2100&&x.getUTCMonth()===mo-1&&x.getUTCDate()===da?[y,mo,da]:null};
const today=()=>{const n=new Date();return Date.UTC(n.getFullYear(),n.getMonth(),n.getDate())};
// next time it happens; yearly dates roll forward (29 Feb is kept on 28 Feb in other years)
const when=e=>{const[y,m,d]=parts(e.d),t=today(),on=yy=>Date.UTC(yy,m-1,Math.min(d,new Date(Date.UTC(yy,m,0)).getUTCDate()));
if(!e.y)return on(y);let yy=Math.max(y,new Date(t).getUTCFullYear());return on(yy)<t?on(yy+1):on(yy)};
const all=()=>{const t=today();return st().l.filter(e=>e&&typeof e.t==='string'&&parts(e.d)).map(e=>{const w=when(e);return{e,w,n:Math.round((w-t)/864e5)}})};
const nice=w=>new Date(w).toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short',year:'numeric',timeZone:'UTC'});
const left=n=>n===0?'Today':n===1?'Tomorrow':n===-1?'Yesterday':n>0?n+' days left':-n+' days ago';
const upcoming=a=>a.filter(x=>x.n>=0).sort((a,b)=>a.n-b.n);

App.slot('club',()=>{sure='';const x=upcoming(all())[0];return `<button type="button" class="item top comeback-slot" data-a="go" data-v="x-comeback"><div><b>${x?esc(x.e.t):'Countdowns'}</b><span class="s">${x?left(x.n)+', '+nice(x.w):'Add a date you’re waiting for'}</span></div><span class="txt">Open</span></button>`});

const row=x=>`<div class="item comeback-row${x.n<0?' comeback-old':''}"><span class="comeback-n" aria-hidden="true">${x.n>0?`<b>${x.n}</b><span class="s">${x.n===1?'day':'days'}</span>`:`<b>${x.n?'·':'Now'}</b>`}</span><div><b>${esc(x.e.t)}</b><span class="s">${x.n>1?"":left(x.n)+", "}${nice(x.w)}${x.e.y?', every year':''}</span></div>${btn('comeback_del',sure===String(x.e.id)?'Sure?':'Remove',x.e.id,'txt',`aria-label="${sure===String(x.e.id)?'Confirm removing':'Remove'} ${esc(x.e.t)}"`)}</div>`;

SCR['x-comeback']=()=>{const a=all(),up=upcoming(a),old=a.filter(x=>x.n<0).sort((a,b)=>b.n-a.n),y=!!App.S.f.comeback_y,
f=k=>esc(App.S.f[k]||'');
return [`${head('Countdowns',btn('go','Back','club'))}<p class="lead">Your own dates. Only you see them.</p>
<form class="comeback-form" data-s="comeback_add">
<label class="comeback-field"><span class="s">What is it?</span><input id="f-comeback_t" data-f="comeback_t" value="${f('comeback_t')}" maxlength="40" autocomplete="off" placeholder="Card swap at school"></label>
<label class="comeback-field"><span class="s">Date</span><input type="date" id="f-comeback_d" data-f="comeback_d" value="${f('comeback_d')}" min="2000-01-01" max="2100-12-31"></label>
${btn('comeback_yearly',y?'Repeats every year: yes':'Repeats every year: no','','txt comeback-yearly',`aria-pressed="${y}"`)}
<button class="main wide">Add date</button></form>
<div class="comeback-list">${up.length?up.map(row).join(''):`<p class="s comeback-empty">Nothing coming up. A comeback, a concert, a birthday: add it above.</p>`}</div>
${old.length?`${btn('comeback_past',showPast?'Hide past dates':`Past dates (${old.length})`,'','txt comeback-past',`aria-expanded="${showPast}"`)}${showPast?`<div class="comeback-list">${old.map(row).join('')}</div>`:''}`:''}`]};

A.comeback_yearly=()=>{App.S.f.comeback_y=!App.S.f.comeback_y};
A.comeback_past=()=>{showPast=!showPast;sure=''};
A.comeback_del=v=>{if(sure!==String(v)){sure=String(v);return}sure='';const s=st();s.l=s.l.filter(e=>e&&String(e.id)!==String(v))};
F.comeback_add=()=>{const f=App.S.f,t=(f.comeback_t||'').trim().slice(0,40),d=f.comeback_d||'',s=st(),y=!!f.comeback_y;
if(!t)return App.toast('Give it a name');
if(!parts(d))return App.toast('Pick a full date');
if(s.l.length>=50)return App.toast('That’s 50 dates. Remove one first');
const e={id:s.n++,t,d,y};s.l.push(e);f.comeback_t=f.comeback_d='';f.comeback_y=false;sure='';
App.toast(when(e)<today()?'Added to past dates':'Added');App.render()};
});
