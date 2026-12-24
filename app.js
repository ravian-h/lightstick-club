/* Lightstick, trial version.
   Everything is saved on this device only. All fans are made up, and nothing gets sent. */
{
const {cc,CARDS,SETS,SLEEVES,tl,paint,pic,word,STK,LET,PICS,nameOf,place,savePhoto,dropPhoto}=Art,$=i=>document.getElementById(i),KEY='lightstick-app3';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const list=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' and '+a.at(-1),low=a=>list(a.map(x=>x[0]==='K'?x:x[0].toLowerCase()+x.slice(1)));
const norm=s=>s.toLowerCase().normalize('NFKC').replace(/[^\p{L}\p{N}]+/gu,' ').trim();

/* ---------- Content ---------- */
const Q='Which song would turn someone into a kpop fan?',PROMPTS=['I got into kpop because of','Looking for someone who'];
const GROUPS=['BTS','BLACKPINK','Stray Kids','TWICE','SEVENTEEN','NewJeans','aespa','ATEEZ','ENHYPEN','LE SSERAFIM','IVE','TXT','ITZY','(G)I-DLE','NCT','EXO','Red Velvet','BABYMONSTER'];
const LIKES=['Photocards','Concerts','Dance covers','Albums','Learning Korean','Fan art','K-dramas','Singing'];
const PROV=['Drenthe','Flevoland','Friesland','Gelderland','Groningen','Limburg','North Brabant','North Holland','Overijssel','Utrecht','Zeeland','South Holland'];
const MONTHS=['January','February','March','April','May','June','July','August','September','October','November','December'];
const POOL=['Felix, Stray Kids, Karma','Karina, aespa, Armageddon','Hoshi, SEVENTEEN, Happy Burstday','Wonyoung, IVE, Ive Empathy','San, ATEEZ, Golden Hour: Part.3','Nayeon, TWICE, Strategy','Soobin, TXT, The Star Chapter: Sanctuary','Yunjin, LE SSERAFIM, Hot'];
const s=(k,x,y,z,r=0)=>({k,x,y,z,r}),w=(t,c,x,y,z,r=0)=>({k:'word',t,c,x,y,z,r});
const fan=(id,nick,n,look,groups,bias,likes,ans,pr,re,have,want,x)=>({id,g:id[0]==='a'?'18':'t',nick,code:nick.toUpperCase()+'-'+n,art:look[0],sig:look[1],st:look[2],groups,bias,likes,ans,pr:pr.map((a,i)=>Array.isArray(a)?a:[PROMPTS[i],a]),re,have:have.map(i=>POOL[i]),want:want.map(i=>POOL[i]),...x});
const P=[
fan('t1','Noor',27,['ocean','noor',[s('bow',50,8,50,-3),w('FELIX','pink',47,91,18,-3),s('spark',85,34,22,10),s('heart',14,62,20,-14),s('spark',20,48,11)]],['Stray Kids','aespa','ITZY'],'Felix',['Photocards','Dance covers'],'God’s Menu. Nobody is safe after that.',['a dance video at two in the morning','learns the choreo with me, badly'],['Haha hi! Finally here too','Want to practise the choreo tomorrow?','Great, I’ll find a video'],[0],[1]),
fan('t2','Jip',31,['cd','',[w('hoshi','black',50,13,19,-4),s('star',17,82,28,-12),s('daisy',84,72,26,8),s('daisy',70,88,17,-10),s('star',88,22,15,14)]],['SEVENTEEN','TXT','BTS'],'Hoshi',['Concerts','Learning Korean'],'Super. You instantly get how big it can be.',['my sister’s playlist on a very long car ride',['Right now I’m learning','hangul, one lyric at a time']],['Hi! Glad you had my code','I’m learning hangul from lyrics right now','Which group do you want to see live someday?'],[2],[6]),
fan('t3','Yara',14,['holo','yara',[s('fly',20,22,40,-16),s('fly',84,60,24,18),s('spark',78,14,20),s('pearl',50,93,62)]],['aespa','LE SSERAFIM','IVE'],'Karina',['Fan art','Albums'],'Supernova. Two listens and you’re hooked.',['an album cover I wanted to draw',['Ask me about','my fan art folder. It has 312 files.']],['Heyy, so fun','I’m drawing something for the comeback','Do you draw too?'],[1,3],[7]),
fan('t4','Amin',58,['bokeh','amin',[s('cream',14,8,27),s('cream',38,6,27),s('cream',63,6,27),s('cream',87,8,27),s('cherry',63,-2,17,6),w('JW','chrome',30,86,21,-5)]],['ENHYPEN','TXT','Stray Kids'],'Jungwon',['Photocards','K-dramas'],'Bite Me, especially with the choreo.',['a friend who wouldn’t stop talking about it. He was right.',['We’ll get along if','you also rewatch every stage']],['Yes, fun!','Who’s your bias?','Good taste'],[6],[0]),
fan('t5','Lotte',9,['sky:1','lotte',[s('tulip',18,78,34,-10),s('daisy',82,16,28,6),s('daisy',64,10,18,-8),s('bow',52,95,28,4)]],['TWICE','Red Velvet','IVE'],'Nayeon',['K-dramas','Singing'],'What is Love? Everyone sings along.',['karaoke at my aunt’s birthday','sings the high notes so I don’t have to'],[],[5],[3]),
fan('t6','Dex',63,['ocean:205','',[s('bolt',82,20,32,8),w('ATZ','chrome',34,86,22,-6)]],['ATEEZ','Stray Kids'],'San',['Concerts'],'BOUNCY, no doubt.',['a concert clip'],[],[4],[]),
fan('a1','Mila',12,['holo:1','mila',[s('spark',18,18,32,-8),s('gem',18,84,28,-8),s('pearl',50,7,60)]],['aespa','Red Velvet','LE SSERAFIM'],'Seulgi',['Albums','Fan art'],'Psycho. It never gets old.',['a friend who left her earbuds in my coat','wants to draw together on Sundays'],['Hi! Glad you want to talk. How long have you been into kpop?','A friend got me into it and I never left','Is there an album you always come back to?'],[1],[7],{age:23,prov:'Utrecht'}),
fan('a2','Sem',45,['ocean:265','',[w('SUGA','black',50,90,18,-3),s('moon',18,18,30,-10),s('note',84,30,26,8)]],['Stray Kids','ATEEZ','BTS'],'Suga',['Concerts','Learning Korean'],'Spring Day, but bring tissues.',['Spring Day, on a rainy train','travels for concerts and shares the snacks'],['Hey! Which concert is still on your list?','I totally get that','I’m looking for people to watch comebacks with'],[0],[1],{age:19,prov:'North Brabant'}),
fan('a3','Fenna',77,['sky:2','fenna',[s('moon',80,18,34,8),s('spark',22,30,18),s('spark',36,16,11),s('label',20,82,34,-10)]],['EXO','SEVENTEEN','NCT'],'Kai',['K-dramas','Albums'],'Growl. A classic for a reason.',['a music show I watched in 2013','remembers second generation groups'],['Hi! Are you into older groups too?','Ha, then we get each other','Do you watch K-dramas too?'],[2],[4],{age:27,prov:'Groningen'}),
fan('a4','Joris',20,['bokeh:1','',[w('txt','mix',50,12,22,-3),s('star',18,80,30,-12),s('star',82,66,20,12),s('fly',80,88,28,10)]],['BTS','ENHYPEN','TXT'],'Soobin',['Photocards','Fan art'],'Sugar Rush Ride. It stays in your head for days.',['one b-side I couldn’t find the name of','makes playlists with a theme'],['Hi! Which group have you followed the longest?','Cool, tell me more','Do you collect anything?'],[6],[0],{age:20,prov:'Zeeland'}),
fan('a5','Kofi',36,['ocean:45','kofi',[s('star',82,14,34,10),s('note',18,24,24,-10)]],['ATEEZ','(G)I-DLE','Stray Kids'],'Minnie',['Dance covers','Concerts'],'Queencard, works at every party.',['a party playlist'],['Hi! You have great taste','Shall we talk somewhere else? Send me your number and address.'],[4],[],{age:21,prov:'North Holland'}),
fan('a6','Puck',81,['sky','puck',[s('bow',18,12,38,-10),s('tulip',86,36,32,10),s('heart',20,86,22,-12)]],['TWICE','NewJeans','IVE'],'Hanni',['Photocards','Singing'],'Ditto, on a cold winter day.',['Ditto, and then all of it','trades photocards over hot chocolate'],[],[5],[3],{age:24,prov:'Overijssel',wait:1}),
fan('a7','Tess',52,['cd','tess',[s('cherry',20,18,32,-8),w('WINTER','pink',50,91,15,-2),s('spark',84,30,24,6)]],['aespa','ITZY','TWICE'],'Winter',['Dance covers','Albums'],'WANNABE. You’re on your feet right away.',['the shoulder dance, obviously','dances in the kitchen while cooking'],['Hey! Do you dance along in your room too?','Haha, same','Which choreo do you find hardest?'],[7],[1],{age:22,prov:'Gelderland'}),
fan('a8','Daan',40,['ocean:140','',[w('WOOZI','chrome',50,12,17,-3),s('bolt',18,80,30,-10),s('gem',84,74,24,10)]],['SEVENTEEN','Stray Kids'],'Woozi',['Concerts','Albums'],'Super. See it live once and you’re sold.',['a ticket my cousin couldn’t use','queues early and brings a deck of cards'],['Hi! Do you go to a lot of concerts?','I’d love that too','What’s the best show you’ve seen?'],[2],[0],{age:25,prov:'South Holland'}),
fan('a9','Iris',18,['holo','',[s('fly',50,8,40,-4),s('daisy',18,82,28,-8),s('tulip',84,78,32,8)]],['Red Velvet','IVE','LE SSERAFIM'],'Yunjin',['K-dramas','Fan art'],'ANTIFRAGILE, at full volume.',['a drama soundtrack','always has a series to recommend'],['Hi! Who’s your bias?','Good choice','Are you watching a good series right now?'],[3,7],[5],{age:19,prov:'Friesland'}),
fan('a10','Milan',66,['sky:1','milan',[s('note',20,16,30,-8),s('star',18,86,28,-10)]],['TXT','ENHYPEN','aespa'],'Heeseung',['Learning Korean','Singing'],'Bite Me. Addictive.',['a karaoke night in Maastricht','practises Korean with me by voice message'],['Hey! Are you learning Korean too?','Impressive','Which phrase do you use most?'],[6],[2],{age:20,prov:'Limburg'})];
const who=id=>P.find(x=>x.id===id);
// What the example fans say. A third value means the message is hidden for safety.
const TALK={
t:{start:[['t1','Who’s watching the new MV tonight?'],['t2','Me! Shall we all press play at 8?'],['t3','Fun, I’m in too']],next:[['t2','Haha yes exactly'],['t1','Which version of the album do you have?'],['t3','I finished my fan art, I’ll show you later'],['t1','Yes, show us!']],room:[['t5','What’s your favourite song on the new album?']],rnext:[['t6','Who wants to talk in private? Send your snap or your number.',1],['t5','Good choice!'],['t5','Who’s watching the livestream on Saturday?']]},
18:{start:[['a2','Anyone want to watch the comeback together?'],['a1','Yes, I’ll bring snacks. Online, that is'],['a3','I’m in']],next:[['a1','Haha yes exactly'],['a2','Which version of the album do you have?'],['a3','I’ll set up a poll for the time']],room:[['a7','What’s your favourite song on the new album?'],['a6','Tough one, I’m torn between two']],rnext:[['a5','Shall we talk somewhere else? Just send me your number.'],['a7','Good choice!'],['a6','Who’s watching the livestream on Saturday?']]}};
const CREW={t:['t1','t2','t3','t4'],18:['a1','a2','a3','a4']},VIA={t3:'t2',t4:'t2',a3:'a1',a4:'a2'},GIFT={t1:'bow',t2:'star',t3:'fly',t4:'cherry',a1:'gem',a2:'note',a3:'moon',a4:'bolt'};

/* ---------- State ---------- */
const plain=()=>({art:'sky',sig:'',st:[]});
const fresh=()=>({scr:'welcome',step:1,g:'13',me:null,look:plain(),gifts:[],f:{},club:null,ms:{},ix:{},un:{},fr:{},sw:{},last:'',bl:[],on:{},talk:'',fan:'',back:['club',''],col:{},won:{},day:0,chal:false,played:false,play:null,tg:'Cute',ret:'',seg:'swipe',cm:'set',pk:null,fx:{},have:[],want:[],ans:'',err:'',tray:'stickers',lc:'pink',first:false});
// Extra decorations for the example fans: a sleeve, and a snowflake (x, y, size, turn)
const EXTRA={t1:['',88,62,20,8],t2:['blue',84,50,20,-8],t3:['glit',82,34,20,10],t4:['pink',84,72,24,8],t5:['lilac'],a1:['lilac',84,30,20,8],a2:['black',84,72,22,-8],a3:['',84,60,20,10],a4:['blue',18,40,20,-8],a6:['check'],a7:['pink'],a9:['holo']};for(const id in EXTRA){const x=P.find(x=>x.id===id),[fr,...p]=EXTRA[id];x.fr=fr;if(p.length)x.st.push(s('snow',...p))}
let S=fresh(),epoch=0,typing={},toastT,sheet=null,sel=-1,hist=[],choice='bow',live='',move=null,swipe=null,pend=false,lastKey='',lastFoot=null;
const teen=()=>S.g!=='18',pg=()=>teen()?'t':'18',gl=g=>({13:'13 to 15',16:'16 and 17',18:'18+'})[g];
const ok=id=>!S.bl.includes(id),shared=x=>x.groups.filter(g=>S.me?.groups.includes(g));
const crew=()=>(S.club?.mem||[]).filter(ok).map(who),friends=()=>Object.keys(S.fr).filter(id=>S.fr[id]==='friend'&&ok(id)).map(who);
const isFriend=id=>S.fr[id]==='friend',inClub=id=>!!S.club?.mem.includes(id);
const msgs=k=>(S.ms[k]||[]).filter(m=>m.u==='me'||ok(m.u)),waiting=()=>friends().filter(x=>msgs('p:'+x.id).length&&msgs('p:'+x.id).at(-1).u!=='me');
const deck=()=>P.filter(x=>x.g==='18'&&ok(x.id)&&!S.sw[x.id]&&!S.fr[x.id]&&!inClub(x.id)&&!S.club?.req.includes(x.id)).sort((a,b)=>shared(b).length-shared(a).length);
const mycode=()=>(norm(S.me.nick).replace(/\W/g,'').toUpperCase()||'FAN')+'-64';
const cardId=c=>'pic:'+norm(c),cardArt0=c=>S.pics?.includes(cardId(c))?cardId(c):PICS[[...norm(c)].reduce((a,x)=>a+x.charCodeAt(0),0)%PICS.length];

/* ---------- Small building blocks ---------- */ const CTABS=[['set','Collection'],['have','To trade'],['want','Looking for']],own=()=>CARDS.map((_,i)=>i).filter(i=>S.col[i]),tset=()=>sheet&&S.tg==='Tape'?'Cute':S.tg,sets=no=>`<div class="sets">${Object.keys(SETS).filter(k=>k!==no).map(k=>btn('tg',k,k,'',`aria-pressed="${tset()===k}"`)).join('')}</div>`;
const btn=(a,t,v='',c='txt',x='')=>`<button type="button" data-a="${a}" data-v="${esc(v)}" class="${c}" ${x}>${t}</button>`;
const chip=(a,v)=>on=>`<button type="button" data-a="${a}" data-v="${esc(v)}" aria-pressed="${on}">${esc(v)}</button>`;
const fld=(k,x='')=>`id="f-${k}" data-f="${k}" value="${esc(S.f[k]||'')}" autocomplete="off" ${x}`,err=()=>S.err?`<p class="err" role="alert">${esc(S.err)}</p>`:'';
const head=(t,r='')=>`<div class="head"><h1 tabindex="-1">${t}</h1>${r}</div>`;
const tabs=(a,cur,o)=>`<div class="tabs">${o.map(([v,t])=>`<button type="button" data-a="${a}" data-v="${v}" aria-pressed="${cur===v}">${t}</button>`).join('')}</div>`;
const thumb=(x,link)=>link?`<button type="button" class="th" data-a="fan" data-v="${x.id}" aria-label="${esc(x.nick)}’s profile">${tl({...x,sig:''})}</button>`:`<span class="th">${tl({...x,sig:''})}</span>`;
const stuck=k=>`<span class="stuck">${(S.on[k]||[]).map((o,i,a)=>`<i class="${live===k&&i===a.length-1?'pop':''}">${pic(o)}</i>`).join('')}</span>`;
const addS=(k,x)=>btn('stick','Add sticker',k,'txt',`aria-label="Add sticker to ${esc(x.nick)}’s answer"`);
const prompts=x=>x.pr.map(([q,a],i)=>`<div class="pr"><span class="s">${esc(q)}</span><h2>${esc(a)}</h2><div class="ft"><span class="g"></span>${stuck(`p:${x.id}:${i}`)}${addS(`p:${x.id}:${i}`,x)}</div></div>`).join('')+`<div class="pr"><span class="s">Bias</span><h2>${esc(x.bias)}</h2></div><div class="pr"><span class="s">Fan of ${esc(list(x.groups))}</span><h2>Into ${esc(low(x.likes))}</h2></div>${x.have.length?`<div class="pr"><span class="s">Has to trade</span><h2>${esc(list(x.have))}</h2></div>`:''}`;
const sel1=(k,t,a)=>`<label class="pick"><span class="s">${t}</span><select id="f-${k}" data-f="${k}"><option value=""></option>${a.map(([v,n])=>`<option value="${v}" ${String(S.f[k])===String(v)?'selected':''}>${n}</option>`).join('')}</select></label>`;

/* ---------- Screens: each gives [content, bottom bar] ---------- */
const SCR={
welcome:()=>[`<div class="hero" aria-hidden="true">${['t3','t1','t2'].map(i=>`<div>${tl(who(i))}</div>`).join('')}</div><h1 tabindex="-1">Make friends who love kpop</h1><p class="lead">Start a club with your friends, and meet theirs.</p>`,`${btn('go','Get started','age','main wide')}<p class="s">For ages 13 and up. This is a trial: all the fans are made up, and what you save stays on this device.</p>`],
age:()=>{const y=new Date().getFullYear();return [`${btn('go','Back','welcome')}<h1 tabindex="-1">When were you born?</h1><p class="lead">This decides your age group. Other fans can’t see it.</p><div class="three">${sel1('d','Day',Array.from({length:31},(_,i)=>[i+1,i+1]))}${sel1('m','Month',MONTHS.map((n,i)=>[i+1,n]))}${sel1('y','Year',Array.from({length:80},(_,i)=>[y-6-i,y-6-i]))}</div>${err()}`,btn('age','Continue','','main wide')]},
young:()=>[`<h1 tabindex="-1">Not just yet</h1><p class="lead">Lightstick is for fans aged 13 and up. We haven’t saved your date of birth.</p><p class="lead">See you later!</p>`,btn('go','Back to the start','welcome','line2 wide')],
parent:()=>[`<h1 tabindex="-1">Ask at home first</h1><p class="lead">You’re under 16, so a parent or guardian has to say yes before you can join.</p><ul class="plain"><li>Your parent gets a message that explains the app.</li><li>They can close your account at any time.</li><li>They can’t read your messages.</li></ul>`,`${btn('go','Pretend your parent says yes','verify','main wide')}<p class="s">This is a trial, so nobody gets a message.</p>`],
verify:()=>[`<h1 tabindex="-1">Confirm your age</h1><p class="lead">This keeps adults out of the teen groups. Your age group is ${gl(S.g)}.</p><ul class="plain"><li>A separate service checks your age.</li><li>We’re only told your age group.</li><li>We don’t keep a photo of your passport or ID card.</li></ul>`,`${btn('build','Pretend the check works','','main wide')}<p class="s">This is a trial, so you don’t need to show anything.</p>`],
build:()=>{const f=S.f,n=S.step,ft=`${err()}<div class="two">${n>1||S.me?btn('prev','Back','','line2'):''}${btn('next','Continue','','main')}</div>`,st=`<p class="s">Step ${n} of 3</p>`;
  if(n===1)return [`${st}<h1 tabindex="-1">What should we call you?</h1><p class="lead">Pick a nickname, not your full name.</p><input class="big" ${fld('nick','maxlength="20" aria-label="Nickname" placeholder="Nickname"')}>`,ft];
  if(n===2)return [`${st}<h1 tabindex="-1">Who are you a fan of?</h1><div class="chips">${[...GROUPS,...f.groups.filter(g=>!GROUPS.includes(g))].map(g=>chip('grp',g)(f.groups.includes(g))).join('')}</div><form class="line" data-s="addg"><input ${fld('other','maxlength="30" aria-label="Another group" placeholder="Another group"')}><button class="txt">Add</button></form>`,ft];
  return [`${st}<h1 tabindex="-1">A bit about you</h1><p class="lead">Leave out what you don’t want to share.</p><label class="q">My bias<input class="big" ${fld('bias','maxlength="30"')}></label>${PROMPTS.map((q,i)=>`<label class="q">${q}<input class="big" ${fld('p'+i,'maxlength="80"')}></label>`).join('')}<p class="q">I’m into</p><div class="chips">${LIKES.map(l=>chip('like',l)(f.likes.includes(l))).join('')}</div>${teen()?'':`<label class="q">Province<select id="f-prov" data-f="prov"><option value="">Don’t show</option>${PROV.map(x=>`<option ${f.prov===x?'selected':''}>${x}</option>`).join('')}</select></label>`}`,ft]},
deco:()=>{const o=S.look.st[sel],T=S.tray;return [`${head(S.first?'Make your toploader':'Your toploader',btn('undo','Undo','','txt',hist.length?'':'disabled'))}<div class="stage">${tl(S.look,{sel})}</div>
${o?`<div class="ctl"><span class="s">${esc(nameOf(o))}${o.by?`, a gift from ${esc(o.by)}`:''}</span><label>Size<input type="range" id="r-z" min="9" max="64" value="${o.z}"></label><label>Turn<input type="range" id="r-r" min="-180" max="180" value="${o.r}"></label><div class="links">${btn('copy','Copy')}${btn('front','Bring to front')}${btn('peel','Peel off')}${btn('unsel','Done with this')}</div></div>`:
`${tabs('tray',T,[['stickers','Stickers'],['letters','Letters'],['picture','Picture'],['sleeve','Sleeve']])}${T==='stickers'?`${S.gifts.map((g,i)=>`<button type="button" class="gift" data-a="gift" data-v="${i}"><i>${pic(g.k)}</i><b>${esc(g.by)} gave you this</b><span class="txt">Use it</span></button>`).join('')}${sets()}<div class="tray">${SETS[S.tg].map(k=>btn('add',pic(k),k,'',`aria-label="Add ${STK[k][0]}"`)).join('')}</div>`:
T==='letters'?`<form class="line" data-s="word"><input ${fld('word','maxlength="10" aria-label="Letters" placeholder="Your bias, a lyric, your name"')}><button class="txt">Add</button></form><div class="tray four">${Object.keys(LET).map(v=>`<button type="button" data-a="lc" data-v="${v}" aria-label="${v} letters" aria-pressed="${S.lc===v}">${word('ab',v).svg}</button>`).join('')}</div>`:
T==='sleeve'?`<div class="pics sl">${SLEEVES.map(([k,n])=>`<button type="button" data-a="sleeve" data-v="${k}" aria-pressed="${(S.look.fr||'')===k}">${tl({art:S.look.art,fr:k})}<span class="n">${n}</span></button>`).join('')}</div>`:`${own().length?`<p class="s sub">Cards you won</p><div class="pics">${own().map(i=>`<button type="button" data-a="art" data-v="c:${i}" aria-label="${CARDS[i][0]}" aria-pressed="${S.look.art==='c:'+i}"><canvas data-art="c:${i}" width="110" height="170"></canvas></button>`).join('')}</div><p class="s sub">Pictures</p>`:''}<div class="pics">${PICS.map((k,i)=>`<button type="button" data-a="art" data-v="${k}" aria-label="Picture ${i+1}" aria-pressed="${S.look.art===k}"><canvas data-art="${k}" width="110" height="170"></canvas></button>`).join('')}</div><label class="file"><span class="txt">Use my own photo</span><input type="file" id="own" accept="image/*"></label><p class="s">Your cards, your pet or the sky all work well. Keep faces out of it. The photo stays on this device.</p>`}`}`,btn('decoOk',S.first?'Continue':'Done','','main wide')]},
start:()=>[`<h1 tabindex="-1">Where do you want to start?</h1><form data-s="join" class="sec"><h2>I have a club code</h2><div class="line"><input ${fld('ccode','maxlength="12" autocapitalize="characters" aria-label="Your friend’s code" placeholder="Your friend’s code"')}><button class="txt">Join</button></div>${err()}${btn('fill','Use example code GLOW-48','ccode:GLOW-48')}</form><form data-s="make" class="sec"><h2>I’m starting a club</h2><div class="line"><input ${fld('cname','maxlength="24" aria-label="Name of your club" placeholder="Name of your club"')}><button class="txt">Create</button></div></form>`],
club:()=>{const c=S.club,m=crew(),l=msgs('c').at(-1),r=c.req.filter(ok).map(who)[0],free=Math.max(1,(3-(m.length+1)%3)%3);
return [`${head(esc(c.name),btn('sheet','Invite','invite'))}<div class="wall">${btn('go',`${tl(S.look)}<span class="n">You</span>`,'me','','aria-label="Your profile"')}${m.map(x=>btn('fan',`${tl(x)}<span class="n">${esc(x.nick)}</span>`,x.id,'',`aria-label="${esc(x.nick)}’s profile"`)).join('')}${btn('sheet','<span class="tl"><span class="pl"></span><span class="gl"></span><span class="empty">Room for a friend</span></span>','invite','').repeat(Math.min(free,1))}</div>
${r?`<div class="item top">${thumb(r)}<div><b>${esc(r.nick)} wants to join</b><span class="s">${VIA[r.id]&&inClub(VIA[r.id])?'Friend of '+esc(who(VIA[r.id]).nick):'Has your club code'}</span></div>${btn('sheet','View','req:'+r.id)}</div>`:''}
<button type="button" class="item top" data-a="talk" data-v="c"><div><b>Group chat${S.un.c?'<i class="dot" title="New"></i>':''}</b><span class="s cutt">${l?esc((l.u==='me'?'You':who(l.u).nick)+': '+(l.k?'sent a sticker':l.t)):'No messages yet'}</span></div><span class="txt">Open</span></button>
<button type="button" class="item top" data-a="go" data-v="play"><div><b>Play together</b><span class="s">${left().length?`${left().length} ${left().length===1?'card':'cards'} to win today`:'Games and this week’s challenge'}</span></div><span class="txt">Open</span></button><!--slot--><div class="ques"><p class="s">Question of the day</p><h2>${Q}</h2></div>${S.ans?`<div class="ans"><p>${esc(S.ans)}</p><div class="ft"><span class="s g">You</span>${stuck('q:me')}${btn('edans','Edit')}</div></div>`:`<form class="line" data-s="ans"><input ${fld('ans','maxlength="150" aria-label="Your answer" placeholder="Your answer"')}><button class="txt">Post</button></form>`}
${m.map(x=>`<div class="ans"><p>${esc(x.ans)}</p><div class="ft"><span class="s g">${esc(x.nick)}</span>${stuck('q:'+x.id)}${addS('q:'+x.id,x)}</div></div>`).join('')}`]},
fan:()=>{const x=who(S.fan),f=S.fr[x.id];return [`${head(esc(x.nick)+(x.age?`, ${x.age}`:''),btn('back','Back'))}<div class="stage">${tl(x)}${btn('stick',`Give ${esc(x.nick)} a sticker`,'t:'+x.id,'main')}</div>
<div class="sec">${f==='friend'?btn('talk','Open your chat','p:'+x.id,'line2 wide'):f==='sent'?`<p class="s">Waiting for ${esc(x.nick)}.</p>`:teen()?`<p class="s">You can chat in private once ${esc(x.nick)} gives you their friend code. You can always talk in the group chat.</p>${btn('sheet','Enter friend code','code')}`:btn('ask','Ask to talk',x.id,'line2 wide')}</div>${prompts(x)}<!--slot--><div class="sec">${btn('sheet','Block or report','opt:'+x.id)}</div>`]},
disc:()=>{const sw=!teen()&&S.seg==='swipe',t=teen()?'':tabs('seg',S.seg,[['swipe','Swipe'],['rooms','Fandom groups']]);if(!sw)return [head('Discover')+t+rooms()];
  const d=deck(),wt=waiting(),x=d[0];if(wt.length>=3)return [`${head('Discover')}${t}<div class="sec"><h2>Reply first</h2><p class="lead">${esc(list(wt.map(x=>x.nick)))} are waiting for a message from you. After that you can keep swiping.</p>${btn('go','Go to your chats','chats','main')}</div>`];
  if(!x)return [`${head('Discover')}${t}<div class="sec"><h2>You’ve seen everyone</h2><p class="lead">In the real app, new fans keep joining.</p>${btn('again','See them again','','main')}</div>`];
  const b=shared(x);return [`${head('Discover',S.last&&S.sw[S.last]==='no'?btn('undoSw',`Bring back ${esc(who(S.last).nick)}`,S.last):'')}${t}<div class="stage pile">${d[1]?`<div class="under" aria-hidden="true">${tl(d[1])}</div>`:''}<div id="topc">${tl(x)}<b class="yes">Like</b><b class="no">Not now</b></div></div>
<div class="nm"><h2>${esc(x.nick)}, ${x.age}</h2><p>${esc(x.prov)}. ${b.length?'You’re both fans of '+esc(list(b)):'Fan of '+esc(list(x.groups))}.</p></div><div class="pr"><span class="s">${Q}</span><h2>${esc(x.ans)}</h2><div class="ft"><span class="g"></span>${stuck('q:'+x.id)}${addS('q:'+x.id,x)}</div></div>${prompts(x)}<div class="sec">${btn('sheet','Block or report','opt:'+x.id)}</div>`,`<div class="two">${btn('nope','Not now',x.id,'line2')}${btn('yep','Like',x.id,'main')}</div>`]},
chats:()=>{const f=friends(),se=Object.keys(S.fr).filter(id=>S.fr[id]==='sent'&&ok(id)).map(who);return [`${head('Chats',teen()?btn('sheet','Add a friend','code'):'')}
${f.length?f.map(x=>{const k='p:'+x.id,l=msgs(k).at(-1);return `<button type="button" class="item" data-a="talk" data-v="${k}">${thumb(x)}<div><b>${esc(x.nick)}${S.un[k]?'<i class="dot" title="New"></i>':''}</b><span class="s cutt">${esc(l?l.k?'Sticker':l.t:'Say hi!')}</span></div></button>`}).join(''):`<div class="sec"><h2>No private chats yet</h2><p class="lead">${teen()?'You can chat in private with people who gave you their friend code. Ask for it in person.':'Swipe through fans, or ask someone in your club to talk.'}</p>${teen()?btn('sheet','Enter friend code','code','main'):btn('go','Start swiping','disc','main')}</div>`}
${se.map(x=>`<div class="item">${thumb(x)}<div><b>${esc(x.nick)}</b><span class="s">Waiting for an answer</span></div>${btn('undoSw','Take back',x.id)}</div>`).join('')}${teen()?`<div class="sec">${btn('sheet','Show my friend code','mycode')}</div>`:''}`]},
cards:()=>{if(S.cm==='set')return collection();const l=S[S.cm],d=deals(),more=POOL.filter(c=>![...S.have,...S.want].some(x=>sameCard(x,c))).slice(0,3);return [`${head('Photocards')}${tabs('cm',S.cm,CTABS)}${btn('clist','Pick from the card list','','main wide')}<form class="line" data-s="card"><input ${fld('card','maxlength="80" aria-label="Add a card yourself" placeholder="Or type it: name, group, album"')}><button class="txt">Add</button></form>
${l.length?`<div class="wall">${l.map(c=>btn('sheet',`${tl({art:cardArt0(c),st:[]})}<span class="n">${esc(c)}</span>`,'card:'+c,'')).join('')}</div>`:`<p class="s">${S.cm==='have'?'Add cards you want to trade.':'Add cards you’re still missing.'}</p>${more.length?`<div class="links">${more.map(c=>btn('addc',esc(c),c)).join('')}</div>`:''}`}
<div class="ques"><h2>Possible trades</h2></div>${d.length?d.map(({x,get,give})=>`<div class="item">${thumb(x,1)}<div><b>${esc(x.nick)}</b>${get.length?`<span class="s">Has ${esc(list(get))}</span>`:''}${give.length?`<span class="s">Wants ${esc(list(give))}</span>`:''}</div>${S.fr[x.id]==='sent'?'<span class="s">Asked</span>':btn('trade','Ask',x.id)}</div>`).join(''):'<p class="s">No match yet. Add cards you have and cards you want.</p>'}${teen()?'<p class="s sec">You only see trades with your club and your friends. Trade in person, for example at school. Don’t send your address around.</p>':''}`]},
me:()=>{const m=S.me;return [`${head(esc(m.nick),btn('edit','Edit profile'))}<div class="stage">${tl(S.look)}${btn('deco',S.gifts.length?`Decorate, ${S.gifts.length} new ${S.gifts.length===1?'sticker':'stickers'}`:'Decorate','','main')}</div>${m.pr.map(([q,a])=>`<div class="pr"><span class="s">${esc(q)}</span><h2>${esc(a)}</h2></div>`).join('')}${m.bias?`<div class="pr"><span class="s">Bias</span><h2>${esc(m.bias)}</h2></div>`:''}<div class="pr"><span class="s">Fan of</span><h2>${esc(list(m.groups))}</h2></div>${m.likes.length?`<div class="pr"><span class="s">Into</span><h2>${esc(low(m.likes))}</h2></div>`:''}
<div class="menu">${teen()?btn('sheet','My friend code','mycode'):''}${btn('sheet',`Blocked fans${S.bl.length?` (${S.bl.length})`:''}`,'blocked')}${btn('sheet','Making friends safely','tips')}${btn('sheet','About this trial','about')}</div>`]},
talk:()=>{const k=S.talk,t=k[0],id=k.slice(2),x=t==='p'?who(id):null;return [`${head(esc(x?x.nick:t==='c'?S.club.name:id),btn('leave','Back'))}${x?btn('fan','View profile',x.id):t==='r'?`<p class="s">Ages ${gl(S.g)}. In the real app, a moderator is here.</p>`:''}<div id="log" aria-live="polite">${log(k)}</div>`,`<form class="line" data-s="send"><input id="f-draft" data-f="draft" autocomplete="off" maxlength="500" aria-label="Message" placeholder="Message">${btn('stick','Sticker','m:')}<button class="txt">Send</button></form>`]}};

function rooms(){const a=[...S.me.groups,...GROUPS.filter(g=>!S.me.groups.includes(g))].slice(0,9);return `<p class="lead">Chat with other fans aged ${gl(S.g)}.</p>${a.map(g=>`<div class="item"><div><b class="xl">${esc(g)}${S.un['r:'+g]?'<i class="dot" title="New"></i>':''}</b><span class="s">${8+g.length*5%11} of 20 fans</span></div>${btn('room',S.ms['r:'+g]?'Open':'Join',g)}</div>`).join('')}<p class="s sec">In the real app, a group is only open when an adult moderator is around.</p>`}
function deals(){const all=teen()?[...new Set([...crew(),...friends()])]:P.filter(x=>x.g==='18'&&ok(x.id)),hit=(a,b)=>a.filter(c=>b.some(y=>sameCard(y,c)));
  return all.map(x=>({x,get:hit(x.have,S.want),give:hit(x.want,S.have)})).filter(d=>d.get.length||d.give.length).sort((a,b)=>(b.get.length&&b.give.length?1:0)-(a.get.length&&a.give.length?1:0))}
const risky=t=>/(\+|\b0)[\d\s().-]{8,}\d/.test(t)||/\b[1-9]\d{3}\s?[A-Z]{2}\b/.test(t)||/\S+@\S+\.\S+/.test(t)||/\b[A-Z]{2,}-\d{1,2}\b/.test(t)||/\b(snap(chat)?|insta(gram)?|whatsapp|telegram|discord)\b/i.test(t);
const asks=t=>/\byour\b.*\b(number|address|photos?|snap)\b/i.test(t||'')&&/\bsend\b/i.test(t);
function log(k){const c=msgs(k);let last='';return (c.length?'':'<p class="s">No messages yet. Say something!</p>')+c.map(m=>{const x=m.u==='me'?null:who(m.u),same=last===m.u;last=m.u;
  if(m.h)return `<div class="warn"><b>Message from ${esc(x.nick)} hidden</b><p>${esc(x.nick)} asked for contact outside the app. In the real app, a moderator looks into it.</p>${btn('sheet','Block '+esc(x.nick),'blk:'+x.id)}</div>`;
  return `<div class="m">${same?'<span></span>':x?thumb(x,1):`<span class="th">${tl({...S.look,sig:''})}</span>`}<div>${same?'':`<span class="s">${x?esc(x.nick):'You'}${m.re?`, about “${esc(m.re)}”`:''}</span>`}${m.k?`<i>${pic(m.k)}</i>`:''}${m.t?`<p>${esc(m.t)}</p>`:''}</div></div>${x&&asks(m.t)?`<div class="warn"><b>Watch out</b><p>${esc(x.nick)} is asking for personal details. You don’t have to share anything.</p><div class="links">${btn('sheet','Report','rep:'+x.id)}${btn('sheet','Block','blk:'+x.id)}</div></div>`:''}`}).join('')+(typing[k]?`<p class="s">${esc(who(typing[k]).nick)} is typing…</p>`:'')}

/* ---------- Pop-ups ---------- */
const h=t=>`<h2 id="dt" tabindex="-1">${t}</h2>`,two=(a,b)=>`<div class="two">${a}${b}</div>`,shut=(t='Close',c='main wide')=>btn('close',t,'',c);
const SHEET={
invite:()=>`${h('Invite a friend')}<p class="code">${esc(S.club.code)}</p><p>Only give this code to people you know. ${S.club.own?'You decide who gets in.':'The person who made the club decides who gets in.'}</p><p class="s">This is a trial, so real friends can’t join yet. Example fans join by themselves.</p>${shut('Done')}`,
req:id=>{const x=who(id);return `${h(esc(x.nick)+' wants to join your club')}<div class="mid">${tl(x)}</div><p>${VIA[id]&&inClub(VIA[id])?`Invited by ${esc(who(VIA[id]).nick)}. `:''}Fan of ${esc(list(x.groups))}.</p><p class="s">Don’t know ${esc(x.nick)}? Ask around first.</p>${two(btn('refuse','Don’t let in',id,'line2'),btn('admit','Let in',id,'main'))}`},
code:()=>`${h('Enter a friend code')}<form data-s="code"><div class="line"><input ${fld('fcode','maxlength="16" autocapitalize="characters" aria-label="Your friend’s code" placeholder="Your friend’s code"')}><button class="txt">Add</button></div></form>${err()}<div class="links">${btn('fill','Use example code '+who('t2').code,'fcode:'+who('t2').code)}${btn('sheet','Show my code','mycode')}</div>${shut('Cancel','line2 wide')}`,
mycode:()=>`${h('My friend code')}<p class="code">${esc(mycode())}</p><p>Show this code to your friend in person. Don’t post it in a group or on social media.</p>${shut('Done')}`,
match:id=>`${h('You both want to talk')}<div class="mid pair">${tl(S.look)}${tl(who(id))}</div><p>${esc(who(id).nick)} already sent you something.</p>${two(btn('close','Keep swiping','','line2'),btn('talk','Open chat','p:'+id,'main'))}`,
opt:id=>`${h(esc(who(id).nick))}<div class="menu">${btn('sheet','Report '+esc(who(id).nick),'rep:'+id)}${btn('sheet','Block '+esc(who(id).nick),'blk:'+id)}</div>${shut('Cancel','line2 wide')}`,
blk:id=>`${h(`Block ${esc(who(id).nick)}?`)}<p>You won’t see each other’s messages or profile anymore. ${esc(who(id).nick)} isn’t told that you did this.</p>${two(btn('close','Cancel','','line2'),btn('block','Block',id,'main'))}`,
rep:id=>`${h('What happened?')}<form data-s="rep">${['Asks for photos, an address or a number','Seems to lie about their age','Is mean or threatens me','Fake profile or spam','Something else'].map((r,i)=>`<label class="opt"><input type="radio" name="why" id="why${i}" data-r="${i}" ${S.f.why===i?'checked':''}>${r}</label>`).join('')}<label class="q">Anything you want to add?<textarea id="f-more" data-f="more" maxlength="500" rows="2">${esc(S.f.more||'')}</textarea></label><label class="opt"><input type="checkbox" id="alsob" data-b ${S.f.alsob===false?'':'checked'}>Also block ${esc(who(id).nick)}</label>${err()}${two(btn('close','Cancel','','line2'),'<button class="main">Send report</button>')}</form>`,
done:()=>`${h('Thanks for speaking up')}<p>This is a trial, so your report wasn’t sent to anyone. In the real app, an adult moderator looks at it.</p><p><b>In danger right now?</b> Call <a href="tel:112">112</a>.</p><p><b>Did something bad happen online?</b> At <a href="https://www.helpwanted.nl" target="_blank" rel="noopener noreferrer">Helpwanted.nl</a> you can talk to someone for free without giving your name.</p>${shut()}`,
sure:()=>`${h('Do you really want to share this?')}<p>Your message seems to contain a number, address, code or account. ${S.talk[0]==='p'?'Only share that with someone you know in real life.':'Everyone in this group can read it.'}</p>${two(btn('force','Send anyway','','line2'),btn('close','Edit','','main'))}`,
stop:()=>`${h('We don’t allow this')}<p>In a fandom group you can’t share a number, address, friend code or an account from another app. That keeps it safe for everyone.</p>${shut('Edit my message')}`,
stick:t=>{const[a,id]=t.split(':'),x=who(id),q=quote(t),note=x&&(isFriend(id)||inClub(id));return `${h(a==='m'?'Send a sticker':a==='t'?`A sticker for ${esc(x.nick)}`:`Add a sticker to ${esc(x.nick)}’s answer`)}${q?`<p class="s">${esc(q)}</p>`:a==='t'?`<p class="s">${esc(x.nick)} decides where it goes.</p>`:''}${sets('Tape')}<div class="tray">${SETS[tset()].map(k=>`<button type="button" data-a="pick" data-v="${k}" aria-label="${STK[k][0]}" aria-pressed="${choice===k}">${pic(k)}</button>`).join('')}</div>${q&&note?`<div class="line"><input ${fld('note','maxlength="150" aria-label="Message" placeholder="Say something about it (optional)"')}></div><p class="s">Your message goes to ${isFriend(id)?'your private chat':'the group chat'}.</p>`:''}${two(btn('close','Cancel','','line2'),btn('put',a==='m'?'Send':a==='t'?'Give it':'Add it',t,'main'))}`},
card:c=>{const has=S.pics?.includes(cardId(c));return `${h(esc(c))}<div class="mid">${tl({art:cardArt0(c),st:[]})}</div><label class="file"><span class="txt">${has?'Change photo':'Add a photo of this card'}</span><input type="file" id="cardpic" data-c="${esc(c)}" accept="image/*"></label><p class="s">The photo stays on this device.</p>${two(btn('delc','Remove card',c,'line2'),btn('close','Done','','main'))}`},
blocked:()=>`${h('Blocked fans')}${S.bl.length?S.bl.map(id=>`<div class="item"><div><b>${esc(who(id).nick)}</b></div>${btn('unblock','Unblock',id)}</div>`).join(''):'<p>You haven’t blocked anyone.</p>'}${shut()}`,
tips:()=>`${h('Making friends safely')}<ul class="plain"><li>Only give your club code and friend code to people you know.</li><li>Don’t share your address, school or phone number in a group.</li><li>Does someone ask for photos or money? Say no and report it.</li><li>Does something feel wrong? Talk about it with someone you trust.</li></ul>${shut()}`,
about:()=>`${h('About this trial')}<p>All the fans are made up. Your profile, messages and photos stay on this device, and nothing gets sent.</p><p class="s">See the app as someone aged</p><div class="chips">${['13','16','18'].map(g=>`<button type="button" data-a="as" data-v="${g}" aria-pressed="${S.g===g}">${gl(g)}</button>`).join('')}</div><p class="s">Switching starts a new example club. You keep your profile, toploader and cards.</p>${btn('sheet','Delete everything and start over','wipe')}${shut()}`,
wipe:()=>`${h('Delete everything?')}<p>Your profile, toploader, cards, photos and messages are deleted from this device. This can’t be undone.</p>${two(btn('close','Cancel','','line2'),btn('reset','Delete everything','','main'))}`};
const quote=t=>{const[a,id,i]=t.split(':');return a==='q'?who(id).ans:a==='p'?who(id).pr[i][1]:''};

/* ---------- Drawing the screen ---------- */
const slots={}; // extra blocks that features add at the end of a screen
// a feature with broken saved data must never lock someone out
function screen(){try{return SCR[S.scr]()}catch(e){if(!S.scr.startsWith('x-'))throw e;console.error(e);S.scr='club';toast('That page didn’t open. Try again.');return SCR.club()}}
// feature blocks go where the screen says <!--slot-->, otherwise at the end
const SLOTHEAD={club:'<h2 class="slothead">More in your club</h2>',play:'<div class="ques"><h2>Just for fun</h2><p class="s">No cards to win here.</p></div>'};
function fill(body){const x=(slots[S.scr]||[]).map(f=>{try{return f()||''}catch(e){console.error(e);return ''}}).join(''),add=x&&(SLOTHEAD[S.scr]||'')+x;return body.includes('<!--slot-->')?body.replace('<!--slot-->',()=>add):body+add}
const TABS=[['club','Club'],['disc','Discover'],['chats','Chats'],['cards','Cards'],['me','You']];
function render(){
  if(swipe||move){pend=true;return}
  const key=[S.scr,S.step,S.talk,S.seg,S.fan,S.play?.i,S.play?.end,S.pk?.g,S.pk?.a].join('|'),same=key===lastKey,a=document.activeElement,b=$('scr'),y=b.scrollTop;
  const q=!a||a===document.body||a.closest('dialog')?'':a.id?'#'+CSS.escape(a.id):a.dataset.st!==undefined?`[data-st="${a.dataset.st}"]`:a.dataset.a?`[data-a="${a.dataset.a}"][data-v="${CSS.escape(a.dataset.v||'')}"]`:'';
  const[body0,foot='']=screen(),body=fill(body0);b.className='scr '+S.scr;b.innerHTML=body;paint(b);
  if(foot!==lastFoot||!same){$('foot').innerHTML=foot;$('foot').hidden=!foot;lastFoot=foot;if(S.scr==='talk')$('f-draft').value=S.f.draft||''}
  const on=TABS.some(t=>t[0]===S.scr)||S.scr==='fan'||S.scr==='play'||S.scr.startsWith('x-'),u=k=>Object.keys(S.un).some(x=>S.un[x]&&x[0]===k),n={club:u('c')||S.club?.req.some(ok),disc:u('r'),chats:u('p'),me:S.gifts.length};
  $('nav').hidden=!on;$('nav').innerHTML=on?TABS.map(([v,t])=>`<button type="button" data-a="go" data-v="${v}" ${S.scr===v||(v==='club'&&S.scr==='play')?'aria-current="page"':''}>${t}${n[v]?'<i class="dot" title="New"></i>':''}</button>`).join(''):'';
  b.scrollTop=S.scr==='talk'?1e6:same?y:0;
  if(lastKey){const e=same&&q?document.querySelector('#app '+q):null;if(e){if(e!==document.activeElement)e.focus({preventScroll:true})}else if(!same)b.querySelector('h1')?.focus({preventScroll:true})}
  lastKey=key;keep();
}
function pop(v){sheet=v;const i=v.indexOf(':'),d=$('dlg');d.innerHTML=(i<0?SHEET[v]():SHEET[v.slice(0,i)](v.slice(i+1)));paint(d);if(!d.open)d.showModal();if(!d.contains(document.activeElement)||document.activeElement===d)d.querySelector('h2').focus();else d.scrollTop=0}
const close=()=>{if($('dlg').open)$('dlg').close();sheet=null;S.err=''};
function keep(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch{toast('This device is full, so the app can’t save right now.')}}
// Something changed in the background: don't redraw a field someone is typing in
const soft=()=>{const a=document.activeElement;if(S.scr!=='talk'&&a?.matches('#scr input,#scr textarea,#scr select'))keep();else render()};
function toast(t){$('toast').textContent=t;clearTimeout(toastT);toastT=setTimeout(()=>$('toast').textContent='',3500)}
function later(ms,fn){const e=epoch;setTimeout(()=>{if(e===epoch)fn()},ms)}

/* ---------- What the example fans do ---------- */
const script=k=>k[0]==='p'?who(k.slice(2)).re.map(t=>[k.slice(2),t]):k==='c'?TALK[pg()].next:TALK[pg()].rnext;
function reply(k){const n=script(k).slice(S.ix[k]||0).findIndex(([u])=>ok(u)&&(k!=='c'||inClub(u)));if(n<0||typing[k])return;const i=(S.ix[k]||0)+n,[u,t,hide]=script(k)[i];typing[k]=u;later(500,soft);
  later(1900,()=>{delete typing[k];if(!S.ms[k]||!ok(u))return soft();S.ix[k]=i+1;S.ms[k].push({u,t,h:hide});if(S.scr!=='talk'||S.talk!==k){S.un[k]=true;toast(hide?'A message was hidden':`${who(u).nick}: ${t}`)}soft()})}
function say(k,m){(S.ms[k]=S.ms[k]||[]).push({u:'me',...m});reply(k)}
function befriend(id,hi){const k='p:'+id;S.fr[id]='friend';S.ms[k]=S.ms[k]||[];if(hi&&!S.ms[k].length&&who(id).re.length){S.ms[k].push({u:id,t:who(id).re[0]});S.ix[k]=1;S.un[k]=true}}
function ask(id){S.fr[id]='sent';wait(id)}
function wait(id){later(teen()?1800:1100,()=>{const x=who(id);if(S.fr[id]!=='sent'||x.wait)return;befriend(id,true);if(!teen()&&S.scr==='disc'&&!sheet&&!swipe){render();pop('match:'+id)}else{toast(teen()?`${x.nick} added you too`:`${x.nick} wants to talk too`);soft()}})}
function gift(id){if(GIFT[id]&&![...S.gifts,...S.look.st].some(g=>g.by===who(id).nick))S.gifts.push({k:GIFT[id],by:who(id).nick})}
function seed(own){const c=CREW[pg()];S.club={name:'Glow',code:'GLOW-48',own,mem:c.slice(0,3),req:own?[c[3]]:[],no:[]};S.ms.c=TALK[pg()].start.map(([u,t])=>({u,t}));S.un.c=true;S.on={['q:'+c[0]]:['cherry','star'],['q:'+c[2]]:['fly'],[`p:${c[0]}:1`]:['daisy']};gift(c[0]);gift(c[1])}
function joinIn(id){S.club.mem.push(id);(S.ms.c=S.ms.c||[]).push({u:id,t:'Hi everyone! Thanks for letting me in'});S.un.c=true;gift(id)}
function arrive(){if(!S.club?.own||S.club.req.length)return;const x=CREW[pg()].find(id=>ok(id)&&!inClub(id)&&!S.club.no.includes(id));if(x)later(2600,()=>{if(!S.club||S.club.req.includes(x)||inClub(x))return;S.club.req.push(x);toast(who(x).nick+' wants to join your club');soft()})}
function lateJoin(){const x=CREW[pg()][3];if(S.club&&!S.club.own&&!inClub(x)&&ok(x))later(5000,()=>{if(!S.club||inClub(x)||!ok(x))return;joinIn(x);toast(`${who(x).nick} joined, through ${who(VIA[x]).nick}`);soft()})}
function block(id){if(!S.bl.includes(id))S.bl.push(id);const k='p:'+id;delete S.ms[k];delete S.un[k];delete S.fr[id];delete S.sw[id];if(S.club){S.club.mem=S.club.mem.filter(x=>x!==id);S.club.req=S.club.req.filter(x=>x!==id)}
  if(S.scr==='talk'&&S.talk===k){S.scr='chats';S.talk=''}if(S.scr==='fan'&&S.fan===id)S.scr=S.back[0]==='talk'&&S.back[1]===k?'chats':S.back[0],S.talk=S.scr==='talk'?S.back[1]:''}
function quiet(){epoch++;delete S.fx.vote;delete S.fx.wishlist;typing={};Object.assign(S,{club:null,ms:{},ix:{},un:{},fr:{},sw:{},last:'',bl:[],on:{},talk:'',ans:'',err:'',seg:'swipe',gifts:[],play:null,played:false})}

/* ---------- Decorating ---------- */
const mark=()=>{hist.push(JSON.stringify([S.look,S.gifts]));if(hist.length>40)hist.shift()};
function put(o){if(S.look.st.length>=40)return toast('That’s 40 stickers. Peel one off first.');mark();S.look.st.push({x:50,y:46,z:28,r:0,...o});sel=S.look.st.length-1}

/* ---------- Buttons ---------- */
const A={
go(v){S.scr=v;S.err='';S.talk='';sel=-1},
sheet(v){S.err='';if(v.startsWith('rep:'))Object.assign(S.f,{why:null,more:'',alsob:true});if(v==='code')S.f.fcode='';pop(v);return 1},
close(){close()},
back(){[S.scr,S.talk]=S.back},
fan(v){if(S.scr!=='fan')S.back=[S.scr,S.talk];S.fan=v;S.scr='fan'},
age(){const{d,m,y}=S.f,b=new Date(+y,m-1,+d);if(!d||!m||!y)return void(S.err='Choose a day, month and year.');if(b.getDate()!==+d)return void(S.err='This date doesn’t exist.');
  const n=new Date();let a=n.getFullYear()-y;if(n<new Date(n.getFullYear(),m-1,+d))a--;for(const k of ['d','m','y'])delete S.f[k];S.err='';if(a<13)S.scr='young';else{S.g=a<16?'13':a<18?'16':'18';S.scr=a<16?'parent':'verify'}},
build(){let o={};try{o=JSON.parse(localStorage.getItem('lightstick-lokaal'))?.fans?.[0]||{}}catch{} // profile from the first version of the app
  const arr=x=>Array.isArray(x)?x.map(String):[];S.scr='build';S.step=1;S.f={nick:String(o.nick||'').slice(0,20),bias:String(o.bias||'').slice(0,30),groups:arr(o.groups),likes:[]};if(!S.have.length)S.have=arr(o.have);if(!S.want.length)S.want=arr(o.want)},
grp(v){const g=S.f.groups;S.f.groups=g.includes(v)?g.filter(x=>x!==v):[...g,v];S.err=''},
like(v){const g=S.f.likes;S.f.likes=g.includes(v)?g.filter(x=>x!==v):[...g,v]},
prev(){S.err='';if(S.step>1)S.step--;else S.scr='me'},
next(){const f=S.f;if(S.step===1&&!(f.nick||'').trim())return void(S.err='Enter a nickname.');if(S.step===2&&!f.groups.length)return void(S.err='Pick at least one group.');S.err='';if(S.step<3)return void S.step++;
  const isNew=!S.me;S.me={nick:f.nick.trim(),groups:f.groups,bias:(f.bias||'').trim(),likes:f.likes,prov:f.prov||'',pr:PROMPTS.map((q,i)=>[q,(f['p'+i]||'').trim()]).filter(x=>x[1])};S.step=1;S.f={};
  if(isNew){S.first=true;S.scr='deco';S.look={art:'sky',sig:S.me.nick.toLowerCase().slice(0,10),st:[s('heart',17,18,28,-12),s('spark',85,90,24,8)]};hist=[]}else{S.look.sig=S.me.nick.toLowerCase().slice(0,10);S.scr='me'}},
edit(){const m=S.me;S.f={nick:m.nick,groups:[...m.groups],bias:m.bias,likes:[...m.likes],prov:m.prov};PROMPTS.forEach((q,i)=>S.f['p'+i]=m.pr.find(x=>x[0]===q)?.[1]||'');S.step=1;S.scr='build'},
deco(){S.scr='deco';sel=-1;hist=[];S.tray='stickers'},decoOk(){sel=-1;if(S.first){S.first=false;S.scr=S.club?'me':'start'}else S.scr=S.ret||'me';S.ret=''},
tray(v){S.tray=v},add(v){put({k:v,z:SETS.Tape.includes(v)?52:28,r:SETS.Tape.includes(v)?-6:0})},sleeve(v){mark();S.look.fr=v},copy(){const o=S.look.st[sel];put({...o,by:undefined,x:Math.min(96,o.x+9),y:Math.min(96,o.y+7)})},tg(v){S.tg=v;if(sheet){choice=SETS[v][0];pop(sheet);return 1}},gift(i){const g=S.gifts[i],n=S.look.st.length;put({z:34,...g});if(S.look.st.length>n)S.gifts=S.gifts.filter(x=>x!==g)},
lc(v){S.lc=v},art(v){mark();S.look.art=v},unsel(){sel=-1},
front(){mark();const[o]=S.look.st.splice(sel,1);S.look.st.push(o);sel=S.look.st.length-1},
peel(){mark();const[o]=S.look.st.splice(sel,1);if(o.by)S.gifts.push({k:o.k,by:o.by});sel=-1},
undo(){if(hist.length)[S.look,S.gifts]=JSON.parse(hist.pop());sel=-1},
fill(v){const i=v.indexOf(':');S.f[v.slice(0,i)]=v.slice(i+1);S.err='';if(sheet){pop(sheet);return 1}},
edans(){S.f.ans=S.ans;S.ans=''},
admit(v){S.club.req=S.club.req.filter(x=>x!==v);joinIn(v);close();toast(who(v).nick+' is in your club');arrive()},
refuse(v){S.club.req=S.club.req.filter(x=>x!==v);S.club.no.push(v);close();arrive()},
talk(v){close();S.scr='talk';S.talk=v;S.ms[v]=S.ms[v]||[];S.un[v]=false;S.f.draft=''},
leave(){const t=S.talk[0];S.scr=t==='c'?'club':t==='r'?'disc':'chats';if(t==='r')S.seg='rooms';S.talk=''},
room(v){const k='r:'+v;if(!S.ms[k])S.ms[k]=TALK[pg()].room.map(([u,t])=>({u,t}));A.talk(k)},
seg(v){S.seg=v},cm(v){S.cm=v},clist(){S.scr='pick';S.pk=null},pg(v){S.pk={g:v,a:''}},pa(v){S.pk={g:S.pk.g,a:v}},pback(){if(S.pk?.a)S.pk={g:S.pk.g,a:''};else if(S.pk)S.pk=null;else S.scr='cards'},pdone(){S.scr='cards';S.pk=null},
addc(v){if(![...S.have,...S.want].some(x=>norm(x)===norm(v)))S[S.cm].push(v);else toast('This card is already on one of your lists')},
delc(v){for(const k of ['have','want'])S[k]=S[k].filter(x=>x!==v);dropPhoto(cardId(v));S.pics=(S.pics||[]).filter(x=>x!==cardId(v));close()},
trade(v){const x=who(v),d=deals().find(d=>d.x.id===v),t=d.get.length?`do you still have ${d.get[0]}? I’d love to trade`:`I have ${d.give[0]}. Want to trade?`;
  if(isFriend(v)){A.talk('p:'+v);S.f.draft=t[0].toUpperCase()+t.slice(1)}else if(inClub(v)){A.talk('c');S.f.draft=`${x.nick}, ${t}`}else{ask(v);toast(x.nick+' gets your request')}},
ask(v){ask(v);toast(who(v).nick+' gets your request')},
yep(v){S.sw[v]='yes';S.last=v;ask(v);if(who(v).wait)toast(who(v).nick+' gets your request')},
nope(v){S.sw[v]='no';S.last=v},undoSw(v){delete S.sw[v];delete S.fr[v];S.last=''},
again(){for(const k in S.sw)if(S.sw[k]==='no')delete S.sw[k];S.last='';if(!deck().length)toast('You’re already in touch with everyone')},
stick(v){S.f.note='';S.tg=Object.keys(SETS).find(k=>SETS[k].includes(choice));pop('stick:'+v);return 1},
pick(v){choice=v;$('dlg').querySelectorAll('[data-a=pick]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===v));return 1},
put(t){const[a,id]=t.split(':'),n=(S.f.note||'').trim();if(n&&risky(n)&&!isFriend(id)){toast('');S.f.note='';S.err='';close();toast('That looked like personal details, so it wasn’t sent');return}close();
  if(a==='m')return void say(S.talk,{k:choice});if(a==='t')return void toast(`${who(id).nick} got your sticker`);
  (S.on[t]=S.on[t]||[]).push(choice);live=t;if(n)say(isFriend(id)?'p:'+id:'c',{t:n,re:quote(t)});
  if(S.scr==='disc'){A.yep(id);toast(`${who(id).nick} gets your sticker`)}else toast(n?'Added, and your message is in the chat':'Sticker added')},
force(){close();send()},
block(v){close();block(v);toast(who(v).nick+' is blocked')},unblock(v){S.bl=S.bl.filter(x=>x!==v);pop('blocked')},
as(v){if(S.g===v)return 1;close();const had=!!S.club;quiet();S.look.st=S.look.st.filter(o=>!o.by);S.g=v;if(had)seed(true);S.scr=had?'club':S.scr;toast(`You’re now seeing the app as ${gl(v)}`)},
reset(){close();epoch++;typing={};sel=-1;hist=[];try{for(const k of Object.keys(localStorage))if(k.startsWith('lightstick-'))localStorage.removeItem(k)}catch{}(S.pics||[]).forEach(dropPhoto);dropPhoto('own');S=fresh()}};
function send(){const t=(S.f.draft||'').trim();if(!t)return;S.f.draft='';$('f-draft').value='';say(S.talk,{t});render();$('f-draft').focus()}

/* ---------- Forms ---------- */
const F={
send(){const t=S.f.draft||'';if(risky(t))pop(teen()&&S.talk[0]==='r'?'stop':'sure');else send()},
addg(){const v=(S.f.other||'').trim();if(v&&!S.f.groups.some(g=>norm(g)===norm(v)))S.f.groups=[...S.f.groups,GROUPS.find(g=>norm(g)===norm(v))||v];S.f.other='';S.err='';render()},
word(){const t=(S.f.word||'').trim();if(!t)return;S.f.word='';put({k:'word',t,c:S.lc,z:17});render()},
join(){if(norm(S.f.ccode||'')!=='glow 48'){S.err='This code doesn’t exist in the trial. Use the example code.';return render()}S.err='';seed(false);S.scr='club';render();lateJoin()},
make(){const n=(S.f.cname||'').trim();if(!n)return $('f-cname').focus();S.club={name:n,code:(norm(n).replace(/\W/g,'').slice(0,6).toUpperCase()||'CLUB')+'-52',own:true,mem:[],req:[],no:[]};S.ms.c=[];S.scr='club';render();pop('invite');arrive()},
ans(){const t=(S.f.ans||'').trim();if(!t)return;S.ans=t;S.f.ans='';render()},
card(){const v=(S.f.card||'').trim();if(!v)return;A.addc(v);S.f.card='';render();$('f-card').focus()},
code(){const v=norm(S.f.fcode||''),x=P.find(x=>x.g==='t'&&norm(x.code)===v);if(!x||!ok(x.id)){S.err='We don’t know this code. Ask your friend to show it again.';return pop('code')}close();if(!isFriend(x.id)){ask(x.id);toast(x.nick+' gets a message')}S.scr='chats';render()},
rep(){const id=sheet.split(':')[1];if(S.f.why==null){S.err='Choose what happened.';return pop(sheet)}S.err='';if(S.f.alsob!==false)block(id);render();pop('done')}};

/* ---------- Taps, typing, dragging ---------- */
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b){if(!A[b.dataset.a](b.dataset.v)){render();live=''}}else if(e.target===$('dlg'))close();else if(sel>=0&&e.target.closest('.stage')&&!e.target.closest('.st')){sel=-1;render()}});
document.addEventListener('submit',e=>{e.preventDefault();F[e.target.dataset.s]?.()});
$('dlg').addEventListener('close',()=>{sheet=null;S.err='';later(200,bonus)});
document.addEventListener('input',e=>{const t=e.target,d=t.dataset;if(d.f){S.f[d.f]=t.value;keep()}else if('r' in d)S.f.why=+d.r;else if('b' in d)S.f.alsob=t.checked;else if(sel>=0&&(t.id==='r-z'||t.id==='r-r')){const o=S.look.st[sel];o[t.id[2]]=+t.value;document.querySelector(`.edit [data-st="${sel}"]`).style.cssText=place(o)}});
document.addEventListener('change',async e=>{const t=e.target;if(t.type==='range')return keep();if(t.type!=='file'||!t.files[0])return;const own=t.id==='own',k=own?'own':cardId(t.dataset.c);
  try{await savePhoto(k,t.files[0])}catch(x){return toast(x?.name==='QuotaExceededError'?'There’s no room for more photos on this device.':'This photo can’t be opened. Try another one.')}
  if(own){mark();S.look.art='own'}else{S.pics=[...new Set([...(S.pics||[]),k])];if(sheet)pop(sheet)}render()});
