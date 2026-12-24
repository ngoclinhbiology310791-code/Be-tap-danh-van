const CACHE = 'be-tap-danh-van-gau-mat-11';
/* Kho tiếng đóng gói có bộ nhớ đệm riêng và KHÔNG bị xóa khi app lên bản
   mới: gói MP3 nào bé đã nghe thì ở lại trên máy, nên cập nhật app không
   bắt nhà tải lại cả kho giọng qua mạng. Chỉ đổi số ở đây khi chính kho
   giọng thay đổi. */
const AUDIO_CACHE = 'be-tap-danh-van-giong-1';
const ASSETS = ['./', './index.html', './manifest.json', './audio/manifest.json', './assets/icon-192.png', './assets/icon-512.png', './assets/icon-maskable-512.png', './assets/apple-touch-icon.png', './assets/favicon-32.png'];
self.addEventListener('install', (e) => {
  /* Không precache cả kho MP3: chỉ danh mục tiếng đi cùng app, từng gói
     giọng tải lười khi bé chạm tới tiếng nằm trong gói đó. */
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(
    keys.filter((k) => k !== CACHE && k !== AUDIO_CACHE).map((k) => caches.delete(k))
  )).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  /* Gói giọng: đã tải là dùng bản trên máy, không hỏi mạng nữa — tiếng
     không bao giờ đổi, mà bé thì cần nghe ngay khi chạm, kể cả mất mạng. */
  if (/\/audio\/[^/]+\.mp3$/.test(url.pathname)) {
    e.respondWith(
      caches.open(AUDIO_CACHE).then((c) => c.match(e.request).then((hit) =>
        hit || fetch(e.request).then((res) => {
          if (res && res.ok) c.put(e.request, res.clone());
          return res;
        })
      ))
    );
    return;
  }
  e.respondWith(
    caches.match(e.request).then((hit) => {
      const net = fetch(e.request).then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(e.request, copy));
        }
        return res;
      }).catch(() => hit);
      return hit || net;
    })
  );
});
