const views = [...document.querySelectorAll('.student-view')];
const navigation = [...document.querySelectorAll('.student-nav a[href^="#"]')];
const assignmentButton = document.querySelector('#toggle-assignment');
const assignmentFeedback = document.querySelector('#assignment-feedback');
const assignmentKey = 'english-space-demo-assignment';

function showView() {
  const hash = location.hash.slice(1);
  const material = hash === 'words' || hash === 'grammar';
  const view = material ? 'materials' : views.some(section => section.id === hash) ? hash : 'lessons';
  for (const section of views) section.hidden = section.id !== view;
  for (const link of navigation) {
    if (link.hash === '#' + view) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
  if (material) document.getElementById(hash).scrollIntoView();
  else window.scrollTo(0, 0);
}

let completed = false;
try {
  completed = localStorage.getItem(assignmentKey) === 'true';
} catch {
  // Some browsers restrict storage for local HTML files.
}

function renderAssignment() {
  for (const status of document.querySelectorAll('[data-assignment-status]')) {
    status.textContent = completed ? 'Виконано' : 'До виконання';
  }
  assignmentButton.textContent = completed ? 'Повернути до виконання' : 'Позначити як виконане';
}

window.addEventListener('hashchange', showView);
assignmentButton.addEventListener('click', () => {
  completed = !completed;
  try {
    localStorage.setItem(assignmentKey, String(completed));
  } catch {
    // The status still updates for the current session.
  }
  renderAssignment();
  assignmentFeedback.textContent = completed ? 'Завдання позначено як виконане.' : 'Статус змінено на «До виконання».';
});
document.querySelector('#join-lesson').addEventListener('click', () => {
  document.querySelector('#lesson-dialog').showModal();
});

showView();
renderAssignment();
