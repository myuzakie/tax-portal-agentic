import { el, scrollToNode } from './dom.js';

const card = el('div', { className: 'agent-card muted' });
card.setAttribute('role', 'status');
let highlighted = null;

export function showCard(node, text) {
  // In the page flow, not floating: it pushes content down, so it never covers anything or leaves the screen.
  const anchor = node.closest('.table-wrap') ?? node;
  anchor.before(card);
  card.textContent = text;
  const isVisible = card.getBoundingClientRect().top >= 0 && anchor.getBoundingClientRect().bottom <= innerHeight;
  if (!isVisible) scrollToNode(card, 'start');
}

export function hideCard() {
  card.remove();
}

export function highlight(node) {
  clearHighlight();
  highlighted = node;
  node.classList.add('agent-highlight');
  scrollToNode(node, 'nearest');
}

export function clearHighlight() {
  highlighted?.classList.remove('agent-highlight');
  highlighted = null;
}
