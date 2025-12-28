'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {".git/COMMIT_EDITMSG": "67caeb56fad56636e6420d3123269a7f",
".git/config": "8a863e1e1524baacf599616c9fb60242",
".git/description": "a0a7c3fff21f2aea3cfa1d0316dd816c",
".git/HEAD": "cf7dd3ce51958c5f13fece957cc417fb",
".git/hooks/applypatch-msg.sample": "ce562e08d8098926a3862fc6e7905199",
".git/hooks/commit-msg.sample": "579a3c1e12a1e74a98169175fb913012",
".git/hooks/fsmonitor-watchman.sample": "a0b2633a2c8e97501610bd3f73da66fc",
".git/hooks/post-update.sample": "2b7ea5cee3c49ff53d41e00785eb974c",
".git/hooks/pre-applypatch.sample": "054f9ffb8bfe04a599751cc757226dda",
".git/hooks/pre-commit.sample": "5029bfab85b1c39281aa9697379ea444",
".git/hooks/pre-merge-commit.sample": "39cb268e2a85d436b9eb6f47614c3cbc",
".git/hooks/pre-push.sample": "2c642152299a94e05ea26eae11993b13",
".git/hooks/pre-rebase.sample": "56e45f2bcbc8226d2b4200f7c46371bf",
".git/hooks/pre-receive.sample": "2ad18ec82c20af7b5926ed9cea6aeedd",
".git/hooks/prepare-commit-msg.sample": "2b5c047bdb474555e1787db32b2d2fc5",
".git/hooks/push-to-checkout.sample": "c7ab00c7784efeadad3ae9b228d4b4db",
".git/hooks/sendemail-validate.sample": "4d67df3a8d5c98cb8565c07e42be0b04",
".git/hooks/update.sample": "647ae13c682f7827c22f5fc08a03674e",
".git/index": "2e305d77dff1fd8051dd088e838135aa",
".git/info/exclude": "036208b4a1ab4a235d75c181e685e5a3",
".git/logs/HEAD": "5ca84fd4a57d89ea90f10619d3cd926f",
".git/logs/refs/heads/main": "5ca84fd4a57d89ea90f10619d3cd926f",
".git/logs/refs/remotes/origin/main": "85b65a5eb36188dd8d4aaca77abb0290",
".git/objects/08/27c17254fd3959af211aaf91a82d3b9a804c2f": "360dc8df65dabbf4e7f858711c46cc09",
".git/objects/08/d14df2c43263eb8d19d577432bc8e2944d2c21": "27922920123ddadd7b3cea3c8c9b1e10",
".git/objects/0a/6f8f6e05447e87aece6899b51905fae55582d1": "ec90addf2b751343ddc3e945c9595013",
".git/objects/0a/7281e3aeddf14c06729305c4908df080b35339": "6e79faf8b4e796bbcb6b38914a95d09a",
".git/objects/11/ac02405971b695e09030f774c0f11ed14ff3aa": "2daccc7b107bed1cbbf6ca1ed8785662",
".git/objects/36/4e01f7a200233e77de4c4ed79ab9ec95ccbdc7": "2d01ffea782d28d6ff2a0e16cff59ea0",
".git/objects/37/b8cf00f15416ac971a10c435ab1229cc231566": "51af0534ff9bd876a707217ce183470b",
".git/objects/3a/8cda5335b4b2a108123194b84df133bac91b23": "1636ee51263ed072c69e4e3b8d14f339",
".git/objects/3a/bf18c41c58c933308c244a875bf383856e103e": "30790d31a35e3622fd7b3849c9bf1894",
".git/objects/44/7f49a311daea802b4122dae4f62c53500bec14": "842c41bcd99e75a3f31a7f3e54100d90",
".git/objects/46/7dcc7a3f6a90a164e41ea573ed636eaf2f0115": "88e8b1b2a98fb462d40980301264f03a",
".git/objects/48/69ad17618249235121e5d489edc805ffc9b713": "23954feab98132c7d3558345e809f1a1",
".git/objects/50/be23ea3b89214a01a4f818b09301652d006407": "a17f05d7798aa4da012bb11b2b7b5c29",
".git/objects/51/03e757c71f2abfd2269054a790f775ec61ffa4": "d437b77e41df8fcc0c0e99f143adc093",
".git/objects/53/2111c8d3b92d54bb35b1738e20f8596c38e935": "f7eee6b8d6bccf0ee66d1a058cf6591d",
".git/objects/54/755c312a4e5be4e450de9008f4e9ade15d0848": "93b7f28d06ee8f7dd92152f78d5c6d20",
".git/objects/55/7a30986761e39858abf5c9cab5a01f46a88f13": "2e0a78547434520849e6aef9856edb24",
".git/objects/56/e9cefb04ab800356bcb6b33013a978da79f41c": "dfda517aaa3aed751411fa1e589c878f",
".git/objects/58/6f0b609475967a874beec063dff2884036aa0a": "ed9a4a2911d0d5cd24d22ac2841dfdbc",
".git/objects/68/43fddc6aef172d5576ecce56160b1c73bc0f85": "2a91c358adf65703ab820ee54e7aff37",
".git/objects/6f/7661bc79baa113f478e9a717e0c4959a3f3d27": "985be3a6935e9d31febd5205a9e04c4e",
".git/objects/73/2188ce99acd4abc1ecd034f44d96d2da266fee": "005ea5210694d5d13b46597fdfb7000f",
".git/objects/7c/3463b788d022128d17b29072564326f1fd8819": "37fee507a59e935fc85169a822943ba2",
".git/objects/85/63aed2175379d2e75ec05ec0373a302730b6ad": "997f96db42b2dde7c208b10d023a5a8e",
".git/objects/88/b516150102c37ffc0a8ee7177febc77acef077": "4321ebb9c7217323458ca5494bdcf481",
".git/objects/88/cfd48dff1169879ba46840804b412fe02fefd6": "e42aaae6a4cbfbc9f6326f1fa9e3380c",
".git/objects/8a/aa46ac1ae21512746f852a42ba87e4165dfdd1": "1d8820d345e38b30de033aa4b5a23e7b",
".git/objects/8e/21753cdb204192a414b235db41da6a8446c8b4": "1e467e19cabb5d3d38b8fe200c37479e",
".git/objects/91/dc66be539fcff065f2c6c5cdc1d51a10c34550": "d87b4edd704c633142649bf818f11d87",
".git/objects/93/b363f37b4951e6c5b9e1932ed169c9928b1e90": "c8d74fb3083c0dc39be8cff78a1d4dd5",
".git/objects/9e/3d9a2e785fa736ee6c98b4ec941e67a591fb8b": "89286702441fee5d6e0f0d004a9ed307",
".git/objects/a3/5da3b84bceab90c515562e2dbe9b0d0f60209e": "82b67e682a777ce33b3af8484191d828",
".git/objects/a5/d90a9757f091bdd8238d89c622210fc9d473fd": "95fa40cba2ee33575fdb55c0da9c1efe",
".git/objects/a7/3f4b23dde68ce5a05ce4c658ccd690c7f707ec": "ee275830276a88bac752feff80ed6470",
".git/objects/ac/68f5d137c4b2e68ee1992e09301562bb0d7936": "0afd43b8579f9c4f699f8a3580a55bc6",
".git/objects/ad/ced61befd6b9d30829511317b07b72e66918a1": "37e7fcca73f0b6930673b256fac467ae",
".git/objects/b7/49bfef07473333cf1dd31e9eed89862a5d52aa": "36b4020dca303986cad10924774fb5dc",
".git/objects/b9/2a0d854da9a8f73216c4a0ef07a0f0a44e4373": "f62d1eb7f51165e2a6d2ef1921f976f3",
".git/objects/b9/3e39bd49dfaf9e225bb598cd9644f833badd9a": "666b0d595ebbcc37f0c7b61220c18864",
".git/objects/bd/8325941064f71f2677f1f893480ef70f602e42": "3f33694f44d602680561f30bf42ffc25",
".git/objects/bd/a75a971a1741416e41f11502435430fc90a358": "54459cf4222a65c9db85737128270459",
".git/objects/c8/3af99da428c63c1f82efdcd11c8d5297bddb04": "144ef6d9a8ff9a753d6e3b9573d5242f",
".git/objects/d4/3532a2348cc9c26053ddb5802f0e5d4b8abc05": "3dad9b209346b1723bb2cc68e7e42a44",
".git/objects/d6/9c56691fbdb0b7efa65097c7cc1edac12a6d3e": "868ce37a3a78b0606713733248a2f579",
".git/objects/d9/5b1d3499b3b3d3989fa2a461151ba2abd92a07": "a072a09ac2efe43c8d49b7356317e52e",
".git/objects/df/f2b6d445529234f071fcca4644a064644af6aa": "62d358ad7d1b89eca28eb479aa4ab5b1",
".git/objects/e0/ae82128acb53e6b0d13013ade29f4c9b9a60bd": "c22a5777d0f4c4887d0eb91cda6ebe0d",
".git/objects/e2/d3a7318435db091c3e4fd29600968b77e2a873": "9c1bc201f055e0d21d193b7af3212276",
".git/objects/eb/9b4d76e525556d5d89141648c724331630325d": "37c0954235cbe27c4d93e74fe9a578ef",
".git/objects/f3/3e0726c3581f96c51f862cf61120af36599a32": "afcaefd94c5f13d3da610e0defa27e50",
".git/objects/f6/cc99c26bffe073202487c011ed26579a1e14d8": "593b4fdc21da0645420e551d1fc72e60",
".git/objects/f6/e6c75d6f1151eeb165a90f04b4d99effa41e83": "95ea83d65d44e4c524c6d51286406ac8",
".git/objects/fb/f28319a531eb8c2616c043aa3e862ee95bbb4b": "cf604d5dc897a67b59bf33c2ae89952e",
".git/objects/fd/05cfbc927a4fedcbe4d6d4b62e2c1ed8918f26": "5675c69555d005a1a244cc8ba90a402c",
".git/objects/fd/16f54b54442c87de715550453f286f3b49ec99": "be06c0c837fb92c0a93a8b9aff6abeff",
".git/refs/heads/main": "33938f2340520b61bf5d2b32bbaa5ee0",
".git/refs/remotes/origin/main": "33938f2340520b61bf5d2b32bbaa5ee0",
"assets/AssetManifest.bin": "b7a7d4fb98a4afda20e141689e382783",
"assets/AssetManifest.bin.json": "998d5157d1851e58e8083a41f38a801c",
"assets/assets/images/bolumsonu.png": "b5263ef74c73e396c29db560e2b94140",
"assets/assets/images/final.png": "1862f26255e0dab6e45c82ad9d457bcb",
"assets/assets/images/iconpro.png": "d0c906f5106ba9b5c0076ced5cfa230f",
"assets/assets/images/map_bg.png": "2048aad7da699488e5218fcd37e7399f",
"assets/assets/images/profesor.png": "d0c906f5106ba9b5c0076ced5cfa230f",
"assets/assets/sounds/correct.mp3": "c88f456aa6ff2d762b32887a2ad0aad1",
"assets/assets/sounds/space_bg.mp3": "4b8e8f38f6765c31560a7c93c6001691",
"assets/assets/sounds/wrong.mp3": "3bdf36a7cfa09249c310fe952949c936",
"assets/FontManifest.json": "7b2a36307916a9721811788013e65289",
"assets/fonts/MaterialIcons-Regular.otf": "9befcfc6dff46eac713281ef8c18d5e2",
"assets/NOTICES": "dd4d0d1618e1d67df46d2e110b4f3e5e",
"assets/shaders/ink_sparkle.frag": "ecc85a2e95f5e9f53123dcaf8cb9b6ce",
"assets/shaders/stretch_effect.frag": "40d68efbbf360632f614c731219e95f0",
"canvaskit/canvaskit.js": "8331fe38e66b3a898c4f37648aaf7ee2",
"canvaskit/canvaskit.js.symbols": "a3c9f77715b642d0437d9c275caba91e",
"canvaskit/canvaskit.wasm": "9b6a7830bf26959b200594729d73538e",
"canvaskit/chromium/canvaskit.js": "a80c765aaa8af8645c9fb1aae53f9abf",
"canvaskit/chromium/canvaskit.js.symbols": "e2d09f0e434bc118bf67dae526737d07",
"canvaskit/chromium/canvaskit.wasm": "a726e3f75a84fcdf495a15817c63a35d",
"canvaskit/skwasm.js": "8060d46e9a4901ca9991edd3a26be4f0",
"canvaskit/skwasm.js.symbols": "3a4aadf4e8141f284bd524976b1d6bdc",
"canvaskit/skwasm.wasm": "7e5f3afdd3b0747a1fd4517cea239898",
"canvaskit/skwasm_heavy.js": "740d43a6b8240ef9e23eed8c48840da4",
"canvaskit/skwasm_heavy.js.symbols": "0755b4fb399918388d71b59ad390b055",
"canvaskit/skwasm_heavy.wasm": "b0be7910760d205ea4e011458df6ee01",
"favicon.png": "5dcef449791fa27946b3d35ad8803796",
"flutter.js": "24bc71911b75b5f8135c949e27a2984e",
"flutter_bootstrap.js": "656c9711531df1acbda1fb0f7d95a06a",
"icons/Icon-192.png": "ac9a721a12bbc803b44f645561ecb1e1",
"icons/Icon-512.png": "96e752610906ba2a93c65f8abe1645f1",
"icons/Icon-maskable-192.png": "c457ef57daa1d16f64b27b786ec2ea3c",
"icons/Icon-maskable-512.png": "301a7604d45b3e739efc881eb04896ea",
"index.html": "3e81eee0505038de42560f5d20aed2bc",
"/": "3e81eee0505038de42560f5d20aed2bc",
"main.dart.js": "87553b98e934837c2e1db86d00042a8c",
"manifest.json": "b689b7c526621eb058032b5e0c5174ba",
"version.json": "9148924d01d3b18e4bc94a70d50ed205"};
// The application shell files that are downloaded before a service worker can
// start.
const CORE = ["main.dart.js",
"index.html",
"flutter_bootstrap.js",
"assets/AssetManifest.bin.json",
"assets/FontManifest.json"];

