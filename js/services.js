// Карточки услуг и кнопка «Заказать»
import { loadSection, createElement } from './api.js';

function addOption({ id, title }) {
  const select = document.querySelector('#service');
  // не добавляем одну услугу дважды
  if (select.querySelector(`option[value="${id}"]`)) return;
  const option = createElement('option', '', title);
  option.value = id;
  select.appendChild(option);
}

function createServiceCard(service) {
  const { id, title, icon, price, unit, description } = service;
  const card = createElement('article', 'card');
  const button = createElement('button', 'btn', 'Заказать');
  button.type = 'button';
  button.dataset.service = id;

  button.addEventListener('click', () => {
    document.querySelector('#service').value = button.dataset.service;
    document.querySelector('#contact').scrollIntoView({ behavior: 'smooth' });
  });

  card.appendChild(createElement('h3', '', `${icon} ${title}`));
  card.appendChild(createElement('p', '', description));
  card.appendChild(createElement('p', 'price', `от ${price.toLocaleString('ru-RU')} сом ${unit}`));
  card.appendChild(button);
  addOption(service);
  return card;
}

export function initServices() {
  loadSection('data/services.json', document.querySelector('#servicesList'), createServiceCard);
}
