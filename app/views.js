// Page views. Each route returns the HTML for <main>; main.js swaps it
// in on every hash change. Every link, button and input here works: the
// province table sorts and filters, the year buttons re-draw the charts.

import {
  AGE_GROUPS,
  EDUCATION,
  ENROLMENT,
  FACTS,
  GDP_GROWTH_SERIES,
  HEALTH,
  INDICATORS,
  INFLATION_SERIES,
  POPULATION_SERIES,
  POVERTY_SERIES,
  PROVINCES,
  SECTORS,
  STUNTING_SERIES,
  UNEMPLOYMENT_SERIES,
} from './data.js';
import { barChart, lineChart, shareBars } from './charts.js';

function kpiCards() {
  return '<section class="kpis">' + INDICATORS.map((k) => `
    <article class="kpi">
      <p class="kpi-label">${k.label}</p>
      <p class="kpi-value">${k.value}</p>
      <p class="kpi-note">${k.note}</p>
      <p class="kpi-source">Sumber: ${k.source}</p>
    </article>`).join('') + '</section>';
}

function chartCard(title, body, source) {
  return `<section class="card chart-card"><h2>${title}</h2>${body}<p class="source">Sumber: ${source}</p></section>`;
}

function linkCards() {
  const pages = [
    ['#/penduduk', 'Penduduk', 'Jumlah, struktur umur, dan provinsi terpadat.'],
    ['#/ekonomi', 'Ekonomi', 'Pertumbuhan PDB, inflasi, dan sektor penyumbang.'],
    ['#/kesehatan', 'Kesehatan', 'Harapan hidup, kematian bayi, dan stunting.'],
    ['#/pendidikan', 'Pendidikan', 'Melek huruf, lama sekolah, dan partisipasi.'],
    ['#/provinsi', 'Provinsi', 'Sepuluh provinsi terbesar, bisa dicari dan diurutkan.'],
  ];
  return '<section class="link-cards">' + pages.map(([href, t, d]) => `
    <a class="link-card" href="${href}"><h3>${t}</h3><p>${d}</p><span>Lihat →</span></a>`).join('') + '</section>';
}

export function homeView() {
  const pop = lineChart(POPULATION_SERIES.map((p) => ({ label: String(p.year), value: p.value })), { unit: '' });
  const gdp = barChart(GDP_GROWTH_SERIES.map((p) => ({ label: String(p.year), value: p.value })), { unit: '%' });
  const facts = '<ul class="facts">' + FACTS.map((f) => `<li><span>${f.label}</span><strong>${f.value}</strong></li>`).join('') + '</ul>';
  return `
    <section class="hero">
      <p class="eyebrow">Portal Statistik Nasional · Indonesia</p>
      <h1>Indonesia dalam angka</h1>
      <p class="lede">Angka-angka resmi Indonesia — penduduk, ekonomi, kesehatan, pendidikan,
      dan provinsi — dengan sumber dan tahun yang jelas, di satu tempat.</p>
    </section>
    ${kpiCards()}
    <div class="grid-2">
      ${chartCard('Penduduk Indonesia, 2020–2024 (juta jiwa)', pop, 'BPS, Estimasi Penduduk Pertengahan Tahun')}
      ${chartCard('Pertumbuhan ekonomi, 2020–2024 (%)', gdp, 'BPS, PDB Harga Konstan 2010')}
    </div>
    <section class="card"><h2>Sekilas Indonesia</h2>${facts}
    <p class="source">Sumber: BPS, Statistik Indonesia 2024.</p></section>
    <h2 class="section-title">Jelajahi statistik</h2>
    ${linkCards()}`;
}

export function populationView() {
  const pop = lineChart(POPULATION_SERIES.map((p) => ({ label: String(p.year), value: p.value })));
  const age = shareBars(AGE_GROUPS.map((a) => ({ label: a.group, value: a.share, unit: '%' })), { color: '#0e7490' });
  const rows = PROVINCES.slice(0, 5).map((p) => `<tr><td>${p.name}</td><td>${p.population.toFixed(2).replace('.', ',')} jt</td><td>${p.density.toLocaleString('id-ID')} jiwa/km²</td></tr>`).join('');
  return `
    <h1>Penduduk</h1>
    <p class="lede">Indonesia adalah negara berpenduduk terbesar keempat di dunia, dengan
    281,6 juta jiwa pada pertengahan 2024.</p>
    <div class="grid-2">
      ${chartCard('Jumlah penduduk, 2020–2024 (juta jiwa)', pop, 'BPS, Estimasi Penduduk Pertengahan Tahun')}
      <section class="card"><h2>Struktur umur, 2024</h2>${age}
      <p class="source">Sumber: BPS, 2024. Usia produktif (15–64 tahun) mencapai 69,1% penduduk.</p></section>
    </div>
    <section class="card"><h2>Lima provinsi terpadat penduduknya</h2>
    <table><thead><tr><th>Provinsi</th><th>Penduduk</th><th>Kepadatan</th></tr></thead><tbody>${rows}</tbody></table>
    <p class="source">Sumber: BPS, Estimasi Penduduk Pertengahan 2024. <a href="#/provinsi">Lihat sepuluh provinsi terbesar →</a></p></section>`;
}

