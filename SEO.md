# armedias.com SEO plan

What is already built into the site, the keywords each page targets, and the off-site work
that decides rankings. Work through "Launch week" first, then the monthly routine.

## Already done on the site

- Unique title (≤ 60 characters) and description (70–160 characters) on every page
- One H1 per page, breadcrumbs, clean URLs with trailing slashes, canonical tags
- Structured data: Organization/ProfessionalService (address, GSTIN, contact point,
  founder, areas served), WebSite, Service, FAQ, BreadcrumbList, BlogPosting, Person
- XML sitemap (`/sitemap-index.xml`) with real dates for blog posts; robots.txt
- RSS feed (`/rss.xml`) and `llms.txt` for AI search engines
- A share image for every main page and blog post (`/og/*.png`)
- Old `.php` URLs redirected (301) in `src/worker.ts`
- Fast pages: static HTML, self-hosted fonts preloaded, links prefetched on hover

## Keyword map

| Page | Main keywords | Supporting keywords |
|---|---|---|
| `/` | IT company in Delhi, software development company | web, app, CRM, AI automation company India |
| `/services/website-development/` | website development company | business website design, website redesign, SEO-friendly website |
| `/services/mobile-app-development/` | mobile app development company | Flutter app development, iOS Android app developers |
| `/services/ecommerce-development/` | e-commerce website development | Shopify developer, WooCommerce development |
| `/services/ui-ux-design/` | UI UX design services | app design agency, Figma design |
| `/services/crm-development/` | custom CRM development | CRM software company, WhatsApp CRM, Zoho/HubSpot setup |
| `/services/erp-development/` | custom ERP software development | Odoo implementation, ERPNext, Tally integration |
| `/services/custom-software-development/` | custom software development company | SaaS development, web app development |
| `/services/ai-automation/` | AI automation agency | WhatsApp chatbot, n8n automation, AI agents for business |
| `/services/maintenance-support/` | website maintenance services | website support, app maintenance |
| `/services/ai-machine-learning/` | AI and machine learning development | custom AI models, RAG apps, computer vision |
| `/services/blockchain-development/` | blockchain development company | smart contract development, dApp development |
| `/services/cybersecurity/` | cybersecurity services | security audit, vulnerability testing, server hardening |
| `/industries/real-estate/` | real estate CRM | property website, real estate lead management |
| `/industries/healthcare/` | clinic management software | appointment booking system, hospital software |
| `/industries/education/` | education CRM | school ERP, coaching institute software, LMS development |
| `/industries/retail-ecommerce/` | retail software | Shopify store development, inventory management |
| `/industries/software-companies/` | software development partner | outsourced development team, SaaS development partner |
| `/industries/ai-ml/` | AI product development | AI SaaS development, MLOps |
| `/industries/blockchain-web3/` | Web3 development company | dApp and smart contract partner |
| `/industries/cybersecurity/` | software for cybersecurity companies | security dashboards, client portals |
| `/locations/india/` | software company in Delhi / India | app development company Delhi NCR |
| `/locations/uae/` | software company in Dubai / UAE | app developers Dubai, CRM Dubai |
| `/locations/usa/` | offshore software development USA | app development company for US startups |
| `/locations/canada/` | software development company Canada | Toronto app developers |
| `/locations/australia/` | software development company Australia | Sydney app developers, Xero integration |
| `/locations/japan/` | software development company Japan | offshore development Japan |
| `/locations/china/` | software development Shanghai | WeChat mini program development |
| `/locations/russia/` | software development company Russia / Moscow | Telegram bot development, Bitrix24 integration |
| `/pricing/` | website/app/CRM development cost | software development pricing India |
| `/locations/delhi/website-designing-company/` | website designing company in Delhi | web designer Delhi, website with price |
| `/locations/delhi/ecommerce-website-development-company/` | ecommerce website development company in Delhi | online store, B2B ordering portal |
| `/locations/delhi/shopify-development-company/` | Shopify development company in Delhi | Shopify developer Delhi, migration |
| `/locations/delhi/wordpress-development-company/` | WordPress development company in Delhi | WordPress developer, hacked site |
| `/locations/delhi/ui-ux-design-agency/` | UI UX design agency in Delhi | app design, SaaS design |
| `/locations/delhi/website-maintenance-services/` | website maintenance services in Delhi | AMC, website support |
| `/locations/delhi/cyber-security-company/` | cyber security company in Delhi | VAPT services Delhi |
| `/locations/delhi/ai-development-company/` | AI development company in Delhi | AI chatbot, AI agent development |
| `/locations/delhi/blockchain-development-company/` | blockchain development company in Delhi | smart contracts |
| `/locations/delhi/whatsapp-business-api/` | WhatsApp Business API provider in Delhi | WhatsApp API cost India |
| `/locations/delhi/school-erp-software/` | school ERP software in Delhi | school management software |
| `/locations/delhi/real-estate-crm/` | real estate CRM in Delhi | CRM for builders and brokers |
| `/locations/delhi/hospital-clinic-management-software/` | hospital management software in Delhi | clinic management software |
| `/locations/delhi/hrms-payroll-software/` | HRMS software in Delhi NCR | payroll, attendance software |
| `/locations/delhi/billing-inventory-software/` | billing software in Delhi | inventory management, GST billing |
| `/locations/delhi/website-development-cost/` | website development cost in Delhi | website design price |
| `/locations/delhi/app-development-cost/` | app development cost in Delhi | cost to make an app |
| `/locations/delhi/west-delhi/` | IT company in West Delhi | Kirti Nagar, pin codes |
| `/locations/india/ghaziabad/` | software company in Ghaziabad | website company Indirapuram, Vaishali |
| `/locations/india/faridabad/` | software company in Faridabad | manufacturing ERP Faridabad |
| `/locations/india/noida/website-designing-company/` | website designing company in Noida | sector 62, sector 63 |
| `/locations/india/noida/mobile-app-development-company/` | mobile app development company in Noida | Greater Noida |
| `/locations/india/gurgaon/website-designing-company/` | website designing company in Gurgaon | Gurugram web design |
| `/locations/india/gurgaon/mobile-app-development-company/` | mobile app development company in Gurgaon | Gurugram, Manesar |

