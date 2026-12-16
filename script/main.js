const works = [
  {
    name: 'ArenaScope',
    description: 'Sports Market Intelligence Dashboard for sports calendars and market attention intelligence. Collects upcoming fixtures, GDELT news coverage, Wikipedia pageviews, public holidays, and bookmaker odds movements into an experimental pre-match hype score.',
    featuredImage: './img/snapshots/arenascope.png',
    imageAlt: 'ArenaScope sports market intelligence dashboard preview',
    technologies: ['Node.js', 'MongoDB', 'Python', 'JavaScript', 'REST API'],
    linkToLiveVersion: 'https://arenascope.onrender.com/',
    linkToSource: 'https://github.com/SergSkol/arenascope',
  },
  {
    name: 'Supply Calendar',
    description: 'One place to plan supplies, track steps, and coordinate teams. Features a 31-day interactive supply calendar, reusable multi-step templates, status workflows, Formspree notifications, and role-based access control.',
    featuredImage: './img/snapshots/supply-calendar.svg',
    imageAlt: 'Supply Calendar dashboard preview',
    technologies: ['React', 'Express', 'MongoDB', 'Node.js', 'Vite'],
    linkToLiveVersion: 'https://supply-calendar.onrender.com/',
    linkToSource: 'https://github.com/SergSkol/supply-calendar',
  },
  {
    name: 'MediChecker',
    description: 'Web application displaying openFDA drug-label records by administration route over the last seven days. Aggregates counts per route and shows detailed breakdowns of up to 1,000 matching records via the openFDA API.',
    featuredImage: './img/snapshots/medichecker.png',
    imageAlt: 'MediChecker drug label analytics interface preview',
    technologies: ['React', 'Redux', 'React Router', 'JavaScript', 'openFDA API'],
    linkToLiveVersion: 'https://medichecker.vercel.app/',
    linkToSource: 'https://github.com/SergSkol/medichecker',
  },
  {
    name: 'Bio Cells: Two Colony Game of Life',
    description: 'Inspired by John Conway\'s Game of Life, extended with two competing colonies of live cells on a configurable 8x8 to 16x16 board, drag-and-drop cell placement, and multi-colony competition rules.',
    featuredImage: './img/snapshots/biocells-preview.png',
    imageAlt: 'Bio Cells two-colony Game of Life interface preview',
    technologies: ['JavaScript', 'Webpack', 'HTML/CSS', 'GitHub Pages'],
    linkToLiveVersion: 'https://sergskol.github.io/biocells/dist/',
    linkToSource: 'https://github.com/SergSkol/biocells',
  },
  {
    name: 'OnBudget: Budget Control App',
    description: 'Mobile web application for personal budget management where users track transactions grouped by category to monitor spending across categories.',
    featuredImage: './img/snapshots/Snapshoot Portfolio 5.png',
    imageAlt: 'OnBudget mobile budget control application preview',
    technologies: ['Ruby on Rails', 'PostgreSQL', 'JavaScript', 'HTML/CSS'],
    linkToLiveVersion: 'https://budget-app-ror-fc01.onrender.com/',
    linkToSource: 'https://github.com/SergSkol/budget-app-ror',
  },
  {
    name: 'Space Travelers Hub',
    description: 'Web application for commercial and scientific space travel services that allows users to book rockets and join space missions powered by live SpaceX API data.',
    featuredImage: './img/snapshots/Snapshoot Portfolio 1.png',
    imageAlt: 'Space Travelers Hub web application preview',
    technologies: ['React', 'Redux', 'JavaScript', 'SpaceX API', 'Vercel'],
    linkToLiveVersion: 'https://space-travel-pearl.vercel.app/',
    linkToSource: 'https://github.com/SergSkol/space-travel',
  },
  {
    name: 'Bookstore',
    description: 'Single-page Bookstore CMS allowing users to browse a list of books, add new books with categories, and remove selected books backed by an external API.',
    featuredImage: './img/snapshots/Snapshoot Portfolio 2.png',
    imageAlt: 'Bookstore web application preview',
    technologies: ['React', 'Redux', 'JavaScript', 'REST API', 'Vercel'],
    linkToLiveVersion: 'https://bookstore-khaki.vercel.app/',
    linkToSource: 'https://github.com/SergSkol/bookstore',
  },
  {
    name: 'My Meals',
    description: 'Recipe discovery web application integrating external meal and involvement APIs so users can browse dishes, leave likes, and post comments.',
    featuredImage: './img/snapshots/Snapshoot Portfolio 3.png',
    imageAlt: 'My Meals recipe application preview',
    technologies: ['JavaScript', 'Webpack', 'REST API', 'HTML/CSS'],
    linkToLiveVersion: 'https://sergskol.github.io/myMeals/dist/',
    linkToSource: 'https://github.com/SergSkol/myMeals',
  },
  {
    name: 'S.Peterson School of Modern Art',
    description: 'Responsive online exhibition website created for a contemporary art showcase hosted by the S.Peterson School of Modern Art.',
    featuredImage: './img/snapshots/Snapshoot Portfolio 6.png',
    imageAlt: 'S.Peterson School of Modern Art exhibition website preview',
    technologies: ['JavaScript', 'HTML/CSS', 'Responsive UI', 'GitHub Pages'],
    linkToLiveVersion: 'https://sergskol.github.io/capstone1/',
    linkToSource: 'https://github.com/SergSkol/capstone1',
  },
];

