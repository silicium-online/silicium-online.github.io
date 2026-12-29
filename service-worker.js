// Stands between the page and the web server. It has three tasks:
//
// - It adds the two headers that browsers require for threads, because GitHub Pages can't send them.
// - It keeps the files of the page, so it starts faster and works without a connection.
// - It makes sure that all files belong to the same version, even if a new one is published while
//   somebody uses the page.
//
// The build (see vite.config.ts) fills in the list of all files with their checksums. Every new
// version therefore results in a new service worker, which is how browsers notice an update.

const files = {
    "assets/amiga-core-DypajNoY.png": "bc0d5e9e3f3318a0",
    "assets/amiga-engine-DF5x0D2s.png": "eed0083449a88844",
    "assets/app-si-CxY-EAOr.png": "739f2edd414d4a69",
    "assets/app-va-BGf4Fxl3.png": "0380cf3c9e8ca218",
    "assets/aros-hddb1AYi.webp": "9e6fec9ffc79165e",
    "assets/atari-core-L86cd9s1.png": "d72df26b6829f0d1",
    "assets/atari-engine-CNXYVBsJ.png": "74f565bbc8d0bf94",
    "assets/audio-player-B3gRmDVY.js": "873e92159a61f048",
    "assets/background-CUYbHM-p.jpg": "1c87c41138995184",
    "assets/c64-core-DbacnRGF.png": "fd36e09c15d2066e",
    "assets/c64-engine-BzIpBXFp.png": "7f4f845db882cc13",
    "assets/commodore-CNXATjmG.webp": "c0a48b80b920d6f2",
    "assets/dejavu-By28By08.woff": "965407b47e2bffc0",
    "assets/demo-CXyL0_Yn.webp": "a15cdd88baeb0a4e",
    "assets/diag-D88jyQhb.webp": "2a1eade07edc1df4",
    "assets/emutos-gRrUiiaK.webp": "455914ee24ec7516",
    "assets/favicon-CirE4YJQ.png": "acdcc7b8920b693a",
    "assets/help-Cjqy3n7N.png": "e0ee0cd44bad3db9",
    "assets/hourglass-B_nNFqbw.png": "6335c1a0db8426b2",
    "assets/hyperion-rKZw433-.webp": "8b6a5b065ab66669",
    "assets/icons-ChMiKDoa.woff": "66aa521cbac74720",
    "assets/index-D-d_Disp.css": "29307a2352b94356",
    "assets/index-yHUpH0jP.js": "3e5c9b4c9f5e03fa",
    "assets/kickslopstart-je2hf4O3.webp": "0574cf5c312497a4",
    "assets/logo-CCZgTftD.png": "2d47f59a37f8bc7e",
    "assets/plain-DzVSa2rq.webp": "cf8059b83d65dde5",
    "assets/saira-DfPuRjYV.woff": "2bf4513da16a866a",
    "assets/sofia-extra-CPvBYOru.woff": "688669189f646db5",
    "assets/sofia-semi-3X51umTX.woff": "f2006de0872ce197",
    "assets/unknown-BCvEf5HV.webp": "3c6a537fe1f7d863",
    "assets/warp-on-DbFoc_TI.png": "73cd2ec8a62bcbb6",
    "core/amiga.js": "302a2eeb2f4638ac",
    "core/amiga.wasm": "650df8bcc35fa2e3",
    "index.html": "65b5f4af52c5f73a",
    "roms/aros-20260820-ext.bin": "5f078fa9be00f395",
    "roms/aros-20260820-rom.bin": "fe97599321ed9a66",
    "roms/diagrom-20.bin": "8da1cf37b74b2bf1",
    "roms/kickslopstart-00-02-72.rom": "ca6eb6274e8a93a6",
    "showcases/batman.rvm/manifest.json": "2b4ee794a0ed25db",
    "showcases/batman.rvm/workspace/Batman_Rises_disk1.adf": "b7b0266678dc2ed4",
    "showcases/batman.rvm/workspace/Batman_Rises_disk2.adf": "4d82e82e5b125786",
    "showcases/batman.rvm/workspace/config.retrosh": "a2b148a4c1e8e276",
    "showcases/batman.rvm/workspace/screenshot.png": "6da22a72b2b9583e",
    "showcases/china-challenge.rvm/manifest.json": "1089f1fefdb0c973",
    "showcases/china-challenge.rvm/workspace/config.retrosh": "9b01035470b55bcf",
    "showcases/china-challenge.rvm/workspace/df0.adf": "11f2e3833f61f1e6",
    "showcases/china-challenge.rvm/workspace/kickslopstart-00-02-72.rom": "ca6eb6274e8a93a6",
    "showcases/china-challenge.rvm/workspace/screenshot.png": "b93ed3c175241fbc",
    "showcases/index.json": "3bc33ac6cda7c763",
    "showcases/lemons.rvm/LICENSE.txt": "e57f1c320b8cf879",
    "showcases/lemons.rvm/manifest.json": "6d1cfc2241fbf6fc",
    "showcases/lemons.rvm/workspace/config.retrosh": "9b01035470b55bcf",
    "showcases/lemons.rvm/workspace/df0.adf": "df6731bab93b792a",
    "showcases/lemons.rvm/workspace/kickslopstart-00-02-72.rom": "ca6eb6274e8a93a6",
    "showcases/lemons.rvm/workspace/screenshot.png": "5130427cc38c0118",
    "showcases/paccer.rvm/manifest.json": "e5dd654b1fcaa00c",
    "showcases/paccer.rvm/workspace/config.retrosh": "9b01035470b55bcf",
    "showcases/paccer.rvm/workspace/df0.adf": "e873a48df1c6eabe",
    "showcases/paccer.rvm/workspace/kickslopstart-00-02-72.rom": "ca6eb6274e8a93a6",
    "showcases/paccer.rvm/workspace/screenshot.png": "d0b0af99559aca51",
    "showcases/rink-a-dink.rvm/manifest.json": "8ce8bae33d2ad9b1",
    "showcases/rink-a-dink.rvm/workspace/config.retrosh": "36eb13cf5fad7e08",
    "showcases/rink-a-dink.rvm/workspace/df0.adf": "0d93d1b75b2df29a",
    "showcases/rink-a-dink.rvm/workspace/screenshot.png": "a67ac5645e1d0ccd",
    "showcases/state-of-the-art.rvm/manifest.json": "3f156494b2e764bd",
    "showcases/state-of-the-art.rvm/workspace/config.retrosh": "36eb13cf5fad7e08",
    "showcases/state-of-the-art.rvm/workspace/df0.adf": "6eb968f6b97f22ed",
    "showcases/state-of-the-art.rvm/workspace/screenshot.png": "805c153d9ef1c8dc",
    "showcases/trap-runner.rvm/manifest.json": "364a262a34f253f7",
    "showcases/trap-runner.rvm/workspace/config.retrosh": "5eb76aca77033f72",
    "showcases/trap-runner.rvm/workspace/df0.adf": "9fb4f4e78e44377e",
    "showcases/trap-runner.rvm/workspace/screenshot.png": "56d84f3649eff868"
};

