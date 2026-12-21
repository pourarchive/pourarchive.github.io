/* POUR ARCHIVE 서비스워커 — HTML·네비게이션은 Network-First, 나머지 정적 파일은 Cache-First.
 *
 * 앱(index.html)은 계속 업데이트되므로 캐시가 새 버전을 가리면 안 된다:
 *  - 문서/네비게이션 요청: 항상 네트워크를 먼저 시도하고, 성공하면 캐시를 갱신한 뒤 그 응답을 돌려준다.
 *    네트워크가 실패(오프라인·서버 오류)할 때만 캐시로 폴백한다.
 *  - 아이콘·매니페스트 같은 정적 파일: 캐시 우선, 없으면 네트워크에서 받아 캐시에 넣는다.
 *  - 새 워커는 install 에서 바로 대기열을 건너뛰고(skipWaiting), activate 에서 기존 페이지를
 *    즉시 제어하며(clients.claim) 이전 버전 캐시를 지운다.
 */
'use strict';

var CACHE_PREFIX = 'pour-archive-';
var LEGACY_CACHE_PREFIXES = ['brew-studio-'];   /* 브랜드 변경 전 캐시도 activate 에서 정리한다 */
var CACHE_NAME = CACHE_PREFIX + 'v43-2026-12-21';   /* 2026-12-21 v43 — 에스프레소 프리인퓨전 판정식 ON 가산(timerElapsedSec + preinfusionSec) · 로스터리 블렌딩 구성요소 수동 다중 입력(components · 최대 6행 · 비율 검증 · disclosureLevel) · 카탈로그 구성 원문 저장·백필 마이그레이션 · 구성 산지 추정 향미(노트 없을 때만) */
var CORE_ASSETS = ['./', './index.html', './manifest.webmanifest', './assets/brand/icon-192.png', './assets/brand/icon-512.png', './assets/brand/symbol-mask.png', './assets/brand/pour-mask.png', './assets/brand/archive-mask.png', './assets/home/brewing-icon.png', './db/immersion_recipes.json', './db/gear_catalog.json', './db/recommended_profiles.json',
  './assets/skins/paper-grain.svg', './assets/skins/velvet-bg.webp', './assets/skins/velvet-bg-landscape.webp', './assets/skins/neon-bg.webp', './assets/skins/neon-bg-landscape.webp',
  './assets/skins/xmas-knit-bg.webp', './assets/skins/xmas-knit-bg-landscape.webp',
  './assets/skins/xmas-snow-tl.webp', './assets/skins/xmas-snow-tr.webp', './assets/skins/xmas-frost-bl.webp', './assets/skins/xmas-frost-br.webp',
  './assets/skins/xmas-sheet-tl.webp', './assets/skins/xmas-sheet-tr.webp',
  './assets/skins/xmas-snowman.webp', './assets/skins/xmas-bean-snowman.webp', './assets/skins/xmas-holly.webp',
  './assets/skins/xmas-snowflake.svg', './assets/skins/xmas-star.svg',
  './assets/skins/amber-bg.webp', './assets/skins/amber-bg-landscape.webp', './assets/skins/doto-latin.woff2',
  './assets/skins/paper-white-bg.webp', './assets/skins/paper-white-bg-landscape.webp',
  './assets/skins/hanji-bg.webp', './assets/skins/hanji-bg-landscape.webp',
  './assets/skins/sheep-corner-tl.webp', './assets/skins/sheep-corner-tr.webp', './assets/skins/sheep-corner-bl.webp', './assets/skins/sheep-corner-br.webp',
  './assets/skins/sheep-lamb.webp', './assets/skins/sheep-cluster.webp', './assets/skins/sheep-brew.webp', './assets/skins/sheep-splash.webp', './assets/skins/sheep-meihua.webp', './assets/skins/sheep-cloud-gold.webp', './assets/skins/sheep-cloud-red.webp', './assets/skins/sheep-flower.webp'];

