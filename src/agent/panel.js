import { el } from './dom.js';
import { enterFocus, exitFocus } from './overlay.js';
import { runSteps } from './runtime.js';

const CHIPS = [['Saya pindah kerja tahun ini', '/pindah-kerja'], ['Cek A1 saya', '/cek-a1']];

const FOCUS_KEY = 'pajakku-mode-fokus';
// Storage access throws when the visitor blocks site data; focus mode then stays on its default.
function savedFocus() {
  try { return localStorage.getItem(FOCUS_KEY) !== 'mati'; } catch { return true; }
}
function saveFocus(isOn) {
  try { localStorage.setItem(FOCUS_KEY, isOn ? 'nyala' : 'mati'); } catch { /* not remembered */ }
}

export function mountPanel({ scenarios, reset }) {
  const commands = Object.keys(scenarios);
  let running = null; // AbortController of the current run

  const launcher = el('button', { type: 'button', className: 'agent-launcher small' }, 'Butuh Bantuan?');
  const close = el('button', { type: 'button', className: 'agent-close', ariaLabel: 'Tutup Asisten Pajak' }, '×');
  const log = el('div', { className: 'agent-log', tabIndex: 0, ariaLabel: 'Riwayat percakapan' });
  log.setAttribute('role', 'log');
  const focusSwitch = el('input', { type: 'checkbox', checked: savedFocus() });
  focusSwitch.setAttribute('role', 'switch');
  const unfocus = el('button', { type: 'button', className: 'agent-unfocus small' }, 'Keluar fokus');
  const focusRow = el('div', { className: 'agent-focus-row' }, el('label', { className: 'small' }, focusSwitch, 'Mode fokus'), unfocus);
  const chips = el('div', { className: 'agent-chips' });
  const stop = el('button', { type: 'button', className: 'agent-stop small', hidden: true }, 'Berhenti');
  const input = el('input', { className: 'muted', placeholder: commands[0] ?? '', ariaLabel: 'Pesan untuk Asisten Pajak', autocomplete: 'off' });
  const form = el('form', {}, input, el('button', { type: 'submit', className: 'small' }, 'Kirim'));
  const panel = el('aside', { className: 'agent-panel', hidden: true, ariaLabel: 'Asisten Pajak' },
    el('header', {},
      el('div', {}, el('h2', { className: 'large' }, 'Asisten Pajak'), el('p', { className: 'muted' }, 'Demo hackathon, bukan situs DJP')),
      close),
    log, focusRow, chips, stop, form);
  document.body.append(launcher, panel);

  function add(node) {
    log.append(node);
    log.scrollTop = log.scrollHeight;
  }
  const say = (text, who = 'bot') => add(el('p', { className: `agent-msg muted ${who}` }, text));

  function toggle(open) {
    panel.hidden = !open;
    launcher.hidden = open;
    document.body.classList.toggle('agent-open', open);
    (open ? input : launcher).focus();
  }

  function stepList(steps) {
    // items[i] is the group step i belongs to; a label opens a new group.
    const items = [];
    for (const { aksi, label } of steps) items.push(label || !items.length ? el('li', {}, label ?? aksi) : items.at(-1));
    add(el('ol', { className: 'agent-steps muted' }, ...new Set(items)));
    return {
      onStart(i) {
        items[i].ariaCurrent = 'step';
      },
      onDone(i) {
        if (items[i + 1] === items[i]) return;
        items[i].ariaCurrent = null;
        items[i].classList.add('done');
      },
      onEnd() {
        for (const item of items) item.ariaCurrent = null;
      },
    };
  }

  function showSummary({ judul, baris, alasan }) {
    add(el('section', { className: 'agent-summary' },
      el('h3', { className: 'large' }, judul),
      el('dl', { className: 'agent-rows muted' }, ...baris.map(([label, value]) => el('div', {}, el('dt', {}, label), el('dd', {}, value)))),
      el('p', { className: 'muted' }, alasan)));
  }

  async function start({ langkah, ringkasan }) {
    running = new AbortController();
    stop.hidden = false;
    for (const chip of chips.children) chip.disabled = true;
    reset();
    const list = stepList(langkah);
    if (focusSwitch.checked) enterFocus();
    try {
      const finished = await runSteps(langkah, { signal: running.signal, ...list });
      if (!finished) say('Dihentikan. Anda bisa mulai lagi kapan saja.');
      else if (ringkasan) showSummary(ringkasan);
      else say('Selesai.');
    } catch (error) {
      say(`Langkah gagal: ${error.message}.`);
    } finally {
      list.onEnd();
      running = null;
      stop.hidden = true;
      for (const chip of chips.children) chip.disabled = false;
    }
  }

  function send(text, command = text.toLowerCase()) {
    const isNewRun = !running && Object.hasOwn(scenarios, command);
    if (isNewRun) log.replaceChildren(log.firstChild); // keep only the greeting
    say(text, 'user');
    if (isNewRun) start(scenarios[command]);
    else if (running) say('Masih ada langkah yang berjalan. Tekan Berhenti dulu.');
    else say(`Saya belum bisa menjawab pertanyaan bebas. Coba ${commands.join(', ')}.`);
  }

  for (const [text, command] of CHIPS) {
    if (!Object.hasOwn(scenarios, command)) continue;
    const chip = el('button', { type: 'button', className: 'small' }, text);
    chip.addEventListener('click', () => send(text, command));
    chips.append(chip);
  }
  launcher.addEventListener('click', () => toggle(true));
  close.addEventListener('click', () => toggle(false));
  panel.addEventListener('keydown', (event) => { if (event.key === 'Escape') toggle(false); });
  focusSwitch.addEventListener('change', () => saveFocus(focusSwitch.checked));
  unfocus.addEventListener('click', () => { exitFocus(); stop.focus(); });
  stop.addEventListener('click', () => running?.abort());
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const text = input.value.trim();
    if (!text) return;
    input.value = '';
    send(text);
  });

  say(commands.length
    ? `Halo, Budi! Saya bantu cek bukti potong A1 dan mengisi SPT. Pilih salah satu, atau ketik ${commands.join(', ')}.`
    : 'Data contoh gagal dimuat. Muat ulang halaman untuk mencoba lagi.');
}
