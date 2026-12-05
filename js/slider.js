// Слайдер демонстрационных отзывов
import { fetchData, createElement } from './api.js';

const DELAY = 4000;
let reviews = [];
let current = 0;
let timer = null;

const slider = document.querySelector('#slider');
const slide = document.querySelector('#slide');
const slideCounter = document.querySelector('#slideCounter');
const dots = document.querySelector('#dots');
const prevButton = document.querySelector('#prevSlide');
const nextButton = document.querySelector('#nextSlide');

// Сколько карточек помещается на экране
function getPerView() {
  if (window.matchMedia('(max-width: 767px)').matches) return 1;
  if (window.matchMedia('(max-width: 1100px)').matches) return 2;
  return 3;
}

function createReviewCard({ name, service, text, rating, photo }, number, isMain) {
  const card = createElement('article', isMain ? 'review review--main' : 'review');

  const head = createElement('div', 'review__head');
  let avatar;
  if (photo) {
    avatar = createElement('img', 'review__avatar');
    avatar.src = photo;
    avatar.alt = `Аватар: ${name}`;
  } else {
    avatar = createElement('span', 'review__avatar', String(number));
  }
  head.appendChild(avatar);
  const author = createElement('div');
  author.appendChild(createElement('h3', '', name));
  author.appendChild(createElement('p', 'review__service', service));
  head.appendChild(author);

  card.appendChild(head);
  card.appendChild(createElement('p', 'review__text', text));
  card.appendChild(createElement('p', 'stars', '★'.repeat(rating) + '☆'.repeat(5 - rating)));
  return card;
}

// direction: 1 — прокрутка справа налево, -1 — слева направо, 0 — без эффекта
function showSlide(index, direction = 0) {
  const total = reviews.length;
  // Остаток от деления делает переключение по кругу
  current = (index + total) % total;
  const count = Math.min(getPerView(), total);
  const mainPlace = count === 3 ? 1 : 0; // из трёх главный в середине
  const extra = direction === 0 ? 0 : 1; // ещё одна карточка, которая уезжает

  const track = createElement('div', 'track');
  track.style.setProperty('--count', count);

  const first = current - mainPlace - (direction === 1 ? 1 : 0);
  for (let step = 0; step < count + extra; step++) {
    const position = (first + step + total * 2) % total;
    track.appendChild(createReviewCard(reviews[position], position + 1, position === current));
  }

  slide.textContent = '';
  slide.appendChild(track);

  if (direction !== 0 && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const gap = parseFloat(getComputedStyle(track).columnGap);
    const shift = track.firstElementChild.getBoundingClientRect().width + gap;
    const frames = [{ transform: 'translateX(0)' }, { transform: `translateX(${-shift}px)` }];
    if (direction === -1) frames.reverse();
    const animation = track.animate(frames, { duration: 600, easing: 'ease-in-out', fill: 'forwards' });
    // после прокрутки убираем лишнюю карточку
    animation.onfinish = () => showSlide(current);
  } else if (direction !== 0) {
    showSlide(current);
  }

  slideCounter.textContent = `${current + 1} / ${total}`;
  dots.querySelectorAll('.dot').forEach((dot, i) => {
    dot.classList.toggle('dot--active', i === current);
  });
}

function createDots() {
  dots.textContent = '';
  for (let i = 0; i < reviews.length; i++) {
    const dot = createElement('button', 'dot');
    dot.type = 'button';
    dot.setAttribute('aria-label', `Отзыв ${i + 1}`);
    dot.addEventListener('click', () => {
      if (i !== current) showSlide(i, i > current ? 1 : -1);
    });
    dots.appendChild(dot);
  }
}

function stopAutoplay() {
  clearInterval(timer);
}

function startAutoplay() {
  stopAutoplay(); // чтобы не запустить два таймера
  timer = setInterval(() => showSlide(current + 1, 1), DELAY);
}

async function loadReviews() {
  slide.textContent = 'Загрузка…';
  try {
    reviews = await fetchData('data/reviews.json');
    if (reviews.length === 0) {
      slide.textContent = 'Отзывов пока нет.';
      return;
    }
    createDots();
    showSlide(0);
    startAutoplay();
  } catch (error) {
    console.error(error);
    slide.textContent = 'Не удалось загрузить отзывы. ';
    const retry = createElement('button', 'btn', 'Повторить');
    retry.type = 'button';
    retry.addEventListener('click', loadReviews);
    slide.appendChild(retry);
  }
}

export function initSlider() {
  prevButton.addEventListener('click', () => {
    if (reviews.length) showSlide(current - 1, -1);
  });
  nextButton.addEventListener('click', () => {
    if (reviews.length) showSlide(current + 1, 1);
  });
  // Пауза, пока мышь над слайдером
  slider.addEventListener('mouseenter', stopAutoplay);
  slider.addEventListener('mouseleave', () => {
    if (reviews.length) startAutoplay();
  });
  // При изменении ширины экрана перерисовываем карточки
  window.addEventListener('resize', () => {
    if (reviews.length) showSlide(current);
  });
  loadReviews();
}
