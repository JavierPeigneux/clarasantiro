'use strict';

const $ = selector => document.querySelector(selector);
const main = $('main');
const lightbox = $('dialog');
const music = $('#musica');
const audio = $('audio');
const assets = document.documentElement.dataset.assets || 'assets/';
const library = $('.biblioteca').href;
const videos = [
  ['mixlevante', 'Club Diario Levante'],
  ['feria', 'Fira del Llibre'],
  ['guerra', 'Poemas contra la guerra'],
  ['tele', 'Entrevista TV'],
  ['lafe', 'Hospital La Fe'],
  ['taronchina', 'AAVV Tha-ron-xina']
];

const escapeText = text => String(text).replaceAll('&', '&amp;').replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const paragraphs = lines => lines.map(line => `<p>${escapeText(line)}</p>`).join('');
const external = (url, name) => `<a href="${url}" target="_blank" rel="noopener">${name} ↗</a>`;
const link = (href, label, active) => `<a href="#${href}" ${active ? 'aria-current="page"' : ''}>${label}</a>`;
const zoom = (file, alt) => `<button class="zoom" aria-label="Amplia la imatge">
  <img src="${assets}${file}.jpg" alt="${escapeText(alt)}"></button>`;

function pager(section, index, length) {
  const turn = (step, name, icon) => {
    const n = index + step;
    const label = step < 0 ? icon + ' ' + name : name + ' ' + icon;
    return n >= 0 && n < length
      ? `<a href="#${section}/${n + 1}" aria-label="${name}" rel="${step < 0 ? 'prev' : 'next'}">${label}</a>`
      : `<span aria-hidden="true">${label}</span>`;
  };
  return `<nav class="pagines" aria-label="Pàgines">
    ${turn(-1, 'anterior', '‹')} <span>${index + 1} / ${length}</span> ${turn(1, 'següent', '›')}
  </nav>`;
}

function prologue() {
  return `<article class="lectura" tabindex="0">
      ${paragraphs(proleg.slice(0, 1))}
      <div class="versos">${paragraphs(proleg.slice(1, 6))}</div>
      ${paragraphs(proleg.slice(6))}
    </article>
    <div class="desplaca">
      <button aria-label="Puja" data-step="-1"></button>
      <button aria-label="Baixa" data-step="1"></button>
    </div>
    <a class="noticia" href="#noticies">
      <span>llegir més</span>
      <span class="titular">Biblioteca Municipal Clara Santiró i Font · Centre Cultural Rambleta, València</span>
    </a>`;
}

function biography(i) {
  return `<div class="capitol">
      ${zoom('biografia/' + (i + 1), 'Biografia de Clara Santiró, fotografia ' + (i + 1))}
      <article class="lectura" tabindex="0">${paragraphs(biografia[i])}</article>
    </div>${pager('biografia', i, biografia.length)}`;
}

function bookshelf(i) {
  const book = books[i];
  const shelf = books.map((b, j) => link('llibres/' + (j + 1),
    `<img src="${assets}llibres/mini-${j + 1}.jpg" alt="${escapeText(b.title)}">${escapeText(b.short)}`, j === i)).join('');
  return `<nav class="prestatge" aria-label="Tria un llibre">${shelf}</nav>
    <div class="coberta">${zoom('llibres/' + (i + 1), book.title)}</div>
    <article class="lectura" tabindex="0">
      <h2>${escapeText(book.title)}</h2>${paragraphs(book.body)}
      ${i === 1 ? '<p class="premi">Premi al llibre en valencià millor il·lustrat · Generalitat Valenciana</p>' : ''}
      <p class="editorial">${escapeText(book.editorial)}</p>
    </article>`;
}

function album() {
  return '<nav class="tria" aria-label="Tria el format"><a href="#videos/1">Vídeos</a><a href="#fotos">Fotos</a></nav>';
}

