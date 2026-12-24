// Album bracket: two albums at a time until one favourite is left. Compares albums only.
(window.Features=window.Features||[]).push(App=>{const{A,SCR,esc,btn,head,norm}=App;
let sure=false;
const obj=x=>x&&typeof x==='object'&&!Array.isArray(x);
const st=()=>{const s=App.store('challenges',{cur:null,past:{}});if(!obj(s.past))s.past={};return s};
const group=g=>App.LIST.find(x=>x.g===g);
const albums=G=>[...new Set(G.a.map(a=>a.n))];
const size=G=>{const n=albums(G).length;return n>=8?8:n>=4?4:n>=2?2:0};
const year=(G,n)=>esc((G.a.find(a=>a.n===n)||{}).y||'');
const past=g=>{const p=st().past[g];return Array.isArray(p)?p.filter(x=>obj(x)&&typeof x.w==='string'&&Array.isArray(x.beat)):[]};
// matches are rebuilt from the starting order and the picks (0 or 1 per match)
const run=c=>{const q=[...c.field],done=[];for(const p of c.picks){if(q.length<2)break;const a=q.shift(),b=q.shift(),w=p?b:a;q.push(w);done.push({w,l:p?a:b})}return{q,done}};
const cur=()=>{const c=st().cur;if(!obj(c)||!Array.isArray(c.field)||!Array.isArray(c.picks))return null;const G=group(c.g);
  return G&&[2,4,8].includes(c.field.length)&&c.field.every(n=>G.a.some(a=>a.n===n))?{c,G,...run(c)}:null};
const start=g=>{const G=group(g);if(!G||!size(G))return;const all=albums(G);for(let i=all.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[all[i],all[j]]=[all[j],all[i]]}st().cur={g:G.g,field:all.slice(0,size(G)),picks:[]}};
const round=left=>left>4?'Quarter-final':left>2?'Semi-final':'Final';

App.slot('play',()=>{sure=false;const k=cur(),on=k&&k.done.length<k.c.field.length-1;return `<button type="button" class="item" data-a="go" data-v="x-challenges"><div><b>Album bracket</b><span class="s">${on?`Unfinished: ${esc(k.G.g)}`:'Two albums at a time until one is left'}</span></div><span class="txt">${on?'Resume':'Open'}</span></button>`});

const row=G=>{const p=past(G.g)[0],n=size(G);return `<button type="button" class="item" data-a="challenges_start" data-v="${esc(G.g)}"><div><b>${esc(G.g)}</b><span class="s">${p?`Last winner: ${esc(p.w)}`:`Bracket of ${n}`}</span></div><span class="txt">Start</span></button>`};
const picker=()=>{const mine=[...(App.S.me?.groups||[])].map(g=>norm(String(g))),all=App.LIST.filter(size),a=all.filter(G=>mine.includes(norm(G.g))),b=all.filter(G=>!a.includes(G));
  const part=(t,l)=>l.length?`<h2 class="challenges-h">${t}</h2><div>${l.map(row).join('')}</div>`:'';
  return `${head('Album bracket',btn('go','Back','play'))}<p class="lead">Pick a group. Then choose between two albums until one is left.</p>${part('Your groups',a)}${part(a.length?'More groups':'All groups',b)}`};

const result=({c,G,q,done})=>{const w=q[0],path=done.filter(m=>m.w===w),old=past(G.g).slice(1);
  return `${head(esc(G.g),btn('challenges_quit','Back'))}<p class="s challenges-top">Your favourite this time</p><h2 class="challenges-win">${esc(w)}</h2><p class="s">${year(G,w)}</p>
<h2 class="challenges-h">How it got there</h2><ul class="challenges-list">${path.map((m,i)=>`<li><span class="s">${round(c.field.length/2**i)}</span><span>Picked over ${esc(m.l)}</span></li>`).join('')}</ul>
<button type="button" class="main wide" data-a="challenges_start" data-v="${esc(G.g)}">Play again</button><p class="challenges-links">${btn('challenges_quit','Pick another group')}</p>
${old.length?`<h2 class="challenges-h">Earlier winners</h2><ul class="challenges-list">${old.map(p=>`<li><span>${esc(p.w)}</span></li>`).join('')}</ul>`:''}`};

const match=({c,G,q,done})=>{const total=c.field.length,left=total/2**Math.floor(Math.log2(total/(total-done.length))),inRound=done.length-(total-left),r=round(left);
  const side=(n,i)=>`<button type="button" class="challenges-pick" data-a="challenges_pick" data-v="${done.length}:${i}"><b>${esc(n)}</b><span class="s">${year(G,n)}</span></button>`;
  return `${head(esc(G.g),btn('go','Back','play'))}<p class="s challenges-top">${r}${left>2?`, ${inRound+1} of ${left/2}`:''}</p><p class="lead">Which album do you like more?</p>
<div class="challenges-duo">${side(q[0],0)}<span class="s">or</span>${side(q[1],1)}</div><p class="challenges-links">${btn('challenges_stop',sure?'Tap again to stop':'Stop and pick another group')}</p>`};

SCR['x-challenges']=()=>{const k=cur();return [!k?picker():k.done.length<k.c.field.length-1?match(k):result(k)]};
// a physical double tap lands on the next screen’s button, so ignore very fast repeats
let last=0;const fast=()=>Date.now()-last<350||!(last=Date.now());
Object.assign(A,{
challenges_start(g){if(fast())return 1;start(g);scrollTo(0,0)},
challenges_quit(){sure=false;st().cur=null},
challenges_stop(){if(!sure){sure=true;return}sure=false;st().cur=null},
challenges_pick(v){const k=cur(),[n,i]=String(v).split(':').map(Number);if(!k||n!==k.done.length||n>=k.c.field.length-1||(i!==0&&i!==1)||fast())return 1;
  k.c.picks.push(i);const r=run(k.c);
  if(r.done.length===k.c.field.length-1){const w=r.q[0];st().past[k.G.g]=[{w,beat:r.done.filter(m=>m.w===w).map(m=>m.l)},...past(k.G.g)].slice(0,6)}}
});
});
