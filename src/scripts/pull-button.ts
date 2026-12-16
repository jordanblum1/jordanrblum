// A drag can produce a click on desktop and no click on touch. Commit it on
// release, then ignore its pointer click until the next press.
export function pullButton(
  button: HTMLElement,
  activate: () => void,
  preview: (x: number, y: number) => boolean,
  enabled = () => true,
): void {
  let start: { id: number; x: number; y: number } | null = null;
  let suppressClick = false;
  button.addEventListener('pointerdown', event => {
    if (start || !event.isPrimary || event.button !== 0) return;
    suppressClick = false;
    if (!enabled()) return;
    start = { id: event.pointerId, x: event.clientX, y: event.clientY };
    button.setPointerCapture(event.pointerId);
  });
  button.addEventListener('pointermove', event => {
    if (event.pointerId !== start?.id) return;
    const x = event.clientX - start.x;
    const y = event.clientY - start.y;
    preview(x, y);
    if (Math.hypot(x, y) > 8) suppressClick = true;
  });
  const release = (event: PointerEvent) => {
    if (event.pointerId !== start?.id) return;
    const commit = event.type === 'pointerup' && preview(event.clientX - start.x, event.clientY - start.y);
    start = null;
    preview(0, 0);
    if (commit) {
      suppressClick = true;
      activate();
    }
  };
  button.addEventListener('pointerup', release);
  button.addEventListener('pointercancel', release);
  button.addEventListener('lostpointercapture', release);
  button.addEventListener('click', event => {
    if (event.detail === 0 || !suppressClick) activate();
  });
}
