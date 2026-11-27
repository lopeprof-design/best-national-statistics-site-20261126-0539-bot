// Small SVG chart builders. Everything is drawn from the data arrays in
// data.js — no chart library, no network, just inline SVG.

function fmt(value, decimals = 1) {
  return value.toFixed(decimals).replace('.', ',').replace('-', '−');
}

// A vertical bar chart. `points` is [{ label, value }], `unit` the suffix
// shown on the value labels (for example "%").
export function barChart(points, { width = 640, height = 260, unit = '', color = '#0e7490', min = null } = {}) {
  const padL = 44;
  const padB = 30;
  const padT = 26;
  const plotW = width - padL - 12;
  const plotH = height - padT - padB;
  const values = points.map((p) => p.value);
  const lo = min ?? Math.min(0, ...values);
  const hi = Math.max(...values);
  const span = hi - lo || 1;
  const y = (v) => padT + plotH - ((v - lo) / span) * plotH;
  const slot = plotW / points.length;
  const barW = Math.min(46, slot * 0.62);
  let svg = `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Diagram batang">`;
  svg += `<line x1="${padL}" y1="${padT}" x2="${padL}" y2="${padT + plotH}" stroke="#cbd5e1" stroke-width="1"/>`;
  svg += `<line x1="${padL}" y1="${y(0)}" x2="${width - 12}" y2="${y(0)}" stroke="#94a3b8" stroke-width="1"/>`;
  for (const [i, p] of points.entries()) {
    const cx = padL + slot * i + slot / 2;
    const top = y(p.value);
    const base = y(Math.max(lo, 0));
    svg += `<rect x="${(cx - barW / 2).toFixed(1)}" y="${top.toFixed(1)}" width="${barW}" height="${Math.max(1, base - top).toFixed(1)}" rx="3" fill="${color}"/>`;
    svg += `<text x="${cx.toFixed(1)}" y="${(top - 7).toFixed(1)}" text-anchor="middle" font-size="13" font-weight="600" fill="#0f172a">${fmt(p.value)}${unit}</text>`;
    svg += `<text x="${cx.toFixed(1)}" y="${height - 10}" text-anchor="middle" font-size="12" fill="#475569">${p.label}</text>`;
  }
  svg += '</svg>';
  return svg;
}

// A line chart with dots and value labels. `points` is [{ label, value }].
export function lineChart(points, { width = 640, height = 260, unit = '', color = '#b45309' } = {}) {
  const padL = 44;
  const padB = 30;
  const padT = 26;
  const plotW = width - padL - 12;
  const plotH = height - padT - padB;
  const values = points.map((p) => p.value);
  const lo = Math.min(...values);
  const hi = Math.max(...values);
  const pad = (hi - lo) * 0.12 || 1;
  const y = (v) => padT + plotH - ((v - (lo - pad)) / (hi - lo + 2 * pad)) * plotH;
  const x = (i) => padL + (plotW * i) / (points.length - 1);
  const line = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${x(i).toFixed(1)},${y(p.value).toFixed(1)}`).join(' ');
  let svg = `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Diagram garis">`;
  svg += `<line x1="${padL}" y1="${padT}" x2="${padL}" y2="${padT + plotH}" stroke="#cbd5e1" stroke-width="1"/>`;
  svg += `<line x1="${padL}" y1="${padT + plotH}" x2="${width - 12}" y2="${padT + plotH}" stroke="#cbd5e1" stroke-width="1"/>`;
  svg += `<path d="${line}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>`;
  for (const [i, p] of points.entries()) {
    svg += `<circle cx="${x(i).toFixed(1)}" cy="${y(p.value).toFixed(1)}" r="4.5" fill="${color}" stroke="#fff" stroke-width="1.5"/>`;
    svg += `<text x="${x(i).toFixed(1)}" y="${(y(p.value) - 10).toFixed(1)}" text-anchor="middle" font-size="13" font-weight="600" fill="#0f172a">${fmt(p.value)}${unit}</text>`;
    svg += `<text x="${x(i).toFixed(1)}" y="${height - 10}" text-anchor="middle" font-size="12" fill="#475569">${p.label}</text>`;
  }
  svg += '</svg>';
  return svg;
}

// A horizontal bar list for shares and rates. `rows` is [{ label, value, unit }].
export function shareBars(rows, { color = '#0e7490' } = {}) {
  const max = Math.max(...rows.map((r) => r.value));
  let html = '<ul class="share-bars">';
  for (const r of rows) {
    const pct = ((r.value / max) * 100).toFixed(1);
    html += `<li><span class="share-label">${r.label}</span>`
      + `<span class="share-track"><span class="share-fill" style="width:${pct}%;background:${color}"></span></span>`
      + `<span class="share-value">${fmt(r.value)}${r.unit ?? '%'}</span></li>`;
  }
  return html + '</ul>';
}