document.addEventListener('pointerdown',e=>{if(!e.isPrimary)return;if(e.target.type==='range')return mark();
  const b=e.target.closest('.edit .st');if(b){const i=+b.dataset.st,o=S.look.st[i];move={b,o,i,r:b.parentElement.getBoundingClientRect(),id:e.pointerId,x:e.clientX,y:e.clientY,ox:o.x,oy:o.y,far:false};try{b.setPointerCapture(e.pointerId)}catch{}return}
  const c=e.target.closest('#topc');if(c&&e.button===0)swipe={c,x:e.clientX,dx:0,id:e.pointerId}});
document.addEventListener('pointermove',e=>{
  if(move&&e.pointerId===move.id){const dx=e.clientX-move.x,dy=e.clientY-move.y,{o,b,r}=move;if(!move.far){if(Math.hypot(dx,dy)<4)return;move.far=true;mark()}o.x=Math.max(0,Math.min(100,move.ox+dx/r.width*100));o.y=Math.max(-2,Math.min(100,move.oy+dy/r.height*100));b.style.left=o.x+'%';b.style.top=o.y+'%'}
  if(swipe&&e.pointerId===swipe.id){const c=swipe.c,dx=swipe.dx=e.clientX-swipe.x;if(Math.abs(dx)>6)try{c.setPointerCapture(swipe.id)}catch{}c.style.transition='none';c.style.transform=`translateX(${dx}px) rotate(${dx/18}deg)`;c.style.setProperty('--y',Math.max(0,Math.min(1,dx/80)));c.style.setProperty('--n',Math.max(0,Math.min(1,-dx/80)))}});
