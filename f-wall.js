(window.Features=window.Features||[]).push(App=>{const{A,SCR,SHEET,esc,btn,head}=App;
const MAX=6,MARKS=[['heart','Heart'],['star','Star'],['bow','Bow'],['cherry','Cherries']];
const CAPS={sky:'The sky on my way home',holo:'This shine would not stop catching the light',ocean:'New wallpaper, so many little lights',bokeh:'Fairy lights by my desk',cd:'Sorted my albums today',glit:'Glitter day'};
let busy=false;
const st=()=>{const s=App.store('wall',{posts:[],re:{}});s.posts=s.posts.filter(p=>p&&/^pic-wall-\d+$/.test(p.id));return s};
const hash=s=>[...String(s)].reduce((a,c)=>(a*31+c.charCodeAt(0))>>>0,7);
const theirs=()=>{const used=new Set();return App.crew().slice(0,4).map(f=>{const P=App.PICS;let i=hash(f.id)%P.length;while(used.has(P[i].split(':')[0]))i=(i+1)%P.length;const art=P[i];used.add(art.split(':')[0]);return{id:'m-'+f.id,nick:f.nick,art,t:CAPS[art.split(':')[0]]||'From my week'}})};
const post=(p,who,extra,mark)=>`<li class="wall-post"><span class="wall-tl">${App.tl({art:p.art||p.id,st:MARKS.some(m=>m[0]===mark)?[{k:mark,x:80,y:84,z:26,r:-10}]:[]})}</span>${p.t?`<p class="wall-cap">${esc(p.t)}</p>`:''}<div class="wall-by"><span class="s">${esc(who)}</span>${extra}</div></li>`;

App.slot('club',()=>`<button type="button" class="item top" data-a="go" data-v="x-wall"><div><b>Photo wall</b><span class="s">Cards, albums, outfits and skies</span></div><span class="txt">Open</span></button>`);

SCR['x-wall']=()=>{const s=st(),n=s.posts.length;
const add=n<MAX?`<label class="wall-l" for="f-wall_t">Caption <span class="s">optional</span></label><input id="f-wall_t" data-f="wall_t" maxlength="60" autocomplete="off" value="${esc(App.S.f.wall_t||'')}"><label class="main wide wall-pick">Post a photo<input type="file" accept="image/*" id="wall-file"></label><p class="s">Keep faces and anything with your name or address out of the picture.</p>`:`<p class="s">You have ${MAX} photos up, which is the most. Remove one to post another.</p>`;
const mine=s.posts.map(p=>post(p,'You',btn('wall_ask','Remove',p.id))).join('');
const others=theirs().map(p=>post(p,p.nick,`<div class="wall-marks" role="group" aria-label="Sticker for ${esc(p.nick)}’s photo">${MARKS.map(([k,name])=>btn('wall_mark',App.pic(k),p.id+'|'+k,'wall-mark',`aria-label="${name}" aria-pressed="${s.re[p.id]===k}"`)).join('')}</div>`,s.re[p.id])).join('');
return [`${head('Photo wall',btn('go','Back','club'))}<p class="lead">Little things from the club. Photos stay on this device.</p>${add}<h2 class="wall-h">Your photos <span class="s">${n} of ${MAX}</span></h2>${n?`<ul class="wall-list">${mine}</ul>`:'<p class="s">Nothing yet. A card, an album shelf or tonight’s sky would look good here.</p>'}<h2 class="wall-h">From the club</h2>${others?`<ul class="wall-list">${others}</ul>`:'<p class="s">No photos from members yet.</p>'}`]};


A.wall_mark=v=>{const[id,k]=v.split('|'),re=st().re;if(re[id]===k)delete re[id];else re[id]=k};
A.wall_ask=id=>{App.pop('wall_rm:'+id);return 1};
SHEET.wall_rm=id=>`<h2 id="dt" tabindex="-1">Remove this photo?</h2><p>It is deleted from this device. This can’t be undone.</p>${btn('wall_rm','Remove photo',id,'main wide')}${btn('close','Keep it')}`;
A.wall_rm=id=>{const s=st();if(s.posts.some(p=>p.id===id)){s.posts=s.posts.filter(p=>p.id!==id);window.Art.dropPhoto(id)}App.close()};

// runs before app.js’s own file handler, which would treat this as a card photo
document.addEventListener('change',async e=>{const t=e.target;if(t.id!=='wall-file')return;e.stopImmediatePropagation();
const f=t.files&&t.files[0];if(!f||busy||st().posts.length>=MAX)return;
busy=true;const id='pic-wall-'+Date.now(),cap=String(App.S.f.wall_t||'').trim().slice(0,60);
try{await window.Art.savePhoto(id,f);st().posts.unshift({id,t:cap});App.S.f.wall_t='';App.toast('Photo posted')}
catch(x){window.Art.dropPhoto(id);App.toast(x&&x.name==='QuotaExceededError'?'There’s no room for more photos on this device.':'This photo can’t be opened. Try another one.')}
busy=false;t.value='';App.render()},true);
});
