(window.Features=window.Features||[]).push(App=>{const{A,F,SCR,SHEET,esc,btn,head}=App;
const MAX=6,MARKS=[['heart','Heart','a heart'],['star','Star','a star'],['bow','Bow','a bow'],['cherry','Cherries','cherries']];
const CAPS={sky:'The sky on my way home',holo:'This shine would not stop catching the light',ocean:'New wallpaper, so many little lights',bokeh:'Fairy lights by my desk',cd:'Sorted my albums today',glit:'Glitter day'};
const THEMES=['Show your shelf','A sky you liked','Something in your favourite colour','Your lightstick corner','Something you made','A tidy desk, or a messy one','The album you keep going back to','Something small and cute'];
// changes on Mondays
const theme=()=>{const d=new Date();return THEMES[Math.floor((Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5+3)/7)%THEMES.length]};
let busy=false;const waiting=new Set();
const st=()=>{const s=App.store('wall',{posts:[],re:{},got:{}});s.posts=s.posts.filter(p=>p&&/^pic-wall-\d+$/.test(p.id));s.posts.forEach(p=>{if(typeof p.t!=='string')p.t=''});return s};
const hash=s=>[...String(s)].reduce((a,c)=>(a*31+c.charCodeAt(0))>>>0,7);
const mk=k=>MARKS.find(m=>m[0]===k);
const theirs=()=>{const used=new Set();return App.crew().slice(0,4).map(f=>{const P=App.PICS;let i=hash(f.id)%P.length;while(used.has(P[i].split(':')[0]))i=(i+1)%P.length;const art=P[i];used.add(art.split(':')[0]);return{id:'m-'+f.id,nick:f.nick,art,t:CAPS[art.split(':')[0]]||'From my week'}})};
const post=(p,who,extra,mark,note)=>`<li class="wall-post"><span class="wall-tl">${App.tl({art:p.art||p.id,st:mk(mark)?[{k:mark,x:76,y:84,z:30,r:-10}]:[]})}</span>${p.t?`<p class="wall-cap">${esc(p.t)}</p>`:''}<p class="s wall-who">${esc(who)}</p>${note?`<p class="s wall-who">${esc(note)}</p>`:''}${extra}</li>`;
// an example member adds a sticker a moment after you post
const react=id=>{if(waiting.has(id)||st().got[id]||!App.crew().length)return;waiting.add(id);App.later(2500,()=>{waiting.delete(id);
const s=st(),c=App.crew();if(!c.length||s.got[id]||!s.posts.some(p=>p.id===id))return;
const f=c[hash(id)%c.length],m=MARKS[hash(id+'m')%MARKS.length];s.got[id]={f:f.id,k:m[0]};
App.toast(`${f.nick} added ${m[2]} to your photo`);document.getElementById('dlg').open?App.keep():App.soft()})};

App.slot('club',()=>`<button type="button" class="item top" data-a="go" data-v="x-wall"><div><b>Photo wall</b><span class="s">This week: ${esc(theme())}</span></div><span class="txt">Open</span></button>`);

SCR['x-wall']=()=>{const s=st(),n=s.posts.length,crew=App.crew();
s.posts.forEach(p=>react(p.id));
const add=n<MAX?`<label class="wall-l" for="f-wall_t">Caption <span class="s">optional</span></label><input id="f-wall_t" data-f="wall_t" maxlength="60" autocomplete="off" value="${esc(App.S.f.wall_t||'')}"><label class="main wide wall-pick">Post a photo<input type="file" accept="image/*" id="wall-file"></label><p class="s">Keep faces and anything with your name or address out of the picture.</p>`:`<p class="s">You have ${MAX} photos up, which is the most. Remove one to post another.</p>`;
const mine=s.posts.map(p=>{const g=s.got[p.id],f=g&&crew.find(x=>x.id===g.f),m=f&&mk(g.k);return post(p,'You',btn('wall_edit','Edit',p.id,'txt',`aria-label="Edit your photo${p.t?': '+esc(p.t):''}"`),m&&m[0],m?`${f.nick} added ${m[2]}`:'')}).join('');
const others=theirs().map(p=>{const m=mk(s.re[p.id]);return post(p,p.nick,btn('wall_st',m?'Change sticker':'Add sticker',p.id,'txt',`aria-label="${m?'Change':'Add'} sticker for ${esc(p.nick)}’s photo"`),m&&m[0])}).join('');
return [`${head('Photo wall',btn('go','Back','club'))}<p class="lead">Little things from the club. Photos stay on this device.</p><div class="wall-theme"><span class="s">This week’s idea</span><h2>${esc(theme())}</h2><p class="s">Only if you feel like it. Any photo is welcome.</p></div>${add}<h2 class="wall-h">Your photos <span class="s">${n} of ${MAX}</span></h2>${n?`<ul class="wall-list">${mine}</ul>`:'<p class="s">Nothing yet, and that’s fine. A card or tonight’s sky would look good here.</p>'}<h2 class="wall-h">From the club</h2>${others?`<ul class="wall-list">${others}</ul>`:'<p class="s">No photos from members yet.</p>'}`]};

A.wall_st=id=>{App.pop('wall_st:'+id);return 1};
SHEET.wall_st=id=>{const cur=st().re[id];return `<h2 id="dt" tabindex="-1">Pick a sticker</h2><div class="wall-marks">${MARKS.map(([k,name])=>btn('wall_mark',App.pic(k)+`<span>${name}</span>`,id+'|'+k,'wall-mark',`aria-pressed="${cur===k}"`)).join('')}</div>${cur?'<p class="s">Pick the same one again to take it off.</p>':''}${btn('close','Cancel')}`};
A.wall_mark=v=>{const[id,k]=v.split('|'),re=st().re;if(re[id]===k)delete re[id];else if(mk(k))re[id]=k;App.close()};
A.wall_edit=id=>{const p=st().posts.find(x=>x.id===id);if(!p)return;App.S.f.wall_e=p.t;App.S.f.wall_id=id;App.pop('wall_edit:'+id);return 1};
SHEET.wall_edit=id=>`<h2 id="dt" tabindex="-1">Your photo</h2><form data-s="wall_save"><label class="wall-l" for="f-wall_e">Caption <span class="s">leave empty for none</span></label><input id="f-wall_e" data-f="wall_e" maxlength="60" autocomplete="off" value="${esc(App.S.f.wall_e||'')}"><button class="main wide">Save caption</button></form>${btn('wall_ask','Remove photo',id)} ${btn('close','Cancel')}`;
F.wall_save=()=>{const p=st().posts.find(x=>x.id===App.S.f.wall_id);if(p){p.t=String(App.S.f.wall_e||'').trim().slice(0,60);App.toast('Caption saved')}App.S.f.wall_e='';App.close();App.render()};
A.wall_ask=id=>{App.pop('wall_rm:'+id);return 1};
SHEET.wall_rm=id=>`<h2 id="dt" tabindex="-1">Remove this photo?</h2><p>It is deleted from this device. This can’t be undone.</p>${btn('wall_rm','Remove photo',id,'main wide')}${btn('close','Keep it')}`;
A.wall_rm=id=>{const s=st();if(s.posts.some(p=>p.id===id)){s.posts=s.posts.filter(p=>p.id!==id);delete s.got[id];window.Art.dropPhoto(id)}App.close()};

// runs before app.js’s own file handler, which would treat this as a card photo
document.addEventListener('change',async e=>{const t=e.target;if(t.id!=='wall-file')return;e.stopImmediatePropagation();
const f=t.files&&t.files[0];if(!f||busy||st().posts.length>=MAX)return;
busy=true;const id='pic-wall-'+Date.now(),cap=String(App.S.f.wall_t||'').trim().slice(0,60);
try{await window.Art.savePhoto(id,f);st().posts.unshift({id,t:cap});App.S.f.wall_t='';App.toast('Photo posted');react(id)}
catch(x){window.Art.dropPhoto(id);App.toast(x&&x.name==='QuotaExceededError'?'There’s no room for more photos on this device.':'This photo can’t be opened. Try another one.')}
busy=false;t.value='';App.render()},true);
});
