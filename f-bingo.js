(window.Features=window.Features||[]).push(App=>{const{A,F,SCR,esc,btn,head,tabs}=App;
const say=t=>{let e=document.getElementById('bingo-live');if(!e){e=document.createElement('div');e.id='bingo-live';e.className='bingo-sr';e.setAttribute('aria-live','polite');document.body.appendChild(e)}e.textContent='';setTimeout(()=>e.textContent=t,60)};
let ask=false,msg='';
const T={comeback:['Comeback',['Hair colour change','New hair style','A surprise teaser','The title is said in the song','Big dance break','Outfit change','A story continues','Old song gets a nod','A slow part before the end','You replay it at once','Someone says “wow”','A line gets stuck in your head','Bright colourful set','Night time scene','A car shows up','It rains on set','Flowers on screen','Group pose at the end','A friend types in all caps','Fans find a hidden clue','Whole group dances in a line','A rap part surprises you']],
concert:['Concert',['Someone cries happy tears','The crowd sings along','Lightsticks change colour','A big opening','Encore!','A thank you speech','Confetti falls','Fireworks or flames','An older song','Outfit change','A solo stage','A unit stage','Members play a game','A group hug','Someone says “I love you all”','A wave to the back rows','Dance break','Fan chant is very loud','Group photo with the crowd','A mic moved to the crowd','Members laugh at each other','“One more song”']],
show:['Music show',['A fun ending pose','A wink at the camera','A first win','Happy tears','Encore stage','Fan chant is loud','Camera zooms in close','A playful host chat','A short dance challenge','Outfit matches the song','Smoke on stage','Confetti falls','A trophy is shown','Thank you to the fans','Someone sings it silly','Members bow together','A prop on stage','Lights change colour','Dance break','A big group pose','A countdown to results','Friends sing along']]};
const L=[];for(let i=0;i<4;i++)L.push([0,1,2,3].map(j=>i*4+j),[0,1,2,3].map(j=>j*4+i));L.push([0,5,10,15],[3,6,9,12]);
const obj=v=>v&&typeof v==='object'&&!Array.isArray(v);
const clean=t=>String(t).replace(/\s+/g,' ').trim().slice(0,40);
const st=()=>{const s=App.store('bingo',{t:'comeback',c:{},own:[]});if(!obj(s.c))s.c={};
s.own=[...new Set((Array.isArray(s.own)?s.own:[]).filter(x=>typeof x==='string').map(clean).filter(Boolean))].slice(0,4);return s};
const mix=a=>{for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
/* a square is a number (built in) or the text of one the player wrote */
const deal=k=>{const own=st().own;return{n:mix([...own,...mix(T[k][1].map((_,i)=>i)).slice(0,16-own.length)]),on:[]}};
const ok=(k,n)=>typeof n==='string'?!!n&&n.length<=40:Number.isInteger(n)&&!!T[k][1][n];
const cur=()=>{const s=st();if(!Object.prototype.hasOwnProperty.call(T,s.t))s.t='comeback';let c=s.c[s.t];
if(!obj(c)||!Array.isArray(c.n)||c.n.length!==16||new Set(c.n).size!==16||!c.n.every(n=>ok(s.t,n))||!Array.isArray(c.on))c=s.c[s.t]=deal(s.t);
c.on=[...new Set(c.on.filter(i=>Number.isInteger(i)&&i>=0&&i<16))];return c};
const wins=c=>L.filter(l=>l.every(i=>c.on.includes(i)));
App.slot('play',()=>(ask=false,msg='',`<button type="button" class="item top" data-a="go" data-v="x-bingo"><div><b>Watch bingo</b><span class="s">A card for comebacks, concerts and shows</span></div><span class="txt">Open</span></button>`));
SCR['x-bingo']=()=>{const c=cur(),k=st().t,w=wins(c),hit=new Set(w.flat());
return[`${head('Watch bingo',btn('go','Back','play'))}<p class="s">Watch together and tap what happens. Four in a row wins.</p>${tabs('bingo_theme',k,Object.entries(T).map(([v,t])=>[v,t[0]]))}
<div class="bingo-grid">${c.n.map((n,i)=>`<button type="button" data-a="bingo_tap" data-v="${i}" aria-pressed="${c.on.includes(i)}"${hit.has(i)?' class="bingo-hit"':''}><span>${typeof n==='string'?esc(n):T[k][1][n]}</span></button>`).join('')}</div>
<p class="bingo-say">${c.on.length===16?'Full card. You saw it all.':w.length?`Bingo! ${w.length} ${w.length>1?'lines':'line'}.`:`${c.on.length} of 16 marked`}</p>
${ask?`<p class="s">A new card clears your ${c.on.length} marked ${c.on.length===1?'square':'squares'}.</p><p>${btn('bingo_yes','Yes, new card','','txt')}</p>${btn('bingo_keep','Keep this card','','main wide')}`:btn('bingo_new','New card','','main wide')}
<h2 class="bingo-h">Your own squares</h2><p class="s">Up to 4, used on every theme. No names or contact details.</p>
${st().own.map((t,i)=>`<div class="bingo-own"><span>${esc(t)}</span><button type="button" class="txt" data-a="bingo_del" data-v="${i}" aria-label="Remove ${esc(t)}">Remove</button></div>`).join('')}
${st().own.length<4?`<form class="line" data-s="bingo_form"><input id="f-bingo_t" data-f="bingo_t" maxlength="40" autocomplete="off" aria-label="Your own square" placeholder="Someone spills a snack" value="${esc(App.S.f.bingo_t||'')}"><button class="txt">Add</button></form>`:''}${msg?`<p class="s">${esc(msg)}</p>`:''}`]};
/* cards with no marks are dealt again so a new square shows straight away */
const redeal=()=>{const s=st();for(const k in s.c)if(!obj(s.c[k])||!Array.isArray(s.c[k].on)||!s.c[k].on.length)delete s.c[k]};
A.bingo_theme=v=>{ask=false;msg='';if(Object.prototype.hasOwnProperty.call(T,v))st().t=v};
A.bingo_tap=v=>{const c=cur(),i=+v;if(!Number.isInteger(i)||i<0||i>15)return 1;ask=false;msg='';const at=c.on.indexOf(i),before=wins(c).length;if(at<0)c.on.push(i);else c.on.splice(at,1);if(wins(c).length>before)say(c.on.length===16?'Full card.':'Bingo!')};
const fresh=()=>{ask=false;msg='';st().c[st().t]=deal(st().t);say('New card ready.')};
A.bingo_new=()=>{if(cur().on.length){ask=true;say('A new card clears your marks. Keep this card, or yes, new card.')}else fresh()};
A.bingo_yes=()=>{if(!ask)return 1;fresh()};
A.bingo_keep=()=>{ask=false};
A.bingo_del=v=>{const s=st();if(s.own[+v]===undefined)return 1;s.own.splice(+v,1);redeal();msg='Removed. Marked cards keep it until you deal a new one.';say(msg)};
F.bingo_form=()=>{const s=st(),t=clean(App.S.f.bingo_t||'');if(!t)return;
if(s.own.length>=4)msg='You have 4 already.';else if(s.own.some(x=>x.toLowerCase()===t.toLowerCase()))msg='You already added that one.';
else{s.own.push(t);App.S.f.bingo_t='';redeal();msg=cur().on.length?'Added. It shows up on your next card.':'Added to your card.'}
say(msg);App.render()};
});
