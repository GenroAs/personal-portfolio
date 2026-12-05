// Карточки навыков
import { loadSection, createElement } from './api.js';

function createSkillCard({ name, icon, level, description }) {
  const card = createElement('article', 'card');
  const bar = createElement('progress', 'progress');
  bar.max = 100;
  bar.value = level;
  bar.setAttribute('aria-label', `Уровень владения: ${name}`);

  card.appendChild(createElement('h3', '', `${icon} ${name}`));
  card.appendChild(createElement('p', '', description));
  card.appendChild(bar);
  card.appendChild(createElement('p', '', `${level}%`));
  return card;
}

export function initSkills() {
  loadSection('data/skills.json', document.querySelector('#skillsList'), createSkillCard);
}
