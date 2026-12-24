/* Which came first? Two albums by one group, tap the older one. Facts only from App.LIST. */
(window.Features=window.Features||[]).push(App=>{const{A,SCR,esc,btn,head,tabs}=App;
const st=()=>{const s=App.store('era',{src:'mine',best:0});if(!Number.isInteger(s.best)||s.best<0||s.best>8)s.best=0;return s};
const say=t=>{let e=document.getElementById('era-live');if(!e){e=document.createElement('div');e.id='era-live';e.className='era-sr';e.setAttribute('aria-live','polite');document.body.appendChild(e)}e.textContent='';setTimeout(()=>e.textContent=t,60)};
let game=null;
const usable=G=>new Set(G.a.map(x=>x.y)).size>1;
const own=()=>{const me=App.S.me,g=me&&Array.isArray(me.groups)?me.groups:[];return App.LIST.filter(G=>g.includes(G.g)&&usable(G))};
const src=()=>st().src!=='all'&&own().length?'mine':'all';
const rnd=n=>Math.floor(Math.random()*n);
function deal(){
  const pool=src()==='mine'?own():App.LIST.filter(usable),seen=new Set(),q=[];
  for(let t=0;t<600&&q.length<8;t++){
    const G=pool[rnd(pool.length)],a=G.a[rnd(G.a.length)],b=G.a[rnd(G.a.length)],k=G.g+'|'+[a.n,b.n].sort().join('|');
    if(a.y===b.y||seen.has(k))continue;
    seen.add(k);q.push({g:G.g,two:[a,b]});
  }
  game={q,i:0,pick:-1,right:0,miss:[]};
}
const older=r=>+r.two[0].y<+r.two[1].y?0:1;
const title=()=>head('Which came first?',btn('go','Back','play'));

App.slot('play',()=>`<button type="button" class="item era-entry" data-a="go" data-v="x-era"><div><b>Which came first?</b><span class="s">Two albums, tap the older one.${st().best?` Best: ${esc(st().best)} of 8.`:''}</span></div><span class="txt">Play</span></button>`);

SCR['x-era']=()=>{
  if(!game){
    const mine=own().length;
    return [`${title()}<p class="lead">Two albums by the same group. Tap the one that came out first.</p>${mine?tabs('era_src',src(),[['mine','Your groups'],['all','All groups']]):'<p class="s">Albums come from all groups.</p>'}<p class="s">Up to 8 rounds.${st().best?` Your best score is ${esc(st().best)}.`:''}</p>`,btn('era_start','Start','','main wide')];
  }
  const{q,i,pick,right,miss}=game;
  if(i>=q.length)return [`${title()}<p class="lead">You got ${right} of ${q.length}.</p>${miss.length?`<h2 class="era-h">The ones you missed</h2>${miss.map(r=>{const o=r.two[older(r)],n=r.two[1-older(r)];return `<div class="era-miss"><b>${esc(r.g)}</b><span class="s">${esc(o.n)} (${esc(o.y)}) came before ${esc(n.n)} (${esc(n.y)})</span></div>`}).join('')}`:'<p>You didn’t miss any.</p>'}<p>${btn('era_menu','Change groups','','txt')}</p>`,btn('era_start','Play again','','main wide')];
  const r=q[i],done=pick>=0,o=older(r);
  return [`${title()}<p class="s">Round ${i+1} of ${q.length}</p><p class="lead">${esc(r.g)}: which came first?</p>${r.two.map((x,j)=>`<button type="button" class="era-pick${done&&j===o?' era-first':''}" data-a="era_pick" data-v="${j}"${done?' aria-disabled="true"':''}><b>${esc(x.n)}</b>${done?`<span>${esc(x.y)}${j===o?', came first':''}${j===pick?', your pick':''}</span>`:''}</button>`).join('')}<p class="era-say">${done?(pick===o?'That’s right.':'Not this time.'):''}</p>`,done?btn('era_next',i+1<q.length?'Next':'See score','','main wide'):''];
};
A.era_src=v=>{st().src=v==='all'?'all':'mine'};
A.era_start=()=>{deal()};
A.era_menu=()=>{game=null};
A.era_pick=v=>{
  if(!game||game.pick>=0||(v!=='0'&&v!=='1'))return 1;
  const r=game.q[game.i];if(!r)return 1;
  game.pick=+v;
  if(+v===older(r))game.right++;else game.miss.push(r);
  const w=r.two[older(r)];say(`${+v===older(r)?'That’s right.':'Not this time.'} ${w.n} came first, in ${w.y}.`);
};
A.era_next=()=>{
  if(!game||game.pick<0)return 1;
  game.i++;game.pick=-1;
  if(game.i===game.q.length){say(`You got ${game.right} of ${game.q.length}.`);if(game.right>st().best)st().best=game.right}
};
});
