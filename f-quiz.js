(window.Features=window.Features||[]).push(App=>{const{A,SCR,esc,btn,head,tl,thumb}=App;
// key: [name, art, sticker, line]
const R=[['Leader','ocean','star','You keep the group chat moving and notice when someone goes quiet.'],
['Main vocal','sky:1','heart','You hum all day and everyone asks you to start the song.'],
['Main dancer','holo','spark','You learn the chorus moves first and teach the rest.'],
['Rapper','cd','fly','Quick with words. Your comebacks land every time.'],
['Mood maker','bokeh','daisy','You can turn any quiet room into a laughing one.'],
['Maknae','sky:2','cherry','The youngest energy: curious, cheeky and hard to say no to.']];
// each answer: [text, role index]
const Q=[['Your club wants to meet online. You…',[['Pick a time and remind everyone',0],['Make sure there’s a playlist',1],['Bring a silly game',4],['Ask if you can stay ten more minutes',5]]],
['A new dance practice video drops. You…',[['Learn it before dinner',2],['Sing along instead',1],['Memorise the rap part',3],['Copy it badly on purpose',4]]],
['A friend had a bad day. You…',[['Listen and help make a plan',0],['Send them a song',1],['Make them laugh',4],['Send a very cute sticker',5]]],
['Your favourite part of a concert',[['The dance break',2],['The high note',1],['The rap verse',3],['The talk in between songs',4]]],
['In a group project you are the one who',[['Splits up the work',0],['Has the sharpest one-liners',3],['Shows rather than explains',2],['Gets helped by everyone, happily',5]]],
['Pick a free afternoon',[['Practising a routine',2],['Writing in your notes app',3],['Planning something for your friends',0],['Snacks, naps and videos',5]]]];
const st=()=>{const q=App.store('quiz',{a:[]});if(!Array.isArray(q.a)||q.a.length>Q.length||!q.a.every((n,i)=>Number.isInteger(n)&&Q[i][1][n]))q.a=[];return q};
// most picks wins; on a tie the role picked latest wins
const result=a=>{const p=a.map((n,i)=>Q[i][1][n][1]),c=r=>p.filter(x=>x===r).length;return [...p].reverse().reduce((b,r)=>c(r)>c(b)?r:b,p[p.length-1])};
const hash=id=>{let h=7;for(const c of String(id))h=(h*31+c.charCodeAt(0))>>>0;return h%R.length};
const mine=()=>{const a=st().a;return a.length===Q.length?result(a):-1};
App.slot('play',()=>{const r=mine(),n=st().a.length;return `<button type="button" class="item top quiz-entry" data-a="go" data-v="x-quiz"><div><b>${r<0?'What’s your role?':`Your role: ${R[r][0].toLowerCase()}`}</b><span class="s">${r<0?(n?`Question ${n+1} of ${Q.length}`:'Six quick questions'):'See your club’s roles'}</span></div><span class="txt">${r<0?(n?'Continue':'Start'):'View'}</span></button>`});
const club=r=>{const c=App.crew();return `<h2 class="quiz-h">Your club’s roles</h2>${c.length?c.map(x=>{const i=hash(x.id);return `<div class="item">${thumb(x,1)}<div><b>${esc(x.nick)}</b><span class="s">${R[i][0]}${i===r?', same as you':''}</span></div></div>`}).join(''):'<p class="s">No one in your club yet. Their roles will show here.</p>'}<p class="s quiz-note">Just for fun. Everyone’s role is made up.</p>`};
SCR['x-quiz']=()=>{const a=st().a,n=a.length,hd=head('Your role',btn('go','Back','play'));
if(n===Q.length){const r=result(a),[name,art,k,line]=R[r];return [`${hd}<div class="stage" role="img" aria-label="Toploader: ${name}">${tl({art,sig:name.toLowerCase(),st:[{k,x:20,y:16,z:28,r:-12},{k:'spark',x:84,y:44,z:18,r:8}]})}</div><h2 class="quiz-h">You’re the ${name.toLowerCase()}</h2><p class="lead">${line}</p>${btn('quiz_again','Take it again')}${club(r)}`]}
const[q,opts]=Q[n];return [`${hd}<p class="s quiz-step">Question ${n+1} of ${Q.length}</p><h2 class="quiz-q">${q}</h2><div class="quiz-opts">${opts.map(([t],i)=>btn('quiz_pick',t,n+':'+i,'item quiz-opt')).join('')}</div>${n?btn('quiz_prev','Previous question'):''}`]};
// a physical double tap lands on the next screen’s button, so ignore very fast repeats
let last=0;const fast=()=>Date.now()-last<350||!(last=Date.now());
const top=()=>setTimeout(()=>{const s=document.getElementById('scr');if(s)s.scrollTop=0;scrollTo(0,0)});
// value carries the question number so a double tap can’t answer the next one
A.quiz_pick=v=>{const q=st(),[n,i]=String(v).split(':').map(Number);if(n!==q.a.length||!Q[n]?.[1][i]||fast())return 1;q.a.push(i);top()};
A.quiz_prev=()=>{if(fast())return 1;st().a.pop()};
A.quiz_again=()=>{st().a=[];top()};
});
