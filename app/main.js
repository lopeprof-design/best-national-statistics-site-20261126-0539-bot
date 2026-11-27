// Router and page wiring for NusaStat. Routes are hash-based so the whole
// site works from static files: #/ is home, then #/penduduk, #/ekonomi,
// #/kesehatan, #/pendidikan and #/provinsi. The province page's search box
// and sort buttons are wired after each render.

import { PROVINCES } from './data.js';
import {
  economyView,
  educationView,
  healthView,
  homeView,
  notFoundView,
  populationView,
  provinceRows,
  provincesView,
} from './views.js';

const ROUTES = {
  '': homeView,
  penduduk: populationView,
  ekonomi: economyView,
  kesehatan: healthView,
  pendidikan: educationView,
  provinsi: provincesView,
};

const NAV = [
  ['#/', 'Beranda'],
  ['#/penduduk', 'Penduduk'],
  ['#/ekonomi', 'Ekonomi'],
  ['#/kesehatan', 'Kesehatan'],
  ['#/pendidikan', 'Pendidikan'],
  ['#/provinsi', 'Provinsi'],
];

const app = document.getElementById('app');
const nav = document.getElementById('nav');

nav.innerHTML = NAV.map(([href, label]) => `<a href="${href}">${label}</a>`).join('');

let provinceSort = 'population';
let provinceQuery = '';

function renderProvinces() {
  const body = document.querySelector('#province-table tbody');
  if (!body) return;
  const q = provinceQuery.trim().toLowerCase();
  let list = PROVINCES.filter((p) => !q || p.name.toLowerCase().includes(q));
  if (provinceSort === 'population') list = [...list].sort((a, b) => b.population - a.population);
  if (provinceSort === 'density') list = [...list].sort((a, b) => b.density - a.density);
  if (provinceSort === 'name') list = [...list].sort((a, b) => a.name.localeCompare(b.name, 'id'));
  body.innerHTML = list.length
    ? provinceRows(list)
    : '<tr><td colspan="4">Tidak ada provinsi yang cocok dengan pencarian.</td></tr>';
  const count = document.getElementById('province-count');
  if (count) {
    count.textContent = list.length === PROVINCES.length
      ? `Menampilkan ${PROVINCES.length} provinsi terbesar.`
      : `Menampilkan ${list.length} dari ${PROVINCES.length} provinsi.`;
  }
}

function wireProvinces() {
  const search = document.getElementById('province-search');
  if (search) {
    search.addEventListener('input', () => {
      provinceQuery = search.value;
      renderProvinces();
    });
  }
  for (const btn of document.querySelectorAll('.sort-btn')) {
    btn.addEventListener('click', () => {
      provinceSort = btn.dataset.sort;
      for (const b of document.querySelectorAll('.sort-btn')) b.classList.toggle('active', b === btn);
      renderProvinces();
    });
  }
  renderProvinces();
}

function render() {
  const route = location.hash.replace(/^#\/?/, '').split('/')[0];
  const view = ROUTES[route] ?? notFoundView;
  app.innerHTML = view();
  for (const link of nav.querySelectorAll('a')) {
    link.classList.toggle('active', link.getAttribute('href') === `#/${route}`);
  }
  if (route === 'provinsi') wireProvinces();
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', render);
render();
