
self.addEventListener("install", event => {
  self.skipWaiting();
});

self.addEventListener("activate", event => {
  event.waitUntil(self.clients.claim());
});

// استقبال الإشعارات
self.addEventListener("push", event => {
  let data = {};

  if (event.data) {
    try {
      data = event.data.json();
    } catch (e) {
      data = { body: event.data.text() };
    }
  }

  event.waitUntil(
    self.registration.showNotification(
      data.title || "Huellas España Alert",
      {
        body: data.body || "Hay novedades sobre las citas de huellas.",
        icon: "./icon-192.png",
        badge: "./icon-192.png",
        vibrate: [200, 100, 200],
        data: {
          url: data.url || "./"
        }
      }
    )
  );
});

// الضغط على الإشعار
self.addEventListener("notificationclick", event => {
  event.notification.close();

  const url = event.notification.data.url || "./";

  event.waitUntil(
    self.clients.openWindow(url)
  );
});
