const CACHE_VERSION = "orchidev-shell-v13";
const APP_SHELL = [
  "./",
  "./index.html",
  "./offline.html",
  "./css/desktop.css",
  "./css/desktop.css?v=10",
  "./js/desktop.js",
  "./manifest.json",
  "./manifest.webmanifest",
  "./apple-touch-icon.png",
  "./assets/icons/logo.png",
  "./assets/icons/logo-symbol.png",
  "./assets/icons/orchidev-favicon-32.png",
  "./assets/icons/orchidev-favicon-48.png",
  "./assets/icons/orchidev-192.png",
  "./assets/icons/orchidev-512.png",
  "./assets/icons/orchidev-mobile-maskable-512.png",
  "./assets/icons/orchidev-mobile-apple-180.png",
  "./assets/icons/orchidev-mobile-apple-167.png",
  "./assets/icons/orchidev-mobile-apple-152.png",
  "./assets/icons/orchidev-splash-1170x2532.png",
  "./assets/icons/orchidev-splash-1284x2778.png",
  "./assets/icons/note.png",
  "./assets/icons/about-me.png",
  "./assets/icons/cart.png",
  "./assets/icons/contact.png",
  "./assets/icons/files.png",
  "./assets/icons/gradewise.png",
  "./assets/icons/inec-checker.png",
  "./assets/icons/mathblox.png",
  "./assets/icons/learning-journal.png",
  "./assets/icons/github.png",
  "./assets/icons/recycle-bin.png",
  "./assets/icons/settings.png",
  "./assets/icon/note.png",
  "./assets/images/hero/hero-background.jpg",
  "./assets/images/photographs/profile-hero.jpg",
  "./assets/images/photographs/profile-about.jpg"
];

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE_VERSION).then(function (cache) {
      return cache.addAll(APP_SHELL);
    }).then(function () {
      return self.skipWaiting();
    })
  );
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys
        .filter(function (key) { return key !== CACHE_VERSION; })
        .map(function (key) { return caches.delete(key); }));
    }).then(function () {
      return self.clients.claim();
    })
  );
});

self.addEventListener("message", function (event) {
  if (event.data && event.data.type === "SKIP_WAITING") {
    self.skipWaiting();
  }
});

self.addEventListener("fetch", function (event) {
  if (event.request.method !== "GET") {
    return;
  }

  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) {
    return;
  }

  if (event.request.mode === "navigate") {
    if (url.pathname.endsWith("/admin.html")) {
      event.respondWith(
        fetch(event.request).catch(function () {
          return new Response("The Admin Console requires an internet connection.", {
            status: 503,
            headers: { "Content-Type": "text/plain; charset=utf-8" }
          });
        })
      );
      return;
    }

    event.respondWith(
      fetch(event.request).then(function (response) {
        if (response.ok) {
          const copy = response.clone();
          caches.open(CACHE_VERSION).then(function (cache) {
            cache.put("./index.html", copy);
          });
        }
        return response;
      }).catch(function () {
        return caches.match("./index.html").then(function (cachedIndex) {
          return cachedIndex || caches.match("./offline.html");
        });
      })
    );
    return;
  }

  event.respondWith(
    ([".js", ".css", ".json", ".webmanifest"].some(function (suffix) {
      return url.pathname.endsWith(suffix);
    })
      ? fetch(event.request).then(function (response) {
          if (response.ok) {
            const copy = response.clone();
            caches.open(CACHE_VERSION).then(function (cache) {
              cache.put(event.request, copy);
            });
          }
          return response;
        }).catch(function () {
          return caches.match(event.request);
        })
      : caches.match(event.request).then(function (cached) {
          if (cached) {
            return cached;
          }
          return fetch(event.request).then(function (response) {
            if (response.ok) {
              const copy = response.clone();
              caches.open(CACHE_VERSION).then(function (cache) {
                cache.put(event.request, copy);
              });
            }
            return response;
          });
        })
    ).catch(function () {
      return new Response("", { status: 503, statusText: "Offline" });
    })
  );
});
