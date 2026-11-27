// NusaStat data — figures for Indonesia, each with its source and year.
// Sources: Badan Pusat Statistik (BPS) publications and the Ministry of
// Health's Survei Status Gizi Indonesia (SSGI). Values are the published
// headline figures, rounded for display; the year shown is the reference
// year of the figure.

// Headline indicators shown on the home page.
export const INDICATORS = [
  { label: 'Penduduk', value: '281,6 jt', note: 'Estimasi pertengahan 2024', source: 'BPS, 2024' },
  { label: 'PDB', value: 'Rp22.139 T', note: 'Harga berlaku, 2024', source: 'BPS, 2024' },
  { label: 'Pertumbuhan ekonomi', value: '5,03%', note: 'Tahun ke tahun, 2024', source: 'BPS, 2024' },
  { label: 'Inflasi', value: '1,57%', note: 'Tahun ke tahun, Des 2024', source: 'BPS, 2024' },
  { label: 'Kemiskinan', value: '8,57%', note: 'September 2024', source: 'BPS, 2024' },
  { label: 'Pengangguran', value: '4,91%', note: 'Agustus 2024', source: 'BPS, 2024' },
];

// Population, mid-year estimate, millions (BPS).
export const POPULATION_SERIES = [
  { year: 2020, value: 270.2 },
  { year: 2021, value: 272.7 },
  { year: 2022, value: 275.8 },
  { year: 2023, value: 278.7 },
  { year: 2024, value: 281.6 },
];

// Age structure, share of population, 2024 (BPS).
export const AGE_GROUPS = [
  { group: '0–14 tahun', share: 24.4 },
  { group: '15–64 tahun', share: 69.1 },
  { group: '65+ tahun', share: 6.5 },
];

// Real GDP growth, percent year on year (BPS).
export const GDP_GROWTH_SERIES = [
  { year: 2020, value: -2.07 },
  { year: 2021, value: 3.7 },
  { year: 2022, value: 5.31 },
  { year: 2023, value: 5.05 },
  { year: 2024, value: 5.03 },
];

// Consumer price inflation, percent year on year, December (BPS).
export const INFLATION_SERIES = [
  { year: 2020, value: 1.68 },
  { year: 2021, value: 1.87 },
  { year: 2022, value: 5.51 },
  { year: 2023, value: 2.61 },
  { year: 2024, value: 1.57 },
];

// Share of GDP by sector, percent, 2024 (BPS).
export const SECTORS = [
  { sector: 'Industri pengolahan', share: 19.0 },
  { sector: 'Perdagangan', share: 13.0 },
  { sector: 'Pertanian, kehutanan, perikanan', share: 11.9 },
  { sector: 'Konstruksi', share: 10.0 },
  { sector: 'Pertambangan', share: 9.5 },
];

// Poverty rate, percent, September each year (BPS).
export const POVERTY_SERIES = [
  { year: 2021, value: 9.71 },
  { year: 2022, value: 9.57 },
  { year: 2023, value: 9.36 },
  { year: 2024, value: 8.57 },
];

// Open unemployment rate, percent, August each year (BPS).
export const UNEMPLOYMENT_SERIES = [
  { year: 2020, value: 7.07 },
  { year: 2021, value: 6.49 },
  { year: 2022, value: 5.86 },
  { year: 2023, value: 5.32 },
  { year: 2024, value: 4.91 },
];

// Health indicators.
export const HEALTH = [
  { label: 'Umur harapan hidup', value: '74,18 thn', note: '2024', source: 'BPS, 2024' },
  { label: 'Kematian bayi', value: '16,9', note: 'per 1.000 kelahiran hidup, 2023', source: 'BPS, 2023' },
  { label: 'Balita stunting', value: '21,5%', note: '2023', source: 'SSGI Kemenkes, 2023' },
  { label: 'Fasilitas kesehatan', value: '10.416', note: 'Puskesmas, 2023', source: 'Kemenkes, 2023' },
];

// Stunting prevalence among children under five, percent (SSGI).
export const STUNTING_SERIES = [
  { year: 2019, value: 27.7 },
  { year: 2021, value: 24.4 },
  { year: 2022, value: 21.6 },
  { year: 2023, value: 21.5 },
];

// Education indicators.
export const EDUCATION = [
  { label: 'Melek huruf dewasa', value: '96,3%', note: 'Penduduk 15+, 2023', source: 'BPS, 2023' },
  { label: 'Rata-rata lama sekolah', value: '9,0 thn', note: 'Penduduk 25+, 2024', source: 'BPS, 2024' },
  { label: 'Harapan lama sekolah', value: '13,2 thn', note: '2024', source: 'BPS, 2024' },
  { label: 'APM SMA/sederajat', value: '82,0%', note: '2024', source: 'BPS, 2024' },
];

// Net enrolment rate (APM) by level, percent, 2024 (BPS).
export const ENROLMENT = [
  { level: 'SD/sederajat', rate: 99.2 },
  { level: 'SMP/sederajat', rate: 95.9 },
  { level: 'SMA/sederajat', rate: 82.0 },
  { level: 'Perguruan tinggi', rate: 33.9 },
];

// Ten largest provinces by population, mid-2024 estimate, millions (BPS).
// Density is people per square kilometre.
export const PROVINCES = [
  { name: 'Jawa Barat', population: 50.35, density: 1427, capital: 'Bandung' },
  { name: 'Jawa Timur', population: 41.6, density: 868, capital: 'Surabaya' },
  { name: 'Jawa Tengah', population: 37.9, density: 1159, capital: 'Semarang' },
  { name: 'Sumatera Utara', population: 15.6, density: 214, capital: 'Medan' },
  { name: 'Banten', population: 12.4, density: 1287, capital: 'Serang' },
  { name: 'DKI Jakarta', population: 10.56, density: 15904, capital: 'Jakarta' },
  { name: 'Sulawesi Selatan', population: 9.3, density: 199, capital: 'Makassar' },
  { name: 'Lampung', population: 9.2, density: 266, capital: 'Bandar Lampung' },
  { name: 'Sumatera Selatan', population: 8.8, density: 96, capital: 'Palembang' },
  { name: 'Riau', population: 6.9, density: 79, capital: 'Pekanbaru' },
];

// Country facts for the home page.
export const FACTS = [
  { label: 'Luas wilayah', value: '1.916.907 km²' },
  { label: 'Jumlah pulau', value: '17.508' },
  { label: 'Jumlah provinsi', value: '38' },
  { label: 'Kepadatan penduduk', value: '147 jiwa/km²' },
  { label: 'Ibu kota', value: 'Jakarta' },
  { label: 'Mata uang', value: 'Rupiah (IDR)' },
];
