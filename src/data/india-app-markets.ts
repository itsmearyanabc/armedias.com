// Dedicated app-development service areas. AR Medias works remotely from New Delhi.
export const indiaAppMarkets = [
  {
    slug: 'bangalore', name: 'Bangalore', alternate: 'Bengaluru',
    title: 'App Development for Bangalore | AR Medias',
    description: 'Android and iOS app development for Bangalore and Bengaluru businesses. Plan an MVP, build the app and backend, and review progress remotely.',
    intro: 'AR Medias builds Android and iOS apps for Bangalore and Bengaluru businesses, working remotely from New Delhi. We help scope a first release, design and develop the app, and plan the backend and admin tools it needs.',
    focus: [
      { title: 'Start with the core product', text: 'For a new product, map the main user journey and choose a first release that can be tested with users. An MVP can be expanded as feedback and priorities become clearer.' },
      { title: 'Connect the app to your product', text: 'An app may need user accounts, APIs and an admin panel alongside its screens. We scope those pieces together and review integrations against the systems you already use.' },
      { title: 'Continue an existing build', text: 'If you already have a prototype or application, share the current scope and available access. We can review the work before agreeing what to retain or change.' },
    ],
    faqs: [
      { q: 'Do you build apps for startups in Bangalore?', a: 'Yes. We work remotely from New Delhi with founders and businesses in Bangalore, helping scope and build a mobile app or an initial product release.' },
      { q: 'Can you build both Android and iOS versions?', a: 'Yes. Depending on the project, a cross-platform approach such as Flutter or React Native can serve both platforms. We discuss the choice during scoping.' },
      { q: 'Can you work on an existing app?', a: 'We can review an existing app and discuss improvements or further development after examining its code, access and requirements.' },
      { q: 'Who owns the app and source code?', a: 'Our normal project approach includes handing over the source code and relevant account access. Ownership and deliverables are documented in the agreed scope.' },
    ],
  },
  {
    slug: 'mumbai', name: 'Mumbai', alternate: 'Mumbai, Navi Mumbai and Thane',
    title: 'App Development for Mumbai | AR Medias',
    description: 'Android and iOS app development for Mumbai businesses, including customer and staff apps with the backend and admin tools your workflow needs.',
    intro: 'AR Medias builds Android and iOS apps for Mumbai businesses, working remotely from New Delhi. We plan customer and staff journeys together with the backend and admin tools needed to run them.',
    focus: [
      { title: 'Apps for customers', text: 'Plan a clear journey for customers to browse, book or enquire. The features depend on the business and may include accounts, notifications or payments where appropriate.' },
      { title: 'Apps for operations', text: 'A staff or field app can bring job updates, forms or records into one workflow. We first map who needs access and how the app should connect with existing business software.' },
      { title: 'Launch and maintenance', text: 'Testing, store submission and support should be planned alongside development. We discuss responsibilities and handover before the work begins.' },
    ],
    faqs: [
      { q: 'Do you work with app clients in Mumbai?', a: 'Yes. AR Medias works remotely from New Delhi with businesses in Mumbai, Navi Mumbai and Thane, using online calls and shared progress updates.' },
      { q: 'Can you build an app for customers and staff?', a: 'Yes. We can scope separate roles and workflows for customers and staff, along with an admin panel where the project needs one.' },
      { q: 'Can the app connect to existing software?', a: 'Often it can. We review the existing system, available APIs and access before confirming an integration.' },
      { q: 'Can you help with app-store submission?', a: 'Yes. Our app service includes preparing store listings and submissions. Store review and approval remain with Apple and Google.' },
    ],
  },
] as const;
