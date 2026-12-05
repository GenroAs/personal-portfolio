// Светлая и тёмная тема
import { saveData, loadData } from './storage.js';

export function initTheme() {
  const button = document.querySelector('#themeToggle');

  const applyTheme = (theme) => {
    document.documentElement.dataset.theme = theme;
    button.textContent = theme === 'dark' ? '🌙' : '☀️';
  };

  // При загрузке берём сохранённую тему
  applyTheme(loadData('theme', 'light'));

  button.addEventListener('click', () => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    saveData('theme', next);
  });
}
