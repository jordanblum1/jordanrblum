// src/scripts/eggs.ts
import { createKeywordDetector } from './keyword';

const film = document.querySelector<HTMLButtonElement>('.film-mark');
const tools = document.querySelector<HTMLElement>('#film-tools');
const grain = tools?.querySelector<HTMLButtonElement>('[role="switch"]');

function toggleGrain() {
  const root = document.documentElement;
  if (root.dataset.grain === 'on') delete root.dataset.grain;
  else root.dataset.grain = 'on';
  grain?.setAttribute('aria-checked', String(root.dataset.grain === 'on'));
}

function developPrint() {
  tools?.hidePopover();
  void import('./darkroom').then((m) => m.toggleDarkroom());
}

if (film && tools) {
  film.hidden = false;
  grain?.addEventListener('click', toggleGrain);
  tools.querySelector('[data-develop]')?.addEventListener('click', () => {
    film.focus({ preventScroll: true });
    developPrint();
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

// Five fast hits on the hero portrait arm a game of whack-a-Jordan.
const portrait = document.querySelector<HTMLElement>('[data-portrait-panel]');
let hits: number[] = [];
portrait?.addEventListener('click', (e) => {
  if (portrait.classList.contains('is-whack') || portrait.querySelector('.whack-fact')) return;
  hits = [...hits, e.timeStamp].filter((t) => e.timeStamp - t < 1500);
  if (hits.length < 5) return;
  hits = [];
  void import('./portrait-whack').then((m) => m.armWhack(portrait));
});

console.log('%cthere is still a little film grain down here — try typing "grain", or "develop"', 'font-family: monospace; color: #9C4037;');
console.log('%chi@jordanblum.com', 'font-family: monospace; color: #888;');
