'use strict';
const signature = '<img class="signature" src="../assets/firma.png" width="265" height="83" alt="Clara Santiró">';
const version = document.documentElement.className;
const $ = s => document.querySelector(s);
const safe = t => String(t).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"','&quot;');
const prose = lines => lines.map(t => `<p>${safe(t)}</p>`).join('');
const num = n => String(n).padStart(2, '0');
const arrow = '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M2 12h19m-8-8 8 8-8 8"/></svg>';
const library = 'https://cultural.valencia.es/biblioteca/biblioteca-sant-marcel%C2%B7li-cami-real-clara-santiro-i-font/';
const outside = (uri, title) => `<a href="${uri}" target="_blank" rel="noopener">${title} ↗</a>`;
const routes = {
  inici:'Inici', proleg:'Pròleg', biografia:'Biografia', llibres:'Llibres',
  album:'Àlbum', fotos:'Fotografies', videos:'Vídeos', amics:'Amics',
  noticies:'Biblioteca', contactes:'Contacte'
};
const menu = ['proleg','biografia','llibres','album','amics','contactes'];
const bookTitles = ['Tha-ron-xina','Els dos gegants de Sant Marcel·lí','Els dos gegants · Activitats','El gripau','El gripau · Activitats','Mil tretze','Homenatge a Clara Santiró'];
const chapters = [
  'Els primers anys a Barcelona', 'El viatge a València', 'L’escola i les llengües',
  'La fàbrica i els primers treballs', 'Clara i Florencio', 'La vida a Blancas',
  'El barri de Sant Marcel·lí', 'Una botiga a l’Horta', 'L’aprenentatge del valencià',
  'De contacontes a escriptora', 'De Mil tretze a Tha-ron-xina'
];
const films = [
  ['mixlevante','Club Diario Levante','8:53'],['feria','Fira del Llibre','2:50'],
  ['guerra','Poemas contra la guerra','2:11'],['tele','Entrevista TV','3:00'],
  ['lafe','Hospital La Fe','2:54'],['taronchina','AAVV Tha-ron-xina','2:17']
];
const counts = {biografia:chapters.length, llibres:books.length, fotos:fotos.length, videos:films.length, amics:amics.length};
function cover(i) {
  return `<span class="cover"><img loading="lazy" src="../assets/llibres/${i+1}.jpg" alt="${safe(bookTitles[i])}"></span>`;
}
function bookList(indices = books.map((_,i)=>i)) {
  return indices.map(i => `<a class="book" href="#llibres/${i+1}">${cover(i)}<strong>${bookTitles[i]}</strong><small>${books[i].editorial.slice(-4)}</small></a>`).join('');
}
function pic(path, label) {
  return `<button type="button" class="zoom" aria-label="Amplia la fotografia"><img src="../assets/${path}.jpg" alt="${safe(label)}"></button>`;
}
function heading(eyebrow,title) {
  return `<div class="page-title"><span class="eyebrow">${eyebrow}</span><h1>${safe(title)}</h1></div>`;
}
function pager(key,i) {
  const size=counts[key];
  const turn=(step, label, rel)=>i+step<0 || i+step>=size ? '<span></span>' :
    `<a href="#${key}/${i+step+1}" rel="${rel}">${step<0?arrow:''}${label}${step>0?arrow:''}</a>`;
  return `<nav class="pager" aria-label="Pàgines">${turn(-1,'Anterior','prev')}
    <a class="counter" href="#${key}" aria-label="Índex de ${routes[key]}">${num(i+1)} / ${size}</a>
    ${turn(1,'Següent','next')}</nav>`;
}
const back = (key,label=routes[key]) => `<a class="back" href="#${key}">${arrow}${label}</a>`;

function chapter(i) {
  if(i<0) return heading('Barcelona 1931 — València 2007','Biografia') +
    `<p class="byline">Per Ernest Sánchez Santiró · Ciutat de Mèxic, juny de 2007</p>
    <div class="timeline">${chapters.map((title,n)=>`<a href="#biografia/${n+1}">
    <img src="../assets/biografia/${n+1}.jpg" alt=""><small>${num(n+1)}</small><strong>${title}</strong>${arrow}</a>`).join('')}</div>`;
  return back('biografia') + heading(`Capítol ${num(i+1)} de 11`,chapters[i]) +
    `<div class="split"><aside>${pic('biografia/'+(i+1),chapters[i])}</aside>
      <article>${prose(biografia[i])}</article></div>` + pager('biografia',i);
}

function catalogue(i) {
  if(i<0) return heading('Contes i quaderns d’activitats','Els llibres') +
    `<div class="shelf">${bookList()}</div>`;
  const book=books[i];
  return back('llibres','Tots els llibres') + `<div class="split book-detail">
    <aside><button class="zoom" aria-label="Amplia la coberta">${cover(i)}</button></aside>
    <article>${heading(safe(book.editorial),bookTitles[i])}
    ${i===0?'<h2>La llegendària història de la flor del taronger</h2>':i===6?'<h2>Una dona singular</h2>':''}
    ${prose(book.body)}
    ${i===1?'<p><em>Premi al llibre en valencià millor il·lustrat · Generalitat Valenciana</em></p>':''}</article>
    </div>` + pager('llibres',i);
}

