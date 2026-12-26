// Pages for buyers outside India (December 2026). Three sit at the top level because the search
// is the same in every country; the AI automation pages are per country because the rules on
// calls, messages and privacy differ. Rendered by src/components/IntlPage.astro.
//
// Content rules (the same as dubai.ts and ncr.ts): one page per search intent, question headings
// answered in the first sentence, only real facts, published prices with source and date.
import type { NcrSource } from './ncr';
import { newCountryPages } from './intl-new-countries';

/** A country that has its own pages here but is not in `markets` */
export interface IntlPlace { country: string; schemaName: string; city: string; currency: string; hub: string }

export interface IntlPage {
  path: string;
  service: string;
  name: string;
  /** markets.ts slug, for pages about one country */
  market?: string;
  /** For countries outside `markets` */
  place?: IntlPlace;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  accent: string;
  eyebrow: string;
  answer: string;
  facts: { t: string; d: string }[];
  buildsTitle: string;
  builds: { t: string; d: string }[];
  sections: { h: string; p: string[]; list?: string[] }[];
  table?: { after: number; title: string; head: string[]; rows: string[][] };
  sources: NcrSource[];
  projects: string[];
  faqs: { q: string; a: string }[];
  next: { href: string; label: string }[];
}

const wisemonk: NcrSource = { publisher: 'Wisemonk', title: 'Outsourcing Software Development to India: Rates & IP', url: 'https://www.wisemonk.io/blogs/outsourcing-software-development-to-india', date: 'updated 10 Dec 2026' };
const icoderz: NcrSource = { publisher: 'iCoderz', title: 'Outsource Software Development to India in 2027', url: 'https://www.icoderzsolutions.com/blog/outsource-software-development-to-india/', date: 'updated 9 Dec 2026' };
const copyright: NcrSource = { publisher: 'Intellectual Property India', title: 'Copyright Act 1957, section 19', url: 'https://ipindia.gov.in/acts/copyright-act-1957/section-19-2', date: 'checked 26 Dec 2026' };
const fcc: NcrSource = { publisher: 'FCC', title: 'FCC Makes AI-Generated Voices in Robocalls Illegal', url: 'https://www.fcc.gov/document/fcc-makes-ai-generated-voices-robocalls-illegal', date: '8 Feb 2024' };
const metaUs: NcrSource = { publisher: 'Meta', title: 'Marketing template limits: United States phone numbers', url: 'https://developers.facebook.com/documentation/business-messaging/whatsapp/templates/marketing-templates/per-user-limits', date: 'checked 26 Dec 2026' };
const casl: NcrSource = { publisher: 'Government of Canada', title: "Canada's anti-spam legislation", url: 'https://ised-isde.canada.ca/site/canada-anti-spam-legislation/en', date: 'checked 26 Dec 2026' };
const opc: NcrSource = { publisher: 'Privacy Commissioner of Canada', title: 'Principles for responsible, trustworthy and privacy-protective generative AI technologies', url: 'https://www.priv.gc.ca/en/privacy-topics/technology/artificial-intelligence/gd_principles_ai/', date: 'checked 26 Dec 2026' };
const oaic: NcrSource = { publisher: 'OAIC', title: 'Bringing transparency to invisible decisions', url: 'https://www.oaic.gov.au/news/blog/bringing-transparency-to-invisible-decisions', date: '2026' };
const acma: NcrSource = { publisher: 'ACMA', title: 'Avoid sending spam', url: 'https://www.acma.gov.au/avoid-sending-spam', date: '2026' };

