self.addEventListener('fetch', (event) => {
  // Пропускаем сетевые запросы напрямую, чтобы данные всегда были свежими
  event.respondWith(fetch(event.request));
});
