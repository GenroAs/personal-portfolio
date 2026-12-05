// Загрузка JSON и состояния: загрузка, ошибка, пусто
export async function fetchData(url) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Ошибка HTTP: ${response.status}`);
  }
  return response.json();
}

export async function loadSection(url, container, createCard) {
  container.textContent = 'Загрузка…';
  try {
    const items = await fetchData(url);
    container.textContent = '';
    if (items.length === 0) {
      container.textContent = 'Пока здесь пусто.';
      return;
    }
    for (const item of items) {
      container.appendChild(createCard(item));
    }
  } catch (error) {
    console.error(error);
    container.textContent = 'Не удалось загрузить данные. ';
    const retry = createElement('button', 'btn', 'Повторить');
    retry.type = 'button';
    retry.addEventListener('click', () => loadSection(url, container, createCard));
    container.appendChild(retry);
  }
}

// Помощник: создать элемент с классом и текстом
export function createElement(tag, className = '', text = '') {
  const element = document.createElement(tag);
  element.className = className;
  element.textContent = text;
  return element;
}