function up(e){if(move&&e.pointerId===move.id){sel=move.i;move=null;pend=false;render()}
  if(swipe&&e.pointerId===swipe.id){const{c,dx}=swipe,id=deck()[0]?.id;swipe=null;if(e.type==='pointerup'&&Math.abs(dx)>80&&id){A[dx>0?'yep':'nope'](id);pend=false;render()}else{c.style.transition='';c.style.transform='';c.style.setProperty('--y',0);c.style.setProperty('--n',0);if(pend){pend=false;render()}}}}
document.addEventListener('pointerup',up);document.addEventListener('pointercancel',up);
document.addEventListener('keydown',e=>{const b=e.target.closest?.('.edit .st');if(!b)return;const i=+b.dataset.st,o=S.look.st[i],d={ArrowLeft:[-2,0],ArrowRight:[2,0],ArrowUp:[0,-2],ArrowDown:[0,2]}[e.key];
  if(d){mark();o.x=Math.max(0,Math.min(100,o.x+d[0]));o.y=Math.max(-2,Math.min(100,o.y+d[1]));sel=i}else if(e.key==='Enter'||e.key===' ')sel=i;else if(e.key==='Delete'||e.key==='Backspace'){sel=i;A.peel()}else return;e.preventDefault();render()});

/* ---------- Playing together: games, the club challenge and collectible cards ---------- */
const {GAMES,CHOICES,SONGS}=Play,NEED=7,TURNS=12,SNOW=10,GRAND=11;
const today=()=>Math.floor((Date.now()-new Date().getTimezoneOffset()*6e4)/864e5)+S.day,left=()=>Object.keys(GAMES).filter(g=>S.won[g]!==today());
const shuf=a=>a.map(x=>[Math.random(),x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]),cnt=i=>S.col[i]||0,tell=t=>$('live').textContent=t;
const hash=t=>[...t].reduce((a,c)=>(a*31+c.charCodeAt(0))>>>0,7),dbl=id=>[1,3,7].map(k=>(hash(id)*k+k)%10); // the doubles an example fan has
const tasks=()=>[['Put a snowflake on your toploader',S.look.st.some(o=>o.k==='snow'),'snow'],['Answer the question of the day',!!S.ans,'ans'],['Play a game with someone in your club',S.played,'']];
const mine=()=>`<span class="th">${tl({...S.look,sig:''})}</span>`,faces=(...a)=>`<span class="faces">${a.join('')}</span>`;

