/* motor do zoom infinito v4: cada sala é a fotografia real da obra e o quadro
   vira a passagem para a próxima — os quadros se aninham, um dentro do outro.
   Mecânica inspirada em Endless Paper (mergulho contínuo, sem cortes).
   Salas da viagem: 0 praia · 1 vestíbulo · 2..N+1 obras · passeio: salas decoradas */
const $=id=>document.getElementById(id);
const vp=$('viewport'), world=$('world'), caption=$('caption'), depthEl=$('depth'),
      card=$('card'), toast=$('toast');
const N=ARTWORKS.length;
const BEACH={title:'Praia dos Artistas',seed:88,p:['#0a3d4d','#3fb0b4','#dcc793'],motif:'beachpav'};
const BEACH1={title:'Praia dos Artistas',seed:88,p:['#0a3d4d','#3fb0b4','#dcc793'],motif:'beach'};
const RM=(typeof matchMedia==='function')&&matchMedia('(prefers-reduced-motion: reduce)').matches;
const DRIFT=RM?0:0.12;                 /* velocidade de deriva (nível/s) */
let W=1, p=0, depth=0;
let v=0, vTarget=0, cardOpen=false, paused=false, lastInput=0, lastRoomKey='';
let chain=[], UID=0;

function boxA(){const w=vp.clientWidth||innerWidth,h=vp.clientHeight||innerHeight;return w/h}

/* ===== geometria: foto cobre a sala; o quadro (fr) vira o portal central ===== */
function pwBox(pa,A){
  let Pw,Ph;
  if(pa>=A){Pw=62;Ph=Pw*A/pa;}else{Ph=62;Pw=Ph*pa/A;}
  if(Pw>86){Ph*=86/Pw;Pw=86;}
  if(Ph>86){Pw*=86/Ph;Ph=86;}
  return {Pw,Ph,s:Math.max(100/Pw,100/Ph)};
}
function artGeo(a){
  const A=boxA(), pa=a.pa||0.8;
  if(a.full) return {full:1,Pw:80,Ph:80,s:1.25};
  const fr=a.fr||[0,0,100,100], b=pwBox(pa,A);
  const bgW=b.Pw/(fr[2]/100), bgH=bgW*A/pa;
  const cx=fr[0]+fr[2]/2, cy=fr[1]+fr[3]/2;
  let px=(50-cx*bgW/100)/(100-bgW)*100, py=(50-cy*bgH/100)/(100-bgH)*100;
  px=Math.max(-500,Math.min(500,px)); py=Math.max(-500,Math.min(500,py));
  return {Pw:b.Pw,Ph:b.Ph,s:b.s,bgW,bgH,px,py};
}
function sizeScene(s){
  let g=null;
  if(s._kind==='art'||s._kind==='pass-photo'){
    const a=ARTWORKS[s._ai]; g=artGeo(a);
    s._bg.style.background=g.full
      ?`#0a0a0f url("${a.img}") center/cover no-repeat`
      :`#0a0a0f url("${a.img}") ${g.px}% ${g.py}% / ${g.bgW}% ${g.bgH}% no-repeat`;
  }else if(s._kind==='pass-css'){
    const r=PASSEIO[s._pass], a=ARTWORKS[r.ai];
    g=pwBox(a.pa||0.8,boxA());
    if(!s._decor){s._decor=document.createElement('div');s._decor.className='rroom';
      s._decor.style.background=`#0e0c0a url("data:image/svg+xml,${encodeURIComponent(svgRoom(r.style))}") center/cover no-repeat`;
      s.appendChild(s._decor);}
  }
  if(g){
    if(!s._pw){s._pw=document.createElement('div');s._pw.className='pw artframe';
      s._pw.setAttribute('aria-label','Quadro: mergulhe para entrar');s.appendChild(s._pw);}
    s._pw.style.left='50%';s._pw.style.top='50%';
    s._pw.style.width=g.Pw+'%';s._pw.style.height=g.Ph+'%';
    s._sFill=g.s; s._geo=g; if(s._child)fitChild(s);
  }
}
function fitChild(s){ const g=s._geo; if(!g||!s._child)return;
  s._child.style.width=(10000/(g.Pw*g.s)).toFixed(3)+'%';
  s._child.style.height=(10000/(g.Ph*g.s)).toFixed(3)+'%';
}
function attach(parent,child){
  if(parent._pw){parent._pw.appendChild(child);parent._child=child;fitChild(parent);}
  else{child.style.width='';child.style.height='';parent.appendChild(child);}
  child._parent=parent; return child;
}
function accs(){let acc=1;for(const s of chain){s._acc=acc;acc/=(s._sFill||2.94);}}

