/* One entry per /locations/[slug] page. Each must stay genuinely different:
   near-identical city pages are treated by Google as doorway pages. The only
   office is in Bhopal, so no other page may imply a local office. */
export const LOCATIONS = [
  {
    slug: 'usa',
    name: 'USA',
    area: { '@type': 'Country', name: 'United States' },
    title: 'Custom Software Development for US Companies',
    description:
      'An India-based software team for US companies: custom software, AI agents, web and mobile apps, with clear contracts and planned time-zone overlap.',
    h1: 'A software team for US companies, without the guesswork.',
    lede: 'We work with US businesses remotely from India, with agreed overlap hours and everything important in writing.',
    facts: [
      { term: 'Time difference', text: 'India is 9.5 to 10.5 hours ahead of New York. Calls fit your morning, and work continues overnight.' },
      { term: 'Where we are', text: 'Our team is in Bhopal, India, and works with US clients remotely.' },
      { term: 'How to start', text: 'A free call, an NDA if you want one, then a written scope.' },
    ],
    sections: [
      {
        h: 'How the time difference works in practice',
        p: [
          'The gap is large, so we plan around it. We agree a fixed overlap window, normally your morning and our evening, for calls and decisions. Outside it, you get a written update covering what was finished, what is next and what we need from you.',
          'Done well, this gives you progress to review at the start of the day. Done badly, one unanswered question costs a full day. That is why we put open questions at the top of each update.',
        ],
      },
      {
        h: 'Contracts, ownership and compliance',
        p: [
          'Before work starts we agree scope, payment milestones, confidentiality and who owns the code. Your lawyer is welcome to propose the paperwork.',
          'If your product touches health records, payments or personal data from states such as California, raise it on the first call. HIPAA, PCI DSS and state privacy laws affect architecture and hosting, and they are much cheaper to plan for than to add later.',
        ],
      },
      {
        h: 'What US clients should check before hiring offshore',
        p: [
          'Ask any offshore team, including us, the same questions. Who exactly will write the code? How often will we see working software? Are the repository and cloud accounts in our name? What happens if we want to stop?',
          'Clear answers to those four tell you more than an hourly rate does.',
        ],
      },
    ],
    posts: ['ai-voice-agent-for-business', 'reduce-aws-cloud-costs', 'mvp-development-what-to-include', 'hire-dedicated-developers-from-india', 'hire-software-development-company-in-india', 'flutter-vs-react-native'],
    services: ['ai-automation', 'custom-software-development', 'web-development', 'mobile-app-development'],
    faqs: [
      { q: 'Do you have an office in the USA?', a: 'No. Our team is based in Bhopal, India, and works with US clients remotely, with overlap hours agreed at the start.' },
      { q: 'Will we speak directly to the developers?', a: 'Yes. You have a main contact, and the people doing the work join calls when the discussion is technical.' },
      { q: 'Can you work alongside our in-house team?', a: 'Yes. We can take a separate piece of work, or join your repository, tickets and code reviews.' },
    ],
  },
  {
    slug: 'uk',
    name: 'UK',
    area: { '@type': 'Country', name: 'United Kingdom' },
    title: 'Software Development Company for UK Businesses',
    description:
      'An India-based software team for UK businesses: custom software, AI automation, web and mobile apps, built with UK GDPR in mind and a shared working afternoon.',
    h1: 'A software team for UK businesses, a few hours ahead.',
    lede: 'We build custom software, web apps and AI automation for companies in the UK, working remotely from India with a real overlap in the working day.',
    facts: [
      { term: 'Time difference', text: 'India is 5.5 hours ahead of London in winter and 4.5 hours in summer. Your morning is our afternoon.' },
      { term: 'Where we are', text: 'Our team is in Bhopal, India, and works with UK clients remotely.' },
      { term: 'How to start', text: 'A free call, an NDA if you want one, then a written scope priced in GBP.' },
    ],
    sections: [
      {
        h: 'A working day that overlaps',
        p: [
          'Unlike the US, the UK shares several hours of the working day with India. Calls fit your morning, questions get answered the same day, and work finished in our afternoon is waiting for you to review before lunch.',
          'We agree a regular call slot at the start and send a short written update after each working day, so nothing depends on memory.',
        ],
      },
      {
        h: 'UK GDPR and where your data lives',
        p: [
          'If your software handles personal data about people in the UK, UK GDPR and the Data Protection Act 2018 apply. In practice that shapes consent, retention, access requests and where data is hosted.',
          'We normally host UK client systems in a UK or EU cloud region, keep access to production data limited and logged, and can work under a data processing agreement your side provides. Your data protection adviser should confirm what applies to you.',
        ],
      },
      {
        h: 'Fitting the tools UK businesses already use',
        p: [
          'Most UK projects connect to something that is already there: Xero, QuickBooks or Sage for accounts, Stripe or GoCardless for payments, and Microsoft 365 or Google Workspace for everyday work. VAT-registered businesses also keep digital records under Making Tax Digital, so billing software should keep its figures clean and exportable.',
          'We start by mapping those connections, because they usually decide the shape of the build more than the screens do. [AI automation for UK small businesses](/blog/ai-automation-for-small-business-uk) pays off for the same reason: it works inside those tools.',
        ],
      },
    ],
    posts: ['ai-automation-for-small-business-uk', 'outsourcing-software-development-uk-gdpr', 'hire-dedicated-developers-from-india', 'mvp-development-what-to-include', 'website-redesign-without-losing-seo', 'reduce-aws-cloud-costs'],
    services: ['custom-software-development', 'ai-automation', 'web-development', 'crm-development'],
    faqs: [
      { q: 'Do you have an office in the UK?', a: 'No. Our team is based in Bhopal, India, and works with UK clients remotely. With a 4.5 to 5.5 hour difference, same-day calls are easy to arrange.' },
      { q: 'Can you invoice in pounds?', a: 'Yes. We can quote and invoice in GBP, with payment milestones agreed before work starts.' },
      { q: 'Who owns the code?', a: 'You do. The repository and cloud accounts can sit in your name from the first day, and ownership is written into the contract.' },
    ],
  },
  {
    slug: 'dubai',
    name: 'Dubai',
    area: { '@type': 'City', name: 'Dubai' },
    title: 'Software Development Company for Dubai',
    description:
      'Custom software, e-commerce, CRM and AI automation for businesses in Dubai and the UAE, with English and Arabic interfaces and a shared working day.',
    h1: 'Software for Dubai businesses, in English and Arabic.',
    lede: 'We build web, mobile and AI systems for companies in Dubai and across the UAE, working from India almost in your time zone.',
    facts: [
      { term: 'Time difference', text: 'Dubai is 1.5 hours behind India, so we share most of the working day.' },
      { term: 'Languages', text: 'Interfaces can be built in English and Arabic, with proper right-to-left layouts.' },
      { term: 'Where we are', text: 'Our team is in Bhopal, India, and works with UAE clients remotely.' },
    ],
    sections: [
      {
        h: 'Arabic is a layout, not just a translation',
        p: [
          'A bilingual product needs more than translated text. Menus, forms, tables, icons and progress steps all have to mirror for right-to-left reading, while numbers, phone fields and product codes often stay left to right.',
          'We plan for this in the design stage. Adding Arabic to a finished English product usually means reworking most screens.',
        ],
      },
      {
        h: 'Built for how business is done in the UAE',
        p: [
          'That normally includes 5% VAT on invoices, AED pricing, WhatsApp as a main contact channel, and payment gateways that support local cards. The UAE is also phasing in electronic invoicing, so billing software should be designed with structured invoices in mind. Your tax adviser can confirm the dates that apply to you.',
          'If you handle personal data, tell us where it has to be stored and whether you operate in a free zone such as DIFC or ADGM, since they have their own data protection rules.',
        ],
      },
      {
        h: 'Where custom software helps most',
        p: [
          'Trading and retail companies often need e-commerce, inventory and CRM working as one. Hospitality and travel businesses need [booking systems and the supplier integrations behind them](/blog/hotel-booking-api-integration). Service companies gain most from automation, so that enquiries on WhatsApp and the website get an answer at any hour.',
        ],
      },
    ],
    posts: ['real-estate-crm-dubai', 'arabic-english-app-development-dubai', 'ecommerce-website-development-uae', 'whatsapp-ai-chatbot-for-business', 'flutter-vs-react-native', 'website-redesign-without-losing-seo'],
    services: ['ecommerce-development', 'crm-development', 'ai-automation', 'web-development'],
    faqs: [
      { q: 'Do you have an office in Dubai?', a: 'No. Our team is based in Bhopal, India, and works with UAE clients remotely. With a 1.5 hour difference, same-day calls are easy to arrange.' },
      { q: 'Can you build an app in Arabic and English?', a: 'Yes. We build both languages with right-to-left support from the start. We recommend that a native Arabic speaker on your side approves the final wording.' },
      { q: 'Which payment gateways work in the UAE?', a: 'Options include Telr, Network International, PayTabs and Stripe. The best one depends on your licence, business type and bank, so we check eligibility with you first.' },
    ],
  },
  {
    slug: 'india',
    name: 'India',
    area: { '@type': 'Country', name: 'India' },
    title: 'Software Development Company in India',
    description:
      'Software development company in India building custom software, ERP, CRM, e-commerce and booking platforms, with GST, UPI and Indian language support.',
    h1: 'Software made for the way India does business.',
    lede: 'ERP, CRM, e-commerce and booking platforms for growing Indian companies, from a team based in Bhopal.',
    facts: [
      { term: 'Where we are', text: 'Based in Bhopal, working with clients across India.' },
      { term: 'Languages', text: 'We work in Hindi and English, and can build interfaces in other Indian languages.' },
      { term: 'Hours', text: 'Monday to Friday, 9 am to 6 pm, and Saturday, 10 am to 3 pm IST.' },
    ],
    sections: [
      {
        h: 'The details that matter here',
        p: [
          'Business software in India has to handle GST correctly, with the right split between CGST, SGST and IGST, HSN codes, and e-invoices for the companies that need them. It has to take UPI, cope with cash on delivery, and often exchange data with Tally.',
          'It also has to work on an ordinary Android phone with a weak signal, because that is where much of your staff will use it.',
        ],
      },
      {
        h: 'Proof close to home',
        p: [
          "For one client we built a [hotel booking platform](/work/hotel-booking-platform) covering hotels across India, using TBO's hotel API. It went live and started earning revenue.",
          'That kind of project is typical of what we like: complicated data behind the scenes, and a simple screen in front of the customer.',
        ],
      },
      {
        h: 'Growing from spreadsheets and Tally',
        p: [
          'Many Indian companies run well on Tally, Excel and WhatsApp until they open a second branch or warehouse. You do not have to replace everything. Accounting can usually stay where it is, while we build the missing parts for stock, orders, approvals or field staff around it.',
        ],
      },
    ],
    posts: ['restaurant-online-ordering-system-india', 'clinic-management-software-india', 'shopify-vs-custom-ecommerce-website', 'erp-for-small-manufacturers-india', 'whatsapp-ai-chatbot-for-business', 'hire-software-development-company-in-india'],
    services: ['erp-development', 'crm-development', 'ecommerce-development', 'custom-software-development'],
    faqs: [
      { q: 'Can your software connect to Tally?', a: 'In most cases, yes. The method depends on your Tally version and how it is hosted. We check that first, then agree which records sync and how often.' },
      { q: 'Do you work with startups?', a: 'Yes. For a new product we suggest a small first version that tests whether customers want it, before spending on every feature.' },
      { q: 'What about the DPDP Act?', a: 'We design for consent, limited collection and deletion requests, which the Digital Personal Data Protection Act is built around. Your legal adviser should confirm your specific obligations.' },
    ],
  },
  {
    slug: 'bhopal',
    name: 'Bhopal',
    area: { '@type': 'City', name: 'Bhopal' },
    title: 'Software Company in Bhopal, Madhya Pradesh',
    description:
      'Mohfasa IT Solutions is a software company in Bhopal building websites, mobile apps, billing, CRM and ERP software for businesses in Madhya Pradesh.',
    h1: 'A Bhopal software company you can meet in person.',
    lede: 'Websites, apps and business software for companies in Bhopal and across Madhya Pradesh.',
    facts: [
      { term: 'Based in', text: 'Bhopal, Madhya Pradesh 462001' },
      { term: 'Hours', text: 'Monday to Friday, 9 am to 6 pm. Saturday, 10 am to 3 pm.' },
      { term: 'Call or WhatsApp', text: '+91 93404 01205' },
    ],
    sections: [
      {
        h: 'Why local still helps',
        p: [
          'Good software starts with watching how work is really done: the billing counter at a busy hour, the stock room, the register nobody mentioned on the phone. Being in Bhopal means we can visit, see it and ask.',
          'It helps after launch too. Staff learn a new system faster when someone sits beside them on the first day.',
        ],
      },
      {
        h: 'Who we can help',
        p: [
          'Clinics that need [appointments and patient records](/blog/clinic-management-software-india). Restaurants and hotels that want [direct orders](/blog/restaurant-online-ordering-system-india) and bookings. Traders and manufacturers who need stock and billing under control. [Coaching institutes managing fees and attendance](/blog/coaching-institute-app-bhopal), and NGOs tracking donors and programmes.',
          'If your business is not on that list, call us anyway. The first conversation is free.',
        ],
      },
      {
        h: 'Local team, wider experience',
        p: [
          'The same team has delivered projects for clients in Australia and Germany. A business in Bhopal gets the same engineering, and can discuss it face to face in Hindi or English.',
        ],
      },
    ],
    posts: ['coaching-institute-app-bhopal', 'software-for-small-business-in-bhopal', 'mobile-app-development-bhopal', 'erp-for-small-manufacturers-india', 'shopify-vs-custom-ecommerce-website', 'website-redesign-without-losing-seo'],
    services: ['web-development', 'erp-development', 'mobile-app-development', 'digital-growth'],
    faqs: [
      { q: 'Can we meet before starting a project?', a: 'Yes. Call or message us on +91 93404 01205 to arrange a time in Bhopal.' },
      { q: 'Do you build websites for small businesses?', a: 'Yes. A small, fast site with clear services, your location and a WhatsApp button is often the right starting point.' },
      { q: 'Can you help my business show up on Google in Bhopal?', a: 'Yes. A complete Google Business Profile, genuine reviews and useful pages on your site make the biggest difference to local searches. We cannot guarantee a position, and nobody honestly can.' },
    ],
  },
];

export const getLocation = (slug) => LOCATIONS.find((l) => l.slug === slug);
