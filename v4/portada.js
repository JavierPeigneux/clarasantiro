const star='<svg aria-hidden="true" viewBox="0 0 42 42" fill="none" stroke="currentColor"><path d="M21 0Q21 21 42 21Q21 21 21 42Q21 21 0 21Q21 21 21 0Z" fill="currentColor"/><circle cx="21" cy="21" r="15"/></svg>';
const brand=star+'L’arxiu de Clara';
function home(){
  const pins=[['llibres','Els llibres'],['album','Les fotos'],['amics','Els amics'],['proleg','El pròleg']];
  return `<section class="desk">
    <div class="still"><img src="clara.webp" alt="Recreació de l’escriptori de Clara amb una ploma, un retrat i flors de taronger" fetchpriority="high">
    <nav aria-label="Objectes de l’escriptori">${pins.map(([key,label])=>`<a href="#${key}" class="pin ${key}" aria-label="${label}"><i>+</i><span>${label}</span></a>`).join('')}</nav></div>
    <div class="inscription"><div class="eyebrow">1931 ${star} 2007</div>
    <h1>Clara <br><i>Santiró</i></h1>
    <p>La vida i l’obra d’una contacontes</p>
    <a class="cta" href="#biografia">Obri la biografia ${arrow}</a></div>
    <div class="dust" aria-hidden="true">${Array.from({length:26},(_,j)=>`<i style="left:${j*47%100}%;top:${j*27%100}%;animation-delay:-${j*.79}s"></i>`).join('')}</div>
  </section>
  <div class="hint">${star} Toca els objectes de l’escriptori per a explorar l’arxiu ${star}</div>
  <section class="drawers reveal"><div><p class="eyebrow">Índex de l’arxiu</p><h2>Els papers<br><i>de Clara</i></h2></div>
  <nav>${['proleg','biografia','llibres','album','amics','noticies'].map((s,i)=>`<a href="#${s}"><small>${num(i+1)}.</small>${routes[s]}${arrow}</a>`).join('')}</nav></section>
  <section class="box reveal"><div class="prints">${[1,18,42].map(n=>`<a href="#fotos/${n}"><img loading="lazy" src="../assets/fotos/${n}.jpg" alt="Àlbum, fotografia ${n}"></a>`).join('')}</div>
  <div><p class="eyebrow">56 fotografies · 6 vídeos</p><h2>La memòria<br> <i>en imatges</i></h2><a href="#album" class="aux-link">Visita l’àlbum ${arrow}</a></div></section>`;
}
