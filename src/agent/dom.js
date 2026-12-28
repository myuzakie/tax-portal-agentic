// Strings passed as children become text nodes, never HTML.
export function el(tag, props = {}, ...children) {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children);
  return node;
}

export const rupiah = (value) => `Rp${value.toLocaleString('id-ID')}`;

export function scrollToNode(node, block) {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  node.scrollIntoView({ block, behavior: reduced ? 'auto' : 'smooth' });
}
