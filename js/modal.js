// Модальное окно проекта
import { createElement } from './api.js';
const modal = document.querySelector('#modal');
const image = document.querySelector('#modalImage');
const title = document.querySelector('#modalTitle');
const description = document.querySelector('#modalDescription');
const meta = document.querySelector('#modalMeta');
const features = document.querySelector('#modalFeatures');
const role = document.querySelector('#modalRole');
const demoLink = document.querySelector('#modalDemo');
const githubLink = document.querySelector('#modalGithub');

// Показывает ссылку, только если адрес есть
function setLink(link, url) {
  link.hidden = !url;
  if (url) link.href = url;
}

export function openModal(project) {
  image.hidden = !project.image;
  if (project.image) {
    image.src = project.image;
    image.alt = `Проект: ${project.title}`;
  }
  title.textContent = project.title;
  description.textContent = project.description;

  // Список возможностей собираем заново для каждого проекта
  features.textContent = '';
  (project.features ?? []).forEach((text) => {
    features.appendChild(createElement('li', '', text));
  });
  role.textContent = project.role ? `Моя роль: ${project.role}` : '';

  const year = project.year ? project.year : 'не указан';
  meta.textContent = `Технологии: ${project.technologies.join(', ')}. Год: ${year}. Самооценка: ★ ${project.rating ?? '—'}.`;

  setLink(demoLink, project.demo);
  setLink(githubLink, project.github);
  modal.showModal(); // Escape закрывает такое окно сам
}

export function initModal() {
  document.querySelector('#modalClose').addEventListener('click', () => modal.close());

  // Клик вне окна: сравниваем координаты клика с границами окна
  modal.addEventListener('mousedown', (event) => {
    const { left, right, top, bottom } = modal.getBoundingClientRect();
    const isOutside =
      event.clientX < left || event.clientX > right ||
      event.clientY < top || event.clientY > bottom;
    if (isOutside) modal.close();
  });
}
