/* ===================== DADOS (troque aqui) =====================
   Obras fictícias de demonstração. Para usar as reais: troque os campos e
   adicione img:'caminho/foto.jpg' (a foto substitui a arte gerada). */
const ARTWORKS = [
  /* — viagem de volta: raízes/terra (antes da praia, no ciclo) — */
  {title:'Raiz Elétrica', artist:'Acervo da família', year:'2003', medium:'colagem e tinta mista',
   price:980, seed:61, p:['#24140c','#e76f51','#2a9d8f'], motif:'shards', coll:'Coleção Terra', status:'disponível',
   comps:[{d:'2021',h:'Leilão Casa Bahia (demo)',r:620},{d:'2024',h:'Leilão Costa Brasilis (demo)',r:780},{d:'2026-05',h:'Leilão Casa Bahia (demo)',r:900}],
   prov:'Procedência: acervo da família · recibo de arrematação arquivado'},
  {title:'Tríptico do Sertão', artist:'Acervo da família', year:'1962', medium:'têmpera sobre madeira',
   price:4900, seed:37, p:['#3a2415','#c1121f','#f4a261'], motif:'dunes', coll:'Coleção Terra', status:'disponível',
   comps:[{d:'2020',h:'Leilão Costa Brasilis (demo)',r:3200},{d:'2023',h:'Leilão Casa Bahia (demo)',r:4100},{d:'2026-05',h:'Leilão Casa Bahia (demo)',r:4600}],
   prov:'Procedência: acervo da família · recibo de arrematação arquivado'},
  /* — a viagem sai do mar aos poucos — */
  {title:'Maré de Graça', artist:'Acervo da família', year:'c. 1972', medium:'óleo sobre tela',
   price:3200, seed:11, p:['#0e3b43','#2a9d8f','#e9c46a'], motif:'waves', coll:'Coleção Maré', status:'disponível',
   comps:[{d:'2019',h:'Leilão Costa Brasilis (demo)',r:1400},{d:'2022',h:'Leilão Casa Bahia (demo)',r:1900},{d:'2026-11',h:'Leilão Bahia Arte (demo)',r:3100}],
   prov:'Procedência: acervo da família · recibo de arrematação arquivado'},
  {title:'Catedral de Conchas', artist:'Acervo da família', year:'1985', medium:'guache sobre papel',
   price:1850, seed:23, p:['#1d1a2f','#7b5ea7','#e0aaff'], motif:'orbs', coll:'Coleção Maré', status:'disponível',
   comps:[{d:'2021',h:'Leilão Casa Bahia (demo)',r:1250},{d:'2024',h:'Leilão Bahia Arte (demo)',r:1500},{d:'2026-11',h:'Leilão Bahia Arte (demo)',r:1750}],
   prov:'Procedência: acervo da família · recibo de arrematação arquivado'},
  {title:'Vento Norte', artist:'Acervo da família', year:'1998', medium:'acrílica sobre tela',
   price:2400, seed:49, p:['#0b2545','#3a7ca5','#dbe9ee'], motif:'strips', coll:'Coleção Maré', status:'disponível',
   comps:[{d:'2022',h:'Leilão Casa Bahia (demo)',r:1750},{d:'2024',h:'Leilão Costa Brasilis (demo)',r:2100},{d:'2026-11',h:'Leilão Bahia Arte (demo)',r:2300}],
   prov:'Procedência: acervo da família · recibo de arrematação arquivado'},
  {title:'Lua de Sal', artist:'Acervo da família', year:'1989', medium:'óleo sobre tela',
   price:5400, seed:73, p:['#10131a','#8d99ae','#efc35b'], motif:'ring', coll:'Coleção Noite', status:'vendido', soldFor:5400,
   comps:[{d:'2024',h:'Leilão Costa Brasilis (demo)',r:4800},{d:'2025',h:'Leilão Casa Bahia (demo)',r:5100}],
   prov:'Vendida em 09/2026 por R$ 5.400 (venda direta), preço ancorado no leilão de 2025 (R$ 5.100). Última obra da Coleção Noite — coleção esgotada.'}
];