const cacheName = 'files';
const scope = self.registration.scope;
const pending = new Map();

// The files the hub needs to appear, and the ones needed to start a machine without a connection.
// Showcases and the other ROMs are stored when they are used.
const isBasic = (path) => /^(index\.html|assets\/.*\.(js|css))$/.test(path);
const isCommon = (path) => /^(index\.html|assets\/.*|core\/.*|roms\/aros.*|showcases\/index\.json)$/.test(path);

// Files are stored under their checksum. An update only has to download what has changed.
const keyOf = (path) => new URL(`${path}?${files[path]}`, scope).href;

async function checksum(data) {
    const bytes = new Uint8Array(await crypto.subtle.digest('SHA-256', data));
    return Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join('').slice(0, 16);
}

function withHeaders(response, body = response.body) {
    const headers = new Headers({
        'Content-Type': response.headers.get('Content-Type') ?? 'application/octet-stream',
        'Cross-Origin-Opener-Policy': 'same-origin',
        'Cross-Origin-Embedder-Policy': 'require-corp'
    });
    return new Response(body, { status: response.status, statusText: response.statusText, headers });
}

async function download(path) {

    // The browser may have an outdated copy. In this case, the server is asked a second time.
    for (const mode of ['default', 'reload']) {

        const response = await fetch(new URL(path, scope), { cache: mode });
        if (!response.ok) break;

        const data = await response.arrayBuffer();
        if (await checksum(data) !== files[path]) continue;

        // The file can be used even if there is no space left to store it
        const cache = await caches.open(cacheName);
        await cache.put(keyOf(path), withHeaders(response, data)).catch(() => {});
        return withHeaders(response, data);
    }

    // Probably, a new version has been published
    self.registration.update().catch(() => {});
    throw new Error(`Can't load ${path}.`);
}

async function load(path) {
    const cache = await caches.open(cacheName);
    const stored = await cache.match(keyOf(path));
    if (stored) return stored;

    // Don't download a file twice at the same time
    if (!pending.has(path)) pending.set(path, download(path).finally(() => pending.delete(path)));
    return (await pending.get(path)).clone();
}

const loadAll = (filter) => Promise.all(Object.keys(files).filter(filter).map(load));

self.addEventListener('install', (event) => {

    // The first visitor waits for the installation, so it is kept short. An update is only used
    // once it is complete.
    event.waitUntil(loadAll(self.registration.active ? isCommon : isBasic));
});

self.addEventListener('activate', (event) => {

    // Remove the files of the previous version
    event.waitUntil((async () => {
        const cache = await caches.open(cacheName);
        const keys = new Set(Object.keys(files).map(keyOf));
        for (const request of await cache.keys()) if (!keys.has(request.url)) await cache.delete(request);
    })());
});

self.addEventListener('message', (event) => {

    // The page has been loaded. Get the files that are needed to start a machine.
    if (event.data === 'complete') event.waitUntil(loadAll(isCommon).catch(() => {}));

    // The page asks to switch to this version. This must not happen while another tab uses the old one.
    if (event.data === 'activate') event.waitUntil((async () => {
        const tabs = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
        const accepted = tabs.length <= 1;
        event.ports[0].postMessage(accepted);
        if (accepted) await self.skipWaiting();
    })());
});

self.addEventListener('fetch', (event) => {

    const { request } = event;
    const url = new URL(request.url);
    if (request.method !== 'GET' || !url.href.startsWith(scope)) return;

    const path = decodeURIComponent(url.pathname.slice(new URL(scope).pathname.length)) || 'index.html';
    if (!Object.hasOwn(files, path)) return;

    event.respondWith(load(path).catch(async (error) => {

        // Show the new version if the old one is neither stored nor available anymore
        if (request.mode === 'navigate') return withHeaders(await fetch(request));
        console.warn(error.message);
        return Response.error();
    }));
});
