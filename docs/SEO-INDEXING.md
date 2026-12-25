# Getting new pages indexed

The site already does most of the work: every post in `src/content/posts.js`
appears in `/sitemap.xml`, `/feed.xml`, `/llms.txt`, the blog index, the home
page, related posts and its service page as soon as it is deployed. Google
finds new pages on its own within days to a few weeks. The steps below make
it faster.

## After every new or substantially updated post

1. Wait for the Vercel deploy, then open the post URL and check it loads.
2. **Google Search Console** → URL Inspection → paste the full URL →
   **Request indexing** (only if it says "URL is not on Google").
   Limit: roughly 10–12 requests a day. Do not repeat requests for the same URL.
3. **Bing and other IndexNow engines**: run
   `node scripts/indexnow.mjs /blog/<slug>` (or with no arguments to send
   every URL in the live sitemap). Bing's index also feeds ChatGPT search.
4. Share the post on LinkedIn and Instagram.

There is no need to resubmit the sitemap: it is already registered and Google
re-reads it.

## A week later

- URL Inspection should say **URL is on Google**.
- Search Console → Pages: "Discovered – currently not indexed" usually means
  wait and add internal links; "Crawled – currently not indexed" usually means
  the page needs stronger content.

## Updating an old post

Add `updated: 'YYYY-MM-DD'` to the post only for real content changes, then
request indexing again. Do not change dates for typo fixes.

## URLs added on 21 and 25 December 2026

```
https://mohfasaitsolutions.com/blog/restaurant-online-ordering-system-india
https://mohfasaitsolutions.com/blog/coaching-institute-app-bhopal
https://mohfasaitsolutions.com/blog/clinic-management-software-india
https://mohfasaitsolutions.com/blog/nextjs-vs-wordpress-business-website
https://mohfasaitsolutions.com/blog/ai-voice-agent-for-business
https://mohfasaitsolutions.com/blog/software-maintenance-contract-what-to-include
https://mohfasaitsolutions.com/blog/flutter-vs-react-native
https://mohfasaitsolutions.com/blog/shopify-vs-custom-ecommerce-website
https://mohfasaitsolutions.com/blog/website-redesign-without-losing-seo
https://mohfasaitsolutions.com/blog/reduce-aws-cloud-costs
https://mohfasaitsolutions.com/blog/real-estate-crm-dubai
https://mohfasaitsolutions.com/blog/ai-automation-for-small-business-uk
```
