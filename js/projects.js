// Карточки проектов и кнопка «Показать ещё»
import { fetchData, createElement } from './api.js';

const STEP = 3;
let projects = [];
let visibleCount = STEP;

const list = document.querySelector('#projectsList');
const statusText = document.querySelector('#projectsStatus');
const counter = document.querySelector('#counter');
const moreButton = document.querySelector('#showMore');

function createLink(url, text) {
  const link = createElement('a', 'project__link', text);
  link.href = url;
  link.target = '_blank';
  link.rel = 'noopener';
  return link;
}

function createProjectCard(project) {
  const { title, description, technologies, year, role, image, demo, github } = project;
  const card = createElement('article', 'card project');

  if (image) {
    const img = createElement('img', 'project__image');
    img.src = image;
    img.alt = `Проект: ${title}`;
    img.loading = 'lazy';
    card.appendChild(img);
  } else {
    // Заглушка, если картинки пока нет
    card.appendChild(createElement('div', 'project__image project__image--empty', title[0]));
  }

  card.appendChild(createElement('h3', '', title));
  card.appendChild(createElement('p', '', description));

  const tags = createElement('div', 'tags');
  for (const tech of technologies) {
    tags.appendChild(createElement('span', 'tag', tech));
  }
  card.appendChild(tags);

  if (year) card.appendChild(createElement('p', 'project__meta', `Год: ${year}`));
  if (role) card.appendChild(createElement('p', 'project__meta', role));
  if (demo) card.appendChild(createLink(demo, 'Сайт'));
  if (github) card.appendChild(createLink(github, 'GitHub'));
  return card;
}

function renderProjects() {
  const shown = projects.slice(0, visibleCount);
  list.textContent = '';
  shown.forEach((project) => list.appendChild(createProjectCard(project)));
  counter.textContent = `Всего: ${projects.length}, показано: ${shown.length}`;
  moreButton.hidden = shown.length >= projects.length;
}

async function loadProjects() {
  statusText.textContent = 'Загрузка…';
  moreButton.hidden = true;
  try {
    projects = await fetchData('data/projects.json');
    statusText.textContent = projects.length ? '' : 'Проектов пока нет.';
    renderProjects();
  } catch (error) {
    console.error(error);
    statusText.textContent = 'Не удалось загрузить проекты. ';
    const retry = createElement('button', 'btn', 'Повторить');
    retry.type = 'button';
    retry.addEventListener('click', loadProjects);
    statusText.appendChild(retry);
  }
}

export function initProjects() {
  moreButton.addEventListener('click', () => {
    visibleCount += STEP;
    renderProjects();
  });
  loadProjects();
}
