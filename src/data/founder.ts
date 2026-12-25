// Facts about the founder, used by the four founder pages, their structured data and the AI
// text files. Checked on 26 December 2026 against Aryan's own LinkedIn, Instagram, YouTube and
// GitHub, the organiser's winners post, Unstop and the K.R. Mangalam University site.
// Only add things that can be checked. Leave out follower counts: they go stale.
import { site } from './site';

export const founderBase = '/about/aryan-yadav/';
export const founderUrl = `${site.url}${founderBase}`;
export const personId = `${founderUrl}#person`;
export const founderChecked = '2026-12-26';

export const founderLinks = [
  { key: 'linkedin', name: 'LinkedIn', handle: 'Aryan Yadav', href: site.founder.linkedin, note: 'Company news, hackathon posts and hiring' },
  { key: 'instagram', name: 'Instagram', handle: '@arvis.builds', href: 'https://www.instagram.com/arvis.builds/', note: 'Short videos on AI tools and open source' },
  { key: 'youtube', name: 'YouTube', handle: '@arvis.builds', href: 'https://www.youtube.com/@arvis.builds', note: 'The same videos, plus longer explainers' },
  { key: 'facebook', name: 'Facebook', handle: 'Aryan Yadav', href: 'https://www.facebook.com/profile.php?id=61597947207876', note: 'The Arvis Builds page on Facebook' },
  { key: 'github', name: 'GitHub', handle: '@itsmearyanabc', href: 'https://github.com/itsmearyanabc', note: 'Source code for his projects' },
] as const;

export const founderPages = [
  { href: founderBase, name: 'Who is Aryan', crumb: 'Aryan Yadav' },
  { href: `${founderBase}projects/`, name: 'Projects', crumb: 'Projects' },
  { href: `${founderBase}hackathons/`, name: 'Hackathon wins', crumb: 'Hackathon wins' },
  { href: `${founderBase}originx/`, name: 'ORIGINX', crumb: 'ORIGINX' },
  { href: `${founderBase}arvis-builds/`, name: 'Arvis Builds', crumb: 'Arvis Builds' },
];

export const sources = {
  linkedin: { label: "Aryan Yadav's LinkedIn profile", href: site.founder.linkedin },
  winners: { label: 'Build with Bharat 4.0 winners post by Voyager Coding Club, KCCITM', href: 'https://www.linkedin.com/feed/update/urn:li:ugcPost:7515406415553851392/' },
  unstop: { label: 'Build with Bharat 4.0 event page on Unstop', href: 'https://unstop.com/hackathons/build-with-bharat-40-codeverse-1750139' },
  krmu: { label: 'IDEAS 4.0 report by K.R. Mangalam University', href: 'https://www.krmangalam.edu.in/events-and-news/ideas-4-0-innovation-carnival' },
  github: { label: 'ORIGINX source code on GitHub', href: 'https://github.com/itsmearyanabc/Origin-X-' },
  githubProfile: { label: 'Aryan Yadav on GitHub', href: 'https://github.com/itsmearyanabc' },
  youtube: { label: 'Arvis Builds on YouTube', href: 'https://www.youtube.com/@arvis.builds' },
  instagram: { label: 'Arvis Builds on Instagram', href: 'https://www.instagram.com/arvis.builds/' },
};

export const awards = [
  '2nd Prize, Ideathon at IDEAS 4.0, K.R. Mangalam University (October 2026)',
  '3rd Place, Build with Bharat 4.0 national hackathon, KCC Institute of Technology and Management (October 2026)',
];

