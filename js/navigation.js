// Бургер-меню
export function initNavigation() {
  const burger = document.querySelector('#burger');
  const nav = document.querySelector('#nav');

  // Открыть или закрыть меню; по умолчанию закрыть
  const setMenu = (isOpen = false) => {
    nav.classList.toggle('open', isOpen);
    burger.setAttribute('aria-expanded', String(isOpen));
    burger.setAttribute('aria-label', isOpen ? 'Закрыть меню' : 'Открыть меню');
    burger.textContent = isOpen ? '✕' : '☰';
  };

  burger.addEventListener('click', () => setMenu(!nav.classList.contains('open')));

  // Закрываем меню после выбора пункта
  for (const link of nav.querySelectorAll('a')) {
    link.addEventListener('click', () => setMenu());
  }

  // Закрываем по Escape
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') setMenu();
  });
}
