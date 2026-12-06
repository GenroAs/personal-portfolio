// Форма обратной связи: проверки, маска телефона, черновик, имитация отправки
import { saveData, loadData, removeData } from './storage.js';

const form = document.querySelector('#contactForm');
const result = document.querySelector('#formResult');
const counter = document.querySelector('#charCount');
const MAX = 500;

// Правила: RegExp и текст ошибки
const rules = {
  name: {
    check: (v) => /^[A-Za-zА-Яа-яЁёӨөҮүҢң\s'-]{2,40}$/.test(v),
    error: 'Имя: 2–40 букв, без цифр и символов.',
  },
  email: {
    check: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v),
    error: 'Введите email в формате name@example.com.',
  },
  phone: {
    check: (v) => /^\+996 \(\d{3}\) \d{2}-\d{2}-\d{2}$/.test(v),
    error: 'Телефон: +996 (XXX) XX-XX-XX.',
  },
  service: {
    check: (v) => v !== '',
    error: 'Выберите услугу.',
  },
  message: {
    check: (v) => v.trim().length >= 10 && v.length <= MAX,
    error: 'Сообщение: от 10 до 500 символов.',
  },
  consent: {
    check: (v) => v === true,
    error: 'Нужно согласие на обработку данных.',
  },
};

function getValue(field) {
  return field.type === 'checkbox' ? field.checked : field.value.trim();
}

function showError(name, text = '') {
  const field = form.elements[name];
  form.querySelector(`[data-error="${name}"]`).textContent = text;
  field.setAttribute('aria-invalid', String(text !== ''));
}

function validateField(name) {
  const { check, error } = rules[name];
  const isValid = check(getValue(form.elements[name]));
  showError(name, isValid ? '' : error);
  return isValid;
}

// Маска телефона: +996 (XXX) XX-XX-XX
function formatPhone(raw) {
  let digits = raw.replace(/\D/g, '');
  if (digits.startsWith('996')) digits = digits.slice(3);
  digits = digits.slice(0, 9);
  if (digits.length === 0) return '';

  const parts = [digits.slice(0, 3), digits.slice(3, 5), digits.slice(5, 7), digits.slice(7, 9)];
  let text = `+996 (${parts[0]}`;
  if (digits.length >= 3) text += ')';
  if (parts[1]) text += ` ${parts[1]}`;
  if (parts[2]) text += `-${parts[2]}`;
  if (parts[3]) text += `-${parts[3]}`;
  return text;
}

function updateCounter() {
  const length = form.elements.message.value.length;
  counter.textContent = `${length} / ${MAX}`;
  counter.classList.toggle('counter--limit', length >= MAX);
}

// Имитация отправки: Promise с задержкой
function fakeSend(data) {
  return new Promise((resolve, reject) => {
    setTimeout(() => (data.email.includes('fail') ? reject(new Error('Сбой')) : resolve()), 1200);
  });
}

async function handleSubmit(event) {
  event.preventDefault();
  const names = Object.keys(rules);
  // every остановился бы на первой ошибке, поэтому сначала проверяем все поля
  const results = names.map(validateField);
  if (results.some((ok) => !ok)) {
    result.textContent = 'Исправьте ошибки в форме.';
    form.elements[names[results.indexOf(false)]].focus();
    return;
  }

  const data = Object.fromEntries(new FormData(form));
  const button = form.querySelector('button[type="submit"]');
  button.disabled = true;
  result.textContent = 'Отправка…';
  try {
    await fakeSend(data);
    result.textContent = `Спасибо, ${data.name}! Заявка принята (демонстрация: сообщение никуда не отправлено).`;
    form.reset();
    sessionStorage.removeItem('draft');
    updateCounter();
  } catch (error) {
    console.error(error);
    result.textContent = 'Не удалось отправить. Попробуйте ещё раз.';
  } finally {
    button.disabled = false;
  }
}

export function initForm() {
  const message = form.elements.message;

  // Черновик хранится только пока открыта вкладка
  message.value = sessionStorage.getItem('draft') ?? '';
  updateCounter();
  message.addEventListener('input', () => {
    updateCounter();
    sessionStorage.setItem('draft', message.value);
  });

  form.elements.phone.addEventListener('input', (event) => {
    event.target.value = formatPhone(event.target.value);
  });
  form.elements.phone.addEventListener('focus', (event) => {
    if (!event.target.value) event.target.value = '+996 (';
  });
  form.elements.phone.addEventListener('blur', (event) => {
    if (event.target.value === '+996 (') event.target.value = '';
  });

  // Проверяем поле, когда пользователь его покинул
  for (const name of Object.keys(rules)) {
    form.elements[name].addEventListener('blur', () => validateField(name));
    form.elements[name].addEventListener('change', () => validateField(name));
  }
  form.addEventListener('submit', handleSubmit);
}
