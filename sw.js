const CACHE_NAME = 'vivid-learning-v2';

self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(clients.claim());
});

self.addEventListener('fetch', (event) => {
  // 1. Bỏ qua các request không phải GET (như POST gửi điểm về Sheet) 
  // hoặc các request gọi sang Google Apps Script / domain ngoài
  if (
    event.request.method !== 'GET' ||
    event.request.url.includes('script.google.com')
  ) {
    return;
  }

  // 2. Chiến lược Network-First: Ưu tiên mạng, có mạng thì lưu cache, mất mạng thì lấy từ cache
  event.respondWith(
    fetch(event.request)
      .then((networkResponse) => {
        // Lưu bản sao hợp lệ vào cache để dùng khi offline
        if (networkResponse && networkResponse.status === 200) {
          const responseClone = networkResponse.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(event.request, responseClone);
          });
        }
        return networkResponse;
      })
      .catch(async () => {
        const cachedResponse = await caches.match(event.request);
        // Luôn đảm bảo trả về một đối tượng Response hợp lệ để không bao giờ văng lỗi
        return cachedResponse || new Response('Offline', { status: 503, statusText: 'Offline' });
      })
  );
});