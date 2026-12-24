(window.Features=window.Features||[]).push(App=>{const{A,SCR,SHEET,esc,btn,head,norm}=App;
const st=()=>{const s=App.store('wishlist',{tick:[],log:[]});if(!Array.isArray(s.tick))s.tick=[];if(!Array.isArray(s.log))s.log=[];if(!s.log.every(entry))s.log=s.log.filter(entry);return s};
const entry=e=>!!e&&typeof e==='object'&&['gave','got','who'].every(k=>typeof e[k]==='string');
const name=e=>App.S.bl.includes(e.id)?'a fan you blocked':e.who;
// keep My binder in step, only for cards on the card list and only if its data looks right
const binder=(g,t)=>{const own=App.S.fx.stats?.own;if(!Array.isArray(own))return;
 const all=App.LIST.flatMap(G=>G.a.flatMap((_,i)=>App.onAlbum(G,i))),find=c=>all.find(x=>norm(x)===norm(c)),out=find(g),got=find(t);
 if(out&&own.includes(out))own.splice(own.indexOf(out),1);if(got&&!own.includes(got))own.push(got)};
const checks=()=>[
 'Check the card’s condition: corners, edges, scratches and bends',
 'Compare both sides, front and back, and agree it’s a fair swap',
 App.teen()?'Meet somewhere public, like school, with someone you already know':'Meet somewhere public and busy',
 App.teen()?'Tell a parent or another trusted adult first':'Tell someone you trust where you’re going'];
const people=()=>[...new Map([...App.crew(),...App.friends()].map(x=>[x.id,x])).values()];
const F=k=>String(App.S.f['wishlist_'+k]||'').trim(),card=k=>F(k+'T')||F(k);

App.slot('cards',()=>`<button type="button" class="item top wishlist-row" data-a="go" data-v="x-wishlist"><div><b>Trade safely</b><span class="s">Checklist and trade log</span></div><span class="txt">Open</span></button>`);

SCR['x-wishlist']=()=>{const s=st(),n=checks().filter((_,i)=>s.tick[i]).length;
 return [`${head('Trade safely',btn('go','Back','cards'))}<p class="lead">Go through this before you swap in person.</p>
<div>${checks().map((t,i)=>`<button type="button" class="item wishlist-check" data-a="wishlist_tick" data-v="${i}" aria-pressed="${!!s.tick[i]}"><i aria-hidden="true">${s.tick[i]?'✓':''}</i><span>${t}</span></button>`).join('')}</div>
<div class="sec"><p class="s" role="status">${n} of ${checks().length} checked. Never share your address or phone number.</p>${btn('wishlist_new','Log a finished trade','','main wide')}</div>
<div class="sec"><h2>Trade log</h2></div>${s.log.length?s.log.map(e=>`<div class="item wishlist-entry"><div><b>Gave ${esc(e.gave)}</b><b>Got ${esc(e.got)}</b><span class="s">With ${esc(name(e))}${typeof e.day==='string'&&e.day?', '+esc(e.day):''}</span></div></div>`).join(''):'<p class="s">No trades yet. Finished trades show up here.</p>'}`]};

const pickCard=(k,title,list)=>`<div class="sec wishlist-pick"><h2>${title}</h2>${list.length?`<div class="chips">${list.map(c=>`<button type="button" data-a="wishlist_${k}" data-v="${esc(c)}" aria-pressed="${!F(k+'T')&&F(k)===c}">${esc(c)}</button>`).join('')}</div>`:''}<label class="line"><input id="f-wishlist_${k}T" data-f="wishlist_${k}T" value="${esc(App.S.f['wishlist_'+k+'T']||'')}" maxlength="60" autocomplete="off" aria-label="${title}: type a card" placeholder="${list.length?'Or type another card':'Type the card'}"></label></div>`;

SCR['x-wishlist_log']=()=>{const p=people();
 return [`${head('Log a trade',btn('go','Back','x-wishlist'))}${p.length?`<p class="lead">Only for a trade that already happened.</p>${pickCard('give','You gave',App.S.have)}${pickCard('got','You got',App.S.want)}
<div class="sec wishlist-pick"><h2>With</h2><div class="chips">${p.map(x=>`<button type="button" data-a="wishlist_who" data-v="${esc(x.id)}" aria-pressed="${F('who')===x.id}">${esc(x.nick)}</button>`).join('')}</div>${App.S.err?`<p class="err" role="alert">${esc(App.S.err)}</p>`:''}${btn('wishlist_review','Review trade','','main wide')}</div>`:'<p class="lead">Join a club or add a friend first. You can log trades with them.</p>'}`]};

SHEET.wishlist_confirm=()=>{const x=people().find(x=>x.id===F('who')),g=card('give'),t=card('got');
 return `<h2 id="dt">Save this trade?</h2><p class="wishlist-say">You gave ${esc(g)} and got ${esc(t)}${x?' from '+esc(x.nick):''}.</p><p class="s wishlist-say">${esc(g)} comes off To trade and ${esc(t)} comes off Looking for, if they’re on those lists. My binder is updated for cards from the card list.</p>${btn('wishlist_save','Save trade','','main wide')}${btn('close','Cancel','','line2 wide')}`};

A.wishlist_tick=v=>{const s=st();s.tick[+v]=!s.tick[+v]};
A.wishlist_new=()=>{const f=App.S.f;for(const k of ['give','giveT','got','gotT','who'])delete f['wishlist_'+k];App.S.err='';App.S.scr='x-wishlist_log'};
for(const k of ['give','got'])A['wishlist_'+k]=v=>{App.S.f['wishlist_'+k]=v;App.S.f['wishlist_'+k+'T']='';App.S.err=''};
A.wishlist_who=v=>{App.S.f.wishlist_who=v;App.S.err=''};
A.wishlist_review=()=>{const g=card('give'),t=card('got');
 App.S.err=!norm(g)?'Choose or type the card you gave.':!norm(t)?'Choose or type the card you got.':!people().some(x=>x.id===F('who'))?'Choose who you traded with.':'';
 if(App.S.err)return;App.pop('wishlist_confirm');return 1};
A.wishlist_save=()=>{const g=card('give'),t=card('got'),x=people().find(x=>x.id===F('who'));App.close();if(!x||!norm(g)||!norm(t))return;
 const s=st();s.log.unshift({gave:g,got:t,who:x.nick,id:x.id,day:new Date().toLocaleDateString('en-GB',{day:'numeric',month:'short'})});s.log.length=Math.min(s.log.length,50);s.tick=[];
 App.S.have.splice(0,App.S.have.length,...App.S.have.filter(c=>norm(c)!==norm(g)));
 App.S.want.splice(0,App.S.want.length,...App.S.want.filter(c=>norm(c)!==norm(t)));
 binder(g,t);
 for(const k of ['give','giveT','got','gotT','who'])delete App.S.f['wishlist_'+k];
 App.S.scr='x-wishlist';App.toast('Trade saved')};
});
