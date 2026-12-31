// Shows KRIK notifications and opens the game when one is tapped.
self.addEventListener("push", e => {
  let m = {};
  try { m = e.data.json() } catch (err) {}
  e.waitUntil(self.registration.showNotification(m.title || "KRIK", { body: m.body || "It's your turn.", tag: m.tag, icon: "icon-512.png", data: { url: m.url } }));
});
self.addEventListener("notificationclick", e => {
  e.notification.close();
  const url = new URL((e.notification.data && e.notification.data.url) || "./?play=1", self.registration.scope).href;
  e.waitUntil(clients.matchAll({ type: "window", includeUncontrolled: true }).then(list => {
    const open = list.find(c => c.url.startsWith(self.registration.scope));
    return open ? open.focus() : clients.openWindow(url);
  }));
});
