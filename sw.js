// ホーム画面アプリとして入れられるようにするための最小限のサービスワーカー。
// キャッシュはせず、常に最新のページを読み込みます。
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});
