  const bookingForm = document.querySelector('.booking-form');
  const bookingSubmit = bookingForm.querySelector('button[type=submit]');
  const bookingStatus = document.querySelector('#booking-status');

  for (const button of document.querySelectorAll('[data-dialog]')) {
    button.addEventListener('click', () => {
      const dialog = document.getElementById(button.dataset.dialog);
      if (dialog.id === 'booking') {
        if (!bookingSubmit.disabled) bookingStatus.textContent = '';
        if (button.dataset.format && !bookingSubmit.disabled) {
          bookingForm.elements.format.value = button.dataset.format;
        }
      }
      dialog.showModal();
    });
  }

  for (const dialog of document.querySelectorAll('dialog')) {
    dialog.querySelector('[data-close]').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', event => {
      if (event.target !== dialog) return;
      const bounds = dialog.getBoundingClientRect();
      const outside = event.clientX < bounds.left || event.clientX > bounds.right ||
        event.clientY < bounds.top || event.clientY > bounds.bottom;
      if (outside) dialog.close();
    });
  }

  bookingForm.addEventListener('submit', async event => {
    event.preventDefault();
    if (bookingSubmit.disabled) return;

    bookingSubmit.disabled = true;
    bookingStatus.textContent = 'Надсилаємо заявку…';

    try {
      const response = await fetch(bookingForm.action, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(bookingForm),
      });
      if (!response.ok) throw new Error('Booking submission failed');

      bookingForm.reset();
      bookingStatus.textContent = 'Заявку надіслано!';
    } catch {
      bookingStatus.textContent = 'Не вдалося надіслати заявку. Спробуй ще раз або напиши в Telegram.';
    } finally {
      bookingSubmit.disabled = false;
    }
  });
