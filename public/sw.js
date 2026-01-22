// ✅ Service Worker SyCoaching (Firebase-friendly)

self.addEventListener("install", (event) => {
  console.log("SyCoaching Service Worker installé ✅");
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  console.log("SyCoaching Service Worker activé 💪");
  return self.clients.claim();
});

// ✅ On intercepte les requêtes, mais on laisse passer celles de Firebase et autres APIs
self.addEventListener("fetch", (event) => {
  const url = event.request.url;

  // Ignore Firebase requests (important)
  if (url.includes("firebase") || url.includes("googleapis")) {
    return; // ne rien faire, laisse le navigateur gérer
  }

  // Pour le reste, on peut ajouter du cache si besoin
  event.respondWith(
    caches.match(event.request).then((response) => {
      return (
        response ||
        fetch(event.request).catch(() => {
          console.warn("⚠️ Requête échouée :", url);
          return new Response("Offline - contenu non disponible", {
            status: 503,
          });
        })
      );
    })
  );
});
