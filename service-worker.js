const FILES = ["./", "./index.html", "./players.html", "./roles.html", "./voting.html", "./results.html", "./stylesheet.css", "./manifest.json", "./images/imposter image.png", "./js/players.js", "./js/roles.js", "./js/voting.js", "./js/results.js"]

self.addEventListener("install", event => {
    event.waitUntil(caches.open("imposter-v2").then(cache => cache.addAll(FILES)))
})

self.addEventListener("fetch", event => {
    if (event.request.method === "GET" && new URL(event.request.url).origin === self.location.origin) {
        event.respondWith(
            fetch(event.request)
                .then(response => {
                    const copy = response.clone()
                    caches.open("imposter-v2").then(cache => cache.put(event.request, copy))
                    return response
                })
                .catch(() => caches.match(event.request))
        )
    }
})
