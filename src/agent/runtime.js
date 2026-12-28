// Runs a list of steps { aksi, argumen, label? }, from a fixed scenario now and from /api/chat later.
import { ACTIONS } from './actions.js';
import { clearHighlight, exitFocus, hideCard } from './overlay.js';

// Checks the whole list first, so a bad list from an LLM never runs halfway.
export function validateSteps(steps) {
  if (!Array.isArray(steps)) throw new Error('Daftar langkah harus berupa array');
  steps.forEach((step, i) => {
    const aksi = step?.aksi;
    if (typeof aksi !== 'string' || !Object.hasOwn(ACTIONS, aksi)) throw new Error(`Langkah ${i + 1}: aksi tidak dikenal`);
    for (const [name, isValid] of Object.entries(ACTIONS[aksi].args)) {
      if (!isValid(step.argumen?.[name])) throw new Error(`Langkah ${i + 1}: argumen "${name}" untuk ${aksi} tidak valid`);
    }
  });
}

// Resolves true when finished, false when stopped through the signal; throws when a step fails.
export async function runSteps(steps, { signal, onStart = () => {}, onDone = () => {} }) {
  try {
    validateSteps(steps);
    for (const [i, { aksi, argumen }] of steps.entries()) {
      signal.throwIfAborted();
      if (aksi !== 'wait') hideCard();
      onStart(i);
      await ACTIONS[aksi].run(argumen, signal);
      await ACTIONS.wait.run({ ms: ACTIONS[aksi].pause }, signal);
      onDone(i);
    }
    return true;
  } catch (error) {
    if (signal.aborted) return false;
    throw error;
  } finally {
    hideCard();
    clearHighlight();
    exitFocus();
  }
}
