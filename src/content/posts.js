/* Blog articles. Add a post by adding an entry: the index, sitemap, metadata
   and structured data pick it up. Newest first. */
export const POSTS = [
  {
    slug: 'whatsapp-ai-chatbot-for-business',
    location: 'india',
    title: 'WhatsApp AI Chatbot for Business: How It Works and What It Costs to Run',
    description:
      'How a WhatsApp AI chatbot for business works on the WhatsApp Business Platform: setup, Meta message charges, AI costs, rules on opt-in, and where a person should take over.',
    date: '2026-12-18',
    service: 'ai-automation',
    intro:
      'In India and the UAE, customers would rather message a business on WhatsApp than fill in a form. An AI assistant on WhatsApp can answer at any hour, but it needs the right setup, clear limits and an honest view of the running cost.',
    faqs: [
      { q: 'Can I use my normal WhatsApp Business app for an AI chatbot?', a: 'No. Automation runs on the WhatsApp Business Platform, which uses the API. The number you connect generally cannot be used in the ordinary WhatsApp or WhatsApp Business app at the same time.' },
      { q: 'Does Meta allow AI chatbots on WhatsApp?', a: 'Meta allows businesses to use AI to serve their own customers, such as answering questions, taking orders or booking appointments. Its rules exclude general-purpose AI assistants offered as a product in their own right. Check the current WhatsApp Business policy before launch.' },
      { q: 'How quickly can a WhatsApp bot go live?', a: 'A narrow bot that answers common questions and passes leads to your team can be ready fairly quickly. Meta business verification, template approval and integration with your systems usually decide the timeline.' },
    ],
    sections: [
      { h: 'The pieces involved', p: ['A business WhatsApp chatbot runs on the WhatsApp Business Platform, the API version of WhatsApp. You connect a phone number to it, either directly through Meta or through a provider, and verify your business with Meta.', 'Behind the number sits your software: it receives each message, decides what to do, asks an AI model for help where useful, and replies. It can also look things up in your CRM, booking system or order database.'] },
      { h: 'What it should do first', list: ['Answer the questions your team gets every day: prices, timings, location, documents needed.', 'Collect the details of a new enquiry and pass it to the right person.', 'Give order, booking or appointment status from your own system.', 'Send reminders and confirmations the customer has agreed to receive.'] },
      { h: 'Where a person must take over', p: ['Complaints, refunds, unusual requests and anything the bot is unsure about should go to a person, with the conversation so far attached. Tell customers how to reach a human, and make sure someone actually replies during working hours.'] },
      { h: 'The running cost has two parts', p: ['First, Meta charges for certain messages. Marketing, utility and authentication template messages are charged at rates that depend on the category and the customer\'s country. Replies inside the customer service window, which opens when the customer messages you, are generally free. Meta changes these rules from time to time, so check its current pricing page.', 'Second, the AI model is charged by usage. Short answers cost little; long conversations with many lookups cost more. Measure the cost per resolved conversation during a pilot before rolling it out.'] },
      { h: 'Rules worth knowing before launch', list: ['Customers must opt in before you send them messages they did not ask for.', 'Messages you start, outside the service window, must use templates that Meta approves.', 'Spammy or misleading messages lower your quality rating and can limit your number.', 'Store chat data with the same care as any other personal data.'] },
      { h: 'A sensible way to start', p: ['Pick one job, such as answering pre-sales questions, and run the bot on it for a few weeks. Read real conversations every week, correct its knowledge, and only then add more jobs. A bot that does one thing reliably earns more trust than one that tries to do everything.'] },
    ],
  },
  {
    slug: 'ecommerce-website-development-uae',
    location: 'dubai',
    title: 'E-commerce Website for the UAE: Payments, VAT and Delivery',
    description:
      'What to plan for when building an e-commerce website in Dubai and the UAE: trade licence, payment gateways, buy now pay later, VAT-inclusive pricing, Arabic, delivery and cash on delivery.',
    date: '2026-12-18',
    service: 'ecommerce-development',
    intro:
      'Selling online in the UAE looks like selling online anywhere, until you reach payments, VAT, addresses and delivery. These are the decisions that shape a UAE store, best made before design starts.',
    faqs: [
      { q: 'Which payment gateway is best for a UAE online store?', a: 'It depends on your licence, business type, bank and the cards your customers use. Common options include Network International, Telr, PayTabs, Checkout.com and Stripe. Check eligibility and settlement terms with each before you commit.' },
      { q: 'Should UAE prices include VAT?', a: 'Prices shown to consumers in the UAE should generally include the 5% VAT. Your tax adviser can confirm how this applies to your business and invoices.' },
      { q: 'Do I need Arabic on my UAE e-commerce site?', a: 'It is not always required, but it widens your audience and builds trust with Arabic-speaking customers. If you plan to add it, build the store with right-to-left support from the start.' },
    ],
    sections: [
      { h: 'Start with the licence', p: ['Before a gateway will accept you, you need a trade licence that covers online selling, from a mainland authority or a free zone. The licence affects which gateways you can use, whether you can sell to customers across the UAE, and how you import stock. Settle it with your business setup adviser first.'] },
      { h: 'Payments customers expect', p: ['Card payments through a local or international gateway are the base. Apple Pay and Google Pay matter on mobile. Buy now, pay later services such as Tabby and Tamara are widely used in the region and can lift conversion on higher-value baskets.', 'Cash on delivery is still common. It brings in buyers who do not trust a new store yet, but raises the cost of failed deliveries, so many stores limit it by order value or area.'] },
      { h: 'VAT and invoices', p: ['The UAE standard VAT rate is 5%. Show consumer prices with VAT included, issue proper tax invoices, and keep records that match your returns. The UAE is also introducing electronic invoicing in phases, so choose order and invoice software that can produce structured invoice data. Ask your tax adviser which dates apply to you.'] },
      { h: 'Addresses and delivery', p: ['Many UAE addresses are described by building, area and landmark rather than a street number. Let customers drop a pin on a map, ask for a mobile number, and confirm details on WhatsApp before dispatch. Offer delivery slots if you can: same-day and next-day delivery are normal expectations in Dubai.'] },
      { h: 'English and Arabic', p: ['A bilingual store needs both languages in the product data, not only in the menus. Plan Arabic product names, descriptions and search terms, and test the right-to-left layout on phones.'] },
      { h: 'A short pre-launch checklist', list: ['Gateway approved and tested with real cards, including refunds.', 'Prices in AED with VAT included.', 'Delivery fees shown before checkout.', 'Cash on delivery rules decided.', 'Returns policy written in plain language.', 'Order confirmations on email and WhatsApp.'] },
    ],
  },
  {
    slug: 'hire-dedicated-developers-from-india',
    location: 'uk',
    title: 'Hiring Dedicated Developers from India: A Guide for UK and US Startups',
    description:
      'How UK and US startups can hire dedicated developers from India: choosing between a dedicated team and a fixed project, contracts, code ownership, overlap hours and a safe trial.',
    date: '2026-12-18',
    service: 'custom-software-development',
    intro:
      'Many UK and US startups build with a team in India. It works well when it is set up as an extension of your own team, and badly when it is treated as a black box. This is how to set it up well.',
    faqs: [
      { q: 'What is the difference between a dedicated team and outsourcing a project?', a: 'With a dedicated team you direct the work, set priorities and pay for the people\'s time. With a project, the supplier delivers an agreed scope, often at a fixed price. Dedicated teams suit products that change often; projects suit clear, bounded work.' },
      { q: 'How do I make sure we own the code?', a: 'Put an assignment of intellectual property to your company in the contract, and keep the repository and cloud accounts in your company\'s name from the first day.' },
      { q: 'How many hours overlap do we get?', a: 'With the UK, India shares several hours of the working day. With the US East Coast, plan for a fixed overlap window, usually your morning and the team\'s evening.' },
    ],
    sections: [
      { h: 'Dedicated team or fixed project?', p: ['A fixed project suits a defined piece of work: a first version, an integration, a rebuild. A dedicated team suits a product that keeps evolving, where you want the same people learning your codebase month after month.', 'Many startups begin with a fixed first version, then keep the people who built it as a dedicated team.'] },
      { h: 'Meet the actual developers', p: ['Interview the people who will write your code, not only the account manager. Ask them to talk through something they built recently and a mistake they learned from. Ask who replaces them if they leave.'] },
      { h: 'Make them part of your team', list: ['Give them access to your repository, tickets and team chat, not a separate channel.', 'Include them in planning and demos.', 'Review their code the same way you review your own team\'s.', 'Share the reason behind features, not only the specification.'] },
      { h: 'Get the paperwork right', p: ['The contract should cover intellectual property assignment, confidentiality, data protection, payment terms, notice periods and handover on exit. UK companies handling personal data need a data processing agreement as well. Your own lawyer should review it.'] },
      { h: 'Plan the time difference', p: ['India is 4.5 to 5.5 hours ahead of London and 9.5 to 10.5 hours ahead of New York. With the UK, the overlap is comfortable. With the US, fix a daily overlap window and ask for a written update at the end of each Indian working day, so your morning starts with progress rather than questions.'] },
      { h: 'Start with a paid trial', p: ['Two to four weeks on real, bounded work tells you how the team communicates, estimates and handles unclear requirements. Judge them on how they raise problems as much as on the code.'] },
    ],
  },
  {
    slug: 'erp-for-small-manufacturers-india',
    location: 'india',
    title: 'ERP for Small Manufacturers in India: When Tally Is Not Enough',
    description:
      'Signs a small manufacturer in India has outgrown Tally and spreadsheets, what an ERP should cover on the shop floor, GST e-invoicing and e-way bills, and how to keep Tally for accounts.',
    date: '2026-12-18',
    service: 'erp-development',
    intro:
      'Tally is excellent accounting software, and many manufacturers run on it for years. Problems start when production, stock and orders live in spreadsheets around it. Here is how to tell when you need more, and what to add.',
    faqs: [
      { q: 'Do I have to stop using Tally if I get an ERP?', a: 'No. Many manufacturers keep Tally for accounting and connect the ERP to it, so production, stock and orders are handled in the ERP and financial entries flow to Tally.' },
      { q: 'Should I buy a ready-made ERP or build one?', a: 'If your process matches a standard manufacturing ERP, buying is usually faster. Custom makes sense when your costing, job work or approval rules are unusual, or when per-user licence costs become high.' },
      { q: 'Can an ERP handle GST e-invoicing and e-way bills?', a: 'Yes. A good ERP can generate e-invoices and e-way bills through the government systems, or pass the data to Tally if that is where you generate them today.' },
    ],
    sections: [
      { h: 'Signs you have outgrown your current setup', list: ['Nobody knows the real stock of raw material without walking to the store.', 'Production plans live in one person\'s spreadsheet.', 'You find out a material is short after the job has started.', 'Costing a product takes a day of collecting numbers.', 'Job work sent to other units is tracked on paper.'] },
      { h: 'What an ERP should cover for a manufacturer', p: ['At its core: bills of materials, work orders, raw material issue and return, work in progress, finished goods, and dispatch. Add purchase planning, quality checks and batch or lot tracking if your products need them.', 'The test is simple: from a customer order, can you see what needs to be made, what material it needs, whether you have it, and when it will ship?'] },
      { h: 'GST details that matter', p: ['The system has to apply the right GST, HSN codes and place of supply. Businesses above the turnover limit must issue e-invoices with an IRN from the invoice registration portal, and goods movements above the threshold need e-way bills. If you send material for job work, the records should support your job work returns.'] },
      { h: 'Keep Tally, connect it', p: ['You do not have to move your accounts. A common setup keeps Tally for the books and connects the ERP to it, so sales, purchases and stock values arrive in Tally without double entry. How the connection works depends on your Tally version and hosting, so check that first.'] },
      { h: 'Built for the shop floor', p: ['Supervisors will use the ERP on a tablet or phone, often with gloves, noise and a weak signal. Large buttons, few fields, barcode scanning and Hindi labels make the difference between data that is entered and data that is skipped.'] },
      { h: 'Roll it out in stages', p: ['Start with stock and purchase, because accurate stock is what everything else depends on. Then add production, then costing. Each stage should be working and trusted before the next one starts.'] },
    ],
  },
  {
    slug: 'mobile-app-development-bhopal',
    location: 'bhopal',
    title: 'Mobile App Development in Bhopal: What to Ask Before You Hire',
    description:
      'Questions for businesses in Bhopal hiring a mobile app developer: Android and iPhone, Flutter or native, the admin panel, store accounts in your name, maintenance and source code.',
    date: '2026-12-18',
    service: 'mobile-app-development',
    intro:
      'An app is a bigger commitment than a website: two app stores, a server behind it, and updates every year. Ask these questions before you hire anyone in Bhopal or elsewhere, including us.',
    faqs: [
      { q: 'Do I need both an Android and an iPhone app?', a: 'In Bhopal and across India most customers use Android, so many businesses start there. A cross-platform framework such as Flutter or React Native lets you add iPhone later without building twice.' },
      { q: 'What are the app store fees?', a: 'Google Play charges a one-time registration fee and Apple charges a yearly developer membership fee. Open both accounts in your business name so the apps belong to you.' },
      { q: 'Will my app need maintenance after launch?', a: 'Yes. Android and iOS update every year, and app stores require apps to keep up with newer versions. Plan for regular updates, security fixes and server hosting.' },
    ],
    sections: [
      { h: 'Do you need an app at all?', p: ['An app is worth it when customers use it often: ordering, booking, tracking, learning or managing staff in the field. If people will visit once or twice, a fast mobile website is cheaper and easier to find on Google.'] },
      { h: 'Android, iPhone or both?', p: ['Most customers in Bhopal use Android phones, many of them entry-level models. Starting on Android often makes sense. Cross-platform frameworks such as Flutter and React Native let one codebase run on both, which keeps the iPhone option open at a lower cost.'] },
      { h: 'Ask about the parts you do not see', list: ['The admin panel where your team manages orders, users and content.', 'The server and database, and who pays for hosting.', 'Push notifications, payments and SMS or WhatsApp messages.', 'Hindi and English text.', 'Testing on low-cost Android phones and slow networks.'] },
      { h: 'Ownership questions', list: ['Will the Play Store and App Store accounts be in my business name?', 'Will I receive the full source code?', 'Who owns the server and domain accounts?', 'What happens if we stop working together?'] },
      { h: 'Look at apps they have published', p: ['Ask for apps you can download and try today. Check how they open on an ordinary phone, how they handle no internet, and how recently they were updated.'] },
      { h: 'Plan for after launch', p: ['Agree in writing what support costs each month or year: hosting, store updates, bug fixes and small changes. An app that is not updated will eventually stop meeting store requirements.'] },
    ],
  },
  {
    slug: 'mvp-development-what-to-include',
    location: 'usa',
    title: 'Building an MVP: What to Include in the First Version',
    description:
      'How startups in the US, UK and elsewhere can decide what goes into a minimum viable product: one core job, manual work behind the scenes, what to leave out and how to measure it.',
    date: '2026-12-18',
    service: 'custom-software-development',
    intro:
      'A minimum viable product is the smallest thing that tells you whether people want what you are building. Most first versions are too big. Here is how to decide what belongs in yours.',
    faqs: [
      { q: 'How long should an MVP take to build?', a: 'Long enough to test one clear idea with real users, and no longer. If the plan stretches over many months, the scope probably includes features that can wait.' },
      { q: 'Should an MVP be built with no-code tools?', a: 'Sometimes. No-code is fast for testing demand. Custom code makes sense when the product needs integrations, performance or logic that no-code tools handle poorly, or when you expect to scale soon.' },
      { q: 'Will we have to rebuild the MVP later?', a: 'Parts of it, probably. A well-built MVP keeps a clean structure so it can grow, while accepting that some early shortcuts will be replaced.' },
    ],
    sections: [
      { h: 'Write down the one job', p: ['Finish this sentence: a customer uses our product to ____. If you need more than one line, you have more than one product. The first version should do that one job well enough that someone would be disappointed to lose it.'] },
      { h: 'Do things manually first', p: ['Much of what looks like software can start as a person. Approvals, matching, reports and onboarding can be done by your team behind a simple screen. Automate them once you know they matter and how they really work.'] },
      { h: 'What to leave out', list: ['Admin dashboards beyond the minimum your team needs.', 'Multiple user roles, if one will do.', 'Settings pages and customisation.', 'Native apps, if a mobile web app can test the idea.', 'Integrations nobody has asked for yet.'] },
      { h: 'What not to skip', list: ['Security basics: authentication, encrypted connections, backups.', 'Analytics that show whether people complete the core job.', 'A simple way for users to send feedback.', 'Clean code and a repository in your name.'] },
      { h: 'Decide how you will judge it', p: ['Before building, agree what result would mean the idea works: a share of users completing the core job, people coming back, or paying. Without a test, every result looks encouraging.'] },
      { h: 'Plan the second version now', p: ['Keep a list of everything you cut. After launch, real usage will tell you which items matter. Usually it is fewer than expected, and something nobody predicted takes their place.'] },
    ],
  },
  {
    slug: 'arabic-english-app-development-dubai',
    location: 'dubai',
    title: 'Building a Bilingual Arabic and English App for Dubai',
    description:
      'What Dubai and UAE businesses should plan for in a bilingual Arabic and English website or app: right-to-left layouts, fonts, numbers, forms, content and testing.',
    date: '2026-12-17',
    service: 'mobile-app-development',
    intro:
      'Most products in Dubai need to work in both English and Arabic. Treating Arabic as a translation added at the end is the most common and most expensive mistake. Here is what to plan for from the start.',
    faqs: [
      { q: 'Can I add Arabic to my existing English app later?', a: 'Yes, but it usually costs more than planning for it at the start, because most screens need direction-aware layouts. If Arabic is likely within a year, ask for the layout to support right-to-left from the first version.' },
      { q: 'Do I need separate apps for Arabic and English?', a: 'No. One app can switch language and direction, and remember the choice. Separate apps double the maintenance for no benefit.' },
      { q: 'Is machine translation good enough for Arabic?', a: 'It is a useful first draft. Customer-facing text, prices and legal pages should be checked by a native Arabic speaker before launch.' },
    ],
    sections: [
      { h: 'Right to left changes the whole layout', p: ['In Arabic the page reads from right to left, so navigation, back buttons, progress steps, sliders and table columns all mirror. A layout built with direction-aware spacing flips cleanly. One built with fixed left and right values has to be reworked screen by screen.'] },
      { h: 'Some things should not mirror', p: ['Phone numbers, card numbers, product codes, email addresses and most charts stay left to right inside Arabic text. Icons such as a play button or a clock also stay as they are. Mixed-direction text needs testing with real content, not placeholder words.'] },
      { h: 'Choose fonts for both scripts', p: ['An Arabic font needs to match the weight and tone of the English one, and Arabic text usually needs more line height. Check that the font covers every character you need, and test headings, buttons and small labels in both languages.'] },
      { h: 'Forms, names and addresses', p: ['Let people type in either language. Names may not split neatly into first and last. UAE addresses often use building, area and landmark rather than a street number, and many customers will expect to confirm details on WhatsApp.'] },
      { h: 'Content is a separate job', p: ['Machine translation is a draft, not a finished text. Plan for a native Arabic writer or reviewer to approve the final wording, especially for legal pages, prices and marketing copy. Keep both languages in one content system so they never drift apart.'] },
      { h: 'Search in both languages', p: ['People in the UAE search in English and in Arabic. Each language version needs its own page address, titles and descriptions, with hreflang tags telling Google which page is which. Otherwise one version can push the other out of the results.'] },
      { h: 'A checklist before launch', list: ['Every screen checked in both directions, on a phone.', 'Mixed text tested: Arabic sentences with numbers, codes and English brand names.', 'Arabic copy approved by a native speaker.', 'AED prices and 5% VAT shown correctly.', 'Language choice remembered between visits.'] },
    ],
  },
  {
    slug: 'outsourcing-software-development-uk-gdpr',
    location: 'uk',
    title: 'Outsourcing Software Development from the UK: A GDPR Checklist',
    description:
      'What UK businesses should agree with an offshore software team about personal data: UK GDPR, data processing agreements, hosting regions, access and international transfers.',
    date: '2026-12-17',
    service: 'custom-software-development',
    intro:
      'Many UK companies hire development teams outside the UK. The work itself is simple to share. Personal data is not. This checklist covers what to settle before an offshore team, including ours, touches live data. It is practical guidance, not legal advice.',
    faqs: [
      { q: 'Can a UK company legally use a software team in India?', a: 'Yes. UK GDPR does not stop you hiring abroad. It requires the right contract, safeguards for any international transfer of personal data, and appropriate security.' },
      { q: 'Do offshore developers need access to customer data?', a: 'Usually not during development. Test or anonymised data covers most work. Limit live data access to the few people who support the running system.' },
      { q: 'Who is responsible if the supplier causes a data breach?', a: 'You remain responsible to your customers and the ICO as controller. The contract should require the supplier to protect the data, report incidents quickly and help you respond.' },
    ],
    sections: [
      { h: 'Know which role each side plays', p: ['Under UK GDPR your company is normally the controller: you decide why and how personal data is used. A development team that hosts, supports or accesses that data acts as a processor. That relationship needs a written contract with specific terms, usually called a data processing agreement.'] },
      { h: 'Keep developers away from live data where possible', p: ['Most development does not need real customer records. Use test data or anonymised copies during the build. Give production access to as few named people as possible, log it, and remove it when it is no longer needed.'] },
      { h: 'Decide where the data lives', p: ['Hosting in a UK or EU cloud region keeps the data itself in a familiar legal setting. If anyone abroad can view or process it, that can count as an international transfer, and you may need safeguards such as the International Data Transfer Agreement or the UK addendum to the EU standard contractual clauses. Your data protection adviser can tell you what fits.'] },
      { h: 'Build privacy into the product', list: ['Collect only the fields you need.', 'Record consent where you rely on it.', 'Set retention periods and delete data when they end.', 'Make access and deletion requests easy to answer.', 'Encrypt data in transit and at rest.'] },
      { h: 'Plan for something going wrong', p: ['Agree how quickly the team must tell you about a security incident. Under UK GDPR, a reportable breach must usually reach the ICO within 72 hours of you becoming aware of it, so your supplier cannot take a week to mention it.'] },
      { h: 'Own the accounts and the code', p: ['Keep the cloud account, repository and domain in your company name, with the supplier invited as a user. If you change supplier, you remove their access and nothing is held hostage.'] },
      { h: 'Questions to ask any offshore team', list: ['Who will be able to see personal data, and from where?', 'Will you sign our data processing agreement?', 'Which cloud region will you host in?', 'How do you handle test data?', 'How soon will you tell us about a security incident?'] },
    ],
  },
  {
    slug: 'software-for-small-business-in-bhopal',
    location: 'bhopal',
    title: 'Which Software Does a Small Business in Bhopal Actually Need?',
    description:
      'A practical guide for shops, clinics, restaurants, coaching institutes and traders in Bhopal: when a website, billing software, an app or a CRM is worth paying for.',
    date: '2026-12-17',
    service: 'web-development',
    intro:
      'Software companies will happily sell you everything at once. Most small businesses in Bhopal need far less, in the right order. This guide is from a software team based in Bhopal, so it is written with local businesses in mind.',
    faqs: [
      { q: 'How much does a small business website cost in Bhopal?', a: 'It depends on the number of pages, whether you need online payments or bookings, and who writes the content. Ask for a written quote that lists what is included, such as hosting, domain and changes after launch.' },
      { q: 'Should I use ready-made billing software or get custom software?', a: 'For one shop, ready-made GST billing software is usually enough. Custom software makes sense once you have branches, a warehouse or rules the ready-made tools cannot follow.' },
      { q: 'Is an app better than a website for a local business?', a: 'Only if customers order or book often. For most local businesses, a fast mobile-friendly website with WhatsApp contact does the job for much less.' },
    ],
    sections: [
      { h: 'Start with being found', p: ['Before any software, make sure customers can find you. A complete Google Business Profile with your correct address, hours, phone number and photos brings more calls than most websites do. It is free, and you can set it up yourself.'] },
      { h: 'When a website is worth it', p: ['A small, fast website pays off when customers compare options before calling: clinics, coaching institutes, hotels, interior designers, builders and B2B suppliers. It should list your services, show real photos, give your location and have a WhatsApp button. Five good pages beat thirty empty ones.'] },
      { h: 'Billing and stock', p: ['If you still write bills by hand or track stock in a register, GST-ready billing software is usually the first real saving. Many ready-made tools are good enough for one shop. Custom software makes sense when you have several branches, a warehouse, special pricing rules or a process the ready-made tools cannot follow.'] },
      { h: 'An app, or not?', p: ['Customers rarely install an app for a business they visit once a month. An app is worth building when people order or book often, such as food, groceries, salons or a coaching institute with daily updates. Otherwise a mobile-friendly website does the same job for less.'] },
      { h: 'Keeping track of enquiries', p: ['If leads come from calls, WhatsApp, Instagram and walk-ins, they get lost. A simple CRM, even a shared sheet at first, that records every enquiry and the next follow-up date often brings in more business than advertising does.'] },
      { h: 'A sensible order', list: ['Google Business Profile and reviews.', 'A small website with WhatsApp contact.', 'Billing and stock software.', 'Enquiry tracking or a CRM.', 'An app or custom system, once the basics work.'] },
      { h: 'Get help locally', p: ['A team in Bhopal can visit, see how your counter, kitchen or office actually works, and train your staff in person in Hindi or English. Ask any company you speak to for a small first step, not a large package.'] },
    ],
  },
  {
    slug: 'custom-software-development-cost',
    title: 'What Decides the Cost of Custom Software?',
    description:
      'Seven things that push the cost of custom software up or down, how fixed price and hourly contracts differ, and how to get quotes you can compare.',
    date: '2026-12-15',
    service: 'custom-software-development',
    intro:
      'Ask three companies to quote for the same project and you may get three very different numbers. Usually they have not priced the same thing. Here is what moves the price, and how to get quotes you can compare.',
    faqs: [
      { q: 'Can you give a price without a detailed specification?', a: 'A rough range, yes. A reliable figure needs your user roles, integrations, data and main workflows. A short paid discovery stage is often the quickest way to get there.' },
      { q: 'Is fixed price safer than paying by the hour?', a: 'For a small, clearly defined project, often yes. For a product that will change as you learn, time and materials with regular demos and the right to stop usually works better.' },
      { q: 'What does custom software cost after launch?', a: 'Hosting, monitoring, security updates, fixes and improvements. Ask for a yearly running estimate alongside the build price.' },
    ],
    sections: [
      { h: 'The number of user roles', p: ['Each type of user needs their own screens, permissions and tests. A system used by one team is far simpler than one shared by customers, staff, managers and suppliers. Before asking for a quote, list your roles and write one line on what each must be able to do.'] },
      { h: 'Integrations with other systems', p: ['Connecting to a well-documented payment gateway is routine. Connecting to an old accounting system with no documentation can take longer than building a whole module. List every outside system, and find out who can give technical access to it.'] },
      { h: 'The state of your data', p: ['Old records often contain duplicates, missing fields and several spellings of the same product. Cleaning them takes time from both sides. If a quote does not mention data migration, ask whether it is included.'] },
      { h: 'Rules and exceptions', p: ['"Manager approves the discount" is simple. "Manager approves, unless it is above the limit, or the customer is on a special contract, or it is month end" is not. Exceptions are where much of the work hides, so write them down early.'] },
      { h: 'Design, security and compliance', p: ['A tool for ten employees can use standard components. A product that customers pay for needs more design work and more testing. Health, payment and personal data bring legal requirements that affect hosting, logging and access.'] },
      { h: 'What happens after launch', p: ['Software keeps costing money after it goes live: hosting, security updates, fixes and improvements. Ask for an estimate of the yearly running cost next to the build cost. The cheapest build is sometimes the most expensive to keep.'] },
      { h: 'Fixed price or time and materials?', p: ['A fixed price suits a small, well-defined project. The risk sits with the supplier, so the quote includes a margin for the unknown, and changes are charged separately.', 'Time and materials suits a product that will change as you learn. You pay for the work done, so you need regular demos and the right to stop. Many projects mix the two: a fixed-price discovery stage, then development in short paid stages.'] },
      { h: 'How to get quotes you can compare', list: ['Send every company the same two-page brief.', 'State the problem and the result you want, not only a list of features.', 'Ask what is excluded from the price.', 'Ask which assumptions would change the number.', 'Ask to pay by milestone, with working software at each one.'] },
      { h: 'A smaller first version is the best discount', p: ['The most reliable way to reduce cost is to build less at first. Pick the part that solves the most expensive problem, use it, then decide what comes next. Features that looked essential on paper often turn out not to be.'] },
    ],
  },
  {
    slug: 'hire-software-development-company-in-india',
    title: 'How to Hire a Software Company in India: A Checklist',
    description:
      'A practical checklist for US, UK and UAE companies choosing a software development partner in India: people, contracts, code ownership, time zones and red flags.',
    date: '2026-12-15',
    updated: '2026-12-17',
    service: 'web-development',
    intro:
      'We are an Indian software company, so read this with that in mind. These are the questions we think a careful client should ask any offshore team, ours included.',
    faqs: [
      { q: 'Is it safe to hire a software company in India?', a: 'It can be, if you check who will do the work, keep the code and accounts in your name, pay by milestone and start with a small paid trial.' },
      { q: 'How do I protect my idea?', a: 'Sign an NDA before sharing details, and make sure the contract assigns the code and other work to your company.' },
      { q: 'How do we handle the time difference?', a: 'Agree a fixed overlap window for calls and expect a written update every working day. With Dubai and the UK the overlap is easy; with the US it needs planning.' },
    ],
    sections: [
      { h: 'Find out who will do the work', p: ['Sales calls are often led by people you will never speak to again. Ask to meet the developer or lead who will work on your project. Ask whether any of the work is passed to freelancers or another company.'] },
      { h: 'Ask for proof you can check', p: ['Some client names are confidential, and that is normal. A serious company can still walk you through a project in detail: what the problem was, what went wrong and what they would do differently. Vague answers to specific questions are a warning.'] },
      { h: 'Own your accounts from the first day', p: ['The code repository, domain, cloud account and app store accounts should be in your company name, with the supplier invited as a user. This one habit prevents most of the ugly disputes.'] },
      { h: 'Put these points in the contract', list: ['Who owns the code, and from what moment.', 'Confidentiality, for both sides.', 'Payment by milestone, linked to working software.', 'How changes are requested and priced.', 'What support is included after launch.', 'How either side can end the agreement, and what is handed over.'] },
      { h: 'Plan the time zone properly', p: ['India is 1.5 hours ahead of Dubai, so UAE clients share most of the day. London is 4.5 to 5.5 hours behind, which still leaves a shared morning. For New York the gap is 9.5 to 10.5 hours, depending on daylight saving. That works if you fix an overlap window and insist on written updates. It fails if every question waits for a call.'] },
      { h: 'Start with something small', p: ['A paid trial of two to four weeks tells you more than any proposal. Choose a real piece of work with a clear finish. Watch how the team handles unclear requirements and bad news.'] },
      { h: 'Red flags', list: ['A firm price before anyone has asked about your users.', 'Yes to every request, with no questions.', 'No working demo for weeks at a time.', 'Reluctance to give you access to the code.', 'A guarantee of Google rankings or a set number of downloads.'] },
      { h: 'What a good answer sounds like', p: ['Good partners disagree with you sometimes. If a company tells you a feature is not worth its cost, or that a ready-made tool would do, it is thinking about your result and not only its invoice.'] },
    ],
  },
  {
    slug: 'ai-agents-for-business-where-to-start',
    title: 'AI Agents for Business: Where Should You Start?',
    description:
      'What an AI agent is, which business tasks suit one, which do not, and a step-by-step way to run a first pilot without putting customers at risk.',
    date: '2026-12-15',
    service: 'ai-automation',
    intro:
      'Most companies do not need an AI strategy to begin. They need one well-chosen task, a fair test and a person watching the results.',
    faqs: [
      { q: 'What is the difference between a chatbot and an AI agent?', a: 'A chatbot answers questions. An agent can also take actions in your systems, such as looking up an order or creating a ticket, within limits you set.' },
      { q: 'Will an AI agent replace my staff?', a: 'Usually it takes over repetitive parts of a job, such as first replies and data lookups, so people spend more time on the cases that need judgement.' },
      { q: 'Is my data used to train the AI?', a: 'That depends on the provider and plan. Business API plans from the major providers generally do not train on your data by default, but check the terms for the exact service used.' },
    ],
    sections: [
      { h: 'What makes something an agent', p: ['A chatbot answers. An agent does something: it looks up an order, updates a record, books a slot or drafts a reply in your helpdesk. That ability to act is what makes agents useful, and also why they need limits.'] },
      { h: 'Tasks that suit an agent', p: ['Look for work that is frequent, follows a pattern and is easy to check.'], list: ['Answering common customer questions from approved content.', 'Reading invoices, forms or CVs and entering the details.', 'Sorting incoming enquiries and asking the first few questions.', 'Summarising calls and updating the CRM.', 'Finding answers in internal documents.'] },
      { h: 'Tasks to leave alone for now', p: ['Avoid starting with rare decisions that carry serious consequences, such as legal commitments, medical advice or large payments. Avoid tasks where nobody can agree what a good answer looks like, because you will not be able to measure the agent either.'] },
      { h: 'Step one: collect real examples', p: ['Gather fifty to a hundred real cases with the correct result for each. This is dull work, and it is the most valuable part of the project. It becomes the test every version has to pass.'] },
      { h: 'Step two: let it draft, not send', p: ['Run the agent beside your team. It prepares an answer and a person approves or corrects it. The corrections show you where it is weak, and customers are never exposed to a bad reply.'] },
      { h: 'Step three: widen its freedom slowly', p: ['When one category of work is consistently right, let the agent handle that category alone. Keep approval for refunds, cancellations and anything that cannot be undone. Always give customers a simple way to reach a person.'] },
      { h: 'Count the running cost', p: ['Agents are charged by use. A long conversation with many lookups costs more than a short answer. Measure the cost per completed task during the pilot, and compare it with what the task costs today.'] },
      { h: 'Questions to ask a supplier', list: ['How will we measure whether it is right?', 'What can it do without approval?', 'Where does our data go, and is it used for training?', 'Can we see a log of each action?', 'What happens when the AI provider changes its model?'] },
    ],
  },
  {
    slug: 'hotel-booking-api-integration',
    title: 'Hotel Booking API Integration: What to Plan For',
    description:
      'How a hotel booking website works with a supplier API such as TBO: search, price checks, booking, cancellations, and the failures you need to design for.',
    date: '2026-12-15',
    service: 'web-development',
    intro:
      "We built a pan-India hotel booking platform on TBO's hotel API. These are the parts of such a project that deserve more planning than they usually get.",
    faqs: [
      { q: 'How long does a hotel API integration take?', a: 'It depends on the supplier, the booking flow and the back office you need. Supplier certification before going live can take time on its own, so plan for it early.' },
      { q: 'Can I connect more than one hotel supplier?', a: 'Yes, but you then need to match the same hotel across suppliers and choose which rate to show. Many platforms start with one supplier and add more later.' },
      { q: 'What happens if payment succeeds but the booking fails?', a: 'The system should record the attempt, check the booking status before retrying, and refund automatically or alert a person if it stays unresolved.' },
    ],
    sections: [
      { h: 'The basic flow', p: ['Supplier APIs differ in detail, but the journey is similar. The traveller searches, your site asks the supplier for availability, the traveller picks a room, you confirm that the price still stands, you take payment, and you place the booking.', 'Each step can fail on its own. A good booking site is mostly careful handling of those failures.'] },
      { h: 'Static content and live prices are different things', p: ['Hotel names, photos, addresses and facilities change slowly. Prices and availability change all the time. Store the first kind in your own database, refresh it on a schedule, and ask the supplier live only for the second. Your search will be faster, and you will stay within request limits.'] },
      { h: 'Prices can change before payment', p: ['A rate seen in search results may have moved by the time someone enters their card details. Check the price again just before payment. If it has changed, show the new price clearly and ask the traveller to accept it. Never charge a different amount silently.'] },
      { h: 'The dangerous moment: paid, but not booked', p: ['Suppose payment succeeds and the booking request times out. You do not know whether the hotel has the reservation. Trying again blindly can create two bookings.'], list: ['Save every booking attempt before calling the supplier.', 'After a timeout, check the status before trying again.', 'Set a rule for automatic refunds.', 'Alert a person when a case stays unresolved.'] },
      { h: 'Cancellation rules are part of the product', p: ['Each rate carries its own cancellation policy, with deadlines and charges. Show it before payment in plain language, and store the exact policy that applied at the time of booking. It will settle most disputes.'] },
      { h: 'The same hotel, listed twice', p: ['If you use more than one supplier, the same property appears under different names and codes. Matching them takes a mix of location, name and manual review. With a single supplier you can leave this until later.'] },
      { h: 'Plan the back office too', p: ['Your team needs to find bookings, resend vouchers, process refunds and compare supplier invoices with payments received. Leave this out and they will be doing it in spreadsheets from the first week.'] },
      { h: 'Before you sign with a supplier', list: ['What deposit or credit terms apply?', 'Is there a test environment with realistic data?', 'What certification is needed before going live?', 'What are the request limits?', 'Who do you call when a guest is at reception and the hotel cannot find the booking?'] },
    ],
  },
  {
    slug: 'custom-crm-vs-ready-made-crm',
    title: 'Custom CRM or Ready-Made CRM: Which One Fits?',
    description:
      'When a ready-made CRM is the better choice, when a custom CRM pays for itself, and a simple way to decide before you spend money on either.',
    date: '2026-12-15',
    service: 'crm-development',
    intro:
      'We build custom CRMs, and we still tell some companies to buy one. The right choice depends less on features and more on how unusual your sales process is.',
    faqs: [
      { q: 'Can a custom CRM connect to WhatsApp and our website?', a: 'Yes. Website forms, WhatsApp Business and phone systems can all feed leads into one CRM, so every enquiry has an owner and a next step.' },
      { q: 'Can we move from a ready-made CRM to a custom one later?', a: 'Yes. Most ready-made CRMs let you export contacts, deals and history, which can be imported into a custom system.' },
      { q: 'What is the main reason CRMs fail?', a: 'Low adoption. If the team has to enter a lot of data and gets nothing back, they stop using it. Keep required fields few and give users something useful in return.' },
    ],
    sections: [
      { h: 'Choose ready-made when your process is ordinary', p: ['If you capture leads, call them, send a quote and close the deal, products such as HubSpot, Zoho and Salesforce already do this well. You can start this week, and someone else maintains it.', 'The usual reason these fail is poor setup, not missing features. Spend a little time removing fields and stages you do not need.'] },
      { h: 'Choose custom when the CRM is your operation', p: ['Custom starts to make sense when a customer record is only the beginning.'], list: ['A sale triggers production, site visits, inspections or donor reports.', 'Pricing depends on rules a standard product cannot express.', 'Many people need access, and per-user fees add up.', 'Data has to stay on infrastructure you control.', 'You already pay for several add-ons to make a standard CRM fit.'] },
      { h: 'Compare the cost over three years', p: ['Comparing a monthly fee with a build price is misleading. Look at three years for both.'], list: ['Ready-made: licences for every user, add-ons, setup, and staff time spent on workarounds.', 'Custom: build, hosting, maintenance and improvements.'] },
      { h: 'The middle path', p: ['You can keep a standard CRM for the sales pipeline and build only what is missing, connected through its API. Quotation tools, customer portals and reporting are common examples. It is cheaper than a full build, and easy to undo if your needs change.'] },
      { h: 'A quick test', p: ['Write down your last ten sales, step by step, including what happened after the customer said yes. Then try to run two of them through a free trial of a ready-made CRM.', 'If it fits with small changes, buy it. If you keep leaving the tool to do the important part somewhere else, that part is what you should build.'] },
      { h: 'Whichever you choose', p: ['Give one person responsibility for the CRM. Keep required fields to a minimum. Make sure the team gets something back, such as reminders or a faster quote. A CRM that only helps the manager will be empty within three months.'] },
    ],
  },
];

export const getPost = (slug) => POSTS.find((p) => p.slug === slug);

export const readingMinutes = (post) => {
  const words = [post.intro, ...post.sections.flatMap((s) => [s.h, ...(s.p || []), ...(s.list || [])])]
    .join(' ')
    .split(/\s+/).length;
  return Math.max(1, Math.round(words / 220));
};
