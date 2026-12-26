"use strict";
var CACHE = "ajke-school-khola-v1";
var FILES = ["./", "index.html", "styles.css", "calendar.js", "app.js"];
self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(FILES); }));
});
self.addEventListener("fetch", function (e) {
  e.respondWith(caches.match(e.request).then(function (hit) { return hit || fetch(e.request); }));
});
