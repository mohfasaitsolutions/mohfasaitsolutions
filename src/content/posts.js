/* Blog articles. Add a post by adding an entry: the index, sitemap, metadata
   and structured data pick it up. Newest first. */
export const POSTS = [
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
