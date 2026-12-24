(window.Features=window.Features||[]).push(App=>{const{A,btn,tl,STK,SETS,PICS}=App,{SLEEVES}=window.Art;
const MAX=6,st=()=>App.store('looks',{list:[]});
/* spots around the edges: the middle and the name at the bottom right stay clear */
const SPOTS=[[15,11],[85,11],[11,40],[89,36],[89,58],[13,64],[16,90],[84,93],[50,6]];
const okSt=o=>o&&(o.k==='word'?typeof o.t==='string':Object.prototype.hasOwnProperty.call(STK,o.k))&&[o.x,o.y,o.z,o.r].every(Number.isFinite);
const list=()=>{const s=st();s.list=(Array.isArray(s.list)?s.list:[]).filter(l=>l&&typeof l.art==='string'&&Array.isArray(l.st)).map(l=>({art:l.art,fr:l.fr||'',st:l.st.filter(okSt)})).slice(0,MAX);return s.list};
const sign=l=>JSON.stringify([l.art,l.fr||'',l.st.map(o=>[o.k,o.t||'',o.c||'',o.x,o.y,o.z,o.r,o.by||''])]);
const rnd=a=>a[Math.random()*a.length|0],mix=a=>a.map(v=>[Math.random(),v]).sort((x,y)=>x[0]-y[0]).map(x=>x[1]);
/* put a new look on. Gifted stickers are moved, never copied or lost: what the look doesn't use waits in S.gifts */
function wear(art,fr,stickers){const S=App.S;App.mark();
  const pool=[...S.gifts,...S.look.st.filter(o=>o.by).map(o=>({k:o.k,by:o.by}))],out=[];
  for(const o of stickers){if(!o.by){out.push({...o});continue}const i=pool.findIndex(g=>g.k===o.k&&g.by===o.by);if(i>=0){pool.splice(i,1);out.push({...o})}}
  S.gifts=pool;S.look={art,sig:S.look.sig,st:out,fr};A.unsel()}
A.looks_surprise=()=>{const S=App.S,cards=App.own().map(i=>'c:'+i),arts=[...PICS,...cards].filter(a=>a!==S.look.art);
  const set=SETS[rnd(['Cute','Shiny','Kpop','Nature'])].filter(k=>STK[k]),n=3+(Math.random()*4|0),spots=mix(SPOTS);
  const picks=mix(set).slice(0,n);
  wear(rnd(arts),rnd(SLEEVES)[0],picks.map((k,i)=>({k,x:spots[i][0],y:spots[i][1],z:15+(Math.random()*6|0),r:(Math.random()*31|0)-15})));
  App.toast('New look. Undo brings the old one back.')};
A.looks_save=()=>{const L=list(),l=App.S.look,now=sign(l);if(L.length>=MAX||L.some(x=>sign(x)===now))return;
  L.push(JSON.parse(JSON.stringify({art:l.art,fr:l.fr||'',st:l.st})));App.toast('Look saved')};
A.looks_use=v=>{const l=list()[+v];if(!l||sign(l)===sign(App.S.look))return;wear(l.art,l.fr,l.st)};
A.looks_drop=()=>{const L=list(),now=sign(App.S.look),i=L.findIndex(x=>sign(x)===now);if(i>=0){L.splice(i,1);App.toast('Removed from saved looks')}};
App.slot('deco',()=>{const L=list(),now=sign(App.S.look),on=L.findIndex(x=>sign(x)===now);
  return `<section class="looks"><div class="looks-bar">${btn('looks_surprise','Surprise me','','txt')}${on>=0?btn('looks_drop','Remove saved look','','txt'):L.length<MAX?btn('looks_save','Save this look','','txt'):''}</div>${
  L.length?`<p class="s">Your looks, ${L.length} of ${MAX}${on<0&&L.length>=MAX?'. To save another, pick one and remove it.':''}</p><div class="looks-row">${L.map((l,i)=>`<button type="button" data-a="looks_use" data-v="${i}" aria-label="Wear saved look ${i+1}" aria-pressed="${i===on}">${tl({art:l.art,fr:l.fr,sig:App.S.look.sig,st:l.st})}</button>`).join('')}</div>`:''}</section>`});
});
