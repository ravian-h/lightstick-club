(window.Features=window.Features||[]).push(App=>{const{A,F,SCR,SHEET,esc,btn,head,tabs,pic}=App;
const STICKERS=['heart','star','stick','mic','ticket','encore','cherry','moon'];
const defaults=()=>['Ticket','ID, if the venue asks for it','Lightstick and spare batteries','Water','Power bank','Ear plugs',App.teen()?'Way home agreed with a parent':'Way home planned'].map(t=>({t,on:false}));
const st=()=>{const s=App.store('concert',{items:defaults(),mem:[]});
 if(!s.items.every(i=>i&&typeof i.t==='string'))s.items=s.items.filter(i=>i&&typeof i.t==='string');
 const good=m=>m&&['group','date','moment','sticker'].every(k=>typeof m[k]==='string');
 if(!s.mem.every(good))s.mem=s.mem.filter(good);return s};
const val=k=>String(App.S.f['concert_'+k]||'').trim();
const today=()=>{const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`};
const nice=v=>{const[y,m,d]=v.split('-').map(Number),x=new Date(y,m-1,d);return isNaN(x)?v:x.toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'})};
const sticker=k=>pic(STICKERS.includes(k)?k:'heart');
const tab=()=>['pack','safe','mem'].includes(App.S.f.concert_tab)?App.S.f.concert_tab:'pack';
const err=()=>App.S.err?`<p class="err" role="alert">${esc(App.S.err)}</p>`:'';

App.slot('me',()=>`<button type="button" class="item top concert-row" data-a="go" data-v="x-concert"><div><b>Concert day</b><span class="s">Packing list and memories</span></div><span class="txt">Open</span></button>`);

const pack=s=>{const n=s.items.filter(i=>i.on).length;
 return `${s.items.length?`<p class="s concert-count" role="status">${n} of ${s.items.length} packed</p>${s.items.map((i,x)=>`<div class="item concert-item"><button type="button" class="concert-check" data-a="concert_tick" data-v="${x}" aria-pressed="${!!i.on}"><i aria-hidden="true">${i.on?'✓':''}</i><span>${esc(i.t)}</span></button>${btn('concert_drop','Remove',x,'txt',`aria-label="Remove ${esc(i.t)}"`)}</div>`).join('')}`:'<p class="lead">Your list is empty.</p>'}
<div class="sec"><form class="line" data-s="concert_add"><input id="f-concert_item" data-f="concert_item" value="${esc(App.S.f.concert_item||'')}" maxlength="60" autocomplete="off" placeholder="Add an item" aria-label="Add an item"><button class="txt">Add</button></form>${err()}${n?btn('concert_untick','Untick everything'):''}${s.items.length?'':btn('concert_reset','Bring back the starter list')}</div>`};

const safe=()=>`<ul class="concert-safe">${[
 App.teen()?'Go with a parent or an adult your family trusts, or agree the plan with them first':'Tell someone you trust where you’ll be',
 'Pick a meeting spot in case your group gets split up',
 'If a crowd feels too tight, move out early and ask staff for help',
 'Drink water, and tell staff or first aid if you feel faint',
 'Buy tickets only from official sellers',
 'Don’t post photos of your ticket or its code',
 App.teen()?'Don’t leave with someone you only know online':'Keep your address and phone number to yourself'
].map(t=>`<li>${t}</li>`).join('')}</ul>`;

const stub=(m,i)=>`<article class="concert-stub"><div class="concert-main"><h2>${esc(m.group)}</h2><p class="s">${esc(nice(m.date))}</p>${m.moment?`<p class="concert-moment">${esc(m.moment)}</p>`:''}${btn('concert_ask','Remove',i,'txt',`aria-label="Remove ${esc(m.group)}, ${esc(nice(m.date))}"`)}</div><div class="concert-end" aria-hidden="true">${sticker(m.sticker)}<span>Admit one</span></div></article>`;
const memories=s=>`${s.mem.length?s.mem.map((m,i)=>[m,i]).sort((a,b)=>b[0].date.localeCompare(a[0].date)).map(([m,i])=>stub(m,i)).join(''):'<p class="lead">Been to a concert? Save it here as a ticket stub.</p>'}<div class="sec">${btn('concert_new','Add a memory','','main wide')}</div>`;

SCR['x-concert']=()=>{const s=st(),t=tab();
 return [`${head('Concert day',btn('go','Back','me'))}${tabs('concert_tab',t,[['pack','Packing'],['safe','Stay safe'],['mem','Memories']])}${t==='pack'?pack(s):t==='safe'?safe():memories(s)}`]};

SCR['x-concert_new']=()=>{const g=App.LIST.map(x=>x.g),cur=val('group'),k=val('sticker')||'heart';
 return [`${head('New memory',btn('go','Back','x-concert'))}<form data-s="concert_save" novalidate><label class="q">Group or artist<input class="big" id="f-concert_group" data-f="concert_group" value="${esc(cur)}" list="concert-groups" maxlength="40" autocomplete="off"></label><datalist id="concert-groups">${g.map(x=>`<option value="${esc(x)}">`).join('')}</datalist>
<label class="q">Date<input class="big" type="date" id="f-concert_date" data-f="concert_date" value="${esc(val('date'))}" max="${today()}"></label>
<label class="q">One favourite moment<textarea id="f-concert_moment" data-f="concert_moment" rows="3" maxlength="140">${esc(App.S.f.concert_moment||'')}</textarea></label>
<p class="q">Sticker</p><div class="concert-picks">${STICKERS.map(x=>`<button type="button" data-a="concert_sticker" data-v="${x}" aria-pressed="${k===x}" aria-label="${x==='stick'?'lightstick':x}">${pic(x)}</button>`).join('')}</div>
<div class="sec">${err()}<button class="main wide">Save memory</button></div></form>`]};

SHEET.concert_remove=i=>{const m=st().mem[+i];return m?`<h2 id="dt">Remove this memory?</h2><p>${esc(m.group)}, ${esc(nice(m.date))}</p>${btn('concert_del','Remove memory',i,'main wide')}${btn('close','Keep it')}`:'<h2 id="dt">Already removed</h2>'};

A.concert_tab=v=>{App.S.f.concert_tab=v;App.S.err=''};
A.concert_tick=v=>{const i=st().items[+v];if(i)i.on=!i.on};
A.concert_drop=v=>{st().items.splice(+v,1);App.S.err=''};
A.concert_untick=()=>{st().items.forEach(i=>i.on=false)};
A.concert_reset=()=>{st().items=defaults()};
F.concert_add=()=>{const s=st(),t=val('item');
 App.S.err=!t?'Type an item first.':s.items.length>=30?'Your list is full. Remove something first.':s.items.some(i=>i.t.toLowerCase()===t.toLowerCase())?'That’s already on your list.':'';
 if(!App.S.err){s.items.push({t:t.slice(0,60),on:false});App.S.f.concert_item=''}App.render()};
A.concert_new=()=>{for(const k of ['group','date','moment','sticker'])delete App.S.f['concert_'+k];App.S.err='';App.S.scr='x-concert_new'};
A.concert_sticker=v=>{App.S.f.concert_sticker=v};
F.concert_save=()=>{const group=val('group').slice(0,40),date=val('date');
 App.S.err=!group?'Add the group or artist.':!/^\d{4}-\d\d-\d\d$/.test(date)||date<'1990'?'Choose the date you went.':date>today()?'Save it after you’ve been. That date is in the future.':'';
 if(!App.S.err){st().mem.push({group,date,moment:val('moment').slice(0,140),sticker:val('sticker')||'heart'});App.S.f.concert_tab='mem';App.S.scr='x-concert';App.toast('Memory saved')}App.render()};
A.concert_ask=v=>{App.pop('concert_remove:'+v);return 1};
A.concert_del=v=>{st().mem.splice(+v,1);App.close()};
});
