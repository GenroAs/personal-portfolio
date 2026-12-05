// FAQ-аккордеон: открыт только один ответ
import { loadSection, createElement } from './api.js';

const list = document.querySelector('#faqList');
let count = 0;

function setOpen(item, isOpen) {
  const button = item.querySelector('.faq__question');
  button.setAttribute('aria-expanded', String(isOpen));
  item.querySelector('.faq__icon').textContent = isOpen ? '−' : '+';
  item.querySelector('.faq__answer').hidden = !isOpen;
  item.classList.toggle('faq__item--open', isOpen);
}

function createFaqItem({ question, answer }) {
  count++;
  const item = createElement('div', 'card faq__item');
  const heading = createElement('h3', 'faq__title');
  const button = createElement('button', 'faq__question');
  button.type = 'button';
  button.setAttribute('aria-expanded', 'false');
  button.setAttribute('aria-controls', `faq-answer-${count}`);
  button.appendChild(createElement('span', '', question));
  button.appendChild(createElement('span', 'faq__icon', '+'));

  const text = createElement('p', 'faq__answer', answer);
  text.id = `faq-answer-${count}`;
  text.hidden = true;

  button.addEventListener('click', () => {
    const willOpen = button.getAttribute('aria-expanded') === 'false';
    // сначала закрываем все, потом открываем выбранный
    list.querySelectorAll('.faq__item').forEach((other) => setOpen(other, false));
    setOpen(item, willOpen);
  });

  heading.appendChild(button);
  item.appendChild(heading);
  item.appendChild(text);
  return item;
}

export function initFaq() {
  loadSection('data/faq.json', list, createFaqItem);
}
