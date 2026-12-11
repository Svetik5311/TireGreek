const lightbox = document.querySelector('.ks-lightbox');
const fullPhoto = lightbox.querySelector('img');
const caption = lightbox.querySelector('figcaption');
let photos = [];
let index = 0;
let trigger;
function showPhoto(next) {
  index = (next + photos.length) % photos.length;
  const photo = photos[index];
  fullPhoto.src = photo.dataset.zoom;
  fullPhoto.alt = photo.querySelector('span').textContent;
  caption.textContent = fullPhoto.alt + ' · ' + (index + 1) + ' / ' + photos.length;
}
lightbox.querySelector('.ks-close').addEventListener('click', () => lightbox.close());
lightbox.querySelector('.ks-light-prev').addEventListener('click', () => showPhoto(index - 1));
lightbox.querySelector('.ks-light-next').addEventListener('click', () => showPhoto(index + 1));
lightbox.addEventListener('click', event => {
  if (event.target === lightbox) lightbox.close();
});
lightbox.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault();
    showPhoto(index + (event.key === 'ArrowLeft' ? -1 : 1));
  }
});
lightbox.addEventListener('close', () => trigger?.focus({ preventScroll: true }));

for (const carousel of document.querySelectorAll('[data-carousel]')) {
  const track = carousel.querySelector('.ks-track');
  const previous = carousel.querySelector('[data-prev]');
  const next = carousel.querySelector('[data-next]');
  const tiles = Array.from(track.children);
  function updateState() {
    previous.disabled = track.scrollLeft < 2;
    next.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 2;
  }
  function move(direction) {
    const step = tiles[1].offsetLeft - tiles[0].offsetLeft;
    const behavior = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth';
    track.scrollBy({ left: direction * step, behavior });
  }
  previous.addEventListener('click', () => move(-1));
  next.addEventListener('click', () => move(1));
  track.addEventListener('scroll', updateState, { passive: true });
  new ResizeObserver(updateState).observe(track);
  updateState();
  const group = Array.from(track.querySelectorAll('[data-zoom]'));
  group.forEach((button, position) => button.addEventListener('click', () => {
    photos = group;
    trigger = button;
    showPhoto(position);
    lightbox.showModal();
  }));
}