function photo(i) {
  const caption = fotos[i];
  return `<figure>${zoom('fotos/' + (i + 1), caption || 'Àlbum històric, fotografia ' + (i + 1))}
    <figcaption>${escapeText(caption)}</figcaption></figure>
    ${pager('fotos', i, fotos.length)}
    <div class="aux"><a href="#galeria">Totes les fotos</a><a href="#album">Àlbum</a></div>`;
}

function gallery() {
  return `<nav class="graella" aria-label="Totes les fotos">${fotos.map((caption, i) =>
    link('fotos/' + (i + 1), `<img loading="lazy" src="${assets}fotos/${i + 1}.jpg" alt="${i + 1}. ${escapeText(caption || 'Fotografia')}" />`)
  ).join('')}</nav><div class="aux"><a href="#album">Àlbum</a></div>`;
}

function cinema(i) {
  const [id, title] = videos[i];
  return `<div class="cinema">
    <figure><video controls playsinline preload="none" poster="${assets}video/${id}.jpg" aria-label="${title}" src="${assets}video/${id}.mp4"></video>
      <figcaption>${title}</figcaption></figure>
    <nav aria-label="Tria un vídeo">${videos.map(([file, name], j) => link('videos/' + (j + 1),
      `<img src="${assets}video/${file}.jpg" alt="">${name}`, i === j)).join('')}</nav>
    </div><div class="aux"><a href="#album">Àlbum</a></div>`;
}

function friends(i) {
  if (i === -1) return `<nav class="llista" aria-label="Escrits dels amics">${amics.map((friend, n) =>
    link('amics/' + (n + 1), `<strong>${escapeText(friend.title)}</strong>${friend.by.map(t => `<span>${escapeText(t)}</span>`).join('')}`)).join('')}</nav>`;
  const friend = amics[i];
  return `<article class="lectura" tabindex="0"><h2>${escapeText(friend.body[0])}</h2>
      ${paragraphs(friend.body.slice(1))}</article>
    <a class="tots" href="#amics">llegir a tots</a>`;
}

function contacts() {
  return `<dl class="lectura" tabindex="0">
    <dt>Contacte</dt><dd><a href="mailto:info@clarasantiro.com">info@clarasantiro.com</a></dd>
    <dt>Editorial</dt><dd>${external('https://www.editorialdenes.com/', 'Editorial Denes')}</dd>
    <dt>Realització web original</dt><dd>Disseny i programació · Juan Carlos Martínez<br>Coordinació · Tomás Sánchez Santiró<br>Restauració de la web · Javier Peigneux</dd>
    <dt>Enllaços</dt><dd>
      ${external(library, 'Biblioteca Municipal Clara Santiró i Font')}<br>
      ${external('https://avsantmarcel-li.blogspot.com/', 'Associació de Veïnes i Veïns de Sant Marcel·lí')}<br>
      ${external('https://larambleta.com/', 'Centre Cultural La Rambleta')}</dd>
    <dt>Cançons</dt><dd>«Viatge a Ítaca» · ${external('https://www.lluisllach.cat/', 'Lluís Llach')}<br>
      «Qualsevol nit pot sortir el sol» · Jaume Sisa</dd>
  </dl>`;
}

function archive() {
  return `<article class="lectura" tabindex="0">
    <h2>${external(library, 'Biblioteca Municipal Clara Santiró i Font')}</h2>
    <p>Centre Cultural La Rambleta · C/ Pius IX, 2, València</p>
    <h3>Arxiu · Campanya de 2007</h3>${paragraphs(news.slice(1))}
    <img src="${assets}certamen.jpg" alt="Certamen Literari Clara Santiró del CEIP Sara Fernández">
  </article>`;
}

const routes = {
  proleg: ['Pròleg', prologue],
  biografia: ['Biografia', biography, biografia.length],
  llibres: ['Els llibres', bookshelf, books.length],
  album: ['Àlbum històric', album],
  fotos: ['Àlbum històric', photo, fotos.length],
  galeria: ['Àlbum històric', gallery],
  videos: ['Vídeos', cinema, videos.length],
  amics: ['Amics', friends, amics.length],
  contactes: ['Contactes', contacts],
  noticies: ['Notícies', archive]
};

