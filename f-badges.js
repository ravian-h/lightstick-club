(window.Features=window.Features||[]).push(App=>{const{SCR,btn,head,pic}=App;
// the two stickers every new toploader starts with don't count
const starter=o=>(o.k==='heart'&&o.x===17&&o.y===18)||(o.k==='spark'&&o.x===85&&o.y===90);
const n=x=>(x||[]).length,st=S=>S.look?.st||[];
const LIST=[
['club','ticket','In the club','Join a club',S=>!!S.club],
['deco','heart','Decorator','Add a sticker to your toploader',S=>st(S).some(o=>!o.by&&!starter(o))],
['sleeve','bow','All wrapped up','Put a sleeve on your toploader',S=>!!S.look?.fr],
['lists','label','List maker','Add 5 cards to your trade and wish lists',S=>n(S.have)+n(S.want)>=5],
['card','star','First card','Win a collectible card in a game',()=>n(App.own())>=1],
['five','crown','Card collector','Collect 5 different collectible cards',()=>n(App.own())>=5],
['friend','clover','New friend','Make a friend',()=>n(App.friends())>=1],
['ans','mic','Speaking up','Answer the question of the day',S=>!!S.ans],
['game','cherry','Game on','Play a game with someone in your club',S=>!!S.played||Object.keys(S.won||{}).length>0],
['gift','gem','Sticker mail','Get a sticker from someone',S=>n(S.gifts)>0||st(S).some(o=>o.by)]];
// a badge is remembered once earned, so peeling a sticker or editing an answer doesn't take it back
const earned=()=>{const s=App.store('badges',{got:[]});if(!Array.isArray(s.got))s.got=[];let neu=false;
for(const[id,,,,test]of LIST){let ok=false;try{ok=test(App.S)}catch{}if(ok&&!s.got.includes(id)){s.got.push(id);neu=true}}
if(neu)App.keep();return LIST.filter(b=>s.got.includes(b[0]))};
App.slot('me',()=>{const g=earned();return `<button type="button" class="item top badges-row" data-a="go" data-v="x-badges"><div><b>Badges</b><span class="s">${g.length} of ${LIST.length} earned</span></div><span class="badges-peek" aria-hidden="true">${g.slice(-3).map(b=>`<i>${pic(b[1])}</i>`).join('')}</span><span class="txt">See all</span></button>`});
SCR['x-badges']=()=>{const g=earned();return [`${head('Badges',btn('go','Back','me'))}<p class="lead">${g.length} of ${LIST.length} earned. Take your time.</p><ul class="badges-list">${LIST.map(b=>{const has=g.includes(b);return `<li class="${has?'':'badges-off'}"><i>${pic(b[1])}</i><div><b>${b[2]}</b><span class="s">${has?'Earned':'To get it: '+b[3].charAt(0).toLowerCase()+b[3].slice(1)}</span></div></li>`}).join('')}</ul>`]};
});
