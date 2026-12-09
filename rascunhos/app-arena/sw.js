/* Service worker simples: guarda os arquivos do app para abrir sem internet.
   Ao mudar qualquer arquivo, troque a VERSAO para o celular baixar de novo. */
const VERSAO = 'arena-prototipo-v1';
const ARQUIVOS = [
  './', './index.html', './manifest.webmanifest', './css/app.css',
  './js/app.js', './js/core.js', './js/dados.js', './js/ui.js', './js/membro.js', './js/gestao.js', './js/mapa.js',
  './icones/icone.svg', './icones/icone-180.png', './icones/icone-192.png', './icones/icone-512.png', './icones/icone-maskable-512.png',
];

self.addEventListener('install', (ev) => {
  ev.waitUntil(caches.open(VERSAO).then((c) => c.addAll(ARQUIVOS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (ev) => {
  ev.waitUntil(
    caches.keys()
      .then((chaves) => Promise.all(chaves.filter((k) => k !== VERSAO).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

/* Primeiro tenta a internet (para ver sempre a versão nova); sem internet, usa a cópia guardada. */
self.addEventListener('fetch', (ev) => {
  if (ev.request.method !== 'GET' || new URL(ev.request.url).origin !== self.location.origin) return;
  ev.respondWith(
    fetch(ev.request)
      .then((resp) => {
        const copia = resp.clone();
        if (resp.ok) caches.open(VERSAO).then((c) => c.put(ev.request, copia));
        return resp;
      })
      .catch(() => caches.match(ev.request, { ignoreSearch: true }).then((r) => r || caches.match('./index.html'))),
  );
});
