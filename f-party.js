(window.Features=window.Features||[]).push(App=>{const{A,F,SCR,LIST,esc,btn,head}=App;
const K=['heart','star','spark','bow','daisy','cherry'],N=['Heart','Star','Sparkle','Bow','Daisy','Cherries'];
const st=()=>App.store('party',{g:'',now:null,past:[]});
const find=(g,a)=>LIST.find(x=>x.g===g)?.a.find(x=>x.n===a);
const cur=()=>{const s=st(),p=s.now;if(p&&!(find(p.g,p.a)&&Number.isFinite(p.t0)&&Number.isFinite(p.p)&&Array.isArray(p.r)))s.now=null;return s.now};
const ms=p=>(p.p||Date.now())-p.t0;
const clock=t=>{if(t<0)return String(Math.min(3,Math.ceil(-t/1000)));const s=t/1000|0,h=s/3600|0,m=s/60%60|0;return(h?h+':'+String(m).padStart(2,'0'):m)+':'+String(s%60).padStart(2,'0')};
const hint=(p,t)=>p.p?'Paused. Pause your music too.':t<0?'Get ready to press play':'Listening together';
// Example members react at fixed moments, worked out from the clock, so sleep never loses any
const feed=p=>{const t=ms(p)/1000,seed=[...p.a].reduce((n,c)=>n+c.charCodeAt(0),0),
  all=p.r.filter(r=>r&&K.includes(r.k)).map(r=>({w:'You',k:r.k,s:+r.s||0}));
  App.crew().slice(0,4).forEach((x,i)=>[12+i*11,75+i*31,190+i*43,420+i*67,780+i*89].forEach((s,j)=>{if(s<=t)all.push({w:x.nick,k:K[(seed+i*5+j*7)%K.length],s})}));
  return all.length?all.sort((a,b)=>b.s-a.s).slice(0,6).map(r=>`<li>${App.pic(r.k)}<b>${esc(r.w)}</b><span class="s">${clock(r.s*1000)}</span></li>`).join(''):'<li class="s">Reactions show up here.</li>'};
let timer=0;
function tick(){const p=App.S.scr==='x-party'&&cur(),c=document.getElementById('party-clock');
  if(!p||p.end||!c){clearInterval(timer);timer=0;return}
  const t=ms(p),set=(e,v,k='textContent')=>{if(e&&e.dataset.v0!==v){e.dataset.v0=v;e[k]=v}};
  set(c,clock(t));set(document.getElementById('party-hint'),hint(p,t));set(document.getElementById('party-feed'),feed(p),'innerHTML')}
const stars=n=>'★'.repeat(n)+'☆'.repeat(5-n);
const past=()=>{const a=st().past.filter(x=>x&&typeof x.a==='string');
  return`<h2 class="party-h">Past parties</h2>${a.length?a.map(x=>{const n=Math.max(1,Math.min(5,x.n|0));return`<div class="item"><div><b>${esc(x.a)}</b><span class="s">${esc(x.g)}${x.d?', '+esc(x.d):''}</span>${x.t?`<span class="party-line">${esc(x.t)}</span>`:''}</div><span class="party-got" role="img" aria-label="${n} of 5 stars">${stars(n)}</span></div>`}).join(''):'<p class="s">None yet. Your stars and reviews are kept here.</p>'}`};
const top=()=>setTimeout(()=>{const b=document.getElementById('scr');if(b)b.scrollTop=0},0);
const back=btn('go','Back','play');

App.slot('play',()=>{const p=cur();return`<button type="button" class="item top" data-a="go" data-v="x-party"><div><b>Listening party</b><span class="s">${p?'On now: '+esc(p.a):'Play an album along with your club'}</span></div><span class="txt">Open</span></button>`});

SCR['x-party']=()=>{const p=cur(),s=st(),club=App.crew().length;
if(p&&p.end){const n=p.n|0;return[`${head('How was it?',back)}<p class="lead">${esc(p.a)} by ${esc(p.g)}</p>
<div class="party-stars" role="group" aria-label="Stars">${[1,2,3,4,5].map(i=>`<button type="button" data-a="party_star" data-v="${i}" aria-pressed="${i<=n}" aria-label="${i} ${i>1?'stars':'star'}">${i<=n?'★':'☆'}</button>`).join('')}</div>
<form data-s="party_save"><label class="q">One-line review, if you like<input class="big" id="f-party_t" data-f="party_t" value="${esc(App.S.f.party_t||'')}" maxlength="80" autocomplete="off"></label>
${App.S.f.party_err?'<p class="s" role="alert">Pick 1 to 5 stars first.</p>':''}<button class="main wide party-gap">Keep this party</button></form>
<div class="party-row">${btn('party_on','Back to the party')}${btn('party_drop','Don’t keep it')}</div>`]}
if(p){if(!timer)timer=setInterval(tick,250);const t=ms(p);return[`${head('Listening party',back)}<p class="lead">${esc(p.a)} by ${esc(p.g)}</p>
<div class="party-clock" id="party-clock" role="timer">${clock(t)}</div><p class="s party-mid" id="party-hint" role="status">${hint(p,t)}</p>
<p class="s party-mid">Press play in your own music app. Lightstick plays no music.</p>
<div class="party-picks">${K.map((k,i)=>`<button type="button" data-a="party_react" data-v="${k}" aria-label="${N[i]}">${App.pic(k)}</button>`).join('')}</div>
<ul class="party-feed" id="party-feed">${feed(p)}</ul>${club?'<p class="s">Other members here are examples.</p>':''}
<div class="party-row">${btn('party_pause',p.p?'Resume':'Pause')}${btn('party_drop','Leave party')}</div>
${btn('party_end','Finish and rate','','main wide')}`]}
const mine=App.S.me?.groups||[],gs=[...LIST].sort((a,b)=>mine.includes(b.g)-mine.includes(a.g)),g=LIST.find(x=>x.g===s.g)||gs[0];
return[`${head('Listening party',back)}<p class="lead">Pick an album. ${club?'Your club plays':'You play'} it in your own music app and you count in together. Lightstick plays no music.</p>
<div class="party-groups">${gs.map(x=>`<button type="button" data-a="party_group" data-v="${esc(x.g)}" aria-pressed="${x===g}">${esc(x.g)}</button>`).join('')}</div>
${[...g.a].reverse().map(a=>`<button type="button" class="item" data-a="party_start" data-v="${esc(a.n)}"><div><b>${esc(a.n)}</b><span class="s">${esc(a.y)}</span></div><span class="txt">Start</span></button>`).join('')}${past()}`]};

A.party_group=v=>{st().g=v};
A.party_start=v=>{const s=st(),g=LIST.find(x=>x.g===s.g)||[...LIST].sort((a,b)=>!!App.S.me?.groups?.includes(b.g)-!!App.S.me?.groups?.includes(a.g))[0];
  if(!g.a.some(a=>a.n===v))return;s.g=g.g;s.now={g:g.g,a:v,t0:Date.now()+3000,p:0,r:[]};App.S.f.party_t='';App.S.f.party_err='';top()};
A.party_react=k=>{const p=cur();if(!p||!K.includes(k))return 1;const t=ms(p);if(t<0){App.toast('Wait for the count');return 1}p.r=p.r.slice(-40).concat({k,s:t/1000|0});App.keep();tick();return 1};
A.party_pause=()=>{const p=cur();if(!p)return;if(p.p){p.t0+=Date.now()-p.p;p.p=0}else p.p=Date.now()};
A.party_end=()=>{const p=cur();if(!p)return;p.was=p.p;p.p=p.p||Date.now();p.end=true;top()};
A.party_on=()=>{const p=cur();if(!p)return;p.end=false;if(!p.was){p.t0+=Date.now()-p.p;p.p=0}top()};
A.party_star=v=>{const p=cur();if(p){p.n=Math.max(1,Math.min(5,v|0));App.S.f.party_err=''}};
A.party_drop=()=>{st().now=null;top()};
F.party_save=()=>{const p=cur();if(!p)return;if(!p.n){App.S.f.party_err='1';return App.render()}
  const s=st();s.past=[{g:p.g,a:p.a,n:p.n,t:(App.S.f.party_t||'').trim().slice(0,80),d:new Date().toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'})},...s.past].slice(0,30);
  s.now=null;App.S.f.party_t='';App.toast('Kept in Past parties');App.render();top()};
});
