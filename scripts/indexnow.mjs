// Tells Bing and the other IndexNow engines (Yandex, Seznam, Naver) that the
// site's pages are new or changed, so they crawl them without waiting.
// Bing's index also feeds Copilot and ChatGPT search.
//
//   npm run indexnow            every URL in the live sitemap
//   npm run indexnow -- /pricing /blog/some-post   just these paths
//
// The key proves we own the site: IndexNow fetches /<key>.txt from it.

const key = "c29ab902a5f9f6980820a5fa0a2104c9";
const host = "www.atlantisutility.com";
const base = `https://${host}`;

const paths = process.argv.slice(2);
const urlList = paths.length
  ? paths.map((p) => new URL(p, base).href)
  : [...(await (await fetch(`${base}/sitemap.xml`)).text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host, key, keyLocation: `${base}/${key}.txt`, urlList }),
});
console.log(`IndexNow: ${res.status} ${res.statusText} for ${urlList.length} URL(s)`);
if (!res.ok) {
  console.log(await res.text());
  process.exitCode = 1;
}