/* ===== mapa de salas =====
   viagem: 0 praia · 1 vestíbulo · 2..N+1 obras · passeio: N+2..N+1+P salas decoradas
   salas estáticas (folhas): 'mercado' · 'sobre' · 'acervo'                        */
const P=PASSEIO.length;
function nextOf(pi){
  if(pi===0)return 1;
  if(pi===1)return 2;
  if(typeof pi==='number'){
    if(pi>=2&&pi<N+2)return pi===N+1?2:pi+1;
    if(pi>=N+2&&pi<N+1+P)return pi===N+1+P?N+2:pi+1;
  }
  return null;
}
function prevOf(pi){
  if(typeof pi==='number'){
    if(pi===0)return null;
    if(pi===1)return 0;
    if(pi===2)return 1;
    if(pi===N+2)return 1;
    return pi-1;
  }
  return 1;
}
const isArt=pi=>typeof pi==='number'&&pi>=2&&pi<N+2;
const isPass=pi=>typeof pi==='number'&&pi>=N+2&&pi<N+2+P;

/* --- fábricas --- */
function makeBeach(){
  const s=document.createElement('section'); s.className='scene root beachscene';
  const bg=document.createElement('div'); bg.className='bg beachbg';
  bg.style.background='#0a0a0f url("data:image/svg+xml,'+encodeURIComponent(svgFor(BEACH))+'") center/cover no-repeat';
  s.appendChild(bg);
  const uw=document.createElement('div'); uw.className='beachunder';
  uw.style.background=bg.style.background; s.insertBefore(uw,bg);
  const pw=document.createElement('div'); pw.className='pw facade';
  pw.style.left='50%'; pw.style.top='46%'; pw.style.width='46%'; pw.style.height='60%';
  const tag=document.createElement('button'); tag.className='tag'; tag.dataset.tp='1';
  tag.setAttribute('aria-label','Entrar na galeria'); tag.textContent='Entrar na galeria de vidro';
  s.appendChild(pw); s.appendChild(tag);
  s._pw=pw; s._pi=0; s._kind='beach'; s._sFill=Math.max(100/46,100/60); s._uid=++UID;
  return s;
}
function makeLobby(){
  const s=document.createElement('section'); s.className='scene lobby';
  const wall=document.createElement('div'); wall.className='lobbywall'; s.appendChild(wall);
  const pw=document.createElement('div'); pw.className='pw portal';
  pw.style.left='50%'; pw.style.top='46%'; pw.style.width='40%'; pw.style.height='50%';
  const tag=document.createElement('button'); tag.className='tag'; tag.dataset.tp='2';
  tag.setAttribute('aria-label','Entrar na viagem'); tag.textContent='Entrar na viagem pelas obras';
  s.appendChild(pw); s.appendChild(tag);
  [['passeio','Passeio pelas salas','dl'],['mercado','Mercado','dr'],
   ['acervo','Acervo','dr2'],['sobre','Sobre a galeria','dc']].forEach(d=>{
    const b=document.createElement('button'); b.className='door '+d[2]; b.dataset.tp=d[0];
    b.setAttribute('aria-label','Ir para '+d[1]);
    const fr=document.createElement('span'); fr.className='doorframe '+d[0];
    const lb=document.createElement('span'); lb.className='doorlabel'; lb.textContent=d[1];
    b.appendChild(fr); b.appendChild(lb); s.appendChild(b);
  });
  s._pw=pw; s._pi=1; s._kind='lobby'; s._sFill=2.5; s._uid=++UID; return s;
}
function makeStaticRoom(kind){
  const s=document.createElement('section'); s.className='scene room'; s.dataset.room=kind;
  const wall=document.createElement('div'); wall.className='roomwall glassview'; s.appendChild(wall);
  const panel=document.createElement('div'); panel.className='panel';
  const B=window.__BUILD;
  panel.innerHTML= kind==='mercado'?B.mercado(): kind==='sobre'?B.sobre(): B.acervo();
  s.appendChild(panel); B.wire(panel);
  const back=document.createElement('button'); back.className='tag backdoor'; back.dataset.tp='1';
  back.setAttribute('aria-label','Voltar ao vestíbulo'); back.textContent='← voltar ao vestíbulo';
  s.appendChild(back);
  s._pw=null; s._pi=kind; s._kind='static'; s._sFill=2.94; s._uid=++UID; return s;
}
function makeScene(ai,pi,kind,passIdx){
  const a=ARTWORKS[ai];
  const s=document.createElement('section'); s.className='scene artscene'; s.dataset.ai=ai;
  s._bg=document.createElement('div'); s._bg.className='bg'; s.appendChild(s._bg);
  if(kind!=='pass-css'){
    const plq=document.createElement('button'); plq.className='plaque'; plq.dataset.ai=ai;
    plq.setAttribute('aria-label','Ver '+(a.price==null?'detalhes: ':'preço: ')+a.title);
    plq.textContent=a.title+' · '+a.artist;
    s.appendChild(plq);
  }
  s._kind=kind||'art'; s._ai=ai; s._pi=(pi==null)?(ai+2):pi; s._pass=passIdx;
  sizeScene(s); s._uid=++UID; return s;
}
function makePassRoom(k){
  const r=PASSEIO[k];
  const s=makeScene(r.ai,N+2+k, r.t==='photo'?'pass-photo':'pass-css', k);
  if(r.t==='css'){
    const nm=document.createElement('button'); nm.className='plaque passname';
    nm.textContent=r.name;
    s.appendChild(nm);
  }
  return s;
}
function makeRoom(pi){
  if(pi===0)return makeBeach();
  if(pi===1)return makeLobby();
  if(isArt(pi))return makeScene(pi-2,pi,'art');
  if(isPass(pi))return makePassRoom(pi-N-2);
  return makeStaticRoom(pi);
}