/** The full Person entity. It lives on the main founder page; other pages point to it by @id. */
export const personSchema = {
  '@type': 'Person',
  '@id': personId,
  name: site.founder.name,
  givenName: 'Aryan',
  familyName: 'Yadav',
  alternateName: ['Arvis', 'Arvis Builds', 'arvis.builds'],
  url: founderUrl,
  image: `${site.url}/og/about--aryan-yadav.png`,
  description: 'Aryan Yadav is the founder of AR Medias, a software company in New Delhi, India, started on 1 January 2024. He is a BCA student at Manipal University Jaipur and shares AI and software videos as Arvis Builds.',
  disambiguatingDescription: 'Founder of AR Medias (armedias.com) in New Delhi and the creator behind Arvis Builds. Not to be confused with other people named Aryan Yadav.',
  jobTitle: 'Founder of AR Medias',
  worksFor: { '@id': `${site.url}/#organization` },
  affiliation: { '@type': 'CollegeOrUniversity', name: 'Manipal University Jaipur', sameAs: 'https://jaipur.manipal.edu/' },
  homeLocation: { '@type': 'City', name: 'New Delhi' },
  award: awards,
  knowsAbout: ['TypeScript', 'Python', 'Software development', 'Web development', 'Mobile app development', 'CRM and ERP systems', 'AI automation', 'AI agents', 'Blockchain traceability'],
  sameAs: founderLinks.map((l) => l.href),
};

export const crumbs = (last?: { name: string; path: string }) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about/' },
    { name: site.founder.name, path: founderBase },
    ...(last ? [last] : []),
  ].map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: `${site.url}${c.path}` })),
});

export interface Qa { q: string; a: string }
export const faqSchema = (faqs: Qa[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
});

export const founderFacts = [
  { t: 'Full name', d: 'Aryan Yadav' },
  { t: 'Known for', d: 'Founding AR Medias, a software company in New Delhi, and making AI videos as Arvis Builds' },
  { t: 'Role', d: 'Founder of AR Medias, full time since 1 January 2024' },
  { t: 'Based in', d: 'New Delhi, India' },
  { t: 'Studying', d: 'BCA (Computer Software Engineering) at Manipal University Jaipur, April 2024 to May 2027' },
  { t: 'Awards', d: '2nd Prize at the IDEAS 4.0 Ideathon and 3rd Place at Build with Bharat 4.0, both in October 2026' },
  { t: 'Online name', d: 'Arvis Builds (@arvis.builds) on Instagram and YouTube' },
];

export const founderFaqs: Qa[] = [
  { q: 'Who is Aryan Yadav?', a: 'Aryan Yadav is the founder of AR Medias, a software company in New Delhi, India. He started it on 1 January 2024. He is also a BCA student at Manipal University Jaipur, a two-time hackathon prize winner and the creator behind Arvis Builds.' },
  { q: 'Who is the founder of AR Medias?', a: 'Aryan Yadav is the founder of AR Medias (also written ARMEDIAS). He leads strategy and delivery and works with clients directly.' },
  { q: 'How long has Aryan Yadav been running AR Medias?', a: 'Since 1 January 2024. He founded the company in New Delhi and has run it full time from the start.' },
  { q: 'Where does Aryan Yadav study?', a: 'At Manipal University Jaipur. He is doing a BCA in Computer Software Engineering, which began in April 2024 and is due to finish in May 2027.' },
  { q: 'Which hackathons has Aryan Yadav won prizes at?', a: 'Two, both in October 2026. His team took 3rd place and ₹20,000 at Build with Bharat 4.0 in Greater Noida, then 2nd prize and ₹30,000 at the IDEAS 4.0 Ideathon at K.R. Mangalam University, Gurugram.' },
  { q: 'Is Arvis Builds the same person as Aryan Yadav?', a: 'Yes. Arvis Builds is the name Aryan Yadav uses on Instagram and YouTube (@arvis.builds), where he shares AI tools, open-source projects and things he is building.' },
  { q: 'What has Aryan Yadav built?', a: 'His projects include ORIGINX (product passports), ElectraLens (voter list comparison), HexRun (a running game), an attendance and payroll system, a GST billing CRM and an AI calling service. The code for many of them is on his GitHub, @itsmearyanabc.' },
  { q: 'How can I contact Aryan Yadav?', a: 'For a project, use the contact page on armedias.com or WhatsApp AR Medias on +91 77018 97557. For anything else, message him on LinkedIn or Instagram.' },
];