// You always get a card you don't have more often than a double
function draw10(){const p=[];for(let i=0;i<10;i++)p.push(...Array(cnt(i)?1:3).fill(i));return p[Math.floor(Math.random()*p.length)]}
function award(i){S.col[i]=cnt(i)+1;pop('got:'+i)}
function bonus(){if(!S.col[GRAND]&&CARDS.every((_,i)=>i===GRAND||S.col[i])&&!sheet){award(GRAND);render()}}

Object.assign(SCR,{
play:()=>{const T=tasks(),n=T.filter(t=>t[1]).length,l=left().length,c=crew();return [`${head('Play',btn('go','Back','club'))}
<div class="prize">${cc(SNOW)}<div><p class="s">This week’s club challenge</p><h2>First snow</h2><p>Do all three and this card is yours.</p></div></div>
${T.map(([t,ok,d])=>`<div class="item top"><div><b>${t}</b><span class="s">${ok?(c.length?'You and your club did this':'You did this'):c.length?`${esc(list(c.map(x=>x.nick)))} did this. Your turn!`:'Your turn!'}</span></div>${ok?'<span class="ok">Done</span>':d?btn('doit','Do it',d):''}</div>`).join('')}
${n<3?'':S.chal?'<p class="s sec">You finished this week’s challenge. In the real app there’s a new one every week.</p>':`<div class="sec">${btn('chal','Get your card','','main wide')}</div>`}
<div class="ques"><h2>Games that win cards</h2><p class="s">${l?`Your first win in each game gets you a card. ${l} to win today.`:'You won all of today’s cards. There are new ones tomorrow.'}</p></div>
${Object.entries(GAMES).map(([g,[t,d]])=>`<button type="button" class="item top" data-a="sheet" data-v="mate:${g}"><div><b class="xl">${t}</b><span class="s">${d}</span></div><span class="txt">Play</span></button>`).join('')}
<div class="sec">${btn('mycards',`See your collection, ${own().length} of ${CARDS.length}`)}${l<3?btn('tomorrow','Pretend it’s tomorrow (trial)'):''}</div>`]},
game:()=>{const p=S.play,x=who(p.m),nm=esc(x.nick),h1=head(GAMES[p.g][0],btn('quit',p.end?'Close':'Stop'));
  if(p.end){const w=p.win&&S.won[p.g]!==today(),m=`<div class="two">${btn('gchat','Message '+nm,'','line2')}${w?btn('claim','Get your card','','main'):btn('game','Play again',p.g+':'+p.m,'main')}</div>`;return [`${h1}<div class="stage duo">${tl(S.look)}${tl(x)}</div>${RESULT[p.g](p,x,nm)}`,m]}
  if(p.g==='pairs')return [`${h1}<p class="turn"><b>${p.turn==='me'?'Your turn':nm+'’s turn'}</b><span class="s">Turn ${p.n+(p.open.length<2)} of ${TURNS}, ${p.done.length/2} of 6 pairs</span></p><div class="pairs">${p.d.map((c,i)=>{const up=p.open.includes(i)||p.done.includes(i);return `<button type="button" data-a="turn" data-v="${i}" class="${up?'up':''} ${p.last===i?'new':''} ${p.done.includes(i)?'done':''}" aria-label="Card ${i+1}, ${up?CARDS[c][0]:'face down'}">${up?cc(c):'<span class="bk"></span>'}</button>`}).join('')}</div>`];
  const q=p.q[p.i],me=p.me[p.i],fr=p.fr[p.i],O=p.g==='brain'?q:q.o;
  return [`${h1}<p class="s">${p.i+1} of ${p.q.length}, with ${nm}${p.g==='songs'?`. ${pts(p)} ${pts(p)===1?'point':'points'} together`:''}</p>${p.g==='songs'?`<p class="emo" role="img" aria-label="Emoji clue">${q.e}</p>`:'<h2 class="which">Which one?</h2>'}
<div class="ch">${O.map((t,j)=>{const good=p.g==='songs'&&p.show&&t===q.t;return `<button type="button" data-a="choose" data-v="${j}" aria-pressed="${me===j}" class="${good?'good':''}"><span>${esc(t)}${good?`<i>${esc(q.by)}</i>`:''}</span>${faces(me===j?mine():'',p.show&&fr===j?thumb(x):'')}</button>`}).join('')}</div>`,
  p.show?`<p class="say">${p.g==='brain'?(me===fr?'Same!':`${nm} picks something else.`):O[me]===q.t?(O[fr]===q.t?'You both got it!':'You got it!'):O[fr]===q.t?nm+' got it!':'Nobody got it this time.'}</p>${btn('gnext',p.i+1<p.q.length?'Next':'See how you did','','main wide')}`:'']}});