export function economyView() {
  const gdp = barChart(GDP_GROWTH_SERIES.map((p) => ({ label: String(p.year), value: p.value })), { unit: '%' });
  const inf = lineChart(INFLATION_SERIES.map((p) => ({ label: String(p.year), value: p.value })), { unit: '%', color: '#b45309' });
  const sectors = shareBars(SECTORS.map((s) => ({ label: s.sector, value: s.share, unit: '%' })));
  return `
    <h1>Ekonomi</h1>
    <p class="lede">PDB Indonesia 2024 mencapai Rp22.139 triliun dengan pertumbuhan 5,03%.
    PDB per kapita Rp78,6 juta.</p>
    <div class="grid-2">
      ${chartCard('Pertumbuhan PDB, 2020–2024 (%)', gdp, 'BPS, PDB Harga Konstan 2010')}
      ${chartCard('Inflasi tahunan, 2020–2024 (%)', inf, 'BPS, Indeks Harga Konsumen')}
    </div>
    <section class="card"><h2>Penopang PDB menurut lapangan usaha, 2024</h2>${sectors}
    <p class="source">Sumber: BPS, PDB menurut Lapangan Usaha 2024. Industri pengolahan adalah penyumbang terbesar.</p></section>`;
}

export function healthView() {
  const cards = '<section class="kpis">' + HEALTH.map((k) => `
    <article class="kpi"><p class="kpi-label">${k.label}</p><p class="kpi-value">${k.value}</p>
    <p class="kpi-note">${k.note}</p><p class="kpi-source">Sumber: ${k.source}</p></article>`).join('') + '</section>';
  const stunting = barChart(STUNTING_SERIES.map((p) => ({ label: String(p.year), value: p.value })), { unit: '%', color: '#be123c' });
  return `
    <h1>Kesehatan</h1>
    <p class="lede">Umur harapan hidup naik ke 74,18 tahun pada 2024, dan prevalensi stunting
    balita terus turun sejak 2019.</p>
    ${cards}
    ${chartCard('Prevalensi stunting balita, 2019–2023 (%)', stunting, 'Kemenkes, Survei Status Gizi Indonesia (SSGI)')}
    <section class="card"><h2>Kemiskinan dan pengangguran</h2>
    <p>Kemiskinan turun ke 8,57% pada September 2024 — terendah sepanjang sejarah.
    Pengangguran terbuka 4,91% pada Agustus 2024.</p>
    <div class="grid-2">
      ${chartCard('Tingkat kemiskinan, 2021–2024 (%)', lineChart(POVERTY_SERIES.map((p) => ({ label: String(p.year), value: p.value })), { unit: '%', color: '#0e7490' }), 'BPS, September tiap tahun')}
      ${chartCard('Pengangguran terbuka, 2020–2024 (%)', lineChart(UNEMPLOYMENT_SERIES.map((p) => ({ label: String(p.year), value: p.value })), { unit: '%', color: '#b45309' }), 'BPS, Agustus tiap tahun')}
    </div></section>`;
}

export function educationView() {
  const cards = '<section class="kpis">' + EDUCATION.map((k) => `
    <article class="kpi"><p class="kpi-label">${k.label}</p><p class="kpi-value">${k.value}</p>
    <p class="kpi-note">${k.note}</p><p class="kpi-source">Sumber: ${k.source}</p></article>`).join('') + '</section>';
  const enrol = shareBars(ENROLMENT.map((e) => ({ label: e.level, value: e.rate, unit: '%' })), { color: '#15803d' });
  return `
    <h1>Pendidikan</h1>
    <p class="lede">Hampir semua anak usia SD bersekolah, dan rata-rata lama sekolah penduduk
    25 tahun ke atas mencapai 9,0 tahun pada 2024.</p>
    ${cards}
    <section class="card"><h2>Angka partisipasi murni menurut jenjang, 2024</h2>${enrol}
    <p class="source">Sumber: BPS, 2024. Partisipasi turun di jenjang yang lebih tinggi: 99,2% di SD,
    95,9% di SMP, 82,0% di SMA, dan 33,9% di perguruan tinggi.</p></section>`;
}

export function provincesView() {
  return `
    <h1>Provinsi</h1>
    <p class="lede">Sepuluh provinsi dengan penduduk terbanyak, pertengahan 2024.
    Ketik untuk mencari, atau urutkan tabelnya.</p>
    <section class="card">
      <div class="controls">
        <label>Cari provinsi <input id="province-search" type="search" placeholder="mis. Jawa" aria-label="Cari provinsi"></label>
        <div class="sort-buttons" role="group" aria-label="Urutkan">
          <button type="button" data-sort="population" class="sort-btn active">Penduduk ↓</button>
          <button type="button" data-sort="density" class="sort-btn">Kepadatan ↓</button>
          <button type="button" data-sort="name" class="sort-btn">Nama A–Z</button>
        </div>
      </div>
      <table id="province-table"><thead><tr><th>Provinsi</th><th>Ibu kota</th><th>Penduduk (juta)</th><th>Kepadatan (jiwa/km²)</th></tr></thead>
      <tbody></tbody></table>
      <p class="source" id="province-count"></p>
      <p class="source">Sumber: BPS, Estimasi Penduduk Pertengahan 2024.</p>
    </section>`;
}

export function provinceRows(list) {
  return list.map((p) => `<tr><td>${p.name}</td><td>${p.capital}</td><td>${p.population.toFixed(2).replace('.', ',')}</td><td>${p.density.toLocaleString('id-ID')}</td></tr>`).join('');
}

export function notFoundView() {
  return `<h1>Halaman tidak ditemukan</h1>
  <p class="lede">Halaman yang Anda cari tidak ada di situs ini.</p>
  <p><a href="#/">Kembali ke beranda →</a></p>`;
}
