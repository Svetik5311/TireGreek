const rail = document.querySelector('.bl-rail');
const scrollButtons = [...document.querySelectorAll('[data-scroll]')];
function updateCarousel() {
  scrollButtons[0].disabled = rail.scrollLeft < 2;
  scrollButtons[1].disabled = rail.scrollLeft + rail.clientWidth > rail.scrollWidth - 2;
}
for (const button of scrollButtons) {
  button.addEventListener('click', () => rail.scrollBy({
    left: Number(button.dataset.scroll) * rail.clientWidth * .8,
    behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
  }));
}
rail.addEventListener('scroll', updateCarousel, { passive: true });
new ResizeObserver(updateCarousel).observe(rail);
updateCarousel();

const preview = document.querySelector('#preview');
const image = preview.querySelector('img');
const title = preview.querySelector('h2');
const arrows = [...preview.querySelectorAll('[data-step]')];
let photos = [];
let index = 0;

function showPhoto(nextIndex) {
  index = Math.max(0, Math.min(photos.length - 1, nextIndex));
  image.src = 'assets/' + photos[index].dataset.photo;
  image.alt = photos[index].querySelector('img').alt;
  title.textContent = photos.length > 1 ? 'Фото ' + (index + 1) + ' из ' + photos.length : 'Фото';
  arrows[0].disabled = index === 0;
  arrows[1].disabled = index === photos.length - 1;
}

document.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (button?.dataset.open) {
    document.getElementById(button.dataset.open).showModal();
  } else if (button?.hasAttribute('data-close')) {
    button.closest('dialog').close();
  } else if (button?.dataset.photo) {
    const group = button.closest('.bl-rail, .gal__rail, .bl-branches .bl-card, .bl-cards');
    photos = [...group.querySelectorAll('[data-photo]')];
    showPhoto(photos.indexOf(button));
    preview.showModal();
  } else if (button?.dataset.step) {
    showPhoto(index + Number(button.dataset.step));
  }
});

preview.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault();
    showPhoto(index + (event.key === 'ArrowLeft' ? -1 : 1));
  }
});

for (const dialog of document.querySelectorAll('.bl-dialog')) {
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const bounds = dialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right ||
        event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
  });
}


for (const link of document.querySelectorAll('[data-call]')) {
  link.addEventListener('click', event => {
    const mobile = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent) ||
      (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    if (mobile) return;
    event.preventDefault();
    document.getElementById('call').showModal();
  });
}
