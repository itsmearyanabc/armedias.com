// Noida and Gurgaon service pages. The city pages themselves are in cities.ts and own the
// "IT / software company" searches; these own website design and apps. Rules are in ncr.ts.
import type { NcrPage } from './ncr';
import { proshalaWeb, smarterWeb, ndimensionApp } from './ncr-sources';

export const ncrCityPages: NcrPage[] = [
  {
    city: 'noida',
    slug: 'website-designing-company',
    service: 'website-development',
    name: 'Website designing',
    metaTitle: 'Website Designing Company in Noida | AR Medias',
    metaDescription: "Website designing for Noida and Greater Noida companies: B2B, SaaS, factory and institute websites. We meet at your office. Written INR quote.",
    h1: 'Website designing company in Noida',
    accent: 'Noida',
    answer: "We design and build websites for companies in Noida and Greater Noida, from software firms in Sector 62 and 63 to factories in Phase 2 and Ecotech. Our office is in Kirti Nagar, Delhi, on the same Blue Line as Sector 62, and we come to you for the meetings that matter.",
    buildsTitle: 'Websites Noida companies ask for.',
    builds: [
      { t: 'IT and SaaS companies', d: "Product pages, documentation, case studies and a demo form that reaches sales in seconds." },
      { t: 'Manufacturers and exporters', d: "Capabilities, machines, certificates and a product catalogue that a purchase manager abroad can judge in five minutes." },
      { t: 'Schools, colleges and institutes', d: "Courses, fees, results and an admission form that does not break on the last date." },
      { t: 'Real estate projects', d: "Project microsites with floor plans, location, RERA number and a site visit form connected to your CRM." },
      { t: 'Clinics and local services', d: "A clear page for each service, timings, map and booking, for people searching in their own sector." },
      { t: 'Career pages', d: "Openings and applications in one place, for companies that hire all year." },
    ],
    sections: [
      {
        h: 'What should a B2B website in Noida do first?',
        p: [
          "Answer the question a buyer asks before calling: have these people done this for someone like me? That means naming your industries, showing two or three projects properly, and writing about the problem in the client's words.",
          "Many technology company sites in Noida say the same thing: end-to-end solutions, a globe, and forty service names in a menu. A site that says one specific thing clearly already stands apart.",
        ],
      },
      {
        h: 'Do you have an office in Noida?',
        p: [
          "No. We have one office, in Kirti Nagar in West Delhi, and we would rather tell you that than rent a virtual address. For Noida clients we hold the first meeting, design review and training at your office, and do the rest on Google Meet with a private link to the site as it is built.",
        ],
      },
      {
        h: 'How do you help a Noida business get found on Google?',
        p: ["By making the site answer what people search, and making it easy for Google to read:"],
        list: [
          "One page for each service you want enquiries for, and not one page listing everything",
          "Your real address, sector and phone on the site, matching your Google Business Profile",
          "Pages that open quickly on a phone",
          "Case studies and answers written by people who do the work",
          "Search Console set up from the first day, so you can see which searches bring people",
        ],
      },
      {
        h: 'Can you redesign our site while the old one keeps running?',
        p: [
          "Yes. The new site is built on a private address. On launch day we switch over, redirect every old page to its new one, and check forms, analytics and Search Console the same day. Visitors see no gap.",
        ],
      },
    ],
    prices: {
      intro: "What Delhi NCR agencies publish for websites. These are market figures, not our quote.",
      rows: [
        { label: 'Small business site, 5 to 10 pages', range: '₹25,000 to ₹1,00,000' },
        { label: 'Custom business website', range: '₹80,000 to ₹1,50,000' },
      ],
      drivers: ['Different page layouts', 'Case studies and content', 'Product catalogue size', 'CRM or ERP connection'],
      sources: [proshalaWeb, smarterWeb],
      guide: { href: '/locations/delhi/website-development-cost/', label: 'Website cost in Delhi NCR' },
    },
    projects: ['glass-recycling-company-website', 'luxury-real-estate-website'],
    faqs: [
      { q: 'Do you serve Greater Noida and Noida Extension?', a: "Yes, along with Knowledge Park, Ecotech and the Yamuna Expressway area. Meetings are planned in advance because of the distance." },
      { q: 'How long does a company website take?', a: "Typically 3 to 6 weeks from approved design to launch. Collecting case studies and photos is what usually takes longest, so we start on those in week one." },
      { q: 'Can our own developers maintain the site afterwards?', a: "Yes. You get the code and documentation, and we can walk your team through it." },
      { q: 'Do you write the content?', a: "Yes, if you want. We interview the people who know the work and write from that. You approve every page." },
    ],
    next: [
      { href: '/locations/india/noida/mobile-app-development-company/', label: 'App development in Noida' },
      { href: '/locations/india/noida/', label: 'IT and software company in Noida' },
      { href: '/locations/delhi/website-development-cost/', label: 'What a website costs' },
    ],
  },
  {
    city: 'noida',
    slug: 'mobile-app-development-company',
    service: 'mobile-app-development',
    name: 'Mobile app development',
    metaTitle: 'Mobile App Development Company in Noida | AR Medias',
    metaDescription: "Mobile app development for Noida startups, factories and institutes: Android and iOS apps with the backend and admin panel. Meet us at your office.",
    h1: 'Mobile app development company in Noida',
    accent: 'Noida',
    answer: "We build Android and iPhone apps for startups and established companies in Noida and Greater Noida, along with the server and admin panel behind them. You try a new build on your own phone at every milestone, and the code and store accounts are in your name.",
    buildsTitle: 'Apps Noida businesses build with us.',
    builds: [
      { t: 'First versions for startups', d: "One clear use case, live in the stores, with analytics in place so you learn from the first hundred users." },
      { t: 'Learning apps', d: "Lectures, tests, doubts and fees for institutes, with downloads for students on limited data." },
      { t: 'Factory and warehouse apps', d: "Stock scans, quality checks and dispatch on a phone, made to work where the signal is poor." },
      { t: 'Field service apps', d: "Jobs, routes, spare parts, photos and customer signatures for service engineers." },
      { t: 'AI inside the app', d: "Search, summaries, voice and document reading where they remove a step for the user." },
      { t: 'Rescue of a stalled app', d: "We review the code another team left, tell you what can be saved, and finish it." },
    ],
    sections: [
      {
        h: 'How do you choose between so many app companies in Noida?',
        p: ["Noida has hundreds, so filter by evidence. These questions separate them quickly:"],
        list: [
          "Can I install two apps you built, today, from the store?",
          "Who exactly will work on mine, and may I speak to them?",
          "What will I be able to use after the first month?",
          "Are the code, servers and store accounts in my name from the start?",
          "What happens when I ask for a change in the middle?",
          "What did you get wrong on a past project, and how did you fix it?",
        ],
      },
      {
        h: 'Should you hire your own developers or work with a company?',
        p: [
          "Hire if the app is your business and will need daily work for years. Work with a company if you need a first version now, or if the app supports a business that does something else. Many founders do both: we build the first version, then help their new hires take over.",
          "Noida has a deep pool of developers, but a good hire takes months to find. Do not let recruitment hold up testing the idea.",
        ],
      },
      {
        h: 'What happens in the first two weeks?',
        p: [
          "We meet at your office and map what each user does. You get a list of screens, a short document of what is in and out of the first version, and a clickable prototype. If the prototype shows that the idea needs to change, that is the cheapest moment to find out.",
        ],
      },
      {
        h: 'Which technology do you use?',
        p: [
          "Flutter or React Native for most business apps, because one codebase covers Android and iPhone. Native Kotlin or Swift when the app depends heavily on the camera, Bluetooth, background location or graphics. We explain the reason in plain words before you agree.",
        ],
      },
    ],
    prices: {
      intro: "What a Delhi NCR app company published in October 2026. These are market figures, not our quote.",
      rows: [
        { label: 'Basic MVP', range: '₹3,00,000 to ₹6,00,000' },
        { label: 'Medium MVP, payments and admin panel', range: '₹6,00,000 to ₹12,00,000' },
      ],
      drivers: ['User roles', 'Backend and admin panel', 'Offline use', 'Integrations'],
      sources: [ndimensionApp],
      guide: { href: '/locations/delhi/app-development-cost/', label: 'App cost in Delhi NCR' },
    },
    projects: ['gps-territory-running-game', 'attendance-payroll-saas'],
    faqs: [
      { q: 'Can we meet in Noida?', a: "Yes. We come to your office for planning, reviews and handover. Weekly updates are on Google Meet." },
      { q: 'How long does the first version take?', a: "Typically 8 to 12 weeks, depending on scope. You can install test builds well before that." },
      { q: 'Do you sign an NDA before we share the idea?', a: "Yes, we are happy to." },
      { q: 'Do you support the app after launch?', a: "Yes, with a monthly plan for fixes, updates for new Android and iOS versions, and improvements. You can also take it in-house whenever you want." },
    ],
    next: [
      { href: '/locations/india/noida/website-designing-company/', label: 'Website designing in Noida' },
      { href: '/blog/how-to-choose-an-app-development-company/', label: 'How to choose an app company' },
      { href: '/locations/delhi/app-development-cost/', label: 'What an app costs' },
    ],
  },
  {
    city: 'gurgaon',
    slug: 'website-designing-company',
    service: 'website-development',
    name: 'Website designing',
    metaTitle: 'Website Designing Company in Gurgaon | AR Medias',
    metaDescription: "Website designing for Gurgaon corporates, real estate, clinics and startups in Gurugram. Custom design, fast pages, CRM-connected forms, INR quote.",
    h1: 'Website designing company in Gurgaon',
    accent: 'Gurgaon',
    answer: "We design websites for Gurgaon companies whose buyers compare them with national and global brands. That means a considered design, writing without jargon, pages that load quickly, and forms that go straight to your CRM. We meet you in Gurugram, and the work is done from our Delhi office.",
    buildsTitle: 'Websites for Gurugram businesses.',
    builds: [
      { t: 'Corporate websites', d: "Leadership, services, investors, news and careers, with an editor and approval steps for a marketing team." },
      { t: 'Luxury real estate', d: "Quiet, image-led sites for developers and advisors selling on Golf Course Road, Dwarka Expressway and beyond." },
      { t: 'Startup launches', d: "A sharp site in time for a funding announcement, that can grow with the product." },
      { t: 'Clinics and wellness', d: "Doctor profiles, treatments, booking and directions, designed to reassure before they sell." },
      { t: 'Automotive suppliers', d: "Capability sites for Manesar units, with plants, processes, certificates and an RFQ form." },
      { t: 'Campaign landing pages', d: "Pages your performance team can copy, test and change without waiting for a developer." },
    ],
    sections: [
      {
        h: 'What do Gurgaon buyers expect from a company website?',
        p: [
          "They expect it to look as serious as your office. Many decisions here are made by people who work in multinational companies and have seen good websites all day. A stock photo of a handshake lowers their trust before they read a word.",
          "What raises it is restraint: real people, specific claims, clean type, and a page that opens at once on a phone in the back of a cab on NH-48.",
        ],
      },
      {
        h: 'Can you design for a premium property brand?',
        p: [
          "Yes, and we have. For TREZUH, a real estate and private wealth firm, we built a single-page site in black and white with no boxes, banners or pop-ups. Space and typography do the work, and phone, tablet and desktop each got their own layout.",
          "That approach is not for every project. A mid-segment launch needs prices, floor plans and a WhatsApp button near the top. We design for the buyer and not for our portfolio.",
        ],
      },
      {
        h: 'How do you work with an in-house marketing team?',
        p: ["As the part of the team that builds. Typically that means:"],
        list: [
          "You own the message and brand, and we challenge it where buyers may get lost",
          "Designs are shared in Figma, so comments sit on the page itself",
          "Legal and leadership reviews are planned into the schedule",
          "Forms and events are connected to your CRM, analytics and ad accounts",
          "Your team can publish pages without us after launch",
        ],
      },
      {
        h: 'Do you have an office in Gurgaon?',
        p: [
          "No, our only office is in Kirti Nagar, Delhi. We come to Cyber City, Udyog Vihar, Golf Course Road, Sohna Road or Manesar for kick-offs, design reviews and training, and use Google Meet in between.",
        ],
      },
    ],
    prices: {
      intro: "What Delhi NCR agencies publish for websites. These are market figures, not our quote.",
      rows: [
        { label: 'Professional business website', range: '₹35,000 to ₹80,000' },
        { label: 'Custom business website', range: '₹80,000 to ₹1,50,000' },
      ],
      drivers: ['Different page layouts', 'Photography and content', 'Review rounds', 'CRM and analytics setup'],
      sources: [smarterWeb],
      guide: { href: '/locations/delhi/website-development-cost/', label: 'Website cost in Delhi NCR' },
    },
    projects: ['luxury-real-estate-website', 'glass-recycling-company-website'],
    faqs: [
      { q: 'Is Gurgaon the same as Gurugram for your services?', a: "Yes. Gurugram is the official name and Gurgaon is what most people still search for. We cover the whole city and Manesar." },
      { q: 'Can you follow our brand guidelines?', a: "Yes. Share the brand book and we design within it. If parts of it do not work on small screens, we show you a suggestion." },
      { q: 'Can you connect forms to Salesforce or HubSpot?', a: "Yes, with the campaign source attached, so marketing can see which spend brought which lead." },
      { q: 'How do you handle procurement and vendor registration?', a: "We are a GST-registered business and can share the documents your vendor process asks for." },
    ],
    next: [
      { href: '/work/luxury-real-estate-website/', label: 'Case study: TREZUH' },
      { href: '/locations/india/gurgaon/mobile-app-development-company/', label: 'App development in Gurgaon' },
      { href: '/locations/india/gurgaon/', label: 'IT and software company in Gurgaon' },
    ],
  },
  {
    city: 'gurgaon',
    slug: 'mobile-app-development-company',
    service: 'mobile-app-development',
    name: 'Mobile app development',
    metaTitle: 'Mobile App Development Company in Gurgaon | AR Medias',
    metaDescription: "Mobile app development for Gurgaon companies and startups: customer apps, employee apps and MVPs for Android and iOS, with secure backends.",
    h1: 'Mobile app development company in Gurgaon',
    accent: 'Gurgaon',
    answer: "We build customer apps, employee apps and startup products for companies in Gurugram and Manesar. You get Android and iPhone apps, the backend, and an admin panel, with logins and permissions your IT team will be comfortable with.",
    buildsTitle: 'Apps for Gurugram companies.',
    builds: [
      { t: 'Employee apps', d: "Attendance, approvals, travel, policies and announcements for teams that are rarely all in one office." },
      { t: 'Customer loyalty and service apps', d: "Orders, bookings, points and support for retail, food, fitness and home services." },
      { t: 'Property and facility apps', d: "Visitor entry, complaints, payments and notices for societies and office parks." },
      { t: 'Sales team apps', d: "Visits, quotations and follow-ups on the road, synced with Salesforce, Zoho or your own CRM." },
      { t: 'Plant apps for Manesar', d: "Production entry, quality checks and maintenance logs on a shared tablet." },
      { t: 'Startup MVPs', d: "A first version built for learning, with clean code that a future in-house team can inherit." },
    ],
    sections: [
      {
        h: 'What will your IT and security team ask?',
        p: ["The same things every time, so we prepare the answers before the meeting:"],
        list: [
          "Where is the data stored, and can it stay in India?",
          "Does it support single sign-on with Microsoft or Google?",
          "What can each role see and do?",
          "Is there a log of who changed what?",
          "What is on the phone if it is lost?",
          "How are updates released and rolled back?",
        ],
      },
      {
        h: 'Do employees really need another app?',
        p: [
          "Often they do not. If the job is one form a week, a mobile web page linked from Teams or WhatsApp is better. An app is worth it when people use it daily, need it offline, or need the camera, GPS or notifications.",
          "The attendance product we built does not go through the app stores at all. Staff open it in the browser and add it to the home screen, and it still uses the camera and location.",
        ],
      },
      {
        h: 'How do you roll out an app to hundreds of people?',
        p: [
          "One team first, for two or three weeks, with someone on site to watch what confuses them. We fix that, write a one-page guide with pictures, and then move department by department. Launching to everyone on one morning only produces hundreds of calls to the helpdesk.",
        ],
      },
      {
        h: 'Can you work alongside our existing vendor or team?',
        p: [
          "Yes. We can take only the app while your team owns the backend, or the other way round. What matters is a written API and one person on each side who can decide. We work in your repository and tools if you prefer.",
        ],
      },
    ],
    prices: {
      intro: "What a Delhi NCR app company published in October 2026. These are market figures, not our quote.",
      rows: [
        { label: 'Medium MVP, payments and admin panel', range: '₹6,00,000 to ₹12,00,000' },
        { label: 'Business and enterprise apps', range: '₹15,00,000 to ₹65,00,000+' },
      ],
      drivers: ['User roles', 'Single sign-on and security review', 'Integrations', 'Offline use'],
      sources: [ndimensionApp],
      guide: { href: '/locations/delhi/app-development-cost/', label: 'App cost in Delhi NCR' },
    },
    projects: ['attendance-payroll-saas', 'gps-territory-running-game'],
    faqs: [
      { q: 'Do you meet clients in Gurugram?', a: "Yes. We come to your office for planning, reviews, training and handover. Our own office is in Kirti Nagar, Delhi." },
      { q: 'Can the app be private to our company?', a: "Yes. Apple and Google both have ways to distribute private apps to employees, and a web app is another option. We help you pick one." },
      { q: 'Can you add AI features to our app?', a: "Yes, such as search over company documents, summaries and drafting. We test them on your real questions first." },
      { q: 'What support do you offer after launch?', a: "A monthly plan with agreed response times, monitoring, and updates for new Android and iOS versions." },
    ],
    next: [
      { href: '/work/attendance-payroll-saas/', label: 'Case study: attendance app' },
      { href: '/locations/india/gurgaon/website-designing-company/', label: 'Website designing in Gurgaon' },
      { href: '/locations/delhi/app-development-cost/', label: 'What an app costs' },
    ],
  },
];
