(window.Features=window.Features||[]).push(App=>{const{A,SCR,esc,btn,head,tabs}=App;
const st=()=>App.store('hangul',{best:0,done:0});
/* [letter, usual sound, sounds it could be taken for, hint] */
const CON=[['ㄱ','g or k',['g','k']],['ㄴ','n',['n']],['ㄷ','d or t',['d','t']],['ㄹ','r or l',['r','l']],['ㅁ','m',['m']],['ㅂ','b or p',['b','p']],['ㅅ','s',['s']],['ㅇ','silent or ng',['silent','ng'],'silent at the start, ng at the end'],['ㅈ','j',['j']],['ㅊ','ch',['ch']],['ㅋ','k',['k']],['ㅌ','t',['t']],['ㅍ','p',['p']],['ㅎ','h',['h']]];
const VOW=[['ㅏ','a',['a'],'as in father'],['ㅑ','ya',['ya']],['ㅓ','eo',['eo'],'close to the u in cup'],['ㅕ','yeo',['yeo']],['ㅗ','o',['o']],['ㅛ','yo',['yo']],['ㅜ','u',['u'],'like oo in moon'],['ㅠ','yu',['yu'],'like you'],['ㅡ','eu',['eu'],'say oo with lips spread flat'],['ㅣ','i',['i'],'like ee in see']];
/* [word, romanisation, meaning, group of meanings too close to offer together] */
const W=[['안녕','annyeong','hi or bye (casual)'],['사랑해','saranghae','I love you (casual)'],['고마워','gomawo','thank you (casual)'],['보고 싶어','bogo sipeo','I miss you (casual)'],['친구','chingu','friend'],['대박','daebak','wow, amazing'],['화이팅','hwaiting','you can do it'],['귀여워','gwiyeowo','cute'],['언니','eonni','older sister, said by a female','sib'],['누나','nuna','older sister, said by a male','sib'],['오빠','oppa','older brother, said by a female','sib'],['형','hyeong','older brother, said by a male','sib'],['막내','maknae','youngest in a group']];
const SETS={con:CON,vow:VOW,word:W};
let mode='learn',set='con',open={},q=null;
const ko=t=>`<span lang="ko">${esc(t)}</span>`;
const mix=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
function make(){const letters=CON.concat(VOW);
 const L=mix(letters).slice(0,4).map(x=>({k:x[0],ask:'What sound does this letter usually make?',right:x[1],
  opts:mix([x[1],...mix(letters.filter(y=>!y[2].some(s=>x[2].includes(s)))).slice(0,3).map(y=>y[1])])}));
 const M=mix(W).slice(0,4).map(x=>({k:x[0],ask:'What does this word mean?',right:x[2],
  opts:mix([x[2],...mix(W.filter(y=>y!==x&&!(x[3]&&y[3]===x[3]))).slice(0,3).map(y=>y[2])])}));
 q={list:mix(L.concat(M)),i:0,score:0,pick:null};}
function learn(){const list=SETS[set],w=set==='word';
 return `${tabs('hangul_set',set,[['con','Consonants'],['vow','Vowels'],['word','Fan words']])}
 <p class="s">Tap a card to flip it.</p><div class="hangul-grid${w?' hangul-words':''}">${list.map((x,i)=>{const on=open[set+i];
 return `<button type="button" class="hangul-card${on?' hangul-on':''}" data-a="hangul_flip" data-v="${i}" aria-pressed="${!!on}">${on?(w?`<b>${esc(x[1])}</b><small>${esc(x[2])}</small>`:`<b>${esc(x[1])}</b>${x[3]?`<small>${esc(x[3])}</small>`:''}`):`<span lang="ko">${esc(x[0])}</span>`}</button>`}).join('')}</div>
 ${w?'<p class="s">Romanisation is a guide. Sounds shift in some words, and you may also see <span lang="ko">파이팅</span> (paiting).</p>':'<p class="s">Sounds are the usual ones. They can change with the letters around them.</p>'}`;}
function quiz(){if(!q){const s=st();return `<p class="lead">8 questions, 4 choices each. No timer.</p>${s.done?`<p class="s">Your best: ${Number(s.best)||0} of 8</p>`:''}${btn('hangul_start','Start quiz','','main wide')}`}
 if(q.i>=q.list.length)return `<h2 aria-live="polite">${q.score} of 8</h2><p class="lead">${q.score===8?'All correct.':'Flip through the cards and try again any time.'}</p>${btn('hangul_start','Play again','','main wide')}`;
 const c=q.list[q.i],done=q.pick!==null;
 return `<p class="s">Question ${q.i+1} of 8</p><p class="hangul-big" lang="ko">${esc(c.k)}</p><p>${c.ask}</p>
 <div class="hangul-opts">${c.opts.map((o,i)=>`<button type="button" class="hangul-opt${done&&o===c.right?' hangul-right':''}" data-a="hangul_pick" data-v="${i}"${done?' disabled':''}><span>${esc(o)}</span><small>${done?(o===c.right?'Correct':i===q.pick?'Your pick':''):''}</small></button>`).join('')}</div>
 ${done?btn('hangul_next',q.i===7?'See score':'Next','','main wide'):''}`;}
App.slot('play',()=>`<button type="button" class="item top" data-a="go" data-v="x-hangul"><div><b>Read Hangul</b><span class="s">Letters, fan words and a short quiz</span></div><span class="txt">Open</span></button>`);
SCR['x-hangul']=()=>[`${head('Read Hangul',btn('go','Back','play'))}${tabs('hangul_mode',mode,[['learn','Learn'],['quiz','Quiz']])}${mode==='quiz'?quiz():learn()}`];
A.hangul_mode=v=>{mode=v==='quiz'?'quiz':'learn'};
A.hangul_set=v=>{if(SETS[v])set=v};
A.hangul_flip=v=>{open[set+v]=!open[set+v]};
A.hangul_start=()=>{make()};
A.hangul_pick=v=>{if(!q||q.pick!==null)return 1;const c=q.list[q.i];if(!c||c.opts[+v]===undefined)return 1;q.pick=+v;if(c.opts[+v]===c.right)q.score++};
A.hangul_next=()=>{if(!q||q.pick===null)return 1;q.i++;q.pick=null;if(q.i===q.list.length){const s=st();s.done=(Number(s.done)||0)+1;s.best=Math.max(Number(s.best)||0,q.score)}};
});