const pts=p=>p.q.reduce((n,q,i)=>n+(p.me[i]===undefined||(i===p.i&&!p.show)?0:(q.o[p.me[i]]===q.t)+(q.o[p.fr[i]]===q.t)),0),same=p=>p.q.filter((q,i)=>p.me[i]===p.fr[i]).map((q)=>q[p.me[p.q.indexOf(q)]]);
const RESULT={
brain:(p,x,nm)=>{const a=same(p);return `<div class="nm"><h2>${a.length} of ${p.q.length} the same</h2><p class="lead">${a.length>4?`You and ${nm} share a brain.`:a.length>1?`You and ${nm} have a few things in common.`:`Opposites! You and ${nm} have plenty to talk about.`}</p></div>${a.length?`<div class="pr"><span class="s">You both picked</span><h2>${a.map(esc).join('<br>')}</h2></div>`:''}`},
songs:(p,x,nm)=>`<div class="nm"><h2>${pts(p)} of 10 points</h2><p class="lead">${p.win?`Well done, you and ${nm}!`:`So close! You need ${NEED} together.`}</p></div>${p.q.map((q,i)=>`<div class="item"><span class="em">${q.e}</span><div><b>${esc(q.t)}</b><span class="s">${esc(q.by)}</span></div>${faces(q.o[p.me[i]]===q.t?mine():'',q.o[p.fr[i]]===q.t?thumb(x):'')}</div>`).join('')}`,
pairs:(p,x,nm)=>`<div class="nm"><h2>${p.win?`All pairs in ${p.n} turns`:`${p.done.length/2} of 6 pairs`}</h2><p class="lead">${p.win?`You and ${nm} make a good team.`:`So close! You had ${TURNS} turns together.`}</p></div>`};
const LINE={brain:p=>{const a=same(p);return a.length?`we both picked “${a[0]}”! Tell me more`:'we didn’t agree on anything, haha. Rematch?'},songs:p=>`we got ${pts(p)} out of 10 on Emoji songs! Which one was hardest?`,pairs:p=>p.win?`we found all the pairs in ${p.n} turns! Again?`:'we almost had all the pairs. Again?'};

