// Service worker mínimo: apenas habilita a instalação do painel.
// Não guarda nada em cache; o conteúdo sempre vem da rede (sempre atualizado).
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function () { /* passa direto para a rede */ });
