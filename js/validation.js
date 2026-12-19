
function initValidation() {
  const form = document.querySelector('#order-form');
  if (!form) return;

  const message = form.querySelector('#form-message');

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const name = form.querySelector('#order-name');
    const email = form.querySelector('#order-email');
    const phone = form.querySelector('#order-phone');
    const dog = form.querySelector('#order-dog');
    const agreement = form.querySelector('#order-agreement');

    clearErrors(form);

    const errors = [];

    if (!name.value.trim() || name.value.trim().length < 2) {
      errors.push({ field: name, message: 'Введите имя (минимум 2 символа).' });
    }

    if (!email.value.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
      errors.push({ field: email, message: 'Введите корректный e-mail.' });
    }

    if (!phone.value.trim() || !/^\+7\d{10}$/.test(phone.value.replace(/\s/g, ''))) {
      errors.push({ field: phone, message: 'Телефон в формате +7XXXXXXXXXX.' });
    }

    if (!dog.value) {
      errors.push({ field: dog, message: 'Выберите собаку.' });
    }

    if (!agreement.checked) {
      errors.push({ field: agreement, message: 'Нужно согласие на обработку данных.' });
    }

    if (errors.length) {
      errors.forEach(({ field, message: msg }) => {
        const errorEl = document.createElement('p');
        errorEl.classList.add('form-error');
        errorEl.textContent = msg;
        field.insertAdjacentElement('afterend', errorEl);
        field.classList.add('order-form__input--error');
      });
      if (message) {
        message.textContent = 'Проверьте поля формы.';
        message.hidden = false;
      }
      return;
    }

    if (message) {
      message.textContent = 'Заявка подготовлена. Мы свяжемся с вами.';
      message.hidden = false;
    }

    form.reset();
  });
}

function clearErrors(form) {
  form.querySelectorAll('.form-error').forEach((el) => el.remove());
  form.querySelectorAll('.order-form__input--error').forEach((el) => el.classList.remove('order-form__input--error'));
}
