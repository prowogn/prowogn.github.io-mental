const sticker = document.querySelector('.sticker');
const rotationStep = 15;
let stickerAngle = -3;

sticker.addEventListener('click', () => {
  stickerAngle += rotationStep;
  sticker.style.transform = `rotate(${stickerAngle}deg)`;
});

const pages = [
  {
    id: 'home',
    label: 'Главная',
    title: 'Центр психологической поддержки студентов',
    description: 'Практики, тесты и поддержка для тех, кто учится в колледже.',
  },
  {
    id: 'methods',
    label: 'Методики',
    title: 'Техники саморегуляции',
    description: 'Выберите упражнение, которое удобно попробовать между парами или перед экзаменом.',
  },
  {
    id: 'tests',
    label: 'Тесты',
    title: 'Психологические тесты',
    description: 'Опросники о самочувствии, учёбе и характере, а также задания на ассоциации.',
  },
  {
    id: 'gallery',
    label: 'Галерея',
    title: 'Галерея',
    description: 'Фото и видео о психологическом благополучии студентов.',
  },
  {
    id: 'contacts',
    label: 'Контакты',
    title: 'Контакты и помощь',
    description: 'Телефоны служб поддержки и специалистов.',
  },
  {
    id: 'method-ground',
    label: 'Заземление',
    title: 'Заземление',
    description: 'Верните внимание к тому, что происходит вокруг.',
  },
  {
    id: 'method-breath',
    label: 'Спокойное дыхание',
    title: 'Спокойное дыхание',
    description: 'Найдите комфортный ритм дыхания перед зачётом.',
  },
  {
    id: 'method-thought',
    label: 'Как отстраниться от тревожной мысли',
    title: 'Как отстраниться от тревожной мысли',
    description: 'Заметьте тревожную мысль и переключитесь на задачу.',
  },
  {
    id: 'method-worry',
    label: 'Время для тревог',
    title: 'Время для тревог',
    description: 'Выделите отдельное время для разбора переживаний.',
  },
  {
    id: 'method-values',
    label: 'Шаг к тому, что важно',
    title: 'Шаг к тому, что важно',
    description: 'Выберите небольшой поступок, который отражает ваши ценности.',
  },
  {
    id: 'method-kind',
    label: 'Доброта к себе',
    title: 'Доброта к себе',
    description: 'Подберите слова поддержки после неудачи.',
  },
  {
    id: 'method-space',
    label: 'Дать место эмоции',
    title: 'Дать место эмоции',
    description: 'Понаблюдайте за чувством через телесные ощущения.',
  },
  {
    id: 'method-plan',
    label: 'План решения проблемы',
    title: 'План решения проблемы',
    description: 'Превратите конкретное беспокойство в выполнимый шаг.',
  },
  {
    id: 'photos',
    label: 'Фото',
    title: 'Фото',
    description: 'Выберите снимок, чтобы рассмотреть его крупнее.',
  },
  {
    id: 'videos',
    label: 'Видео',
    title: 'Видео',
    description: 'Выберите ролик и включите его прямо на странице.',
  },
];

// Просмотр фотографий
const viewer = document.getElementById('photo-dialog');
const largePhoto = document.getElementById('large-photo');
const photoCaption = document.getElementById('photo-caption');

document.querySelectorAll('.photo-link').forEach(link => {
  link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) {
      return;
    }

    event.preventDefault();
    const thumbnail = link.querySelector('img');
    largePhoto.src = link.href;
    largePhoto.alt = thumbnail.alt;
    photoCaption.textContent = thumbnail.alt;
    viewer.showModal();
  });
});

document.getElementById('close-photo').addEventListener('click', () => viewer.close());

viewer.addEventListener('click', event => {
  if (event.target === viewer) {
    viewer.close();
  }
});

// Навигация и заголовки страниц
const navigationLinks = document.querySelectorAll('nav a');
const pageHeading = document.querySelector('.hero h1');

function navigationSection(id) {
  if (id.startsWith('method-')) return 'methods';
  if (id === 'photos' || id === 'videos') return 'gallery';
  return id;
}

function showPage() {
  const page = pages.find(page => page.id === location.hash.slice(1)) || pages[0];
  const activeSection = '#' + navigationSection(page.id);

  if (viewer.open) {
    viewer.close();
  }
  if (page.id !== 'videos') {
    document.querySelectorAll('video').forEach(video => video.pause());
  }

  document.querySelectorAll('[data-page]').forEach(panel => {
    panel.hidden = panel.dataset.page !== page.id;
  });

  navigationLinks.forEach(link => {
    if (link.hash === activeSection) {
      link.setAttribute('aria-current', 'page');
    } else {
      link.removeAttribute('aria-current');
    }
  });

  pageHeading.textContent = page.title;
  document.querySelector('.hero p').textContent = page.description;
  document.title = page.label + ' · Центр психологической поддержки студентов';
}

showPage();

window.addEventListener('hashchange', () => {
  showPage();
  pageHeading.focus();
  window.scrollTo(0, 0);
});

document.querySelector('.skip-link').addEventListener('click', event => {
  event.preventDefault();
  document.querySelector('main').focus();
});

// Форма обращения
const contactForm = document.getElementById('contact-form');
const phone = document.getElementById('contact');
const phoneError = document.getElementById('phone-error');
const formMessage = document.getElementById('form-message');

function validatePhone() {
  const number = phone.value.trim().replace(/[\s()-]/g, '');
  const valid = /^(?:\+7|8|7)?\d{10}$/.test(number);
  const error = phone.value.trim() ? 'Проверьте номер. Пример: +7 (999) 123-45-67.' : 'Введите номер телефона.';
  phone.setCustomValidity(valid ? '' : error);
}

function showPhoneError() {
  validatePhone();
  phoneError.textContent = phone.validationMessage;
  phone.setAttribute('aria-invalid', String(!phone.validity.valid));
}

phone.addEventListener('blur', showPhoneError);
phone.addEventListener('invalid', showPhoneError);
contactForm.addEventListener('input', () => formMessage.classList.remove('visible'));
phone.addEventListener('input', () => {
  if (phone.getAttribute('aria-invalid') === 'true') {
    showPhoneError();
  } else {
    validatePhone();
  }
});
contactForm.addEventListener('submit', event => {
  event.preventDefault();
  showPhoneError();
  if (contactForm.reportValidity()) formMessage.classList.add('visible');
});

// Фильтр материалов на главной
const topicButtons = document.querySelectorAll('.home-content .topic-filters button');
const topicStories = document.querySelectorAll('.stories [data-topics]');

topicButtons.forEach(button => {
  button.addEventListener('click', () => {
    const topic = button.dataset.topic;
    topicButtons.forEach(option => {
      option.setAttribute('aria-pressed', String(option === button));
    });

    topicStories.forEach(story => {
      story.hidden = topic !== 'all' && !story.dataset.topics.split(' ').includes(topic);
    });
  });
});
