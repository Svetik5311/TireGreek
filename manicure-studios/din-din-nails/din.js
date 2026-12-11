const pricePanel = document.querySelector('.din-prices');
document.querySelector('[data-open-prices]').addEventListener('click', () => {
  pricePanel.open = true;
  pricePanel.querySelector('summary').focus({ preventScroll: true });
});