/* ===== reciclagem da corrente (contínua, sem salto visual) ===== */
function slide(){ const s0=chain[0];
  const c1=chain[1]; c1.style.width=''; c1.style.height=''; world.appendChild(c1); c1._parent=world;
  W/=s0._sFill; world.removeChild(s0); chain.shift(); p--; accs();
}
function addParent(){
  const A=makeRoom(prevOf(chain[0]._pi));
  attach(A,chain[0]);
  world.insertBefore(A,chain[0]);
  chain.unshift(A); p++; accs(); W*=A._sFill;
}
function maintain(){
  let g=0;
  while(p>3&&g++<8) slide();
  g=0;
  while(p<2&&g++<8&&prevOf(chain[0]._pi)!=null) addParent();
  g=0;
  while(chain.length-1<p+3&&g++<8){
    const nx=nextOf(chain[chain.length-1]._pi);
    if(nx==null)break;
    const last=chain[chain.length-1], s=makeRoom(nx);
    attach(last,s); chain.push(s);
  }
  g=0;
  while(chain.length-1>p+3&&g++<8){const s=chain.pop(); s._parent&&s._parent.removeChild(s);}
}
function roomChanged(){
  const pi=chain[p]._pi; let t;
  if(pi===0)t='<strong>Praia dos Artistas</strong> · Boca do Rio, Salvador-BA — mergulhe para entrar na galeria';
  else if(pi===1)t='<strong>Vestíbulo de vidro</strong> · mergulhe pelo portal central ou escolha uma sala';
  else if(isArt(pi)){
    const cur=ARTWORKS[chain[p]._ai];
    t='<strong>'+cur.title+'</strong> · '+cur.artist+' — mergulhe no quadro à frente';
  }
  else if(isPass(pi)){
    const r=PASSEIO[chain[p]._pass];
    t='<strong>Passeio · '+r.name+'</strong> — mergulhe no quadro para trocar de sala';
  }
  else if(pi==='mercado')t='<strong>Mercado</strong> · preços de referência, sem a viagem';
  else if(pi==='sobre')t='<strong>Sobre a galeria</strong>';
  else t='<strong>Acervo</strong> · tudo o que já passou pela galeria';
  caption.innerHTML='Você está em: '+t;
  depthEl.textContent='nível '+depth;
  depthEl.classList.add('flash'); setTimeout(()=>depthEl.classList.remove('flash'),260);
  navMark(pi);
}
/* --- teletransporte (Endless Paper: teleporta, depois assenta) --- */
function teleport(key){
  const pi=(key==='mercado'||key==='sobre'||key==='acervo')?key:
          key==='passeio'?(N+2):+key;
  if(typeof closeCard==='function')closeCard();
  chain.forEach(s=>{if(s._parent)s._parent.removeChild(s);});
  world.textContent=''; chain=[];
  const back=[]; let q=pi;
  while(q!=null&&back.length<3){back.unshift(q);q=prevOf(q);}
  back.forEach(q=>{
    const s=makeRoom(q);
    if(chain.length)attach(chain[chain.length-1],s); else world.appendChild(s);
    chain.push(s);
  });
  p=chain.length-1;
  let wf=1; for(let i=0;i<p;i++)wf*=chain[i]._sFill;
  W=wf*1.22; v=-0.55; vTarget=-0.55;
  depth=(typeof pi==='number')?pi:2;
  accs();
  lastRoomKey='';
  maintain(); roomChanged(); lastInput=nowMs();
  vp.classList.remove('tp'); void vp.offsetWidth; vp.classList.add('tp');
}
function navMark(pi){
  const k=(pi===0||pi===1)?'0':isArt(pi)?'2':isPass(pi)?'passeio':String(pi);
  document.querySelectorAll('#siteNav button').forEach(b=>
    b.classList.toggle('on',b.dataset.tp===k));
}
/* --- relógio e laço --- */
let __sim=0;
const nowMs=()=>(typeof performance!=='undefined'&&performance&&performance.now)?performance.now():__sim;
function clamp(x,a,b){return x<a?a:(x>b?b:x)}
function kick(d){ vTarget=clamp(vTarget+d,-2.6,2.6); lastInput=nowMs(); }
function frame(t){
  const dt=Math.min(.05,Math.max(0,(t-(frame._t||t))/1000))||0; frame._t=t;
  const idle=(t-lastInput)/1000;
  if(!cardOpen&&!paused){
    if(idle>5) vTarget+=(DRIFT-vTarget)*Math.min(1,dt*.5);
    else vTarget*=Math.exp(-dt*2.2);
    v+=(vTarget-v)*Math.min(1,dt*7);
    W*=Math.exp(v*dt);
  }
  if(chain[0]._pi===0&&p===0)W=Math.max(W,0.55);            /* raiz: a praia é o fim do dezoom */
  if(nextOf(chain[p]._pi)==null)W=Math.min(W,1.4/chain[p]._acc); /* folha: espiar, sem atravessar */
  let g=0;
  while(g++<8){
    if(chain[p+1]&&W*chain[p+1]._acc>=1){p++;depth++;continue;}
    if(p>0&&W*chain[p-1]._acc<=1){p--;depth--;continue;}
    break;
  }
  maintain();
  world.style.setProperty('--w',W.toFixed(6));
  const key=chain[p]._pi+(isPass(chain[p]._pi)?(':'+chain[p]._pass):'');
  if(key!==lastRoomKey){lastRoomKey=key;roomChanged();}
}
if(typeof requestAnimationFrame==='function'){
  const loop=t=>{frame(t);requestAnimationFrame(loop);};
  requestAnimationFrame(loop);
}
/* --- cartão, toast --- */
function openCard(i){
  const a=ARTWORKS[(i%N+N)%N];
  fill($('cardArt'),a);
  $('cardTitle').textContent=a.title;
  $('cardMeta').textContent=[a.artist,a.year,a.medium].filter(Boolean).join(' · ');
  if(a.price==null){
    $('cardPrice').textContent='Preço sob consulta';
    $('buyBtn').style.display='none';
  }else if(a.status==='vendido'){
    $('cardPrice').textContent='Vendida por '+fmt(a.soldFor);
    $('buyBtn').style.display='none';
  }else{
    $('cardPrice').textContent=fmt(a.price);
    $('buyBtn').style.display='';
  }
  $('cardProv').textContent=a.prov;
  card.classList.add('open'); cardOpen=true; v=0; vTarget=0;
}
function closeCard(){ card.classList.remove('open'); cardOpen=false; lastInput=nowMs(); }
let toastT=null;
function showToast(msg){ toast.textContent=msg; toast.classList.add('show');
  clearTimeout(toastT); toastT=setTimeout(()=>toast.classList.remove('show'),2400); }
