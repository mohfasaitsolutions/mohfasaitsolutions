/* Tells Bing, Yandex and other IndexNow engines about new or changed pages.
   Google does not use IndexNow: use Search Console for Google.

   Run after a deploy is live:
     node scripts/indexnow.mjs                 every URL in the live sitemap
     node scripts/indexnow.mjs /blog/a /blog/b just these paths

   The key is public by design: it lives at /feccc7e9845932b57c48cd0b0f91cebc.txt so the engines can
   check the request comes from this site. */
const HOST = 'mohfasaitsolutions.com';
const KEY = 'feccc7e9845932b57c48cd0b0f91cebc';
const SITE = `https://${HOST}`;

const args = process.argv.slice(2);
let urls;
if (args.length) {
  urls = args.map((a) => (a.startsWith('http') ? a : `${SITE}${a.startsWith('/') ? a : `/${a}`}`));
} else {
  const xml = await (await fetch(`${SITE}/sitemap.xml`)).text();
  urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
}

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList: urls }),
});
console.log(`IndexNow: ${res.status} ${res.statusText} for ${urls.length} URL(s)`);
if (res.status >= 400) process.exit(1);
