'use strict';
// Flash iniciava la música quan s'entrava a Biografia o Amics.
const tracks = {
  biografia: ['ViatgeItaca', 'Viatge a Ítaca', 'Lluís Llach'],
  amics: ['jaumesisa', 'Qualsevol nit pot sortir el sol', 'Jaume Sisa']
};

function sectionMusic(audio, selectTrack) {
  let section = '';
  let automatic = false;
  let silenced = false;
  audio.addEventListener('playing', () => { silenced = false; });

  function enter(next, fromLink) {
    if (next === section) return;
    section = next;
    // Una pausa feta pel lector es manté en canviar de secció.
    if (audio.paused && !audio.ended && audio.currentTime > 0) silenced = true;
    if (automatic) {
      audio.pause();
      audio.currentTime = 0;
      automatic = false;
    }
    if (!Object.hasOwn(tracks, next) || !audio.paused) return;
    selectTrack(next);
    if (!fromLink || silenced) return;
    automatic = true;
    // Si el navegador ho bloqueja, queda disponible el control manual.
    audio.play().catch(() => {});
  }

  // Safari necessita que play() s'execute dins del gest de navegació.
  document.addEventListener('click', event => {
    const link = event.target.closest('a[href^="#"]');
    if (!link || link.classList.contains('skip') || event.defaultPrevented ||
        event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    enter(link.hash.slice(1).split('/')[0], true);
  });
  return {
    render: next => enter(next, false),
    pause: () => { silenced = true; audio.pause(); },
    manual: () => { automatic = false; }
  };
}
