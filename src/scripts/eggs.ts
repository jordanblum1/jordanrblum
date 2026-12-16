import { pullButton } from './pull-button';
// src/scripts/eggs.ts
import { createKeywordDetector } from './keyword';

const film = document.querySelector<HTMLButtonElement>('.film-mark');
const filmTools = document.querySelector<HTMLElement>('.film-tools');
const printStrip = filmTools?.querySelector<HTMLButtonElement>('[data-develop]');

function toggleGrain() {
  const root = document.documentElement;
  if (root.dataset.grain === 'on') delete root.dataset.grain;
  else root.dataset.grain = 'on';
  film?.setAttribute('aria-pressed', String(root.dataset.grain === 'on'));
}

function developPrint() {
  void import('./darkroom').then((m) => m.toggleDarkroom());
}

if (film && filmTools && printStrip) {
  filmTools.hidden = false;
  film.addEventListener('click', toggleGrain);
  pullButton(printStrip, developPrint, (_, y) => {
    printStrip.style.setProperty('--print-pull', Math.max(0, Math.min(-y, 22)) + 'px');
    return y < -18;
  });
}

const feed = createKeywordDetector('grain', toggleGrain);
const develop = createKeywordDetector('develop', developPrint);
addEventListener('keydown', (e) => {
  if (e.defaultPrevented || e.repeat || e.isComposing || e.metaKey || e.ctrlKey || e.altKey) return;
  if (e.target instanceof HTMLElement && (e.target.isContentEditable || e.target.closest('input, textarea, select, [data-chat-panel]'))) return;
  feed(e.key);
  develop(e.key);
});

// A deliberate double activation arms a game of whack-a-Jordan.
const portrait = document.querySelector<HTMLElement>('[data-portrait-panel]');
let hits: number[] = [];
portrait?.addEventListener('click', (e) => {
  if (portrait.classList.contains('is-whack') || portrait.querySelector('.whack-fact')) return;
  hits = [...hits, e.timeStamp].filter((t) => e.timeStamp - t < 650);
  if (hits.length < 2) return;
  hits = [];
  void import('./portrait-whack').then((m) => m.armWhack(portrait));
});

console.log('%cthere is still a little film grain down here — try typing "grain", or "develop"', 'font-family: monospace; color: #9C4037;');
console.log('%chi@jordanblum.com', 'font-family: monospace; color: #888;');
