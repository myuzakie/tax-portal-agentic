import { el } from './dom.js';
import { mountPages } from './pages.js';
import { mountPanel } from './panel.js';
import { buildScenarios } from './scenarios/pindah-kerja.js';

async function loadSlip(name) {
  const response = await fetch(new URL(`../data/${name}.json`, import.meta.url));
  if (!response.ok) throw new Error(`${name}: HTTP ${response.status}`);
  return response.json();
}

// Loaded from here so the host page needs only one script tag; awaited to avoid unstyled content.
const css = el('link', { rel: 'stylesheet', href: new URL('../css/agent.css', import.meta.url).href });
await new Promise((resolve) => { css.onload = css.onerror = resolve; document.head.append(css); });

try {
  const [lama, baru] = await Promise.all([loadSlip('a1-kantor-lama'), loadSlip('a1-kantor-baru')]);
  mountPanel({ scenarios: buildScenarios({ lama, baru }), reset: mountPages({ lama, baru }) });
} catch (error) {
  console.error('Agent data failed to load', error);
  mountPanel({ scenarios: {}, reset: () => {} });
}
