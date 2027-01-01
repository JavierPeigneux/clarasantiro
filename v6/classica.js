'use strict';

// Manté la tira de miniatures mentre canvia la fotografia principal.
const strip = document.createElement('nav');
strip.className = 'tira';
strip.setAttribute('aria-label','Miniatures de les fotografies');
let currentPhoto = 0;
let expanded = 0;
const dialogNav = lightbox.querySelector('nav');

function markCurrent(container, index) {
  container.querySelector('[aria-current]')?.removeAttribute('aria-current');
  const item = container.children[index];
  item.setAttribute('aria-current', 'page');
  if (container === strip) {
    strip.scrollLeft = item.offsetLeft - (strip.clientWidth - item.offsetWidth) / 2;
  } else if (index) {
    item.scrollIntoView({block:'center',behavior:'instant'});
  }
}

function showPhoto(index) {
  if (!strip.children.length) {
    strip.innerHTML = fotos.map((caption,i) => link('fotos/'+(i+1),
      `<img width="64" height="48" src="${assets}fotos/${i+1}.jpg" alt="${i+1}. ${escapeText(caption||'Fotografia')}">`)).join('');
  }
  main.append(strip);
  markCurrent(strip,index);
  const pager = $('.pagines');
  pager.querySelectorAll('a,span[aria-hidden]').forEach((el,i) => {
    el.setAttribute('aria-label',i ? 'Fotografia següent' : 'Fotografia anterior');
    el.textContent = i ? '›' : '‹';
  });
  const image = $('figure .zoom');
  image.style.setProperty('--from',index < currentPhoto ? '-16px' : '16px');
  image.setAttribute('aria-label','Amplia la fotografia '+(index+1));
  currentPhoto = expanded = index;
  updateDialog();
}

function updateDialog() {
  const img = lightbox.querySelector('img');
  img.src = assets+'fotos/'+(expanded+1)+'.jpg';
  img.alt = fotos[expanded] || 'Fotografia '+(expanded+1);
  dialogNav.querySelector('span').textContent = (expanded+1)+' / '+fotos.length +
    (fotos[expanded] ? ' · '+fotos[expanded] : '');
  dialogNav.querySelector('[data-dir="-1"]').disabled = expanded === 0;
  dialogNav.querySelector('[data-dir="1"]').disabled = expanded === fotos.length-1;
}

function advance(step) {
  if (expanded+step < 0 || expanded+step >= fotos.length) return;
  expanded += step;
  updateDialog();
}
dialogNav.onclick = event => {
  event.stopPropagation();
  const button = event.target.closest('button');
  if (button) advance(Number(button.dataset.dir));
};
lightbox.addEventListener('keydown', event => {
  if (dialogNav.hidden) return;
  if (event.key === 'ArrowLeft') advance(-1);
  if (event.key === 'ArrowRight') advance(1);
});
let finger;
lightbox.addEventListener('touchstart', event => {
  finger = !dialogNav.hidden && event.touches.length===1 ? event.touches[0] : null;
},{passive:true});
lightbox.addEventListener('touchend', event => {
  if (!finger) return;
  const dx = event.changedTouches[0].clientX - finger.clientX;
  const dy = event.changedTouches[0].clientY - finger.clientY;
  if (Math.abs(dx)>48 && Math.abs(dx)>Math.abs(dy)*1.5) advance(dx<0?1:-1);
  finger = null;
},{passive:true});
lightbox.addEventListener('close', () => {
  if (dialogNav.hidden || currentPhoto===expanded || !location.hash.startsWith('#fotos')) return;
  location.replace('#fotos/'+(expanded+1));
});

function enhance() {
  const section = $('#interior').hidden ? 'portada' : $('#interior').className;
  document.title += ' · ' + document.documentElement.dataset.version;
  dialogNav.hidden = section!=='fotos';
  if (section==='fotos') {
    const index = Number(location.hash.split('/')[1])-1;
    showPhoto(Number.isInteger(index) && index>=0 && index<fotos.length ? index : 0);
  }
  if (section==='galeria') markCurrent($('.graella'),currentPhoto);
  if (section==='album') {
    $('.tria').innerHTML = `<a href="#fotos">Fotos <small>${fotos.length}</small></a>
      <a href="#videos/1">Vídeos <small>${videos.length}</small></a>
      <a href="#galeria">Totes les fotos</a>`;
  }
  if (section==='contactes') {
    if (document.documentElement.dataset.version==='V7') {
      $('dl').insertAdjacentHTML('beforeend','<dt>Retrat de la portada</dt><dd>Martín Forés</dd>');
    }
    $('dl').insertAdjacentHTML('beforeend','<dt>Propostes</dt><dd><a href="../versions/index.html">Compara les versions ↗</a></dd>');
  }
  const book = $('.prestatge [aria-current]');
  if (book) book.parentNode.scrollLeft = book.offsetLeft - (book.parentNode.clientWidth-book.offsetWidth)/2;
}
window.addEventListener('hashchange',enhance);
enhance();
