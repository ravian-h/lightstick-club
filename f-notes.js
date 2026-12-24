// Conversation starters on a fan's profile. Taps only fill the message box; nothing is sent.
(window.Features=window.Features||[]).push(App=>{const{A,SCR,esc,btn}=App;
let page={id:'',n:0};
const arr=a=>Array.isArray(a)?a.filter(v=>typeof v==='string'&&v.trim()):[];
const LIKES={'Photocards':'How do you keep your photocards safe?','Dance covers':'Which choreo are you learning at the moment?','Concerts':'What’s the concert you’d most like to see?','Learning Korean':'What’s a Korean word you learned recently?','K-dramas':'Which K-drama should I watch next?','Singing':'What’s your favourite song to sing along to?','Albums':'Which album on your shelf do you like best?','Fan art':'Are you making any fan art right now?'};
// Card text looks like "Member, Group, Album", but typed cards can be anything.
const card=c=>{const p=c.split(',').map(s=>s.trim());return p.length>2?`${p[0]} card from ${p.slice(2).join(', ')}`:`“${c.trim().slice(0,60)}” card`};
const where=id=>App.isFriend(id)&&App.ok(id)?'p:'+id:App.S.club&&App.inClub(id)&&App.ok(id)?'c':'';
function lines(x){
  const S=App.S,me=S.me||{},hit=(a,b)=>arr(a).find(c=>arr(b).some(d=>App.sameCard(c,d)));
  const get=hit(x.have,S.want),give=hit(x.want,S.have),out=[];
  if(get)out.push(`Do you still have your ${card(get)}? I’m looking for it.`);
  if(give)out.push(`I have the ${card(give)}. Do you still want it?`);
  const bias=String(me.bias||'').trim(),theirs=String(x.bias||'').trim();
  if(bias&&theirs&&App.norm(bias)===App.norm(theirs))out.push(`${theirs} is my bias too. What made you pick them?`);
  const groups=arr(x.groups).filter(g=>arr(me.groups).includes(g));
  const likes=arr(x.likes).filter(l=>arr(me.likes).includes(l)&&LIKES[l]);
  if(groups[0])out.push(`We both like ${groups[0]}. Which song of theirs do you play the most?`);
  if(likes[0])out.push(LIKES[likes[0]]);
  const G=App.LIST.find(g=>g.g===groups[1]||g.g===groups[0]),al=G&&G.a.at(-1);
  if(al)out.push(`What did you think of ${al.n} by ${G.g}?`);
  if(theirs&&App.norm(bias)!==App.norm(theirs))out.push(`Your bias is ${theirs}, right? What should I watch to see why?`);
  likes.slice(1).forEach(l=>out.push(LIKES[l]));
  if(groups[1])out.push(`You like ${groups[1]} too. How did you get into them?`);
  out.push('Which song should I listen to today?','How did you get into kpop?','What have you had on repeat this week?');
  return [...new Set(out)];
}
App.slot('fan',()=>{
  const x=App.who(App.S.fan);if(!x)return '';const k=where(x.id);if(!k)return '';
  if(page.id!==x.id)page={id:x.id,n:0};
  const all=lines(x),from=page.n*3%all.length,show=[0,1,2].map(i=>(from+i)%all.length);
  return `<section class="sec notes-box" aria-label="Conversation starters"><h2>Not sure what to say?</h2><p class="s">Tap a line to put it in ${k==='c'?'the club chat':'your private chat'}. You can change it before you send.</p>${show.map(i=>btn('notes_use',esc(all[i]),i,'notes-line')).join('')}${btn('notes_more','Show others','','txt')}</section>`;
});
A.notes_more=()=>{page.n++};
A.notes_use=v=>{
  const x=App.who(App.S.fan),k=x&&where(x.id),t=k&&lines(x)[+v];if(!t)return;
  A.talk(k);App.S.f.draft=k==='c'?`Hey ${x.nick}! ${t}`:t;
};
});
