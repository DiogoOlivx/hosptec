// Service worker — cache offline do app shell
const CACHE = "inventec-v42";
const ARQUIVOS = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icon-192.png",
  "./icon-512.png",
  "./modelo-importacao.csv",
  "./modelo-importacao-os.csv",
  "./capa.jpg"
];

self.addEventListener("install", (evento) => {
  // Não assume sozinho: a versão nova fica esperando e o aplicativo
  // mostra o aviso "Nova versão disponível". Só ativa quando a pessoa
  // tocar em Atualizar (mensagem SKIP_WAITING) ou fechar o app por
  // completo. Na primeira instalação não há versão anterior, então
  // ativa normalmente.
  evento.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(ARQUIVOS))
  );
});

self.addEventListener("message", (evento) => {
  if (evento.data && evento.data.type === "SKIP_WAITING") {
    self.skipWaiting();
  }
});

self.addEventListener("activate", (evento) => {
  evento.waitUntil(
    caches.keys()
      .then((chaves) => Promise.all(chaves.filter((c) => c !== CACHE).map((c) => caches.delete(c))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (evento) => {
  if (evento.request.method !== "GET") return;
  evento.respondWith(
    caches.match(evento.request, { ignoreSearch: true }).then((emCache) => {
      const rede = fetch(evento.request)
        .then((resposta) => {
          if (resposta && resposta.ok && new URL(evento.request.url).origin === self.location.origin) {
            const copia = resposta.clone();
            caches.open(CACHE).then((cache) => cache.put(evento.request, copia));
          }
          return resposta;
        })
        .catch(() => emCache);
      // App shell: cache primeiro (offline), atualizando em segundo plano.
      return emCache || rede;
    })
  );
});