const START={
brain:m=>({q:shuf(CHOICES).slice(0,6),fr:[],me:[]}),
songs:m=>{const q=shuf(SONGS).slice(0,5).map(([e,t,by])=>({e,t,by,o:shuf([t,...shuf(SONGS.filter(s=>s[1]!==t)).slice(0,3).map(s=>s[1])])})),ok=shuf([1,1,1,Math.random()<.6,0]);return {q,me:[],fr:q.map((q,i)=>ok[i]?q.o.indexOf(q.t):(q.o.indexOf(q.t)+1+Math.floor(Math.random()*3))%4)}},
pairs:m=>{const c=shuf(CARDS.map((_,i)=>i)).slice(0,6);return {d:shuf([...c,...c]),open:[],done:[],n:0,turn:'me',seen:[],last:-1}}};
// Timers only do something while the same game is still open
const during=(p,ms,fn)=>later(ms,()=>{if(S.play===p&&!p.end)fn()});
function finish(p,win){p.end=true;p.win=win;S.played=true}
function reveal(p,i){p.open.push(i);p.last=i;if(!p.seen.includes(i))p.seen.push(i);tell(CARDS[p.d[i]][0]);if(p.open.length<2)return;const[a,b]=p.open;p.n++;
  const hit=p.d[a]===p.d[b];during(p,hit?700:1300,()=>{if(hit){p.done.push(a,b);tell('A pair!')}p.open=[];p.last=-1;if(p.done.length===12)finish(p,true);else if(p.n>=TURNS)finish(p,false);else{p.turn=p.turn==='me'?'fr':'me';if(p.turn==='fr')friendTurn(p);else tell('Your turn')}render()})}