Rule of thumb: one page per keyword group. Don't create a second page that targets the
same main keyword; improve the existing one instead.

## Founder pages (26 December 2026)

Facts live in `src/data/founder.ts`; update `founderChecked` when you re-check them.

| Page | Searches it answers |
|---|---|
| /locations/uk/ (+ app-development, ai-automation-agency) | bespoke software development company uk, app development company/cost uk, ai automation agency uk |
| /locations/saudi-arabia/ (+ erp-zatca-integration, app-development) | software development company saudi arabia, zatca phase 2 integration, app development cost saudi arabia |
| /locations/singapore/ (+ website-design, whatsapp-ai-chatbot) | custom software development singapore, website design singapore price, whatsapp automation / ai chatbot singapore |
| /outsource-software-development-to-india/ | outsource software development to india, offshore software development company in india |
| /white-label-web-development/ | white label web development agency (in india, usa, uk) |
| /mvp-development-for-startups/ | mvp development for startups, mvp development company |
| /locations/{usa,canada,australia}/ai-automation-agency/ | ai automation agency usa / canada / australia |
| /locations/uae/dubai/whatsapp-automation/ | whatsapp automation dubai, whatsapp business api provider dubai |
| /about/ar-media-armedia/ | armedia, ar media, ar medias, armedias, armedia delhi, ar media company |
| /about/aryan-yadav/ | who is aryan yadav, aryan yadav founder, ar medias founder |
| /about/aryan-yadav/projects/ | aryan yadav github, aryan yadav projects, aryan yadav portfolio |
| /about/aryan-yadav/hackathons/ | aryan yadav hackathon, build with bharat 4.0 godcomplex |
| /about/aryan-yadav/originx/ | originx, originx product passport |
| /about/aryan-yadav/arvis-builds/ | arvis, arvis builds, arvis.builds |

Short addresses (/arvis, /originx, /founder and so on) redirect to these in `public/_redirects`.
One page per search: don't add spelling-variation pages, Google treats them as doorway spam.

## City pages outside India (4 November 2026)

Research: Google suggestions per city × service (US, Canada, Australia, UAE, UK, Japanese
Google) and Yandex suggestions (Russia), saved in
`docs/market-research-2026-11-04/city-suggest.json`. A city counts as searched when Google
or Yandex completes "<service> <city>" with that city; "crowded" means agency brand names
already appear in those suggestions. Suggestions show what people type, not how many times,
so there are no volumes here.

