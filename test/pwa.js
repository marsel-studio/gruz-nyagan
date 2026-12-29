/* Installation is optional and never interrupts a booking. */
(() => {
  'use strict';
  const script = document.currentScript;
  if (!script || !window.isSecureContext || !('serviceWorker' in navigator)) return;
  const root = new URL('./', script.src);
  if (root.origin !== location.origin || !root.pathname.endsWith("/test/") || !location.pathname.startsWith(root.pathname)) return;
  const controls = [...document.querySelectorAll('[data-pwa-install]')];
  let pending = null;
  const reset = () => {
    pending = null;
    controls.forEach(button => { button.hidden = true; });
  };
  reset();
  window.addEventListener('beforeinstallprompt', event => {
    if (!controls.length || window.matchMedia('(display-mode: standalone)').matches) return;
    event.preventDefault();
    pending = event;
    controls.forEach(button => { button.hidden = false; });
  });
  controls.forEach(button => button.addEventListener('click', async () => {
    const prompt = pending;
    if (!prompt) return;
    reset();
    try { await prompt.prompt(); await prompt.userChoice; }
    catch (_) { /* Browser menu remains available; booking is unaffected. */ }
  }));
  window.addEventListener('appinstalled', reset);
  navigator.serviceWorker.register(new URL('sw.js', root), { scope: root.href, updateViaCache: 'none' })
    .then(registration => {
      let lastCheck = -Infinity;
      const checkUpdate = () => {
        if (!registration.active || !navigator.onLine || performance.now() - lastCheck < 60000) return;
        lastCheck = performance.now();
        registration.update().catch(() => { /* Offline / temporarily unavailable. */ });
      };
      checkUpdate();
      document.addEventListener('visibilitychange', () => { if (!document.hidden) checkUpdate(); });
      window.addEventListener('online', checkUpdate);
      // Never force-reload a document: an operator may have an unsent order.
    })
    .catch(() => { /* An unsupported host remains a normal website. */ });
})();