// During install, the TEMP cache is populated with the application shell files.
self.addEventListener("install", (event) => {
  self.skipWaiting();
  return event.waitUntil(
    caches.open(TEMP).then((cache) => {
      return cache.addAll(
        CORE.map((value) => new Request(value, {'cache': 'reload'})));
    })
  );
});
// During activate, the cache is populated with the temp files downloaded in
// install. If this service worker is upgrading from one with a saved
// MANIFEST, then use this to retain unchanged resource files.
self.addEventListener("activate", function(event) {
  return event.waitUntil(async function() {
    try {
      var contentCache = await caches.open(CACHE_NAME);
      var tempCache = await caches.open(TEMP);
      var manifestCache = await caches.open(MANIFEST);
      var manifest = await manifestCache.match('manifest');
      // When there is no prior manifest, clear the entire cache.
      if (!manifest) {
        await caches.delete(CACHE_NAME);
        contentCache = await caches.open(CACHE_NAME);
        for (var request of await tempCache.keys()) {
          var response = await tempCache.match(request);
          await contentCache.put(request, response);
        }
        await caches.delete(TEMP);
        // Save the manifest to make future upgrades efficient.
        await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
        // Claim client to enable caching on first launch
        self.clients.claim();
        return;
      }
      var oldManifest = await manifest.json();
      var origin = self.location.origin;
      for (var request of await contentCache.keys()) {
        var key = request.url.substring(origin.length + 1);
        if (key == "") {
          key = "/";
        }
        // If a resource from the old manifest is not in the new cache, or if
        // the MD5 sum has changed, delete it. Otherwise the resource is left
        // in the cache and can be reused by the new service worker.
        if (!RESOURCES[key] || RESOURCES[key] != oldManifest[key]) {
          await contentCache.delete(request);
        }
      }
      // Populate the cache with the app shell TEMP files, potentially overwriting
      // cache files preserved above.
      for (var request of await tempCache.keys()) {
        var response = await tempCache.match(request);
        await contentCache.put(request, response);
      }
      await caches.delete(TEMP);
      // Save the manifest to make future upgrades efficient.
      await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
      // Claim client to enable caching on first launch
      self.clients.claim();
      return;
    } catch (err) {
      // On an unhandled exception the state of the cache cannot be guaranteed.
      console.error('Failed to upgrade service worker: ' + err);
      await caches.delete(CACHE_NAME);
      await caches.delete(TEMP);
      await caches.delete(MANIFEST);
    }
  }());
});
// The fetch handler redirects requests for RESOURCE files to the service
// worker cache.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== 'GET') {
    return;
  }
  var origin = self.location.origin;
  var key = event.request.url.substring(origin.length + 1);
  // Redirect URLs to the index.html
  if (key.indexOf('?v=') != -1) {
    key = key.split('?v=')[0];
  }
  if (event.request.url == origin || event.request.url.startsWith(origin + '/#') || key == '') {
    key = '/';
  }
  // If the URL is not the RESOURCE list then return to signal that the
  // browser should take over.
  if (!RESOURCES[key]) {
    return;
  }
  // If the URL is the index.html, perform an online-first request.
  if (key == '/') {
    return onlineFirst(event);
  }
  event.respondWith(caches.open(CACHE_NAME)
    .then((cache) =>  {
      return cache.match(event.request).then((response) => {
        // Either respond with the cached resource, or perform a fetch and
        // lazily populate the cache only if the resource was successfully fetched.
        return response || fetch(event.request).then((response) => {
          if (response && Boolean(response.ok)) {
            cache.put(event.request, response.clone());
          }
          return response;
        });
      })
    })
  );
});
self.addEventListener('message', (event) => {
  // SkipWaiting can be used to immediately activate a waiting service worker.
  // This will also require a page refresh triggered by the main worker.
  if (event.data === 'skipWaiting') {
    self.skipWaiting();
    return;
  }
  if (event.data === 'downloadOffline') {
    downloadOffline();
    return;
  }
});
// Download offline will check the RESOURCES for all files not in the cache
// and populate them.
async function downloadOffline() {
  var resources = [];
  var contentCache = await caches.open(CACHE_NAME);
  var currentContent = {};
  for (var request of await contentCache.keys()) {
    var key = request.url.substring(origin.length + 1);
    if (key == "") {
      key = "/";
    }
    currentContent[key] = true;
  }
  for (var resourceKey of Object.keys(RESOURCES)) {
    if (!currentContent[resourceKey]) {
      resources.push(resourceKey);
    }
  }
  return contentCache.addAll(resources);
}
// Attempt to download the resource online before falling back to
// the offline cache.
function onlineFirst(event) {
  return event.respondWith(
    fetch(event.request).then((response) => {
      return caches.open(CACHE_NAME).then((cache) => {
        cache.put(event.request, response.clone());
        return response;
      });
    }).catch((error) => {
      return caches.open(CACHE_NAME).then((cache) => {
        return cache.match(event.request).then((response) => {
          if (response != null) {
            return response;
          }
          throw error;
        });
      });
    })
  );
}
