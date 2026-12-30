/* ==========================================================================
   Nicco & Associates — Individual Service Pages & Dedicated Enquiry Forms
   ========================================================================== */

(function (global) {
  const CAApp = (global.CAApp = global.CAApp || {});

  CAApp.servicesList = [
    {
      slug: 'income-tax-filing',
      category: 'tax',
      icon: 'description',
      title: 'Income Tax Filing',
      subtitle: 'Individuals, NRIs, LLPs & Corporates',
      badge: '24–48 Hours',
      timeline: '24–48 Hours after documents',
      ctaLabel: 'View Details & Enquire',
      shortDesc: 'ITR-1 to ITR-7 preparation, capital gains computation, and deduction optimization for individuals and corporates.',
      overview: 'Our Income Tax practice handles end-to-end ITR-1 through ITR-7 preparation, Form 26AS/AIS reconciliation, capital gains & crypto reporting, and Old vs. New regime tax optimization—personally reviewed by a Chartered Accountant before e-filing.',
      whoIsItFor: ['Salaried professionals & executives (RSUs, ESOPs, multiple Form 16s)', 'Freelancers, doctors & consultants (Section 44ADA)', 'NRIs with Indian rental, FD, or capital gains income', 'Companies, LLPs, Trusts & Partnerships'],
      benefits: [
        'Old vs. New tax regime comparison to maximize legal tax savings',
        '100% AIS, TIS, and Form 26AS cross-verification before filing',
        'Capital gains schedule for equities, mutual funds, and property',
        'Post-filing refund tracking & Section 143(1) rectification support'
      ],
      documents: [
        'PAN, Aadhaar & active bank account details',
        'Form 16 / Salary slips (or Profit & Loss for business)',
        'Annual Information Statement (AIS) & Form 26AS',
        'Brokerage capital gains statements & 80C/80D/HRA proofs'
      ],
      steps: [
        ['1. Share Documents', 'Upload Form 16, AIS, or capital gains statements securely via WhatsApp or email.'],
        ['2. CA Tax Review', 'We compute both Old and New regimes and share a draft tax summary for approval.'],
        ['3. Filing & ITR-V', 'Return is e-filed and verified within 24–48 hours with acknowledgment sent to you.']
      ],
      enquiryField: {
        label: 'Taxpayer Category',
        options: ['Salaried Individual (ITR-1 / ITR-2)', 'Freelancer / Doctor / Consultant (44ADA)', 'Business / Corporate (ITR-3 / ITR-5 / ITR-6)', 'NRI / Capital Gains']
      }
    },
    {
      slug: 'gst-registration-filing',
      category: 'tax',
      icon: 'receipt_long',
      title: 'GST Registration & Filing',
      subtitle: 'SMEs, Traders & E-Commerce Sellers',
      badge: '3–5 Working Days',
      timeline: '3–5 Working Days (Reg.)',
      ctaLabel: 'View Details & Enquire',
      shortDesc: 'GSTIN registration, GSTR-1 & 3B monthly filings, ITC reconciliation, and departmental notice resolution.',
      overview: 'Stay compliant with monthly and quarterly GST obligations without blocking working capital. We manage new GSTIN registrations, GSTR-1/3B filings, GSTR-2B Input Tax Credit matching, export LUTs, and DRC-01 notice replies.',
      whoIsItFor: ['D2C brands & marketplace sellers (Amazon, Flipkart, Shopify)', 'Service exporters claiming zero-rated LUT benefits', 'B2B traders, agencies & manufacturers', 'Businesses resolving GST suspension or ITC mismatch notices'],
      benefits: [
        '100% GSTR-2B vendor reconciliation to protect Input Tax Credit',
        'Proactive filing reminders so you never pay ₹50/day late fees',
        'E-Way Bill, e-Invoicing, and HSN/SAC classification advisory',
        'DRC-01 & ASMT-10 departmental notice drafting by GST specialists'
      ],
      documents: [
        'PAN & Aadhaar of proprietor/partners/directors',
        'Certificate of Incorporation or Partnership Deed',
        'Registered office electricity bill & Rent Agreement / NOC',
        'Cancelled cheque or latest business bank statement'
      ],
      steps: [
        ['1. GSTIN / Data Audit', 'We verify business place proofs or audit your prior GSTR-2B vs. purchase books.'],
        ['2. Filing & ITC Match', 'Monthly GSTR-1 and GSTR-3B are reconciled with vendor filings before submission.'],
        ['3. Ongoing Compliance', 'Receive challans, ITC reports, and annual GSTR-9 preparation on schedule.']
      ],
      enquiryField: {
        label: 'GST Requirement',
        options: ['New GSTIN Registration', 'Monthly GSTR-1 & 3B Filing Retainer', 'GSTR-2B ITC Reconciliation / Annual GSTR-9', 'GST Notice / Registration Revocation']
      }
    },
    {
      slug: 'company-registration',
      category: 'incorporation',
      icon: 'domain_add',
      title: 'Company Registration',
      subtitle: 'Pvt. Ltd., LLP, OPC & Section 8',
      badge: '7–10 Working Days',
      timeline: '7–10 Working Days',
      ctaLabel: 'View Details & Enquire',
      shortDesc: 'Private Limited, LLP, OPC, and Partnership incorporation with DSC, DIN, PAN, TAN, and MOA/AOA drafting.',
      overview: 'Launch your business on the right legal foundation. From selecting between Private Limited, LLP, or OPC to SPICe+ MCA filing, DSC/DIN issuance, PAN/TAN, and post-incorporation commencement (INC-20A), we handle every step end-to-end.',
      whoIsItFor: ['Tech founders preparing for angel or VC fundraising', 'Consulting & agency partners choosing LLP structures', 'Solo founders setting up One Person Companies (OPC)', 'Social enterprises & NGOs incorporating Section 8 entities'],
      benefits: [
        'Pre-incorporation structure advisory (Pvt. Ltd. vs. LLP)',
        'Name availability check, 2 DSCs, DINs, and custom MOA/AOA',
        'All-inclusive transparent government fee & stamp duty quote',
        'Includes Certificate of Incorporation, PAN, TAN & EPFO/ESIC'
      ],
      documents: [
        'PAN & Aadhaar of all proposed directors/partners',
        'Passport-size photographs & bank statement/utility bill (address proof)',
        'Registered office proof (Rent Agreement + NOC + Electricity Bill)',
        '2–3 preferred company names & main business object brief'
      ],
      steps: [
        ['1. Name & Structure', 'We run MCA trademark & name checks and confirm your ideal entity structure.'],
        ['2. DSC & SPICe+ Filing', 'Digital signatures are issued and SPICe+ incorporation forms are filed with MCA.'],
        ['3. COI & Bank Kit', 'Receive Certificate of Incorporation, PAN, TAN, and bank opening documentation.']
      ],
      enquiryField: {
        label: 'Preferred Entity Type',
        options: ['Private Limited Company', 'Limited Liability Partnership (LLP)', 'One Person Company (OPC)', 'Not Sure — Need CA Advice']
      }
    },
    {
      slug: 'roc-compliance',
      category: 'incorporation',
      icon: 'gavel',
      title: 'ROC Compliance',
      subtitle: 'MCA Annual & Event-Based Filings',
      badge: 'Annual Retainer',
      timeline: '3–5 Working Days per filing',
      ctaLabel: 'View Details & Enquire',
      shortDesc: 'AOC-4, MGT-7 filings, DIR-3 KYC, board minutes, share allotments, and MCA statutory register maintenance.',
      overview: 'Avoid compounding ₹100/day MCA late penalties and director disqualifications. We manage all Companies Act 2013 and LLP Act annual filings, board resolutions, statutory registers, and event-based ROC changes seamlessly.',
      whoIsItFor: ['Private Limited & Public Limited companies', 'LLPs filing annual Form 8 & Form 11', 'Companies onboarding/resigning directors or shifting offices', 'Startups issuing shares (PAS-3) or increasing authorized capital'],
      benefits: [
        'Timely AOC-4, MGT-7/7A, ADT-1, and LLP Form 8 & 11 filings',
        'Annual DIR-3 KYC for all directors to keep DINs active',
        'Board & AGM notice, agenda, and minutes drafting included',
        'Clean statutory registers ready for investor due diligence'
      ],
      documents: [
        'Company CIN / LLPIN & MCA V3 login credentials',
        'Audited Financial Statements & Board Report',
        'Director DSCs & updated shareholding / partner details',
        'Previous year AOC-4 / MGT-7 acknowledgments (if any)'
      ],
      steps: [
        ['1. Compliance Audit', 'We pull your MCA Master Data to check pending filings and DIN KYC status.'],
        ['2. Resolution & Prep', 'Draft board/AGM minutes, financial attachments, and e-forms (AOC-4/MGT-7).'],
        ['3. MCA Filing & Challan', 'Certify and submit forms with ROC and archive SRN receipts for your records.']
      ],
      enquiryField: {
        label: 'ROC Filing Requirement',
        options: ['Annual ROC Filing (AOC-4 & MGT-7)', 'LLP Annual Filing (Form 8 & Form 11)', 'Director Change / Address / Capital Change', 'Pending / Overdue ROC Compliance']
      }
    },
    {
      slug: 'audit-assurance',
      category: 'advisory',
      icon: 'fact_check',
      title: 'Audit & Assurance',
      subtitle: 'Statutory, Tax & Internal Audits',
      badge: '2–3 Weeks',
      timeline: '2–3 Weeks (Full Audit)',
      ctaLabel: 'View Details & Enquire',
      shortDesc: 'Statutory audits, Section 44AB tax audits, internal control reviews, and bank stock certification.',
      overview: 'Deliver institutional credibility to banks, investors, and regulators. Our peer-reviewed audit practice conducts Companies Act statutory audits, Section 44AB tax audits (Form 3CA/3CB-3CD), internal audits, and UDIN-verified certifications.',
      whoIsItFor: ['Private Limited companies requiring mandatory statutory audits', 'Businesses & professionals crossing Section 44AB turnover limits', 'MSMEs needing stock, CMA, or net-worth certificates for banks', 'Growing organizations strengthening internal financial controls'],
      benefits: [
        'Peer-reviewed ICAI audit standards with UDIN-certified reports',
        'Thorough Form 3CD tax audit reporting aligned with GST & TDS',
        'Actionable management letter flagging control & leakage risks',
        'Fast turnaround for bank loan & investor audit certifications'
      ],
      documents: [
        'Trial balance, General Ledger & Tally/Zoho Books backup',
        'Bank statements, loan sanction letters & fixed asset register',
        'GSTR-1/3B annual summary & Form 26AS / TDS returns',
        'Prior year audited financials & statutory audit report'
      ],
      steps: [
        ['1. Audit Planning', 'Share trial balance & ledgers; we issue a targeted audit sampling checklist.'],
        ['2. Testing & Review', 'Our audit team verifies tax provisions, GST/TDS reconciliations, and controls.'],
        ['3. UDIN Certification', 'Finalize financial statements, sign audit reports, and generate ICAI UDIN.']
      ],
      enquiryField: {
        label: 'Audit Type Required',
        options: ['Statutory Audit (Companies Act)', 'Tax Audit u/s 44AB (Form 3CD)', 'Internal / Inventory Audit', 'Net-Worth / Turnover / CMA Certificate']
      }
    },
    {
      slug: 'accounting-bookkeeping',
      category: 'advisory',
      icon: 'calculate',
      title: 'Accounting & Bookkeeping',
      subtitle: 'Tally, Zoho Books & QuickBooks',
      badge: 'Monthly Close',
      timeline: 'Monthly Close by 10th',
      ctaLabel: 'View Details & Enquire',
      shortDesc: 'Cloud bookkeeping in Tally, Zoho Books, and QuickBooks with monthly P&L, balance sheets, and TDS filings.',
      overview: 'Replace year-end accounting chaos with clean, audit-ready monthly books. Our dedicated accounting team manages day-to-day voucher entries, bank/payment-gateway reconciliations, TDS (24Q/26Q) filings, and monthly MIS reporting.',
      whoIsItFor: ['SMEs and D2C brands without a full-time in-house controller', 'Agencies, SaaS companies & consultancies on Zoho Books/Tally', 'Businesses preparing clean ledgers for bank loans or audits', 'Founders wanting monthly P&L, receivables & cash-flow clarity'],
      benefits: [
        'Monthly book closure by the 10th with P&L & Balance Sheet MIS',
        'Bank, Razorpay/Stripe, and vendor ledger reconciliations',
        'Monthly TDS deduction working, Challan 281 & quarterly 24Q/26Q',
        'Seamless year-end handoff for GST, Tax Audit & Statutory Audit'
      ],
      documents: [
        'Access to Tally Prime, Zoho Books, or QuickBooks (or bank feeds)',
        'Monthly sales & purchase invoices + expense bills',
        'Bank & credit card statements in Excel/PDF format',
        'Payroll sheet for TDS & PF/ESIC deductions'
      ],
      steps: [
        ['1. Ledger Setup', 'We configure your chart of accounts in Zoho Books, Tally, or QuickBooks.'],
        ['2. Weekly Posting', 'Invoices, bank feeds, and TDS entries are reconciled every week.'],
        ['3. Monthly MIS Pack', 'Receive your closed P&L, Balance Sheet, and payables report by the 10th.']
      ],
      enquiryField: {
        label: 'Accounting Platform',
        options: ['Tally Prime', 'Zoho Books', 'QuickBooks / Xero', 'New Setup — Recommend Best Tool']
      }
    },
    {
      slug: 'startup-advisory',
      category: 'advisory',
      icon: 'trending_up',
      title: 'Startup Advisory (Virtual CFO)',
      subtitle: 'Virtual CFO, DPIIT & Fundraising',
      badge: '5–7 Working Days',
      timeline: '5–7 Working Days (DPIIT)',
      ctaLabel: 'View Details & Enquire',
      shortDesc: 'DPIIT recognition, 80-IAC tax exemption, valuation reports, cap-table structuring, and investor due diligence.',
      overview: 'Partner with a CA-led Virtual CFO desk built for Indian startups. From DPIIT Startup India recognition and Section 80-IAC 3-year tax holiday applications to IBBI valuation reports, FEMA FC-GPR filings, and investor data rooms.',
      whoIsItFor: ['Early-stage startups applying for DPIIT & 80-IAC tax exemptions', 'Founders raising Angel, Seed, or Series A rounds', 'Startups receiving foreign investment (FEMA / RBI FC-GPR)', 'Growth-stage teams needing burn-rate & unit-economics MIS'],
      benefits: [
        'DPIIT recognition & Inter-Ministerial Board 80-IAC filing',
        'IBBI Registered Valuer equity & CCPS valuation reports',
        'FEMA / RBI FIRMS reporting (FC-GPR / FC-TRS) for foreign rounds',
        'Investor-ready financial models, ESOP structuring & due diligence'
      ],
      documents: [
        'Certificate of Incorporation, MOA/AOA & current cap table',
        'Pitch deck & product/innovation brief (for DPIIT / 80-IAC)',
        'Historical financials & 3-year revenue/burn projections',
        'Term sheet / SHA draft (for fundraising or valuation mandates)'
      ],
      steps: [
        ['1. Strategy Call', 'Align with CA Kabir Sengupta on your fundraising, valuation, or tax-holiday goals.'],
        ['2. Modeling & Filings', 'Prepare pitch-ready financial models, DPIIT/80-IAC dossiers, or FEMA forms.'],
        ['3. Ongoing CFO Desk', 'Monthly board packs, runway tracking, and investor due-diligence support.']
      ],
      enquiryField: {
        label: 'Startup Stage / Need',
        options: ['DPIIT Recognition & 80-IAC Tax Holiday', 'Valuation Report / Fundraising Prep', 'FEMA / RBI FC-GPR Filing', 'Monthly Virtual CFO Retainer']
      }
    },
    {
      slug: 'business-compliance',
      category: 'incorporation',
      icon: 'shield',
      title: 'Business Compliance',
      subtitle: 'Licenses, Labour Laws & FEMA',
      badge: '2–4 Working Days',
      timeline: '2–4 Working Days',
      ctaLabel: 'View Details & Enquire',
      shortDesc: 'MSME Udyam, IEC import-export, Shop & Establishment, PF/ESIC, and FEMA/RBI compliance calendars.',
      overview: 'Keep every statutory license and labour registration active without administrative drag. We handle MSME Udyam registration, Import Export Code (IEC), Shop & Establishment, Professional Tax, PF/ESIC returns, and unified compliance calendars.',
      whoIsItFor: ['MSMEs & exporters applying for government tenders or IEC', 'Growing teams crossing PF (20+) or ESIC (10+) thresholds', 'Multi-state offices managing Shop Act & Professional Tax', 'Businesses needing a single accountable compliance calendar'],
      benefits: [
        'Fast 2–4 day approvals for MSME Udyam & DGFT IEC certificates',
        'End-to-end PF, ESIC, and Professional Tax monthly filings',
        'Unified statutory calendar across tax, MCA, and labour laws',
        'Zero missed renewals or state-level compliance penalties'
      ],
      documents: [
        'Business PAN, Incorporation Certificate & GSTIN (if registered)',
        'Aadhaar of authorized signatory & business bank details',
        'Employee headcount & salary structure (for PF/ESIC/PT)',
        'Office premises proof & existing license copies'
      ],
      steps: [
        ['1. Applicability Check', 'We map which central and state registrations apply to your headcount and sector.'],
        ['2. Portal Submissions', 'Prepare and file Udyam, IEC, Shop Act, or PF/ESIC applications cleanly.'],
        ['3. Calendar Handover', 'Receive digital certificates and automated monthly compliance reminders.']
      ],
      enquiryField: {
        label: 'Compliance Scope',
        options: ['MSME Udyam / Import Export Code (IEC)', 'PF, ESIC & Professional Tax Setup', 'Shop & Establishment / Trade License', 'All-in-One Ongoing Compliance Calendar']
      }
    }
  ];

  CAApp.renderServiceDetailPage = function (slug) {
    const idx = CAApp.servicesList.findIndex((item) => item.slug === slug);
    if (idx === -1) return '';
    const s = CAApp.servicesList[idx];
    const prevService = CAApp.servicesList[(idx - 1 + CAApp.servicesList.length) % CAApp.servicesList.length];
    const nextService = CAApp.servicesList[(idx + 1) % CAApp.servicesList.length];

    const otherServices = CAApp.servicesList.filter((item) => item.slug !== slug).slice(0, 4);

    return `
      <!-- Engaging Breadcrumb & Clean Wrapping Service Switcher (Zero Scrollbar) -->
      <section class="bg-light-surface-container-low border-b border-light-outline-variant">
        <div class="max-w-7xl mx-auto px-6 py-4 flex flex-col gap-3.5">
          <!-- Row 1: Single-line Breadcrumb + Prev/Next Pager -->
          <div class="flex flex-wrap items-center justify-between gap-3">
            <nav aria-label="Breadcrumb" class="flex items-center gap-1.5 text-body-sm text-light-on-surface-variant whitespace-nowrap">
              <button type="button" data-route="home" class="hover:text-light-primary transition-colors">Home</button>
              <span class="material-symbols-outlined text-body-sm" aria-hidden="true">chevron_right</span>
              <button type="button" data-route="services" class="hover:text-light-primary transition-colors">Services</button>
              <span class="material-symbols-outlined text-body-sm" aria-hidden="true">chevron_right</span>
              <span class="font-semibold text-light-primary">${s.title}</span>
            </nav>

            <div class="flex items-center gap-2">
              <button type="button" data-route="${prevService.slug}" class="inline-flex items-center gap-1 px-3 py-1.5 rounded-md bg-light-surface-container-lowest border border-light-outline-variant text-label-md text-light-on-surface-variant hover:border-light-primary hover:text-light-primary transition-all">
                <span class="material-symbols-outlined text-body-md" aria-hidden="true">arrow_back</span>
                <span class="hidden sm:inline">${prevService.title}</span>
                <span class="sm:hidden">Prev</span>
              </button>
              <button type="button" data-route="${nextService.slug}" class="inline-flex items-center gap-1 px-3 py-1.5 rounded-md bg-light-surface-container-lowest border border-light-outline-variant text-label-md text-light-on-surface-variant hover:border-light-primary hover:text-light-primary transition-all">
                <span class="hidden sm:inline">${nextService.title}</span>
                <span class="sm:hidden">Next</span>
                <span class="material-symbols-outlined text-body-md" aria-hidden="true">arrow_forward</span>
              </button>
            </div>
          </div>

          <!-- Row 2: Clean Wrapping Service Dock with Icons -->
          <div class="flex flex-wrap items-center gap-2 pt-2 border-t border-light-outline-variant/70">
            ${CAApp.servicesList
              .map(
                (item) => `
              <button type="button" data-route="${item.slug}" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-label-md transition-all duration-150 ${
                item.slug === slug
                  ? 'bg-light-primary text-light-on-primary font-semibold shadow-sm scale-[1.02]'
                  : 'bg-light-surface-container-lowest text-light-on-surface-variant border border-light-outline-variant hover:border-light-secondary hover:text-light-primary hover:-translate-y-0.5'
              }">
                <span class="material-symbols-outlined text-label-lg ${item.slug === slug ? 'text-light-secondary-container' : 'text-light-secondary'}" aria-hidden="true">${item.icon}</span>
                <span>${item.title}</span>
              </button>
            `
              )
              .join('')}
          </div>
        </div>
      </section>

      <!-- Engaging Service Hero -->
      <section class="bg-light-surface-container-lowest bg-vector-grid border-b border-light-outline-variant">
        <div class="max-w-7xl mx-auto px-6 py-12 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div class="lg:col-span-8 flex flex-col gap-4" data-reveal="left">
            <div class="flex flex-wrap items-center gap-2.5">
              <div class="w-11 h-11 rounded-lg bg-light-primary text-light-on-primary flex items-center justify-center shrink-0 shadow-sm">
                <span class="material-symbols-outlined text-headline-sm" aria-hidden="true">${s.icon}</span>
              </div>
              <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container text-label-md font-semibold">
                <span class="material-symbols-outlined text-label-md" aria-hidden="true">schedule</span>
                ${s.badge} • ${s.timeline}
              </span>
            </div>

            <h1 class="font-headline text-display-md-mobile lg:text-display-md text-light-primary text-balance">
              ${s.title}
            </h1>
            <p class="font-body text-title-md text-light-secondary font-semibold">${s.subtitle}</p>
            <p class="font-body text-body-lg text-light-on-surface-variant max-w-3xl text-pretty">
              ${s.overview}
            </p>

            <!-- Quick Engagement Highlights -->
            <div class="flex flex-wrap items-center gap-3 pt-2">
              <span class="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md bg-light-surface-container-low border border-light-outline-variant text-label-md text-light-primary">
                <span class="material-symbols-outlined text-title-md text-light-secondary" aria-hidden="true">verified_user</span>
                CA Partner Reviewed
              </span>
              <span class="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md bg-light-surface-container-low border border-light-outline-variant text-label-md text-light-primary">
                <span class="material-symbols-outlined text-title-md text-light-secondary" aria-hidden="true">payments</span>
                Upfront Fixed Fee
              </span>
              <span class="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md bg-light-surface-container-low border border-light-outline-variant text-label-md text-light-primary">
                <span class="material-symbols-outlined text-title-md text-light-secondary" aria-hidden="true">cloud_done</span>
                100% Online Process
              </span>
            </div>
          </div>

          <div class="lg:col-span-4 flex justify-start lg:justify-end" data-reveal="right">
            ${CAApp.svg.serviceCategoryVector(s.category, s.title, s.badge)}
          </div>
        </div>
      </section>

      <!-- Main Split: Service Information + Dedicated Simple Enquiry Form -->
      <section class="bg-light-surface py-14 lg:py-20 border-b border-light-outline-variant">
        <div class="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">

          <!-- Left Column: Detailed Service Information -->
          <div class="lg:col-span-7 flex flex-col gap-8">

            <!-- Who It's For -->
            <div data-reveal class="card-interactive-lift bg-light-surface-container-lowest rounded-lg p-6 sm:p-7 border border-light-outline-variant flex flex-col gap-4">
              <div class="flex items-center gap-2.5">
                <span class="material-symbols-outlined text-headline-sm text-light-secondary" aria-hidden="true">groups</span>
                <h2 class="font-headline text-headline-sm text-light-primary">Who This Service Is Built For</h2>
              </div>
              <ul class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                ${s.whoIsItFor
                  .map(
                    (item) => `
                  <li class="p-3.5 rounded bg-light-surface-container-low border border-light-outline-variant flex items-start gap-2.5">
                    <span class="material-symbols-outlined text-title-md text-light-secondary shrink-0 mt-0.5" aria-hidden="true">arrow_right_alt</span>
                    <span class="font-body text-body-sm text-light-on-surface">${item}</span>
                  </li>
                `
                  )
                  .join('')}
              </ul>
            </div>

            <!-- Key Deliverables & Benefits -->
            <div data-reveal class="card-interactive-lift bg-light-surface-container-lowest rounded-lg p-6 sm:p-7 border border-light-outline-variant flex flex-col gap-4">
              <div class="flex items-center gap-2.5">
                <span class="material-symbols-outlined text-headline-sm text-light-secondary" aria-hidden="true">verified</span>
                <h2 class="font-headline text-headline-sm text-light-primary">What Is Included &amp; Key Benefits</h2>
              </div>
              <ul class="flex flex-col gap-3">
                ${s.benefits
                  .map(
                    (b) => `
                  <li class="flex items-start gap-3">
                    <span class="material-symbols-outlined text-title-md text-light-secondary shrink-0 mt-0.5" aria-hidden="true">check_circle</span>
                    <span class="font-body text-body-md text-light-on-surface">${b}</span>
                  </li>
                `
                  )
                  .join('')}
              </ul>
            </div>

            <!-- Interactive Documents Checklist & 3-Step Execution -->
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div data-reveal class="card-interactive-lift bg-light-surface-container-lowest rounded-lg p-6 border border-light-outline-variant flex flex-col gap-4">
                <div class="flex items-center justify-between gap-2">
                  <div class="flex items-center gap-2">
                    <span class="material-symbols-outlined text-headline-sm text-light-primary" aria-hidden="true">folder_open</span>
                    <h2 class="font-headline text-title-lg text-light-primary">Documents Needed</h2>
                  </div>
                  <span id="docReadyCounter" class="px-2 py-0.5 rounded-full bg-light-secondary-container text-light-on-secondary-container text-label-sm font-semibold tabular-nums">0 / ${s.documents.length} Ready</span>
                </div>
                <div class="w-full h-1.5 rounded-full bg-light-surface-container overflow-hidden">
                  <div id="docReadyBar" class="h-full bg-light-secondary bar-width-transition" style="width: 0%;"></div>
                </div>
                <ul class="flex flex-col gap-2">
                  ${s.documents
                    .map(
                      (doc) => `
                    <li>
                      <label class="flex items-start gap-2.5 p-2 rounded hover:bg-light-surface-container-low cursor-pointer transition-colors text-body-sm text-light-on-surface-variant">
                        <input type="checkbox" class="doc-check mt-0.5 rounded border-light-outline text-light-secondary focus:ring-light-secondary cursor-pointer">
                        <span>${doc}</span>
                      </label>
                    </li>
                  `
                    )
                    .join('')}
                </ul>
              </div>

              <div data-reveal style="--reveal-delay: 80ms" class="bg-light-primary bg-vector-grid-dark text-light-on-primary rounded-lg p-6 flex flex-col gap-4">
                <div class="flex items-center gap-2.5">
                  <span class="material-symbols-outlined text-headline-sm text-light-secondary-container" aria-hidden="true">timeline</span>
                  <h2 class="font-headline text-title-lg text-light-on-primary">3-Step Process</h2>
                </div>
                <div class="flex flex-col gap-3.5">
                  ${s.steps
                    .map(
                      ([stTitle, stDesc]) => `
                    <div class="border-l-2 border-light-secondary-container pl-3.5 flex flex-col gap-0.5">
                      <span class="font-body text-label-lg text-light-secondary-container">${stTitle}</span>
                      <span class="font-body text-body-sm text-light-on-primary-container">${stDesc}</span>
                    </div>
                  `
                    )
                    .join('')}
                </div>
              </div>
            </div>
          </div>

          <!-- Right Column: Separate Simple Enquiry Form for this Service -->
          <div class="lg:col-span-5 lg:sticky lg:top-24" data-reveal="right">
            <div class="bg-light-surface-container-lowest rounded-2xl border border-light-outline-variant shadow-[0_20px_50px_-15px_rgba(0,20,40,0.12)] overflow-hidden">
              <div class="bg-light-primary text-light-on-primary px-6 py-5 flex items-center justify-between gap-4">
                <div>
                  <h2 class="font-headline text-headline-sm text-light-on-primary leading-tight">
                    Enquire for ${s.title}
                  </h2>
                  <p class="font-body text-body-sm text-light-on-primary-container mt-1">
                    Get a fixed-fee quote &amp; callback within 2 hours.
                  </p>
                </div>
                <div class="w-10 h-10 rounded-lg bg-light-primary-container text-light-secondary-container flex items-center justify-center shrink-0">
                  <span class="material-symbols-outlined text-title-lg" aria-hidden="true">${s.icon}</span>
                </div>
              </div>

              <form id="servicePageEnquiryForm" data-service-title="${s.title}" class="p-6 flex flex-col gap-4">
                <input type="hidden" id="serviceHiddenName" value="${s.title}">

                <label class="flex flex-col gap-1">
                  <span class="font-body text-label-md text-light-primary">Full Name *</span>
                  <div class="relative flex items-center">
                    <span aria-hidden="true" class="material-symbols-outlined text-title-md text-light-outline absolute left-3 pointer-events-none">person</span>
                    <input id="serviceLeadName" type="text" required minlength="2" placeholder="e.g., John Doe" class="w-full pl-9 pr-3.5 py-2.5 rounded-md bg-light-surface-container-lowest border border-light-outline-variant text-body-sm text-light-on-surface placeholder:text-light-outline focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/20 focus:outline-none">
                  </div>
                </label>

                <label class="flex flex-col gap-1">
                  <span class="font-body text-label-md text-light-primary">Phone / WhatsApp *</span>
                  <div class="relative flex items-center">
                    <span aria-hidden="true" class="material-symbols-outlined text-title-md text-light-outline absolute left-3 pointer-events-none">call</span>
                    <input id="serviceLeadPhone" type="tel" required inputmode="tel" placeholder="+91 00000 00000" class="w-full pl-9 pr-3.5 py-2.5 rounded-md bg-light-surface-container-lowest border border-light-outline-variant text-body-sm text-light-on-surface placeholder:text-light-outline focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/20 focus:outline-none">
                  </div>
                </label>

                <label class="flex flex-col gap-1">
                  <span class="font-body text-label-md text-light-primary">Email *</span>
                  <div class="relative flex items-center">
                    <span aria-hidden="true" class="material-symbols-outlined text-title-md text-light-outline absolute left-3 pointer-events-none">mail</span>
                    <input id="serviceLeadEmail" type="email" required inputmode="email" placeholder="name@example.com" class="w-full pl-9 pr-3.5 py-2.5 rounded-md bg-light-surface-container-lowest border border-light-outline-variant text-body-sm text-light-on-surface placeholder:text-light-outline focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/20 focus:outline-none">
                  </div>
                </label>

                <label class="flex flex-col gap-1">
                  <span class="font-body text-label-md text-light-primary">Message <span class="text-light-on-surface-variant font-normal">(Optional)</span></span>
                  <textarea id="serviceLeadNotes" rows="2" placeholder="Briefly describe your ${s.title} requirement..." class="w-full px-3.5 py-2 rounded-md bg-light-surface-container-lowest border border-light-outline-variant text-body-sm text-light-on-surface placeholder:text-light-outline focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/20 focus:outline-none"></textarea>
                </label>

                <button type="submit" class="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-light-secondary text-light-on-secondary hover:bg-light-on-secondary-container transition-all duration-150 shadow-sm">
                  <span class="font-body text-label-lg">Submit Enquiry</span>
                  <span class="material-symbols-outlined text-title-md" aria-hidden="true">arrow_forward</span>
                </button>

                <div id="servicePageFormStatus" class="hidden p-3.5 rounded-md bg-light-secondary-container text-light-on-secondary-container text-body-sm font-semibold flex items-start gap-2" role="status">
                  <span class="material-symbols-outlined text-title-md shrink-0 mt-0.5" aria-hidden="true">check_circle</span>
                  <span id="servicePageStatusText">Thank you! Your ${s.title} enquiry has been received.</span>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      <!-- Explore Other Practice Areas -->
      <section class="bg-light-surface-container-low py-14">
        <div class="max-w-7xl mx-auto px-6 flex flex-col gap-6">
          <div class="flex items-center justify-between gap-4">
            <h2 class="font-headline text-headline-md text-light-primary">Explore Other Services</h2>
            <button type="button" data-route="services" class="inline-flex items-center gap-1.5 text-light-primary hover:text-light-secondary font-semibold text-label-lg">
              <span>View All 8 Services</span>
              <span class="material-symbols-outlined text-title-md" aria-hidden="true">arrow_forward</span>
            </button>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            ${otherServices
              .map(
                (other) => `
              <button type="button" data-route="${other.slug}" class="card-interactive-lift text-left bg-light-surface-container-lowest rounded-md p-5 border border-light-outline-variant flex flex-col justify-between gap-4">
                <div class="flex flex-col gap-2">
                  <div class="flex items-center justify-between">
                    <span class="material-symbols-outlined text-headline-sm text-light-primary" aria-hidden="true">${other.icon}</span>
                    <span class="text-label-md text-light-secondary font-semibold">${other.badge}</span>
                  </div>
                  <h3 class="font-body text-title-md text-light-primary">${other.title}</h3>
                  <p class="font-body text-body-sm text-light-on-surface-variant line-clamp-2">${other.shortDesc}</p>
                </div>
                <span class="inline-flex items-center gap-1 text-label-md text-light-primary font-semibold">
                  Open Service Page <span class="material-symbols-outlined text-body-md" aria-hidden="true">arrow_forward</span>
                </span>
              </button>
            `
              )
              .join('')}
          </div>
        </div>
      </section>
    `;
  };
})(window);
