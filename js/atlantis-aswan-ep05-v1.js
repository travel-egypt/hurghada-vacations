(() => {
  'use strict';
  const card = document.getElementById('aswan-stories-ep05');
  const content = document.querySelector('main.at-master article');
  if (!card || !content) return;

  // Tour Master rebuilds <main>. The static card sits outside it until that
  // rebuild finishes so the generic gallery cannot absorb the featured video.
  const media = content.querySelector('.at-media-section, #destination-preview');
  if (media && media.parentNode === content) content.insertBefore(card, media);
  else content.append(card);

  const film = card.querySelector('video');
  if (film) film.addEventListener('play', () => {
    content.querySelectorAll('video').forEach(other => { if (other !== film) other.pause(); });
  });

  if (location.hash === '#' + card.id) {
    requestAnimationFrame(() => card.scrollIntoView({block: 'start'}));
  }
})();
