/* My binder: a checklist of the photocards you own. Separate from To trade and Looking for. */
(window.Features=window.Features||[]).push(App=>{const{A,SCR,esc,btn,head,tl,LIST,onAlbum}=App;
const st=()=>{const s=App.store('stats',{own:[]});if(!Array.isArray(s.own))s.own=[];return s};
let g='',a='';
const owned=()=>new Set(st().own),listed=(k,c)=>App.S[k].some(x=>App.sameCard(String(x),c)),
  missing=(G,i)=>{const set=owned();return onAlbum(G,i).filter(c=>!set.has(c)&&!listed('want',c)&&!listed('have',c))},group=()=>LIST.find(x=>x.g===g);
const count=(G,i,set)=>{const c=onAlbum(G,i);return[c.filter(x=>set.has(x)).length,c.length]};
const total=(G,set)=>G.a.reduce((t,_,i)=>{const[n,m]=count(G,i,set);return[t[0]+n,t[1]+m]},[0,0]);
const of=([n,m])=>n===m?`All ${m}`:`${n} of ${m}`;
const bar=([n,m])=>`<i class="stats-bar" aria-hidden="true"><i style="width:${m?n/m*100:0}%"></i></i>`;
const row=(act,v,title,sub,c)=>`<button type="button" class="item stats-row" data-a="${act}" data-v="${esc(v)}"><div><b>${esc(title)}</b><span class="s">${sub}</span>${bar(c)}</div></button>`;
const top=()=>queueMicrotask(()=>{const b=document.getElementById('scr');if(b)b.scrollTop=0});

App.slot('cards',()=>{const set=owned(),n=LIST.reduce((t,G)=>t+total(G,set)[0],0);
  return `<button type="button" class="item stats-entry" data-a="stats_open"><div><b>My binder</b><span class="s">${n?`${App.cardsOf(n)} you own`:'Tick off the cards you own'}</span></div><span class="txt">Open</span></button>`});

SCR['x-stats']=()=>{const set=owned(),G=group(),i=G?G.a.findIndex(x=>x.n===a):-1,bk=btn('stats_back','Back');
  if(!G){
    const all=LIST.map(G=>({G,c:total(G,set)})),started=all.filter(x=>x.c[0]),mine=x=>(App.S.me.groups||[]).some(q=>x.G.g===q||x.G.g.startsWith(q+' '));
    const rest=all.filter(x=>!x.c[0]),chips=(t,l)=>l.length?`<div class="sec"><h2>${t}</h2></div><div class="chips">${l.map(x=>btn('stats_group',esc(x.G.g),x.G.g,'')).join('')}</div>`:'';
    return [`${head('My binder',bk)}<p class="lead">${started.length?'The cards you own, group by group.':'Pick a group, then an album, and tap the cards you own.'}</p>${started.map(x=>row('stats_group',x.G.g,x.G.g,of(x.c)+' cards',x.c)).join('')}<div class="stats-pick">${chips('Your groups',rest.filter(mine))}${chips(started.length||rest.some(mine)?'More groups':'All groups',rest.filter(x=>!mine(x)))}</div><p class="s">Only you see this. It changes Looking for only if you ask it to. It has the normal album cards, not shop gifts or event cards.</p>`];
  }
  if(i<0){const c=total(G,set);
    return [`${head(esc(G.g),bk)}<p class="lead">${of(c)} cards. Which album?</p>${G.a.map((x,j)=>{const c=count(G,j,set);return row('stats_album',x.n,x.n,`${x.y}, ${of(c)}`,c)}).reverse().join('')}`];
  }
  const c=count(G,i,set);
  return [`${head(esc(a),bk)}<p class="lead" role="status">${of(c)} cards. Tap the ones you own.</p>${bar(c)}<div class="wall stats-wall">${onAlbum(G,i).map(x=>{const on=set.has(x);return btn('stats_tick',`${tl({art:App.cardArt0(x),st:[]})}<span class="n">${esc(x.split(', ')[0])}<span class="s">${on?'Owned':'Not yet'}</span></span>`,x,on?'on':'',`aria-pressed="${on}"`)}).join('')}</div>${missing(G,i).length?btn('stats_want','Add missing to Looking for'):''}`,btn('stats_done','Done','','main wide')];
};

Object.assign(A,{
  stats_open(){g=a='';A.go('x-stats');top()},
  stats_group(v){g=v;a='';top()},
  stats_album(v){a=v;top()},
  stats_back(){if(a)a='';else if(g)g='';else A.go('cards');top()},
  stats_done(){a='';top()},
  stats_want(){const G=group(),i=G?G.a.findIndex(x=>x.n===a):-1;if(i<0)return;const add=missing(G,i);if(!add.length)return;App.S.want.push(...add);App.toast(`Added ${App.cardsOf(add.length)} to Looking for`)},
  stats_tick(v){const o=st().own,i=o.indexOf(v);if(i<0)o.push(v);else o.splice(i,1)}
});
});
