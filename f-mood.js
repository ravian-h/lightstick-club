(window.Features=window.Features||[]).push(App=>{const{A,F,SCR,esc,btn,head,chip}=App;
const MOODS=['happy','calm','hyped','soft','tired','sad'];
/* title tracks only: title, artist */
const SONGS=[['Dynamite','BTS'],['Spring Day','BTS'],['Boy With Luv','BTS'],['How You Like That','BLACKPINK'],['Lovesick Girls','BLACKPINK'],['Pink Venom','BLACKPINK'],['Fancy','TWICE'],['Feel Special','TWICE'],['What Is Love?','TWICE'],['God’s Menu','Stray Kids'],['Maniac','Stray Kids'],['Super','SEVENTEEN'],['Don’t Wanna Cry','SEVENTEEN'],['Attention','NewJeans'],['Ditto','NewJeans'],['Super Shy','NewJeans'],['Love Dive','IVE'],['After Like','IVE'],['Next Level','aespa'],['Supernova','aespa'],['Antifragile','LE SSERAFIM'],['Love Shot','EXO'],['Psycho','Red Velvet'],['Tomboy','(G)I-DLE'],['Wannabe','ITZY']];
const obj=x=>x&&typeof x==='object'&&!Array.isArray(x);
const st=()=>{const s=App.store('mood',{days:{}});if(!obj(s.days))s.days={};return s};
const key=()=>{const d=new Date(),p=n=>String(n).padStart(2,'0');return `${d.getFullYear()}-${p(d.getMonth()+1)}-${p(d.getDate())}`};
const nice=k=>{const[y,m,d]=k.split('-').map(Number);return new Date(y,m-1,d).toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short'})};
const good=e=>obj(e)&&typeof e.t==='string'&&e.t;
const today=()=>{const e=st().days[key()];return good(e)?e:null};
const hash=s=>{let h=0;for(const c of s)h=(h*31+c.charCodeAt(0))>>>0;return h};
/* made-up pick for a club member, same all day; prefers groups they like */
const theirs=x=>{const h=hash(x.id+key()),mine=SONGS.filter(s=>(x.groups||[]).includes(s[1])),from=mine.length?mine:SONGS,s=from[h%from.length];return{t:s[0],a:s[1],m:MOODS[(h>>>5)%MOODS.length]}};
const row=(who,e,extra='')=>`<div class="item mood-row"><div><span class="s">${who}</span><b>${esc(e.t)}</b><span class="s">${[e.a&&esc(e.a),MOODS.includes(e.m)&&'feeling '+e.m].filter(Boolean).join(', ')}</span></div>${extra}</div>`;
let edit=false,err='',sure='';
const field=(k,label,ph)=>`<label class="mood-label" for="f-${k}">${label}</label><div class="line"><input id="f-${k}" data-f="${k}" value="${esc(App.S.f[k]||'')}" maxlength="60" autocomplete="off" placeholder="${ph}"></div>`;

App.slot('club',()=>{edit=false;err=sure='';const e=today();return `<button type="button" class="item top" data-a="go" data-v="x-mood"><div><b>Song of the day</b><span class="s mood-cut">${e?esc(e.t):'What are you listening to?'}</span></div><span class="txt">Open</span></button>`});

SCR['x-mood']=()=>{const s=st(),e=today(),f=App.S.f,crew=App.crew(),past=Object.keys(s.days).filter(k=>/^\d{4}-\d\d-\d\d$/.test(k)&&k<key()&&good(s.days[k])).sort().reverse();
const form=`<form class="mood-form" data-s="mood_save">${field('mood_t','Song','Song title')}${field('mood_a','Artist','Artist or group')}<div class="chips" role="group" aria-label="Mood">${MOODS.map(m=>chip('mood_pick',m)(f.mood_m===m)).join('')}</div>${err?`<p class="err" role="alert">${err}</p>`:''}<button class="main wide">Save today’s song</button>${e?btn('mood_cancel','Cancel'):''}</form>`;
return [`${head('Song of the day',btn('go','Back','club'))}${e&&!edit?`${row('You, today',e,btn('mood_edit','Change'))}`:`<p class="lead">What are you listening to today?</p>${form}`}
<h2 class="mood-h">Your club today</h2>${crew.length?crew.map(x=>row(esc(x.nick),theirs(x))).join(''):'<p class="s">No club members yet.</p>'}
<h2 class="mood-h">Your diary</h2>${past.length?past.map(k=>row(nice(k),s.days[k],btn('mood_del',sure===k?'Sure?':'Remove',k,'txt',`aria-label="${sure===k?'Confirm removing':'Remove'} ${nice(k)}"`))).join(''):'<p class="s">Past days show up here. Only you can see them, and they stay on this device.</p>'}`]};

A.mood_pick=m=>{const f=App.S.f;f.mood_m=f.mood_m===m?'':m;err=''};
A.mood_edit=()=>{const e=today(),f=App.S.f;if(e){f.mood_t=e.t;f.mood_a=e.a;f.mood_m=e.m}edit=true};
A.mood_cancel=()=>{const f=App.S.f;f.mood_t=f.mood_a=f.mood_m='';edit=false;err=''};
A.mood_del=k=>{if(sure!==k){sure=k;return}sure='';delete st().days[k]};
F.mood_save=()=>{const f=App.S.f,t=String(f.mood_t||'').trim().slice(0,60),a=String(f.mood_a||'').trim().slice(0,60),m=MOODS.includes(f.mood_m)?f.mood_m:'';
 if(!t||!a)err='Add the song and the artist.';else if(!m)err='Pick a mood.';else{const d=st().days;d[key()]={t,a,m};Object.keys(d).sort().slice(0,-60).forEach(k=>delete d[k]);f.mood_t=f.mood_a=f.mood_m='';edit=false;err=''}
 App.render()};
});