function friendTurn(p){const free=()=>p.d.map((_,i)=>i).filter(i=>!p.done.includes(i)&&!p.open.includes(i)),any=a=>a[Math.floor(Math.random()*a.length)],sure=Math.random()<.8;
  during(p,900,()=>{const f=free(),k=f.filter(i=>p.seen.includes(i)),pair=k.find(i=>k.some(j=>j!==i&&p.d[j]===p.d[i])),fresh=f.filter(i=>!p.seen.includes(i));const a=sure&&pair!==undefined?pair:any(fresh.length?fresh:f);const knew=p.seen.filter(i=>i!==a);reveal(p,a);render();
    during(p,900,()=>{const f=free(),m=f.find(i=>p.d[i]===p.d[a]&&knew.includes(i));reveal(p,sure&&m!==undefined?m:any(f.filter(i=>!knew.includes(i)).length?f.filter(i=>!knew.includes(i)):f));render()})})}

function collection(){const n=own().length;return [`${head('Photocards')}${tabs('cm',S.cm,CTABS)}<div class="nm"><h2>Winter set</h2><p>${n===CARDS.length?'You have all 12 cards!':`You have ${n} of ${CARDS.length} cards.`} ${n?'Tap a card to look closer.':'Win your first one in a game with your club.'}</p></div>${n<CARDS.length?btn('go','Play for a card','play','main'):''}
<div class="wall set">${CARDS.map(([t],i)=>btn('sheet',cnt(i)?cc(i,cnt(i)):`<span class="cc gone"><b>${i+1}</b></span>`,'col:'+i,'',`aria-label="${cnt(i)?t+(cnt(i)>1?`, you have ${cnt(i)}`:''):`Card ${i+1}, not in your collection yet`}"`)).join('')}</div><p class="s">You can win cards and swap doubles with your club. Nobody can buy them.</p>`]}
const sure=(i,n)=>i<10&&n>1, spare=()=>own().filter(i=>sure(i,cnt(i)));

