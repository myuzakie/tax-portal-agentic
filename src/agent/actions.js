// The only things an agent may do on this site. Steps are data: { aksi, argumen }.
import { rupiah } from './dom.js';
import * as overlay from './overlay.js';

const PAGES = { beranda: '', 'dokumen-saya': '#portal/dokumen-saya', 'spt-1770s': '#spt/1770-s' };
const MAX_WAIT = 10000;

const isText = (value) => typeof value === 'string' && value !== '';
const isPage = (value) => isText(value) && Object.hasOwn(PAGES, value);
const isValue = (value) => typeof value === 'string' || Number.isFinite(value);
const isDelay = (value) => Number.isFinite(value) && value >= 0 && value <= MAX_WAIT;

function visible(node, name) {
  // The A1 slips stay hidden until a step points at them.
  if (node) node.hidden = false;
  if (!node?.getClientRects().length) throw new Error(`"${name}" tidak ada di halaman ini`);
  return node;
}
const findTarget = (name) => visible(document.querySelector(`[data-agent-target="${CSS.escape(name)}"]`), name);

function navigate({ halaman }) {
  location.hash = PAGES[halaman];
}
function showCard({ target, teks }) {
  overlay.showCard(findTarget(target), teks);
}
function hideCard() {
  overlay.hideCard();
}
function highlight({ target }) {
  overlay.highlight(findTarget(target));
}
function fillField({ id, nilai }) {
  // Only inputs marked for the agent, so a step can never write anywhere else.
  const field = visible(document.querySelector(`input[data-agent-field]#${CSS.escape(id)}`), id);
  overlay.highlight(field);
  field.value = typeof nilai === 'number' ? rupiah(nilai) : nilai;
}
function enterFocus() {
  overlay.enterFocus();
}
function exitFocus() {
  overlay.exitFocus();
}
function wait({ ms }, signal) {
  return new Promise((resolve, reject) => {
    signal.throwIfAborted();
    const abort = () => { clearTimeout(timer); reject(signal.reason); };
    const timer = setTimeout(() => { signal.removeEventListener('abort', abort); resolve(); }, ms);
    signal.addEventListener('abort', abort, { once: true });
  });
}

// args: validator per argument. pause: how long the result stays on screen before the next step.
export const ACTIONS = {
  navigate: { run: navigate, args: { halaman: isPage }, pause: 1000 },
  showCard: { run: showCard, args: { target: isText, teks: isText }, pause: 0 },
  hideCard: { run: hideCard, args: {}, pause: 0 },
  highlight: { run: highlight, args: { target: isText }, pause: 700 },
  fillField: { run: fillField, args: { id: isText, nilai: isValue }, pause: 700 },
  enterFocus: { run: enterFocus, args: {}, pause: 300 },
  exitFocus: { run: exitFocus, args: {}, pause: 300 },
  wait: { run: wait, args: { ms: isDelay }, pause: 0 },
};