export const journey = [
  { when: 'January 2024', t: 'Founds AR Medias', d: 'Starts the company in New Delhi on 1 January, building websites and software for growing businesses.', href: '/about/', link: 'About the company' },
  { when: 'April 2024', t: 'Begins a BCA', d: 'Joins Manipal University Jaipur for a BCA in Computer Software Engineering while running the company.' },
  { when: 'October 2026', t: '3rd place, Build with Bharat 4.0', d: 'Builds ORIGINX in a 24-hour national hackathon in Greater Noida with teammate Mayank Kumar.', href: `${founderBase}originx/`, link: 'See ORIGINX' },
  { when: 'October 2026', t: '2nd prize, IDEAS 4.0 Ideathon', d: "Wins ₹30,000 with his team at K.R. Mangalam University's innovation carnival in Gurugram.", href: `${founderBase}hackathons/`, link: 'Read about both wins' },
  { when: 'December 2026', t: 'Starts Arvis Builds', d: 'Begins posting short videos on AI, open source and software, in Hindi and English.', href: `${founderBase}arvis-builds/`, link: 'Watch the videos' },
];

export const videos = [
  { id: 'BgUsb_Xq4As', t: '6 AI research papers behind ChatGPT, explained simply', topic: 'AI explained', date: '2026-12-22', icon: '📄' },
  { id: '9qIPl3_ZiHA', t: '5 Claude Code plugins that fix the usage limit', topic: 'Developer tools', date: '2026-12-21', icon: '🧩' },
  { id: 'F-bPzzC4UZg', t: 'Build iPhone apps without a Mac or Xcode', topic: 'Developer tools', date: '2026-12-20', icon: '📱' },
  { id: 'GJhK4Qsm38g', t: "Why Big Tech is changing the internet's lock right now", topic: 'Web security', date: '2026-12-14', icon: '🔐' },
  { id: '9DDUfMc6oxY', t: "Amazon's free AI model needs a ₹3 crore computer", topic: 'AI explained', date: '2026-12-13', icon: '🧠' },
  { id: 'P5pBVzh7B6Y', t: 'Your website has about 100 days: the 2027 SSL change', topic: 'Web security', date: '2026-12-13', icon: '⏳' },
  { id: '8-VbFabg7Ys', t: 'Claude AI wrote an entire operating system in 4 days', topic: 'AI explained', date: '2026-12-11', icon: '💻' },
  { id: 'f1moYXnvBxY', t: 'Stop sending the same resume to 100 jobs', topic: 'Free tools', date: '2026-12-11', icon: '📝' },
  { id: 'oT7qeJC_n34', t: 'Turn any video into a 3D model with SLAM3R', topic: 'Free tools', date: '2026-12-09', icon: '🧊' },
];

const gh = (repo: string) => `https://github.com/itsmearyanabc/${repo}`;
export type Scene = 'originx' | 'electra' | 'attendance' | 'calling' | 'crm' | 'hexrun' | 'certificate' | 'terminal';
export interface Project { scene: Scene; name: string; kind: string; d: string; note: string; tech: string[]; langs: string[]; code?: string; live?: string; more?: { href: string; label: string }; bg: string; dark: boolean }

