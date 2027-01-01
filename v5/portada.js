const spark='<svg viewBox="0 0 42 42" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="6" d="M21 0v42M0 21h42M6 6l30 30M6 36 36 6"/></svg>';
const brand = spark + signature;
function home(){
  const titles=['El gripau','Mil tretze','Tha-ron-xina','Els dos gegants','Homenatge a Clara Santiró'];
  const tape=titles.map((t,i)=>`<a href="#llibres/${[4,6,1,2,7][i]}">${spark}${t}</a>`).join('');
  return `<section class="poster">
      <div class="type"><div class="eyebrow">Barcelona 1931 <span></span> València 2007</div>
      <h1>Clara<br><span>Santiró</span></h1>
      <p>Escriptora <i>&</i> contacontes</p>
      <a href="#llibres" class="cta">Tria un llibre ${arrow}</a></div>
      <img class="collage" alt="Collage de Clara Santiró llegint un llibre roig" fetchpriority="high" src="clara.webp">
    </section>
    <div class="tape"><div>${tape}</div><div aria-hidden="true" class="repeat">${tape.replaceAll('<a ', '<a tabindex="-1" ')}</div></div>
    <section class="selector reveal"><div><p class="eyebrow">La prestatgeria</p><h2>Obri un <br>conte.</h2><a class="aux-link" href="#llibres">Tots els llibres ${arrow}</a></div>
      <div class="turntable"><div class="feature"></div><div class="controls">
        <button data-turn="-1" aria-label="Anterior">${arrow}</button><span aria-live="polite"></span><button data-turn="1" aria-label="Següent">${arrow}</button>
      </div></div>
    </section>
    <section class="tiles">${[['biografia','La vida',18],['album','Els records',25],['amics','Les veus',43]].map(([key,title,n])=>`<a class="reveal" href="#${key}"><img loading="lazy" src="../assets/fotos/${n}.jpg" alt=""><span>${title} ${arrow}</span></a>`).join('')}</section>`;
}
function activateHome(){
  let current=0;
  function show(step){
    current=(current+step+books.length)%books.length;
    $('.feature').innerHTML=bookList([current]);
    $('.controls span').textContent=num(current+1)+' / 07';
  }
  show(0);
  document.querySelectorAll('[data-turn]').forEach(button=>button.onclick=()=>show(Number(button.dataset.turn)));
}
