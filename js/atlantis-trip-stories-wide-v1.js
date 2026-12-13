(() => {
  'use strict';
  const article = document.querySelector('main.at-master article');
  if (!article) return;
  const anchor = article.querySelector('.at-media-section, #destination-preview');
  const cards = [...document.querySelectorAll('[data-atl-tour-story]')];
  for (const card of cards) {
    if (anchor && anchor.parentNode === article) article.insertBefore(card, anchor);
    else article.append(card);
    const film = card.querySelector('video');
    film?.addEventListener('play', () => {
      for (const other of article.querySelectorAll('video')) if (other !== film) other.pause();
    });
  }
  const chosen = cards.find(card => location.hash === '#' + card.id);
  if (chosen) requestAnimationFrame(() => chosen.scrollIntoView({block:'start'}));
})();
