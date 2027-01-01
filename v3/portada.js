const orange='<svg viewBox="0 0 46 52" aria-hidden="true"><path fill="#28725b" d="M25 19Q6 17 6 1Q25 2 25 19M23 18Q27 0 43 5Q37 17 23 18"/><circle fill="#ee7721" cx="23" cy="31" r="20"/><path d="M10 28q2-6 7-7" fill="none" stroke="#ffe0a2" stroke-width="3" stroke-linecap="round"/></svg>';
const brand=orange+'Clara Santiró';
function home(){
  return `<section class="storybook">
    <img class="scene" fetchpriority="high" src="clara.webp" alt="Il·lustració de Clara Santiró contant un conte baix d’un taronger">
    <div class="story-title">
      <span>Hi havia una vegada…</span>
      <h1>Clara <br><em>Santiró</em></h1>
      <p>Escriptora i contacontes</p>
      <a href="#proleg" class="cta">Comença el viatge ${arrow}</a>
    </div>
    <a class="frog" href="#llibres/4" aria-label="Descobreix El gripau"><span>El gripau!</span></a>
    <div class="petals" aria-hidden="true">${Array.from({length:8},(_,j)=>`<i style="--j:${j}"></i>`).join('')}</div>
    <svg class="wave" viewBox="0 0 1440 60" preserveAspectRatio="none" aria-hidden="true"><path d="M0 25Q185 -9 380 27T772 27T1170 29T1510 18V60H0Z"/></svg>
  </section>
  <section class="stories reveal">
    <div class="chapter-mark">${orange} La biblioteca de Clara</div>
    <h2>Contes per a <em>tothom</em></h2>
    <div class="shelf">${bookList([0,1,3,5])}</div>
    <a class="cta" href="#llibres">Mira tots els llibres ${arrow}</a>
  </section>
  <section class="memory reveal"><div><span>Qui era Clara?</span><h2>Una vida de conte</h2>
  <p>Del barri de Sant Gervasi, a Barcelona, a les escoles de Sant Marcel·lí, a València.</p>
  <a class="aux-link" href="#biografia">Coneix la seua història ${arrow}</a></div>
  <a href="#album"><img loading="lazy" src="../assets/fotos/25.jpg" alt="Clara en una presentació de llibres"><span>Obri l’àlbum ↗</span></a></section>`;
}
