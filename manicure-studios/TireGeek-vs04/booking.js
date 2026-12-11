(() => {
  const dialog = document.querySelector('.ks-booking-dialog');
  const prices = document.querySelector('dialog[aria-labelledby="price-title"]');
  const start = dialog.querySelector('[data-booking-start]');
  const form = dialog.querySelector('[data-booking-form]');
  const send = dialog.querySelector('[data-booking-send]');
  const service = dialog.querySelector('[data-booking-service]');
  const specialist = dialog.querySelector('[data-booking-specialist]');
  let route;
  let opener;

  for (const section of prices.querySelectorAll('.ks-price-content section')) {
    const group = document.createElement('optgroup');
    group.label = section.querySelector('h3').textContent;
    for (const row of section.querySelectorAll('dl div')) {
      const name = row.querySelector('dt').textContent;
      const price = row.querySelector('dd').textContent;
      group.append(new Option(name + ' — ' + price, name));
    }
    service.append(group);
  }

  function updateMessage() {
    send.hidden = !(route === 'service' ? service.value : specialist.value);
    const parts = [
      'Здравствуйте! Хочу записаться в салон «Кейс».',
      service.value && 'Услуга: ' + service.value + '.',
      specialist.value && 'Специалист: ' + specialist.value + '.',
      'Подскажите, пожалуйста, ближайшее свободное время.',
    ];
    const text = encodeURIComponent(parts.filter(Boolean).join(' '));
    dialog.querySelector('[data-booking-wa]').href = 'https://wa.me/79961242270?text=' + text;
    dialog.querySelector('[data-booking-tg]').href = 'https://t.me/+79961242270?text=' + text;
  }

  function showStart() {
    start.hidden = false;
    form.hidden = true;
    service.selectedIndex = 0;
    specialist.selectedIndex = 0;
    dialog.querySelector('.ks-price-content').scrollTop = 0;
  }

  for (const button of document.querySelectorAll('[data-open-booking]')) {
    button.addEventListener('click', () => {
      opener = prices.open ? document.querySelector('[data-open-prices]') : button;
      if (prices.open) prices.close();
      showStart();
      dialog.showModal();
    });
  }

  for (const button of start.querySelectorAll('[data-booking-route]')) {
    button.addEventListener('click', () => {
      route = button.dataset.bookingRoute;
      const primary = route === 'service' ? service : specialist;
      form.querySelector('.ks-booking-fields').prepend(primary.closest('label'));
      start.hidden = true;
      form.hidden = false;
      updateMessage();
      primary.focus();
    });
  }

  form.addEventListener('change', updateMessage);
  form.querySelector('[data-booking-back]').addEventListener('click', () => {
    showStart();
    start.querySelector('[data-booking-route="' + route + '"]').focus();
  });
  dialog.addEventListener('close', () => {
    if (!dialog.open) opener?.focus({ preventScroll: true });
  });
})();
