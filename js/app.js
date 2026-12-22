// Navegación, tema y diálogos. Aquí no hay precios ni datos reales.
const VERSION = 'v0.1.0';

const root = document.documentElement;
const vistas = document.querySelectorAll('.view');
const items = document.querySelectorAll('.menu-item');

function mostrar(id) {
  const item = [...items].find(i => i.dataset.view === id) || items[0];
  items.forEach(i => i.classList.toggle('active', i === item));
  vistas.forEach(v => v.hidden = v.id !== item.dataset.view);
  document.getElementById('titulo').textContent = item.textContent.trim();
}

items.forEach(i => i.addEventListener('click', () => { location.hash = i.dataset.view; }));
addEventListener('hashchange', () => mostrar(location.hash.slice(1)));
mostrar(location.hash.slice(1));

document.getElementById('btnTema').addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  localStorage.setItem('acercamientos-tema', root.dataset.theme);
});

document.querySelectorAll('[data-dialog]').forEach(b =>
  b.addEventListener('click', () => document.getElementById(b.dataset.dialog).showModal()));

document.querySelectorAll('.version').forEach(e => e.textContent = VERSION);
