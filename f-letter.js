(window.Features=window.Features||[]).push(App=>{const{A,SCR,esc,btn,head,toast}=App;
const PAPERS=[['lined','Lined'],['grid','Grid'],['dots','Dotted'],['air','Airmail']],STICK=['bow','heart','star','spark','cherry','daisy','fly','pearl'];
const WELCOME='Welcome to the club! I’m happy you’re here. Write me back whenever you like, no rush.';
const REPLIES=['Your letter made my day. I read it twice. Thank you for thinking of me.','This is so sweet, I’m keeping it. I hope your week has something nice in it.','Thank you for writing! It’s on my wall now. Sending a big wave back.','I smiled the whole way through. You’re a good friend to have in this fandom.'];
const risky=t=>/(\+|\b0)[\d\s().-]{8,}\d/.test(t)||/\b[1-9]\d{3}\s?[A-Z]{2}\b/i.test(t)||/\S+@\S+\.\S+/.test(t)||/\b[A-Z]{2,}-\d{1,2}\b/.test(t)||/\b(snap(chat)?|insta(gram)?|whatsapp|telegram|discord)\b/i.test(t);
const st=()=>{const s=App.store('letter',{list:[],hi:false,n:1});s.list=s.list.filter(l=>l&&typeof l.t==='string');return s};
const people=()=>[...new Map([...App.crew(),...App.friends()].filter(Boolean).map(x=>[x.id,x])).values()];
// only letters with people who are still visible (blocks, teen/adult split)
const mine=()=>{const ids=new Set(people().map(x=>x.id));return st().list.filter(l=>ids.has(l.u))};
const d={to:'',p:'lined',s:[],err:'',sure:''};let cur=0;const due=new Set();
const add=o=>{const s=st(),l={id:s.n++,...o};s.list.unshift(l);s.list.length=Math.min(s.list.length,40);return l};
function init(){const s=st(),c=App.crew()[0];if(!s.hi&&c){s.hi=true;add({u:c.id,in:true,t:WELCOME,p:'air',s:['heart','star'],un:true})}
 s.list.filter(l=>l.wait&&!due.has(l.id)).forEach(l=>{due.add(l.id);App.later(2500,()=>{due.delete(l.id);const o=st().list.find(x=>x.id===l.id);if(!o||!o.wait)return;o.wait=false;const x=people().find(p=>p.id===o.u);if(!x)return;add({u:x.id,in:true,t:REPLIES[o.id%REPLIES.length],p:PAPERS[o.id%4][0],s:[STICK[o.id%8],STICK[(o.id+3)%8]],un:true});toast(x.nick+' wrote you a letter');if(App.S.scr==='x-letter'||App.S.scr==='chats')App.render()})})}
const paper=(l,from)=>`<div class="letter-paper letter-${PAPERS.some(p=>p[0]===l.p)?l.p:'lined'}">${(l.s||[]).filter(k=>STICK.includes(k)).slice(0,3).map((k,i)=>`<span class="letter-st letter-c${i}">${App.pic(k)}</span>`).join('')}<p class="letter-text">${esc(l.t)}</p><p class="letter-from">${esc(from)}</p></div>`;
const nick=u=>people().find(x=>x.id===u)?.nick||'';
const me=()=>App.S.me?.nick||'Me';
App.slot('chats',()=>{init();if(!people().length)return '';const n=mine().filter(l=>l.un).length;return `<button type="button" class="item top letter-row" data-a="go" data-v="x-letter"><div><b>Letters${n?'<i class="dot" title="New"></i>':''}</b><span class="s">${n?n+' unread':'Write something kind on paper'}</span></div><span class="txt">Open</span></button>`});
SCR['x-letter']=()=>{init();const L=mine();return [`${head('Letters',btn('go','Back','chats'))}${L.length?L.map(l=>`<button type="button" class="item" data-a="letter_read" data-v="${l.id}"><span class="letter-mini letter-${esc(l.p)}" aria-hidden="true"></span><div><b>${l.in?'From':'To'} ${esc(nick(l.u))}${l.un?'<i class="dot" title="New"></i>':''}</b><span class="s cutt">${esc(l.t)}</span></div></button>`).join(''):'<p class="lead">No letters yet. Write the first one.</p>'}`,people().length?btn('letter_new','Write a letter','','main wide'):'']};
SCR['x-letter-read']=()=>{const l=mine().find(x=>x.id===cur);if(!l)return [`${head('Letter',btn('go','Back','x-letter'))}<p class="lead">This letter isn’t here any more.</p>`];return [`${head(l.in?'From '+esc(nick(l.u)):'To '+esc(nick(l.u)),btn('go','Back','x-letter'))}${paper(l,l.in?nick(l.u):me())}`,l.in?btn('letter_new','Write back',l.u,'main wide'):'']};
SCR['x-letter-write']=()=>{const P=people();if(!P.length)return [`${head('New letter',btn('go','Back','x-letter'))}<p class="lead">Join a club or add a friend first.</p>`];if(!P.some(x=>x.id===d.to))d.to=P[0].id;const t=(App.S.f.letter_t||'').slice(0,280);
 const pick=(a,v,label,on,extra='')=>`<button type="button" class="letter-opt${extra}" data-a="${a}" data-v="${esc(v)}" aria-pressed="${on}">${label}</button>`;
 return [`${head('New letter',btn('go','Back','x-letter'))}<p class="s">To</p><div class="letter-opts">${P.map(x=>pick('letter_to',x.id,esc(x.nick),d.to===x.id)).join('')}</div><p class="s">Paper</p><div class="letter-opts">${PAPERS.map(([k,n])=>pick('letter_paper',k,n,d.p===k)).join('')}</div><p class="s">Stickers, up to 3</p><div class="letter-opts">${STICK.map(k=>pick('letter_stick',k,App.pic(k),d.s.includes(k),' letter-pic').replace('<button ',`<button aria-label="${k} sticker" `)).join('')}</div><label class="q">Your letter<textarea id="f-letter_t" data-f="letter_t" maxlength="280" rows="4">${esc(t)}</textarea></label><p class="s" id="letter-count">${t.length} of 280</p>${d.err?`<p role="alert">${esc(d.err)}</p>`:''}<p class="s">Preview</p>${paper({p:d.p,s:d.s,t},me())}`,btn('letter_give','Give letter','','main wide')]};
document.addEventListener('input',e=>{if(e.target.id!=='f-letter_t')return;const v=e.target.value.slice(0,280),p=document.querySelector('.letter-text'),c=document.getElementById('letter-count');if(p)p.textContent=v;if(c)c.textContent=v.length+' of 280'});
A.letter_new=v=>{if(v)d.to=v;d.err='';A.go('x-letter-write')};
A.letter_read=v=>{const l=st().list.find(x=>x.id===+v);if(!l)return;cur=l.id;l.un=false;A.go('x-letter-read')};
A.letter_to=v=>{d.to=v};A.letter_paper=v=>{d.p=v};
A.letter_stick=v=>{if(d.s.includes(v))d.s=d.s.filter(k=>k!==v);else if(d.s.length<3)d.s.push(v);else{toast('Three stickers at most');return 1}};
A.letter_give=()=>{const t=(App.S.f.letter_t||'').trim().slice(0,280),x=people().find(p=>p.id===d.to);d.err='';
 if(!x)return;if(!t){d.err='Write a few words first.';return}
 if(risky(t)){if(App.teen()){d.err='That looks like contact details or an address, so it wasn’t sent. Take it out and try again.';return}if(d.sure!==t){d.sure=t;d.err='That looks like personal details. Press give again if you’re sure.';return}}
 add({u:x.id,in:false,t,p:d.p,s:d.s.slice(),wait:true});App.S.f.letter_t='';d.s=[];d.sure='';toast('Letter given to '+x.nick);A.go('x-letter');init()};
});
