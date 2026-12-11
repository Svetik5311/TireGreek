const pricePanel = document.querySelector('.din-prices');
for (const link of document.querySelectorAll('[data-open-prices]')) {
  link.addEventListener('click', () => {
    pricePanel.open = true;
    pricePanel.querySelector('summary').focus({ preventScroll: true });
  });
}
