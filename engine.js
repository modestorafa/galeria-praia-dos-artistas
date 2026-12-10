/* motor do zoom infinito: estado global + fábrica de salas + corrente contínua */
const $=id=>document.getElementById(id);
const vp=$('viewport'), world=$('world'), caption=$('caption'), depthEl=$('depth'),
      card=$('card'), toast=$('toast');
const N=ARTWORKS.length, C=0.34, F=1/C, LOGF=Math.log(F);
const BEACH={title:'Praia dos Artistas',seed:88,p:['#0a3d4d','#3fb0b4','#dcc793'],motif:'beachpav'};
const BEACH1={title:'Praia dos Artistas',seed:88,p:['#0a3d4d','#3fb0b4','#dcc793'],motif:'beach'};
const RM=(typeof matchMedia==='function')&&matchMedia('(prefers-reduced-motion: reduce)').matches;
const DRIFT=RM?0:0.12;                 /* velocidade de deriva (nível/s) */
let W=Math.pow(F,2), p=2, depth=0;     /* corrente: raiz visual ~F²·(sala atual) */
let v=0, vTarget=0, cardOpen=false, paused=false, lastInput=0, lastRoomAi=-1;
let chain=[], UID=0;

function makeScene(ai){
  const a=ARTWORKS[ai];
  const s=document.createElement('section'); s.className='scene'; s.dataset.ai=ai;
  const walls=document.createElement('div'); walls.className='walls';
  if(a.stage==='beach'){
    const u=document.createElement('div'); u.className='beachunder';
    walls.style.background=`#0a0a0f url("data:image/svg+xml,${encodeURIComponent(svgFor(a))}") center/cover no-repeat`;
    s.appendChild(u);
  }else{
    walls.style.background=`radial-gradient(120% 90% at 50% 8%, ${a.p[0]}55, #0a0a0f 74%)`;
  }
  s.appendChild(walls);
  const li=(ai+3)%N, ri=(ai+5)%N;
  const lbl=x=>'Ver '+(x.price==null?'detalhes: ':'preço: ')+x.title;
  const L=document.createElement('button'); L.className='art sideL'; L.dataset.ai=li;
  L.setAttribute('aria-label',lbl(ARTWORKS[li])); fill(L,ARTWORKS[li]);
  const R=document.createElement('button'); R.className='art sideR'; R.dataset.ai=ri;
  R.setAttribute('aria-label',lbl(ARTWORKS[ri])); fill(R,ARTWORKS[ri]);
  const pw=document.createElement('div'); pw.className='pw';
  const nxt=ARTWORKS[(ai+1)%N];
  const tag=document.createElement('button'); tag.className='tag'; tag.dataset.ai=(ai+1)%N;
  tag.setAttribute('aria-label',lbl(nxt));
  tag.textContent='À frente: '+nxt.title+(nxt.price==null?'':' — '+fmt(nxt.price));
  const plq=document.createElement('button'); plq.className='plaque'; plq.dataset.ai=ai;
  plq.setAttribute('aria-label',lbl(a));
  plq.textContent=a.title+' · '+a.artist+', '+a.year;
  s.appendChild(L); s.appendChild(R); s.appendChild(pw); s.appendChild(tag); s.appendChild(plq);
  s._pw=pw; s._ai=ai; s._pi=ai+2; s._own=1; s._uid=++UID;
  return s;
}
function appendChild(parent,child){ parent.appendChild(child); child._parent=parent; return child; }
function accOf(i){                    /* escala acumulada da cena na posicao i da corrente */
  return Math.pow(C,i);
}

/* ======== mapa de salas do site ========
   caminho principal: 0 praia · 1 vestíbulo · 2..7 obras (ciclo da viagem)
   salas laterais (teleporte): 'acervo' · 'sobre' · 'hist'                */
function nextOf(pi){
  if(pi===0)return 1;
  if(pi===1)return 2;
  if(typeof pi==='number'){ if(pi>=2&&pi<7)return pi+1; if(pi===7)return 2; }
  return null;                                   /* salas laterais são folhas */
}
function prevOf(pi){
  if(typeof pi==='number'){
    if(pi===0)return null;
    if(pi===1)return 0;
    if(pi===2)return 1;
    return pi-1;
  }
  return 1;                                      /* lateral -> volta ao vestíbulo */
}
function isArt(pi){return typeof pi==='number'&&pi>=2;}

