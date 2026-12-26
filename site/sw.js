// The old version of this site saved itself in visitors' browsers so it worked offline, and it would keep showing there.
// Those browsers check this file for updates. It clears the saved copy, removes itself and reloads the page. The new site never uses it.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', event => event.waitUntil((async () => {
  for (const name of await caches.keys()) if (name.includes('gatsby-plugin-offline')) await caches.delete(name);
  await self.registration.unregister();
  for (const page of await self.clients.matchAll({ type: 'window', includeUncontrolled: true })) page.navigate(page.url).catch(() => {});
})()));