function addElement(elementType, parent, className) {
  const element = document.createElement(elementType);
  if (className) {
    element.classList.add(className);
  }
  parent.appendChild(element);
  return element;
}

function createLinkButton(parent, label, href, iconSrc) {
  const link = addElement('a', parent, 'modal-work-card-button');
  link.href = href;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';

  const text = document.createElement('span');
  text.textContent = label;
  link.appendChild(text);

  const icon = addElement('img', link, 'modal-work-card-button-img');
  icon.src = iconSrc;
  icon.alt = '';
  icon.setAttribute('aria-hidden', 'true');

  return link;
}

const workContainer = document.querySelector('#workContainer');
const modalWorkContainer = document.querySelector('#modalContainer');
let lastFocusedElement = null;

function closeModal() {
  if (!modalWorkContainer || modalWorkContainer.classList.contains('hide')) {
    return;
  }
  modalWorkContainer.classList.add('hide');
  modalWorkContainer.classList.remove('modal');
  modalWorkContainer.setAttribute('aria-hidden', 'true');
  modalWorkContainer.innerHTML = '';
  document.body.classList.remove('no-scroll');
  if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
    lastFocusedElement.focus();
  }
}

function openModal(work, triggerEl) {
  lastFocusedElement = triggerEl;
  modalWorkContainer.innerHTML = '';
  modalWorkContainer.classList.add('modal');
  modalWorkContainer.classList.remove('hide');
  modalWorkContainer.setAttribute('aria-hidden', 'false');
  document.body.classList.add('no-scroll');

  const modalWorkItem = addElement('div', modalWorkContainer, 'modal-work-item');
  const modalWorkCard = addElement('div', modalWorkItem, 'modal-work-card');

  const modalCloseBtn = addElement('button', modalWorkCard, 'modal-close-icon');
  modalCloseBtn.type = 'button';
  modalCloseBtn.setAttribute('aria-label', 'Close project details');
  modalCloseBtn.innerHTML = '&times;';

  const modalMediaWrap = addElement('div', modalWorkCard, 'modal-media-wrap');
  const modalFeaturedImage = addElement('img', modalMediaWrap, 'modal-work-image');
  modalFeaturedImage.src = work.featuredImage;
  modalFeaturedImage.alt = work.imageAlt || work.name;
  modalFeaturedImage.title = 'Click image to toggle zoom';

  modalFeaturedImage.addEventListener('click', () => {
    modalFeaturedImage.classList.toggle('is-zoomed');
  });

  const modalHeader = addElement('div', modalWorkCard, 'modal-header-row');
  const modalWorkCardTitle = addElement('h3', modalHeader, 'modal-work-title');
  modalWorkCardTitle.id = 'modalTitle';
  modalWorkCardTitle.textContent = work.name;

  const modalActions = addElement('div', modalHeader, 'modal-actions');
  createLinkButton(modalActions, 'See Live', work.linkToLiveVersion, './img/see live icon.png');
  createLinkButton(modalActions, 'See Source', work.linkToSource, './img/see source icon.png');

  const modalWorkCardTags = addElement('ul', modalWorkCard, 'work-card-tags');
  modalWorkCardTags.classList.add('nobull', 'modal-tags');
  work.technologies.forEach((technology) => {
    const modalWorkCardTag = addElement('li', modalWorkCardTags, 'work-card-tag');
    modalWorkCardTag.textContent = technology;
  });

  const modalWorkCardDescr = addElement('p', modalWorkCard, 'work-card-descr');
  modalWorkCardDescr.textContent = work.description;

  modalCloseBtn.addEventListener('click', closeModal);
  modalCloseBtn.focus();
}

if (modalWorkContainer) {
  modalWorkContainer.addEventListener('click', (event) => {
    if (event.target === modalWorkContainer) {
      closeModal();
    }
  });
}

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    closeModal();
  }
});