$('buyBtn').addEventListener('click',()=>showToast('Protótipo: checkout integrado entra na versão final.'));
$('cardClose').addEventListener('click',closeCard);
card.addEventListener('click',e=>{if(e.target===card)closeCard();});
/* --- entrada: roda, toque, teclado --- */
vp.addEventListener('wheel',e=>{if(e.target&&e.target.closest&&e.target.closest('.panel'))return;e.preventDefault();if(e.deltaY)kick(e.deltaY*0.0011);},{passive:false});
const pts=new Map(); let pinchD=0, dragged=false, downY=0;
function pdist(){const a=[...pts.values()];return Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y)}
vp.addEventListener('pointerdown',e=>{
  if(e.target&&e.target.closest&&e.target.closest('.panel'))return;
  pts.set(e.pointerId,{x:e.clientX,y:e.clientY}); dragged=false; downY=e.clientY; lastInput=nowMs();
  if(pts.size===2)pinchD=pdist();
});
vp.addEventListener('pointermove',e=>{
  const pt=pts.get(e.pointerId); if(!pt)return;
  if(Math.abs(e.clientY-downY)>8)dragged=true;
  vp.classList.toggle('dragging',pts.size>0);
  if(pts.size===1){ const dy=e.clientY-pt.y; if(dy)kick(-dy*0.0045); }
  else if(pts.size===2){ pt.x=e.clientX; pt.y=e.clientY; const d=pdist();
    if(pinchD&&d){W*=d/pinchD;pinchD=d;v=0;vTarget=0;} lastInput=nowMs(); return; }
  pt.x=e.clientX; pt.y=e.clientY; lastInput=nowMs();
});
function pup(e){ pts.delete(e.pointerId); pinchD=0; vp.classList.remove('dragging'); lastInput=nowMs(); }
vp.addEventListener('pointerup',pup); vp.addEventListener('pointercancel',pup);
vp.addEventListener('click',e=>{
  if(dragged){dragged=false;return;}
  const t=e.target&&e.target.closest?e.target.closest('.art,.tag,.plaque,.bg,.door'):null;
  if(!t)return;
  if(t.dataset.tp!=null){teleport(t.dataset.tp);return;}
  if(t.classList.contains('bg')){
    const sc=e.target.closest('.scene');
    if(sc&&sc.dataset.ai!=null)openCard(+sc.dataset.ai);
    return;
  }
  if(t.dataset.ai!=null)openCard(+t.dataset.ai);
});
window.addEventListener('keydown',e=>{
  if(e.key==='Escape'){closeCard();return;}
  if(e.key===' '){e.preventDefault();paused=!paused;showToast(paused?'Deriva pausada.':'Deriva retomada.');return;}
  if(e.key==='ArrowDown'||e.key==='s'||e.key==='S'){e.preventDefault();kick(.9);}
  if(e.key==='ArrowUp'||e.key==='w'||e.key==='W'){e.preventDefault();kick(-.9);}
});
let rzT=null;
addEventListener('resize',()=>{
  clearTimeout(rzT);
  rzT=setTimeout(()=>{
    chain.forEach(s=>{sizeScene(s);});
    accs();
  },160);
});
/* --- decoração das salas do passeio (SVG embutido) --- */
function svgRoom(style){
  const F='#8a5a33',F2='#6d4426';
  let wall='#e8dfcf',floor=F,extra='';
  if(style==='visitas'){wall='#e8dfcf';}
  if(style==='baiana'){wall='#14524f';
    extra=`<pattern id="az" width="46" height="46" patternUnits="userSpaceOnUse">
      <rect width="46" height="46" fill="#14524f"/><circle cx="23" cy="23" r="13" fill="none" stroke="#e9e2d2" stroke-width="2.6" opacity=".5"/></pattern>`;}
  if(style==='flores'){wall='#7d8b6f';}
  if(style==='varanda'){wall='#c97b52';}
  if(style==='silencio'){wall='#1d1a2f';}
  if(style==='salao'){wall='#5a2333';}
  if(style==='bronze'){wall='#3a2f22';}
  let top='';
  if(style==='varanda'){top=`<rect x="60" y="30" width="180" height="150" rx="8" fill="#ffe9c4" opacity=".85"/>
    <rect x="560" y="30" width="180" height="150" rx="8" fill="#ffe9c4" opacity=".85"/>
    <rect x="330" y="470" width="140" height="70" fill="#3a2415" opacity=".8"/>
    <line x1="330" y1="470" x2="470" y2="470" stroke="#d9b98a" stroke-width="6"/>`;}
  if(style==='visitas'){top=`<ellipse cx="150" cy="440" rx="90" ry="70" fill="#4a3a22"/>
    <rect x="70" y="440" width="160" height="60" rx="18" fill="#5d4a2c"/>
    <ellipse cx="650" cy="450" rx="60" ry="80" fill="#3f5a35"/>
    <path d="M650 530 q-46 -90 0 -150 q46 60 0 150" fill="#4a6a3d"/>`;}
  if(style==='baiana'){top=`<rect x="90" y="330" width="16" height="140" fill="#3a2415"/>
    <rect x="694" y="330" width="16" height="140" fill="#3a2415"/>
    <ellipse cx="98" cy="322" rx="14" ry="22" fill="#efc35b" opacity=".8"/>
    <ellipse cx="702" cy="322" rx="14" ry="22" fill="#efc35b" opacity=".8"/>`;}
  if(style==='flores'){top=`<rect x="580" y="360" width="150" height="90" fill="#4a3a22"/>
    <ellipse cx="655" cy="340" rx="52" ry="34" fill="#5d7a4a"/>
    <ellipse cx="120" cy="470" rx="54" ry="70" fill="#3f5a35"/>
    <path d="M120 540 q-40 -80 0 -132 q40 52 0 132" fill="#4a6a3d"/>`;}
  if(style==='silencio'){top=`<circle cx="180" cy="300" r="90" fill="#efc35b" opacity=".10"/>
    <circle cx="620" cy="300" r="90" fill="#efc35b" opacity=".10"/>
    <rect x="150" y="430" width="60" height="80" fill="#241b10"/>
    <rect x="590" y="430" width="60" height="80" fill="#241b10"/>`;}
  if(style==='salao'){top=`<rect x="70" y="430" width="90" height="90" fill="#2c1017"/>
    <rect x="640" y="430" width="90" height="90" fill="#2c1017"/>
    <rect x="0" y="392" width="800" height="8" fill="#b8935a" opacity=".55"/>`;}
  if(style==='bronze'){top=`<path d="M110 396 v-100 a55 55 0 0 1 110 0 v100 z" fill="#2c2418"/>
    <path d="M580 396 v-100 a55 55 0 0 1 110 0 v100 z" fill="#2c2418"/>
    <rect x="0" y="392" width="800" height="8" fill="#b8935a" opacity=".4"/>`;}
  const fillWall = style==='baiana'?'url(#az)':wall;
  return `<svg viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sala decorada">
    <defs>${style==='baiana'?`<pattern id="az" width="46" height="46" patternUnits="userSpaceOnUse">
      <rect width="46" height="46" fill="#14524f"/><circle cx="23" cy="23" r="13" fill="none" stroke="#e9e2d2" stroke-width="2.6" opacity=".5"/></pattern>`:''}</defs>
    <rect width="800" height="600" fill="${fillWall}"/>
    ${extra}
    ${top}
    <rect y="396" width="800" height="10" fill="#d8cdb8" opacity="${style==='silencio'?0.25:0.8}"/>
    <rect y="406" width="800" height="194" fill="${floor}"/>
    <path d="M0 406 L800 406 L800 600 L0 600 Z" fill="${floor}"/>
    <g stroke="${F2}" stroke-width="2" opacity=".5">
      <line x1="120" y1="600" x2="240" y2="406"/><line x1="340" y1="600" x2="380" y2="406"/>
      <line x1="560" y1="600" x2="520" y2="406"/><line x1="740" y1="600" x2="660" y2="406"/>
      <line x1="0" y1="470" x2="800" y2="470"/><line x1="0" y1="530" x2="800" y2="530"/>
    </g></svg>`;
}
/* --- montagem inicial --- */
(function init(){
  [0,1,2,3].forEach(q=>{
    const s=makeRoom(q);
    if(chain.length)attach(chain[chain.length-1],s); else world.appendChild(s);
    chain.push(s);
  });
  p=0; W=1; depth=0; accs();
  maintain(); roomChanged();
  world.style.setProperty('--w',W.toFixed(6));
  const rs=document.documentElement.style;
  rs.setProperty('--praia','url("data:image/svg+xml,'+encodeURIComponent(svgFor(BEACH1))+'") center 38%/cover no-repeat');
  rs.setProperty('--praia30','url("data:image/svg+xml,'+encodeURIComponent(svgFor(BEACH1))+'") center 30%/cover no-repeat');
})();
/* --- gancho de teste --- */
if(typeof window!=='undefined')window.__G={
  tick(ms){__sim+=ms;frame(__sim);},
  setVT(x){vTarget=clamp(x,-2.6,2.6);},
  openCard, closeCard, pause(x){paused=!!x;},
  st(){return {W,p,depth,len:chain.length,
    vis:chain.map((s,i)=>({u:s._uid,pi:s._pi,v:+(W*s._acc).toFixed(4),sf:+(s._sFill||0).toFixed(3)})),
    cardOpen, ai:chain[p]._ai, pi:chain[p]._pi};},
  teleport(k){teleport(k);},
};
