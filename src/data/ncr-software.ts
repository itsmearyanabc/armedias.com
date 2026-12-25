// Delhi pages for one kind of business software each (school, property, hospital, HR, billing).
// The general CRM, ERP and software pages stay in delhi.ts. Rules and types are in ncr.ts.
import type { NcrPage } from './ncr';
import { edugradSchool, campusSchool } from './ncr-sources';

export const ncrSoftwarePages: NcrPage[] = [
  {
    city: 'delhi',
    slug: 'school-erp-software',
    service: 'erp-development',
    name: 'School ERP software',
    industry: 'education',
    metaTitle: 'School ERP Software in Delhi NCR | AR Medias',
    metaDescription: "School ERP software in Delhi NCR: fees, attendance, report cards, transport and a parent app. When a ready product is enough and when to build your own.",
    h1: 'School ERP software in Delhi',
    accent: 'School ERP',
    answer: "We build school management software for schools, colleges and coaching institutes in Delhi NCR whose process does not fit a ready product. If a ready product will do the job for you, this page will help you choose one, and you do not need us.",
    buildsTitle: 'Modules schools ask for.',
    builds: [
      { t: 'Fees and receipts', d: "Fee heads, instalments, concessions, sibling discounts, late fees and UPI payment, with a daily collection report for the accounts office." },
      { t: 'Admissions', d: "Enquiry, form, documents, interaction date, offer and fee, with every parent's status visible at the front desk." },
      { t: 'Attendance', d: "Marked by the teacher on a phone or taken from biometric and RFID devices, with a message to parents the same morning." },
      { t: 'Exams and report cards', d: "Marks entry by subject teachers, checks before publishing, and report cards in your board's format and your school's design." },
      { t: 'Transport', d: "Routes, stops, vehicle documents, pick-up lists and transport fees linked to the student record." },
      { t: 'Parent and teacher app', d: "Homework, circulars, fees, leave and results in Hindi and English, replacing a dozen WhatsApp groups." },
    ],
    sections: [
      {
        h: 'Should a school buy a ready ERP or build its own?',
        p: [
          "Most single-branch schools should buy. Ready products are mature, cost little per student and can start within weeks. Spending more than that on custom software would be hard to justify.",
          "Building makes sense for a group of schools with its own rules, a coaching chain with unusual batches and fee plans, a university, or an education company that wants to own the platform. A third route is common too: keep the ready ERP and build only the missing part, such as an admission portal or a parent app.",
        ],
      },
      {
        h: 'What should you check in a school ERP demo?',
        p: ["Do not watch the salesperson click. Bring your own data and do these five things yourself:"],
        list: [
          "Take a fee with a sibling discount and a late fine, then cancel the receipt",
          "Enter marks for one class and print a report card in your format",
          "Transfer a student to another section in the middle of the term",
          "Find all defaulters for one bus route",
          "Export every student record to Excel, because one day you may want to leave",
        ],
      },
      {
        h: 'How do you move years of school records into a new system?',
        p: [
          "In the holidays, and in stages. Student and parent records go first, then opening fee balances, then staff. Old marks are usually kept as an archive and not retyped.",
          "The hard part is not the import. It is that the same child is spelled three ways in three registers. We run checks for duplicates, missing phone numbers and mismatched classes, and your office confirms the doubtful ones before the new session begins.",
        ],
      },
      {
        h: 'How is student data kept safe?',
        p: [
          "By giving each person only what they need. A class teacher sees their class. The transport in-charge sees stops and phone numbers, not marks. Every change to fees or results is recorded with a name and time.",
          "Under the DPDP Act, children's data needs a parent's verifiable consent, and the rules for that are being phased in. Ask any vendor how they plan to handle it, and get the answer in the contract.",
        ],
      },
    ],
    table: {
      after: 0,
      title: 'Ready product or custom system?',
      head: ['', 'Ready school ERP', 'Custom system'],
      rows: [
        ['Best for', 'One school with standard processes', 'School groups, coaching chains, ed-tech'],
        ['Start', 'Weeks', 'Months, released in phases'],
        ['Cost', 'Yearly fee, by student strength', 'One-time build plus support'],
        ['Changes', 'Depends on the vendor', 'Whatever you need'],
        ['Who owns it', 'The vendor', 'You'],
      ],
    },
    prices: {
      intro: "What two vendors publish for ready school software in Delhi NCR. We do not sell these products. Use the figures to judge if custom software is worth it for you.",
      rows: [
        { label: 'EduGradUP, up to 150 students', range: '₹9,000 a year plus GST' },
        { label: 'EduGradUP, 701 to 1,500 students', range: '₹23,000 a year plus GST' },
        { label: 'Campus 24x7, up to 500 students', range: '₹24,999 a year' },
        { label: 'Campus 24x7, up to 2,500 students', range: '₹99,999 a year' },
      ],
      drivers: ['Number of branches', 'Modules', 'Parent and teacher apps', 'Devices to connect', 'Old data to clean'],
      sources: [edugradSchool, campusSchool],
      guide: { href: '/pricing/erp-development-cost/', label: 'Custom ERP cost guide' },
    },
    projects: ['certificate-verification-portal', 'attendance-payroll-saas'],
    faqs: [
      { q: 'Do you have a ready school ERP to sell?', a: "No. We build and customise. If a ready product suits you better, we will say so and can help you compare options or connect it to your website." },
      { q: 'Can you build only a parent app?', a: "Yes, provided your current ERP has an API or gives you access to its data. We check that before quoting." },
      { q: 'Does it work with biometric attendance machines?', a: "Yes, with most devices that can export or send their logs. Tell us the make and model and we will confirm." },
      { q: 'Can you add online admission forms to our website?', a: "Yes. Forms, document upload, payment and status tracking can be added to an existing school website without replacing it." },
      { q: 'Will you train our teachers and office staff?', a: "Yes, at your school in Delhi NCR. We train the office first and teachers in short groups, and stay available in the first weeks." },
    ],
    next: [
      { href: '/industries/education/', label: 'Software for education' },
      { href: '/locations/delhi/erp-software-company/', label: 'ERP software in Delhi' },
      { href: '/work/certificate-verification-portal/', label: 'Case study: certificate verification' },
    ],
  },
  {
    city: 'delhi',
    slug: 'real-estate-crm',
    service: 'crm-development',
    name: 'Real estate CRM',
    industry: 'real-estate',
    metaTitle: 'Real Estate CRM Software in Delhi NCR | AR Medias',
    metaDescription: "Real estate CRM for builders, brokers and channel partners in Delhi NCR: portal leads, site visits, unit inventory, payments and WhatsApp follow-up.",
    h1: 'Real estate CRM in Delhi NCR',
    accent: 'Real estate',
    answer: "We build CRMs for property businesses in Delhi, Gurugram, Noida and Faridabad. Leads from portals, ads and calls arrive in one list, each gets a WhatsApp reply and an owner, and the sales head can see every site visit, unit and payment without asking on the group.",
    buildsTitle: 'What the CRM does.',
    builds: [
      { t: 'Leads from every portal', d: "99acres, MagicBricks, Housing.com, Meta ads, Google ads, website forms and missed calls, tagged by source and project." },
      { t: 'Instant first reply', d: "A WhatsApp message with the brochure and location within seconds, while the buyer is still looking at the listing." },
      { t: 'Site visits', d: "Schedule, reminder, cab details, who attended and what they said, logged from the salesperson's phone." },
      { t: 'Unit inventory', d: "Towers, floors, sizes and status, with holds that expire by themselves so two people do not sell the same flat." },
      { t: 'Bookings and payments', d: "Payment plans, demand letters, receipts, reminders and outstanding by customer." },
      { t: 'Channel partners', d: "Partner registration, lead ownership for a fixed period, and brokerage calculated from the booking." },
    ],
    sections: [
      {
        h: 'Why do property leads go cold?',
        p: [
          "Mostly because nobody calls in the first few minutes. A buyer fills in forms on three listings in one sitting. The first company to answer gets the conversation, and the rest are told 'I have already spoken to someone'.",
          "The second reason is memory. A buyer who says 'call me after Diwali' is a good lead with a date attached. On paper or in a chat, that date is lost. In a CRM it appears on the right morning, in front of the right person.",
        ],
      },
      {
        h: 'What is different about real estate in Delhi NCR?',
        p: [
          "One sales team often works across three states. Projects in Delhi, Gurugram and Noida fall under different RERA authorities with their own registration numbers and formats, and channel partners bring a large share of the buyers.",
          "So the CRM needs a RERA number on each project and document, clear rules on which partner owns a lead, and reports by city. Generic CRMs can be bent to do this, but the bending is usually where teams give up.",
        ],
      },
      {
        h: 'How do you stop fights over who owns a lead?',
        p: ["Agree the rules first, then let the software apply them the same way every time. The ones we usually set up:"],
        list: [
          "A phone number belongs to the first partner who registered it, for a fixed number of days",
          "The check happens when the lead is added, not at booking",
          "A site visit extends the period",
          "Any change of owner needs a manager and leaves a record",
          "Partners can see the status of their own leads without calling",
        ],
      },
      {
        h: 'Should you use a ready real estate CRM or a custom one?',
        p: [
          "Use a ready one if you are a small brokerage selling a few projects. Set it up well and you will be fine. Go custom if you manage your own inventory and payment plans, work with many channel partners, or pay for so many user licences that the yearly bill bothers you.",
          "We also set up Zoho, HubSpot and Salesforce for property teams, so we have no reason to push you towards a custom build.",
        ],
      },
    ],
    projects: ['ai-whatsapp-instagram-automation', 'luxury-real-estate-website'],
    faqs: [
      { q: 'Can the CRM bring in leads from 99acres and MagicBricks?', a: "Yes, where your portal plan provides lead delivery through an API or email. We read those and create the lead with its project and source." },
      { q: 'Will salespeople actually use it?', a: "They will if it saves them typing. Leads arrive by themselves, calls and WhatsApp open from the lead, and a visit is logged in two taps. We design the phone screen first for that reason." },
      { q: 'Can we move our data from Excel?', a: "Yes. We clean duplicates and wrong numbers, then import leads, customers, units and payments." },
      { q: 'Can the CRM send demand letters and receipts?', a: "Yes, from your payment plan and in your format, by email and WhatsApp." },
      { q: 'How much does a real estate CRM cost?', a: "It depends on whether you need lead management only, or inventory, bookings and channel partners as well. We quote a fixed INR price after seeing how your team works today." },
    ],
    next: [
      { href: '/locations/delhi/crm-software-development-company/', label: 'CRM software in Delhi' },
      { href: '/industries/real-estate/', label: 'Software for real estate' },
      { href: '/pricing/crm-development-cost/', label: 'CRM cost guide' },
    ],
  },
  {
    city: 'delhi',
    slug: 'hospital-clinic-management-software',
    service: 'custom-software-development',
    name: 'Hospital and clinic software',
    industry: 'healthcare',
    metaTitle: 'Hospital & Clinic Management Software Delhi | AR Medias',
    metaDescription: "Hospital and clinic management software in Delhi: appointments, OPD, billing, pharmacy, lab reports and WhatsApp reminders, built around your staff.",
    h1: 'Hospital and clinic management software in Delhi',
    accent: 'clinic',
    answer: "We build software for clinics, nursing homes and diagnostic centres in Delhi NCR that covers appointments, patient records, billing, pharmacy and lab reports. It is designed around the front desk, because that is where a busy OPD succeeds or falls apart.",
    buildsTitle: 'Modules we build.',
    builds: [
      { t: 'Appointments and tokens', d: "Booking by website, WhatsApp, phone or walk-in, in one queue, with a screen for the waiting area." },
      { t: 'Patient records', d: "History, vitals, prescriptions and reports in one place, found by phone number in a second." },
      { t: 'Billing', d: "Consultation, procedures, packages, advances and refunds, with a day-end report that matches the cash drawer." },
      { t: 'Pharmacy', d: "Batch and expiry tracking, prescription to bill without retyping, and reorder alerts." },
      { t: 'Lab and diagnostics', d: "Sample tracking, results entry, approval and reports sent to the patient on WhatsApp or email." },
      { t: 'In-patient care', d: "Beds, admissions, daily charges, discharge summary and insurance paperwork for nursing homes." },
    ],
    sections: [
      {
        h: 'What should a clinic automate first?',
        p: [
          "Appointments and reminders. They need no change from the doctor, patients notice straight away, and missed visits usually fall when people get a reminder the day before with an easy way to reschedule.",
          "Billing comes next. Digital prescriptions should come last, because they ask the busiest person in the building to change a habit. Starting there is the quickest way to lose the staff's support.",
        ],
      },
      {
        h: 'Will doctors have to type during a consultation?',
        p: [
          "They should not have to type much. We set up templates for common complaints, favourite medicines and one-tap dosages. Some doctors prefer to write on paper while an assistant enters it, and the software can support that as well.",
          "We sit in on a few OPD sessions, with patients' permission, before designing that screen. Every specialty works differently.",
        ],
      },
      {
        h: 'Should you buy ready software or build it?',
        p: [
          "A single clinic with a standard OPD will find good ready software at a low monthly price, and we would point you there. Custom work suits multi-branch clinics, hospitals with unusual packages, chains that want their own patient app, and health startups building a product.",
          "It also suits practices that already have software and only need a missing piece, such as WhatsApp booking or online reports.",
        ],
      },
      {
        h: 'What about ABHA and patient privacy?',
        p: [
          "ABHA is the health account number under the government's Ayushman Bharat Digital Mission. Connecting to it needs registration, testing and approval through that programme, so treat it as a separate step with its own timeline.",
          "Privacy starts on day one. The receptionist does not need to read the diagnosis, and the pharmacy does not need the full history. We set access by role, keep a log of who opened which record, and back everything up.",
        ],
      },
    ],
    projects: ['attendance-payroll-saas', 'ai-whatsapp-instagram-automation'],
    faqs: [
      { q: 'Can patients book appointments on WhatsApp?', a: "Yes. They choose a doctor, date and slot in the chat and get a confirmation and a reminder. The booking appears in the same queue as phone and walk-in patients." },
      { q: 'Will it work if the internet goes down?', a: "We can keep billing and tokens working on your local network and sync later. Tell us how often your connection drops and we will plan for it." },
      { q: 'Can you connect our lab machines?', a: "Often. It depends on the analyser and the interface it offers. Send us the model list and we will check each one." },
      { q: 'Can you move our old patient data?', a: "Yes, if we can export it from your current software. We test the import on a copy and your staff verify samples before the switch." },
      { q: 'Do you build websites for doctors?', a: "Yes. A clinic site with doctor profiles, services, timings and booking is a common first project. See our website designing page." },
    ],
    next: [
      { href: '/industries/healthcare/', label: 'Software for healthcare' },
      { href: '/locations/delhi/software-development-company/', label: 'Custom software in Delhi' },
      { href: '/locations/delhi/whatsapp-business-api/', label: 'WhatsApp API setup' },
    ],
  },
  {
    city: 'delhi',
    slug: 'hrms-payroll-software',
    service: 'custom-software-development',
    name: 'HRMS and payroll software',
    metaTitle: 'HRMS & Payroll Software in Delhi NCR | AR Medias',
    metaDescription: "HRMS and payroll software in Delhi NCR: camera and GPS attendance, shifts, leave, PF, ESI and payslips. See the attendance and payroll product we built.",
    h1: 'HRMS and payroll software in Delhi NCR',
    accent: 'payroll',
    answer: "We build HR, attendance and payroll software for companies in Delhi NCR, and we have built our own. Staff punch in from their phone with a live camera check and GPS, and salaries are calculated from attendance that nobody can quietly change afterwards.",
    buildsTitle: 'What the software covers.',
    builds: [
      { t: 'Phone attendance', d: "Live photo and location at punch-in, for sites, shops and field staff where a biometric machine makes no sense." },
      { t: 'Shifts and overtime', d: "Night shifts that cross midnight, weekly offs, half days, late marks and overtime under your own rules." },
      { t: 'Leave', d: "Apply, approve and see the balance on a phone, with the calendar visible to the manager." },
      { t: 'Payroll', d: "Salary structures, advances, loans, incentives and deductions, with PF, ESI, professional tax and TDS handled as they apply to you." },
      { t: 'Payslips and reports', d: "Payslips on WhatsApp or email, a bank transfer file, and registers for your accountant." },
      { t: 'Employee records', d: "Documents, joining and exit steps, assets issued and reminders for expiring papers." },
    ],
    sections: [
      {
        h: 'Why does payroll go wrong every month?',
        p: [
          "Because attendance keeps changing after the month ends. Someone corrects a late mark on the 3rd, the salary sheet was made on the 2nd, and now two files disagree and an employee is at the door.",
          "In the product we built, the month is closed first. Attendance is frozen, payroll runs from the frozen copy, one person prepares it and another approves it. A mistake found later is fixed with a separate entry, so there is always a record of what changed and why.",
        ],
      },
      {
        h: 'Can staff cheat phone-based attendance?',
        p: [
          "It is much harder than with a register. The app takes a live picture and will not accept one from the gallery. It checks the location and does the final check on the server, not on the phone. No system is perfect, so a manager should still look at anything unusual.",
          "Tell your staff what is collected and why. People accept a location check at punch-in far more easily than the feeling of being followed all day, and our design records it only at the punch.",
        ],
      },
      {
        h: 'Which companies need custom HR software?',
        p: ["If you have 20 people in one office, a ready product is cheaper and good enough. Custom starts to pay when you have:"],
        list: [
          "Security, housekeeping or manpower staff spread over many client sites",
          "Factory shifts with piece rates or complex overtime",
          "Several companies or branches with different policies",
          "Contract workers billed to clients from attendance",
          "An ERP that payroll must connect to",
        ],
      },
      {
        h: 'Does it handle PF, ESI and Delhi minimum wages?',
        p: [
          "Yes, as settings and not as fixed code, because rates, wage limits and minimum wages are revised by the government. Delhi, Haryana and Uttar Pradesh publish their own minimum wages, which matters if your staff work across NCR.",
          "We build the calculation, and your payroll consultant or accountant confirms the rules before the first live run. We ask for that sign-off every time.",
        ],
      },
    ],
    projects: ['attendance-payroll-saas'],
    faqs: [
      { q: 'Can we use our existing biometric machine?', a: "Usually yes. If the device can export or push its logs, we bring them into the same attendance record as phone punches." },
      { q: 'Do employees need to install an app from the Play Store?', a: "Not for the product we built. It opens in the browser and can be added to the home screen, which is easier for staff who change often." },
      { q: 'Can we run a trial with one branch?', a: "Yes. We suggest one branch for one full payroll cycle, next to your current method, and comparing the two." },
      { q: 'Does it connect with Tally?', a: "We can post monthly salary entries to Tally or export them in a format your accountant can import." },
      { q: 'How is it priced?', a: "Custom work gets a fixed INR quote based on rules, branches and integrations. Tell us your headcount and shift pattern on the first call." },
    ],
    next: [
      { href: '/work/attendance-payroll-saas/', label: 'Case study: attendance and payroll' },
      { href: '/locations/delhi/software-development-company/', label: 'Custom software in Delhi' },
      { href: '/locations/delhi/erp-software-company/', label: 'ERP software in Delhi' },
    ],
  },
  {
    city: 'delhi',
    slug: 'billing-inventory-software',
    service: 'erp-development',
    name: 'Billing and inventory software',
    metaTitle: 'Billing & Inventory Software in Delhi NCR | AR Medias',
    metaDescription: "GST billing and inventory software in Delhi for shops, wholesalers and distributors: godown stock, party rates, e-way bills and Tally sync.",
    h1: 'Billing and inventory software in Delhi',
    accent: 'Billing',
    answer: "We build billing and stock software for Delhi wholesalers, distributors and retail chains that have outgrown a basic billing package. Counter billing stays quick, stock is right in every godown, and the entries reach Tally without being typed again.",
    buildsTitle: 'What we build.',
    builds: [
      { t: 'Fast counter billing', d: "Keyboard and barcode first, so a queue at 6 pm moves. Returns, exchanges and split payments included." },
      { t: 'Stock by godown', d: "Transfers, reserved stock, reorder levels and a physical count that shows the difference." },
      { t: 'Party-wise rates', d: "Each customer's price, scheme, discount and credit limit applied by the system, not remembered by one salesman." },
      { t: 'GST, e-invoice and e-way bill', d: "Tax by HSN, e-invoices and e-way bills created from the same bill." },
      { t: 'Outstanding and collections', d: "Ageing by party and salesman, with polite WhatsApp reminders and a payment link." },
      { t: 'Salesman app', d: "Live stock and orders at the customer's shop, sent straight to your packing desk." },
    ],
    sections: [
      {
        h: 'When is Tally or a ready billing app enough?',
        p: [
          "If you have one shop, one godown and simple rates, stay with it. Tally, Busy, Marg, Vyapar and similar packages are cheap, reliable and known to every accountant in Delhi. Replacing them for the sake of change is a waste of your money.",
          "The signs that you have outgrown them are practical: a second register for schemes, stock that is only right on the day you count it, a WhatsApp group for rates, and a staff member who cannot take leave because the system is in their head.",
        ],
      },
      {
        h: 'Can we keep Tally and add what is missing?',
        p: [
          "Yes, and it is often the best answer. Your accountant keeps Tally for books and returns. We build the part before it, such as orders, stock, rates and dispatch, and post vouchers into Tally.",
          "You avoid a fight with the accounts team, and if the new system has a bad day, your books are safe.",
        ],
      },
      {
        h: 'What are the e-invoice and e-way bill limits in Delhi?',
        p: [
          "As we write this in December 2026, e-invoicing applies to businesses with total turnover above ₹5 crore across all their GST registrations. An e-way bill is needed for goods worth more than ₹50,000 moving between states, and more than ₹1 lakh within Delhi.",
          "These limits change by notification, so confirm them with your accountant. In our software they are settings that you can edit, not something you have to call us about.",
        ],
      },
      {
        h: 'How do you switch without stopping sales?',
        p: ["Never on a Monday morning, and never in one jump. The usual order is:"],
        list: [
          "Clean the item list, since duplicate names are the real problem in most shops",
          "Import parties, rates and opening balances, and have your accountant check them",
          "Count the stock on a holiday",
          "Run one counter on the new system for a week",
          "Move the rest, and keep the old system readable for a year",
        ],
      },
    ],
    table: {
      after: 0,
      title: 'Ready package, add-on or custom?',
      head: ['', 'Ready billing package', 'Tally plus custom add-on', 'Full custom system'],
      rows: [
        ['Best for', 'One shop, simple rates', 'Traders with stock or order problems', 'Multi-branch distributors and chains'],
        ['Accounts team', 'No change', 'No change', 'Needs training'],
        ['Special schemes', 'Limited', 'Handled in the add-on', 'Handled fully'],
        ['First cost', 'Lowest', 'Medium', 'Highest'],
      ],
    },
    projects: ['ivr-broadcast-order-portal', 'digital-product-passport-blockchain'],
    faqs: [
      { q: 'Can billing continue without internet?', a: "Yes, if we design for it. The counter keeps billing on the local machine and syncs when the connection returns. Tell us early, because it affects how the system is built." },
      { q: 'Does it work with barcode scanners and thermal printers?', a: "Yes. Standard USB scanners and common receipt and label printers work. We test with your actual models." },
      { q: 'Do you make software for pharmacies or restaurants?', a: "For a single outlet, a ready pharmacy or restaurant package is the better buy. We take on chains or distributors with needs those packages do not cover." },
      { q: 'Can the owner see sales on a phone?', a: "Yes. Today's sales, collections, stock value and outstanding on one screen, from anywhere." },
      { q: 'Will you come to our shop or godown?', a: "Yes, anywhere in Delhi NCR. We want to watch billing and dispatch at a busy hour before writing the scope." },
    ],
    next: [
      { href: '/locations/delhi/erp-software-company/', label: 'ERP software in Delhi' },
      { href: '/blog/custom-erp-vs-odoo-erpnext-tally/', label: 'Custom ERP vs Odoo, ERPNext or Tally' },
      { href: '/locations/delhi/ecommerce-website-development-company/', label: 'Online ordering for dealers' },
    ],
  },
];