Pick rule: every tier-1 hub with demand (high competition, bigger prize) plus the cities with
real demand but few agencies in the suggestions (lower competition, faster wins).

| Market | High competition (hubs) | Lower competition (faster wins) | H1 follows |
|---|---|---|---|
| USA | New York, Los Angeles, Dallas, Austin, Chicago, Houston | Boston, Denver, Columbus, Raleigh | "software / custom software / app development company in <city>" |
| Canada | Toronto, Vancouver | Calgary, Ottawa, Edmonton | "software development company in <city>"; Ottawa leads with bilingual web design |
| Australia | Sydney, Melbourne | Brisbane, Adelaide, Perth | "software development company in <city>"; Melbourne "custom software development services" |
| UAE | Dubai, Abu Dhabi | Sharjah, Ajman | "software development company in <city>"; Abu Dhabi "web/app development" |
| Russia (pages in Russian) | Moscow, Saint Petersburg | Kazan, Novosibirsk, Yekaterinburg | "разработка сайтов <город> (под ключ)", "создание сайтов спб" |

What each city adds to the search (used in the page copy): healthcare software (Chicago,
Dallas, San Diego), AI app development (New York, Seattle), dental websites (Toronto),
NDIS websites (Brisbane), bilingual web design (Ottawa), ERP and logistics software (Dubai),
free zones (Sharjah). Russian buyers also search "разработка телеграм ботов",
"внедрение битрикс24" and "ии агенты для бизнеса".

Not built yet, on purpose:
- **Japan:** Japanese searches ("システム開発会社 東京", "アプリ開発会社 福岡") need Japanese pages
  and a native reviewer (T-51). Strongest cities: Fukuoka, Tokyo, Osaka, Nagoya.
- **China:** Baidu and Chinese-language hosting first (T-53).
- **English searches for Russian cities return no suggestions at all**, so Russia gets
  Russian pages only. Have a native speaker read them before pushing.
- **UK is not a site market yet**, but has real demand: London and Manchester are crowded;
  Liverpool, Birmingham, Leeds and Edinburgh show demand with few agencies.

Next for these pages: list on Clutch/GoodFirms per country, get real client reviews, and
add Yandex Webmaster and Yandex Business for the Russian pages.

## Launch week (only you can do these)

1. **Google Search Console**: add `armedias.com`, verify (DNS TXT record in Cloudflare),
   submit `https://armedias.com/sitemap-index.xml`, then request indexing for the homepage
   and service pages.
2. **Bing Webmaster Tools**: import from Search Console (covers Bing, DuckDuckGo, Yahoo and
   ChatGPT search).
3. **Google Business Profile**: "AR Medias", category *Software company* (secondary:
   *Website designer*, *Mobile app developer*), address N-48 Kirti Nagar, the same phone,
   website link, opening hours, logo and 10+ photos of the office and work. This matters
   most for "near me" and Delhi searches.
4. **Profiles with the exact same name, address and phone (NAP)**: LinkedIn company page,
   Clutch, GoodFirms, DesignRush, Crunchbase, Justdial, IndiaMART, Sulekha, Trustpilot,
   Instagram, Facebook, X. Then add those profile links in `/admin/` → Social links.
5. **Ask 5–10 past clients for Google reviews**, then Clutch reviews.
6. **Yandex Webmaster** (webmaster.yandex.ru). Verification file `public/yandex_dc19fd24f1b04d64.html`
   is live; click *Check* if not verified yet. Then:
   - *Indexing → Sitemap files*: add `https://armedias.com/sitemap-index.xml` (shows "In queue"
     for a few days at first).
   - *Indexing → Reindex pages* (Переобход страниц), Russian pages first:
     `/locations/russia/moscow/`, `/saint-petersburg/`, `/kazan/`, `/novosibirsk/`,
     `/yekaterinburg/`, then `/locations/russia/` and the homepage (daily limit is small).
   - *Site information → Regionality*: set Russia, with `https://armedias.com/locations/russia/`
     as the proof page.
   - Check *Indexing → Pages in search* after 1–2 weeks. Later: a Yandex Business listing.
7. **Directory profiles for every country we target**: Clutch and GoodFirms appear in most
   page-one results in every market, so list all eight markets (India, UAE, USA, Canada,
   Australia, Japan, China, Russia) and the services there. Then DesignRush, F6S,
   TopDevelopers and TechBehemoths. Use the same name, address and phone everywhere.
