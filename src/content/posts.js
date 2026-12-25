import { plain } from '@/lib/text';

/* Blog articles. Add a post by adding an entry: the index, sitemap, metadata
   and structured data pick it up. Newest first. */
export const POSTS = [
  {
    slug: 'restaurant-online-ordering-system-india',
    location: 'india',
    seoTitle: 'Restaurant Online Ordering System in India',
    title: 'Your Own Online Ordering System: A Guide for Indian Restaurants',
    description:
      'How Indian restaurants and cloud kitchens take orders directly: website and WhatsApp ordering, UPI, delivery, POS sync, FSSAI details and regulars.',
    date: '2026-12-25',
    service: 'ecommerce-development',
    intro:
      'Food delivery apps bring new customers, but they charge a commission on every order and keep the customer data. Many restaurants now run their own ordering channel alongside them, for regulars who already know the food. This is what that takes.',
    faqs: [
      { q: 'Should we leave Zomato and Swiggy?', a: 'Usually not. Aggregators are good at bringing new customers. Your own channel is for repeat customers, who can order directly once they know you, so you keep more of each order and the relationship.' },
      { q: 'Do we need an app, or is a website enough?', a: 'Start with a fast mobile website and WhatsApp ordering. Customers do not install an app for one restaurant unless they order very often. Add an app later if your regulars ask for one.' },
      { q: 'How do we deliver orders ourselves?', a: 'Use your own riders for nearby orders, or book a hyperlocal delivery service through its API for each order. Many restaurants mix both, depending on distance and time of day.' },
    ],
    sections: [
      { h: 'Why restaurants build their own channel', p: ['Every aggregator order pays a commission, and you usually cannot contact that customer again. An order placed on your own site or WhatsApp costs only the payment fee and delivery, and the customer becomes someone you can message about new dishes and offers, with their permission.'] },
      { h: 'What the ordering site needs', list: ['A menu you can edit yourself: items, prices, photos, add-ons and sold-out switches.', 'Delivery areas by pincode or distance, with minimum order and charges.', 'Payment by UPI and cards through a gateway such as Razorpay, PayU or Cashfree, plus cash on delivery if you want it.', 'Order updates for the customer by SMS or WhatsApp.', 'Opening hours and kitchen pause, so orders stop when you are busy.'] },
      { h: 'WhatsApp ordering', p: ['Many customers would rather send a message than open a website. A WhatsApp catalogue or ordering flow linked to your menu takes the order, sends a payment link and confirms it. Our guide to [WhatsApp chatbots for business](/blog/whatsapp-ai-chatbot-for-business) explains the platform and its message charges.'] },
      { h: 'Connect it to the kitchen', p: ['Orders should reach the kitchen the same way aggregator orders do: on your POS or a kitchen display, with a printed ticket. Retyping orders by hand causes mistakes at the busiest hour. Check whether your POS offers an API or an online-ordering integration before you build.'] },
      { h: 'Rules and details to get right', p: ['Show your FSSAI licence number and business details on the site. FSSAI has required the licence or registration number on every bill and invoice since October 2021, so include it on online order bills too. Issue proper GST bills, keep prices and taxes consistent with your POS, and check current FSSAI guidance for online food sellers with your adviser.', 'The Open Network for Digital Commerce, ONDC, is another way to receive orders through buyer apps with different commercial terms. It is worth a look alongside your own channel.'] },
      { h: 'Bring regulars across', list: ['Put a card with a QR code for direct ordering in every delivery bag.', 'Offer a small reason to order direct, such as a free side dish.', 'Remember addresses and past orders so a repeat order takes seconds.', 'Send occasional offers only to customers who opted in.'] },
      { h: 'Where to start', p: ['Launch with a simple ordering site and WhatsApp for one outlet, then measure how many orders come direct after two months. If it works, add loyalty, more outlets and an app. We build these as [e-commerce projects](/services/ecommerce-development) for restaurants [across India](/locations/india).'] },
    ],
  },
  {
    slug: 'coaching-institute-app-bhopal',
    location: 'bhopal',
    seoTitle: 'Coaching Institute App and Software, Bhopal',
    title: 'An App for Your Coaching Institute in Bhopal: What It Should Do',
    description:
      'What a Bhopal coaching institute needs from an app: batches, attendance, fees and UPI reminders, tests, recorded lectures, parent updates and Hindi.',
    date: '2026-12-25',
    service: 'mobile-app-development',
    intro:
      'Bhopal has hundreds of coaching institutes, from school tuition to competitive exam preparation. The ones that run on registers and WhatsApp groups lose time on fees, attendance and parent calls. An app can take that work off the front desk, if it is planned around how the institute actually runs.',
    faqs: [
      { q: 'Should we use a ready-made coaching app or get one built?', a: 'Ready-made platforms are quick and affordable for standard needs such as fees, attendance and video lectures. A custom app makes sense when you want your own brand in the store, your own test format, or integration with your existing systems.' },
      { q: 'Can recorded lectures be protected from copying?', a: 'They can be made harder to copy: streamed rather than downloaded, watermarked with the student\'s name, and limited to one device. No app can fully stop someone recording a screen with another phone.' },
      { q: 'Will the app work on cheap phones?', a: 'It should. Most students use entry-level Android phones on mobile data. Test on those phones and keep video quality adjustable.' },
    ],
    sections: [
      { h: 'Start with the office work', p: ['The biggest saving is usually not online classes but administration: admissions, batches, attendance, fee collection and reminders. If the front desk spends its afternoons calling parents about fees, start there.'] },
      { h: 'Features most institutes need', list: ['Admissions and batch allocation, with timetable and room.', 'Attendance by the teacher on a phone, with absence alerts to parents.', 'Fee plans, instalments, UPI payment links and automatic reminders.', 'Tests, results and rank lists, with progress over time.', 'Notes, assignments and recorded lectures per batch.', 'Notices and holiday announcements.'] },
      { h: 'Parents are users too', p: ['For school-age students, parents pay the fees and want updates. Give them their own login or WhatsApp messages for attendance, test marks and fee due dates. It cuts phone calls to the office and builds trust.'] },
      { h: 'Hindi, English and low-cost phones', p: ['Offer the interface in Hindi and English, and let teachers post notices in either. Keep the app small, make videos adjustable for slow connections, and let students download notes for offline reading.'] },
      { h: 'Children\'s data needs care', p: ['Many students are under eighteen. India\'s Digital Personal Data Protection Act sets stricter rules for children\'s data, including verifiable parental consent. The DPDP Rules notified in November 2025 come into force in phases up to May 2027, and they exempt educational institutions from some of these duties for specific purposes. Collect only what you need and check with your adviser which duties apply to your institute.'] },
      { h: 'Ownership and running cost', p: ['If the app carries your institute\'s name, the Play Store account, domain and source code should be in your name. Ask what hosting, video streaming and SMS or WhatsApp messages cost each month, because video is usually the largest running cost. Our guide on [hiring an app developer in Bhopal](/blog/mobile-app-development-bhopal) lists the other questions to ask.'] },
      { h: 'A sensible first version', p: ['Launch fees, attendance and parent updates for one branch first. Add tests and lectures once staff use it daily. We build [mobile apps](/services/mobile-app-development) for institutes and businesses [in Bhopal](/locations/bhopal), and can visit your centre to see how it runs.'] },
    ],
  },
  {
    slug: 'clinic-management-software-india',
    location: 'india',
    seoTitle: 'Clinic Management Software in India: A Guide',
    title: 'Clinic Management Software in India: What to Look For',
    description:
      'What clinic management software in India should cover: appointments, records, prescriptions, billing, pharmacy, lab, reminders, ABDM and privacy.',
    date: '2026-12-25',
    service: 'custom-software-development',
    intro:
      'Clinics, diagnostic centres and small hospitals still run on paper files and a reception register more often than you would think. Good software saves the front desk time and the doctor clicks, but only if it fits the way patients move through your clinic.',
    faqs: [
      { q: 'Is ready-made clinic software enough?', a: 'For a single doctor or a small clinic, often yes. Custom software makes sense for multi-specialty clinics, chains, diagnostic centres or anyone with unusual workflows, packages or integrations.' },
      { q: 'What is ABDM and do we need it?', a: 'The Ayushman Bharat Digital Mission links patients\' health records through ABHA IDs. Connecting your software to it is optional for many clinics but increasingly useful. The software has to pass the National Health Authority\'s sandbox tests and a security audit before it gets production access.' },
      { q: 'Can patients get reports on WhatsApp?', a: 'Yes. Reports and appointment reminders can be sent on WhatsApp through the Business Platform, with the patient\'s consent. Treat these messages as sensitive health data.' },
    ],
    sections: [
      { h: 'Follow the patient\'s path', p: ['Map one visit from start to end: booking, arrival, waiting, consultation, prescription, tests, billing and follow-up. The software should make each step faster for whoever does it, not add typing. Watch a busy morning at reception before choosing anything.'] },
      { h: 'What the core system covers', list: ['Appointments by phone, website and walk-in, with a queue the doctor can see.', 'Patient records with history, allergies and past prescriptions.', 'Digital prescriptions with templates for common cases.', 'Billing for consultations, procedures and packages, with GST where it applies.', 'Lab orders and reports attached to the patient record.', 'Pharmacy stock with batch and expiry tracking, if you run one.'] },
      { h: 'Keep the doctor\'s screen simple', p: ['Doctors will not type long notes between patients. Use templates, favourites, voice dictation where it helps, and one screen that shows what matters for this visit. Software doctors avoid ends up as an expensive appointment book.'] },
      { h: 'Reminders and follow-ups', p: ['Automatic reminders for appointments, follow-up visits and repeat tests reduce no-shows. Send them by SMS or WhatsApp only to patients who agreed to receive them, and keep the wording free of medical details unless the patient expects them.'] },
      { h: 'ABDM, teleconsultation and records', p: ['If you want to create or link ABHA IDs and share records digitally, plan the ABDM integration from the start. For video consultations, follow the Telemedicine Practice Guidelines on consent, identity and prescriptions. Check the current requirements for both before you launch.'] },
      { h: 'Privacy and security', p: ['Health data is among the most sensitive personal data. India\'s Digital Personal Data Protection Act, whose rules come into force in phases up to May 2027, requires a valid basis for processing (usually consent), limited access and reasonable security safeguards. Give each staff member their own login and role, log who viewed which record, back up daily and test the restore.'] },
      { h: 'Choosing the setup', p: ['Try two or three ready-made products with a real day of appointments. If they fit, buy one. If you keep working around them, [custom software](/services/custom-software-development) built around your clinic may cost less over three years. Our guide on [what decides software cost](/blog/custom-software-development-cost) helps you compare quotes.'] },
    ],
  },
  {
    slug: 'nextjs-vs-wordpress-business-website',
    seoTitle: 'Next.js vs WordPress for a Business Website',
    title: 'Next.js or WordPress for Your Business Website?',
    description:
      'Next.js vs WordPress for a business website: editing, speed, SEO, security, plugins, hosting and running cost, plus the headless option that combines both.',
    date: '2026-12-25',
    service: 'web-development',
    intro:
      'WordPress runs a large share of the web, and Next.js powers many fast modern sites, including this one. Both can rank well and both can be a poor choice for the wrong business. The deciding questions are who edits the site and what it has to do.',
    faqs: [
      { q: 'Is Next.js better for SEO than WordPress?', a: 'Neither ranks better by itself. Next.js makes it easier to build very fast pages, which helps, but content, structure and links matter far more. A well-built WordPress site can rank just as well.' },
      { q: 'Can my team edit a Next.js site?', a: 'Yes, if it is connected to a content management system, such as a headless CMS or WordPress itself. Without one, text changes need a developer.' },
      { q: 'Is WordPress insecure?', a: 'WordPress core is well maintained. Most problems come from outdated plugins and themes, weak passwords and cheap hosting. Keep everything updated and use few, reputable plugins.' },
    ],
    sections: [
      { h: 'Choose WordPress when', list: ['Your marketing team publishes often and wants to edit without a developer.', 'The site is mostly pages, a blog and forms.', 'You need a plugin ecosystem for things like bookings or memberships.', 'Budget for the first version is tight.'] },
      { h: 'Choose Next.js when', list: ['The website is part of a product, with logins, dashboards or data from your own systems.', 'Speed matters a lot, for example for ads or mobile visitors on slow networks.', 'You want a custom design without fighting a theme.', 'Developers are already part of your team.'] },
      { h: 'Speed and Core Web Vitals', p: ['Next.js can generate pages in advance and serve them from a CDN, so they load very fast. WordPress can be fast too, with good hosting, caching and a light theme, but heavy page builders and many plugins slow it down. Measure your current site with PageSpeed Insights before deciding.'] },
      { h: 'Security and maintenance', p: ['A WordPress site needs regular core, theme and plugin updates, and someone to apply them. A Next.js site has fewer moving parts on the server, but its framework and packages also need updates. Budget for maintenance with either; our guide to [maintenance contracts](/blog/software-maintenance-contract-what-to-include) explains what to include.'] },
      { h: 'The headless option', p: ['You can keep WordPress as the editing tool and build the public site in Next.js, reading content through WordPress\'s API. Editors keep a familiar dashboard and visitors get a fast site. It costs more to build and needs a developer for design changes, so it suits larger sites.'] },
      { h: 'If you are switching', p: ['Moving platforms is when rankings are most at risk. Keep your URLs or redirect each one, and carry over titles and content. Follow our [website redesign SEO checklist](/blog/website-redesign-without-losing-seo) before launch.'] },
      { h: 'How we decide with clients', p: ['We ask who will edit the site, how often, and what it must connect to. Simple marketing sites often stay on WordPress; product sites and portals usually suit Next.js. Either way we build them as part of our [web development](/services/web-development) work.'] },
    ],
  },
  {
    slug: 'ai-voice-agent-for-business',
    location: 'usa',
    seoTitle: 'AI Voice Agents for Business Phone Calls',
    title: 'AI Voice Agents for Business: Answering Calls Without a Script',
    description:
      'How AI voice agents handle business calls: how they work, good first uses, latency, handover to staff, call recording consent and US calling rules.',
    date: '2026-12-25',
    service: 'ai-automation',
    intro:
      'AI voice agents can now hold a natural phone conversation: answering questions, booking appointments and taking messages at any hour. They work best on narrow, common calls, with a clear path to a person. Here is how they work and what to check before putting one on your phone line.',
    faqs: [
      { q: 'Will callers know they are talking to AI?', a: 'They should. Tell callers at the start that they are speaking with an automated assistant, and offer a way to reach a person. Being open avoids complaints and, in some places, legal problems.' },
      { q: 'Can a voice agent make outbound calls?', a: 'Technically yes, but outbound automated calls are tightly regulated. In the US, the FCC treats AI-generated voices as artificial voices under the TCPA, which generally requires prior consent. Get legal advice before any outbound use.' },
      { q: 'How fast does a voice agent respond?', a: 'A well-built agent replies within about a second, which feels natural. Slow replies, from long processing or distant servers, are the most common reason callers hang up.' },
    ],
    sections: [
      { h: 'How a voice agent works', p: ['A telephony provider connects the call to your software. Speech recognition turns the caller\'s words into text, an AI model decides what to say or do, and a speech engine turns the reply back into a voice. Along the way, the agent can look things up in your booking system or CRM.'] },
      { h: 'Good first jobs', list: ['Answering after-hours calls and taking detailed messages.', 'Booking, moving and confirming appointments.', 'Common questions: hours, prices, location, order status.', 'Qualifying sales enquiries and passing hot leads to a person straight away.'] },
      { h: 'What makes it feel natural', p: ['Short replies, fast responses and the ability to be interrupted matter more than a perfect voice. The agent should confirm important details such as dates and phone numbers by reading them back, and handle a bad line or background noise without guessing.'] },
      { h: 'Handing over to a person', p: ['Set clear rules for transfer: when the caller asks, when the agent is unsure, and for complaints, emergencies or payments. Pass a summary of the call to the person who picks up, so the caller does not repeat themselves.'] },
      { h: 'Recording and consent', p: ['Most voice agents record or transcribe calls. Recording laws differ by country and, in the US, by state; some states require every party to consent. Announce recording at the start of the call and check the rules where your callers are. US businesses using AI for outbound calls also need to follow the TCPA and FCC rules.'] },
      { h: 'Measure before you scale', p: ['Track calls handled without a person, transfers, hang-ups and booking mistakes, and listen to a sample of calls every week. Compare the cost per handled call with what the call costs today. Our guide to [starting with AI agents](/blog/ai-agents-for-business-where-to-start) sets out the same step-by-step approach.'] },
      { h: 'What we have built', p: ['We have built voice agents that research, report and act on what they find, such as the [AI voice trading agent](/work/ai-voice-trading-agent) for a client in Germany. We build [AI automation](/services/ai-automation) for businesses in the [USA](/locations/usa) and elsewhere.'] },
    ],
  },
  {
    slug: 'software-maintenance-contract-what-to-include',
    seoTitle: 'Software Maintenance Contract: What to Include',
    title: 'Software Maintenance and Support Contracts: What to Include',
    description:
      'What a software maintenance or AMC contract should include: hosting, monitoring, security updates, bug-fix times, small changes, backups and exit.',
    date: '2026-12-25',
    service: 'custom-software-development',
    intro:
      'Software keeps needing work after launch: servers, security updates, bugs and small changes. A maintenance contract, often called an AMC in India, decides who does that work, how fast and at what price. A vague one leads to arguments the first time something breaks.',
    faqs: [
      { q: 'How much should maintenance cost?', a: 'It depends on the size of the system, how critical it is and how fast you need responses. Ask for a monthly or yearly price with a clear scope, and an hourly rate for work outside it.' },
      { q: 'Is a bug fix the same as a change?', a: 'No, and the contract should define both. A bug is the software not doing what was agreed. A change is something new or different. Bugs are usually covered; changes usually come from a bank of hours or are quoted.' },
      { q: 'Can we switch maintenance provider later?', a: 'Yes, if you own the code, accounts and documentation. Make sure the contract requires a proper handover when it ends.' },
    ],
    sections: [
      { h: 'Hosting and monitoring', p: ['State who pays for and manages the servers, domain, email and third-party services. Ask for uptime monitoring with alerts, so problems are noticed before customers report them, and a monthly report of incidents.'] },
      { h: 'Security and updates', p: ['Frameworks, libraries, operating systems and mobile platforms all release updates. The contract should cover applying security patches promptly and routine upgrades on a schedule, so the system never falls years behind.'] },
      { h: 'Bug fixes with response times', p: ['Define severity levels and a response time for each.'], list: ['Critical: the system is down or data is at risk. Response within hours, any day.', 'High: an important feature is broken with no workaround. Response the next working day.', 'Normal: a problem with a workaround. Fixed in the next planned release.'] },
      { h: 'Small changes', p: ['Most businesses want small improvements every month: a new report, a field, a text change. A bank of hours each month, with unused hours rules agreed in advance, keeps this simple and avoids quoting every small task.'] },
      { h: 'Backups you have tested', p: ['Ask how often data is backed up, where the copies are kept, how long they are kept, and when a restore was last tested. A backup that has never been restored is a hope, not a plan.'] },
      { h: 'What is not included', p: ['Exclusions avoid disputes: new modules, redesigns, problems caused by changes made by others, and third-party service outages are typical. Write them down, along with the rate for out-of-scope work.'] },
      { h: 'Exit and handover', p: ['Keep the repository, cloud and store accounts in your name from day one, as we recommend in our guide to [hiring a software company in India](/blog/hire-software-development-company-in-india). On exit, the provider should hand over documentation, credentials and a walkthrough. Maintenance is part of every [custom software project](/services/custom-software-development) we deliver.'] },
    ],
  },
  {
    slug: 'flutter-vs-react-native',
    seoTitle: 'Flutter vs React Native for Business Apps',
    title: 'Flutter or React Native: Which Should Your App Use?',
    description:
      'Flutter vs React Native for a business app: how each works, performance, team skills, native features, updates, cost, and when to go fully native.',
    date: '2026-12-21',
    service: 'mobile-app-development',
    intro:
      'Most business apps today are built once and shipped to both Android and iPhone. Flutter and React Native are the two main ways to do that. Both are mature, and the right choice depends more on your team and your product than on benchmarks.',
    faqs: [
      { q: 'Is Flutter faster than React Native?', a: 'For most business apps, users will not notice a difference. Both can run smoothly at normal frame rates. Performance problems usually come from how an app is built, such as heavy screens or slow server calls, not from the framework.' },
      { q: 'Can one codebase really cover Android and iPhone?', a: 'For most screens, yes. Some features still need a little platform-specific code, such as certain payment, Bluetooth or background tasks, and both frameworks support that.' },
      { q: 'When should an app be fully native?', a: 'When it depends heavily on the device: advanced camera or AR work, complex background processing, deep integration with the watch or car, or when you need each platform\'s newest features on day one.' },
    ],
    sections: [
      { h: 'How each one works', p: ['Flutter, made by Google, uses the Dart language and draws every pixel of the interface with its own rendering engine. The app looks the same on every phone because Flutter paints it.', 'React Native, started by Meta, uses JavaScript or TypeScript and shows the phone\'s own native components. A React Native app picks up the look and behaviour of each platform more naturally.'] },
      { h: 'Start with your team', p: ['If your company already has React developers for its website, React Native lets them share skills, tools and sometimes code between web and mobile. If you are starting fresh, Flutter is easy to learn and its tooling is consistent. A framework your team knows well beats a theoretically better one they do not.'] },
      { h: 'Design and branding', p: ['Flutter suits apps with a strong custom design that should look identical everywhere. React Native suits apps that should feel like a normal Android or iPhone app, with each platform\'s familiar controls. Either can do both; this is about which takes less effort.'] },
      { h: 'Native features', p: ['Camera, location, notifications, payments and biometrics are covered by well-maintained packages in both. For anything unusual, check that a maintained package exists before you choose, or budget for writing the native part yourself in Kotlin or Swift.'] },
      { h: 'Updates after launch', p: ['Both frameworks release major versions regularly, and Android and iOS change every year. Plan a few days every quarter for upgrades. Skipping them for two years turns a routine update into a small rebuild.', 'React Native apps can ship some fixes without a store release through services such as Expo updates, within the app store rules. Flutter has third-party options for this too. Check the current rules before you rely on it.'] },
      { h: 'What it means for cost', p: ['One cross-platform codebase usually costs noticeably less than two native apps, and every later change is made once. The saving is smaller if the app is mostly custom device features. Our guide to [what decides software cost](/blog/custom-software-development-cost) explains the bigger cost drivers, which are the same whichever framework you pick.'] },
      { h: 'A quick way to decide', list: ['React developers in the team, or a React website: lean towards React Native.', 'A highly custom design, or no existing team: Flutter is a safe choice.', 'Heavy device features or platform-first experiences: consider fully native.', 'Unsure: build one difficult screen in your top choice as a short paid trial.'] },
    ],
  },
  {
    slug: 'shopify-vs-custom-ecommerce-website',
    location: 'india',
    seoTitle: 'Shopify vs Custom E-commerce in India',
    title: 'Shopify or a Custom E-commerce Website: What Fits an Indian Business?',
    description:
      'Shopify or a custom online store for an Indian business: monthly costs, apps, Razorpay and COD, GST invoices, B2B pricing and when custom pays off.',
    date: '2026-12-21',
    service: 'ecommerce-development',
    intro:
      'Shopify can put a good store online in days, and for many Indian brands that is the right start. A custom store costs more up front but stops you paying for features you have to work around. Here is how to tell which side you are on.',
    faqs: [
      { q: 'Is Shopify good for small businesses in India?', a: 'Yes, for most businesses with a standard catalogue and retail customers. It handles hosting, security and checkout, and works with Indian payment gateways and shipping apps. Check its current plans and any transaction fees for India before you start.' },
      { q: 'Can I move from Shopify to a custom store later?', a: 'Yes. Products, customers and orders can be exported. Plan redirects from your old product and category addresses so you keep your search rankings.' },
      { q: 'Is WooCommerce a middle path?', a: 'It can be. WooCommerce runs on WordPress, gives more control than Shopify and has no platform fee, but you are responsible for hosting, updates and security.' },
    ],
    sections: [
      { h: 'When Shopify is the right choice', p: ['Your products have a few variants such as size and colour, you sell mostly to consumers, and your process is order, pay, ship. Shopify does this well, and the time you save on building can go into products and marketing.'] },
      { h: 'Count the full monthly cost', p: ['Compare more than the plan price. Add paid apps for reviews, filters, subscriptions, invoices and WhatsApp, which often cost more than the plan itself. Add any transaction fee for using a third-party payment gateway, and the theme. Work out the cost over three years, next to the cost of a custom build.'] },
      { h: 'Payments, COD and GST', p: ['Indian customers expect UPI, cards and wallets through gateways such as Razorpay, PayU or Cashfree, and many still choose cash on delivery. COD needs rules: order limits, phone confirmation for new customers and a way to block repeat refusals.', 'Every order needs a GST invoice with the right HSN code and place of supply. Check that your store, or an app, produces them correctly, and that the numbers match your accounts.'] },
      { h: 'When a custom store pays off', list: ['B2B or wholesale pricing that depends on the customer, quantity or contract.', 'A marketplace with several sellers and payouts.', 'Products configured from many options, or made to order.', 'Stock and orders that must sync with your ERP or Tally in real time.', 'App fees and workarounds that already cost more than a build would.'] },
      { h: 'The middle path: headless', p: ['You can keep Shopify for products, checkout and orders and build your own front end on top of it. You get a faster, fully custom site while Shopify still handles payments and security. It costs more than a theme and less than a full build.'] },
      { h: 'Shipping and returns', p: ['Aggregators such as Shiprocket connect one store to several couriers and print labels. Whichever platform you pick, set up pincode checks, delivery estimates and a clear returns flow before launch. Returns handled by phone and spreadsheet are where many stores lose money.'] },
      { h: 'How we would decide', p: ['List your last month\'s orders and every manual step behind them. If Shopify and two or three apps cover them, start there. If the important steps happen outside the store, those steps are what a [custom e-commerce build](/services/ecommerce-development) should handle. Our [fashion e-commerce case study](/work/fashion-ecommerce-platform) shows one such build.'] },
    ],
  },
  {
    slug: 'website-redesign-without-losing-seo',
    seoTitle: 'Website Redesign Without Losing SEO',
    title: 'Redesigning Your Website Without Losing Google Rankings',
    description:
      'An SEO checklist for a website redesign: URL inventory, 301 redirects, keeping content that ranks, staging, launch checks and Search Console.',
    date: '2026-12-21',
    service: 'web-development',
    intro:
      'A new website can lose half its search traffic overnight, and it is almost always avoidable. Rankings belong to addresses and content. Keep those, or point the old ones clearly to the new, and Google follows.',
    faqs: [
      { q: 'Will a redesign always drop my rankings?', a: 'No. A short wobble of a few weeks is normal while Google recrawls. Large, lasting drops usually come from changed addresses without redirects, removed content or a site that was left blocked from search.' },
      { q: 'Should I keep my old URLs?', a: 'If they are clean and readable, yes: keeping them is the safest option. If you must change them, redirect each old address to the closest new page with a permanent 301 redirect.' },
      { q: 'How long should redirects stay in place?', a: 'Treat them as permanent. Links from other sites and bookmarks point to the old addresses for years.' },
    ],
    sections: [
      { h: 'List every page that matters', p: ['Before design starts, export your pages from Google Search Console with their clicks and impressions, and crawl the current site to get every address. Mark the pages that bring traffic, leads or links. Those are the pages you cannot afford to lose.'] },
      { h: 'Map old addresses to new ones', p: ['For every old URL, write down the new URL it becomes. Where pages are merged, point them to the page that now covers the topic. Do not send everything to the home page: Google treats that much like a missing page.', 'Set up the redirects as permanent 301s on the server, and test the full list before launch.'] },
      { h: 'Keep the content that ranks', p: ['A cleaner design often trims text, and that text was often why the page ranked. Keep the headings, answers and detail on your best pages, and keep their titles and meta descriptions unless you have a reason to change them.'] },
      { h: 'Keep the staging site out of Google', p: ['Protect the test site with a password, so it never gets indexed. Then check on launch day that the live site does not carry over a noindex tag or a robots.txt rule blocking search engines. This one mistake causes more lost rankings than any other.'] },
      { h: 'Carry over the technical details', list: ['Canonical tags pointing to the new addresses.', 'An updated XML sitemap, submitted in Search Console.', 'Structured data such as organisation, breadcrumbs, FAQs and products.', 'Image alt text, internal links and the analytics tag.', 'Fast pages on mobile: check Core Web Vitals before launch, not after.'] },
      { h: 'The first four weeks', p: ['Watch Search Console daily at first: pages indexed, crawl errors and 404s. Fix any missing redirect as soon as it shows up. Compare clicks for your key pages against the weeks before launch. If you also changed domain, use the Change of Address tool in Search Console.'] },
      { h: 'Plan SEO into the project', p: ['SEO is cheapest at the start of a redesign, when addresses and page templates are still on paper. If you are also changing platform, compare [Next.js and WordPress for a business website](/blog/nextjs-vs-wordpress-business-website) first. We include the URL map and redirects in our [web development](/services/web-development) projects, and our [SEO and digital growth](/services/digital-growth) work picks up from there.'] },
    ],
  },
  {
    slug: 'reduce-aws-cloud-costs',
    location: 'usa',
    seoTitle: 'How to Cut Your AWS Bill: 7 Checks',
    title: 'How to Cut Your AWS Bill: Checks for Startups and Small Teams',
    description:
      'Ways startups and small teams cut AWS costs: idle resources, rightsizing, night schedules, Savings Plans, storage, data transfer and budget alerts.',
    date: '2026-12-21',
    service: 'cloud-devops',
    intro:
      'Cloud bills grow quietly: a test server left running, logs kept forever, a database sized for a launch that never came. Most small teams can cut a meaningful share of their AWS bill without touching their product. These are the checks we run first.',
    faqs: [
      { q: 'How much can we usually save?', a: 'It depends on how the account has been run. Accounts that have never been reviewed often have idle resources and oversized servers that are easy to remove. Measure first in Cost Explorer, then decide.' },
      { q: 'Should we buy Savings Plans straight away?', a: 'Not before cleaning up. Commit only to the steady usage that remains after you remove waste and rightsize, or you lock in paying for things you do not need.' },
      { q: 'Is moving to another cloud cheaper?', a: 'Rarely, once migration work is counted. Most savings come from how resources are used, which is the same problem on any cloud.' },
    ],
    sections: [
      { h: 'Find out where the money goes', p: ['Open Cost Explorer and group the last three months by service, then by region. Most bills are dominated by a few lines: compute, databases, storage and data transfer. Start with the largest, not the most interesting.', 'Tag resources by project and environment, so next month you can see what production, staging and experiments each cost.'] },
      { h: 'Remove what nobody uses', list: ['Stopped or forgotten servers, and disks left behind after servers were deleted.', 'Old snapshots and machine images.', 'Load balancers and databases from finished experiments.', 'Unused public IPv4 addresses, which AWS now charges for.', 'Resources running in a region nobody remembers choosing.'] },
      { h: 'Rightsize what stays', p: ['Look at CPU and memory use over a few weeks. A server that never goes above 15% can usually move to a smaller size. AWS Compute Optimizer suggests sizes from real usage. Newer instance types, including Graviton, often give more for less money, but check that your software supports them.'] },
      { h: 'Switch off test environments at night', p: ['Development and staging rarely need to run evenings and weekends. Scheduling them to stop outside working hours removes a large share of their running time. Containers and serverless functions that scale to zero help in the same way.'] },
      { h: 'Storage, logs and data transfer', p: ['Set lifecycle rules to move old files to cheaper storage classes and delete what you no longer need. Set a retention period on CloudWatch logs instead of keeping them forever.', 'Check data transfer and NAT Gateway charges, which surprise many teams. Traffic between availability zones and out to the internet costs money; a CDN in front of your site often reduces it.'] },
      { h: 'Commit only after cleaning up', p: ['Once usage is steady, Savings Plans or reserved capacity reduce the price of compute you will use anyway. Commit to a level below your current baseline, and review it every few months.'] },
      { h: 'Keep it from creeping back', p: ['Set AWS Budgets alerts for the whole account and for each environment, so a mistake shows up in days, not at month end. Review the bill monthly for twenty minutes. If you want a second pair of eyes, our [cloud and DevOps team](/services/cloud-devops) reviews accounts for [US companies](/locations/usa) and others.'] },
    ],
  },
  {
    slug: 'real-estate-crm-dubai',
    location: 'dubai',
    seoTitle: 'Real Estate CRM for Dubai Brokers',
    title: 'CRM for Real Estate Brokers in Dubai: What It Needs to Handle',
    description:
      'What a Dubai real estate CRM should handle: portal and WhatsApp leads, fast agent assignment, listings and permits, off-plan payments and commissions.',
    date: '2026-12-21',
    service: 'crm-development',
    intro:
      'A Dubai brokerage can receive hundreds of enquiries a week from portals, ads and WhatsApp, and the agent who replies first usually wins. A CRM decides whether those leads become viewings or disappear into personal phones.',
    faqs: [
      { q: 'Can a CRM pull leads from Property Finder, Bayut and Dubizzle?', a: 'Usually, yes. Portals offer lead notifications by email, webhook or API depending on your account. A CRM can read these and create a lead with the listing it came from.' },
      { q: 'Should a brokerage buy a CRM or build one?', a: 'Ready-made real estate CRMs suit many brokerages. Custom makes sense when you also run off-plan sales with payment plans, manage properties, or want the CRM tied closely to your own website and reports.' },
      { q: 'How do we keep leads when an agent leaves?', a: 'Keep all conversations and contacts in company systems, not personal phones. Use a shared WhatsApp Business setup connected to the CRM, and reassign the agent\'s leads on the day they leave.' },
    ],
    sections: [
      { h: 'Every lead in one place', p: ['Leads arrive from property portals, your website, Meta and Google ads, WhatsApp and walk-ins. The CRM should capture all of them automatically, with the listing or campaign each came from. Without that, you cannot tell which portal or ad is worth its cost.'] },
      { h: 'Speed of response', p: ['Assign each lead to an agent within seconds, by area, language, property type or rotation. Alert the agent on their phone, and move the lead to someone else if nobody responds within the time you set. Track first-response time per agent; it is one of the most useful numbers a brokerage can watch.'] },
      { h: 'WhatsApp is the main channel', p: ['Most buyers and tenants want to talk on WhatsApp. Connect it to the CRM so messages are saved against the lead and stay with the company. Our guide to [WhatsApp chatbots for business](/blog/whatsapp-ai-chatbot-for-business) explains the platform, its rules and how an assistant can answer basic questions first.'] },
      { h: 'Listings and compliance', p: ['Keep listings in the CRM with owner details, documents and status, and publish to portals from one place. Property advertising in Dubai needs the right permits and licensed agents, so store permit and agent registration numbers with each listing. Check current Dubai Land Department and RERA requirements with your compliance adviser.'] },
      { h: 'Off-plan and payment plans', p: ['Off-plan deals carry payment schedules over months or years. A CRM that tracks each instalment, sends reminders and shows what is due across all buyers saves a great deal of spreadsheet work. This is where ready-made CRMs most often fall short.'] },
      { h: 'Commissions and reports', list: ['Commission splits between agents, teams and referral partners.', 'Leads, viewings, offers and deals per agent and source.', 'Cost per lead and cost per deal for each portal and campaign.', 'Rental renewals coming up in the next ninety days.'] },
      { h: 'Data protection', p: ['UAE federal data protection law sets rules on collecting and using personal data, and some free zones have their own. Collect only what you need, control which agents see which clients, and keep an export and deletion process ready. Ask your legal adviser which rules apply to your licence.'] },
      { h: 'Choosing the setup', p: ['Start by writing down how a lead becomes a deal in your brokerage today. If a ready-made CRM fits it, use it; our comparison of [custom and ready-made CRMs](/blog/custom-crm-vs-ready-made-crm) will help. If not, we build [custom CRMs](/services/crm-development) for brokerages and other businesses [in Dubai](/locations/dubai).'] },
    ],
  },
  {
    slug: 'ai-automation-for-small-business-uk',
    location: 'uk',
    seoTitle: 'AI Automation for UK Small Businesses',
    title: 'AI Automation for UK Small Businesses: Where It Pays Off',
    description:
      'Where AI automation pays off for UK small businesses: inbox, invoices into Xero or QuickBooks, quotes and support, plus UK GDPR points and costs.',
    date: '2026-12-21',
    service: 'ai-automation',
    intro:
      'For a small business, AI is most useful on the dull, repetitive work that eats an hour of everyone\'s day. It is least useful as a big project with a vague goal. These are the jobs where we see it pay off, and the UK rules to keep in mind.',
    faqs: [
      { q: 'Is it legal to use AI with customer data in the UK?', a: 'Yes, if you follow UK GDPR: have a lawful basis, tell people how their data is used, limit what you send, and have a proper agreement with the AI provider. For high-risk uses, carry out a data protection impact assessment.' },
      { q: 'Will AI replace staff in a small business?', a: 'In practice it usually removes tasks, not people. Staff spend less time on copying, sorting and first drafts, and more on customers and decisions.' },
      { q: 'How much does AI automation cost to run?', a: 'AI services are charged by use, so the cost depends on volume and how much text each task involves. Measure the cost per task during a pilot and compare it with the staff time it saves.' },
    ],
    sections: [
      { h: 'Jobs where AI earns its keep', list: ['Sorting the shared inbox and drafting replies to common questions.', 'Reading supplier invoices and receipts and preparing them for Xero or QuickBooks.', 'Turning call or meeting notes into summaries and follow-up tasks.', 'Drafting quotes and proposals from your own templates and price list.', 'Answering customer questions on your website from approved content.', 'Qualifying new enquiries and passing good leads to the right person.'] },
      { h: 'Connect it to the tools you already use', p: ['Most of the value comes from linking AI to software you have: Microsoft 365 or Google Workspace, your accounting package, CRM and website forms. A tool that needs copying and pasting will be dropped within a month. One that works inside your inbox or CRM gets used.'] },
      { h: 'Keep a person in the loop', p: ['Start with AI drafting and a person approving. Let it act alone only on work it gets right consistently, and never on refunds, legal commitments or anything that cannot be undone. Our guide to [starting with AI agents](/blog/ai-agents-for-business-where-to-start) walks through this step by step.'] },
      { h: 'UK GDPR points to settle first', list: ['Know which personal data each automation sends to the AI service.', 'Check where the provider processes data and whether it uses it for training.', 'Sign the provider\'s data processing terms.', 'Update your privacy notice to describe the processing.', 'Do a data protection impact assessment for high-risk uses, as the ICO advises.'] },
      { h: 'Count the cost honestly', p: ['There is a build cost to connect systems and test the automation on your real data, and a running cost per use. Compare both with the hours the task takes today. A task done ten times a day is a better candidate than one done ten times a year.'] },
      { h: 'A safe way to start', p: ['Pick one task with plenty of real examples and an easy way to check the result. Run it for four weeks with approval, measure time saved and errors, then decide whether to extend it. If you use an outside team, our [UK GDPR checklist for outsourcing](/blog/outsourcing-software-development-uk-gdpr) covers the contract side. We build [AI automation](/services/ai-automation) for [UK businesses](/locations/uk) this way.'] },
    ],
  },
  {
    slug: 'whatsapp-ai-chatbot-for-business',
    location: 'india',
    seoTitle: 'WhatsApp AI Chatbot for Business: Costs',
    title: 'WhatsApp AI Chatbot for Business: How It Works and What It Costs to Run',
    description:
      'How a WhatsApp AI chatbot works on the WhatsApp Business Platform: setup, Meta message charges, AI costs, opt-in rules and human handover.',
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
      { h: 'The pieces involved', p: ['A business WhatsApp chatbot runs on the WhatsApp Business Platform, the API version of WhatsApp. You connect a phone number to it, either directly through Meta or through a provider, and verify your business with Meta.', 'Behind the number sits your software: it receives each message, decides what to do, asks an AI model for help where useful, and replies. It can also look things up in your [CRM](/services/crm-development), booking system or order database. Restaurants use the same setup to take [direct food orders on WhatsApp](/blog/restaurant-online-ordering-system-india).'] },
      { h: 'What it should do first', list: ['Answer the questions your team gets every day: prices, timings, location, documents needed.', 'Collect the details of a new enquiry and pass it to the right person.', 'Give order, booking or appointment status from your own system.', 'Send reminders and confirmations the customer has agreed to receive.'] },
      { h: 'Where a person must take over', p: ['Complaints, refunds, unusual requests and anything the bot is unsure about should go to a person, with the conversation so far attached. Tell customers how to reach a human, and make sure someone actually replies during working hours.'] },
      { h: 'The running cost has two parts', p: ['First, Meta charges for certain messages. Marketing, utility and authentication template messages are charged at rates that depend on the category and the customer\'s country. Replies inside the customer service window, which opens when the customer messages you, are generally free. Meta changes these rules from time to time, so check its current pricing page.', 'Second, the AI model is charged by usage. Short answers cost little; long conversations with many lookups cost more. Measure the cost per resolved conversation during a pilot before rolling it out.'] },
      { h: 'Rules worth knowing before launch', list: ['Customers must opt in before you send them messages they did not ask for.', 'Messages you start, outside the service window, must use templates that Meta approves.', 'Spammy or misleading messages lower your quality rating and can limit your number.', 'Store chat data with the same care as any other personal data.'] },
      { h: 'A sensible way to start', p: ['Pick one job, such as answering pre-sales questions, and run the bot on it for a few weeks. Read real conversations every week, correct its knowledge, and only then add more jobs. Our guide to [starting with AI agents](/blog/ai-agents-for-business-where-to-start) uses the same approach for work beyond WhatsApp. A bot that does one thing reliably earns more trust than one that tries to do everything.'] },
    ],
  },
  {
    slug: 'ecommerce-website-development-uae',
    location: 'dubai',
    seoTitle: 'E-commerce Website in the UAE: A Guide',
    title: 'E-commerce Website for the UAE: Payments, VAT and Delivery',
    description:
      'Building an e-commerce website in the UAE: trade licence, payment gateways, Tabby and Tamara, cash on delivery, 5% VAT, addresses and Arabic.',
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
      { h: 'English and Arabic', p: ['A bilingual store needs both languages in the product data, not only in the menus. Plan Arabic product names, descriptions and search terms, and test the right-to-left layout on phones. Our guide to [building a bilingual Arabic and English app](/blog/arabic-english-app-development-dubai) covers the layout work in detail.'] },
      { h: 'A short pre-launch checklist', list: ['Gateway approved and tested with real cards, including refunds.', 'Prices in AED with VAT included.', 'Delivery fees shown before checkout.', 'Cash on delivery rules decided.', 'Returns policy written in plain language.', 'Order confirmations on email and WhatsApp.'] },
    ],
  },
  {
    slug: 'hire-dedicated-developers-from-india',
    location: 'uk',
    seoTitle: 'Hire Dedicated Developers from India',
    title: 'Hiring Dedicated Developers from India: A Guide for UK and US Startups',
    description:
      'How UK and US startups hire dedicated developers from India: team or fixed project, contracts, code ownership, overlap hours and a paid trial.',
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
      { h: 'Dedicated team or fixed project?', p: ['A fixed project suits a defined piece of work: a first version, an integration, a rebuild. A dedicated team suits a product that keeps evolving, where you want the same people learning your codebase month after month.', 'Many startups begin with a fixed [first version](/blog/mvp-development-what-to-include), then keep the people who built it as a dedicated team.'] },
      { h: 'Meet the actual developers', p: ['Interview the people who will write your code, not only the account manager. Ask them to talk through something they built recently and a mistake they learned from. Ask who replaces them if they leave.'] },
      { h: 'Make them part of your team', list: ['Give them access to your repository, tickets and team chat, not a separate channel.', 'Include them in planning and demos.', 'Review their code the same way you review your own team\'s.', 'Share the reason behind features, not only the specification.'] },
      { h: 'Get the paperwork right', p: ['The contract should cover intellectual property assignment, confidentiality, data protection, payment terms, notice periods and handover on exit. UK companies handling personal data need a data processing agreement as well; our [UK GDPR checklist for outsourcing](/blog/outsourcing-software-development-uk-gdpr) lists what to cover. Your own lawyer should review it.'] },
      { h: 'Plan the time difference', p: ['India is 4.5 to 5.5 hours ahead of London and 9.5 to 10.5 hours ahead of New York. With the UK, the overlap is comfortable. With the US, fix a daily overlap window and ask for a written update at the end of each Indian working day, so your morning starts with progress rather than questions.'] },
      { h: 'Start with a paid trial', p: ['Two to four weeks on real, bounded work tells you how the team communicates, estimates and handles unclear requirements. Judge them on how they raise problems as much as on the code.'] },
    ],
  },
  {
    slug: 'erp-for-small-manufacturers-india',
    location: 'india',
    seoTitle: 'ERP for Small Manufacturers in India',
    title: 'ERP for Small Manufacturers in India: When Tally Is Not Enough',
    description:
      'When an Indian manufacturer outgrows Tally and spreadsheets, what an ERP should cover, GST e-invoicing and e-way bills, and keeping Tally for accounts.',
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
      { h: 'Keep Tally, connect it', p: ['You do not have to move your accounts. A common setup keeps Tally for the books and connects the [ERP](/services/erp-development) to it, so sales, purchases and stock values arrive in Tally without double entry. How the connection works depends on your Tally version and hosting, so check that first.'] },
      { h: 'Built for the shop floor', p: ['Supervisors will use the ERP on a tablet or phone, often with gloves, noise and a weak signal. Large buttons, few fields, barcode scanning and Hindi labels make the difference between data that is entered and data that is skipped.'] },
      { h: 'Roll it out in stages', p: ['Start with stock and purchase, because accurate stock is what everything else depends on. Then add production, then costing. Each stage should be working and trusted before the next one starts.'] },
    ],
  },
  {
    slug: 'mobile-app-development-bhopal',
    location: 'bhopal',
    seoTitle: 'Mobile App Development in Bhopal',
    title: 'Mobile App Development in Bhopal: What to Ask Before You Hire',
    description:
      'Questions to ask before hiring an app developer in Bhopal: do you need an app, Android or iPhone, hidden parts, ownership and support costs.',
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
      { h: 'Do you need an app at all?', p: ['An app is worth it when customers use it often: ordering, booking, tracking, learning or managing staff in the field. If people will visit once or twice, a fast [mobile website](/services/web-development) is cheaper and easier to find on Google.'] },
      { h: 'Android, iPhone or both?', p: ['Most customers in Bhopal use Android phones, many of them entry-level models. Starting on Android often makes sense. Cross-platform frameworks such as [Flutter and React Native](/blog/flutter-vs-react-native) let one codebase run on both, which keeps the iPhone option open at a lower cost.'] },
      { h: 'Ask about the parts you do not see', list: ['The admin panel where your team manages orders, users and content.', 'The server and database, and who pays for hosting.', 'Push notifications, payments and SMS or WhatsApp messages.', 'Hindi and English text.', 'Testing on low-cost Android phones and slow networks.'] },
      { h: 'Ownership questions', list: ['Will the Play Store and App Store accounts be in my business name?', 'Will I receive the full source code?', 'Who owns the server and domain accounts?', 'What happens if we stop working together?'] },
      { h: 'Look at apps they have published', p: ['Ask for apps you can download and try today. Check how they open on an ordinary phone, how they handle no internet, and how recently they were updated.'] },
      { h: 'Plan for after launch', p: ['Agree in writing what support costs each month or year: hosting, store updates, bug fixes and small changes. An app that is not updated will eventually stop meeting store requirements.'] },
    ],
  },
  {
    slug: 'mvp-development-what-to-include',
    location: 'usa',
    seoTitle: 'MVP Development: What to Build First',
    title: 'Building an MVP: What to Include in the First Version',
    description:
      'What to include in an MVP and what to leave out: the one core job, manual steps, security basics, analytics and how to judge the result.',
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
      { h: 'Plan the second version now', p: ['Keep a list of everything you cut. It is also the clearest way to [control what the build costs](/blog/custom-software-development-cost). After launch, real usage will tell you which items matter. Usually it is fewer than expected, and something nobody predicted takes their place.'] },
    ],
  },
  {
    slug: 'arabic-english-app-development-dubai',
    location: 'dubai',
    seoTitle: 'Arabic and English App Development',
    title: 'Building a Bilingual Arabic and English App for Dubai',
    description:
      'Building a bilingual Arabic and English app for Dubai: right-to-left layout, fonts, mixed text, forms, translation, hreflang and a launch checklist.',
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
      { h: 'A checklist before launch', list: ['Every screen checked in both directions, on a phone.', 'Mixed text tested: Arabic sentences with numbers, codes and English brand names.', 'Arabic copy approved by a native speaker.', 'AED prices and 5% VAT shown correctly (see our guide to [e-commerce in the UAE](/blog/ecommerce-website-development-uae)).', 'Language choice remembered between visits.'] },
    ],
  },
  {
    slug: 'outsourcing-software-development-uk-gdpr',
    location: 'uk',
    seoTitle: 'Outsourcing Software from the UK: GDPR',
    title: 'Outsourcing Software Development from the UK: A GDPR Checklist',
    description:
      'A UK GDPR checklist for outsourcing software development: controller and processor, DPAs, test data, hosting region, transfers and breaches.',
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
      { h: 'Own the accounts and the code', p: ['Keep the cloud account, repository and domain in your company name, with the supplier invited as a user. The same checks apply when you add [AI automation to a UK small business](/blog/ai-automation-for-small-business-uk). If you change supplier, you remove their access and nothing is held hostage. For setting up the team itself, see [hiring dedicated developers from India](/blog/hire-dedicated-developers-from-india).'] },
      { h: 'Questions to ask any offshore team', list: ['Who will be able to see personal data, and from where?', 'Will you sign our data processing agreement?', 'Which cloud region will you host in?', 'How do you handle test data?', 'How soon will you tell us about a security incident?'] },
    ],
  },
  {
    slug: 'software-for-small-business-in-bhopal',
    location: 'bhopal',
    seoTitle: 'Software for Small Businesses in Bhopal',
    title: 'Which Software Does a Small Business in Bhopal Actually Need?',
    description:
      'What a small Bhopal business needs first: Google Business Profile, a small website, GST billing and stock, enquiry tracking, and when an app helps.',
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
      { h: 'When a website is worth it', p: ['A small, fast [website](/services/web-development) pays off when customers compare options before calling: clinics, coaching institutes, hotels, interior designers, builders and B2B suppliers. It should list your services, show real photos, give your location and have a WhatsApp button. Five good pages beat thirty empty ones.'] },
      { h: 'Billing and stock', p: ['If you still write bills by hand or track stock in a register, GST-ready billing software is usually the first real saving. Many ready-made tools are good enough for one shop. Custom software makes sense when you have several branches, a warehouse, special pricing rules or a process the ready-made tools cannot follow.'] },
      { h: 'An app, or not?', p: ['Customers rarely install an app for a business they visit once a month. An app is worth building when people order or book often, such as food, groceries, salons or [a coaching institute with daily updates](/blog/coaching-institute-app-bhopal). Otherwise a mobile-friendly website does the same job for less. If you do need one, read [what to ask before hiring an app developer in Bhopal](/blog/mobile-app-development-bhopal).'] },
      { h: 'Keeping track of enquiries', p: ['If leads come from calls, WhatsApp, Instagram and walk-ins, they get lost. A simple [CRM](/blog/custom-crm-vs-ready-made-crm), even a shared sheet at first, that records every enquiry and the next follow-up date often brings in more business than advertising does.'] },
      { h: 'A sensible order', list: ['Google Business Profile and reviews.', 'A small website with WhatsApp contact.', 'Billing and stock software.', 'Enquiry tracking or a CRM.', 'An app or custom system, once the basics work.'] },
      { h: 'Get help locally', p: ['A team in Bhopal can visit, see how your counter, kitchen or office actually works, and train your staff in person in Hindi or English. Ask any company you speak to for a small first step, not a large package.'] },
    ],
  },
  {
    slug: 'custom-software-development-cost',
    seoTitle: 'What Decides Custom Software Cost?',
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
      { h: 'Integrations with other systems', p: ['Connecting to a well-documented payment gateway is routine. Connecting to an old accounting system with no documentation can take longer than building a whole module. List every outside system, and find out who can give technical access to it. Our [Money Box cashback platform](/work/money-box-cashback-platform), for example, brings more than twelve affiliate platforms into one product.'] },
      { h: 'The state of your data', p: ['Old records often contain duplicates, missing fields and several spellings of the same product. Cleaning them takes time from both sides. If a quote does not mention data migration, ask whether it is included.'] },
      { h: 'Rules and exceptions', p: ['"Manager approves the discount" is simple. "Manager approves, unless it is above the limit, or the customer is on a special contract, or it is month end" is not. Exceptions are where much of the work hides, so write them down early.'] },
      { h: 'Design, security and compliance', p: ['A tool for ten employees can use standard components. A product that customers pay for needs more design work and more testing. Health, payment and personal data bring legal requirements that affect hosting, logging and access; our guide to [clinic management software in India](/blog/clinic-management-software-india) covers the health side.'] },
      { h: 'What happens after launch', p: ['Software keeps costing money after it goes live: hosting, security updates, fixes and improvements. Ask for an estimate of the yearly running cost next to the build cost, and check [what a maintenance contract should include](/blog/software-maintenance-contract-what-to-include). The cheapest build is sometimes the most expensive to keep.'] },
      { h: 'Fixed price or time and materials?', p: ['A fixed price suits a small, well-defined project. The risk sits with the supplier, so the quote includes a margin for the unknown, and changes are charged separately.', 'Time and materials suits a product that will change as you learn. You pay for the work done, so you need regular demos and the right to stop. Many projects mix the two: a fixed-price discovery stage, then development in short paid stages.'] },
      { h: 'How to get quotes you can compare', list: ['Send every company the same two-page brief.', 'State the problem and the result you want, not only a list of features.', 'Ask what is excluded from the price.', 'Ask which assumptions would change the number.', 'Ask to pay by milestone, with working software at each one.'] },
      { h: 'A smaller first version is the best discount', p: ['The most reliable way to reduce cost is to [build less at first](/blog/mvp-development-what-to-include). Pick the part that solves the most expensive problem, use it, then decide what comes next. Features that looked essential on paper often turn out not to be.'] },
    ],
  },
  {
    slug: 'hire-software-development-company-in-india',
    seoTitle: 'Hire a Software Company in India',
    title: 'How to Hire a Software Company in India: A Checklist',
    description:
      'A checklist for hiring a software development company in India: who does the work, proof, account ownership, contract points, time zones and red flags.',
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
      { h: 'Put these points in the contract', list: ['Who owns the code, and from what moment.', 'Confidentiality, for both sides.', 'Payment by milestone, linked to working software.', 'How changes are requested and priced.', 'What [support and maintenance](/blog/software-maintenance-contract-what-to-include) is included after launch.', 'How either side can end the agreement, and what is handed over.'] },
      { h: 'Plan the time zone properly', p: ['India is 1.5 hours ahead of Dubai, so UAE clients share most of the day. London is 4.5 to 5.5 hours behind, which still leaves a shared morning. For New York the gap is 9.5 to 10.5 hours, depending on daylight saving. That works if you fix an overlap window and insist on written updates. It fails if every question waits for a call.'] },
      { h: 'Start with something small', p: ['A paid trial of two to four weeks tells you more than any proposal. Choose a real piece of work with a clear finish. Watch how the team handles unclear requirements and bad news.'] },
      { h: 'Red flags', list: ['A firm price before anyone has asked about your users (see [what decides the cost of custom software](/blog/custom-software-development-cost)).', 'Yes to every request, with no questions.', 'No working demo for weeks at a time.', 'Reluctance to give you access to the code.', 'A guarantee of Google rankings or a set number of downloads.'] },
      { h: 'What a good answer sounds like', p: ['Good partners disagree with you sometimes. If a company tells you a feature is not worth its cost, or that a [ready-made tool](/blog/custom-crm-vs-ready-made-crm) would do, it is thinking about your result and not only its invoice.'] },
    ],
  },
  {
    slug: 'ai-agents-for-business-where-to-start',
    seoTitle: 'AI Agents for Business: Where to Start',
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
      { h: 'What makes something an agent', p: ['A chatbot answers. An agent does something: it looks up an order, updates a record, books a slot or drafts a reply in your helpdesk. That ability to act is what makes agents useful, and also why they need limits. On the phone, the same idea becomes an [AI voice agent that answers business calls](/blog/ai-voice-agent-for-business).'] },
      { h: 'Tasks that suit an agent', p: ['Look for work that is frequent, follows a pattern and is easy to check.'], list: ['Answering common customer questions from approved content, for example on [WhatsApp](/blog/whatsapp-ai-chatbot-for-business).', 'Reading invoices, forms or CVs and entering the details.', 'Sorting incoming enquiries and asking the first few questions.', 'Summarising calls and updating the CRM.', 'Finding answers in internal documents.'] },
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
    seoTitle: 'Hotel Booking API Integration Guide',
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
      { h: 'Plan the back office too', p: ['Your team needs to find bookings, resend vouchers, process refunds and compare supplier invoices with payments received. Leave this out and they will be doing it in spreadsheets from the first week. For an example, see the [hotel booking site we built on the TBO API](/work/hotel-booking-platform).'] },
      { h: 'Before you sign with a supplier', list: ['What deposit or credit terms apply?', 'Is there a test environment with realistic data?', 'What certification is needed before going live?', 'What are the request limits?', 'Who do you call when a guest is at reception and the hotel cannot find the booking?'] },
    ],
  },
  {
    slug: 'custom-crm-vs-ready-made-crm',
    seoTitle: 'Custom CRM vs Ready-Made CRM',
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
      { h: 'Choose custom when the CRM is your operation', p: ['Custom starts to make sense when a customer record is only the beginning, as it is for a [real estate brokerage in Dubai](/blog/real-estate-crm-dubai) tracking off-plan payment plans.'], list: ['A sale triggers production, site visits, inspections or donor reports.', 'Pricing depends on rules a standard product cannot express.', 'Many people need access, and per-user fees add up.', 'Data has to stay on infrastructure you control.', 'You already pay for several add-ons to make a standard CRM fit.'] },
      { h: 'Compare the cost over three years', p: ['Comparing a monthly fee with a build price is misleading. Look at three years for both.'], list: ['Ready-made: licences for every user, add-ons, setup, and staff time spent on workarounds.', 'Custom: build, hosting, maintenance and improvements.'] },
      { h: 'The middle path', p: ['You can keep a standard CRM for the sales pipeline and [build only what is missing](/services/crm-development), connected through its API. Quotation tools, customer portals and reporting are common examples. It is cheaper than a full build, and easy to undo if your needs change.'] },
      { h: 'A quick test', p: ['Write down your last ten sales, step by step, including what happened after the customer said yes. Then try to run two of them through a free trial of a ready-made CRM.', 'If it fits with small changes, buy it. If you keep leaving the tool to do the important part somewhere else, that part is what you should build.'] },
      { h: 'Whichever you choose', p: ['Give one person responsibility for the CRM. Keep required fields to a minimum. Make sure the team gets something back, such as reminders or a faster quote. A CRM that only helps the manager will be empty within three months.'] },
    ],
  },
];

export const getPost = (slug) => POSTS.find((p) => p.slug === slug);

/* Plain text of a post, links reduced to their words. */
export const postText = (post) =>
  [post.intro, ...post.sections.flatMap((s) => [s.h, ...(s.p || []), ...(s.list || [])])]
    .map(plain)
    .join(' ');

export const readingMinutes = (post) =>
  Math.max(1, Math.round(postText(post).split(/\s+/).length / 220));

/* Guides on the same service first, then the same market, then the newest.
   The sort is stable, so ties keep POSTS order (newest first). */
export const relatedPosts = (post, count = 3) =>
  POSTS.filter((p) => p.slug !== post.slug)
    .map((p) => ({
      p,
      score: (p.service === post.service ? 2 : 0) + (post.location && p.location === post.location ? 1 : 0),
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, count)
    .map(({ p }) => p);