const firstPages: IntlPage[] = [
  {
    path: '/outsource-software-development-to-india/',
    service: 'custom-software-development',
    name: 'Outsource software development to India',
    metaTitle: 'Outsource Software Development to India | AR Medias',
    metaDescription: 'How to outsource software development to India safely: published hourly rates, who owns the code, time zones, and checks to make before you pay.',
    h1: 'Outsource software development to India',
    accent: 'to India',
    eyebrow: 'For companies in the USA, UAE, Canada, Australia and beyond',
    answer: 'You can outsource a website, app, CRM or AI project to our team in New Delhi and keep control of it. You get a written scope, a fixed quote in your currency, demos on a staging link and code in your own repository. This page also covers what to check with any Indian company, including us.',
    facts: [
      { t: 'Quote', d: 'Fixed, in your currency' },
      { t: 'Calls', d: 'In your working day' },
      { t: 'Code', d: 'In your repository' },
      { t: 'First step', d: 'A free 30-minute call' },
    ],
    buildsTitle: 'What companies hand over to us',
    builds: [
      { t: 'A complete product', d: 'Design, build, testing and launch of a web app, mobile app or SaaS product, against one written scope.' },
      { t: 'Internal software', d: 'CRM, ERP, dashboards and portals that replace the spreadsheets your team has outgrown.' },
      { t: 'AI and automation', d: 'Chatbots, AI agents and workflows connected to the tools you already pay for.' },
      { t: 'A project someone left unfinished', d: 'We review the code first and tell you whether to repair it or rebuild it.' },
      { t: 'Extra developers', d: 'People who join your sprint and tools, billed monthly, when you already have a technical lead.' },
      { t: 'Care after launch', d: 'Updates, monitoring, fixes and small improvements on a monthly plan.' },
    ],
    sections: [
      {
        h: 'How much does it cost to outsource software development to India?',
        p: [
          'Published rates run from about $15 an hour for a junior developer to about $100 for an architect. Most experienced developers fall between $28 and $50 an hour.',
          'The hourly rate matters less than the number of hours. A cheap team that misunderstands the brief costs more than a careful one, so compare quotes for the same written scope. We quote a fixed price for the scope instead of an hourly rate.',
        ],
      },
      {
        h: 'Who owns the code when an Indian company writes it?',
        p: [
          'You own it only if the contract says so clearly. Under section 19 of India’s Copyright Act, an assignment that does not state a period is treated as lasting five years, and one that does not state a territory is presumed to cover India only.',
          'Many foreign buyers never hear about this. Ask your lawyer to check that your agreement includes these points:',
        ],
        list: [
          'All copyright in the code, designs and documents is assigned to your company',
          'The assignment is worldwide and lasts for the full term of copyright',
          'The assignment does not lapse if you leave some of the work unused',
          'The code is pushed to a repository you own from the first week, not at the end',
          'Third-party and open-source parts are listed with their licences',
        ],
      },
      {
        h: 'Will the time difference slow the project down?',
        p: [
          'Not if both sides agree on a daily overlap. India is on one time zone all year, UTC+5:30, and does not change its clocks.',
          'For US teams, your morning is our evening, so we show the day’s work before you start yours. For the Gulf and Australia, most of the working day overlaps.',
        ],
      },
      {
        h: 'How do you check an Indian software company before paying?',
        p: ['Ask for things that are hard to fake, and start small. These checks apply to us too:'],
        list: [
          'Speak to the person who will run your project, not only a salesperson',
          'Look up the company’s GST number on the Indian government’s GST portal. Ours is 07BASPY7603N2ZN',
          'Open live work and ask what the company did on it',
          'Ask who will write the code and whether any of it is passed to another firm',
          'Pay by milestone, with the first one small enough to walk away from',
        ],
      },
      {
        h: 'When should you not outsource to India?',
        p: [
          'Keep the work local if it needs someone on site every day, if your contracts require the data or staff to stay in your country, or if nobody on your side has time to answer questions.',
          'Outsourcing also goes badly when the idea is still changing every week. In that case, start with a small first version and settle the rest after real users have tried it.',
        ],
      },
    ],
    table: {
      after: 0,
      title: 'Published hourly rates for developers in India, in US dollars',
      head: ['Level', 'Wisemonk', 'iCoderz'],
      rows: [
        ['Junior', '$18 to $30', '$15 to $30'],
        ['Mid-level', '$28 to $50', '$30 to $50'],
        ['Senior', '$45 to $85', '$50 to $70'],
        ['Architect or tech lead', '$60 to $100', 'Not listed'],
      ],
    },
    sources: [wisemonk, icoderz, copyright],
    projects: ['attendance-payroll-saas', 'glass-recycling-company-website', 'luxury-real-estate-website'],
    faqs: [
      { q: 'Can you sign our NDA before we share details?', a: 'Yes. Send your NDA with your first message and we will review it before the call where you share the details.' },
      { q: 'How do we pay a company in India?', a: 'We invoice in your currency against milestones written in the scope. The payment method is agreed before work starts.' },
      { q: 'What if we already have developers?', a: 'We can take a separate piece of the work, or add developers to your team who use your tools and join your meetings.' },
      { q: 'Do you have an office in our country?', a: 'No. Our only office is in Kirti Nagar, New Delhi. We work with clients abroad on Google Meet, and you are welcome to visit.' },
      { q: 'How soon can a project start?', a: 'After a free 30-minute call we send a written scope and quote. Work starts once you approve it, on a date agreed with you.' },
    ],
    next: [
      { href: '/hire-dedicated-developers/', label: 'Hire dedicated developers' },
      { href: '/mvp-development-for-startups/', label: 'MVP development for startups' },
      { href: '/white-label-web-development/', label: 'White label work for agencies' },
    ],
  },
  {
    path: '/white-label-web-development/',
    service: 'website-development',
    name: 'White label web development',
    metaTitle: 'White Label Web Development Partner in India | AR Medias',
    metaDescription: 'White label websites, apps and automation for agencies in the USA, UK, Canada and Australia. Your brand, your client, our build team in India.',
    h1: 'White label web development for agencies',
    accent: 'for agencies',
    eyebrow: 'For design, marketing and SEO agencies',
    answer: 'You sell the project and keep the client. We build the website, app or automation behind the scenes, under your brand, for a fixed price you can add your margin to. We do not contact your client unless you ask us to.',
    facts: [
      { t: 'Brand', d: 'Yours, everywhere' },
      { t: 'Price', d: 'Fixed per project' },
      { t: 'Your client', d: 'Stays yours' },
      { t: 'First step', d: 'One small project' },
    ],
    buildsTitle: 'Work agencies can pass to us',
    builds: [
      { t: 'Figma to website', d: 'Your design built as a fast, responsive site in WordPress, Next.js or Astro, checked against the file.' },
      { t: 'Online stores', d: 'Shopify and WooCommerce stores, theme changes, payment set-up and product imports.' },
      { t: 'Web and mobile apps', d: 'Portals, dashboards and Flutter apps for clients who need more than a website.' },
      { t: 'AI chat and automation', d: 'Lead replies, booking flows and CRM connections your agency can offer as a new service.' },
      { t: 'Speed and repairs', d: 'Core Web Vitals, broken layouts, plugin conflicts and site moves.' },
      { t: 'Monthly care', d: 'Updates, backups and small edits for the sites you look after, reported under your name.' },
    ],
    sections: [
      {
        h: 'How does white label web development work?',
        p: [
          'You send the brief and we return a scope, a price and a date. After you approve it, we build on a staging link that carries your name or none at all.',
          'You review the work first, send it to your client as your own, and pass their comments back in one list. At handover you receive the code and every login.',
        ],
      },
      {
        h: 'How much should an agency pay for white label development?',
        p: [
          'Published rates from Indian white label teams run from about $18 to $45 an hour, depending on seniority and platform. A fixed price per project is easier for an agency, because your margin is known before you quote your client.',
          'Very low rates often cost you later in review time. Before you compare prices, check who tests the work and how many rounds of changes are included.',
        ],
      },
      {
        h: 'How do you keep our clients confidential?',
        p: [
          'We do not name your agency, your client or the project in our portfolio, posts or sales calls. We can sign your NDA before you share a brief.',
          'The staging links, commit messages and documents we hand over leave our name out. If you want us on a client call, we join as part of your team.',
        ],
      },
      {
        h: 'What should you ask a white label partner before the first project?',
        p: ['Ask about the parts of a project that usually go wrong:'],
        list: [
          'Who checks the work on real phones before we see it?',
          'What happens if you miss the date we promised our client?',
          'How many rounds of changes does the price include?',
          'Who fixes a bug found a month after launch?',
          'Do you ever contact clients directly or publish their work?',
        ],
      },
      {
        h: 'When is white label the wrong choice?',
        p: [
          'It is the wrong choice when your client expects to meet the developers often, or when nobody at your agency can review the work before it goes out. Your name is on it, so you need someone who can say no to us.',
        ],
      },
    ],
    table: {
      after: 1,
      title: 'Published hourly rates from Indian white label teams',
      head: ['Work', 'Rate', 'Published by'],
      rows: [
        ['WordPress developers', '$18 to $28', 'Webomedia'],
        ['Web developers', '$20 to $35', 'Webomedia'],
        ['React and Next.js developers', '$25 to $45', 'Webomedia'],
        ['Mid-level engineers', '$25 to $30', 'Apex36'],
      ],
    },
    sources: [
      { publisher: 'Webomedia', title: 'White Label Web Development for Agencies', url: 'https://webomediatechnology.com/white-label-web-development', date: '15 Oct 2026' },
      { publisher: 'Apex36', title: 'White Label Web and App Development for Agencies', url: 'https://www.apex36tech.com/services/white-label-development', date: 'checked 26 Dec 2026' },
    ],
    projects: ['glass-recycling-company-website', 'luxury-real-estate-website', 'ai-whatsapp-instagram-automation'],
    faqs: [
      { q: 'Can we start with one small project?', a: 'Yes, and we suggest it. One landing page or a repair job shows you how we communicate and test before you trust us with a large client.' },
      { q: 'Will you talk to our client?', a: 'Only if you ask. If you do, we join under your agency’s name and keep to the points you agree with us first.' },
      { q: 'Who owns the finished website?', a: 'You or your client, as you prefer. We assign the code and designs in writing and hand over every account.' },
      { q: 'Do you work with agencies in the UK and Europe?', a: 'Yes. Choose Other in the country list. India is 4.5 to 5.5 hours ahead of the UK, so your morning overlaps with our afternoon.' },
      { q: 'Can you work in our project tools?', a: 'Yes. We can work in your ClickUp, Asana, Jira, Trello or Slack with guest accounts you control.' },
    ],
    next: [
      { href: '/services/website-development/', label: 'How we build websites' },
      { href: '/hire-dedicated-developers/', label: 'A developer for your agency, monthly' },
      { href: '/outsource-software-development-to-india/', label: 'Contracts and rates in India' },
    ],
  },
  {
    path: '/mvp-development-for-startups/',
    service: 'mobile-app-development',
    name: 'MVP development for startups',
    metaTitle: 'MVP Development for Startups | Fixed Price | AR Medias',
    metaDescription: 'MVP development for startup founders: what to build first, what to leave out, how long it takes, and a fixed quote. You own the code.',
    h1: 'MVP development for startups',
    accent: 'for startups',
    eyebrow: 'Web, mobile and AI products',
    answer: 'We help founders build the smallest version of a product that real users can try. You choose the one job it must do well, and we design, build and launch it for a fixed price. Our founder builds products too, so expect questions about your idea as well as your feature list.',
    facts: [
      { t: 'Scope', d: 'One core job, done well' },
      { t: 'Price', d: 'Fixed before we start' },
      { t: 'Apps', d: 'iPhone, Android and web' },
      { t: 'Ownership', d: 'Code and accounts are yours' },
    ],
    buildsTitle: 'First versions we can build',
    builds: [
      { t: 'SaaS product', d: 'Sign-up, one core workflow, subscription payments and an admin panel.' },
      { t: 'Mobile app', d: 'One Flutter codebase for iPhone and Android, submitted to both stores in your name.' },
      { t: 'AI product', d: 'A focused tool built on an existing model, with usage limits so your running costs stay under control.' },
      { t: 'Marketplace', d: 'Listings, search, booking and payouts for one city or one category first.' },
      { t: 'Clickable prototype', d: 'Screens that behave like the product, for user interviews and investor meetings.' },
      { t: 'Rebuild from no-code', d: 'A proper codebase once your Bubble or Glide version has proved people want it.' },
    ],
    sections: [
      {
        h: 'What should an MVP include?',
        p: [
          'It should include the one job your user came to do, and the least around it that makes the job possible. If you removed a feature and users could still get the main result, it can wait.',
          'Most first versions need these parts:',
        ],
        list: [
          'One way to sign in',
          'The core workflow, finished properly',
          'A way to pay, if you plan to charge from day one',
          'A simple admin screen, so you can help users yourself',
          'Basic analytics that show where people stop',
        ],
      },
      {
        h: 'What should you leave out of the first version?',
        p: [
          'Leave out anything that only matters once you have many users: several user roles, referral programmes, dark mode, chat, and support for five languages.',
          'You can also do some work by hand at first. If you can approve sellers or match customers yourself for the first fifty users, you learn more than an automated system would tell you.',
        ],
      },
      {
        h: 'How long does MVP development take?',
        p: [
          'Most apps we build take two to four months, depending on features. A focused web MVP can be shorter, and a clickable prototype is the quickest way to put something in front of users.',
          'Decisions usually take longer than coding. Projects move faster when one founder can answer questions the same day.',
        ],
      },
      {
        h: 'How much does it cost to build an MVP?',
        p: [
          'It depends on the number of screens, user types and outside services such as payments, maps or AI. We send a fixed quote after a free call, and we show you which features add the most to it.',
          'Set some of your budget aside for the changes you will want after the first users try it. A founder who spends everything on version one has nothing left to act on what they learn.',
        ],
      },
      {
        h: 'Should a founder hire an agency, a freelancer or a co-founder?',
        p: [
          'It depends on how long you need them and how much of the work is technical. A technical co-founder is best when the technology is the business. An agency suits a founder who knows the market and needs a working product.',
        ],
      },
    ],
    table: {
      after: 4,
      title: 'Three ways to get a first version built',
      head: ['', 'Best when', 'Watch out for'],
      rows: [
        ['Technical co-founder', 'The technology is the hard part', 'It takes time to find the right person, and you share equity'],
        ['Freelancer', 'The job is small and clear', 'One person covers design, code and testing'],
        ['Agency', 'You need design, build and launch together', 'You must own the code and be able to leave'],
      ],
    },
    sources: [],
    projects: ['digital-product-passport-blockchain', 'gps-territory-running-game', 'attendance-payroll-saas'],
    faqs: [
      { q: 'Will you sign an NDA for my startup idea?', a: 'Yes. Send your NDA with your first message and we will review it before you share the details.' },
      { q: 'Do you take equity instead of payment?', a: 'No. We work for a fixed fee paid by milestone, so you keep your shares.' },
      { q: 'Can the MVP grow into the full product?', a: 'Yes. We use standard tools such as Flutter, React, Next.js and Node.js, so another developer can continue the work, whether they are ours or your own.' },
      { q: 'Can you add AI to the MVP?', a: 'Yes, if it helps with the core job. We start with an existing model, test it on real examples and set a monthly spending limit.' },
      { q: 'What happens after launch?', a: 'We can stay on a monthly plan for fixes and new features, or hand everything to your team with documentation.' },
    ],
    next: [
      { href: '/blog/how-to-plan-an-mvp/', label: 'How to plan an MVP' },
      { href: '/pricing/app-development-cost/', label: 'App development cost by country' },
      { href: '/outsource-software-development-to-india/', label: 'Outsourcing to India safely' },
    ],
  },
  {
    path: '/locations/usa/ai-automation-agency/',
    service: 'ai-automation',
    market: 'usa',
    name: 'AI automation agency in the USA',
    metaTitle: 'AI Automation Agency for US Businesses | AR Medias',
    metaDescription: 'AI automation for US small businesses: lead replies, voice agents, chatbots and CRM workflows, planned around TCPA rules. Fixed quotes in USD.',
    h1: 'AI automation agency for US businesses',
    accent: 'US businesses',
    eyebrow: 'Working with US teams from New Delhi',
    answer: 'We build AI automations for US small and mid-sized businesses: replies to new leads, call and chat agents, and workflows that move data between the tools you already use. You get a fixed price in USD, and the accounts stay in your name.',
    facts: [
      { t: 'Quote', d: 'Fixed, in USD' },
      { t: 'Calls', d: 'US mornings' },
      { t: 'Works with', d: 'HubSpot, Salesforce, QuickBooks' },
      { t: 'Accounts', d: 'In your name' },
    ],
    buildsTitle: 'Automations US teams ask about',
    builds: [
      { t: 'Speed to lead', d: 'Every web form gets an email or an agreed text within seconds, and the lead lands in your CRM with its source.' },
      { t: 'Inbound voice agent', d: 'Answers calls after hours, takes the details, books a slot and passes urgent calls to a person.' },
      { t: 'Website chat', d: 'Answers from your own pages and price rules, and says so when it does not know.' },
      { t: 'Quote and invoice flow', d: 'Turns an approved quote into a job, an invoice in QuickBooks and a reminder if it goes unpaid.' },
      { t: 'Document intake', d: 'Reads PDFs, applications and purchase orders into your system, with a person checking the exceptions.' },
      { t: 'Weekly numbers', d: 'Sales, support and ad data collected into one summary every Monday.' },
    ],
    sections: [
      {
        h: 'What should a US small business automate first?',
        p: [
          'Start with the first reply to a new lead, because the result is easy to measure and mistakes are easy to spot. Home services, clinics, law firms and property managers all lose enquiries that arrive in the evening or at weekends.',
          'After that, automate the task your team complains about most. A good first project has one owner, one clear trigger and a result you can count.',
        ],
      },
      {
        h: 'Are AI voice calls legal in the United States?',
        p: [
          'Answering calls that customers make to you is the simpler case. Outbound calls are regulated: in February 2024 the FCC ruled that AI-generated voices count as “artificial” under the Telephone Consumer Protection Act, the law that restricts robocalls.',
          'In practice, get the right consent before an AI voice calls anyone, keep a record of it, and check your state’s rules on recording calls. We design the flow around the consent rules your lawyer approves.',
        ],
      },
      {
        h: 'Can US companies use WhatsApp for marketing?',
        p: [
          'Not for promotions to US numbers. Meta says WhatsApp does not currently deliver marketing templates to phone numbers with a US area code.',
          'WhatsApp still helps with customers who message you first, and with customers in Latin America, the Gulf and India. For US promotions, email and consented text messages are the better choice.',
        ],
      },
      {
        h: 'Do you replace our CRM or connect to it?',
        p: [
          'We connect to it in most cases. HubSpot, Salesforce, Pipedrive, QuickBooks, Stripe, Slack and Google Workspace all have APIs, so the automation can work behind the screens your team already knows.',
        ],
      },
      {
        h: 'How do you stop an AI agent from saying the wrong thing?',
        p: ['We limit what it can answer and what it can do, then test it on your real questions before customers see it. Each agent we build has:'],
        list: [
          'An approved set of information, and permission to say “I’ll check with the team”',
          'A person who approves refunds, discounts and anything legal or medical',
          'A saved log of each conversation',
          'A monthly spending cap and an off switch your team controls',
        ],
      },
    ],
    sources: [fcc, metaUs],
    projects: ['ai-whatsapp-instagram-automation', 'ai-legal-research-assistant', 'ivr-broadcast-order-portal'],
    faqs: [
      { q: 'Do you have a US office?', a: 'No. We work from New Delhi and hold calls during US mornings. We tell you this up front because some agencies list a US address without having a team there.' },
      { q: 'How much does AI automation cost for a small business?', a: 'There are two parts: a fixed price to build it, and the monthly cost of the tools and AI usage, which you pay directly. We estimate both before you decide.' },
      { q: 'Which tools do you use?', a: 'We use n8n, Make and Zapier for workflows, and custom code when a workflow becomes too large or expensive for those tools.' },
      { q: 'Is our customer data used to train AI?', a: 'We use business API accounts in your name and check the provider’s data terms with you before any customer data is sent.' },
    ],
    next: [
      { href: '/pricing/ai-chatbot-cost/', label: 'AI chatbot cost' },
      { href: '/locations/usa/', label: 'Software development for US companies' },
      { href: '/work/ai-whatsapp-instagram-automation/', label: 'See an automation we built' },
    ],
  },
  {
    path: '/locations/canada/ai-automation-agency/',
    service: 'ai-automation',
    market: 'canada',
    name: 'AI automation agency in Canada',
    metaTitle: 'AI Automation Agency for Canadian Businesses | AR Medias',
    metaDescription: 'AI automation for Canadian businesses in English and French: chat, lead follow-up and back-office workflows built with CASL and privacy in mind.',
    h1: 'AI automation agency for Canadian businesses',
    accent: 'Canadian businesses',
    eyebrow: 'Working with teams in Toronto, Vancouver, Calgary and beyond',
    answer: 'We build AI assistants and workflow automation for Canadian companies, in English or in English and French. Every message flow is planned around Canada’s anti-spam law, and every project has a fixed price in Canadian dollars.',
    facts: [
      { t: 'Quote', d: 'Fixed, in CAD' },
      { t: 'Languages', d: 'English and French flows' },
      { t: 'Consent', d: 'Recorded for each contact' },
      { t: 'Calls', d: 'Eastern and Pacific mornings' },
    ],
    buildsTitle: 'What we automate for Canadian teams',
    builds: [
      { t: 'Bilingual website assistant', d: 'Replies in the visitor’s language from content you have approved in both, and hands over to a person with the full chat.' },
      { t: 'Consent-aware follow-up', d: 'Stores when and how each contact agreed to hear from you, and stops messages when they opt out.' },
      { t: 'Booking and reminders', d: 'Fills the calendar for clinics, trades and studios, and cuts missed appointments with reminders.' },
      { t: 'Order and inventory updates', d: 'Connects Shopify, your warehouse sheet and your accounting, so stock is changed once.' },
      { t: 'Accounts work', d: 'Reads supplier invoices and prepares entries with GST, HST or PST for your bookkeeper to approve.' },
      { t: 'Staff knowledge search', d: 'Answers questions from your manuals and policies, with a link to the source page.' },
    ],
    sections: [
      {
        h: 'Does CASL apply to automated messages?',
        p: [
          'Yes. Canada’s anti-spam law covers commercial electronic messages, including email and text messages, whether a person or a workflow sends them. Businesses need consent before sending them.',
          'So we build consent into the system from the start. Each contact has a record of consent, each message says who it is from, and unsubscribing works without anyone on your team doing anything.',
        ],
      },
      {
        h: 'What does Canada’s privacy regulator expect from AI tools?',
        p: [
          'The Office of the Privacy Commissioner says organisations need legal authority to collect and use personal information in generative AI, and that any consent must be valid and meaningful.',
          'For a small business, this means sending the AI only what it needs, telling people when they are talking to a bot, and keeping sensitive cases with staff. If you handle health or financial data, involve your privacy adviser before the build.',
        ],
      },
      {
        h: 'Can the assistant work in French?',
        p: [
          'Yes. The assistant can detect the language and reply in French or English, but it needs content approved in both. We do not leave it to translate your policies on the spot.',
          'We suggest a native speaker on your side reviews the French answers before launch, especially if you serve customers in Quebec.',
        ],
      },
      {
        h: 'Which Canadian businesses gain the most from automation?',
        p: ['Businesses with many small, repeated enquiries usually gain the most. Good examples are:'],
        list: [
          'Clinics, dental offices and physiotherapists with full phone lines',
          'Contractors and trades who quote in the evening',
          'Online stores answering “where is my order?” all day',
          'Immigration, legal and accounting offices that collect the same documents from every client',
          'Property managers handling maintenance requests',
        ],
      },
      {
        h: 'What does the first month look like?',
        p: [
          'It starts with one workflow. We map it with the person who does it today, build it on test data, and run it beside your current process until you trust the results.',
          'You see how many enquiries it handled, how many it passed on and what it cost. Then you decide whether to extend it.',
        ],
      },
    ],
    sources: [casl, opc],
    projects: ['ai-whatsapp-instagram-automation', 'attendance-payroll-saas', 'ai-legal-research-assistant'],
    faqs: [
      { q: 'Are you based in Canada?', a: 'No. Our team is in New Delhi. We hold calls in your morning on Google Meet and quote in Canadian dollars.' },
      { q: 'Can our data stay in Canada?', a: 'Often, yes. Several cloud providers have Canadian regions for storage. Some AI models process data elsewhere, so we list where each part runs before you approve the plan.' },
      { q: 'Can you work with Shopify and QuickBooks?', a: 'Yes. Both have APIs, and connecting online orders to accounts is one of the simplest projects to start with.' },
      { q: 'Do we need to replace our staff?', a: 'No. The aim is to take repeated work off them. A person still handles exceptions, complaints and decisions.' },
    ],
    next: [
      { href: '/services/ai-automation/', label: 'How our AI automation works' },
      { href: '/locations/canada/toronto/', label: 'Software development in Toronto' },
      { href: '/pricing/ai-chatbot-cost/', label: 'AI chatbot cost' },
    ],
  },
  {
    path: '/locations/australia/ai-automation-agency/',
    service: 'ai-automation',
    market: 'australia',
    name: 'AI automation agency in Australia',
    metaTitle: 'AI Automation Agency for Australian Businesses | AR Medias',
    metaDescription: 'AI automation for Australian businesses: Xero and MYOB workflows, AI voice agents and chat, planned for the December 2026 privacy rules.',
    h1: 'AI automation agency for Australian businesses',
    accent: 'Australian businesses',
    eyebrow: 'Working with teams in Sydney, Melbourne, Brisbane and Perth',
    answer: 'We connect the tools Australian businesses already use, such as Xero, MYOB, Shopify and HubSpot, and add AI where it saves real time. Most of our working day overlaps with yours, and you get a fixed price in Australian dollars.',
    facts: [
      { t: 'Quote', d: 'Fixed, in AUD' },
      { t: 'Time gap', d: '2.5 to 5.5 hours' },
      { t: 'Works with', d: 'Xero, MYOB, Shopify' },
      { t: 'Privacy', d: 'AI use written down' },
    ],
    buildsTitle: 'Jobs we can take off your team',
    builds: [
      { t: 'Xero and MYOB workflows', d: 'Bills read from email, coded, matched to purchase orders and queued for approval.' },
      { t: 'AI receptionist', d: 'Picks up when you are on site or closed, takes the job details and texts you a summary.' },
      { t: 'Tradie quoting', d: 'Turns a voice note and photos into a draft quote you can check and send from your phone.' },
      { t: 'NDIS and clinic paperwork', d: 'Prepares forms and reminders for staff to review. It never makes a decision about a person’s care.' },
      { t: 'Online store support', d: 'Answers delivery and returns questions from live order data.' },
      { t: 'Tender and document search', d: 'Finds the clauses and dates that matter in long PDFs, with page references.' },
    ],
    sections: [
      {
        h: 'What changed for AI and privacy in Australia in December 2026?',
        p: [
          'Since 10 December 2026, organisations covered by the Privacy Act must explain in their privacy policy how computer programs, including AI, make or help make decisions that significantly affect people.',
          'This can apply even when a person reviews the result. If you use automation to screen applicants, approve credit or prioritise clients, check your policy with your adviser. With each project, we give you a plain list of what the system uses and what it decides, so your policy is easier to update.',
        ],
      },
      {
        h: 'Can an AI voice agent answer calls with an Australian accent?',
        p: [
          'Yes. Several voice providers offer Australian English voices. Sounding local matters less than being clear, so we have the agent say that it is an automated assistant and offer a person.',
          'We test with real suburb names, street names and trade terms, because these are where voice systems make the most mistakes.',
        ],
      },
      {
        h: 'What are the rules for automated emails and texts?',
        p: [
          'Marketing emails and texts need consent, must say who sent them and must include a working way to unsubscribe. The ACMA enforces these spam rules.',
          'We set these up as part of the workflow, and keep service messages, such as booking reminders, separate from promotions.',
        ],
      },
      {
        h: 'How do we work together across the time difference?',
        p: [
          'India is 4.5 hours behind Brisbane all year, 4.5 or 5.5 hours behind Sydney and Melbourne depending on daylight saving, and 2.5 hours behind Perth. Your afternoon is our working day.',
          'You can send feedback after lunch and often see it handled before the next morning.',
        ],
      },
      {
        h: 'Should you use Zapier, n8n or custom code?',
        p: ['Use the simplest tool that can do the job, and change when the volume or the bill grows.'],
      },
    ],
    table: {
      after: 4,
      title: 'Which automation tool fits',
      head: ['', 'Good for', 'Limits'],
      rows: [
        ['Zapier', 'Simple links between popular apps', 'The price rises with the number of tasks'],
        ['n8n', 'Longer workflows, and hosting in a region you choose', 'Needs someone to maintain it'],
        ['Custom code', 'High volume, unusual rules or private systems', 'Costs more to build at first'],
      ],
    },
    sources: [oaic, acma],
    projects: ['ivr-broadcast-order-portal', 'ai-whatsapp-instagram-automation', 'attendance-payroll-saas'],
    faqs: [
      { q: 'Do you have an Australian office?', a: 'No. We work from New Delhi and hold calls in your afternoon on Google Meet.' },
      { q: 'Can the automation run on Australian servers?', a: 'Yes for the workflow and database, using a Sydney or Melbourne cloud region. The AI model may run elsewhere, so we confirm its location before you approve it.' },
      { q: 'How much does an AI voice agent cost?', a: 'You pay once to build and test it, then for each minute of calls to the voice provider. We estimate the monthly cost from your own call numbers.' },
      { q: 'Can you fix an automation someone else built?', a: 'Yes. We look at what fails and why, then tell you whether to repair or replace it.' },
    ],
    next: [
      { href: '/services/ai-automation/', label: 'How our AI automation works' },
      { href: '/locations/australia/', label: 'Software development for Australia' },
      { href: '/services/crm-development/', label: 'Custom CRM development' },
    ],
  },
];

export const intlPages: IntlPage[] = [...firstPages, ...newCountryPages];

/** Shown on the pages and in their structured data; change it when the content is reviewed */
export const intlUpdated = { iso: '2026-12-26', label: '26 December 2026' };

export const intlPage = (path: string) => intlPages.find((p) => p.path === path)!;
export const intlForMarket = (market: string) => intlPages.filter((p) => p.market === market);
