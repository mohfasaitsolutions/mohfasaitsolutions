# Leads and Google setup

Everything here is free. Use the company Gmail account (mohfasaitsolutions@gmail.com) for all of it.

## 1. Check the lead email

1. Submit the form on the website with your own details.
2. Look for the email in mohfasaitsolutions@gmail.com, including the spam folder.
3. If it does not arrive, the current Web3Forms key belongs to another address. Create a key at https://web3forms.com using the company email, then set it in Vercel as `NEXT_PUBLIC_WEB3FORMS_KEY`.

The free plan covers 250 submissions a month.

## 2. Save leads in a Google Sheet

1. Create a new sheet at https://sheets.new and name it "Website leads".
2. Open **Extensions > Apps Script**, delete what is there, and paste in all of `google-sheet-leads.gs`.
3. Change `CHANGE-ME` to a long random password. Keep it for step 6.
4. Click **Deploy > New deployment**, choose type **Web app**, then set:
   - Execute as: **Me**
   - Who has access: **Anyone**
5. Click **Deploy**, allow the permissions, and copy the **Web app URL**. It ends in `/exec`.
6. In Vercel, open the project's **Settings > Environment Variables** and add:
   - `GOOGLE_SHEETS_WEBHOOK_URL`: the URL from step 5
   - `GOOGLE_SHEETS_SECRET`: the password from step 3
7. Redeploy the website, then submit a test lead. A new row should appear in the "Leads" tab.

"Anyone" lets the website reach the script. Requests without the password are refused. If you edit the script later, use **Deploy > Manage deployments > Edit > New version**, so the URL stays the same.

## 3. Google Search Console

1. Go to https://search.google.com/search-console and add `https://mohfasaitsolutions.com` as a **URL prefix** property.
2. Choose the **HTML tag** method and copy only the code inside `content="..."`.
3. Add it in Vercel as `GOOGLE_SITE_VERIFICATION`, redeploy, then click **Verify**.
4. Open **Sitemaps** and submit `sitemap.xml`.
5. Use **URL inspection > Request indexing** for the homepage and your most important service pages.

Do the same at https://www.bing.com/webmasters. It can import the site from Search Console.

## 4. Google Business Profile

Create or claim the profile at https://business.google.com with the same name, phone number and address as the website. Ask real clients, starting with Money Box, to leave a review. Do not buy or write reviews yourself, because Google removes them and can suspend the profile.
