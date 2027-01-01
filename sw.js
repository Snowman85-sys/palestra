/* A ogni nuova versione: cambia VERSION qui e in index.html (palestra-edition), poi aggiorna NOTES. */
const VERSION = '1.28';
const NOTES = [
  'Aggiungere esercizi è più veloce: in cima trovi i più usati, i gruppi sono pulsanti e la ricerca si svuota dopo ogni scelta.',
  'Ogni esercizio propone serie, ripetizioni e recupero dell’ultima scheda in cui l’hai usato. Li cambi con pulsanti rapidi prima di aggiungerlo.',
  'Plank ed esercizi a tempo partono da 30 secondi, il cardio da 20 minuti.'
];
const PREFIX = 'palestra-';
const CACHE = PREFIX + VERSION;
const FILES = ['./', 'guida.html', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png'];

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const responses = await Promise.all(FILES.map((file) => fetch(new Request(file, { cache: 'reload' }))));
    if (responses.some((response) => !response.ok)) throw new Error('File mancanti: riprovo alla prossima apertura.');
    // Durante la pubblicazione il sito può servire ancora la pagina precedente: meglio riprovare dopo.
    const page = await responses[0].clone().text();
    if (!page.includes('content="online-' + VERSION + '"')) throw new Error('Pagina e versione non coincidono.');
    const cache = await caches.open(CACHE);
    await Promise.all(FILES.map((file, i) => cache.put(file, responses[i])));
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const old = (await caches.keys()).filter((key) => key.startsWith(PREFIX) && key !== CACHE);
    await Promise.all(old.map((key) => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('message', (event) => {
  if (event.data?.type === 'info') event.ports[0]?.postMessage({ version: VERSION, notes: NOTES });
  if (event.data?.type === 'activate') self.skipWaiting();
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope)) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const saved = await cache.match(request, { ignoreSearch: true });
    if (saved) return saved;
    if (request.mode === 'navigate') return (await cache.match('./')) || fetch(request);
    return fetch(request);
  })());
});