/** The projects on the showcase. Facts come from each repository's own README and docs. */
export const showcase: Project[] = [
  { scene: 'originx', name: 'ORIGINX', kind: 'Product passports', d: 'Gives every product a digital passport. Scan the QR code to see where it has been and whether anyone changed the record.', note: '3rd place, Build with Bharat 4.0', tech: ['TypeScript', 'Solidity', 'PostgreSQL'], langs: ['TypeScript', 'Solidity'], code: gh('Origin-X-'), more: { href: `${founderBase}originx/`, label: 'Try the demo' }, bg: '#13213a', dark: true },
  { scene: 'electra', name: 'ElectraLens', kind: 'Civic technology', d: 'Compares two versions of a voter list and shows what changed, so people can review unusual patterns for themselves.', note: 'Independent project. The demo uses made-up voter data', tech: ['Next.js', 'Python', 'PostgreSQL'], langs: ['TypeScript', 'Python'], code: gh('ElectraLens'), live: 'https://electralens.vercel.app', bg: '#a9c46c', dark: false },
  { scene: 'attendance', name: 'AR Employee Management', kind: 'Attendance and payroll', d: 'Staff punch in from their phone with a live camera check and GPS. The same records then feed the salary run.', note: 'Built for companies with several branches or teams', tech: ['Next.js', 'Prisma', 'PostgreSQL'], langs: ['TypeScript'], code: gh('attendance-crm'), more: { href: '/work/attendance-payroll-saas/', label: 'Read the case study' }, bg: '#ff7a1a', dark: false },
  { scene: 'calling', name: 'Calling Agex', kind: 'AI phone calls', d: 'An AI voice calling service for businesses, with a customer app, an admin panel and an API.', note: 'In development', tech: ['Next.js', 'Fastify', 'PostgreSQL'], langs: ['TypeScript'], code: gh('CallingAgex'), more: { href: '/services/ai-automation/', label: 'AI automation services' }, bg: '#1d3155', dark: true },
  { scene: 'crm', name: 'AR Medias CRM', kind: 'Billing and customers', d: 'Customers, GST invoices, payments and WhatsApp bills in one place, for internet providers, shops and agencies.', note: 'Live, with a free trial', tech: ['JavaScript', 'Python', 'Supabase'], langs: ['JavaScript', 'Python'], live: 'https://crm.armedias.com', more: { href: '/services/crm-development/', label: 'CRM development' }, bg: '#f4f6ef', dark: false },
  { scene: 'hexrun', name: 'HexRun', kind: 'Running game', d: 'Turns a city into a board of hexagons. Run through one in real life and it becomes yours on the map.', note: 'Mobile app for iPhone and Android', tech: ['Flutter', 'Firebase', 'Mapbox'], langs: ['Dart', 'JavaScript'], code: gh('HEXRUN'), more: { href: '/work/gps-territory-running-game/', label: 'Read the case study' }, bg: '#556b2f', dark: true },
  { scene: 'certificate', name: 'Internship Verification', kind: 'Certificates', d: 'Every AR Medias internship certificate carries a QR code, so an employer can check it is real without an account.', note: 'Includes a console for issuing certificates', tech: ['Next.js', 'Prisma', 'Supabase'], langs: ['TypeScript'], code: gh('internship-verification-portal-'), more: { href: '/work/certificate-verification-portal/', label: 'Read the case study' }, bg: '#ffc93c', dark: false },
  { scene: 'terminal', name: 'ARmedias Quantum', kind: 'Market research tool', d: 'A desktop tool that replays ten years of gold prices, 445 million of them, in about two seconds to test an idea properly.', note: 'Research in progress. It does not trade, and it is not investment advice', tech: ['C++20', 'Python', 'ImGui'], langs: ['C++', 'Python'], code: gh('ARmedias-Quantum'), bg: '#0c1526', dark: true },
];

export const otherWork = [
  { name: 'Xpack', d: 'Ordering portal for recorded voice call campaigns', href: '/work/ivr-broadcast-order-portal/' },
  { name: 'Rian Cullet', d: 'Website for a glass recycling company', href: '/work/glass-recycling-company-website/' },
  { name: 'TREZUH', d: 'Website for a luxury real estate brand', href: '/work/luxury-real-estate-website/' },
  { name: 'Instagram AI replies', d: 'Answers direct messages and greets new WhatsApp leads', href: '/work/ai-whatsapp-instagram-automation/' },
  { name: 'ARVIS', d: "The AI agent Aryan is building for his own company", href: `${founderBase}arvis-builds/` },
];