const soundtrack = sectionMusic(audio, setTrack);
function setTrack(section) {
  if (audio.dataset.track === section) return;
  audio.pause();
  audio.dataset.track = section;
  const track = tracks[section];
  music.hidden = !track;
  if (track) {
    audio.src = assets + 'audio/' + track[0] + '.mp3';
    music.title = track[1] + ' · ' + track[2];
    updateMusic();
  } else {
    audio.removeAttribute('src');
    audio.load();
  }
}

function updateMusic() {
  music.textContent = (audio.paused ? '♫  ' : 'Ⅱ  ') + (tracks[audio.dataset.track]?.[1] || '');
  music.setAttribute('aria-pressed', String(!audio.paused));
  music.setAttribute('aria-label', (audio.paused ? 'Reproduir ' : 'Pausar ') + music.title);
}

audio.onplaying = audio.onpause = audio.onended = updateMusic;
music.onclick = async () => {
  if (!audio.paused) return soundtrack.pause();
  try { await audio.play(); } catch { music.textContent = 'Torna a provar la reproducció'; }
};

function render() {
  const [section, page] = location.hash.slice(1).split('/');
  const inside = Object.hasOwn(routes, section);
  if (lightbox.open) lightbox.close();
  $('#portada').hidden = inside;
  $('#interior').hidden = !inside;
  main.replaceChildren();
  soundtrack.render(inside ? section : '');
  setTrack(inside ? section : '');
  document.title = 'Clara Santiró';
  window.scrollTo(0, 0);
  if (!inside) {
    if (location.hash) $('.entrar').focus({preventScroll: true});
    return;
  }
  const [title, view, count] = routes[section];
  const index = Number(page) - 1;
  const selected = Number.isInteger(index) && index >= 0 && index < count ? index : section === 'amics' ? -1 : 0;
  document.title = title + ' · Clara Santiró';
  const parent = ['galeria','fotos','videos'].includes(section) ? 'album' : section;
  document.querySelectorAll('header nav a').forEach(a => {
    if (a.hash === '#' + parent) a.setAttribute('aria-current','page');
    else a.removeAttribute('aria-current');
  });
  $('#interior').className = section;
  main.innerHTML = '<h1>' + title + '</h1>' + view(selected);
  main.focus({preventScroll:true});
  if (section === 'proleg') {
    const article = $('.lectura');
    const sync = () => {
      $('[data-step="-1"]').disabled = article.scrollTop < 1;
      $('[data-step="1"]').disabled = article.scrollTop + article.clientHeight >= article.scrollHeight - 2;
    };
    article.onscroll = sync;
    sync();
  }
}

main.onclick = event => {
  const button = event.target.closest('button');
  if (button?.dataset.step) {
    const area = $('.lectura');
    area.scrollBy({top: Number(button.dataset.step) * area.clientHeight * .8});
  }
  if (button?.classList.contains('zoom')) {
    const img = button.querySelector('img');
    $('dialog img').src = img.src;
    $('dialog img').alt = img.alt;
    lightbox.showModal();
  }
};
lightbox.onclick = () => lightbox.close();

function turnPage(forward) {
  const target = main.querySelector(forward ? 'a[rel=next]' : 'a[rel=prev]');
  if (target) target.click();
}
document.addEventListener('keydown', event => {
  if (event.altKey || event.metaKey || event.ctrlKey || lightbox.open) return;
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') turnPage(event.key === 'ArrowRight');
});
let start;
main.addEventListener('touchstart', event => {
  start = event.touches.length === 1 && event.target.closest('figure .zoom') ? event.touches[0] : null;
}, {passive: true});
main.addEventListener('touchend', event => {
  if (!start) return;
  const end = event.changedTouches[0];
  const dx = end.screenX - start.screenX;
  if (Math.abs(dx) > 48 && Math.abs(dx) > 2 * Math.abs(end.screenY - start.screenY)) turnPage(dx < 0);
  start = null;
});
window.addEventListener('hashchange', render);
render();
