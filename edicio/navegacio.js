'use strict';
const pages = {inici:home,proleg:prologue,biografia:chapter,llibres:catalogue,album:archive,
  fotos:photo,videos:cinema,amics:friends,contactes:contact,noticies:newsPage};
const main=$('main'), header=$('header'), dialog=$('dialog');
header.innerHTML=`<a href="#inici" class="brand" aria-label="Clara Santiró · Inici">${brand}</a>
  <nav id="links" aria-label="Principal">${menu.map(s=>`<a href="#${s}">${routes[s]}</a>`).join('')}</nav>
  <button class="sound" aria-label="Música" aria-expanded="false" aria-controls="songs">
    <i></i><i></i><i></i><i></i><i></i><span>Música</span>
  </button>
  <button class="toggle" aria-controls="links" aria-expanded="false" aria-label="Menú"><i></i><i></i></button>
  <section id="songs" hidden aria-label="Música"><strong>Música</strong>
    ${Object.entries(tracks).map(([key,[,song,artist]])=>`<button data-track="${key}">${song}<small>${artist}</small></button>`).join('')}
    <audio preload="none" controls></audio>
  </section>`;
$('footer').innerHTML=`<a href="#inici" class="wordmark">Clara Santiró</a>
  <nav><a class="to-prologue" href="#proleg"><img src="../assets/gripau.jpg" alt="">Pròleg</a><a href="#noticies">Biblioteca</a><a href="#contactes">Contacte i crèdits</a>
  <a href="../versions/index.html">Propostes · ${version.toUpperCase()}</a></nav>
  <small>Portada recreada amb IA · <a href="../index.html">Portada original ↗</a> · Fotografies originals a l’àlbum</small>`;
const songs=$('#songs'), sound=$('.sound'), audio=$('audio'), toggle=$('.toggle');
function closeMenus() {
  toggle.setAttribute('aria-expanded','false');
  header.classList.remove('opened');
  songs.hidden=true;
  sound.setAttribute('aria-expanded','false');
}
toggle.onclick=()=>{
  const open=!header.classList.contains('opened');
  closeMenus();
  header.classList.toggle('opened',open);
  toggle.setAttribute('aria-expanded',String(open));
};
sound.onclick=()=>{
  const open=songs.hidden;
  closeMenus();
  songs.hidden=!open;
  sound.setAttribute('aria-expanded',String(open));
};
const soundtrack = sectionMusic(audio, selectTrack);
function selectTrack(key) {
  if (key===audio.dataset.track) return;
  audio.dataset.track=key;
  audio.src='../assets/audio/'+tracks[key][0]+'.mp3';
  audio.setAttribute('aria-label',tracks[key][1]);
  songs.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.track===key)));
}
songs.querySelectorAll('button').forEach(b=>b.onclick=async()=>{
  if (!audio.paused && audio.dataset.track===b.dataset.track) return soundtrack.pause();
  soundtrack.manual();
  selectTrack(b.dataset.track);
  try { await audio.play(); } catch { audio.focus(); }
});
audio.onplaying=audio.onpause=()=>sound.classList.toggle('playing',!audio.paused);
document.addEventListener('click', e=>{
  if(!header.contains(e.target) || e.target.closest('a')) closeMenus();
  const zoom=e.target.closest('.zoom');
  if (zoom) {
    const img=zoom.querySelector('img');
    $('dialog img').src=img.src;
    $('dialog img').alt=img.alt;
    dialog.showModal();
  }
});
dialog.onclick=()=>dialog.close();
$('.skip').onclick=e=>{e.preventDefault();main.focus()};
document.addEventListener('keydown', e=>{
  if (e.key==='Escape') closeMenus();
  if (dialog.open || e.altKey || e.ctrlKey || e.metaKey || e.target.closest('audio,video,select,input')) return;
  if(e.key==='ArrowRight') main.querySelector('[rel=next]')?.click();
  if(e.key==='ArrowLeft') main.querySelector('[rel=prev]')?.click();
});
let touch;
main.addEventListener('touchstart', e=>{
  touch=e.touches.length===1 && e.target.closest('.photo') ? e.touches[0] : null;
},{passive:true});
main.addEventListener('touchend', e=>{
  if(!touch) return;
  const dx=e.changedTouches[0].clientX-touch.clientX;
  if(Math.abs(dx)>44 && Math.abs(dx)>2*Math.abs(e.changedTouches[0].clientY-touch.clientY))
    main.querySelector(dx>0?'[rel=prev]':'[rel=next]')?.click();
  touch=null;
});
const observer=new IntersectionObserver(entries=>{
  for (const entry of entries) if(entry.isIntersecting){
    entry.target.classList.add('visible');
    observer.unobserve(entry.target);
  }
},{rootMargin:'0px 0px 30px 0px'});
function render(){
  const [route,n]=location.hash.slice(1).split('/');
  const key=Object.hasOwn(pages,route)?route:'inici';
  const i=Number(n)-1;
  const idx=Number.isInteger(i)&&i>=0&&i<counts[key]?i:-1;
  closeMenus();
  observer.disconnect();
  dialog.close();
  document.body.dataset.page=key;
  document.title=(key==='inici'?'':routes[key]+' · ')+'Clara Santiró · '+version.toUpperCase();
  header.querySelectorAll('nav a').forEach(a=>{
    if(a.hash==='#'+(['videos','fotos'].includes(key)?'album':key))a.setAttribute('aria-current','page');
    else a.removeAttribute('aria-current');
  });
  const isHome=key==='inici';
  main.className=isHome?'home':'inner '+key;
  main.innerHTML=pages[key](idx);
  soundtrack.render(key);
  if(!audio.src) selectTrack('biografia');
  const film=$('video');
  if(film) film.onplay=()=>audio.pause();
  audio.onplay=()=>film?.pause();
  main.querySelectorAll('.reveal,.shelf .book,.timeline a,.friends a').forEach(el=>observer.observe(el));
  if(isHome && typeof activateHome==='function')activateHome();
  window.scrollTo(0,0);
  if(location.hash) main.focus({preventScroll:true});
}
window.addEventListener('hashchange',render);
render();
