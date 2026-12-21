// Карточки проектов и кнопка «Показать ещё»
import { fetchData, createElement } from './api.js';
import { saveData, loadData, removeData } from './storage.js';
import { openModal } from './modal.js';

const STEP = 3;
let projects = [];
let visibleCount = STEP;
let favorites = loadData('favorites', []); // id избранных проектов
let showFavoritesOnly = false; // показывать только избранное

const list = document.querySelector('#projectsList');
const statusText = document.querySelector('#projectsStatus');
const counter = document.querySelector('#counter');
const moreButton = document.querySelector('#showMore');
const searchInput = document.querySelector('#search');
const categoryFilter = document.querySelector('#categoryFilter');
const techFilter = document.querySelector('#techFilter');
const sortSelect = document.querySelector('#sort');
const resetButton = document.querySelector('#resetFilters');
const favoritesButton = document.querySelector('#favoritesOnly');

// Название категории для пользователя
function getCategoryName(category) {
  switch (category) {
    case 'web': return 'Сайты';
    case 'app': return 'Веб-приложения';
    case 'robotics': return 'Робототехника';
    case 'game': return 'Игры';
    case 'design': return 'Дизайн';
    default: return category;
  }
}

// Откладывает вызов, пока пользователь печатает
function debounce(callback, delay = 300) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => callback(...args), delay);
  };
}

// Заполняет выпадающий список значениями без повторов
function fillSelect(select, values, getText = (value) => value) {
  [...new Set(values)].forEach((value) => {
    const option = createElement('option', '', getText(value));
    option.value = value;
    select.appendChild(option);
  });
}

// Поиск, фильтры и сортировка
function getFilteredProjects() {
  const query = searchInput.value.trim().toLowerCase();
  const category = categoryFilter.value;
  const tech = techFilter.value;

  const found = projects.filter((project) => {
    const { title, description, technologies } = project;
    const matchesSearch =
      title.toLowerCase().includes(query) ||
      description.toLowerCase().includes(query) ||
      technologies.some((item) => item.toLowerCase().includes(query));
    const matchesCategory = category === 'all' || project.category === category;
    const matchesTech = tech === 'all' || technologies.includes(tech);
    const matchesFavorite = !showFavoritesOnly || favorites.includes(project.id);
    return matchesSearch && matchesCategory && matchesTech && matchesFavorite;
  });

  return sortProjects(found, sortSelect.value);
}

function sortProjects(items, type = 'default') {
  const copy = [...items]; // копия, чтобы не менять исходный массив
  switch (type) {
    case 'az': return copy.sort((a, b) => a.title.localeCompare(b.title, 'ru'));
    case 'za': return copy.sort((a, b) => b.title.localeCompare(a.title, 'ru'));
    case 'rating': return copy.sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0));
    case 'year': return copy.sort((a, b) => (b.year ?? 0) - (a.year ?? 0));
    default: return copy;
  }
}

// Добавить в избранное или убрать
function toggleFavorite(id) {
  favorites = favorites.includes(id)
    ? favorites.filter((item) => item !== id)
    : [...favorites, id];
  saveData('favorites', favorites);
  renderProjects();
  // возвращаем фокус на то же сердечко
  list.querySelector(`.favorite[data-id="${id}"]`)?.focus();
}

function createFavoriteButton({ id, title }) {
  const isFavorite = favorites.includes(id);
  const button = createElement('button', 'favorite', isFavorite ? '♥' : '♡');
  button.type = 'button';
  button.dataset.id = id;
  button.classList.toggle('favorite--active', isFavorite);
  button.setAttribute('aria-pressed', String(isFavorite));
  button.setAttribute('aria-label', `Избранное: ${title}`);
  button.addEventListener('click', () => toggleFavorite(id));
  return button;
}

function createDetailsButton(id) {
  const button = createElement('button', 'btn btn--outline project__more', 'Подробнее');
  button.type = 'button';
  button.dataset.id = id;
  button.addEventListener('click', () => {
    const project = projects.find((item) => item.id === Number(button.dataset.id));
    if (project) openModal(project);
  });
  return button;
}

