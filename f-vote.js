(window.Features=window.Features||[]).push(App=>{const{A,F,SCR,esc,btn,head}=App;
const obj=x=>!!x&&typeof x==='object'&&!Array.isArray(x);
const valid=p=>obj(p)&&/^p\d+$/.test(p.id)&&typeof p.q==='string'&&Array.isArray(p.o)&&p.o.length>1&&p.o.every(o=>typeof o==='string')&&obj(p.v);
const st=()=>{const s=App.store('vote',{polls:[],n:0});if(!Array.isArray(s.polls))s.polls=[];s.polls=s.polls.filter(valid);s.polls.forEach(p=>{if(!Number.isInteger(p.me)||!p.o[p.me])p.me=null});return s};
const IDEAS=[['Listening party','What should we do at our next listening party?',['Play a whole album','Everyone picks one song','Watch music videos']],
['Card storage','Best way to keep photocards?',['Binder','Toploaders','A box']],
['Club activity','What should the club try next?',['Fan art night','Card trade day','Quiz game']]];
const KEYS=['vote_q','vote_0','vote_1','vote_2','vote_3'];
const fill=(q,o)=>KEYS.forEach((k,i)=>App.S.f[k]=(i?o[i-1]:q)||'');
const hash=s=>[...s].reduce((h,c)=>(h*31+c.charCodeAt(0))>>>0,7);
// a member leans towards an option that names something they like, otherwise picks by name
const choose=(x,p)=>{const likes=[x.bias,...(x.groups||[]),...(x.likes||[])].filter(Boolean).map(s=>String(s).toLowerCase()),i=p.o.findIndex(o=>likes.includes(o.toLowerCase()));return i<0?hash(x.id+p.q)%p.o.length:i};
const busy={};
// example members vote one at a time, a moment apart
function wake(p){if(Date.now()-(busy[p.id]||0)<3000||!App.crew().some(x=>!(x.id in p.v)))return;busy[p.id]=Date.now();App.later(1100,()=>step(p.id))}
function step(id){const p=st().polls.find(p=>p.id===id),x=p&&App.crew().find(x=>!(x.id in p.v));
  // don't redraw while someone is typing
  if(document.activeElement?.matches('#scr input')){busy[id]=Date.now();return App.later(1100,()=>step(id))}
  delete busy[id];if(!x)return;p.v[x.id]=choose(x,p);
  if(App.S.scr==='x-vote')App.render();else App.keep()}
function card(p){const m=App.crew(),voted=Number.isInteger(p.me),names=p.o.map((_,i)=>[...(p.me===i?['You']:[]),...m.filter(x=>p.v[x.id]===i).map(x=>x.nick)]),total=names.reduce((a,n)=>a+n.length,0),wait=m.filter(x=>!(x.id in p.v)).length;
  wake(p);
  return `<section class="vote-poll"><h2>${esc(p.q)}</h2>${p.o.map((o,i)=>voted
    ?`<button type="button" class="vote-res" data-a="vote_pick" data-v="${p.id}:${i}" aria-pressed="${p.me===i}"><span class="vote-top"><b>${esc(o)}</b><span>${names[i].length}</span></span><span class="vote-bar" aria-hidden="true"><i style="width:${total?names[i].length/total*100:0}%"></i></span><span class="s">${names[i].length?esc(names[i].join(', ')):'No votes'}</span></button>`
    :btn('vote_pick',esc(o),p.id+':'+i,'line2 wide vote-opt')).join('')}
  <div class="vote-foot"><span class="s" role="status">${!m.length?'Nobody else is in your club yet.':wait?`Waiting for ${wait} ${wait===1?'vote':'votes'}`:'Everyone has voted'}${voted?'':'. Vote to see results.'}</span>${btn('vote_del',sure===p.id?'Tap again to remove':'Remove poll',p.id)}</div></section>`}
function form(){const inp=(k,label,max)=>`<div class="line"><input id="f-${k}" data-f="${k}" value="${esc(App.S.f[k]||'')}" maxlength="${max}" autocomplete="off" aria-label="${label}" placeholder="${label}"></div>`;
  return `<div class="vote-new"><p class="s">Start from an idea</p><div class="vote-ideas">${IDEAS.map(([n],i)=>btn('vote_idea',n,i)).join('')}${btn('vote_idea','Our groups','g')}</div>
  <form data-s="vote_form">${inp('vote_q','Your question',80)}${[0,1,2,3].map(i=>inp('vote_'+i,`Option ${i+1}${i>1?' (optional)':''}`,30)).join('')}<button class="main wide">Start poll</button></form></div>`}
App.slot('club',()=>{sure='';if(!App.S.club)return '';const p=st().polls[0];return `<button type="button" class="item top" data-a="go" data-v="x-vote"><div><b>Club polls</b><span class="s vote-cut">${p?esc(p.q):'Ask your club a question'}</span></div><span class="txt">Open</span></button>`});
SCR['x-vote']=()=>{const s=st(),top=head('Club polls',btn('go','Back','club'));
  if(!App.S.club)return [top+'<p class="lead">Join or start a club to make polls.</p>'];
  const open=s.open||!s.polls.length,full=s.polls.length>=5?'<p class="s">Starting a new poll removes your oldest one.</p>':'';
  return [`${top}${s.polls.length?'':'<p class="lead">Ask your club a question. Example members vote after a moment.</p>'}${open?full+form()+(s.polls.length?btn('vote_new','Cancel'):''):btn('vote_new','New poll','','line2 wide vote-add')}${s.polls.map(card).join('')}`]};
// a physical double tap lands on the next screen’s button, so ignore very fast repeats
let last=0;const fast=()=>Date.now()-last<350||!(last=Date.now());
A.vote_new=()=>{const s=st();s.open=!s.open};
A.vote_idea=v=>{if(v==='g'){const c={};App.crew().forEach(x=>(x.groups||[]).forEach(g=>c[g]=(c[g]||0)+1));(App.S.me?.groups||[]).forEach(g=>c[g]=(c[g]||0)+1);
    const o=Object.keys(c).sort((a,b)=>c[b]-c[a]).slice(0,4);if(o.length<2)return App.toast('Not enough groups in your club yet.'),1;fill('Which group should we play next?',o)}
  else{const d=IDEAS[v];if(d)fill(d[1],d[2])}};
F.vote_form=()=>{const t=k=>String(App.S.f[k]||'').trim(),q=t('vote_q'),o=KEYS.slice(1).map(t).filter(Boolean),s=st();
  if(!q)return App.toast('Write a question first.');
  if(o.length<2)return App.toast('Add at least two options.');
  if(new Set(o.map(x=>x.toLowerCase())).size<o.length)return App.toast('Each option needs to be different.');
  s.n=Math.max(s.n||0,...s.polls.map(p=>+p.id.slice(1)))+1;s.polls.unshift({id:'p'+s.n,q:q.slice(0,80),o:o.map(x=>x.slice(0,30)),v:{},me:null});s.polls.length=Math.min(s.polls.length,5);s.open=false;fill('',[]);App.render()};
A.vote_pick=v=>{const[id,i]=String(v).split(':'),p=st().polls.find(p=>p.id===id);if(!p||p.o[i]===undefined||fast())return 1;p.me=+i};
let sure='';
A.vote_del=v=>{if(fast())return 1;if(sure!==v){sure=v;return}sure='';const s=st();s.polls=s.polls.filter(p=>p.id!==v)};
});