Object.assign(SHEET,{
mate:g=>{const c=crew();return c.length?`${h('Who do you want to play with?')}<div class="wall">${c.map(x=>btn('game',`${tl(x)}<span class="n">${esc(x.nick)}</span>`,g+':'+x.id,'',`aria-label="${esc(x.nick)}"`)).join('')}</div>${shut('Cancel','line2 wide')}`:`${h('You need someone to play with')}<p>Invite a friend to your club first.</p>${two(btn('close','Close','','line2'),btn('sheet','Invite','invite','main'))}`},
got:i=>{i=+i;const n=own().length;return `${h(i===GRAND?'You finished the whole set!':'You won a card')}<div class="got"><button type="button" class="flip tilt" data-a="flip" aria-label="Turn the card over"><span class="in">${cc(i)}<span class="bk"></span></span></button><p class="before">Tap the card to turn it over.</p><div class="after"><h2 tabindex="-1">${CARDS[i][0]}</h2><p>${cnt(i)>1?`You already had this one, so now you have ${cnt(i)}. You can swap it with someone in your club.`:`New in your collection! You have ${n} of ${CARDS.length}.`}</p>${two(btn('usec','Use in toploader',i,'line2'),btn('close','Nice','','main'))}</div></div>`},
col:i=>{i=+i;const n=cnt(i),c=crew(),has=c.filter(x=>dbl(x.id).includes(i)),sp=spare();
  if(n){const o=sure(i,n)?c.flatMap(x=>dbl(x.id).filter(k=>!cnt(k)).map(k=>[x,k])).filter(([,k],j,a)=>a.findIndex(y=>y[1]===k)===j).slice(0,3):[];
    return `${h(CARDS[i][0])}<div class="big tilt">${cc(i)}</div><p class="mid">Card ${i+1} of ${CARDS.length}${n>1?`. You have ${n}.`:''}</p>${o.length?`<div class="menu">${o.map(([x,k])=>btn('swap',`Swap one for ${CARDS[k][0]} from ${esc(x.nick)}`,`${i}:${k}:${x.id}`)).join('')}</div>`:sure(i,n)?'<p class="s">Nobody in your club has a double you still need.</p>':''}${two(btn('usec','Use in toploader',i,'line2'),btn('close','Close','','main'))}`}
  return `${h(`Card ${i+1} is still a surprise`)}<p>${i===GRAND?'You get this one when you have all the others.':i===SNOW?'You get this one for finishing the club challenge.':'You can win this one in a game.'}</p>${i<10&&has.length?`<p>${esc(has[0].nick)} has a double. ${sp.length?'':'Get a double yourself and you can swap.'}</p>${sp.length?btn('swap',`Swap your ${CARDS[sp[0]][0]} for it`,`${sp[0]}:${i}:${has[0].id}`,'line2 wide'):''}`:''}${two(btn('close','Close','','line2'),btn('toplay','Go and play','','main'))}`}});

Object.assign(A,{
doit(v){if(v==='snow'){A.deco();S.ret='play';S.tg='Nature'}else{S.scr='club';later(60,()=>{const f=$('f-ans');f?.scrollIntoView({block:'center'});f?.focus({preventScroll:true})})}},
chal(){S.chal=true;award(SNOW)},mycards(){S.cm='set';S.scr='cards'},toplay(){close();S.scr='play'},
tomorrow(){S.day++;toast('It’s a new day. Three more cards to win.')},
game(v){const[g,m]=v.split(':');close();S.play={g,m,i:0,...START[g](m)};S.scr='game'},
quit(){S.play=null;S.scr='play'},
choose(v){const p=S.play,j=+v;if(p.me[p.i]!==undefined)return 1;p.me[p.i]=j;if(p.g==='brain')p.fr[p.i]=hash(p.m+p.q[p.i][0])>>>4&1;
  during(p,700,()=>{p.show=true;render();tell($('foot').querySelector('.say')?.textContent||'')})},
gnext(){const p=S.play;p.show=false;if(++p.i>=p.q.length){p.show=true;p.i--;finish(p,p.g==='brain'||pts(p)>=NEED)}},
turn(v){const p=S.play,i=+v;if(p.turn!=='me'||p.open.length>1||p.open.includes(i)||p.done.includes(i))return 1;reveal(p,i)},
claim(){const g=S.play.g;if(S.won[g]===today())return;S.won[g]=today();award(draw10())},
gchat(){const p=S.play,f=isFriend(p.m),t=LINE[p.g](p);S.play=null;A.talk(f?'p:'+p.m:'c');S.f.draft=f?t[0].toUpperCase()+t.slice(1):`${who(p.m).nick}, ${t}`},
flip(){const g=$('dlg').querySelector('.got');g.classList.add('open');setTimeout(()=>g.querySelector('.after h2')?.focus({preventScroll:true}),350);return 1},
usec(v){mark();S.look.art='c:'+v;close();toast(CARDS[v][0]+' is in your toploader')},
swap(v){const[a,b,id]=v.split(':');if(cnt(a)<2||cnt(b))return 1;S.col[a]--;S.col[b]=1;pop('col:'+b);toast(`${who(id).nick} swapped with you!`)}});
// The shine follows your finger
document.addEventListener('pointermove',e=>{const t=e.target.closest?.('.tilt');if(!t)return;const r=t.getBoundingClientRect(),x=(e.clientX-r.x)/r.width,y=(e.clientY-r.y)/r.height;t.style.setProperty('--x',x.toFixed(3));t.style.setProperty('--y',y.toFixed(3))});

/* ---------- The card list (cards.js): group, album, member ---------- */
const LIST=CardList.map(([g,m,a])=>({g,a:a.split(' / ').map(x=>({n:x.slice(0,-5),y:x.slice(-4)})),m:m.split(', ').map(x=>{const[,n,r]=x.match(/^(.*?)(?: \[(.*)\])?$/);return{n,r:r?r.split(';'):[]}})}));
const onAlbum=(G,i)=>G.m.filter(x=>x.r.every(q=>{const j=G.a.findIndex(a=>a.n===q.slice(1));return q[0]==='<'?i<j:q[0]==='>'?i>j:i!==j})).map(x=>`${x.n}, ${G.g}, ${G.a[i].n}`);
// "Felix, Stray Kids" means any album, so it matches a Felix card from one album too
const loose=(a,b)=>a.split(', ').length===2&&norm(b).startsWith(norm(a)+' '),sameCard=(a,b)=>norm(a)===norm(b)||loose(a,b)||loose(b,a);
const inList=(k,c)=>S[k].some(x=>norm(x)===norm(c)),cardsOf=n=>n===1?'1 card':n+' cards';
SCR.pick=()=>{if(!S[S.cm])S.cm='have';const G=S.pk&&LIST.find(x=>x.g===S.pk.g),i=G?G.a.findIndex(x=>x.n===S.pk.a):-1,to=S.cm==='have'?'To trade':'Looking for',bk=btn('pback','Back'),ft=btn('pdone','Done','','main wide');
  if(!G){const mine=x=>S.me.groups.some(g=>x.g===g||x.g.startsWith(g+' ')),part=(t,l)=>l.length?`<div class="sec"><h2>${t}</h2></div><div class="chips">${l.map(x=>btn('pg',esc(x.g),x.g,'')).join('')}</div>`:'';
    return [`${head('Pick a group',bk)}${part('Your groups',LIST.filter(mine))}${part(LIST.some(mine)?'More groups':'All groups',LIST.filter(x=>!mine(x)))}<p class="s">The list has the normal album cards. Shop gifts, event cards and other versions aren’t in it, but you can type those yourself.</p>`,ft]}
  if(i<0)return [`${head(esc(G.g),bk)}<p class="lead">Which album?</p>${G.a.map((a,j)=>{const c=onAlbum(G,j),n=c.filter(x=>inList(S.cm,x)).length;return `<button type="button" class="item" data-a="pa" data-v="${esc(a.n)}"><div><b>${esc(a.n)}</b><span class="s">${a.y}, ${cardsOf(c.length)}</span></div>${n?`<span class="s">${n} added</span>`:''}</button>`}).reverse().join('')}`,ft];
  const o=S.cm==='have'?'want':'have';return [`${head(esc(G.a[i].n),bk)}<p class="lead">${S.cm==='have'?'Tap the cards you want to trade.':'Tap the cards you’re looking for.'}</p><div class="wall">${onAlbum(G,i).map(c=>{const on=inList(S.cm,c),ot=inList(o,c);return btn('tgl',`${tl({art:cardArt0(c),st:[]})}<span class="n">${esc(c.split(', ')[0])}${on||ot?`<span class="s">${on?to:o==='have'?'To trade':'Looking for'}</span>`:''}</span>`,c,on?'on':'',`aria-pressed="${on}"`)}).join('')}</div>`,ft]};
Object.assign(A,{tgl(v){const o=S.cm==='have'?'want':'have';if(inList(o,v))return toast(`This card is on your ${o==='have'?'To trade':'Looking for'} list`);if(!inList(S.cm,v))S[S.cm].push(v);else if(S.pics?.includes(cardId(v))){pop('card:'+S[S.cm].find(x=>norm(x)===norm(v)));return 1}else S[S.cm]=S[S.cm].filter(x=>norm(x)!==norm(v))}});


/* ---------- Features: each f-*.js file adds itself here ---------- */
const App={get S(){return S},A,F,SCR,SHEET,P,CARDS,LIST,GROUPS,PICS,SETS,STK,
$,esc,list,low,norm,btn,chip,head,tabs,thumb,tl,cc,pic,paint,render,soft,keep,toast,later,pop,close,who,crew,friends,msgs,say,teen,ok,isFriend,inClub,award,own,mark,put,onAlbum,cardsOf,sameCard,cardArt0,
slot(scr,fn){(slots[scr]=slots[scr]||[]).push(fn)},store(k,d){let o=S.fx[k];if(!o||typeof o!=='object'||Array.isArray(o)!==Array.isArray(d))o=S.fx[k]=d;for(const i in d)if(o[i]==null||typeof o[i]!==typeof d[i]&&d[i]!==null)o[i]=d[i];return o}};
for(const f of window.Features||[])try{f(App)}catch(e){console.error(e)}

/* ---------- Start ---------- */
try{const d=JSON.parse(localStorage.getItem(KEY));if(d&&SCR[d.scr])S={...fresh(),...d,play:null,cm:d.col?d.cm:'set'};if(S.scr==='game')S.scr='play'}catch(e){console.error(e)}
if(!S.club&&['club','disc','chats','cards','me','fan','talk','play','pick'].includes(S.scr)||!S.club&&S.scr.startsWith('x-'))S.scr=S.me?'start':'welcome';
render();for(const id in S.fr)if(S.fr[id]==='sent')wait(id);arrive();lateJoin();
Promise.all(['84px "Bagel Fat One"','700 26px Gaegu'].map(f=>document.fonts?.load(f))).then(()=>soft(),()=>{});
if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(console.error);
}
