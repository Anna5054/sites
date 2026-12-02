// Фільтр напоїв
const filters = document.querySelectorAll('.filter');
const cards = document.querySelectorAll('.card');

filters.forEach(function (button) {
  button.addEventListener('click', function () {
    const type = button.dataset.filter;
    filters.forEach(b => b.classList.remove('active'));
    button.classList.add('active');
    cards.forEach(function (card) {
      card.classList.toggle('hidden', type !== 'all' && card.dataset.type !== type);
    });
    console.log('Обрано фільтр:', type);
  });
});

// Додавання напою до списку
const form = document.getElementById('form');
const input = document.getElementById('name');
const list = document.getElementById('list');
const message = document.getElementById('message');

form.addEventListener('submit', function (event) {
  event.preventDefault();
  const name = input.value.trim();
  if (name === '') {
    message.textContent = 'Введіть назву напою';
    console.warn('Порожнє поле');
    return;
  }
  const item = document.createElement('li');
  item.textContent = name;
  list.appendChild(item);
  message.textContent = '';
  input.value = '';
  console.log('Додано напій:', name);
});

// Зміна стилю при наведенні
cards.forEach(function (card) {
  card.addEventListener('mouseover', () => card.style.outline = '3px solid #a8744f');
  card.addEventListener('mouseout', () => card.style.outline = 'none');
});

// Темна тема
document.getElementById('theme').addEventListener('click', function () {
  document.body.classList.toggle('dark');
  console.log('Темна тема:', document.body.classList.contains('dark'));
});

// Мобільне меню
const burger = document.getElementById('burger');
const menu = document.getElementById('menu');

function setMenu(open) {
  menu.classList.toggle('open', open);
  burger.setAttribute('aria-expanded', open);
  burger.textContent = open ? '✕' : '☰';
}

burger.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
