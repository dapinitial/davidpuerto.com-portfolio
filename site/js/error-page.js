// Error pages (401, 403, 404, 500): the neon code over Spacelab Lock, the 2014 combination lock rebuilt
// (the shared spacelab-lock package, the same one /lock and spacelabforever.com mount). Play with the lock,
// or take the way home.
import 'spacelab-lock';
import 'spacelab-lock/spacelab-lock.css';
import './elements/neon-text.js';
import { note } from './lib/analytics.js';

// the lock's moments on an error page, counted with the page's code (lock_hint, lock_open, ...)
const code = document.querySelector('meta[name="error-code"]')?.content;
document.addEventListener('sl-note', (e) => {
  const { name, ...data } = e.detail;
  note(name, { ...data, ...(code ? { page: code } : {}) });
});
