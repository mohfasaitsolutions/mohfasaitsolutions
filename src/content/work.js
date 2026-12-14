/* The four client projects. `lead` + `body` are each client's statement, word
   for word; `lead` is only the part set as display type. Case-study copy must
   stay within what the client has said. Do not add figures they did not give. */
export const WORK = [
  {
    slug: 'money-box-cashback-platform',
    project: 'Cashback Platform',
    client: 'Money Box',
    location: 'Australia',
    title: 'Money Box Cashback Platform: Case Study',
    h1: 'Over twelve affiliate platforms, one cashback ecosystem.',
    description:
      'How Mohfasa integrated over 12 affiliate platforms into the Money Box cashback ecosystem in Australia.',
    summary: 'Over 12 affiliate platforms brought into a single cashback ecosystem.',
    challenge:
      'Money Box wanted to be a single destination for cashback across different industries. The offers it needed were spread over many separate affiliate platforms.',
    built:
      'We integrated more than 12 affiliate platforms into the Money Box ecosystem, so that multiple services and cashback opportunities appear together in one place.',
    outcome:
      'Money Box describes the result as a true one-stop destination for cashback users, and says the work helped position it as a leading cashback destination in Australia.',
    lead: 'Mohfasa transformed the way we deliver value to our customers.',
    body: 'They integrated over 12 affiliate platforms into our cashback ecosystem, bringing multiple services and cashback opportunities together in one seamless platform. Their technical expertise and understanding of our business helped us create a true one-stop destination for cashback users across different industries. Their contribution played an important role in strengthening our platform and positioning Money Box as a leading cashback destination in Australia.',
    tags: [],
    services: ['web-development', 'custom-software-development'],
  },
  {
    slug: 'ai-voice-trading-agent',
    project: 'AI-Powered Voice Trading Agent',
    client: 'Confidential client',
    location: 'Germany',
    title: 'AI Voice Trading Agent on Solana: Case Study',
    h1: 'A voice agent that researches markets and acts on what it finds.',
    description:
      'How Mohfasa built an AI voice agent that researches crypto and stock markets and executes trades within the Solana ecosystem for a client in Germany.',
    summary: 'Market research, trade execution and daily profit and loss, through a voice agent.',
    challenge:
      'A client in Germany had a demanding idea: an AI agent that could research markets, weigh up opportunities and act on its own conclusions.',
    built:
      'We developed a voice agent that researches cryptocurrency and stock markets, analyses opportunities, and executes buy and sell decisions based on that research within the Solana blockchain ecosystem. It also reports daily profit and loss.',
    outcome:
      'The client gained a clearer picture of trading performance, and told us the finished system exceeded their expectations.',
    lead: 'Mohfasa took on a complex challenge and turned our vision into an AI-powered trading solution.',
    body: 'They developed an intelligent voice agent designed to research cryptocurrency and stock markets, analyze market opportunities, and execute buy and sell decisions based on its research, specifically within the Solana blockchain ecosystem. The system also provided daily profit and loss insights, giving us a clearer picture of trading performance. Their ability to tackle such a technically demanding project and bring it to life exceeded our expectations.',
    tags: ['AI Agents', 'Voice AI', 'Solana Blockchain', 'Automated Trading'],
    services: ['ai-automation', 'custom-software-development'],
  },
  {
    slug: 'hotel-booking-platform',
    project: 'Pan-India Hotel Booking Platform',
    client: 'Confidential client',
    location: 'India',
    title: 'Hotel Booking Site with TBO API: Case Study',
    h1: 'A hotel booking business, from idea to revenue.',
    description:
      'How Mohfasa built an end-to-end hotel booking website with TBO hotel API integration, giving the client access to hotels across India.',
    summary: 'An end-to-end booking website running on hotel inventory from TBO.',
    challenge:
      'The client wanted to launch an online hotel booking business in India. That meant connecting a large, complex source of hotel data to a booking process simple enough for travellers.',
    built:
      "We developed the complete booking website and integrated TBO's hotel API, which gave the platform access to a vast inventory of hotels across India. Hotel data and booking systems were connected in one platform.",
    outcome: 'The platform went live and started generating revenue for the client.',
    lead: 'Mohfasa helped us turn our vision of an online hotel booking platform into a revenue-generating business.',
    body: "They developed our end-to-end hotel booking website and integrated TBO's hotel API, giving our platform access to a vast inventory of hotels across India. The integration made hotel discovery and booking seamless, delivering an experience comparable to established players in the travel industry. What truly made the difference was their ability to connect complex hotel data and booking systems into one unified platform. The platform went live and started generating revenue for our business.",
    tags: ['End-to-end Website Development', 'TBO API Integration', 'Hotel Inventory Aggregation', 'Booking System'],
    services: ['web-development', 'custom-software-development'],
  },
  {
    slug: 'fashion-ecommerce-platform',
    project: 'Fashion & Clothing E-commerce Platform',
    client: 'Confidential client',
    title: 'Fashion E-commerce Platform: Case Study',
    h1: 'An online clothing store the team runs on its own.',
    description:
      'How Mohfasa designed and built an e-commerce platform for a clothing brand, with a custom admin panel for products and content.',
    summary: 'A brand-aligned store with an admin panel the client manages day to day.',
    challenge:
      'A clothing brand needed a strong online presence, and a way to manage its own products and content after launch.',
    built:
      'We designed a website that matches the brand and developed a comprehensive admin panel behind it. The team uses it to upload products, update content and manage the store.',
    outcome:
      'The client now runs the store itself, and describes the platform as the foundation for reaching more customers and generating revenue through online sales.',
    lead: 'Mohfasa helped us establish a strong online presence by building a complete e-commerce platform tailored to our clothing brand.',
    body: 'From creating an attractive, brand-aligned website to developing a comprehensive admin panel, they made managing our online store incredibly simple. We can effortlessly upload products, update content, manage our website, and keep our online store running smoothly. The platform gave us the digital foundation to reach more customers, attract online traffic, and generate revenue through online sales. Their understanding of both design and functionality made the entire experience seamless.',
    tags: ['E-commerce Development', 'UI/UX Design', 'Custom Admin Panel', 'Product & Content Management', 'Online Sales Enablement'],
    services: ['ecommerce-development', 'web-development'],
  },
];

export const getWork = (slug) => WORK.find((w) => w.slug === slug);
export const attribution = (w) => [w.client, w.location].filter(Boolean).join(', ');
