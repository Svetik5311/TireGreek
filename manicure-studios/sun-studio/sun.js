const prices = document.querySelector('#prices');
let opener;
for (const link of document.querySelectorAll('[data-open-prices]')) {
  link.addEventListener('click', event => {
    event.preventDefault();
    opener = link;
    prices.scrollTop = 0;
    prices.showModal();
  });
}
prices.querySelector('.sun-close').addEventListener('click', () => prices.close());
prices.addEventListener('click', event => {
  if (event.target !== prices) return;
  const bounds = prices.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right ||
      event.clientY < bounds.top || event.clientY > bounds.bottom) prices.close();
});
prices.addEventListener('close', () => opener?.focus({preventScroll:true}));
