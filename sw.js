// Kiosk/recepcja Horeka – service worker tylko do instalacji aplikacji.
// Niczego nie zapisuje w pamięci podręcznej: zawsze pobiera aktualną wersję z sieci.
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{});
