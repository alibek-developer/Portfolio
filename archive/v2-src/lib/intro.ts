/** Tiny store telling hero animations when the preloader has finished. */
let done = false;
const listeners = new Set<() => void>();

export function isIntroDone(): boolean {
  return done;
}

export function finishIntro(): void {
  if (done) return;
  done = true;
  listeners.forEach((l) => l());
  listeners.clear();
}

/** Runs `fn` now if the intro is over, otherwise once it finishes. Returns an unsubscribe function. */
export function onIntroDone(fn: () => void): () => void {
  if (done) {
    fn();
    return () => {};
  }
  listeners.add(fn);
  return () => listeners.delete(fn);
}