// На карточке только главное, остальное — в окне «Подробнее»
function createProjectCard(project) {
  const { id, title, short, technologies, year, rating, image } = project;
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

  card.appendChild(createFavoriteButton(project));
  card.appendChild(createElement('h3', '', title));
  card.appendChild(createElement('p', '', short));

  const tags = createElement('div', 'tags');
  technologies.slice(0, 3).forEach((tech) => {
    tags.appendChild(createElement('span', 'tag', tech));
  });
  if (technologies.length > 3) {
    tags.appendChild(createElement('span', 'tag', `+${technologies.length - 3}`));
  }
  card.appendChild(tags);

  const info = [year, rating && `★ ${rating}`].filter(Boolean).join(' · ');
  card.appendChild(createElement('p', 'project__meta', info));
  card.appendChild(createDetailsButton(id));
  return card;
}

// Вид кнопки «Избранное»: нажата или нет
function updateFavoritesButton() {
  favoritesButton.setAttribute('aria-pressed', String(showFavoritesOnly));
  favoritesButton.classList.toggle('btn--active', showFavoritesOnly);
  favoritesButton.textContent = showFavoritesOnly ? '♥ Избранное' : '♡ Избранное';
}

function renderProjects() {
  const found = getFilteredProjects();
  const shown = found.slice(0, visibleCount);
  list.textContent = '';
  shown.forEach((project) => list.appendChild(createProjectCard(project)));
  counter.textContent = `Всего: ${projects.length}, найдено: ${found.length}, показано: ${shown.length}, в избранном: ${favorites.length}`;
  statusText.textContent = found.length
    ? ''
    : showFavoritesOnly && favorites.length === 0
      ? 'В избранном пока ничего нет. Нажмите ♡ на карточке.'
      : 'Ничего не найдено. Измените запрос или нажмите «Сбросить».';
  updateFavoritesButton();
  moreButton.hidden = shown.length >= found.length;
}

// После изменения фильтров начинаем показ сначала
function saveFilters() {
  saveData('filters', {
    query: searchInput.value,
    category: categoryFilter.value,
    tech: techFilter.value,
    favoritesOnly: showFavoritesOnly,
  });
  saveData('sort', sortSelect.value);
}

// Выбирает сохранённое значение, если такой пункт ещё есть
function setSelect(select, value) {
  const exists = [...select.options].some((option) => option.value === value);
  if (exists) select.value = value;
}

function restoreFilters() {
  const { query = '', category = 'all', tech = 'all', favoritesOnly = false } = loadData('filters', {});
  showFavoritesOnly = favoritesOnly;
  searchInput.value = query;
  setSelect(categoryFilter, category);
  setSelect(techFilter, tech);
  setSelect(sortSelect, loadData('sort', 'default'));
}

function applyFilters() {
  saveFilters();
  visibleCount = STEP;
  renderProjects();
}

function resetFilters() {
  searchInput.value = '';
  categoryFilter.value = 'all';
  techFilter.value = 'all';
  sortSelect.value = 'default';
  showFavoritesOnly = false;
  removeData('filters');
  removeData('sort');
  visibleCount = STEP;
  renderProjects();
}

async function loadProjects() {
  statusText.textContent = 'Загрузка…';
  moreButton.hidden = true;
  try {
    projects = await fetchData('data/projects.json');
    fillSelect(categoryFilter, projects.map((project) => project.category), getCategoryName);
    fillSelect(techFilter, projects.flatMap((project) => project.technologies));
    restoreFilters();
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
  searchInput.addEventListener('input', debounce(applyFilters));
  [categoryFilter, techFilter, sortSelect].forEach((select) => {
    select.addEventListener('change', applyFilters);
  });
  favoritesButton.addEventListener('click', () => {
    showFavoritesOnly = !showFavoritesOnly;
    applyFilters();
  });
  resetButton.addEventListener('click', resetFilters);
  loadProjects();
}
