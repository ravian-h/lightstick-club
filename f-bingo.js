(window.Features=window.Features||[]).push(App=>{const{A,SCR,btn,head,tabs}=App;
const T={comeback:['Comeback',['Hair colour change','New hair style','A surprise teaser','The title is said in the song','Big dance break','Outfit change','A story continues','Old song gets a nod','A slow part before the end','You replay it at once','Someone says “wow”','A line gets stuck in your head','Bright colourful set','Night time scene','A car shows up','It rains on set','Flowers on screen','Group pose at the end','A friend types in all caps','Fans find a hidden clue','Whole group dances in a line','A rap part surprises you']],
concert:['Concert',['Someone cries happy tears','The crowd sings along','Lightsticks change colour','A big opening','Encore!','A thank you speech','Confetti falls','Fireworks or flames','An older song','Outfit change','A solo stage','A unit stage','Members play a game','A group hug','Someone says “I love you all”','A wave to the back rows','Dance break','Fan chant is very loud','Group photo with the crowd','A mic moved to the crowd','Members laugh at each other','“One more song”']],
show:['Music show',['A fun ending pose','A wink at the camera','A first win','Happy tears','Encore stage','Fan chant is loud','Camera zooms in close','A playful host chat','A short dance challenge','Outfit matches the song','Smoke on stage','Confetti falls','A trophy is shown','Thank you to the fans','Someone sings it silly','Members bow together','A prop on stage','Lights change colour','Dance break','A big group pose','A countdown to results','Friends sing along']]};
const L=[];for(let i=0;i<4;i++)L.push([0,1,2,3].map(j=>i*4+j),[0,1,2,3].map(j=>j*4+i));L.push([0,5,10,15],[3,6,9,12]);
const st=()=>App.store('bingo',{t:'comeback',c:{}});
const deal=k=>{const a=T[k][1].map((_,i)=>i);for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return{n:a.slice(0,16),on:[]}};
const cur=()=>{const s=st();if(!Object.prototype.hasOwnProperty.call(T,s.t))s.t='comeback';let c=s.c[s.t];
if(!c||!Array.isArray(c.n)||c.n.length!==16||new Set(c.n).size!==16||!c.n.every(i=>T[s.t][1][i])||!Array.isArray(c.on))c=s.c[s.t]=deal(s.t);return c};
const wins=c=>L.filter(l=>l.every(i=>c.on.includes(i)));
App.slot('play',()=>`<button type="button" class="item top" data-a="go" data-v="x-bingo"><div><b>Watch bingo</b><span class="s">A card for comebacks, concerts and shows</span></div><span class="txt">Open</span></button>`);
SCR['x-bingo']=()=>{const c=cur(),k=st().t,w=wins(c),hit=new Set(w.flat());
return[`${head('Watch bingo',btn('go','Back','play'))}<p class="s">Watch together and tap what happens. Four in a row wins.</p>${tabs('bingo_theme',k,Object.entries(T).map(([v,t])=>[v,t[0]]))}
<div class="bingo-grid">${c.n.map((n,i)=>`<button type="button" data-a="bingo_tap" data-v="${i}" aria-pressed="${c.on.includes(i)}"${hit.has(i)?' class="bingo-hit"':''}><span>${T[k][1][n]}</span></button>`).join('')}</div>
<p class="bingo-say" role="status">${c.on.length===16?'Full card. You saw it all.':w.length?`Bingo! ${w.length} ${w.length>1?'lines':'line'}.`:`${c.on.length} of 16 marked`}</p>
${btn('bingo_new','New card','','main wide')}`]};
A.bingo_theme=v=>{if(Object.prototype.hasOwnProperty.call(T,v))st().t=v};
A.bingo_tap=v=>{const c=cur(),i=+v,at=c.on.indexOf(i);if(at<0)c.on.push(i);else c.on.splice(at,1)};
A.bingo_new=()=>{st().c[st().t]=deal(st().t)};
});