function artwork(name,alt,w,h) {
  return `<button type="button" class="artwork zoom" aria-label="Amplia la il·lustració · ${alt}">
    <img src="../assets/${name}.jpg" alt="${alt}" width="${w}" height="${h}"></button>`;
}
function illustrated(art,body) {
  return `<div class="illustrated"><aside>${art}</aside><div>${body}</div></div>`;
}
function archive() {
  return heading('Records en imatges','Àlbum històric') + `<div class="night">
    ${artwork('album','Lectura al bosc a la llum de la lluna',850,423)}
    <div class="formats"><a href="#fotos"><strong>56 fotografies ${arrow}</strong></a>
    <a href="#videos"><strong>6 vídeos ${arrow}</strong></a></div></div>`;
}
function photo(i) {
  if(i<0) return back('album') + heading('Àlbum històric','Fotografies') +
    `<div class="gallery">${fotos.map((t,n)=>`<a href="#fotos/${n+1}"><img loading="lazy" src="../assets/fotos/${n+1}.jpg" alt="${num(n+1)}. ${safe(t||'Fotografia')}"><small>${num(n+1)}</small></a>`).join('')}</div>`;
  return back('fotos','Totes les fotografies') +
    `<figure class="photo">${pic('fotos/'+(i+1),fotos[i]||'Fotografia '+(i+1))}
    <figcaption>${safe(fotos[i])}</figcaption></figure>`+pager('fotos',i);
}
function cinema(i) {
  const links=films.map(([id,title,time],j)=>`<a href="#videos/${j+1}" ${i===j?'aria-current="page"':''}>
    <img alt="" src="../assets/video/${id}.jpg"><strong>${title}</strong><small>${time}</small></a>`).join('');
  if(i<0) return back('album') + heading('Àlbum històric','Vídeos') + `<div class="films">${links}</div>`;
  const [id,title]=films[i];
  return back('videos','Tots els vídeos') + `<div class="player"><figure>
    <video src="../assets/video/${id}.mp4" poster="../assets/video/${id}.jpg" aria-label="${title}" controls playsinline preload="metadata"></video>
    <figcaption>${title}</figcaption></figure><nav class="playlist">${links}</nav></div>`;
}
function friends(i) {
  return illustrated(artwork('amics','Un guerrer amb armadura i una jove',323,411),friendText(i));
}
function friendText(i) {
  if(i<0) return heading('En primera persona','Amics') + `<div class="friends">${amics.map((a,n)=>
    `<a href="#amics/${n+1}"><small>${num(n+1)}</small><div><strong>${safe(a.title)}</strong><span>${safe(a.by.join(' · '))}</span></div>${arrow}</a>`).join('')}</div>`;
  const a=amics[i];
  return back('amics','Tots els escrits') + `<article class="reading">${heading(safe(i===7?a.title:a.by[0]),a.body[0])}${prose(a.body.slice(1))}</article>`+pager('amics',i);
}
function prologue(){
  const scene = artwork('proleg','L’home i el gripau',446,356) +
    `<a href="#noticies" class="news-link"><img src="../assets/noticies.jpg" width="411" height="87" alt="Notícies">
      <span>Biblioteca Clara Santiró ${arrow}</span></a>`;
  return illustrated(scene, `<article class="reading">${heading('Maria Montes','Pròleg')}${prose(proleg.slice(0,1))}
  <blockquote>${prose(proleg.slice(1,6))}</blockquote>${prose(proleg.slice(6))}
  <a href="#biografia" class="cta">La vida de Clara ${arrow}</a></article>`);
}
function newsPage(){
  return illustrated(artwork('cor','El cor de Mil tretze',387,343), `<article class="reading">${heading('Sant Marcel·lí · València','Biblioteca Municipal Clara Santiró i Font')}
    <p>Centre Cultural La Rambleta · C/ Pius IX, 2, València</p>
    <p>${outside(library,'Visita la biblioteca')}</p><h2>Campanya de 2007</h2>${prose(news.slice(1))}
    <img src="../assets/certamen.jpg" alt="Certamen Literari Clara Santiró del CEIP Sara Fernández"></article>`);
}
function contact(){
  return heading('Clara Santiró i Font','Contacte')+`<div class="contact">
    <h2>Correu</h2><p><a href="mailto:info@clarasantiro.com">info@clarasantiro.com</a></p>
    <h2>Editorial</h2><p>${outside('https://www.editorialdenes.com/', 'Editorial Denes')}</p>
    <h2>Enllaços</h2><p><a href="#noticies">Biblioteca Municipal Clara Santiró i Font</a><br>
    ${outside('https://avsantmarcel-li.blogspot.com/', 'Associació de Veïnes i Veïns de Sant Marcel·lí')}<br>
    ${outside('https://larambleta.com/', 'Centre Cultural La Rambleta')}</p>
    <h2>Web original</h2><p>Disseny i programació · Juan Carlos Martínez<br>Coordinació · Tomás Sánchez Santiró</p>
    <h2>Restauració de la web</h2><p>Javier Peigneux</p>
    <h2>Música</h2><p>«Viatge a Ítaca» · ${outside('https://www.lluisllach.cat/', 'Lluís Llach')}<br>«Qualsevol nit pot sortir el sol» · Jaume Sisa</p>
    <h2>Portada</h2><p>Recreació artística generada amb IA a partir de fotografies de l’arxiu. Les imatges de la biografia i l’àlbum són les originals.</p></div>`;
}
