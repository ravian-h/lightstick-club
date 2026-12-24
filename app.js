{
const $=i=>document.getElementById(i);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const GROUPS=['BTS','BLACKPINK','Stray Kids','TWICE','SEVENTEEN','NewJeans','aespa','ATEEZ','ENHYPEN','LE SSERAFIM','IVE','TXT','ITZY','(G)I-DLE','NCT','EXO','Red Velvet','BABYMONSTER','ILLIT','RIIZE'];
const COLORS=[['#ff8fb8','roze'],['#ffe14d','geel'],['#7fe3d0','mint'],['#8fc9ff','lichtblauw'],['#c9b0ff','lila'],['#ff9d6b','oranje'],['#b9f06a','limoen'],['#ffffff','wit']];
const TABS=['vrienden','chat','kaarten'];
const cfg=window.CONFIG||{},local=!cfg.url||!cfg.key;
let sb,uid=null,me=null,club=null,fans={},msgs=[],channel=null,view='',loadNo=0,timer;
const arr=v=>Array.isArray(v)?v.map(String):[];
const col=f=>COLORS.some(c=>c[0]===f?.color)?f.color:COLORS[0][0];
const nick=id=>String(fans[id]?.nick||'Iemand');
const norm=s=>s.toLowerCase().normalize('NFKC').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
const store={get:k=>{try{return localStorage.getItem(k)}catch{return null}},set:(k,v)=>{try{v?localStorage.setItem(k,v):localStorage.removeItem(k)}catch{}}};

$('crowd').innerHTML=Array.from({length:26},(_,i)=>{const x=i*41-10,y=372+(i*37%24);return `<circle cx="${x}" cy="${y}" r="19"/><path d="M${x-32} 430q0-42 32-42t32 42Z"/>`}).join('');
$('groups').innerHTML=GROUPS.map((g,i)=>`<label><input type="checkbox" id="g${i}" value="${esc(g)}"><span>${esc(g)}</span></label>`).join('');
$('colors').innerHTML=COLORS.map(([c,n],i)=>`<label><input type="radio" name="color" id="c${i}" value="${c}" aria-label="${n}"><span style="--c:${c}"></span></label>`).join('');
if(matchMedia('(display-mode: standalone)').matches||navigator.standalone)$('install').hidden=true;

function note(t){$('note').textContent=t||'';$('note').hidden=!t}
const ERR=[[/invalid login credentials/i,'E-mailadres of wachtwoord klopt niet.'],[/already registered/i,'Er bestaat al een account met dit e-mailadres. Log in.'],[/password/i,'Kies een sterker wachtwoord van minstens 8 tekens.'],[/rate limit|too many/i,'Te veel pogingen. Wacht even en probeer het opnieuw.'],[/CODE_ONBEKEND/,'Deze clubcode bestaat niet. Controleer de code.'],[/CLUB_VOL/,'Deze club zit vol.'],[/AL_IN_CLUB/,'Je zit al in een club.'],[/fetch|network/i,'Geen verbinding. Controleer je internet en probeer het opnieuw.']];
function fail(e){console.error(e);note(ERR.find(x=>x[0].test(e?.message||''))?.[1]||'Dat is niet gelukt. Probeer het zo nog eens.')}
// Voert een databaseactie uit en geeft true terug als die gelukt is
async function run(q){try{const{error}=await q;if(error)throw error;note('');return true}catch(e){fail(e);return false}}
async function read(q){const{data,error}=await q;if(error)throw error;return data}
async function busy(form,fn){const b=[...form.querySelectorAll('button')];b.forEach(x=>x.disabled=true);try{return await fn()}finally{b.forEach(x=>x.disabled=false)}}

function setView(v){view=v;for(const x of ['login','club','main'])$('v-'+x).hidden=x!==v;$('edit').hidden=!uid||!me;$('account').hidden=!uid}
function show(t,focus){t=TABS.includes(t)?t:'vrienden';TABS.forEach(x=>{const on=x===t;$(x).hidden=!on;$('t-'+x).setAttribute('aria-selected',on);$('t-'+x).tabIndex=on?0:-1});if(focus)$('t-'+t).focus();if(t==='chat')$('log').scrollTop=1e9}

const stick=c=>`<svg viewBox="0 0 92 170" aria-hidden="true"><circle cx="46" cy="46" r="44" fill="${c}" opacity=".22"/><circle cx="46" cy="46" r="31" fill="${c}"/><path d="M46 15a31 31 0 0 1 0 62 40 40 0 0 0 0-62Z" fill="#2b0820" opacity=".14"/><path d="M46 62 32 48a8.500 8.500 0 0 1 14-9 8.500 8.500 0 0 1 14 9Z" fill="#fff" stroke="#2b0820" stroke-width="2"/><path d="M31 74h30l-4 12H35Z" fill="#ffd3e2"/><path d="M37 86h18v66H37Z" fill="#fff"/><path d="M48 86h7v66h-7Z" fill="#e3a9c4"/><circle cx="44" cy="100" r="4" fill="#ff2f7d"/><path d="M30 126q0-8 9-8h15q9 0 9 9v43H34Z" fill="#2b0820"/></svg>`;

function drawFans(){
  const ids=Object.keys(fans).sort((a,b)=>(b===uid)-(a===uid)||nick(a).localeCompare(nick(b))),others=ids.length-(fans[uid]?1:0);
  $('say').textContent=!uid?'Log in om de zaal binnen te gaan.':!me?'Kies je bias en je lightstick.':!club?'Start een club of doe mee met je vrienden.':others?`Je staat hier met ${others} ${others===1?'vriend':'vrienden'}. Tik op een lightstick om te zwaaien.`:local?'Je staat vooraan in je eigen zaal.':'Je staat vooraan. Nodig nu je vrienden uit.';
  $('sticks').innerHTML=(ids.length?ids:[null]).map(id=>`<button class="stick" ${id?`data-wave="${esc(id)}"`:'data-new'} aria-label="${id?(id===uid?'Jouw profiel':'Zwaai naar '+esc(nick(id))):'Jouw lightstick'}">${stick(id?col(fans[id]):COLORS[0][0])}<span>${id?esc(id===uid?'Jij':nick(id)):'Jij?'}</span></button>`).join('');
  const my=arr(me?.groups).map(norm),boss=club?.created_by===uid;
  $('fans').innerHTML=ids.map(id=>{const f=fans[id],g=arr(f.groups),n=id===uid?0:g.filter(x=>my.includes(norm(x))).length;
    return `<article class="fan"><div class="face" style="background:${col(f)}"><b>${esc([...nick(id)][0].toUpperCase())}</b><span>${id===uid?'Jij':n?n+(n===1?' groep samen':' groepen samen'):''}</span></div><div class="txt"><h3>${esc(nick(id))}</h3>${f.bias?`<p>Bias: ${esc(f.bias)}</p>`:''}${f.song?`<p class="dim">Luistert naar ${esc(f.song)}</p>`:''}<div class="tags">${g.map(x=>`<span class="${id!==uid&&my.includes(norm(x))?'same':''}">${esc(x)}</span>`).join('')}</div></div>${id!==uid?`<button data-wave="${esc(id)}">Zwaai</button>${boss?`<button class="plain" data-kick="${esc(id)}">Haal uit club</button>`:''}`:''}</article>`}).join('');
  $('clubname').textContent=club?.name||'';$('clubcode').textContent=club?.code||'';$('newcode').hidden=!boss;
}
function drawCards(){
  for(const k of ['have','want'])$('l-'+k).innerHTML=arr(me?.[k]).map((c,i)=>`<li class="row"><span>${esc(c)}</span><button data-del="${k}" data-i="${i}" aria-label="Verwijder ${esc(c)}">Verwijder</button></li>`).join('')||'<li class="dim">Nog geen kaarten.</li>';
  const out=[],h=arr(me?.have).map(norm),w=arr(me?.want).map(norm);
  for(const id in fans){if(id===uid)continue;
    const get=arr(fans[id].have).filter(c=>w.includes(norm(c))),give=arr(fans[id].want).filter(c=>h.includes(norm(c)));
    if(get.length||give.length)out.push([get.length&&give.length?0:1,`<li><h3>${esc(nick(id))}</h3>${get.length?`<p>Heeft voor jou: ${esc(get.join('; '))}</p>`:''}${give.length?`<p>Zoekt van jou: ${esc(give.join('; '))}</p>`:''}</li>`]);}
  $('deals').innerHTML=out.sort((a,b)=>a[0]-b[0]).map(x=>x[1]).join('')||'<li class="dim">Nog geen match. Zet je kaarten hieronder en laat je vrienden hetzelfde doen.</li>';
}
function drawChat(){
  const l=$('log'),end=l.scrollHeight-l.scrollTop-l.clientHeight<80,boss=club?.created_by===uid;
  l.innerHTML=msgs.map(m=>{const t=new Date(m.at).toLocaleString('nl-NL',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'});
    if(m.to_uid)return `<p class="wave">${esc(nick(m.uid))} zwaait naar ${esc(nick(m.to_uid))}</p>`;
    return `<div class="msg ${m.uid===uid?'me':''}"><small>${esc(m.uid===uid?'Jij':nick(m.uid))}, ${esc(t)}${m.uid===uid||boss?`<button data-rm="${esc(m.id)}">Verwijder</button>`:''}</small><p style="background:${col(fans[m.uid])}">${esc(m.text)}</p></div>`}).join('')||'<p class="dim">Nog geen berichten. Vertel welk nummer je vandaag op repeat hebt.</p>';
  if(end)l.scrollTop=1e9;
}
const draw=()=>{drawFans();drawCards();drawChat()};

function unlisten(){if(channel){sb.removeChannel(channel);channel=null}}
function listen(){
  if(channel)return;
  const ping=()=>{clearTimeout(timer);timer=setTimeout(load,250)};
  channel=sb.channel('club-'+club.id)
    .on('postgres_changes',{event:'*',schema:'public',table:'fans'},ping)
    .on('postgres_changes',{event:'*',schema:'public',table:'chat'},ping)
    .subscribe();
}
// Haalt alles opnieuw op. De database bepaalt zelf wat deze gebruiker mag zien.
async function load(){
  if(!uid)return;
  const no=++loadNo,who=uid;
  try{
    const mine=await read(sb.from('fans').select('*').eq('id',who).maybeSingle());
    let c=null,f=mine?[mine]:[],m=[];
    if(mine?.club_id)[c,f,m]=await Promise.all([
      read(sb.from('clubs').select('*').eq('id',mine.club_id).maybeSingle()),
      read(sb.from('fans').select('*').eq('club_id',mine.club_id)),
      read(sb.from('chat').select('*').order('at',{ascending:false}).limit(150))]);
    if(no!==loadNo||who!==uid)return;
    if(club&&club.id!==c?.id)unlisten();
    me=mine;club=c;fans=Object.fromEntries(f.map(x=>[x.id,x]));msgs=m.reverse();
    setView(club?'main':me?'club':'none');draw();
    if(club)listen();
    if(!me&&!$('dlg').open)openProfile();
    if(!club&&!$('code').value)$('code').value=store.get('invite')||'';
  }catch(e){if(no===loadNo)fail(e)}
}
function session(s){
  const id=s?.user?.id||null;if(id===uid&&view)return;
  unlisten();uid=id;me=club=null;fans={};msgs=[];loadNo++;
  if(uid){setView('none');draw();load()}else{if($('dlg').open)$('dlg').close();setView('login');draw()}
}

function openProfile(){
  const f=me||{},g=arr(f.groups);
  $('p-nick').value=f.nick||'';$('p-bias').value=f.bias||'';$('p-song').value=f.song||'';
  $('p-other').value=g.filter(x=>!GROUPS.includes(x)).join(', ');
  document.querySelectorAll('#groups input').forEach(x=>x.checked=g.includes(x.value));
  document.querySelectorAll('#colors input').forEach(x=>x.checked=x.value===col(f));
  $('dlg').showModal();
}
async function wave(id){
  if(id===uid)return openProfile();
  if(await run(sb.from('chat').insert({club_id:club.id,uid,to_uid:id}))){await load();show('chat')}
}
async function setCards(k,list){if(await run(sb.from('fans').update({[k]:list}).eq('id',uid))){await load();return true}return false}

document.addEventListener('click',async e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if(d.wave)wave(d.wave);
  else if('new' in d){if(uid)openProfile()}
  else if(d.rm){if(await run(sb.from('chat').delete().eq('id',d.rm)))load()}
  else if(d.kick){if(confirm(`${nick(d.kick)} uit de club halen? De club krijgt dan ook een nieuwe code.`)&&await run(sb.rpc('remove_member',{member:d.kick})))load()}
  else if(d.del){const c=arr(me?.[d.del])[+d.i];setCards(d.del,arr(me?.[d.del]).filter(x=>x!==c))}
});
$('edit').onclick=openProfile;
$('cancel').onclick=()=>$('dlg').close();
$('prof').onsubmit=e=>{e.preventDefault();const n=$('p-nick').value.trim();if(!n){$('p-nick').focus();return}
  busy($('prof'),async()=>{
    const seen=new Set(),picked=[...document.querySelectorAll('#groups input:checked')].map(x=>x.value);
    const groups=[...picked,...$('p-other').value.split(',')].map(s=>s.trim()).filter(s=>s&&!seen.has(norm(s))&&seen.add(norm(s)));
    const row={nick:n,bias:$('p-bias').value.trim(),song:$('p-song').value.trim(),color:document.querySelector('#colors input:checked')?.value||COLORS[0][0],groups};
    const ok=await run(me?sb.from('fans').update(row).eq('id',uid):sb.from('fans').insert({id:uid,...row}));
    $('dlg').close();if(ok)await load()})};
$('login').onsubmit=e=>{e.preventDefault();const up=e.submitter?.value==='up',cred={email:$('email').value.trim(),password:$('pass').value};
  busy($('login'),async()=>{try{
    const{data,error}=await(up?sb.auth.signUp(cred):sb.auth.signInWithPassword(cred));if(error)throw error;
    $('pass').value='';note(up&&!data.session?'Controleer je e-mail om je account te bevestigen en log daarna in.':'');
  }catch(x){fail(x)}})};
$('guest').onclick=()=>busy($('login'),()=>run(sb.auth.signInAnonymously()));
$('join').onsubmit=e=>{e.preventDefault();busy($('join'),async()=>{if(await run(sb.rpc('join_club',{club_code:$('code').value}))){store.set('invite');$('code').value='';await load();show('vrienden')}})};
$('create').onsubmit=e=>{e.preventDefault();busy($('create'),async()=>{if(await run(sb.rpc('create_club',{club_name:$('cname').value.trim()}))){store.set('invite');$('cname').value='';await load();show('vrienden')}})};
$('invite').onclick=async()=>{const url=location.href.split('#')[0]+'#'+club.code,text=`Kom bij ${club.name} op Lightstick club! Code: ${club.code}`;
  if(navigator.share){try{await navigator.share({title:'Lightstick club',text,url});return}catch(e){if(e.name==='AbortError')return}}
  try{await navigator.clipboard.writeText(text+' '+url);note('Uitnodiging gekopieerd. Plak hem in een bericht aan je vrienden.')}catch{note('Stuur je vrienden deze link: '+url)}};
$('newcode').onclick=async()=>{if(confirm('Een nieuwe code maken? De oude uitnodiging werkt dan niet meer.')&&await run(sb.rpc('new_code')))load()};
$('leave').onclick=async()=>{if(confirm('Wil je deze club verlaten? Als jij het laatste lid bent, wordt de club met de chat verwijderd.')&&await run(sb.rpc('leave_club')))load()};
$('logout').onclick=()=>run(sb.auth.signOut({scope:'local'}));
$('wipe').onclick=async()=>{if(confirm('Je account, profiel en berichten definitief verwijderen? Dit kan niet ongedaan worden gemaakt.')&&await run(sb.rpc('delete_account')))await sb.auth.signOut({scope:'local'})};
$('send').onsubmit=async e=>{e.preventDefault();const text=$('draft').value.trim();if(!text)return;$('draft').value='';
  if(await run(sb.from('chat').insert({club_id:club.id,uid,text}))){await load();$('log').scrollTop=1e9}else if(!$('draft').value)$('draft').value=text};
for(const k of ['have','want'])$('f-'+k).onsubmit=e=>{e.preventDefault();const i=$('i-'+k),c=i.value.trim();if(!c)return;
  if(arr(me[k]).some(x=>norm(x)===norm(c))){i.value='';return}
  busy($('f-'+k),async()=>{if(await setCards(k,[...arr(me[k]),c]))i.value=''})};
TABS.forEach((t,i)=>{$('t-'+t).onclick=()=>show(t);$('t-'+t).onkeydown=e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d)show(TABS[(i+d+3)%3],true)}});
document.addEventListener('visibilitychange',()=>{if(!document.hidden)load()});
setInterval(()=>{if(!document.hidden&&club)load()},60000);

const code=location.hash.slice(1).toUpperCase();
if(/^[A-F0-9]{10}$/.test(code)){store.set('invite',code);history.replaceState(null,'',location.pathname)}
show('vrienden');
$('trial').hidden=!local;$('clubbox').hidden=local;$('logout').hidden=local;
if(!local&&!window.supabase){setView('none');note('De app kan niet laden. Controleer je internet en open hem opnieuw.')}
else{sb=local?localDb():supabase.createClient(cfg.url,cfg.key);sb.auth.onAuthStateChange((_,s)=>setTimeout(()=>session(s)))}
if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(console.error);
}