self.addEventListener('install', function (event) {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then(function (cache) {
      /* 하나가 실패해도 설치는 계속한다(오프라인 첫 설치 등) */
      return Promise.all(
        CORE_ASSETS.map(function (url) {
          return cache.add(new Request(url, { cache: 'reload' })).catch(function () {});
        })
      );
    })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(
        keys.map(function (key) {
          if (key !== CACHE_NAME && (key.indexOf(CACHE_PREFIX) === 0 || LEGACY_CACHE_PREFIXES.some(function (p) { return key.indexOf(p) === 0; }))) return caches.delete(key);
          return null;
        })
      );
    }).then(function () {
      return self.clients.claim();
    })
  );
});

function isNavigationRequest(request, url) {
  if (request.mode === 'navigate') return true;
  if ((request.headers.get('accept') || '').indexOf('text/html') !== -1) return true;
  return /\.html?$/.test(url.pathname);
}

/* 데이터 파일(db/*.json)은 내용이 자주 바뀐다 — 정적 자산과 같이 Cache-First로 두면 갱신이 막힌다. */
function isDataRequest(url) {
  return /\/db\//.test(url.pathname) || /\.json$/.test(url.pathname);
}

function offlineResponse() {
  return new Response('오프라인 상태입니다. 연결 후 다시 열어 주세요.', {
    status: 503,
    statusText: 'Offline',
    headers: { 'Content-Type': 'text/plain; charset=utf-8' }
  });
}

function fromCache(cache, request) {
  return cache.match(request, { ignoreSearch: true }).then(function (hit) {
    if (hit) return hit;
    return cache.match('./index.html').then(function (fallback) {
      if (fallback) return fallback;
      return cache.match('./');
    });
  });
}

/* Network-First: 새 버전이 항상 먼저 보인다. 네트워크 실패 시에만 캐시. */
function networkFirst(request) {
  return caches.open(CACHE_NAME).then(function (cache) {
    return fetch(new Request(request, { cache: 'no-store' })).then(function (response) {
      if (response && response.ok) {
        cache.put(request, response.clone()).catch(function () {});
      }
      return response;
    }).catch(function () {
      return fromCache(cache, request).then(function (hit) {
        return hit || offlineResponse();
      });
    });
  });
}

/* DB JSON(db/gear_catalog.json 등)도 Network-First — 캐시를 계속 물리면 DB를 고쳐도 앱이 옛 목록을 보여 준다.
 * 오프라인일 때만 캐시된 JSON을 쓰고, 그것도 없으면 503(앱은 직접 입력으로 넘어간다). */
function dataNetworkFirst(request) {
  return caches.open(CACHE_NAME).then(function (cache) {
    return fetch(new Request(request, { cache: 'no-store' })).then(function (response) {
      if (response && response.ok) {
        cache.put(request, response.clone()).catch(function () {});
      }
      return response;
    }).catch(function () {
      return cache.match(request, { ignoreSearch: true }).then(function (hit) {
        if (hit) return hit;
        return new Response('{"items":[]}', {
          status: 503,
          statusText: 'Offline',
          headers: { 'Content-Type': 'application/json; charset=utf-8' }
        });
      });
    });
  });
}

/* Cache-First: 아이콘·매니페스트 등 잘 바뀌지 않는 파일. */
function cacheFirst(request) {
  return caches.open(CACHE_NAME).then(function (cache) {
    return cache.match(request, { ignoreSearch: true }).then(function (hit) {
      if (hit) return hit;
      return fetch(request).then(function (response) {
        if (response && response.ok) {
          cache.put(request, response.clone()).catch(function () {});
        }
        return response;
      }).catch(function () {
        return offlineResponse();
      });
    });
  });
}

self.addEventListener('fetch', function (event) {
  var request = event.request;
  if (request.method !== 'GET') return;

  var url;
  try { url = new URL(request.url); } catch (e) { return; }
  if (url.origin !== self.location.origin) return; /* 외부 도메인은 건드리지 않는다 */

  if (isNavigationRequest(request, url)) {
    event.respondWith(networkFirst(request));
  } else if (isDataRequest(url)) {
    event.respondWith(dataNetworkFirst(request));
  } else {
    event.respondWith(cacheFirst(request));
  }
});
