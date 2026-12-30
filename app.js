'use strict';

const STORAGE_KEY = 'enquiry-desk-v1';
const SEED = [
  { id: 'sample-1', name: 'Sample: Ayesha (skincare brand)', email: 'sample@example.com', service: 'Website / landing page', budget: '$300–$800', message: 'Sample enquiry — we sell serums on Instagram and need a page that takes orders.', status: 'new', createdAt: Date.now() - 86400000 },
  { id: 'sample-2', name: 'Sample: Bilal (gym owner)', email: 'sample@example.com', service: 'Booking page', budget: 'Not sure yet', message: 'Sample enquiry — members keep asking about timings in DMs. Need one booking page.', status: 'replied', createdAt: Date.now() - 172800000 },
];

function validateEnquiry(data) {
  const errors = [];
  if (!data.name || data.name.trim().length < 2) errors.push('Please enter your name.');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email || '')) errors.push('Please enter a valid email.');
  if (!data.message || data.message.trim().length < 10) errors.push('Please write a short message (10+ characters).');
  return errors;
}

if (typeof module !== 'undefined') module.exports = { validateEnquiry };

if (typeof document !== 'undefined') {
  const load = () => {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [...SEED]; }
    catch { return [...SEED]; }
  };
  const save = (items) => localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  let items = load();

  const listEl = document.getElementById('list');
  const countsEl = document.getElementById('counts');
  const filterEl = document.getElementById('filter');
  const esc = (s) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  function render() {
    const filter = filterEl.value;
    const shown = items.filter((i) => filter === 'all' || i.status === filter);
    countsEl.textContent = `${items.length} enquiries · ${items.filter((i) => i.status === 'new').length} new`;
    listEl.innerHTML = shown.map((i) => `
      <li>
        <div class="row"><strong>${esc(i.name)}</strong><span class="status ${i.status}">${i.status}</span></div>
        <p>${esc(i.service)} · ${esc(i.budget)}</p>
        <p>${esc(i.message)}</p>
        <label class="status-label">Status
          <select data-id="${i.id}">
            ${['new', 'replied', 'booked'].map((s) => `<option ${s === i.status ? 'selected' : ''}>${s}</option>`).join('')}
          </select>
        </label>
      </li>`).join('') || '<li>No enquiries with this status yet.</li>';

    listEl.querySelectorAll('select[data-id]').forEach((sel) => {
      sel.addEventListener('change', () => {
        items = items.map((i) => (i.id === sel.dataset.id ? { ...i, status: sel.value } : i));
        save(items); render();
      });
    });
  }

  filterEl.addEventListener('change', render);

  document.getElementById('enquiryForm').addEventListener('submit', async (event) => {
    event.preventDefault();
    const form = event.target;
    const data = Object.fromEntries(new FormData(form).entries());
    const feedback = document.getElementById('feedback');
    const errors = validateEnquiry(data);
    if (errors.length) { feedback.textContent = errors[0]; feedback.className = 'feedback error'; return; }

    // Production: POST to the Node.js API. On static hosting, store locally.
    let stored = 'locally in your browser';
    try {
      const res = await fetch('/api/enquiries', {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data),
      });
      if (res.ok) stored = 'on the server';
    } catch { /* static hosting: fall through to local storage */ }

    items = [{ id: `e-${Date.now()}`, ...data, status: 'new', createdAt: Date.now() }, ...items];
    save(items); render(); form.reset();
    feedback.textContent = `Thank you — your enquiry was saved ${stored} and is now on the dashboard.`;
    feedback.className = 'feedback ok';
  });

  render();
}
