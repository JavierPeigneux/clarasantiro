const brand = '<span class="monogram">C<i>S</i></span>';
function home(){
  return `<section class="portrait">
      <div class="title">
        <p class="eyebrow">Escriptora i contacontes</p>
        <h1>Clara <i>Santiró</i></h1>
        <p class="places">Barcelona, 1931 <span></span> València, 2007</p>
        <a class="cta" href="#biografia">La seua vida ${arrow}</a>
        <a class="aux-link" href="#llibres">Els llibres</a>
      </div>
      <figure><img fetchpriority="high" src="clara.webp" alt="Retrat recreat de Clara Santiró somrient">
      <figcaption>Clara Santiró i Font <span>·</span> Retrat recreat</figcaption></figure>
    </section>
    <section class="preface reveal"><span class="eyebrow">Pròleg · Maria Montes</span>
      <blockquote>«L’escriptora Clara Santiró era una dona plena d’amor i d’imaginació.»</blockquote>
      <a class="aux-link" href="#proleg">Llig el pròleg ${arrow}</a></section>
    <section class="catalogue reveal"><div><h2>Obra <i>publicada</i></h2>
      <a class="aux-link" href="#llibres">Tots els llibres ${arrow}</a></div>
      <div class="shelf">${bookList([0,5,3,1])}</div></section>
    <div class="duo reveal"><a href="#album"><img loading="lazy" src="../assets/fotos/25.jpg" alt="">Àlbum històric ${arrow}</a>
    <a href="#amics"><img loading="lazy" src="../assets/fotos/43.jpg" alt="">Els amics ${arrow}</a></div>`;
}
