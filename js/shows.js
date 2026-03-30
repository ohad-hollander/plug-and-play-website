// js/shows.js — Shows data + render functions
// To add a show: copy the object below, fill in the fields, add to the array.
// ticketsUrl: leave '' to hide the tickets button, or add a URL to show it.
// Used by: index.html (first 2 upcoming), shows.html (all)

const shows = [
  {
    date: '2026-12-31',            // YYYY-MM-DD — used for past/future sorting
    dateDisplay: '31 דצמבר 2026', // Displayed in the UI
    venue: '[שם המקום]',
    city: '[עיר]',
    time: '21:00',
    ticketsUrl: '',               // '' = no button; 'https://...' = show button
  },
];

// Render helpers — used by both index.html and shows.html

function getToday() {
  return new Date().toISOString().split('T')[0]; // YYYY-MM-DD
}

function getUpcomingShows() {
  const today = getToday();
  return shows
    .filter(s => s.date >= today)
    .sort((a, b) => a.date.localeCompare(b.date));
}

function getPastShows() {
  const today = getToday();
  return shows
    .filter(s => s.date < today)
    .sort((a, b) => b.date.localeCompare(a.date));
}

function renderShowRow(show) {
  const ticketsHtml = show.ticketsUrl
    ? `<a href="${show.ticketsUrl}" target="_blank" rel="noopener" class="btn show-item__tickets">כרטיסים ←</a>`
    : '';
  return `
    <div class="show-row">
      <div class="show-row__date">${show.dateDisplay}</div>
      <div>
        <div class="show-row__venue">${show.venue}</div>
        <div class="show-row__meta">${show.city} · ${show.time}</div>
      </div>
      ${ticketsHtml}
    </div>`;
}

function renderShowsStripItem(show) {
  const ticketsHtml = show.ticketsUrl
    ? `<a href="${show.ticketsUrl}" target="_blank" rel="noopener" class="show-item__tickets">כרטיסים →</a>`
    : '';
  return `
    <div class="show-item">
      <div class="show-item__date">${show.dateDisplay}</div>
      <div class="show-item__info">
        <div class="show-item__venue">${show.venue}</div>
        <div class="show-item__meta">${show.city} · ${show.time}</div>
      </div>
      ${ticketsHtml}
    </div>`;
}
