// Content the dashboard does not have yet, shown inside its own detail view: A1 slips and SPT 1770 S.
import { el, rupiah } from './dom.js';

const SLIP_ROWS = [
  ['Penghasilan bruto', 'bruto'],
  ['Biaya jabatan', 'biaya_jabatan'],
  ['Penghasilan neto', 'neto'],
  ['Neto masa sebelumnya', 'neto_masa_sebelumnya'],
  ['PTKP', 'ptkp'],
  ['PKP', 'pkp'],
  ['PPh 21 terutang', 'pph21_terutang'],
  ['PPh 21 dipotong', 'pph21_dipotong'],
];
const FIELDS = [
  ['spt-bruto', 'Total penghasilan bruto'],
  ['spt-biaya-jabatan', 'Total biaya jabatan'],
  ['spt-neto', 'Total penghasilan neto'],
  ['spt-ptkp', 'PTKP setahun'],
  ['spt-pkp', 'PKP setahun'],
  ['spt-terutang', 'PPh terutang setahun'],
  ['spt-dipotong-lama', 'PPh 21 dipotong kantor lama'],
  ['spt-dipotong-baru', 'PPh 21 dipotong kantor baru'],
  ['spt-selisih', 'Kurang (lebih) bayar'],
];
const row = (label, value) => el('tr', {}, el('th', { scope: 'row' }, label), el('td', { align: 'right' }, value));

function slipView(target, slip) {
  const masa = `${slip.masa_perolehan.awal} – ${slip.masa_perolehan.akhir}`;
  const node = el('section', { className: 'agent-slip', hidden: true },
    el('h2', { className: 'large' }, `Bukti Potong A1 — ${slip.pemberi_kerja}`),
    el('p', { className: 'muted' }, `${slip.nomor} · data rekaan`),
    el('div', { className: 'table-wrap' }, el('table', { className: 'table muted' }, el('tbody', {},
      row('Masa perolehan', masa),
      ...SLIP_ROWS.map(([label, key]) => row(label, rupiah(slip[key])))))));
  node.dataset.agentTarget = target;
  return node;
}

function fieldView([id, label]) {
  // Readonly on purpose: AGENTS.md forbids collecting real data, only the agent fills these.
  const input = el('input', { id, className: 'muted', readOnly: true, placeholder: 'Rp0', autocomplete: 'off' });
  input.dataset.agentField = '';
  return el('div', {}, el('label', { className: 'small', htmlFor: id }, label), input);
}

// Returns a function that puts these pages back to their empty state.
export function mountPages({ lama, baru }) {
  const detail = document.querySelector('.detail');
  const docs = detail.querySelector('.docs');
  const slips = [slipView('a1-lama', lama), slipView('a1-baru', baru)];
  docs.append(...slips);

  const form = el('div', { className: 'agent-form' }, ...FIELDS.map(fieldView));
  form.dataset.agentTarget = 'form-spt';
  const spt = el('div', { hidden: true },
    el('p', { className: 'muted' }, 'Demo hackathon, bukan situs DJP. Kolom diisi Asisten Pajak dengan data rekaan.'),
    form);
  docs.after(spt);

  // Runs after route() in dashboard.js, which handles '' and #portal/... and ignores other hashes such as #belum.
  function route() {
    const isSpt = location.hash === '#spt/1770-s';
    if (!isSpt && location.hash && !location.hash.startsWith('#portal/')) return;
    spt.hidden = !isSpt;
    if (!isSpt) return;
    document.querySelector('main.shell').hidden = true;
    detail.hidden = false;
    docs.hidden = true;
    detail.querySelector('.empty').hidden = true;
    detail.querySelector('.side [aria-current]')?.removeAttribute('aria-current');
    detail.querySelector('h1').textContent = 'SPT 1770 S — Tahun Pajak 2026';
    detail.querySelector('.crumbs span').textContent = 'SPT 1770 S';
    scrollTo(0, 0);
  }
  addEventListener('hashchange', route);
  route();

  return function reset() {
    for (const slip of slips) slip.hidden = true;
    for (const input of form.querySelectorAll('input')) input.value = '';
  };
}