/* --- fábrica de salas --- */
function makeBeach(){
  const s=document.createElement('section'); s.className='scene';
  const walls=document.createElement('div'); walls.className='walls beachwall';
  walls.style.background='#0a0a0f url("data:image/svg+xml,'+encodeURIComponent(svgFor(BEACH))+'") center/cover no-repeat';
  s.appendChild(walls);
  const pw=document.createElement('div'); pw.className='pw facade';
  const tag=document.createElement('button'); tag.className='tag'; tag.dataset.tp='1';
  tag.setAttribute('aria-label','Entrar na galeria'); tag.textContent='Entrar na galeria de vidro';
  s.appendChild(pw); s.appendChild(tag);
  s._pw=pw; s._pi=0; s._own=1; s._uid=++UID; return s;
}
function makeLobby(){
  const s=document.createElement('section'); s.className='scene lobby';
  const wall=document.createElement('div'); wall.className='lobbywall'; s.appendChild(wall);
  const pw=document.createElement('div'); pw.className='pw portal';
  const tag=document.createElement('button'); tag.className='tag'; tag.dataset.tp='2';
  tag.setAttribute('aria-label','Entrar na exposição imersiva'); tag.textContent='Entrar na exposição imersiva';
  s.appendChild(pw); s.appendChild(tag);
  [['acervo','Acervo & Mercado','dl'],['hist','Acervo completo & histórico','dr'],
   ['sobre','Sobre a galeria','dc']].forEach(d=>{
    const b=document.createElement('button'); b.className='door '+d[2]; b.dataset.tp=d[0];
    b.setAttribute('aria-label','Ir para '+d[1]);
    const fr=document.createElement('span'); fr.className='doorframe '+d[0];
    const lb=document.createElement('span'); lb.className='doorlabel'; lb.textContent=d[1];
    b.appendChild(fr); b.appendChild(lb); s.appendChild(b);
  });
  s._pw=pw; s._pi=1; s._own=1; s._uid=++UID; return s;
}
function makeStaticRoom(kind){
  const s=document.createElement('section'); s.className='scene room'; s.dataset.room=kind;
  const wall=document.createElement('div'); wall.className='roomwall glassview'; s.appendChild(wall);
  const panel=document.createElement('div'); panel.className='panel';
  const B=window.__BUILD;
  panel.innerHTML= kind==='acervo'?B.acervo(): kind==='sobre'?B.sobre(): B.hist();
  s.appendChild(panel); B.wire(panel);
  const back=document.createElement('button'); back.className='tag backdoor'; back.dataset.tp='1';
  back.setAttribute('aria-label','Voltar ao vestíbulo'); back.textContent='← voltar ao vestíbulo';
  s.appendChild(back);
  s._pw=null; s._pi=kind; s._own=1; s._uid=++UID; return s;
}
function makeRoom(pi){
  if(pi===0)return makeBeach();
  if(pi===1)return makeLobby();
  if(isArt(pi))return makeScene(pi-2);
  return makeStaticRoom(pi);
}

/* --- reciclagem da corrente (contínua, sem salto visual) --- */
function slide(){                      /* solta a raiz; a sala seguinte vira a nova base */
  appendChild(world,chain[1]);
  W*=C;
  world.removeChild(chain[0]);
  chain.shift(); p--;
}
function addParent(){                  /* costura a sala anterior como novo fundo */
  const A=makeRoom(prevOf(chain[0]._pi));
  appendChild(A._pw,chain[0]);
  world.insertBefore(A,chain[0]);
  chain.unshift(A); p++;
  W*=F;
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
    appendChild(last._pw,s); chain.push(s);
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
    t='<strong>'+cur.title+'</strong> · '+cur.artist+', '+cur.year;
  }
  else if(pi==='acervo')t='<strong>Acervo & Mercado</strong> · sala estática com vista para a praia';
  else if(pi==='sobre')t='<strong>Sobre a galeria</strong>';
  else t='<strong>Acervo completo & histórico</strong>';
  caption.innerHTML='Você está em: '+t;
  depthEl.textContent='nível '+depth;
  depthEl.classList.add('flash'); setTimeout(()=>depthEl.classList.remove('flash'),260);
  navMark(pi);
}

