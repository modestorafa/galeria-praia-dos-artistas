/* ===== site: conteúdo das salas estáticas + teleporte do menu ===== */
(function(){
  const money=n=>'R$ '+String(n).replace(/\B(?=(\d{3})+(?!\d))/g,'.');
  const YEARS=[2019,2020,2021,2022,2023,2024,2025,2026];
  const SERIES=[
    {n:'Coleção Maré',c:'#2a9d8f',v:[1450,1600,1750,1850,2100,2600,2900,3200]},
    {n:'Coleção Terra',c:'#e76f51',v:[760,880,1000,1300,1700,2200,2700,2940]},
    {n:'Coleção Noite',c:'#8d99ae',v:[4200,4400,4700,5000,5200,5400,5400,5400],dead:true}
  ];
  function chartSVG(){
    const W=640,H=300,L=52,R=12,T=14,B=30,x0=L,x1=W-R,y0=T,y1=H-B;
    const ymin=500,ymax=6000;
    const X=i=>x0+(x1-x0)*i/(YEARS.length-1);
    const Y=v=>y1-(y1-y0)*(v-ymin)/(ymax-ymin);
    let g='';
    [1000,3000,5000].forEach(t=>{g+=`<line x1="${x0}" y1="${Y(t)}" x2="${x1}" y2="${Y(t)}" stroke="rgba(255,255,255,.1)"/><text x="${x0-6}" y="${Y(t)+4}" fill="#8d99ae" font-size="10" text-anchor="end">${t>=1000?(t/1000)+'k':t}</text>`;});
    YEARS.forEach((yr,i)=>{if(yr%2===1)g+=`<text x="${X(i)}" y="${y1+14}" fill="#8d99ae" font-size="10" text-anchor="middle">'${String(yr).slice(2)}`+'</text>';});
    let paths='';
    SERIES.forEach((s,k)=>{let d='';s.v.forEach((v,i)=>{d+=(i?'L':'M')+X(i).toFixed(1)+' '+Y(v).toFixed(1)+' ';});
      paths+=`<path class="s${k+1}" d="${d}" fill="none" stroke="${s.c}" stroke-width="2.5" ${s.dead?'stroke-dasharray="5 4"':''}/>`;
      s.v.forEach((v,i)=>{paths+=`<circle class="s${k+1}" cx="${X(i).toFixed(1)}" cy="${Y(v).toFixed(1)}" r="2.6" fill="${s.c}"/>`;});});
    return `<div class="chartcard"><svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Preço médio por coleção, 2019 a 2026">${g}${paths}</svg>
      <div class="legend">${SERIES.map((s,k)=>`<span><i style="background:${s.c}"></i>${s.n}${s.dead?' · esgotada':''}</span>`).join('')}</div></div>`;
  }
  function workCard(a){
    const th=a.img?`<img src="${a.img}" alt="${a.title}">`:svgFor(a);
    const chips=[a.coll?`<span class="chipx">${a.coll}</span>`:''];
    if(a.status==='vendido')chips.push(`<span class="chipx sold">Quadro vendido</span>`);
    if(a.status==='vendido'&&a.coll&&!ARTWORKS.some(x=>x.coll===a.coll&&x.status!=='vendido'))chips.push(`<span class="chipx out">Coleção esgotada</span>`);
    const comps=a.comps||[];
    const last=comps[comps.length-1];
    const priceLine=a.status==='vendido'?`<strong style="color:#e8e2d6">Vendida por ${money(a.soldFor)}</strong>`:(a.price==null?`<strong style="color:#e8e2d6">Preço sob consulta</strong>`:`<strong style="color:#e8e2d6">Estimativa: ${money(a.price)}</strong>`);
    const anchor=last?`<p class="anchor">Âncora: leilão ${last.d} · ${money(last.r)} · ${last.h}</p>`:'';
    const btn=a.status==='vendido'?`<button class="buy off" disabled>Vendida</button>`:(a.price==null?'':`<button class="buy" data-buy="${a.title}">Comprar</button>`);
    const det=comps.length?`<details><summary>Referências de leilão (transparência)</summary><table><tr><th>Ano</th><th>Casa</th><th>Resultado</th></tr>${comps.map(c=>`<tr><td>${c.d}</td><td>${c.h}</td><td>${money(c.r)}</td></tr>`).join('')}</table></details>`:'';
    return `<article class="work"><figure class="thumb" style="background-image:url(&quot;data:image/svg+xml,${encodeURIComponent(th)}&quot;)"></figure>
      <div class="workbody"><h3 style="margin:0 0 2px">${a.title}</h3>
      <p class="meta" style="margin:0 0 6px">${[a.artist,a.year,a.medium].filter(Boolean).join(' · ')}</p>
      <div>${chips.join('')}</div>${priceLine}${anchor}${btn}${det}</div></article>`;
  }
  function buildAcervo(){
    return `<h2>Acervo &amp; Mercado</h2>
    <p class="meta">Sala estática da galeria · preços de referência, sem a viagem</p>
    <div class="chartbox">${chartSVG()}</div>
    <p class="meta">Preço médio por coleção, seguindo os resultados de leilão das obras do mesmo lote/coleção. <strong id="demoNote">O gráfico e as referências de leilão usam dados fictícios de demonstração; as obras listadas abaixo já são do acervo real. Valores e referências entram quando os leilões forem verificados.</strong></p>
    <h3>Obras</h3>
    <div class="works">${ARTWORKS.map(workCard).join('')}</div>`;
  }
  function buildSobre(){
    return `<h2>Sobre a galeria</h2>
    <p class="meta">Galeria de Arte Praia dos Artistas · Salvador, Bahia</p>
    <p>A Galeria de Arte Praia dos Artistas é especializada em arte da Bahia. O nome vem da praia em Boca do Rio onde a galeria nasceu: a Praia dos Artistas, ponto de encontro de pintores, fotógrafos e gente do mar em Salvador.</p>
    <p class="quote">"Se aproxime!" — como dizemos no perfil. Aqui, o convite é literal: você entra.</p>
    <h3>O conceito do site</h3>
    <p>O site é uma galeria de vidro à beira-mar, com vista para a Praia dos Artistas. Cada página é uma sala: você mergulha pelas portas, como na estrutura do Endless Paper, e dentro da sala da exposição imersiva a mecânica é a do Zoomquilt: a viagem infinita atravessa o acervo real em loop, sem cortes. O menu do topo teletransporta entre as salas.</p>
    <h3>Mercado transparente</h3>
    <p>Os valores de cada obra são estimados com base em resultados de leilões passados e atuais de peças do mesmo lote e da mesma coleção. As referências ficam abertas na ficha de cada quadro: casa, data e resultado. O leilão recente e mais alto serve de âncora direta do preço — quem acompanha, vê o mercado se movendo como na bolsa.</p>
    <h3>Acervo completo</h3>
    <p>Obra vendida não sai de cena: mantém a etiqueta (quadro vendido, coleção esgotada), continua na viagem infinita e fica preservada no histórico da galeria.</p>
    <p class="meta">Perfil: @arte_baiana · site em construção · títulos de trabalho; identificação, técnica e valores em calibração</p>`;
  }
  function buildHist(){
    const sold=ARTWORKS.filter(a=>a.status==='vendido');
    const items=[
      {d:'dez 2026',t:'Site no ar com o acervo fotografado',x:'Viagem imersiva com 54 obras do acervo fotografadas; títulos de trabalho, identificação, técnica e valores em calibração.'},
      {d:'2027',t:'Valores e referências',x:'Recalibragem dos valores com os leilões verificados da época; identificação de artista, ano e técnica obra a obra.'},
      ...sold.map(a=>({d:'set 2026',t:a.title+' vendida',x:'Venda por '+money(a.soldFor)+'. '+(a.coll?'Última obra da '+a.coll+' — coleção esgotada, etiqueta mantida na viagem.':'')}))
    ];
    return `<h2>Acervo completo &amp; Histórico</h2>
    <p class="meta">Tudo o que já passou pela galeria — e o que está por vir</p>
    <div class="hist">${items.map(i=>`<article><time>${i.d}</time><h4>${i.t}</h4><p>${i.x}</p></article>`).join('')}</div>`;
  }
  function wire(panel){
    panel.querySelectorAll('.buy[data-buy]').forEach(b=>b.addEventListener('click',()=>showToast('Demo: o checkout será ligado quando o site entrar no ar.')));
    panel.querySelectorAll('.legend span').forEach((el,k)=>el.addEventListener('click',()=>{
      const svg=panel.querySelector('.chartbox svg'); if(svg)svg.classList.toggle('leg'+(k+1));
    }));
  }
  const nav=document.getElementById('siteNav');
  nav.addEventListener('click',e=>{const b=e.target.closest('button');if(b&&b.dataset.tp!=null)teleport(b.dataset.tp);});
  if(typeof window!=='undefined')window.__BUILD={acervo:buildAcervo,sobre:buildSobre,hist:buildHist,wire};
})();
