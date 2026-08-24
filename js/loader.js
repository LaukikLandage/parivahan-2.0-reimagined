/* PARIVAHAN 2.0 - CUSTOM TRICOLOUR LOADER CONTROLLER */

document.addEventListener('DOMContentLoaded', () => {
  const loaderOverlay = document.getElementById('parivahanLoader');
  const statusMsg = document.getElementById('loaderStatusMsg');

  if (!loaderOverlay) return;

  // Check if reduced motion is preferred
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const messages = [
    "Connecting to Parivahan services...",
    "Securing government digital ledger...",
    "Preparing your citizen workspace..."
  ];

  let msgIndex = 0;
  
  if (!prefersReducedMotion) {
    const msgInterval = setInterval(() => {
      msgIndex++;
      if (messages[msgIndex] && statusMsg) {
        statusMsg.textContent = messages[msgIndex];
      }
    }, 700);

    // Hide loader after loading completes softly
    setTimeout(() => {
      clearInterval(msgInterval);
      loaderOverlay.classList.add('hidden');
      document.body.classList.add('fade-in');
    }, 2200);
  } else {
    // Immediate display if reduced motion is enabled
    loaderOverlay.classList.add('hidden');
  }
});
