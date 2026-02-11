self.addEventListener("install", e => {
    e.waitUntil(
        caches.open("v1").then(cache => {
            return cache.addAll([
                "/beta/",
                "/beta/index.html",
                "/beta/quiz.html",
                "/beta/password.html",
                "/beta/dashboard.html",
                "/beta/tips.html",
                "/beta/threats.html",
                "/beta/game.html",
                "/beta/share.html",
                "/beta/style.css",
                "/beta/js/app.js",
                "/beta/js/manifest.json"
            ]);
        })
    );
});

self.addEventListener("fetch", e => {
    e.respondWith(
        caches.match(e.request).then(response => {
            return response || fetch(e.request).then(response => {
                return caches.open("v1").then(cache => {
                    cache.put(e.request, response.clone());
                    return response;
                });
            });
        }).catch(() => {
            return caches.match("/beta/index.html");
        })
    );
});

self.addEventListener("activate", e => {
    e.waitUntil(
        caches.keys().then(cacheNames => {
            return Promise.all(
                cacheNames.map(cacheName => {
                    if(cacheName !== "v1") {
                        return caches.delete(cacheName);
                    }
                })
            );
        })
    );
});
