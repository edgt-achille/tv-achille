// TV ACHILLE : service worker (installation + alertes de nouvelles publications ; le fil reste toujours en ligne)
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => self.clients.claim());
self.addEventListener('fetch', () => {});
self.addEventListener('push', e => {
  let d = {}; try { d = e.data ? e.data.json() : {}; } catch (x) { d = {title: 'TV ACHILLE', body: e.data ? e.data.text() : ''}; }
  e.waitUntil(self.registration.showNotification(d.title || 'TV ACHILLE', {body: d.body || 'Nouvelle publication', icon: d.icon || 'icon-192.png', badge: 'icon-192.png', tag: d.tag, data: {url: d.url || './'}})
    .then(() => self.registration.getNotifications()).then(ns => { if (self.navigator.setAppBadge) return self.navigator.setAppBadge(ns.length || 1); }).catch(() => {}));
});
self.addEventListener('notificationclick', e => {
  e.notification.close(); if (self.navigator.clearAppBadge) self.navigator.clearAppBadge().catch(() => {});
  const url = (e.notification.data && e.notification.data.url) || './';
  e.waitUntil(clients.matchAll({type: 'window', includeUncontrolled: true}).then(ws => { for (const w of ws) { if ('focus' in w) { w.postMessage('refresh'); return w.focus(); } } return clients.openWindow(url); }));
});
