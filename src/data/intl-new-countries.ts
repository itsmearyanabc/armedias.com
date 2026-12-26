// Pages for the UK, Saudi Arabia and Singapore (December 2026). These countries are not in
// `markets`, so nothing on the older pages changes. Same content rules as intl.ts.
import type { IntlPage, IntlPlace } from './intl';
import type { NcrSource } from './ncr';

const uk: IntlPlace = { country: 'UK', schemaName: 'United Kingdom', city: 'London', currency: 'GBP', hub: '/locations/uk/' };
const ksa: IntlPlace = { country: 'Saudi Arabia', schemaName: 'Saudi Arabia', city: 'Riyadh', currency: 'SAR', hub: '/locations/saudi-arabia/' };
const sg: IntlPlace = { country: 'Singapore', schemaName: 'Singapore', city: 'Singapore', currency: 'SGD', hub: '/locations/singapore/' };

/** Countries the contact endpoint accepts besides the ones in the full form's list */
export const newCountries = [uk, ksa, sg];

const ukCopyright: NcrSource = { publisher: 'GOV.UK', title: 'Ownership of copyright works', url: 'https://www.gov.uk/guidance/ownership-of-copyright-works', date: 'checked 26 Dec 2026' };
const ukMarketing: NcrSource = { publisher: 'GOV.UK', title: 'Marketing and advertising: the law, direct marketing', url: 'https://www.gov.uk/marketing-advertising-law/direct-marketing', date: 'checked 26 Dec 2026' };
const ukDuaa: NcrSource = { publisher: 'GOV.UK', title: 'Data (Use and Access) Act 2025: data protection and privacy changes', url: 'https://www.gov.uk/guidance/data-use-and-access-act-2025-data-protection-and-privacy-changes', date: '27 Jun 2025' };
const magora: NcrSource = { publisher: 'Magora', title: 'App Development Cost UK 2026', url: 'https://magora-systems.com/app-development-cost-uk/', date: 'updated 11 Dec 2026' };
const foresight: NcrSource = { publisher: 'Foresight Mobile', title: 'How Much Does It Cost to Build an App in the UK?', url: 'https://foresightmobile.com/blog/how-much-does-it-cost-to-build-an-app', date: 'updated 6 Oct 2026' };
const zatca: NcrSource = { publisher: 'ZATCA', title: 'Criteria for Wave 25 of the e-invoicing integration phase', url: 'https://zatca.gov.sa/en/MediaCenter/News/Pages/Wave25-E-invoicing.aspx', date: 'July 2026' };
const kpmg: NcrSource = { publisher: 'KPMG', title: 'Saudi Arabia: E-invoicing mandatory for taxpayers with revenue above SAR 187,500', url: 'https://kpmg.com/us/en/taxnewsflash/news/2026/07/saudi-arabia-e-invoicing-mandatory-for-taxpayers-with-revenue-above-sar-187500.html', date: '30 Jul 2026' };
const pdpl: NcrSource = { publisher: 'US International Trade Administration', title: 'Saudi Arabia ICT Cross-Border Data Transfer Rules Now Under Enforcement', url: 'https://www.trade.gov/market-intelligence/saudi-arabia-ict-cross-border-data-transfer-rules-now-under-enforcement', date: '6 Aug 2025' };
const tekrevol: NcrSource = { publisher: 'TekRevol', title: 'Mobile App Development Cost in Saudi Arabia', url: 'https://www.tekrevol.com/blogs/app-development-cost-in-saudi-arabia/', date: 'updated 7 Dec 2026' };
const apptunix: NcrSource = { publisher: 'Apptunix', title: 'Mobile App Development Cost in Saudi Arabia', url: 'https://www.apptunix.com/blog/app-development-cost-in-saudi-arabia/', date: 'updated 23 Dec 2026' };
const iras: NcrSource = { publisher: 'IRAS', title: 'GST InvoiceNow Requirement', url: 'https://www.iras.gov.sg/taxes/goods-services-tax-(gst)/gst-invoicenow-requirement', date: 'checked 26 Dec 2026' };
const psg: NcrSource = { publisher: 'Enterprise Singapore', title: 'Productivity Solutions Grant', url: 'https://www.enterprisesg.gov.sg/financial-support/productivity-solutions-grant', date: 'checked 26 Dec 2026' };
const edge: NcrSource = { publisher: 'Enterprise Singapore', title: 'EDGE Grant', url: 'https://www.enterprisesg.gov.sg/financial-support/edge-grant', date: 'checked 26 Dec 2026' };
const weInteractive: NcrSource = { publisher: 'WE Interactive', title: 'How Much Does a Website Cost in Singapore (2026 Guide)', url: 'https://we-interactive.com/insights/how-much-does-a-website-cost-in-singapore-2026-guide', date: '24 Mar 2026' };
const mapletree: NcrSource = { publisher: 'Mapletree Media', title: 'Website Development Costs Singapore', url: 'https://mapletreemedia.com/website-development-costs-singapore-2026/', date: '12 Jan 2026' };
const dnc: NcrSource = { publisher: 'PDPC', title: 'Advisory Guidelines on the Do Not Call Provisions', url: 'https://www.pdpc.gov.sg/-/media/Files/PDPC/PDF-Files/Advisory-Guidelines/Advisory-Guidelines-on-the-DNC-Provisions-1-Feb-2021.pdf', date: 'revised 1 Feb 2021' };
const metaPricing: NcrSource = { publisher: 'Meta', title: 'Pricing on the WhatsApp Business Platform', url: 'https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing', date: 'checked 26 Dec 2026' };

