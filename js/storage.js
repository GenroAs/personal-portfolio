// Работа с LocalStorage в одном месте
export function saveData(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

export function removeData(key) {
  localStorage.removeItem(key);
}

export function loadData(key, fallback = null) {
  try {
    const raw = localStorage.getItem(key);
    return raw === null ? fallback : JSON.parse(raw);
  } catch (error) {
    console.warn('Не удалось прочитать данные:', error);
    return fallback;
  }
}
