// TV ACHILLE : service worker minimal (permet l'installation ; le fil reste toujours en ligne)
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => self.clients.claim());
self.addEventListener('fetch', () => {});
