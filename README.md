# Personal Portfolio

Личный сайт-портфолио — экзаменационный проект по веб-разработке (frontend).

**Автор:** Сыртбаев Алим Акылбекович, КГТУ им. И. Раззакова, «Программная инженерия».

- Репозиторий: https://github.com/GenroAs/personal-portfolio
- Сайт: https://genroas.github.io/personal-portfolio/

## Функциональность

- 12 секций: Header, Hero, About, Skills, Education, Services, Portfolio, Experience, Testimonials, FAQ, Contact, Footer.
- Бургер-меню и кнопка «Наверх».
- Светлая и тёмная тема с сохранением в LocalStorage.
- Карточки навыков, услуг, проектов и отзывов создаются через JavaScript из JSON-файлов (Fetch API, `async/await`).
- Состояния загрузки, ошибки (с кнопкой «Повторить») и пустого результата.
- Портфолио: поиск с debounce, фильтры по категории и технологии, сортировка (A–Z, Z–A, рейтинг, год), счётчик, «Показать ещё», избранное, сброс фильтров.
- Модальное окно проекта (закрытие крестиком, `Escape` и кликом вне окна).
- Слайдер отзывов с прокруткой, автопрокруткой и паузой при наведении (отзывы демонстрационные).
- FAQ-аккордеон (открыт один ответ).
- Форма: проверка RegExp, маска телефона `+996`, счётчик символов, черновик в SessionStorage, имитация отправки (сообщения никуда не уходят).
- Адаптивная вёрстка: телефон, планшет, компьютер.

## Технологии

HTML5, CSS3 (Flexbox, Grid, переменные, анимации), Vanilla JavaScript (ES Modules), JSON, Fetch API, LocalStorage, SessionStorage, Git, GitHub Pages. Без фреймворков, библиотек и готовых шаблонов.

## Структура

```
index.html
css/   style.css, responsive.css, animations.css
js/    main, navigation, theme, storage, api, skills, services,
       projects, modal, slider, faq, form
data/  projects, skills, services, reviews, faq (.json)
assets/images/
```

## Скриншоты

| Компьютер | Телефон |
|---|---|
| ![Компьютер](screenshots/desktop.png) | ![Телефон](screenshots/mobile.png) |

## Запуск

ES-модули не работают при открытии файла двойным кликом, нужен локальный сервер:

1. Откройте папку в VS Code и установите расширение **Live Server**.
2. Правой кнопкой по `index.html` → **Open with Live Server**.

Или в терминале: `python -m http.server 5500` и откройте http://localhost:5500.

## Честно о проекте

Дизайн и содержание — мои. Отзывы учебные. Часть проектов в портфолио (Genro, Aurelius, Wynn's Jyrgal & Gulnura, «Корни Глубин») создана с помощью ИИ; у каждого указана моя роль.
