// Точка входа: подключаем модули
import { initNavigation } from './navigation.js';
import { initTheme } from './theme.js';
import { initSkills } from './skills.js';
import { initServices } from './services.js';
import { initProjects } from './projects.js';
import { initModal } from './modal.js';
import { initSlider } from './slider.js';
import { initFaq } from './faq.js';
import { initForm } from './form.js';

initForm();
initFaq();
initNavigation();
initTheme();
initSkills();
initServices();
initProjects();
initModal();
initSlider();