export const newCountryPages: IntlPage[] = [
  // ---------------------------------------------------------------- United Kingdom
  {
    path: '/locations/uk/',
    place: uk,
    service: 'custom-software-development',
    name: 'Bespoke software development for the UK',
    metaTitle: 'Bespoke Software Development Company for the UK | AR Medias',
    metaDescription: 'Bespoke software, web apps and CRMs for UK businesses, built in New Delhi at a fixed price in pounds. Who owns the code, time zones and data explained.',
    h1: 'Bespoke software development for UK businesses',
    accent: 'UK businesses',
    eyebrow: 'Working with UK teams from New Delhi',
    answer: 'We design and build bespoke software for UK companies: customer portals, booking systems, CRMs and internal tools that fit the way you already work. You get a written scope, a fixed price in pounds and ownership of the code in the contract.',
    facts: [
      { t: 'Quote', d: 'Fixed, in GBP' },
      { t: 'Calls', d: 'UK mornings' },
      { t: 'Time gap', d: '4.5 to 5.5 hours' },
      { t: 'Code', d: 'Assigned to you in writing' },
    ],
    buildsTitle: 'What UK companies can ask us to build',
    builds: [
      { t: 'Customer portals', d: 'Clients log in to see jobs, documents, invoices and messages, so your team answers fewer status emails.' },
      { t: 'Booking and scheduling', d: 'Diaries, deposits and reminders for clinics, trades, venues and training companies.' },
      { t: 'CRM built around your process', d: 'Your stages, your quotes and your reports, with only the screens your staff will use.' },
      { t: 'Spreadsheet replacement', d: 'The workbook that runs the business becomes a proper system with permissions and a history.' },
      { t: 'Xero, Sage and QuickBooks links', d: 'Invoices, payments and contacts move between your software and your accounts through their APIs.' },
      { t: 'Taking over old software', d: 'We review the code, list the risks and fix or replace it in stages.' },
    ],
    sections: [
      {
        h: 'What is bespoke software, and when is it worth paying for?',
        p: [
          'Bespoke software is built for one company instead of sold to thousands. It is worth paying for when an off-the-shelf product forces your team into workarounds every day, or when the process itself is what customers pay you for.',
          'If a product such as HubSpot, Monday or Xero covers most of the job, buy it. We can connect it to your other tools for much less than a new system would cost.',
        ],
      },
      {
        h: 'Who owns bespoke software under UK law?',
        p: [
          'The company that writes it does, unless your contract says otherwise. GOV.UK guidance says that when you commission a copyright work, the first legal owner is the person or organisation that created it.',
          'Without a written agreement, you may be left with only a limited licence to use something you paid for. Our contracts assign the code and designs to you, and we suggest your solicitor checks the wording before you sign.',
        ],
      },
      {
        h: 'How does working with a team in India fit a UK day?',
        p: [
          'Your morning is our afternoon. India is 5.5 hours ahead of the UK in winter and 4.5 hours ahead in summer, so a 10am call in London is mid-afternoon in Delhi.',
          'In practice, you review progress over breakfast, we talk in your morning, and changes are ready the next day. If you need someone in your office each week, a local firm will suit you better.',
        ],
      },
      {
        h: 'What about UK GDPR if developers are outside the UK?',
        p: [
          'You can use developers in India, but giving them access to personal data from outside the UK counts as an international transfer and needs the right safeguards. The simplest answer is not to send real data at all.',
          'We build and test with made-up records, and your live system can run in a UK data centre region under your own account. If support needs access to live data, agree the terms with your data protection adviser first.',
        ],
      },
      {
        h: 'What should a bespoke software quote include?',
        p: ['It should be clear enough that another developer could price the same job. Look for:'],
        list: [
          'Every screen, user type and integration, listed by name',
          'What is not included',
          'Payment by milestone, linked to something you can open and test',
          'Hosting, licences and support costs after launch',
          'Who fixes bugs, and for how long',
        ],
      },
    ],
    sources: [ukCopyright],
    projects: ['attendance-payroll-saas', 'glass-recycling-company-website', 'certificate-verification-portal'],
    faqs: [
      { q: 'Do you have a UK office?', a: 'No. Our only office is in Kirti Nagar, New Delhi. We work with UK clients on Google Meet during UK mornings.' },
      { q: 'How much does bespoke software cost in the UK?', a: 'It depends on the number of screens, user types and integrations. We send a fixed quote in pounds after a free call. Our app development page for the UK lists published price ranges.' },
      { q: 'Can the software be hosted in the UK?', a: 'Yes. Major cloud providers have UK regions, and we set the hosting up in an account your company owns.' },
      { q: 'Can we start with a small piece of work?', a: 'Yes. A code review, a prototype or one integration is a sensible way to see how we work before a larger project.' },
    ],
    next: [
      { href: '/locations/uk/app-development/', label: 'App development for the UK' },
      { href: '/locations/uk/ai-automation-agency/', label: 'AI automation for UK businesses' },
      { href: '/outsource-software-development-to-india/', label: 'Outsourcing to India: rates and contracts' },
    ],
  },
  {
    path: '/locations/uk/app-development/',
    place: uk,
    service: 'mobile-app-development',
    name: 'App development for the UK',
    metaTitle: 'App Development Company for the UK: 2026 Costs | AR Medias',
    metaDescription: 'iPhone and Android app development for UK startups and businesses, with published UK price ranges for 2026 and a fixed quote in pounds.',
    h1: 'App development company for UK startups and businesses',
    accent: 'UK startups and businesses',
    eyebrow: 'iPhone and Android apps, one codebase',
    answer: 'We build iPhone and Android apps for UK companies from one Flutter codebase, so you pay for one build instead of two. You get design, development, testing and store submission for a fixed price in pounds.',
    facts: [
      { t: 'Platforms', d: 'iPhone and Android' },
      { t: 'Quote', d: 'Fixed, in GBP' },
      { t: 'Store accounts', d: 'In your company name' },
      { t: 'Test builds', d: 'On your own phone' },
    ],
    buildsTitle: 'Apps we can build for UK companies',
    builds: [
      { t: 'Startup first version', d: 'One core job done well, ready to put in front of users and investors.' },
      { t: 'Booking and membership apps', d: 'For gyms, salons, clinics and clubs, with payments through Stripe or GoCardless.' },
      { t: 'Field team apps', d: 'Job sheets, photos, signatures and routes that still work with no signal.' },
      { t: 'Delivery and ordering apps', d: 'Your own ordering channel, so fewer sales go through marketplaces.' },
      { t: 'Apps for existing software', d: 'A mobile front end for the web system your customers already use.' },
      { t: 'App rescue', d: 'Crashes, rejected store submissions and apps whose developer has disappeared.' },
    ],
    sections: [
      {
        h: 'How much does it cost to build an app in the UK in 2026?',
        p: [
          'UK agencies publish prices from about £10,000 for a small first version to £80,000 or more for a complex app. The table shows what two of them list.',
          'We are based in India, so our costs are different. We still quote for a written scope and not a guess. Ask us and a UK agency to price the same scope, then compare what each one leaves out.',
        ],
      },
      {
        h: 'What makes an app more expensive?',
        p: ['Extra user types, live features and outside services add the most. These usually move the price:'],
        list: [
          'Two or more kinds of user, such as customer, driver and admin',
          'Maps, chat, video or live tracking',
          'Payments that split money between several parties',
          'Working offline and syncing later',
          'Links to an older system with no modern API',
        ],
      },
      {
        h: 'Should you build for iPhone first, or both platforms?',
        p: [
          'Build for both if your customers are the general public, because a shared codebase makes the second platform a small addition. Start with one only when you know your users, such as a sales team who all carry iPhones.',
          'Native code still makes sense for heavy graphics or unusual hardware. We will tell you if your idea is one of those cases.',
        ],
      },
      {
        h: 'What do Apple and Google need from a UK company?',
        p: [
          'They need developer accounts in your company’s name, a privacy policy, and honest answers about the data your app collects. Start the accounts early, because company checks can take time.',
          'If the app has user accounts, plan a way for people to delete theirs. Reviewers look for it, and adding it late can delay a launch.',
        ],
      },
      {
        h: 'What happens after the app is live?',
        p: [
          'Budget for updates every year. New iOS and Android versions change how apps behave, and an app nobody maintains slowly stops working well.',
          'We can look after it on a monthly plan, or hand over the code and store access to your own developer.',
        ],
      },
    ],
    table: {
      after: 0,
      title: 'Published UK app prices, 2026',
      head: ['Type of app', 'Magora', 'Foresight Mobile'],
      rows: [
        ['First version (MVP)', '£10,000 to £25,000', '£15,000 to £40,000'],
        ['Mid-size app', '£25,000 to £60,000', '£40,000 to £80,000'],
        ['Complex or regulated app', '£80,000 to £120,000', '£80,000 or more'],
      ],
    },
    sources: [magora, foresight],
    projects: ['gps-territory-running-game', 'attendance-payroll-saas', 'digital-product-passport-blockchain'],
    faqs: [
      { q: 'How long does it take to build an app?', a: 'Most apps we build take two to four months, depending on features. A simple first version can be quicker.' },
      { q: 'Can we meet you in the UK?', a: 'No, we do not have a UK office. Calls are on Google Meet in your morning, and you test each build on your own phone.' },
      { q: 'Will our app idea stay private?', a: 'Yes. Send your NDA with your first message and we will review it before you share the details.' },
      { q: 'Can you add AI to an existing app?', a: 'Yes, if we have access to the code. We start with one feature, such as search or support chat, and set a limit on its running cost.' },
    ],
    next: [
      { href: '/mvp-development-for-startups/', label: 'MVP development for startups' },
      { href: '/pricing/app-development-cost/', label: 'App costs in other countries' },
      { href: '/locations/uk/', label: 'Bespoke software for the UK' },
    ],
  },
  {
    path: '/locations/uk/ai-automation-agency/',
    place: uk,
    service: 'ai-automation',
    name: 'AI automation agency for the UK',
    metaTitle: 'AI Automation Agency for UK Businesses | AR Medias',
    metaDescription: 'AI automation for UK small businesses: enquiry handling, quoting, Xero and Sage admin, with UK data rules planned in. Fixed quotes in pounds.',
    h1: 'AI automation agency for UK small businesses',
    accent: 'UK small businesses',
    eyebrow: 'For firms with more admin than staff',
    answer: 'We automate the admin that slows down UK small businesses: answering enquiries, preparing quotes, chasing documents and moving data into your accounts. Every project starts with one job, a fixed price in pounds and a person who can step in.',
    facts: [
      { t: 'Quote', d: 'Fixed, in GBP' },
      { t: 'Starts with', d: 'One workflow' },
      { t: 'Works with', d: 'Xero, Sage, Microsoft 365' },
      { t: 'Control', d: 'A person can always step in' },
    ],
    buildsTitle: 'Admin we can take off your desk',
    builds: [
      { t: 'Enquiry triage', d: 'Emails, web forms and WhatsApp messages sorted, answered or sent to the right person.' },
      { t: 'Quotes from site notes', d: 'Voice notes and photos turned into a draft quote in your template.' },
      { t: 'Document chasing', d: 'Polite reminders until a client has sent everything an accountant, broker or solicitor needs.' },
      { t: 'Purchase invoices', d: 'Bills read from email and prepared in Xero or Sage for approval.' },
      { t: 'Meeting follow-up', d: 'Notes, actions and CRM updates drafted after each call for you to check.' },
      { t: 'Tender search', d: 'New public contract notices matched to what you do and summarised each morning.' },
    ],
    sections: [
      {
        h: 'What does an AI automation agency do?',
        p: [
          'It finds repeated work in your business and builds software to do it, using AI only where the task needs reading or writing. Much of the value often comes from plain automation that connects two systems.',
          'Be careful with anyone who begins with a tool instead of your process. The first question should be what your team does by hand every day.',
        ],
      },
      {
        h: 'Can AI make decisions about customers in the UK?',
        p: [
          'It can in more situations than before, but people need protection. The Data (Use and Access) Act 2025 lets organisations make significant decisions by automated means alone in wider circumstances, as long as safeguards are in place.',
          'Those safeguards include letting people challenge a decision and ask for a human to look at it. For small firms, we suggest a simpler rule: AI prepares, a person decides. That covers credit, hiring, insurance and anything about health.',
        ],
      },
      {
        h: 'Can you send automated marketing messages to UK customers?',
        p: [
          'You need permission first for emails to individual customers. GOV.UK says each message must make clear who you are and what you are selling, and people must be able to opt out.',
          'We build that into the workflow. Consent is saved with its date and source, and an opt-out takes effect across every channel at once.',
        ],
      },
      {
        h: 'How do you know whether an automation pays for itself?',
        p: [
          'Time the job before you automate it. Count how many times it happens in a week and how long each one takes, then compare that with the build price and the monthly running cost.',
          'If the saving is less than a few hours a month, we will suggest leaving it alone. Small jobs with many exceptions are often faster by hand.',
        ],
      },
      {
        h: 'Is Microsoft Copilot or ChatGPT enough on its own?',
        p: [
          'Often, yes, for writing, summarising and research by one person. You need a built automation when the work must happen without someone opening a chat window, or when it has to update another system every time.',
        ],
      },
    ],
    sources: [ukDuaa, ukMarketing],
    projects: ['ai-whatsapp-instagram-automation', 'ai-legal-research-assistant', 'ivr-broadcast-order-portal'],
    faqs: [
      { q: 'How much does AI automation cost for a small UK business?', a: 'You pay a fixed price for the build, plus the monthly cost of AI usage and tools in your own accounts. We estimate both before you decide.' },
      { q: 'Are you based in the UK?', a: 'No. We work from New Delhi and hold calls in UK mornings. We have no UK office and say so before you hire us.' },
      { q: 'Will our data be used to train AI models?', a: 'We use business accounts in your name and check the provider’s data terms with you before any customer data is sent.' },
      { q: 'Do we need to change our software?', a: 'Usually not. If your tools have an API or can send email, we can connect them as they are.' },
    ],
    next: [
      { href: '/services/ai-automation/', label: 'How our AI automation works' },
      { href: '/pricing/ai-chatbot-cost/', label: 'AI chatbot cost' },
      { href: '/locations/uk/', label: 'Bespoke software for the UK' },
    ],
  },
  // ---------------------------------------------------------------- Saudi Arabia
  {
    path: '/locations/saudi-arabia/',
    place: ksa,
    service: 'custom-software-development',
    name: 'Software development for Saudi Arabia',
    metaTitle: 'Software Development Company for Saudi Arabia | AR Medias',
    metaDescription: 'Custom software, web apps and CRMs for companies in Riyadh, Jeddah and Dammam: Arabic and English screens, in-Kingdom hosting options, quotes in SAR.',
    h1: 'Software development company for Saudi Arabia',
    accent: 'Saudi Arabia',
    eyebrow: 'For companies in Riyadh, Jeddah, Dammam and across the Kingdom',
    answer: 'We build custom software for Saudi companies, with Arabic and English treated as equals from the first design. You get a written scope, a fixed price in riyals and the choice of hosting your data inside the Kingdom.',
    facts: [
      { t: 'Quote', d: 'Fixed, in SAR' },
      { t: 'Screens', d: 'Arabic and English' },
      { t: 'Time gap', d: '2.5 hours' },
      { t: 'Hosting', d: 'In-Kingdom options' },
    ],
    buildsTitle: 'Software Saudi companies can ask us for',
    builds: [
      { t: 'Business management systems', d: 'Sales, purchasing, stock and approvals in one place, with roles for each department.' },
      { t: 'Contracting and project tools', d: 'Progress claims, subcontractors, materials and site photos tracked by project.' },
      { t: 'CRM and WhatsApp follow-up', d: 'Enquiries from your website, ads and WhatsApp in one list, with an owner for each.' },
      { t: 'Clinic and training systems', d: 'Appointments, courses, certificates and reminders in both languages.' },
      { t: 'Company websites', d: 'Fast bilingual sites with a proper right-to-left layout.' },
      { t: 'Dashboards for management', d: 'Daily numbers from several branches or companies on one screen.' },
    ],
    sections: [
      {
        h: 'What makes good Arabic software?',
        p: [
          'The Arabic version should feel like the original, not a translation. Menus, tables, icons and progress bars run from right to left, while phone numbers, prices and English product names still read correctly inside Arabic text.',
          'We design both directions together, support Hijri and Gregorian dates where you need them, and ask a native Arabic speaker on your side to approve the wording before launch.',
        ],
      },
      {
        h: 'Does your data have to stay in Saudi Arabia?',
        p: [
          'It depends on the data. The Personal Data Protection Law allows some transfers abroad when its conditions are met, while sensitive, financial and government data can face stricter rules.',
          'Decide this before anyone writes code, because moving a live system later is expensive. We can host in a cloud region inside the Kingdom, and we develop with test data so real records do not leave it. Your legal adviser should confirm what applies to your sector.',
        ],
      },
      {
        h: 'Can an Indian company work for a Saudi client?',
        p: [
          'Yes, for most private companies. Some government and large corporate contracts require a supplier registered in Saudi Arabia, so check your procurement rules first.',
          'We do not have a Saudi company or office. If your contract needs one, a local partner can hold the contract while we build.',
        ],
      },
      {
        h: 'How do we work across two different weekends?',
        p: [
          'We plan the week around the days we share. The Saudi working week usually runs from Sunday to Thursday, so we hold reviews between Monday and Thursday.',
          'India is 2.5 hours ahead of Riyadh. Your morning starts at our midday, and we share most of the afternoon. During Ramadan, we move calls to suit your hours.',
        ],
      },
      {
        h: 'How should you choose a software company in Saudi Arabia?',
        p: ['Test the parts that matter in the Kingdom before you compare prices:'],
        list: [
          'Ask to see a working Arabic screen, not a picture of one',
          'Ask where the database will be hosted and who holds the login',
          'If the system issues invoices, ask how it will connect to ZATCA',
          'Ask who will support your staff in Arabic after launch',
          'Make sure the contract gives your company the source code',
        ],
      },
    ],
    sources: [pdpl],
    projects: ['luxury-real-estate-website', 'attendance-payroll-saas', 'ai-whatsapp-instagram-automation'],
    faqs: [
      { q: 'Do you have an office in Riyadh?', a: 'No. Our only office is in New Delhi. We work with Saudi clients on Google Meet during your working day.' },
      { q: 'Do your team speak Arabic?', a: 'We work in English and Hindi. The software can be fully bilingual, and we ask for a native Arabic speaker on your side to approve the text.' },
      { q: 'Can you connect Mada, STC Pay or Tabby?', a: 'Usually, yes, through a payment provider that supports them. Your company opens the merchant account, and we connect it.' },
      { q: 'Can you take over a system another company built?', a: 'Yes, if you have the source code and server access. We review it first and tell you whether repairing or rebuilding makes more sense.' },
    ],
    next: [
      { href: '/locations/saudi-arabia/erp-zatca-integration/', label: 'ERP and ZATCA e-invoicing' },
      { href: '/locations/saudi-arabia/app-development/', label: 'App development for Saudi Arabia' },
      { href: '/outsource-software-development-to-india/', label: 'Contracts and rates in India' },
    ],
  },
  {
    path: '/locations/saudi-arabia/erp-zatca-integration/',
    place: ksa,
    service: 'erp-development',
    name: 'ERP and ZATCA integration',
    metaTitle: 'ERP & ZATCA Phase 2 Integration in Saudi Arabia | AR Medias',
    metaDescription: 'ERP software for Saudi companies and ZATCA phase 2 e-invoicing integration. Who Wave 25 covers, the 1 February 2027 date and how to prepare.',
    h1: 'ERP software and ZATCA integration',
    accent: 'ZATCA integration',
    eyebrow: 'E-invoicing for businesses in Saudi Arabia',
    answer: 'We build ERP systems for Saudi companies and connect existing billing software to ZATCA’s Fatoora platform. If your VAT-able revenue passed SAR 187,500 in any year from 2022 to 2025, you are in Wave 25 or an earlier one, and the Wave 25 date is 1 February 2027.',
    facts: [
      { t: 'Wave 25 date', d: '1 February 2027' },
      { t: 'Threshold', d: 'Above SAR 187,500' },
      { t: 'Works with', d: 'Odoo, ERPNext, custom' },
      { t: 'Quote', d: 'Fixed, in SAR' },
    ],
    buildsTitle: 'What we can set up',
    builds: [
      { t: 'Fatoora connection', d: 'Your billing system registered, tested and connected to ZATCA’s platform.' },
      { t: 'Compliant invoices', d: 'The required format, QR code, digital signature and invoice sequence.' },
      { t: 'Odoo and ERPNext', d: 'Set-up, custom modules and e-invoicing for open-source ERPs.' },
      { t: 'Custom ERP', d: 'Purchasing, stock, projects and approvals for companies that have outgrown standard software.' },
      { t: 'POS and online stores', d: 'Shop and website sales sent through the same invoicing process.' },
      { t: 'Error monitoring', d: 'Rejected invoices flagged at once with a reason your accountant can act on.' },
    ],
    sections: [
      {
        h: 'Who has to complete ZATCA phase 2 by 1 February 2027?',
        p: [
          'Wave 25 covers taxpayers whose revenue subject to VAT was above SAR 187,500 in 2022, 2023, 2024 or 2025. ZATCA announced it in July 2026, and KPMG reports that those businesses must connect by 1 February 2027.',
          'Earlier waves covered larger businesses, and their dates have passed. ZATCA says it notifies the taxpayers it targets, so check your registered email and your Fatoora account, and ask your tax adviser if you are unsure.',
        ],
      },
      {
        h: 'What is the difference between phase 1 and phase 2?',
        p: [
          'Phase 1 was about creating electronic invoices. Phase 2 is about connecting your system to ZATCA, so that invoices are shared with the authority in a set format.',
          'Standard invoices to other businesses are cleared by ZATCA before the buyer receives them. Simplified invoices to consumers are reported within 24 hours. A PDF made in Word or Excel is not enough for either.',
        ],
      },
      {
        h: 'Do you need a new ERP for ZATCA?',
        p: [
          'Not always. If your current software has an API or a supported e-invoicing module, connecting it is usually faster and cheaper than replacing it.',
          'Replace it when it is no longer supported, or when staff already keep the real numbers in Excel. Do not change your whole ERP a few weeks before a deadline. Connect invoicing first and plan the larger move afterwards.',
        ],
      },
      {
        h: 'What should you prepare before the integration starts?',
        p: ['Most delays come from missing data, not from code. Have these ready:'],
        list: [
          'VAT registration details and access to your Fatoora account',
          'Customer names, VAT numbers and national addresses, corrected and complete',
          'Samples of each invoice type you issue, including credit and debit notes',
          'A list of every till, branch and system that creates invoices',
          'The person who can answer tax questions during testing',
        ],
      },
      {
        h: 'What happens when ZATCA rejects an invoice?',
        p: [
          'The platform returns an error, and someone has to correct the cause and submit again. Common causes are missing buyer details, wrong VAT categories and totals that do not match after rounding.',
          'We test with your own examples before going live, and set up alerts so a rejected invoice is seen the same day and not at the end of the month.',
        ],
      },
    ],
    table: {
      after: 2,
      title: 'Three ways to become ready',
      head: ['', 'Best when', 'Watch out for'],
      rows: [
        ['Ready-made e-invoicing software', 'You issue simple invoices from one place', 'Monthly fees, and typing the same data twice'],
        ['Connect your current system', 'The software works and has an API', 'Old customer data must be cleaned first'],
        ['Move to a new ERP', 'The current system is already failing you', 'It takes longer, so do not leave it until the deadline'],
      ],
    },
    sources: [zatca, kpmg],
    projects: ['attendance-payroll-saas', 'ivr-broadcast-order-portal', 'certificate-verification-portal'],
    faqs: [
      { q: 'Are you approved or accredited by ZATCA?', a: 'No. We are a software company that builds and connects systems. If you prefer a provider listed by ZATCA, we can connect your software to theirs.' },
      { q: 'Can you connect Odoo to ZATCA?', a: 'Yes. We check your Odoo version and hosting first, because they decide whether a standard module is enough or custom work is needed.' },
      { q: 'Do you give tax advice?', a: 'No. Your accountant or tax adviser decides how each sale is treated. We make the system follow those rules.' },
      { q: 'How long does the integration take?', a: 'It depends on how many systems create invoices and how clean your data is. We give you a date after seeing your software and sample invoices.' },
    ],
    next: [
      { href: '/services/erp-development/', label: 'How we build ERP systems' },
      { href: '/blog/custom-erp-vs-odoo-erpnext-tally/', label: 'Custom ERP or Odoo and ERPNext?' },
      { href: '/locations/saudi-arabia/', label: 'Software development for Saudi Arabia' },
    ],
  },
  {
    path: '/locations/saudi-arabia/app-development/',
    place: ksa,
    service: 'mobile-app-development',
    name: 'App development for Saudi Arabia',
    metaTitle: 'App Development for Saudi Arabia: Costs in SAR | AR Medias',
    metaDescription: 'Arabic and English mobile apps for Saudi companies, with published 2026 costs in riyals, payment options and privacy points to settle first.',
    h1: 'Mobile app development for Saudi companies',
    accent: 'Saudi companies',
    eyebrow: 'iPhone and Android, Arabic and English',
    answer: 'We build bilingual mobile apps for Saudi businesses, for iPhone and Android from one codebase. Arabic is part of the design from the first screen, and you get a fixed price in riyals before work starts.',
    facts: [
      { t: 'Platforms', d: 'iPhone and Android' },
      { t: 'Languages', d: 'Arabic and English' },
      { t: 'Quote', d: 'Fixed, in SAR' },
      { t: 'Store accounts', d: 'In your company name' },
    ],
    buildsTitle: 'Apps we can build for the Saudi market',
    builds: [
      { t: 'Ordering and delivery', d: 'Menus, live orders, drivers and pickup for restaurants and shops.' },
      { t: 'Home and car services', d: 'Customers book a visit and staff receive the job with its location.' },
      { t: 'Clinic apps', d: 'Appointments, reminders and family profiles, with health data kept to a minimum.' },
      { t: 'Real estate apps', d: 'Listings, viewing requests and agent chat in both languages.' },
      { t: 'Staff and field apps', d: 'Attendance, tasks and site reports for contractors and facilities teams.' },
      { t: 'Loyalty apps', d: 'Points, offers and branch details customers can use without calling.' },
    ],
    sections: [
      {
        h: 'How much does app development cost in Saudi Arabia?',
        p: [
          'Published guides start at about SAR 30,000 for a basic app and go beyond SAR 500,000 for complex ones. These figures come from development companies, so treat them as a rough guide.',
          'The same guides disagree a lot in the middle, because one company’s medium app is another’s complex one. Send the same feature list to everyone you ask, and compare what is included.',
        ],
      },
      {
        h: 'Should the app launch in Arabic, English or both?',
        p: [
          'Launch in both if you sell to the public. Use Arabic first if your customers are mostly Saudi families, and add other languages such as Urdu or Hindi if the app is for workers.',
          'Adding Arabic later means redoing many screens, so it costs more than designing for it from the start.',
        ],
      },
      {
        h: 'Which payment methods should a Saudi app support?',
        p: [
          'Offer Mada cards and Apple Pay first, then add STC Pay and pay-later services such as Tabby or Tamara if your order size suits them. A payment provider that serves the Kingdom can cover several of these with one connection.',
          'Your company needs its own merchant account. Apply early, because approval takes time and we cannot do it for you.',
        ],
      },
      {
        h: 'What does the Saudi data law mean for your app?',
        p: [
          'Ask only for the data the app needs, say why you need it and get clear consent. The Personal Data Protection Law also sets conditions on sending personal data outside the Kingdom.',
          'This affects your hosting, analytics and even some notification tools. We list where each service keeps its data, so your adviser can approve the list before we build.',
        ],
      },
      {
        h: 'How do you test an app when your team is in India?',
        p: [
          'You install every build on your own phones, and your team uses it on local networks and in real branches. We test Arabic layouts, small screens and slow connections before each release.',
          'For delivery or location apps, plan a trial in one district before you open the whole city.',
        ],
      },
    ],
    table: {
      after: 0,
      title: 'Published app costs in Saudi Arabia, in SAR',
      head: ['Type of app', 'TekRevol', 'Apptunix'],
      rows: [
        ['Basic', '30,000 to 100,000', '37,500 to 67,500'],
        ['Medium', '100,000 to 500,000', 'Not listed separately'],
        ['Complex', '500,000 to 1,000,000 or more', '112,500 to 225,000'],
      ],
    },
    sources: [tekrevol, apptunix, pdpl],
    projects: ['gps-territory-running-game', 'digital-product-passport-blockchain', 'attendance-payroll-saas'],
    faqs: [
      { q: 'How long does it take to build an app?', a: 'Most apps we build take two to four months, depending on features. Payment approval and Arabic review can add time.' },
      { q: 'Do you have a team in Saudi Arabia?', a: 'No. Our team is in New Delhi, 2.5 hours ahead of Riyadh, and calls are on Google Meet in your working day.' },
      { q: 'Who owns the app?', a: 'You do. The code, designs and store accounts belong to your company, and the contract says so.' },
      { q: 'Can the app connect to our ERP?', a: 'Yes, if the ERP has an API or lets us build one. We check this first, because it affects the price.' },
    ],
    next: [
      { href: '/locations/saudi-arabia/erp-zatca-integration/', label: 'ERP and ZATCA e-invoicing' },
      { href: '/services/mobile-app-development/', label: 'How we build mobile apps' },
      { href: '/locations/saudi-arabia/', label: 'Software development for Saudi Arabia' },
    ],
  },
  // ---------------------------------------------------------------- Singapore
  {
    path: '/locations/singapore/',
    place: sg,
    service: 'custom-software-development',
    name: 'Custom software for Singapore',
    metaTitle: 'Custom Software Development for Singapore SMEs | AR Medias',
    metaDescription: 'Custom software, CRMs and ERPs for Singapore SMEs: InvoiceNow dates, how grants changed in 2026 and a fixed quote in Singapore dollars.',
    h1: 'Custom software development for Singapore SMEs',
    accent: 'Singapore SMEs',
    eyebrow: 'Working with Singapore teams from New Delhi',
    answer: 'We build custom software for small and mid-sized companies in Singapore: CRMs, job management, inventory and customer portals. You get a fixed quote in Singapore dollars and a working day that overlaps with ours for most of the afternoon.',
    facts: [
      { t: 'Quote', d: 'Fixed, in SGD' },
      { t: 'Time gap', d: '2.5 hours' },
      { t: 'Works with', d: 'Xero, HubSpot, Shopify' },
      { t: 'Code', d: 'Yours, in your repository' },
    ],
    buildsTitle: 'Systems we can build for SMEs',
    builds: [
      { t: 'Job and service management', d: 'Quotes, schedules, photos and sign-off for aircon, renovation and facilities companies.' },
      { t: 'Inventory and orders', d: 'One stock count across your shop, marketplace listings and warehouse.' },
      { t: 'CRM for sales teams', d: 'Enquiries from WhatsApp, forms and events, with follow-ups nobody forgets.' },
      { t: 'Tuition and training systems', d: 'Classes, attendance, make-up lessons, fees and parent updates.' },
      { t: 'Regional dashboards', d: 'Sales and stock from Singapore, Malaysia and Indonesia in one currency view.' },
      { t: 'Links between systems', d: 'Accounting, HR and e-commerce tools that share data without manual exports.' },
    ],
    sections: [
      {
        h: 'Can you use the PSG grant for custom software?',
        p: [
          'No, not for new applications. Enterprise Singapore says the PSG, EDG and MRA schemes ceased on 29 September 2026, and businesses now apply under the EDGE Grant. Many websites still advertise PSG, so check the date on any guide you read.',
          'EDGE support is up to 70% for SMEs and depends on the activity. We are not a pre-approved vendor, so do not plan your budget around a grant for our work. Ask Enterprise Singapore about your case before you sign with anyone.',
        ],
      },
      {
        h: 'When does InvoiceNow become compulsory for your business?',
        p: [
          'It depends on when you registered for GST and on your yearly supplies. New voluntary GST registrants have been included since 1 April 2026, and existing businesses join in stages from 2028 to 2031.',
          'If you are ordering billing or ERP software now, make sure it can connect to InvoiceNow later. IRAS has told businesses registered before 2026 their date, and its website lets you check yours.',
        ],
      },
      {
        h: 'Should an SME build custom software or buy a package?',
        p: [
          'Buy a package for accounting, payroll and other work that every company does the same way. Build when your process is different and staff spend hours each week working around the software.',
          'A mix is common: Xero for the books, a ready-made HR tool, and one custom system for the part that makes your company different.',
        ],
      },
      {
        h: 'Is it safe to use a developer outside Singapore?',
        p: [
          'It can be, if you control the accounts and the data. Your company remains responsible for personal data under the PDPA, including when it is sent overseas.',
          'We work with test data, host in a Singapore cloud region under your own account, and give each developer only the access they need. You can remove that access at any time.',
        ],
      },
      {
        h: 'How do we work together day to day?',
        p: [
          'India is 2.5 hours behind Singapore, so your 11.30am is our 9am. We hold calls after your lunch, and share a staging link you can open whenever you like.',
        ],
      },
    ],
    table: {
      after: 1,
      title: 'GST InvoiceNow dates published by IRAS',
      head: ['Who', 'Applies from'],
      rows: [
        ['New voluntary GST registrants', '1 April 2026'],
        ['Existing, yearly supplies up to S$200,000', '1 April 2028'],
        ['Existing, yearly supplies up to S$1,000,000', '1 April 2029'],
        ['Existing, yearly supplies up to S$4,000,000', '1 April 2030'],
        ['Existing, yearly supplies above S$4,000,000', '1 April 2031'],
      ],
    },
    sources: [psg, edge, iras],
    projects: ['attendance-payroll-saas', 'certificate-verification-portal', 'ivr-broadcast-order-portal'],
    faqs: [
      { q: 'Do you have an office in Singapore?', a: 'No. Our only office is in New Delhi. We work with Singapore clients on Google Meet in your afternoon.' },
      { q: 'How much does custom software cost in Singapore?', a: 'It depends on the number of screens, user types and integrations. We send a fixed quote in Singapore dollars after a free call.' },
      { q: 'Can you connect our software to Xero?', a: 'Yes. Xero has an API for invoices, contacts and payments, and we test the connection on a demo company first.' },
      { q: 'What if we want to change developer later?', a: 'You can. The code sits in your repository and we use common tools, so another team can continue the work.' },
    ],
    next: [
      { href: '/locations/singapore/website-design/', label: 'Website design for Singapore' },
      { href: '/locations/singapore/whatsapp-ai-chatbot/', label: 'WhatsApp and AI chatbots' },
      { href: '/services/crm-development/', label: 'Custom CRM development' },
    ],
  },
  {
    path: '/locations/singapore/website-design/',
    place: sg,
    service: 'website-development',
    name: 'Website design for Singapore',
    metaTitle: 'Website Design for Singapore Businesses: Prices | AR Medias',
    metaDescription: 'Website design for Singapore companies: published 2026 prices in SGD, what a quote should include and what replaced the PSG grant.',
    h1: 'Website design for Singapore businesses',
    accent: 'Singapore businesses',
    eyebrow: 'Company websites and online stores',
    answer: 'We design and build fast websites and online stores for Singapore companies, with a fixed price in Singapore dollars. You see the design before we build it, and you own the site, the domain and every login.',
    facts: [
      { t: 'Quote', d: 'Fixed, in SGD' },
      { t: 'Design', d: 'Approved before we build' },
      { t: 'Payments', d: 'PayNow and cards' },
      { t: 'Ownership', d: 'Domain, site and logins' },
    ],
    buildsTitle: 'Websites we can build for you',
    builds: [
      { t: 'Company websites', d: 'Clear services, proof and contact details for firms that sell to other businesses.' },
      { t: 'Online stores', d: 'Shopify or WooCommerce with delivery slots, PayNow and card payments.' },
      { t: 'Booking websites', d: 'Clinics, salons and studios where customers pick a time and pay a deposit.' },
      { t: 'Campaign pages', d: 'One offer, one form and proper tracking for Google and Meta ads.' },
      { t: 'Redesigns', d: 'A new look without losing the pages that already rank on Google.' },
      { t: 'Bilingual sites', d: 'English and Chinese versions, with text you supply or have checked.' },
    ],
    sections: [
      {
        h: 'How much does website design cost in Singapore?',
        p: [
          'Published 2026 guides start at about S$1,000 for a template site and go to S$50,000 or more for a large online store. Most small company websites fall well below the top of that range.',
          'The gap comes from custom design, the number of page types and who writes the content. Ask for a price with and without copywriting, because this is where quotes differ most.',
        ],
      },
      {
        h: 'Can you still get a PSG grant for a website?',
        p: [
          'No. PSG closed to new applications on 29 September 2026 and was replaced by the EDGE Grant. If an agency still offers you a PSG website package, ask it to show you the current scheme.',
          'We are not a pre-approved vendor and do not process grants. Our quote is the full price, so compare it with what you would really pay elsewhere after any support.',
        ],
      },
      {
        h: 'What should a small business website include?',
        p: ['It should answer a visitor’s first questions without making them call. We start with these:'],
        list: [
          'What you do and who it is for, visible without scrolling',
          'Prices or price ranges, if you can share them',
          'Photos of real work, staff or premises',
          'WhatsApp and phone buttons that are easy to press on a phone',
          'Your UEN and address, so people can check you are a real company',
        ],
      },
      {
        h: 'How do you make a website show up on Google in Singapore?',
        p: [
          'Give each service its own useful page, make the site quick, and keep your Google Business Profile accurate with real reviews. These matter more than repeating “Singapore” on every line.',
          'New sites take time to rank. For enquiries this month, run a small ad campaign to one good page while search grows.',
        ],
      },
      {
        h: 'WordPress, Shopify or a custom site?',
        p: [
          'Choose Shopify if you mainly sell products, and WordPress if your team publishes content often. A custom-coded site suits companies that want the best speed and fewer updates to manage.',
        ],
      },
    ],
    table: {
      after: 0,
      title: 'Published website prices in Singapore, 2026',
      head: ['Type of site', 'WE Interactive', 'Mapletree Media'],
      rows: [
        ['Template or basic site', 'S$3,000 to S$8,000', 'S$1,000 to S$3,000'],
        ['Custom business site', 'S$10,000 to S$25,000', 'S$5,000 to S$15,000'],
        ['Online store', 'S$15,000 to S$50,000 or more', 'S$3,000 to S$15,000 or more'],
      ],
    },
    sources: [weInteractive, mapletree, psg],
    projects: ['glass-recycling-company-website', 'luxury-real-estate-website', 'ai-whatsapp-instagram-automation'],
    faqs: [
      { q: 'How long does a website take?', a: 'It depends on the number of pages and how soon the text and photos are ready. We agree dates for design, build and launch in the scope.' },
      { q: 'Can we update the website ourselves?', a: 'Yes. We set up simple editing for the parts you change often and record a short video showing your team how.' },
      { q: 'Do you meet clients in Singapore?', a: 'No. We work from New Delhi and hold calls on Google Meet in your afternoon.' },
      { q: 'Will our old Google rankings survive a redesign?', a: 'We protect them by listing every current page and redirecting each old address to its new one. Some movement after launch is normal.' },
    ],
    next: [
      { href: '/pricing/website-development-cost/', label: 'Website costs in other countries' },
      { href: '/services/website-development/', label: 'How we build websites' },
      { href: '/locations/singapore/', label: 'Custom software for Singapore' },
    ],
  },
  {
    path: '/locations/singapore/whatsapp-ai-chatbot/',
    place: sg,
    service: 'ai-automation',
    name: 'WhatsApp and AI chatbots for Singapore',
    metaTitle: 'WhatsApp Automation & AI Chatbot Singapore | AR Medias',
    metaDescription: 'WhatsApp automation and AI chatbots for Singapore businesses: Business API set-up, booking flows and Do Not Call rules. Fixed quotes in SGD.',
    h1: 'WhatsApp automation and AI chatbots for Singapore',
    accent: 'Singapore',
    eyebrow: 'For clinics, tuition centres, F&B and services',
    answer: 'We build WhatsApp and website chatbots that answer common questions, take bookings and pass the rest to your staff. They run on the official WhatsApp Business API, in your company’s own account, for a fixed price in Singapore dollars.',
    facts: [
      { t: 'Channel', d: 'Official WhatsApp API' },
      { t: 'Account', d: 'In your company name' },
      { t: 'Hand-over', d: 'To your staff, any time' },
      { t: 'Quote', d: 'Fixed, in SGD' },
    ],
    buildsTitle: 'Chat flows that save staff time',
    builds: [
      { t: 'Clinic appointments', d: 'New bookings, changes and reminders, without giving medical advice.' },
      { t: 'Tuition enquiries', d: 'Level, subject and free slots collected before your centre calls the parent.' },
      { t: 'Restaurant bookings', d: 'Table requests, opening hours and event enquiries answered during service.' },
      { t: 'Home service quotes', d: 'Photos, address and preferred time gathered for aircon, cleaning and repairs.' },
      { t: 'Order questions', d: 'Delivery status and returns answered from your live store data.' },
      { t: 'Answers from your documents', d: 'An AI assistant limited to your price list, policies and FAQs.' },
    ],
    sections: [
      {
        h: 'Do you need AI, or is a simple menu bot enough?',
        p: [
          'A menu is enough when customers want one of a few things, such as a booking or your opening hours. It is cheaper, and it never makes up an answer.',
          'Add AI when people ask in their own words, mix languages or want something explained. Many good bots use both: buttons for the common paths, and AI for everything else.',
        ],
      },
      {
        h: 'Does the Do Not Call Registry apply to WhatsApp?',
        p: [
          'Yes, for marketing. The PDPC’s guidelines say the rules cover messages sent to a Singapore number through apps such as WhatsApp.',
          'You do not need to check the registry when you hold clear consent for that number, in writing or another form you can produce later. The PDPC prefers people to opt in. A message that only asks for consent also counts as marketing, so collect it on a form or in person.',
        ],
      },
      {
        h: 'What does WhatsApp charge in 2026?',
        p: [
          'Meta charges for each message it delivers, and the price depends on its type and the customer’s country. Messages from customers to you are free.',
          'Since 1 October 2026, ordinary replies also cost money after the first 1,000 a month for each business number. We work out a likely monthly bill from your chat volume before you decide.',
        ],
      },
      {
        h: 'Can a chatbot understand Singlish and mixed languages?',
        p: [
          'Modern AI models handle English, Chinese, Malay and everyday mixing quite well, but not perfectly. We test with real messages from your customers, with names and numbers removed.',
          'When the bot is unsure, it should ask one short question or call a person. We review the first weeks of chats with you and correct the weak answers.',
        ],
      },
      {
        h: 'What should a chatbot never do?',
        p: ['It should not handle anything where a wrong answer does real harm. We block these by default:'],
        list: [
          'Medical, legal or financial advice',
          'Refunds, discounts and promises outside your policy',
          'Asking for NRIC numbers or card details in chat',
          'Pretending to be a person when a customer asks',
        ],
      },
    ],
    sources: [dnc, metaPricing],
    projects: ['ai-whatsapp-instagram-automation', 'ai-legal-research-assistant', 'ivr-broadcast-order-portal'],
    faqs: [
      { q: 'Can we keep our current WhatsApp number?', a: 'Usually, yes. We check how it is used now and plan the move. Back up important chats first, because old messages may not appear in the new inbox.' },
      { q: 'How much does an AI chatbot cost?', a: 'You pay a fixed price for the build, then Meta’s message fees and AI usage in your own accounts. We estimate all three before you approve anything.' },
      { q: 'Will it replace our front desk?', a: 'No. It answers repeated questions and works after hours. Your staff keep the conversations that need judgement.' },
      { q: 'Do you support Telegram or Instagram as well?', a: 'Yes. The same answers and booking flow can run on Telegram, Instagram and your website.' },
    ],
    next: [
      { href: '/blog/whatsapp-automation-for-business/', label: 'WhatsApp automation explained' },
      { href: '/pricing/ai-chatbot-cost/', label: 'AI chatbot cost' },
      { href: '/locations/singapore/', label: 'Custom software for Singapore' },
    ],
  },
];