8. **Reviews on those directories**: ask past clients, especially any outside India, for
   honest Clutch and GoodFirms reviews. Never write or buy them.
9. **Google: request indexing for the top pages** (Search Console → URL inspection →
   *Request indexing*, about 10 a day; the sitemap covers the other pages). Prefix each
   path with `https://armedias.com`.
   - Day 1: `/`, `/services/`, `/hire-dedicated-developers/`, `/locations/india/`,
     `/locations/delhi/`, `/locations/usa/`, `/locations/uae/`, `/locations/canada/`,
     `/locations/australia/`, `/locations/russia/`
   - Day 2 (lower competition): `/locations/usa/columbus/`, `/locations/usa/denver/`,
     `/locations/usa/raleigh/`, `/locations/usa/boston/`, `/locations/canada/calgary/`,
     `/locations/canada/ottawa/`, `/locations/canada/edmonton/`,
     `/locations/australia/brisbane/`, `/locations/australia/adelaide/`,
     `/locations/australia/perth/`
   - Day 3: `/locations/uae/sharjah/`, `/locations/uae/ajman/`, `/locations/uae/abu-dhabi/`,
     `/locations/uae/dubai/`, `/locations/usa/dallas/`, `/locations/usa/new-york/`,
     `/locations/usa/austin/`, `/locations/usa/los-angeles/`, `/locations/usa/chicago/`,
     `/locations/usa/houston/`
   - Day 4: `/locations/canada/toronto/`, `/locations/canada/vancouver/`,
     `/locations/australia/sydney/`, `/locations/australia/melbourne/`, then the main
     service pages.
   Bing and Yandex need no manual requests for changed pages: every deploy pings them
   through IndexNow (`scripts/indexnow.mjs`). Skip Baidu, Naver and Seznam for now.
10. **In about 4 weeks**: check Search Console and Yandex Webmaster for which city pages get
   impressions, and strengthen those first.

## Monthly routine

- **2 blog posts a month** from the topic list below, each linking to one service page.
- **1 case study a month** once projects are added to `src/data/projects.ts`.
- **3–5 quality backlinks**: guest articles, client "website by AR Medias" credits (with
  permission), podcast or interview mentions, startup and business directories.
- **Check Search Console**: pages with impressions but a low click rate need a better
  title and description; queries at positions 8–20 deserve a dedicated section or article.

## Blog topics to write next

| Topic | Supports |
|---|---|
| How much does a website cost in India in 2026? | Website development, Pricing |
| How much does a custom CRM cost? | CRM development |
| Odoo vs ERPNext vs custom ERP for small businesses | ERP development |
| Tally integration: connecting your ERP or online store | ERP, E-commerce |
| Flutter vs React Native for business apps | Mobile apps |
| Shopify vs WooCommerce in India | E-commerce |
| 10 business tasks you can automate with AI today | AI automation |
| Real estate CRM: features that actually close deals | Real estate, CRM |
| Clinic appointment software: what to look for | Healthcare |
| Hiring an offshore development team: a guide for US and UAE companies | Locations, Software companies |

## Per-country backlinks and listings

| Country | Where to be listed |
|---|---|
| India | Justdial, IndiaMART, Sulekha, Startup India (DPIIT), NASSCOM directories, local chambers |
| UAE | Yellow Pages UAE, Connect.ae, Dubai SME and chamber directories, Clutch UAE |
| USA | Clutch, GoodFirms, Upwork agency profile, Yelp, BBB (if eligible) |
| Canada | Clutch Canada, Yelp.ca, Canadian business directories |
| Australia | Clutch Australia, TrueLocal, Yellow Pages AU |
| Japan | Clutch, Japan Dev / international outsourcing directories (Japanese content needed for local search) |
| Russia | Yandex (most-used search engine there) needs Russian pages, Yandex Webmaster and Yandex Business; Google covers the rest |
| China | Baidu needs Chinese pages and ICP-licensed hosting to rank; English pages reach foreign companies in Shanghai |

## Don'ts

- Don't buy links, use link networks or post fake reviews; Google penalises them.
- Don't create near-duplicate city pages ("software company in Noida", "… in Gurgaon")
  unless each has real, unique content.
- Don't change URLs of pages that already rank; if you must, add a 301 redirect in
  `src/worker.ts`.
