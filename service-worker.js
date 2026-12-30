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
    "assets/amiga-a-DGKsb1eX.png": "be3ac6ec22129876",
    "assets/amiga-core-DypajNoY.png": "bc0d5e9e3f3318a0",
    "assets/amiga-engine-DF5x0D2s.png": "eed0083449a88844",
    "assets/app-si-CxY-EAOr.png": "739f2edd414d4a69",
    "assets/app-tiara-7KDkaDEh.png": "553266030354b7df",
    "assets/app-va-BGf4Fxl3.png": "0380cf3c9e8ca218",
    "assets/app-vc-DuW-SAXb.png": "45dc5a43078837de",
    "assets/aros-hddb1AYi.webp": "9e6fec9ffc79165e",
    "assets/atari-core-L86cd9s1.png": "d72df26b6829f0d1",
    "assets/atari-engine-CNXYVBsJ.png": "74f565bbc8d0bf94",
    "assets/audio-player-B3gRmDVY.js": "873e92159a61f048",
    "assets/background-CUYbHM-p.jpg": "1c87c41138995184",
    "assets/c64-core-DbacnRGF.png": "fd36e09c15d2066e",
    "assets/c64-engine-BzIpBXFp.png": "7f4f845db882cc13",
    "assets/cartridge-Dw-LCsJB.png": "fedc18ed3c8d04ff",
    "assets/commodore-CNXATjmG.webp": "c0a48b80b920d6f2",
    "assets/dejavu-By28By08.woff": "965407b47e2bffc0",
    "assets/demo-CXyL0_Yn.webp": "a15cdd88baeb0a4e",
    "assets/diag-D88jyQhb.webp": "2a1eade07edc1df4",
    "assets/drop-525-CEiWRh0z.png": "6cdf07c839ff7b0f",
    "assets/drop-mem-CXm_x3DB.png": "15a437c444c938b4",
    "assets/drop-tape-CNQbVhBE.png": "7a48f48b0a5dbafc",
    "assets/emutos-gRrUiiaK.webp": "455914ee24ec7516",
    "assets/favicon-CirE4YJQ.png": "acdcc7b8920b693a",
    "assets/help-Cjqy3n7N.png": "e0ee0cd44bad3db9",
    "assets/hourglass-B_nNFqbw.png": "6335c1a0db8426b2",
    "assets/hyperion-rKZw433-.webp": "8b6a5b065ab66669",
    "assets/icons-Dc-YcBQR.woff": "4b24556830f15658",
    "assets/index-DWVgSS7c.css": "1869f3f9e814352a",
    "assets/index-i3NyFVqR.js": "cc8a4229e95c4248",
    "assets/kickslopstart-je2hf4O3.webp": "0574cf5c312497a4",
    "assets/led-round-gray-DnOiyZJB.png": "7e78ec3af80e2cfd",
    "assets/led-round-green-_4-n7qLU.png": "f89f488071f23e00",
    "assets/led-round-red-79kkk9NC.png": "d2d47d40bdf5c728",
    "assets/led-round-yellow-unoWlS_E.png": "9219fea154db145b",
    "assets/logo-CCZgTftD.png": "2d47f59a37f8bc7e",
    "assets/logo-amiga-DHChAwb8.webp": "fdece4c190ccbfc0",
    "assets/logo-atari-BXGPY0wg.webp": "25b315d0de51663d",
    "assets/logo-c64-BEnv_eAC.webp": "45ea7ae407ae1a63",
    "assets/mega-DucNSzlZ.webp": "5c535f76f5dcbe10",
    "assets/monitor-amiga-DL6qV2nY.webp": "1c1c518d03974b19",
    "assets/monitor-atari-BUakc7Lm.webp": "ada56f426ba8f95d",
    "assets/monitor-c64-CkSN4z0W.webp": "ce4066a82c036d46",
    "assets/mos-BQ20Olal.webp": "f0ec3716b34a889a",
    "assets/plain-DzVSa2rq.webp": "cf8059b83d65dde5",
    "assets/saira-DfPuRjYV.woff": "2bf4513da16a866a",
    "assets/sofia-extra-CPvBYOru.woff": "688669189f646db5",
    "assets/sofia-semi-3X51umTX.woff": "f2006de0872ce197",
    "assets/unknown-BCvEf5HV.webp": "3c6a537fe1f7d863",
    "assets/warp-on-DbFoc_TI.png": "73cd2ec8a62bcbb6",
    "core/amiga.js": "8ae19735fc2bfccd",
    "core/amiga.wasm": "f434b6f11a96ef26",
    "core/atari.js": "2eb1a7a8b67ddf08",
    "core/atari.wasm": "d4c34704b99eeace",
    "core/c64.js": "7a681bb186d98f50",
    "core/c64.wasm": "ca3f9819b6680dd7",
    "fonts/C64_Pro_Mono-STYLE.ttf": "5b6f908e154def99",
    "index.html": "41a828360a761abf",
    "roms/aros-20260820-ext.bin": "5f078fa9be00f395",
    "roms/aros-20260820-rom.bin": "fe97599321ed9a66",
    "roms/diagrom-20.bin": "8da1cf37b74b2bf1",
    "roms/kickslopstart-00-02-72.rom": "ca6eb6274e8a93a6",
    "showcases/2048.rvm/LICENSE.txt": "e02e480fdb7e2f17",
    "showcases/2048.rvm/manifest.json": "b4c3bdfce53d3df8",
    "showcases/2048.rvm/workspace/2048.bin": "c85dc2204299b0a2",
    "showcases/2048.rvm/workspace/config.retrosh": "70df80e72e7e83d5",
    "showcases/2048.rvm/workspace/screenshot.png": "d8dfcb6c18b5161e",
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
    "showcases/elite-code-mechanics.rvm/manifest.json": "94086bafe9ebf753",
    "showcases/elite-code-mechanics.rvm/workspace/config.retrosh": "9ac6a7462b1c609b",
    "showcases/elite-code-mechanics.rvm/workspace/elite-code-mechanics.crt": "a1f7d3405bfdd7fb",
    "showcases/elite-code-mechanics.rvm/workspace/screenshot.png": "d1682c8eb5da1567",
    "showcases/gladsheim.rvm/LICENSE.txt": "161faf0e1a477346",
    "showcases/gladsheim.rvm/manifest.json": "89b5745959580eac",
    "showcases/gladsheim.rvm/workspace/config.retrosh": "2a93f63ce9bcc02d",
    "showcases/gladsheim.rvm/workspace/gladsheim.crt": "9e8d92050ca44d71",
    "showcases/gladsheim.rvm/workspace/screenshot.png": "c25346351f995e69",
    "showcases/happybird.rvm/LICENSE.txt": "3972dc9744f6499f",
    "showcases/happybird.rvm/manifest.json": "2530bc94996a310b",
    "showcases/happybird.rvm/workspace/config.retrosh": "092ed3909dac7f45",
    "showcases/happybird.rvm/workspace/happybird.bin": "49cb3bf6fece0ea2",
    "showcases/happybird.rvm/workspace/screenshot.jpg": "8a206b8ee28d7037",
    "showcases/index.json": "e817fca0a7ae11e1",
    "showcases/legendary-spear.rvm/LICENSE.txt": "2e72a2e314d0ee3f",
    "showcases/legendary-spear.rvm/manifest.json": "2ad80823ea1e4e4a",
    "showcases/legendary-spear.rvm/workspace/config.retrosh": "f4ffcec181fc36d5",
    "showcases/legendary-spear.rvm/workspace/legendary-spear.bin": "cd11f5a7f3dc0061",
    "showcases/legendary-spear.rvm/workspace/screenshot.png": "fd95dc24062cc1b5",
    "showcases/lemons.rvm/LICENSE.txt": "e57f1c320b8cf879",
    "showcases/lemons.rvm/manifest.json": "6d1cfc2241fbf6fc",
    "showcases/lemons.rvm/workspace/aros-20260820-ext.bin": "5f078fa9be00f395",
    "showcases/lemons.rvm/workspace/aros-20260820-rom.bin": "fe97599321ed9a66",
    "showcases/lemons.rvm/workspace/config.retrosh": "7ecffb8379eb043b",
    "showcases/lemons.rvm/workspace/df0.adf": "df6731bab93b792a",
    "showcases/lemons.rvm/workspace/screenshot.png": "5130427cc38c0118",
    "showcases/moonspire.rvm/manifest.json": "74bb5f8ec107e687",
    "showcases/moonspire.rvm/workspace/config.retrosh": "655326ae034b4f9c",
    "showcases/moonspire.rvm/workspace/moonspire.crt": "a4bff56e0ace3661",
    "showcases/moonspire.rvm/workspace/screenshot.png": "089752bf9fce7c5c",
    "showcases/norah.rvm/manifest.json": "776ff03d2b38f1b6",
    "showcases/norah.rvm/workspace/config.retrosh": "16769d57dc215efb",
    "showcases/norah.rvm/workspace/screenshot.png": "14fc03948ddaf2b5",
    "showcases/norah.rvm/workspace/to_norah.crt": "e0cd1ac2c3c4c4a2",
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
    "showcases/thrust.rvm/Thrust.txt": "c8803f4b500fd45f",
    "showcases/thrust.rvm/manifest.json": "5af0ef225a4e3375",
    "showcases/thrust.rvm/workspace/config.retrosh": "1f8c7dac86a4eec3",
    "showcases/thrust.rvm/workspace/screenshot.jpg": "d569d7ab3a13be40",
    "showcases/thrust.rvm/workspace/thrust.bin": "aed01f8eb6bf4b3d",
    "showcases/tiny-bubbles.rvm/LICENSE.txt": "e57f1c320b8cf879",
    "showcases/tiny-bubbles.rvm/manifest.json": "8c30e21a2c7b67c5",
    "showcases/tiny-bubbles.rvm/workspace/config.retrosh": "bd6a1a0d4e9d9de0",
    "showcases/tiny-bubbles.rvm/workspace/screenshot.png": "ff688e7b4b0303cc",
    "showcases/tiny-bubbles.rvm/workspace/tinybubbles.crt": "17e2ae820dde9b1c",
    "showcases/trap-runner.rvm/manifest.json": "364a262a34f253f7",
    "showcases/trap-runner.rvm/workspace/config.retrosh": "5eb76aca77033f72",
    "showcases/trap-runner.rvm/workspace/df0.adf": "9fb4f4e78e44377e",
    "showcases/trap-runner.rvm/workspace/screenshot.png": "56d84f3649eff868",
    "showcases/vvvvvv.rvm/manifest.json": "405ee0fb02fcc87f",
    "showcases/vvvvvv.rvm/workspace/VVVVVV.crt": "648a9739468733c6",
    "showcases/vvvvvv.rvm/workspace/config.retrosh": "88da98efdb08fa75",
    "showcases/vvvvvv.rvm/workspace/screenshot.png": "d79db18121f71314",
    "showcases/wolfling.rvm/manifest.json": "dc35bca623cab79d",
    "showcases/wolfling.rvm/workspace/config.retrosh": "3fe1d19fe57486b4",
    "showcases/wolfling.rvm/workspace/screenshot.png": "7e691ff0c939503e",
    "showcases/wolfling.rvm/workspace/wolfling14.crt": "6d374876e607b114"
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
