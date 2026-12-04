// Tells Bing (and the search engines that share its IndexNow feed) that pages changed.
// Run after a deploy: node scripts/indexnow.mjs
// The key is public by design: it proves the request comes from whoever can publish /<key>.txt.

const host = "murmurapps.com";
const key = "924023212ac253e05eecbdaf41e89903";
const sitemap = await (await fetch(`https://${host}/sitemap.xml`)).text();
const urlList = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host, key, keyLocation: `https://${host}/${key}.txt`, urlList }),
});
console.log(res.status, res.ok ? `sent ${urlList.length} URLs` : await res.text());