function svgFor(a){
  const r=mulberry32(a.seed),rnd=(mn,mx)=>mn+r()*(mx-mn);
  const[c0,c1,c2]=a.p;let s='';
  if(a.motif==='waves'){for(let i=0;i<6;i++){const y=rnd(110,560);
    s+=`<path d="M0 ${y} Q 200 ${y-rnd(25,130)} 400 ${y} T 800 ${y}" fill="none" stroke="${i%2?c2:c1}" stroke-width="${rnd(6,26)}" opacity="${rnd(.4,.95).toFixed(2)}"/>`;}}
  else if(a.motif==='orbs'){for(let i=0;i<14;i++){
    s+=`<circle cx="${rnd(40,760)}" cy="${rnd(60,540)}" r="${rnd(14,95)}" fill="${[c1,c2,'#f5f0e6'][i%3]}" opacity="${rnd(.25,.85).toFixed(2)}"/>`;}}
  else if(a.motif==='strips'){for(let i=0;i<9;i++){const x=rnd(0,760);
    s+=`<rect x="${x}" y="0" width="${rnd(18,70)}" height="600" fill="${i%2?c2:c1}" opacity="${rnd(.3,.9).toFixed(2)}" transform="rotate(${rnd(-6,6).toFixed(1)} ${x} 300)"/>`;}}
  else if(a.motif==='dunes'){for(let k=0;k<4;k++){
    s+=`<path d="M0 ${520-k*95} Q 200 ${390-k*95+rnd(-45,45)} 420 ${480-k*95} T 800 ${440-k*95} L800 600 L0 600 Z" fill="${k%2?c1:c2}" opacity="${(.5+k*.13).toFixed(2)}"/>`;}}
  else if(a.motif==='shards'){for(let i=0;i<10;i++){
    s+=`<polygon points="${rnd(0,800)},${rnd(0,600)} ${rnd(0,800)},${rnd(0,600)} ${rnd(0,800)},${rnd(0,600)}" fill="${i%2?c1:c2}" opacity="${rnd(.3,.9).toFixed(2)}"/>`;}}
  else if(a.motif==='ring'){const cx=rnd(320,480),cy=rnd(220,380);
    for(let k=5;k>0;k--){s+=`<circle cx="${cx}" cy="${cy}" r="${k*52+rnd(-8,8)}" fill="${k%2?c1:c2}" opacity="${(.28+k*.12).toFixed(2)}"/>`;}
    s+=`<circle cx="${cx}" cy="${cy}" r="46" fill="#f5f0e6" opacity=".9"/>`;}
  
  else if(a.motif==='beach'){      /* vista aérea estilizada da Praia dos Artistas, Boca do Rio */
    s+=`<rect x="-60" y="-60" width="920" height="720" fill="#dcc793"/>`;
    s+=`<path d="M-60,-60 L860,-60 L860,130 Q 640 250 440 320 Q 250 385 70 455 L-60,505 Z" fill="#0a3d4d"/>`;
    s+=`<path d="M-60,-60 L860,-60 L860,235 Q 640 350 440 405 Q 250 460 70 525 L-60,575 Z" fill="#147c8c" opacity=".92"/>`;
    s+=`<path d="M-60,-60 L860,-60 L860,330 Q 640 435 440 480 Q 250 525 70 590 L-60,640 Z" fill="#3fb0b4" opacity=".85"/>`;
    for(let k=0;k<5;k++){const rx=rnd(140,620),ry=rnd(360,470);
      s+=`<ellipse cx="${rx.toFixed(0)}" cy="${ry.toFixed(0)}" rx="${rnd(22,64).toFixed(0)}" ry="${rnd(8,20).toFixed(0)}" fill="#0a3d4d" opacity="${rnd(.35,.6).toFixed(2)}" transform="rotate(-18 ${rx.toFixed(0)} ${ry.toFixed(0)})"/>`;}
    s+=`<path d="M-60,600 Q 130 648 320 612 Q 520 576 700 610 Q 790 626 860 606" fill="none" stroke="#f2fbfb" stroke-width="9" opacity=".92" stroke-linecap="round"/>`;
    s+=`<path d="M-60,616 Q 150 660 340 626 Q 540 592 720 624" fill="none" stroke="#f2fbfb" stroke-width="4" opacity=".6" stroke-linecap="round"/>`;
    s+=`<path d="M-60,640 Q 160 684 350 650 Q 550 616 730 648" fill="none" stroke="#c9ad76" stroke-width="16" opacity=".8" stroke-linecap="round"/>`;
    const ub=['#c1121f','#2a9d8f','#e9c46a','#7b5ea7','#c1121f'];
    for(let k=0;k<5;k++){const ux=rnd(120,700),uy=rnd(510,580);
      s+=`<ellipse cx="${(ux+4).toFixed(0)}" cy="${(uy+6).toFixed(0)}" rx="16" ry="6" fill="#3a2415" opacity=".35"/>`;
      s+=`<circle cx="${ux.toFixed(0)}" cy="${uy.toFixed(0)}" r="15" fill="${ub[k]}" opacity=".92"/><circle cx="${ux.toFixed(0)}" cy="${uy.toFixed(0)}" r="2.5" fill="#3a2415"/>`;}
    for(let k=0;k<12;k++){const px=rnd(90,720),py=rnd(500,590);
      s+=`<circle cx="${px.toFixed(0)}" cy="${py.toFixed(0)}" r="${rnd(2.5,4.5).toFixed(1)}" fill="${k%2?'#3a2415':'#1d1a2f'}" opacity=".85"/>`;}
  }

  else if(a.motif==='beachpav'){   /* praia + pavilhão de vidro central */
    s+=`<rect x="-60" y="-60" width="920" height="720" fill="#dcc793"/>`;
    s+=`<path d="M-60,-60 L860,-60 L860,130 Q 640 250 440 320 Q 250 385 70 455 L-60,505 Z" fill="#0a3d4d"/>`;
    s+=`<path d="M-60,-60 L860,-60 L860,235 Q 640 350 440 405 Q 250 460 70 525 L-60,575 Z" fill="#147c8c" opacity=".92"/>`;
    s+=`<path d="M-60,-60 L860,-60 L860,330 Q 640 435 440 480 Q 250 525 70 590 L-60,640 Z" fill="#3fb0b4" opacity=".85"/>`;
    for(let k=0;k<5;k++){const rx=rnd(120,680),ry=rnd(360,470);
      s+=`<ellipse cx="${rx.toFixed(0)}" cy="${ry.toFixed(0)}" rx="${rnd(22,64).toFixed(0)}" ry="${rnd(8,20).toFixed(0)}" fill="#0a3d4d" opacity="${rnd(.35,.6).toFixed(2)}" transform="rotate(-18 ${rx.toFixed(0)} ${ry.toFixed(0)})"/>`;}
    s+=`<path d="M-60,600 Q 130 648 320 612 Q 520 576 700 610 Q 790 626 860 606" fill="none" stroke="#f2fbfb" stroke-width="9" opacity=".92" stroke-linecap="round"/>`;
    /* pavilhão de vidro: caixa ampla no centro, porta de vidro ao centro */
    s+=`<rect x="150" y="150" width="500" height="330" fill="#bfe3e8" opacity=".30"/>`;
    s+=`<rect x="150" y="150" width="500" height="330" fill="none" stroke="#e8f4f6" stroke-width="10" opacity=".85"/>`;
    s+=`<rect x="150" y="128" width="500" height="26" fill="#e8f4f6" opacity=".75"/>`;
    for(let k=1;k<8;k++){const x=150+k*(500/8);
      s+=`<line x1="${x}" y1="154" x2="${x}" y2="480" stroke="#e8f4f6" stroke-width="5" opacity=".55"/>`;}
    for(let k=1;k<4;k++){const y=150+k*82.5;
      s+=`<line x1="150" y1="${y}" x2="650" y2="${y}" stroke="#e8f4f6" stroke-width="3" opacity=".35"/>`;}
    s+=`<polygon points="150,480 650,480 690,540 110,540" fill="#3a2415" opacity=".22"/>`;

  }
return `<svg viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Imagem ilustrativa da obra">
    <defs>
      <linearGradient id="g${a.seed}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="${c0}"/><stop offset="1" stop-color="${c1}"/>
      </linearGradient>
      <radialGradient id="v${a.seed}" cx="0.5" cy="0.45" r="0.75">
        <stop offset="0.55" stop-color="#000" stop-opacity="0"/>
        <stop offset="1" stop-color="#000" stop-opacity="0.55"/>
      </radialGradient>
    </defs>
    <rect width="800" height="600" fill="url(#g${a.seed})"/>${s}
    <rect width="800" height="600" fill="url(#v${a.seed})"/>
  </svg>`;
}
function fill(el,a){ el.innerHTML=a.img?`<img src="${a.img}" alt="${a.title} — ${a.artist}">`:svgFor(a); }
function fmt(n){return n==null?'':'R$ '+String(n).replace(/\B(?=(\d{3})+(?!\d))/g,'.')}

function mulberry32(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);
  t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