if (workContainer) {
  works.forEach((work) => {
    const workItem = addElement('article', workContainer, 'work-item');
    const workCard = addElement('div', workItem, 'work-card');

    const mediaWrap = addElement('div', workCard, 'work-card-media');
    const featuredImage = addElement('img', mediaWrap, 'work-card-image');
    featuredImage.src = work.featuredImage;
    featuredImage.alt = work.imageAlt || work.name;
    featuredImage.loading = 'lazy';

    const cardBody = addElement('div', workCard, 'work-card-body');
    const workCardTitle = addElement('h3', cardBody, 'work-card-title');
    workCardTitle.textContent = work.name;

    const workCardSummary = addElement('p', cardBody, 'work-card-summary');
    workCardSummary.textContent = work.description;

    const workCardTags = addElement('ul', cardBody, 'work-card-tags');
    workCardTags.classList.add('nobull');
    work.technologies.forEach((technology) => {
      const workCardTag = addElement('li', workCardTags, 'work-card-tag');
      workCardTag.textContent = technology;
    });

    const cardFooter = addElement('div', cardBody, 'work-card-footer');
    const workCardButton = addElement('button', cardFooter, 'work-card-button');
    workCardButton.type = 'button';
    workCardButton.textContent = 'See Project';

    workCardButton.addEventListener('click', () => {
      openModal(work, workCardButton);
    });
  });
}

// Mobile popup menu
const menuIcon = document.querySelector('#menuIcon');
const closeIcon = document.querySelector('#closeIcon');
const menuBox = document.querySelector('#menuBox');
const menuItems = document.querySelectorAll('.menu-item a');

function setMenuOpen(isOpen) {
  if (!menuBox || !menuIcon) {
    return;
  }
  menuBox.classList.toggle('open-menu', isOpen);
  menuBox.setAttribute('aria-hidden', String(!isOpen));
  menuIcon.setAttribute('aria-expanded', String(isOpen));
  document.body.classList.toggle('no-scroll', isOpen);
}

if (menuIcon) {
  menuIcon.addEventListener('click', () => {
    setMenuOpen(true);
  });
}

if (closeIcon) {
  closeIcon.addEventListener('click', () => {
    setMenuOpen(false);
  });
}

menuItems.forEach((item) => {
  item.addEventListener('click', () => {
    setMenuOpen(false);
  });
});

// Validate contact form (email in lowerCase) and preserve draft in localStorage
const storageKey = 'PortfolioContactFormData1';
const contactForm = document.querySelector('.contact-me-form');
const currentFormName = document.querySelector('#name');
const currentFormEmail = document.querySelector('#email');
const currentFormMsg = document.querySelector('#msg');
const contactFormError = document.querySelector('.contact-form-error');
const currentFormFields = document.querySelectorAll('.input-field');

function loadDataFromLocalStorage() {
  try {
    const raw = localStorage.getItem(storageKey);
    if (!raw) {
      return;
    }
    const dataLoaded = JSON.parse(raw);
    if (dataLoaded && typeof dataLoaded === 'object') {
      if (currentFormName && typeof dataLoaded.name === 'string') {
        currentFormName.value = dataLoaded.name;
      }
      if (currentFormEmail && typeof dataLoaded.email === 'string') {
        currentFormEmail.value = dataLoaded.email;
      }
      if (currentFormMsg && typeof dataLoaded.msg === 'string') {
        currentFormMsg.value = dataLoaded.msg;
      }
    }
  } catch (error) {
    localStorage.removeItem(storageKey);
  }
}

function saveDataToLocalStorage() {
  if (!currentFormName || !currentFormEmail || !currentFormMsg) {
    return;
  }
  const dataSaved = {
    name: currentFormName.value,
    email: currentFormEmail.value,
    msg: currentFormMsg.value,
  };
  localStorage.setItem(storageKey, JSON.stringify(dataSaved));
}

document.addEventListener('DOMContentLoaded', () => {
  loadDataFromLocalStorage();
});

currentFormFields.forEach((field) => {
  field.addEventListener('input', () => {
    if (field === currentFormEmail && contactFormError) {
      contactFormError.textContent = '';
    }
    saveDataToLocalStorage();
  });
});

if (contactForm && currentFormEmail && contactFormError) {
  contactForm.addEventListener('submit', (event) => {
    const email = currentFormEmail.value.trim();
    if (email !== email.toLowerCase()) {
      event.preventDefault();
      contactFormError.textContent = 'Email should be in lower case. Form was not sent.';
      currentFormEmail.focus();
      return;
    }
    contactFormError.textContent = '';
    localStorage.removeItem(storageKey);
  });
}