/* --- teletransporte (Endless Paper: teleporta, depois assenta) --- */
function teleport(key){
  const pi=(key==='acervo'||key==='sobre'||key==='hist')?key:+key;
  if(typeof closeCard==='function')closeCard();
  chain.forEach(s=>{if(s._parent)s._parent.removeChild(s);});
  world.textContent=''; chain=[];
  const back=[]; let q=pi;
  while(q!=null&&back.length<3){back.unshift(q);q=prevOf(q);}
  back.forEach(q=>{
    const s=makeRoom(q);
    if(chain.length)appendChild(chain[chain.length-1]._pw,s); else appendChild(world,s);
    chain.push(s);
  });
  p=chain.length-1; W=Math.pow(F,p)*1.22; v=-0.55; vTarget=-0.55;
  depth=(typeof pi==='number')?pi:2;
  lastRoomAi=chain[p]._ai;
  maintain(); roomChanged(); lastInput=nowMs();
  vp.classList.remove('tp'); void vp.offsetWidth; vp.classList.add('tp');
}
function navMark(pi){
  const k=(pi===0||pi===1)?'0':(isArt(pi)?'2':pi);
  document.querySelectorAll('#siteNav button').forEach(b=>
    b.classList.toggle('on',b.dataset.tp===String(k)));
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
  if(nextOf(chain[p]._pi)==null)W=Math.min(W,Math.pow(F,p)*1.5);  /* folha: espiar a porta, sem atravessar */
  let g=0;
  while(g++<8){
    if(chain[p+1]&&W*accOf(p+1)>=1){p++;depth++;continue;}
    if(p>0&&W*accOf(p-1)<=1){p--;depth--;continue;}
    break;
  }
  maintain();
  world.style.setProperty('--w',W.toFixed(6));
  if(chain[p]._ai!==lastRoomAi){lastRoomAi=chain[p]._ai;roomChanged();}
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
  $('cardMeta').textContent=a.artist+' · '+a.year+' · '+a.medium;
  if(a.price==null){
    $('cardPrice').textContent='Cenário de abertura · não é uma obra à venda';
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
  if(e.target&&e.target.closest&&e.target.closest('.panel'))return;   /* painel rola sozinho */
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
  const t=e.target&&e.target.closest?e.target.closest('.art,.tag,.plaque,.walls,.door'):null;
  if(!t)return;
  if(t.dataset.tp!=null){teleport(t.dataset.tp);return;}
  if(t.classList.contains('walls')){
    const sc=e.target.closest('.scene');
    if(sc&&sc.dataset.ai!=null){openCard(+sc.dataset.ai);}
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

/* --- montagem inicial --- */
(function init(){
  [0,1,2,3].forEach(q=>{
    const s=makeRoom(q);
    if(chain.length)appendChild(chain[chain.length-1]._pw,s); else appendChild(world,s);
    chain.push(s);
  });
  p=0; W=1; depth=0; lastRoomAi=chain[0]._ai;
  maintain(); roomChanged();
  world.style.setProperty('--w',W.toFixed(6));
  const rs=document.documentElement.style;
  rs.setProperty('--praia','url("data:image/svg+xml,'+encodeURIComponent(svgFor(BEACH1))+'") center 38%/cover no-repeat');
  rs.setProperty('--praia30','url("data:image/svg+xml,'+encodeURIComponent(svgFor(BEACH1))+'") center 30%/cover no-repeat');
})();

/* --- gancho de teste (inofensivo no navegador) --- */
if(typeof window!=='undefined')window.__G={
  tick(ms){__sim+=ms;frame(__sim);},
  setVT(x){vTarget=clamp(x,-2.6,2.6);},
  accOf, slideF:slide, addParentF:addParent,
  openCard, closeCard, pause(x){paused=!!x;},
  st(){return {W,p,depth,len:chain.length,
    visCur:W*accOf(p), visNext:W*accOf(p+1),
    ais:chain.map(s=>s._ai), pis:chain.map(s=>s._pi), owns:chain.map(s=>s._own), cardOpen, ai:chain[p]._ai, pi:chain[p]._pi,
    vis:chain.map((s,i)=>({u:s._uid,v:W*accOf(i)}))};},
  teleport(k){teleport(k);},
};
