/* ==========================================================================
   Nicco & Associates — Multi-Page Content & Templates
   ========================================================================== */

(function (global) {
  const CAApp = (global.CAApp = global.CAApp || {});

  CAApp.articles = {
    'featured-regime': {
      category: 'Income Tax',
      readTime: '6 min read',
      author: 'CA Arjun Nicco, FCA',
      title: 'Old vs. New Tax Regime for FY 2025–26: How Salaried & Business Taxpayers Should Decide',
      summary: 'A clear breakeven analysis of HRA, Section 80C, home loan interest, and the ₹75,000 standard deduction so you never overpay advance tax.',
      points: [
        'Under the revised New Tax Regime slabs, resident individuals with taxable income up to ₹12,00,000 benefit from enhanced rebate support alongside a ₹75,000 standard deduction for salaried taxpayers.',
        'The Old Regime remains advantageous only when total eligible deductions (HRA + Section 24(b) home loan interest + 80C ₹1.5L + 80D health insurance + NPS 80CCD(1B)) cross the breakeven threshold—typically ₹4.25 Lakhs+ for ₹15L+ income brackets.',
        'Business and professional taxpayers under Section 44ADA or 44AD may switch out of the New Regime only once in a lifetime unless business income ceases, making advance regime modeling critical before filing ITR-3/ITR-4.'
      ]
    },
    'gstr-2b': {
      category: 'GST',
      readTime: '5 min read',
      author: 'CA Meera Krishnan, FCA',
      title: 'GSTR-2B Reconciliation Checklist to Protect Input Tax Credit',
      summary: 'Avoid DRC-01 notices and vendor mismatch penalties with a monthly 3-step ITC verification routine.',
      points: [
        'Match purchase registers against GSTR-2B every month before filing GSTR-3B on the 20th—never claim provisional ITC above GSTR-2B limits under Rule 36(4).',
        'Track Rule 37 compliance: reverse ITC if supplier invoices remain unpaid beyond 180 days from the invoice date, and re-avail credit once payment is settled.',
        'Monitor vendor GSTR-1 filing status and Aadhaar-authenticated GSTIN active status to prevent automated DRC-01C system notices.'
      ]
    },
    'pvt-vs-llp': {
      category: 'Startup Guides',
      readTime: '7 min read',
      author: 'CA Kabir Sengupta, ACA',
      title: 'Private Limited vs. LLP: Choosing the Right Entity for Fundraising',
      summary: 'Compare equity dilution, ESOP rules, ROC compliance costs, and angel investor preferences before incorporating.',
      points: [
        'Venture capital funds and angel networks overwhelmingly prefer Private Limited companies because share issuance, preference shares (CCPS), and ESOP pools operate natively under Companies Act 2013.',
        'LLPs offer lower annual compliance overhead and zero dividend distribution friction for profitable bootstrapped consultancies or family businesses.',
        'A Private Limited company is also eligible for DPIIT Startup India recognition and Section 80-IAC 3-year income tax holiday with cleaner cap-table governance.'
      ]
    },
    'roc-calendar': {
      category: 'Compliance',
      readTime: '4 min read',
      author: 'CA Arjun Nicco, FCA',
      title: 'Annual ROC Compliance Calendar: AOC-4, MGT-7 & DIR-3 KYC',
      summary: 'Every statutory MCA filing date for Private Limited companies and LLPs to avoid ₹100/day late fees.',
      points: [
        'DIR-3 KYC / KYC-Web must be completed for every DIN holder by 30th September annually to prevent DIN deactivation and ₹5,000 penalty.',
        'AOC-4 (audited financial statements) is due within 30 days of the AGM, while MGT-7 / MGT-7A (annual return) is due within 60 days of the AGM.',
        'Late filing of AOC-4 or MGT-7 attracts an unwaivable ₹100 per day additional fee per form with no upper cap—proactive scheduling eliminates compounding penalties.'
      ]
    },
    'cma-data': {
      category: 'Finance',
      readTime: '6 min read',
      author: 'CA Arjun Nicco, FCA',
      title: 'Working Capital & CMA Data: What Banks Expect in MSME Loan Audits',
      summary: 'Key financial ratios, DSCR benchmarks, and inventory turnover metrics that speed up credit approvals.',
      points: [
        'Banks evaluate Credit Monitoring Arrangement (CMA) projections across 5 years: 2 audited actuals, 1 provisional/estimated year, and 2 projected years.',
        'Maintain a Current Ratio above 1.33x and Debt Service Coverage Ratio (DSCR) above 1.50x to pass primary institutional underwriting filters.',
        'Ensure GSTR-3B turnover aligns cleanly with audited Balance Sheet revenue and monthly stock statements submitted for CC/OD limits.'
      ]
    },
    'section-44ada': {
      category: 'Income Tax',
      readTime: '5 min read',
      author: 'CA Meera Krishnan, FCA',
      title: 'Section 44ADA Presumptive Taxation for Doctors & Consultants',
      summary: 'How independent professionals with receipts up to ₹75 Lakhs can declare 50% profit and simplify compliance.',
      points: [
        'Doctors, architects, legal professionals, engineers, and technical consultants with gross receipts up to ₹75 Lakhs (where cash receipts do not exceed 5%) can opt for Section 44ADA.',
        'Declare a minimum of 50% of gross receipts as taxable professional income without maintaining complex statutory books of account under Section 44AA.',
        'Advance tax under Section 44ADA is payable in a single 100% installment on or before 15th March, reducing quarterly compliance effort.'
      ]
    },
    'dpiit-80iac': {
      category: 'Startup Guides',
      readTime: '6 min read',
      author: 'CA Kabir Sengupta, ACA',
      title: 'DPIIT Recognition & Section 80-IAC 3-Year Tax Holiday Guide',
      summary: 'Eligibility criteria, pitch-deck documentation, and Inter-Ministerial Board approval steps for eligible startups.',
      points: [
        'Private Limited companies and LLPs incorporated within the last 10 years with annual turnover under ₹100 Crore working toward innovation or scalable employment qualify for DPIIT recognition.',
        'Section 80-IAC grants a 100% tax deduction on profits for any 3 consecutive financial years out of the first 10 years, subject to Inter-Ministerial Board (IMB) certification.',
        'A concise pitch deck demonstrating product IP, differentiation, and revenue scalability significantly accelerates IMB review approval.'
      ]
    }
  };

  CAApp.pages = {
    /* ======================================================================
       1. HOME PAGE — STARTS IMMEDIATELY WITH ENQUIRY FORM
       ====================================================================== */
    home: function () {
      return `
      <!-- Opening Landing Hero: Starts Immediately with Elevated Enquiry Form -->
      <section class="hero-gradient-mesh bg-vector-grid border-b border-light-outline-variant relative overflow-hidden">
        <!-- Subtle Background Vector Rings -->
        <svg class="absolute -top-12 right-0 w-[520px] h-[520px] opacity-30 pointer-events-none select-none" viewBox="0 0 520 520" fill="none" aria-hidden="true">
          <circle cx="400" cy="120" r="220" stroke="#97F5CC" stroke-width="1.5" stroke-dasharray="6 8"/>
          <circle cx="400" cy="120" r="150" stroke="#006C4E" stroke-width="1" opacity="0.35"/>
        </svg>

        <div class="max-w-7xl mx-auto px-6 py-10 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center relative z-10">

          <!-- Right Column on Desktop (First on Mobile): Simple, High-Craft Enquiry Form -->
          <div id="consult-form" class="lg:col-span-5 order-1 lg:order-2" data-reveal="right">
            <div class="bg-light-surface-container-lowest rounded-2xl border border-light-outline-variant shadow-[0_20px_50px_-15px_rgba(0,20,40,0.12)] overflow-hidden">
              <div class="bg-light-primary text-light-on-primary px-6 py-5 flex items-center justify-between gap-4">
                <div>
                  <h2 class="font-headline text-headline-md text-light-on-primary leading-tight">
                    Book Free Consultation
                  </h2>
                  <p class="font-body text-body-sm text-light-on-primary-container mt-1">
                    Share your details for a callback within 2 business hours.
                  </p>
                </div>
                <div class="w-10 h-10 rounded-lg bg-light-primary-container text-light-secondary-container flex items-center justify-center shrink-0">
                  <span class="material-symbols-outlined text-title-lg" aria-hidden="true">edit_document</span>
                </div>
              </div>

              <form id="heroEnquiryForm" class="p-6 flex flex-col gap-4">
                <label class="flex flex-col gap-1">
                  <span class="font-body text-label-md text-light-primary">Full Name *</span>
                  <div class="relative flex items-center">
                    <span aria-hidden="true" class="material-symbols-outlined text-title-md text-light-outline absolute left-3 pointer-events-none">person</span>
                    <input id="heroName" type="text" required minlength="2" placeholder="e.g., John Doe" class="w-full pl-9 pr-3.5 py-2.5 rounded-md bg-light-surface-container-lowest border border-light-outline-variant text-body-sm text-light-on-surface placeholder:text-light-outline focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/20 focus:outline-none">
                  </div>
                </label>

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <label class="flex flex-col gap-1">
                    <span class="font-body text-label-md text-light-primary">Phone / WhatsApp *</span>
                    <div class="relative flex items-center">
                      <span aria-hidden="true" class="material-symbols-outlined text-title-md text-light-outline absolute left-3 pointer-events-none">call</span>
                      <input id="heroPhone" type="tel" required inputmode="tel" placeholder="+91 00000 00000" class="w-full pl-9 pr-3 py-2.5 rounded-md bg-light-surface-container-lowest border border-light-outline-variant text-body-sm text-light-on-surface placeholder:text-light-outline focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/20 focus:outline-none">
                    </div>
                  </label>

                  <label class="flex flex-col gap-1">
                    <span class="font-body text-label-md text-light-primary">Email *</span>
                    <div class="relative flex items-center">
                      <span aria-hidden="true" class="material-symbols-outlined text-title-md text-light-outline absolute left-3 pointer-events-none">mail</span>
                      <input id="heroEmail" type="email" required inputmode="email" placeholder="name@example.com" class="w-full pl-9 pr-3 py-2.5 rounded-md bg-light-surface-container-lowest border border-light-outline-variant text-body-sm text-light-on-surface placeholder:text-light-outline focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/20 focus:outline-none">
                    </div>
                  </label>
                </div>

                <label class="flex flex-col gap-1">
                  <span class="font-body text-label-md text-light-primary">Service Required</span>
                  <select id="heroServiceSelect" class="w-full px-3.5 py-2.5 rounded-md bg-light-surface-container-lowest border border-light-outline-variant text-body-sm text-light-on-surface focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/20 focus:outline-none">
                    <option value="Income Tax Filing">Income Tax Filing</option>
                    <option value="GST Registration & Filing">GST Registration &amp; Filing</option>
                    <option value="Company Registration">Company Registration</option>
                    <option value="ROC Compliance">ROC Compliance</option>
                    <option value="Audit & Assurance">Audit &amp; Assurance</option>
                    <option value="Accounting & Bookkeeping">Accounting &amp; Bookkeeping</option>
                    <option value="Startup Advisory (Virtual CFO)">Startup Advisory (Virtual CFO)</option>
                    <option value="Business Compliance">Business Compliance</option>
                  </select>
                </label>

                <label class="flex flex-col gap-1">
                  <span class="font-body text-label-md text-light-primary">Message <span class="text-light-on-surface-variant font-normal">(Optional)</span></span>
                  <textarea id="heroNotes" rows="2" placeholder="Briefly describe your requirement..." class="w-full px-3.5 py-2 rounded-md bg-light-surface-container-lowest border border-light-outline-variant text-body-sm text-light-on-surface placeholder:text-light-outline focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/20 focus:outline-none"></textarea>
                </label>

                <button id="heroSubmitBtn" type="submit" class="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-light-secondary text-light-on-secondary hover:bg-light-on-secondary-container transition-all duration-150 shadow-sm">
                  <span class="font-body text-label-lg">Submit Enquiry</span>
                  <span class="material-symbols-outlined text-title-md" aria-hidden="true">arrow_forward</span>
                </button>

                <div id="heroFormStatus" class="hidden p-3.5 rounded-md bg-light-secondary-container text-light-on-secondary-container text-body-sm font-semibold flex items-center gap-2" role="status">
                  <span class="material-symbols-outlined text-title-md shrink-0" aria-hidden="true">check_circle</span>
                  <span id="heroStatusSummary">Thank you! A senior Chartered Accountant will reach out within 2 business hours.</span>
                </div>
              </form>
            </div>
          </div>

          <!-- Left Column on Desktop: Clean Editorial Presentation & Key Credentials -->
          <div class="lg:col-span-7 order-2 lg:order-1 flex flex-col gap-6" data-reveal="left">
            <div class="relative inline-flex items-center gap-2 self-start px-3.5 py-1.5 rounded-full bg-light-surface-container-lowest border border-light-outline-variant shadow-sm pulse-badge">
              <span class="material-symbols-outlined text-label-lg text-light-secondary" aria-hidden="true">verified_user</span>
              <span class="font-body text-label-md text-light-primary">ICAI Registered Firm • Peer Reviewed • Est. 2008</span>
            </div>

            <h1 class="font-headline text-display-lg-mobile lg:text-display-lg text-light-primary text-balance">
              Your Trusted Partner for Tax, Compliance &amp;
              <span class="relative inline-block text-light-secondary">
                Business Growth
                <svg class="absolute -bottom-1.5 left-0 w-full h-2.5 pointer-events-none" viewBox="0 0 260 12" fill="none" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M2 9 C68 2, 190 2, 258 8" stroke="#97F5CC" stroke-width="4" stroke-linecap="round"/>
                </svg>
              </span>
            </h1>

            <p class="font-body text-body-lg text-light-on-surface-variant max-w-xl text-pretty">
              Helping Indian startups, SMEs, and professionals stay 100% compliant, legally save taxes, and scale with partner-led financial clarity.
            </p>

            <!-- 3 Clean Executive Pillars -->
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-1">
              <div class="bg-light-surface-container-lowest rounded-lg p-4 border border-light-outline-variant flex flex-col gap-1">
                <span class="material-symbols-outlined text-headline-sm text-light-secondary" aria-hidden="true">workspace_premium</span>
                <span class="font-headline text-title-lg text-light-primary">FCA Partner Led</span>
                <span class="font-body text-body-sm text-light-on-surface-variant">Senior CA review on every filing</span>
              </div>
              <div class="bg-light-surface-container-lowest rounded-lg p-4 border border-light-outline-variant flex flex-col gap-1">
                <span class="material-symbols-outlined text-headline-sm text-light-secondary" aria-hidden="true">receipt_long</span>
                <span class="font-headline text-title-lg text-light-primary">Transparent Fees</span>
                <span class="font-body text-body-sm text-light-on-surface-variant">Clear scope &amp; fixed-fee quotes</span>
              </div>
              <div class="bg-light-surface-container-lowest rounded-lg p-4 border border-light-outline-variant flex flex-col gap-1">
                <span class="material-symbols-outlined text-headline-sm text-light-secondary" aria-hidden="true">cloud_done</span>
                <span class="font-headline text-title-lg text-light-primary">100% Online</span>
                <span class="font-body text-body-sm text-light-on-surface-variant">Seamless pan-India workflow</span>
              </div>
            </div>

            <!-- Action Buttons -->
            <div class="flex flex-wrap items-center gap-3 pt-1">
              <a href="tel:+910000000000" class="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-all duration-150 shadow-sm hover:-translate-y-0.5">
                <span class="material-symbols-outlined text-title-md" aria-hidden="true">call</span>
                <span class="font-body text-label-lg tabular-nums">Call +91 00000 00000</span>
              </a>
              <a href="https://wa.me/910000000000" target="_blank" rel="noopener noreferrer" class="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-light-secondary-container text-light-on-secondary-container border border-light-secondary/30 hover:bg-light-secondary hover:text-light-on-secondary transition-all duration-150 hover:-translate-y-0.5">
                <span class="material-symbols-outlined text-title-md" aria-hidden="true">chat</span>
                <span class="font-body text-label-lg">WhatsApp Desk</span>
              </a>
              <button type="button" data-route="calculator" class="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-light-surface-container-lowest text-light-primary border border-light-outline-variant hover:border-light-primary transition-all duration-150 hover:-translate-y-0.5">
                <span class="material-symbols-outlined text-title-md text-light-secondary" aria-hidden="true">calculate</span>
                <span class="font-body text-label-lg">Tax Calculators</span>
              </button>
            </div>

            <!-- Client Rating & Office Presence -->
            <div class="flex flex-wrap items-center gap-4 pt-2 border-t border-light-outline-variant text-body-sm text-light-on-surface-variant">
              <div class="inline-flex items-center gap-1.5">
                <span class="material-symbols-outlined text-title-md text-light-secondary" style="font-variation-settings: 'FILL' 1;" aria-hidden="true">star</span>
                <span class="font-semibold text-light-primary tabular-nums">4.9 / 5.0</span>
                <span>(320+ Reviews)</span>
              </div>
              <span class="hidden sm:inline text-light-outline-variant">•</span>
              <div class="inline-flex items-center gap-1.5">
                <span class="material-symbols-outlined text-title-md text-light-secondary" aria-hidden="true">location_on</span>
                <span>Mumbai (Nariman Point) &amp; Bengaluru (Indiranagar)</span>
              </div>
            </div>
          </div>

        </div>
      </section>

      <!-- Trust Indicators -->
      <section aria-label="Firm track record" class="bg-light-surface py-12 border-b border-light-outline-variant">
        <div class="max-w-7xl mx-auto px-6 grid grid-cols-2 lg:grid-cols-4 gap-6">
          <div data-reveal class="card-interactive-lift bg-light-surface-container-lowest rounded-md p-6 border border-light-outline-variant flex flex-col gap-1">
            <div class="flex items-center justify-between">
              <span data-count-to="18" data-count-suffix="+" class="font-headline text-display-md-mobile lg:text-display-md text-light-primary tabular-nums">18+</span>
              <span class="material-symbols-outlined text-headline-sm text-light-secondary" aria-hidden="true">history_edu</span>
            </div>
            <span class="font-body text-title-md text-light-on-surface">Years of Experience</span>
            <span class="font-body text-body-sm text-light-on-surface-variant">Serving Indian &amp; global entities</span>
          </div>

          <div data-reveal style="--reveal-delay: 80ms" class="card-interactive-lift bg-light-surface-container-lowest rounded-md p-6 border border-light-outline-variant flex flex-col gap-1">
            <div class="flex items-center justify-between">
              <span data-count-to="2400" data-count-suffix="+" class="font-headline text-display-md-mobile lg:text-display-md text-light-primary tabular-nums">2,400+</span>
              <span class="material-symbols-outlined text-headline-sm text-light-secondary" aria-hidden="true">apartment</span>
            </div>
            <span class="font-body text-title-md text-light-on-surface">Businesses Served</span>
            <span class="font-body text-body-sm text-light-on-surface-variant">Startups, SMEs &amp; enterprises</span>
          </div>

          <div data-reveal style="--reveal-delay: 160ms" class="card-interactive-lift bg-light-surface-container-lowest rounded-md p-6 border border-light-outline-variant flex flex-col gap-1">
            <div class="flex items-center justify-between">
              <span data-count-to="14500" data-count-suffix="+" class="font-headline text-display-md-mobile lg:text-display-md text-light-primary tabular-nums">14,500+</span>
              <span class="material-symbols-outlined text-headline-sm text-light-secondary" aria-hidden="true">task_alt</span>
            </div>
            <span class="font-body text-title-md text-light-on-surface">Tax Returns Filed</span>
            <span class="font-body text-body-sm text-light-on-surface-variant">99.8% on-time filing accuracy</span>
          </div>

          <div data-reveal style="--reveal-delay: 240ms" class="card-interactive-lift bg-light-surface-container-lowest rounded-md p-6 border border-light-outline-variant flex flex-col gap-1">
            <div class="flex items-center justify-between">
              <span data-count-to="680" data-count-suffix="+" class="font-headline text-display-md-mobile lg:text-display-md text-light-secondary tabular-nums">680+</span>
              <span class="material-symbols-outlined text-headline-sm text-light-secondary" aria-hidden="true">receipt_long</span>
            </div>
            <span class="font-body text-title-md text-light-on-surface">GST Clients Managed</span>
            <span class="font-body text-body-sm text-light-on-surface-variant">Monthly reconciliation &amp; audit</span>
          </div>
        </div>
      </section>

      <!-- Services Section -->
      <section id="services" class="bg-light-surface py-16 lg:py-24">
        <div class="max-w-7xl mx-auto px-6 flex flex-col gap-12">
          <div class="flex flex-col md:flex-row md:items-end justify-between gap-6" data-reveal>
            <div class="max-w-2xl flex flex-col gap-3">
              <h2 class="font-headline text-headline-lg text-light-primary text-balance">
                Comprehensive Chartered Accountancy Services
              </h2>
              <p class="font-body text-body-md text-light-on-surface-variant text-pretty">
                Structured tax, regulatory, and financial advisory built for founders, growing SMEs, and individual taxpayers.
              </p>
            </div>
            <button type="button" data-route="services" class="inline-flex items-center gap-2 text-light-primary hover:text-light-secondary transition-colors duration-150 shrink-0 font-semibold">
              <span class="font-body text-label-lg">Explore Full Service Catalog</span>
              <span class="material-symbols-outlined text-title-md" aria-hidden="true">arrow_forward</span>
            </button>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            ${CAApp.servicesList
              .map(
                (s, idx) => `
              <article data-reveal style="--reveal-delay: ${(idx % 4) * 70}ms" class="card-interactive-lift h-full bg-light-surface-container-lowest rounded-md p-6 border border-light-outline-variant flex flex-col justify-between gap-5 relative overflow-hidden">
                <div class="flex flex-col gap-3">
                  <header class="flex flex-col gap-3">
                    <div class="flex items-center justify-between gap-2">
                      <div class="w-10 h-10 rounded bg-light-surface-container-low text-light-primary flex items-center justify-center shrink-0">
                        <span class="material-symbols-outlined text-headline-sm" aria-hidden="true">${s.icon}</span>
                      </div>
                      <span class="font-body text-label-md text-light-secondary">${s.badge}</span>
                    </div>
                    <h3 class="font-body text-title-md text-light-primary">${s.title}</h3>
                  </header>
                  <p class="font-body text-body-sm text-light-on-surface-variant text-pretty">${s.shortDesc}</p>
                </div>
                <footer class="pt-4 border-t border-light-outline-variant">
                  <button type="button" data-route="${s.slug}" class="inline-flex items-center gap-1.5 text-light-primary hover:text-light-secondary transition-colors duration-150 font-semibold">
                    <span class="font-body text-label-lg">View Details &amp; Enquire</span>
                    <span class="material-symbols-outlined text-title-md" aria-hidden="true">arrow_forward</span>
                  </button>
                </footer>
              </article>
            `
              )
              .join('')}
          </div>
        </div>
      </section>

      <!-- Why Choose Us -->
      <section id="why-us" class="bg-light-primary bg-vector-grid-dark text-light-on-primary py-16 lg:py-24">
        <div class="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div class="lg:col-span-5 flex flex-col gap-5" data-reveal="left">
            <h2 class="font-headline text-headline-lg text-light-on-primary text-balance">
              Why Businesses Trust Nicco &amp; Associates
            </h2>
            <p class="font-body text-body-md text-light-on-primary-container text-pretty">
              We combine Big-4 regulatory rigor with the responsiveness and transparent pricing modern businesses expect.
            </p>
            <div class="flex flex-wrap gap-3 pt-2">
              <button type="button" data-route="about" class="inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-light-secondary text-light-on-secondary hover:bg-light-on-secondary-container transition-colors duration-150">
                <span class="font-body text-label-lg">Meet Our Partners</span>
                <span class="material-symbols-outlined text-title-md" aria-hidden="true">arrow_forward</span>
              </button>
            </div>
          </div>

          <div class="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6" data-reveal="right">
            <div class="bg-light-primary-container rounded-md p-6 border border-light-outline flex flex-col gap-2">
              <span class="material-symbols-outlined text-headline-sm text-light-secondary-container" aria-hidden="true">workspace_premium</span>
              <h3 class="font-body text-title-lg text-light-on-primary">Expert Guidance</h3>
              <p class="font-body text-body-sm text-light-on-primary-container text-balance">Senior Chartered Accountants review every tax position, audit schedule, and filing.</p>
            </div>
            <div class="bg-light-primary-container rounded-md p-6 border border-light-outline flex flex-col gap-2">
              <span class="material-symbols-outlined text-headline-sm text-light-secondary-container" aria-hidden="true">bolt</span>
              <h3 class="font-body text-title-lg text-light-on-primary">Fast Response Time</h3>
              <p class="font-body text-body-sm text-light-on-primary-container text-balance">Dedicated advisor response within 2 hours on WhatsApp, phone, and email.</p>
            </div>
            <div class="bg-light-primary-container rounded-md p-6 border border-light-outline flex flex-col gap-2">
              <span class="material-symbols-outlined text-headline-sm text-light-secondary-container" aria-hidden="true">payments</span>
              <h3 class="font-body text-title-lg text-light-on-primary">Transparent Pricing</h3>
              <p class="font-body text-body-sm text-light-on-primary-container text-balance">Clear fixed-fee engagement letters upfront with zero hidden retainers.</p>
            </div>
            <div class="bg-light-primary-container rounded-md p-6 border border-light-outline flex flex-col gap-2">
              <span class="material-symbols-outlined text-headline-sm text-light-secondary-container" aria-hidden="true">support_agent</span>
              <h3 class="font-body text-title-lg text-light-on-primary">Personalized Support</h3>
              <p class="font-body text-body-sm text-light-on-primary-container text-balance">Tailored tax-saving roadmaps aligned with your industry and growth stage.</p>
            </div>
            <div class="sm:col-span-2 bg-light-primary-container rounded-md p-6 border border-light-outline flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div class="flex flex-col gap-1">
                <div class="flex items-center gap-2">
                  <span class="material-symbols-outlined text-headline-sm text-light-secondary-container" aria-hidden="true">verified</span>
                  <h3 class="font-body text-title-lg text-light-on-primary">End-to-End Compliance</h3>
                </div>
                <p class="font-body text-body-sm text-light-on-primary-container">One accountable partner from incorporation and GST to statutory audit, TDS, and annual ROC filings.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Industries We Serve -->
      <section class="bg-light-surface-container-lowest py-16 lg:py-24 border-b border-light-outline-variant">
        <div class="max-w-7xl mx-auto px-6 flex flex-col gap-10">
          <div class="max-w-2xl flex flex-col gap-3" data-reveal>
            <h2 class="font-headline text-headline-lg text-light-primary text-balance">Industries We Serve</h2>
            <p class="font-body text-body-md text-light-on-surface-variant">Sector-specific tax and compliance workflows built around how your business operates.</p>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
            ${[
              ['Startups', 'rocket_launch', 'Incorporation, ESOPs, DPIIT, and investor MIS.'],
              ['E-Commerce Sellers', 'shopping_cart', 'Marketplace TCS, multi-state GST, and reconciliation.'],
              ['Doctors', 'medical_services', 'Section 44ADA presumptive tax and clinic payroll.'],
              ['Manufacturers', 'precision_manufacturing', 'Inventory audits, e-way bills, and CMA data.'],
              ['Retail Businesses', 'storefront', 'POS GST billing, vendor TDS, and branch books.'],
              ['Consultants', 'work', 'LUT export of services and advance tax planning.'],
              ['CA Firms', 'handshake', 'Peer audit support and specialized GST litigation.']
            ]
              .map(
                ([sector, icon, desc], idx) => `
              <button type="button" data-enquire-service="Business Compliance" data-reveal style="--reveal-delay: ${(idx % 4) * 60}ms" class="card-interactive-lift text-left group bg-light-surface rounded-md p-5 border border-light-outline-variant flex flex-col gap-2">
                <header class="flex items-center justify-between gap-2 w-full">
                  <h3 class="font-body text-title-md text-light-primary group-hover:text-light-secondary transition-colors duration-150">${sector}</h3>
                  <span class="material-symbols-outlined text-title-md text-light-outline group-hover:text-light-secondary" aria-hidden="true">${icon}</span>
                </header>
                <p class="font-body text-body-sm text-light-on-surface-variant text-pretty">${desc}</p>
              </button>
            `
              )
              .join('')}

            <div data-reveal style="--reveal-delay: 180ms" class="bg-light-secondary-container rounded-md p-5 border border-light-outline-variant flex flex-col justify-between gap-3">
              <div>
                <h3 class="font-body text-title-md text-light-on-secondary-container">Other Sector?</h3>
                <p class="font-body text-body-sm text-light-on-secondary-container">Speak with an industry specialist.</p>
              </div>
              <a href="#consult-form" class="inline-flex items-center gap-1.5 text-light-on-secondary-container font-semibold hover:underline">
                <span class="font-body text-label-lg">Book Free Call</span>
                <span class="material-symbols-outlined text-title-md" aria-hidden="true">arrow_forward</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <!-- Process Section -->
      <section class="bg-light-surface-container-low py-16 lg:py-24">
        <div class="max-w-7xl mx-auto px-6 flex flex-col gap-12">
          <div class="max-w-2xl flex flex-col gap-3" data-reveal>
            <h2 class="font-headline text-headline-lg text-light-primary">How We Work With You</h2>
            <p class="font-body text-body-md text-light-on-surface-variant">A predictable four-step engagement process designed to save founder and finance team bandwidth.</p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
            ${[
              ['STEP 1', 'calendar_month', 'Book Consultation', 'Choose a 20-minute slot online, by phone, or via WhatsApp with a senior CA advisor.', 'text-light-primary'],
              ['STEP 2', 'forum', 'Discuss Requirements', 'We assess your tax structure, compliance gaps, and provide a fixed-fee timeline.', 'text-light-primary'],
              ['STEP 3', 'upload_file', 'Submit Documents', 'Share KYC, bank statements, or GST data securely using our guided checklist.', 'text-light-primary'],
              ['STEP 4', 'task_alt', 'Service Completion', 'Receive filed acknowledgments, certificates, and ongoing compliance reminders on time.', 'text-light-secondary']
            ]
              .map(
                ([step, icon, title, desc, iconColor], idx) => `
              <div data-reveal style="--reveal-delay: ${idx * 80}ms" class="card-interactive-lift bg-light-surface-container-lowest rounded-md p-6 border border-light-outline-variant flex flex-col gap-3">
                <div class="flex items-center justify-between">
                  <span class="font-mono text-label-md text-light-secondary">${step}</span>
                  <span class="material-symbols-outlined text-headline-sm ${iconColor}" aria-hidden="true">${icon}</span>
                </div>
                <h3 class="font-body text-title-lg text-light-primary">${title}</h3>
                <p class="font-body text-body-sm text-light-on-surface-variant">${desc}</p>
              </div>
            `
              )
              .join('')}
          </div>
        </div>
      </section>

      <!-- Testimonials Section -->
      <section class="bg-light-surface py-16 lg:py-24 border-b border-light-outline-variant">
        <div class="max-w-7xl mx-auto px-6 flex flex-col gap-10">
          <div class="flex flex-col md:flex-row md:items-end justify-between gap-4" data-reveal>
            <div class="max-w-2xl flex flex-col gap-3">
              <h2 class="font-headline text-headline-lg text-light-primary">Client Reviews &amp; Outcomes</h2>
              <p class="font-body text-body-md text-light-on-surface-variant">Long-term partnerships built on accuracy, proactive tax planning, and dependable timelines.</p>
            </div>
            <div class="inline-flex items-center gap-2 px-4 py-2 rounded bg-light-surface-container-lowest border border-light-outline-variant self-start">
              <span class="material-symbols-outlined text-title-md text-light-secondary" style="font-variation-settings: 'FILL' 1;" aria-hidden="true">star</span>
              <span class="font-body text-label-lg text-light-primary tabular-nums">4.9 / 5.0</span>
              <span class="font-body text-body-sm text-light-on-surface-variant">(320+ Google Reviews)</span>
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            ${[
              ['"Nicco & Associates handled our Private Limited incorporation, DPIIT startup recognition, and monthly GST filings with zero friction during our seed round."', 'Rohan Deshmukh', 'Founder, FinStack Technologies Pvt. Ltd.'],
              ['"Their team resolved a two-year GST ITC mismatch for our manufacturing unit and streamlined our statutory audit well ahead of the MCA deadline."', 'Ananya Kulkarni', 'Director, Precision Auto Components'],
              ['"As a multi-specialty clinic, having one dedicated CA partner for Section 44ADA tax planning, TDS, and staff payroll gives me complete peace of mind."', 'Dr. Vikram Nair', 'Managing Partner, Nair Orthopaedic Care']
            ]
              .map(
                ([quote, author, role], idx) => `
              <article data-reveal style="--reveal-delay: ${idx * 80}ms" class="card-interactive-lift h-full bg-light-surface-container-lowest rounded-md p-6 border border-light-outline-variant flex flex-col justify-between gap-5">
                <div class="flex flex-col gap-3">
                  <div class="flex items-center gap-1 text-light-secondary" aria-label="5 out of 5 stars">
                    ${'<span class="material-symbols-outlined text-title-md" style="font-variation-settings: \'FILL\' 1;" aria-hidden="true">star</span>'.repeat(5)}
                  </div>
                  <p class="font-body text-body-md text-light-on-surface">${quote}</p>
                </div>
                <header class="pt-4 border-t border-light-outline-variant">
                  <h3 class="font-body text-title-md text-light-primary">${author}</h3>
                  <p class="font-body text-body-sm text-light-on-surface-variant">${role}</p>
                </header>
              </article>
            `
              )
              .join('')}
          </div>
        </div>
      </section>

      <!-- FAQ Section -->
      <section id="faq" class="bg-light-surface py-16 lg:py-24">
        <div class="max-w-4xl mx-auto px-6 flex flex-col gap-10">
          <div class="text-center flex flex-col gap-3" data-reveal>
            <h2 class="font-headline text-headline-lg text-light-primary">Frequently Asked Questions</h2>
            <p class="font-body text-body-md text-light-on-surface-variant">Clear answers on consultations, fixed-fee engagements, and compliance timelines.</p>
          </div>

          <div class="flex flex-col gap-3" data-reveal>
            <details name="faq-group" open class="group bg-light-surface-container-lowest rounded-md border border-light-outline-variant">
              <summary class="flex items-center justify-between gap-4 p-5 cursor-pointer list-none select-none hover:bg-light-surface-container-low rounded-md transition-colors duration-150">
                <span class="font-body text-title-md text-light-primary">Is the initial 20-minute consultation really free?</span>
                <span class="material-symbols-outlined text-title-lg text-light-primary transition-transform duration-200 group-open:rotate-180" aria-hidden="true">expand_more</span>
              </summary>
              <div class="px-5 pb-5 pt-1 text-light-on-surface-variant">
                <p class="font-body text-body-md">Yes. You speak directly with a qualified Chartered Accountant to review your tax or compliance requirements and receive a clear fixed-fee quote before any engagement begins.</p>
              </div>
            </details>

            <details name="faq-group" class="group bg-light-surface-container-lowest rounded-md border border-light-outline-variant">
              <summary class="flex items-center justify-between gap-4 p-5 cursor-pointer list-none select-none hover:bg-light-surface-container-low rounded-md transition-colors duration-150">
                <span class="font-body text-title-md text-light-primary">How long does Private Limited company registration take?</span>
                <span class="material-symbols-outlined text-title-lg text-light-primary transition-transform duration-200 group-open:rotate-180" aria-hidden="true">expand_more</span>
              </summary>
              <div class="px-5 pb-5 pt-1 text-light-on-surface-variant">
                <p class="font-body text-body-md">Typically 7–10 working days from document verification, including DSC issuance, DIN allotment, PAN/TAN, and MCA Certificate of Incorporation.</p>
              </div>
            </details>

            <details name="faq-group" class="group bg-light-surface-container-lowest rounded-md border border-light-outline-variant">
              <summary class="flex items-center justify-between gap-4 p-5 cursor-pointer list-none select-none hover:bg-light-surface-container-low rounded-md transition-colors duration-150">
                <span class="font-body text-title-md text-light-primary">Can we share documents online without visiting your office?</span>
                <span class="material-symbols-outlined text-title-lg text-light-primary transition-transform duration-200 group-open:rotate-180" aria-hidden="true">expand_more</span>
              </summary>
              <div class="px-5 pb-5 pt-1 text-light-on-surface-variant">
                <p class="font-body text-body-md">Yes, 100% of our tax, GST, and ROC workflows operate remotely via structured document checklists, WhatsApp, and scheduled video reviews across India.</p>
              </div>
            </details>

            <details name="faq-group" class="group bg-light-surface-container-lowest rounded-md border border-light-outline-variant">
              <summary class="flex items-center justify-between gap-4 p-5 cursor-pointer list-none select-none hover:bg-light-surface-container-low rounded-md transition-colors duration-150">
                <span class="font-body text-title-md text-light-primary">Do you handle pending Income Tax or GST notices?</span>
                <span class="material-symbols-outlined text-title-lg text-light-primary transition-transform duration-200 group-open:rotate-180" aria-hidden="true">expand_more</span>
              </summary>
              <div class="px-5 pb-5 pt-1 text-light-on-surface-variant">
                <p class="font-body text-body-md">Yes. Our tax litigation team drafts formal responses for Section 143(1)/148 notices, GST DRC-01 intimations, and represents clients before appellate authorities.</p>
              </div>
            </details>
          </div>
        </div>
      </section>
      `;
    },

    /* ======================================================================
       2. SERVICES PAGE
       ====================================================================== */
    services: function () {
      return `
      <!-- Services Hero Header -->
      <section class="bg-light-surface-container-lowest bg-vector-grid border-b border-light-outline-variant">
        <div class="max-w-7xl mx-auto px-6 py-14 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div class="lg:col-span-8 flex flex-col gap-5" data-reveal="left">
            <div class="inline-flex items-center gap-2 self-start px-3 py-1.5 rounded-full bg-light-surface-container-low border border-light-outline-variant">
              <span class="material-symbols-outlined text-label-lg text-light-secondary" aria-hidden="true">verified</span>
              <span class="font-body text-label-md text-light-primary">Fixed-Fee Engagements • Dedicated CA Lead</span>
            </div>
            <h1 class="font-headline text-display-md-mobile lg:text-display-md text-light-primary text-balance">
              Tax, Compliance &amp; Advisory Services Built for Clarity
            </h1>
            <p class="font-body text-body-lg text-light-on-surface-variant max-w-2xl text-pretty">
              Every service includes clear deliverables, guaranteed turnaround timelines, and direct access to a qualified Chartered Accountant.
            </p>
          </div>
          <div class="lg:col-span-4 flex flex-col items-start lg:items-end gap-4" data-reveal="right">
            ${CAApp.svg.subpageVector('services')}
          </div>
        </div>
      </section>

      <!-- Services Catalog with Category Filter -->
      <section id="services-catalog" class="bg-light-surface py-14 lg:py-20">
        <div class="max-w-7xl mx-auto px-6 flex flex-col gap-10">
          <div class="flex flex-wrap items-center justify-between gap-4 border-b border-light-outline-variant pb-4">
            <div class="flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter services by practice area">
              <button type="button" data-filter="all" class="filter-tab px-4 py-2 rounded bg-light-primary text-light-on-primary transition-colors duration-150 font-body text-label-lg">All Services (8)</button>
              <button type="button" data-filter="tax" class="filter-tab px-4 py-2 rounded bg-light-surface-container-lowest text-light-on-surface-variant border border-light-outline-variant hover:text-light-primary transition-colors duration-150 font-body text-label-lg">Tax &amp; GST</button>
              <button type="button" data-filter="incorporation" class="filter-tab px-4 py-2 rounded bg-light-surface-container-lowest text-light-on-surface-variant border border-light-outline-variant hover:text-light-primary transition-colors duration-150 font-body text-label-lg">Incorporation &amp; ROC</button>
              <button type="button" data-filter="advisory" class="filter-tab px-4 py-2 rounded bg-light-surface-container-lowest text-light-on-surface-variant border border-light-outline-variant hover:text-light-primary transition-colors duration-150 font-body text-label-lg">Audit &amp; Advisory</button>
            </div>
            <span id="serviceCount" class="font-body text-body-sm text-light-on-surface-variant">Showing 8 practice areas</span>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
            ${CAApp.servicesList
              .map(
                (s, idx) => `
              <article data-category="${s.category}" data-reveal style="--reveal-delay: ${(idx % 2) * 80}ms" class="service-card card-interactive-lift h-full bg-light-surface-container-lowest rounded-md p-6 lg:p-8 border border-light-outline-variant flex flex-col justify-between gap-6">
                <div class="flex flex-col gap-5">
                  <header class="flex items-start justify-between gap-4">
                    <div class="flex items-center gap-3.5">
                      <div class="w-11 h-11 rounded bg-light-surface-container-low text-light-primary flex items-center justify-center shrink-0">
                        <span class="material-symbols-outlined text-headline-sm" aria-hidden="true">${s.icon}</span>
                      </div>
                      <div>
                        <button type="button" data-route="${s.slug}" class="text-left hover:text-light-secondary transition-colors">
                          <h2 class="font-headline text-headline-sm text-light-primary">${s.title}</h2>
                        </button>
                        <p class="font-body text-body-sm text-light-on-surface-variant">${s.subtitle}</p>
                      </div>
                    </div>
                    <div class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container shrink-0">
                      <span class="material-symbols-outlined text-label-md" aria-hidden="true">schedule</span>
                      <span class="font-body text-label-md">${s.badge}</span>
                    </div>
                  </header>

                  <p class="font-body text-body-md text-light-on-surface-variant text-pretty">${s.overview}</p>

                  <div class="flex flex-col gap-2.5 pt-2">
                    <span class="font-body text-label-md text-light-primary">Key Benefits</span>
                    <ul class="flex flex-col gap-2">
                      ${s.benefits
                        .slice(0, 3)
                        .map(
                          (b) => `
                        <li class="flex items-start gap-2.5">
                          <span class="material-symbols-outlined text-title-md text-light-secondary shrink-0" aria-hidden="true">check_circle</span>
                          <span class="font-body text-body-sm text-light-on-surface">${b}</span>
                        </li>
                      `
                        )
                        .join('')}
                    </ul>
                  </div>
                </div>

                <footer class="pt-5 border-t border-light-outline-variant flex items-center justify-between gap-4">
                  <div>
                    <span class="font-body text-label-sm text-light-on-surface-variant block">Turnaround Timeline</span>
                    <span class="font-body text-title-md text-light-primary">${s.timeline}</span>
                  </div>
                  <button type="button" data-route="${s.slug}" class="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors duration-150 shrink-0">
                    <span class="font-body text-label-lg">${s.ctaLabel}</span>
                    <span class="material-symbols-outlined text-title-md" aria-hidden="true">arrow_forward</span>
                  </button>
                </footer>
              </article>
            `
              )
              .join('')}
          </div>
        </div>
      </section>

      <!-- Transparent Engagement Guarantees -->
      <section class="bg-light-surface-container-low py-16 border-t border-light-outline-variant">
        <div class="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div data-reveal class="card-interactive-lift bg-light-surface-container-lowest rounded-md p-6 border border-light-outline-variant flex flex-col gap-2">
            <span class="material-symbols-outlined text-headline-sm text-light-secondary" aria-hidden="true">receipt</span>
            <h3 class="font-body text-title-lg text-light-primary">Upfront Fixed Quotes</h3>
            <p class="font-body text-body-sm text-light-on-surface-variant">Every engagement begins with a written scope and fixed fee—no surprise hourly billing.</p>
          </div>
          <div data-reveal style="--reveal-delay: 80ms" class="card-interactive-lift bg-light-surface-container-lowest rounded-md p-6 border border-light-outline-variant flex flex-col gap-2">
            <span class="material-symbols-outlined text-headline-sm text-light-secondary" aria-hidden="true">lock</span>
            <h3 class="font-body text-title-lg text-light-primary">100% Online &amp; Confidential</h3>
            <p class="font-body text-body-sm text-light-on-surface-variant">Share documents remotely under strict ICAI client confidentiality standards.</p>
          </div>
          <div data-reveal style="--reveal-delay: 160ms" class="card-interactive-lift bg-light-surface-container-lowest rounded-md p-6 border border-light-outline-variant flex flex-col gap-2">
            <span class="material-symbols-outlined text-headline-sm text-light-secondary" aria-hidden="true">support_agent</span>
            <h3 class="font-body text-title-lg text-light-primary">2-Hour Advisor SLA</h3>
            <p class="font-body text-body-sm text-light-on-surface-variant">Direct WhatsApp and phone access to your assigned Chartered Accountant.</p>
          </div>
        </div>
      </section>
      `;
    },

    /* ======================================================================
       3. ABOUT US PAGE
       ====================================================================== */
    about: function () {
      const partners = [
        {
          name: 'CA Arjun Nicco',
          initials: 'AN',
          cred: 'FCA, DISA',
          role: 'Managing Partner • Direct Tax & M&A',
          bio: '18+ years advising manufacturing groups and growth-stage companies on corporate tax structuring, international taxation, and appellate representation.',
          img: 'https://lh3.googleusercontent.com/aida/ALJJyrBzOumorMEYAkgYkh5H-VoI0q2fHq_XnWNbBmlR8d-r3cqWg_V0599WIBUksQR-39wZCEUq4BhBfxqiEFCzYdHR6lZA3m_WPiCJj8jQ4az5GJONt-e7n_FI8Gi4lKrFq4osmySXMgu76X-s0wP_8-BXN8SWYdkVnxxwExruDUKUyUPXEl04MojfC7-aNxFIiDAlwfYCF2EhYISqnOhDCdhS6neeSpkIsM0CZADhc1WBrRpdqt1kmK0'
        },
        {
          name: 'CA Meera Krishnan',
          initials: 'MK',
          cred: 'FCA, FAFD',
          role: 'Senior Partner • GST & Statutory Audit',
          bio: 'Leads indirect tax, multi-state GST audits, and Ind-AS statutory assurance for e-commerce sellers, healthcare clinics, and mid-market enterprises.',
          img: 'https://lh3.googleusercontent.com/aida/ALJJyrDSkQY2_AMGcltZqJbNX_xNppZ6QfNzljEmNEUmQ7pvHRpJ5Mkl_L8rWBD2AbASKTWZU0r8JlRZTA26xn8dFEfIW1oIkGQQmDNJUAUPF2oONdBWbPQ6zthxlrZS6--6NkYlyuMhkkO-JVXlDEjZvzyCHm4SJVIt6iMQRu1AdwH4ifslMbXqV4ym0JOV9CpWXMWp0m0o_ePuVsOHAiPNV4Ca5OG0aiBVLdf-dlb_o6EnQSOLZ8PMQxOP'
        },
        {
          name: 'CA Kabir Sengupta',
          initials: 'KS',
          cred: 'ACA, RV (IBBI)',
          role: 'Partner • Startup Advisory & Virtual CFO',
          bio: 'IBBI Registered Valuer specializing in startup incorporations, DPIIT 80-IAC exemptions, FEMA/FC-GPR filings, and investor financial due diligence.',
          img: 'https://lh3.googleusercontent.com/aida/ALJJyrDXZMN_E4O8APtLDiX41MYC4IGp9hFvAg4PoV4NZgX7u3rvxpA9tavJzBZHtsaS-l1uLJkQ1JqWRD3VB3bCeAo0xanxYQaURihoTfSnm_PIZjVw-uO5RbSvuoaXFoxcJJSRmrkfhK5Cd23wwokvXSTPDKPx8Rqet6ZI_ZYgbepd0q__OO6PKCVAriUNM9ecc3819XS1zU_Phz2i5qDOX33H_S9zzq5ymzaDt6bn0h4yU6SwXvRKtLQ1'
        }
      ];

      return `
      <!-- Firm Introduction -->
      <section class="bg-light-surface-container-lowest bg-vector-grid border-b border-light-outline-variant">
        <div class="max-w-7xl mx-auto px-6 py-16 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div class="lg:col-span-7 flex flex-col gap-5" data-reveal="left">
            <div class="inline-flex items-center gap-2 self-start px-3 py-1.5 rounded-full bg-light-surface-container-low border border-light-outline-variant">
              <span class="material-symbols-outlined text-label-lg text-light-secondary" aria-hidden="true">verified_user</span>
              <span class="font-body text-label-md text-light-primary">Established 2008 • ICAI Firm Reg. No. 124890W</span>
            </div>
            <h1 class="font-headline text-display-md-mobile lg:text-display-md text-light-primary text-balance">
              18+ Years of Fiduciary Integrity, Tax Precision &amp; Growth Advisory
            </h1>
            <p class="font-body text-body-lg text-light-on-surface-variant text-pretty">
              Founded in 2008 by Senior Partner CA Arjun Nicco, Nicco &amp; Associates is a peer-reviewed Chartered Accountancy firm operating from Nariman Point, Mumbai and Indiranagar, Bengaluru. We serve over 2,400 startups, SMEs, manufacturers, medical practices, and individual taxpayers across India.
            </p>
          </div>

          <div class="lg:col-span-5 flex flex-col gap-5" data-reveal="right">
            <div class="flex justify-center lg:justify-end">
              ${CAApp.svg.subpageVector('about')}
            </div>
            <div class="grid grid-cols-2 gap-4">
              <div class="bg-light-surface rounded-md p-5 border border-light-outline-variant flex flex-col gap-1">
                <span class="font-headline text-headline-lg text-light-primary tabular-nums">18+</span>
                <span class="text-body-sm text-light-on-surface-variant">Years in Practice</span>
              </div>
              <div class="bg-light-surface rounded-md p-5 border border-light-outline-variant flex flex-col gap-1">
                <span class="font-headline text-headline-lg text-light-primary tabular-nums">35+</span>
                <span class="text-body-sm text-light-on-surface-variant">CAs &amp; Specialists</span>
              </div>
              <div class="bg-light-surface rounded-md p-5 border border-light-outline-variant flex flex-col gap-1">
                <span class="font-headline text-headline-lg text-light-secondary tabular-nums">99.8%</span>
                <span class="text-body-sm text-light-on-surface-variant">On-Time Filing Rate</span>
              </div>
              <div class="bg-light-surface rounded-md p-5 border border-light-outline-variant flex flex-col gap-1">
                <span class="font-headline text-headline-lg text-light-primary tabular-nums">2 Cities</span>
                <span class="text-body-sm text-light-on-surface-variant">Mumbai &amp; Bengaluru</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Mission & Vision -->
      <section class="bg-light-surface py-16 border-b border-light-outline-variant">
        <div class="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          <article data-reveal class="card-interactive-lift bg-light-surface-container-lowest rounded-md p-8 border border-light-outline-variant flex flex-col gap-4">
            <div class="w-11 h-11 rounded bg-light-primary text-light-on-primary flex items-center justify-center">
              <span class="material-symbols-outlined text-headline-sm" aria-hidden="true">flag</span>
            </div>
            <h2 class="font-headline text-headline-md text-light-primary">Our Mission</h2>
            <p class="font-body text-body-md text-light-on-surface-variant text-pretty">
              To eliminate compliance anxiety for Indian businesses and taxpayers by delivering proactive tax strategy, transparent fixed-fee pricing, and responsive partner-led execution.
            </p>
          </article>

          <article data-reveal style="--reveal-delay: 100ms" class="card-interactive-lift bg-light-surface-container-lowest rounded-md p-8 border border-light-outline-variant flex flex-col gap-4">
            <div class="w-11 h-11 rounded bg-light-secondary text-light-on-secondary flex items-center justify-center">
              <span class="material-symbols-outlined text-headline-sm" aria-hidden="true">visibility</span>
            </div>
            <h2 class="font-headline text-headline-md text-light-primary">Our Vision</h2>
            <p class="font-body text-body-md text-light-on-surface-variant text-pretty">
              To be the most trusted mid-market Chartered Accountancy partner in India—combining Big-4 technical rigor with the speed and accessibility modern founders expect.
            </p>
          </article>
        </div>
      </section>

      <!-- Leadership & Partners -->
      <section class="bg-light-surface-container-low py-16 lg:py-24 border-b border-light-outline-variant">
        <div class="max-w-7xl mx-auto px-6 flex flex-col gap-12">
          <div class="max-w-2xl flex flex-col gap-3" data-reveal>
            <h2 class="font-headline text-headline-lg text-light-primary">Meet Our Partners</h2>
            <p class="font-body text-body-md text-light-on-surface-variant">
              Every client engagement is directly supervised by a Fellow Chartered Accountant with domain specialization.
            </p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            ${partners
              .map(
                (p, idx) => `
              <article data-reveal style="--reveal-delay: ${idx * 90}ms" class="card-interactive-lift h-full bg-light-surface-container-lowest rounded-md border border-light-outline-variant overflow-hidden flex flex-col">
                <div class="relative w-full h-72 bg-light-primary overflow-hidden">
                  <img src="${p.img}" alt="${p.name}" class="w-full h-72 object-cover object-top" onerror="this.style.display='none'; this.nextElementSibling.classList.remove('hidden');">
                  <div class="hidden w-full h-72">${CAApp.svg.partnerAvatar(p.initials, p.name)}</div>
                </div>
                <div class="p-6 flex flex-col gap-3 flex-1 justify-between">
                  <div class="flex flex-col gap-2">
                    <div class="flex items-center justify-between gap-2">
                      <h3 class="font-headline text-title-lg text-light-primary">${p.name}</h3>
                      <span class="px-2.5 py-0.5 rounded-full bg-light-secondary-container text-light-on-secondary-container text-label-md font-semibold">${p.cred}</span>
                    </div>
                    <p class="font-body text-label-md text-light-secondary">${p.role}</p>
                    <p class="font-body text-body-sm text-light-on-surface-variant text-pretty">${p.bio}</p>
                  </div>
                </div>
              </article>
            `
              )
              .join('')}
          </div>
        </div>
      </section>

      <!-- Qualifications & Certifications -->
      <section class="bg-light-surface-container-lowest py-16 border-b border-light-outline-variant">
        <div class="max-w-7xl mx-auto px-6 flex flex-col gap-10">
          <div class="max-w-2xl flex flex-col gap-2" data-reveal>
            <h2 class="font-headline text-headline-lg text-light-primary">Qualifications &amp; Certifications</h2>
            <p class="font-body text-body-md text-light-on-surface-variant">Recognized credentials ensuring statutory compliance and institutional audit standards.</p>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            ${[
              ['workspace_premium', 'ICAI Peer-Reviewed', 'Certified by the Peer Review Board of the Institute of Chartered Accountants of India.'],
              ['security', 'DISA & FAFD Certified', 'Information Systems Audit and Forensic Accounting & Fraud Detection specialists.'],
              ['gavel', 'IBBI Registered Valuer', 'Authorized for Companies Act, Income Tax, and FEMA equity valuation reports.'],
              ['verified', 'CAG Empaneled', 'Empaneled with the Comptroller & Auditor General of India for PSU audits.']
            ]
              .map(
                ([icon, title, desc], idx) => `
              <div data-reveal style="--reveal-delay: ${idx * 70}ms" class="card-interactive-lift bg-light-surface rounded-md p-5 border border-light-outline-variant flex flex-col gap-2">
                <span class="material-symbols-outlined text-headline-sm text-light-secondary" aria-hidden="true">${icon}</span>
                <h3 class="font-body text-title-md text-light-primary">${title}</h3>
                <p class="font-body text-body-sm text-light-on-surface-variant">${desc}</p>
              </div>
            `
              )
              .join('')}
          </div>
        </div>
      </section>
      `;
    },

    /* ======================================================================
       4. CALCULATOR PAGE
       ====================================================================== */
    calculator: function () {
      return `
      <!-- Page Header & Quick Jump -->
      <section class="bg-light-surface-container-lowest bg-vector-grid border-b border-light-outline-variant">
        <div class="max-w-7xl mx-auto px-6 py-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div class="lg:col-span-8 flex flex-col gap-5" data-reveal="left">
            <div class="inline-flex items-center gap-2 self-start px-3 py-1.5 rounded-full bg-light-surface-container-low border border-light-outline-variant">
              <span class="material-symbols-outlined text-label-lg text-light-secondary" aria-hidden="true">calculate</span>
              <span class="font-body text-label-md text-light-primary">FY 2025–26 Indian Tax &amp; Finance Suite</span>
            </div>
            <h1 class="font-headline text-display-md-mobile lg:text-display-md text-light-primary text-balance">
              Tax, GST &amp; Financial Planning Calculators
            </h1>
            <p class="font-body text-body-lg text-light-on-surface-variant text-pretty">
              Estimate your tax liability, GST invoice splits, loan EMIs, take-home salary, and advance tax installments in seconds.
            </p>
            <div class="flex flex-wrap items-center gap-2.5 pt-1">
              <a href="#tax-regime" class="px-4 py-2 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors duration-150 font-body text-label-md">Old vs. New Tax Regime</a>
              <a href="#gst-split" class="px-4 py-2 rounded bg-light-surface-container-low text-light-primary border border-light-outline-variant hover:border-light-primary transition-colors duration-150 font-body text-label-md">GST Split</a>
              <a href="#loan-emi" class="px-4 py-2 rounded bg-light-surface-container-low text-light-primary border border-light-outline-variant hover:border-light-primary transition-colors duration-150 font-body text-label-md">Loan EMI</a>
              <a href="#ctc-breakdown" class="px-4 py-2 rounded bg-light-surface-container-low text-light-primary border border-light-outline-variant hover:border-light-primary transition-colors duration-150 font-body text-label-md">CTC to Take-Home</a>
              <a href="#capital-gains" class="px-4 py-2 rounded bg-light-surface-container-low text-light-primary border border-light-outline-variant hover:border-light-primary transition-colors duration-150 font-body text-label-md">Capital Gains &amp; Advance Tax</a>
            </div>
          </div>
          <div class="lg:col-span-4 flex justify-start lg:justify-end" data-reveal="right">
            ${CAApp.svg.subpageVector('calculator')}
          </div>
        </div>
      </section>

      <!-- 1. Old vs. New Tax Regime -->
      <section id="tax-regime" class="bg-light-surface py-14 border-b border-light-outline-variant">
        <div class="max-w-7xl mx-auto px-6 flex flex-col gap-8">
          <div class="flex flex-col gap-2" data-reveal>
            <h2 class="font-headline text-headline-lg text-light-primary">Old vs. New Tax Regime Comparison</h2>
            <p class="font-body text-body-md text-light-on-surface-variant">Compare your FY 2025–26 income tax liability side-by-side to pick the most tax-efficient regime.</p>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div class="lg:col-span-4 bg-light-surface-container-lowest rounded-md p-6 border border-light-outline-variant flex flex-col gap-5">
              <label class="flex flex-col gap-1.5">
                <span class="font-body text-label-md text-light-primary">Annual Gross Income (₹)</span>
                <input id="taxIncome" type="number" value="1800000" min="0" step="50000" class="w-full px-3.5 py-2.5 rounded bg-light-surface-container-lowest border border-light-outline-variant font-mono text-body-md text-light-on-surface tabular-nums focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none">
              </label>

              <label class="flex flex-col gap-1.5">
                <span class="font-body text-label-md text-light-primary">Deductions (80C, 80D, HRA) (₹)</span>
                <input id="taxDeductions" type="number" value="250000" min="0" step="25000" class="w-full px-3.5 py-2.5 rounded bg-light-surface-container-lowest border border-light-outline-variant font-mono text-body-md text-light-on-surface tabular-nums focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none">
              </label>

              <div class="p-4 rounded bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-1">
                <span class="font-body text-label-md text-light-primary">Standard Deduction Included</span>
                <span class="font-body text-body-sm text-light-on-surface-variant tabular-nums">₹50,000 (Old) • ₹75,000 (New Regime)</span>
              </div>
            </div>

            <div class="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
              <article id="oldRegimeCard" class="bg-light-surface-container-lowest rounded-md p-6 border border-light-outline-variant flex flex-col justify-between gap-5">
                <div class="flex flex-col gap-4">
                  <header class="flex items-center justify-between gap-2">
                    <h3 class="font-headline text-headline-sm text-light-primary">Old Tax Regime</h3>
                    <span id="oldBadge" class="hidden px-2.5 py-1 rounded-full bg-light-secondary text-light-on-secondary text-label-md font-semibold">Recommended</span>
                  </header>
                  <div class="flex flex-col gap-1">
                    <span class="font-body text-label-md text-light-on-surface-variant">Total Tax Payable (incl. 4% Cess)</span>
                    <span id="oldTaxTotal" class="font-headline text-headline-lg text-light-primary tabular-nums">₹2,73,000</span>
                  </div>
                  <div class="border-t border-light-outline-variant pt-4 flex flex-col gap-2.5">
                    <div class="flex justify-between text-body-sm">
                      <span class="text-light-on-surface-variant">Taxable Income</span>
                      <span id="oldTaxable" class="font-mono text-light-on-surface tabular-nums">₹15,00,000</span>
                    </div>
                    <div class="flex justify-between text-body-sm">
                      <span class="text-light-on-surface-variant">Slab Tax + 4% Cess</span>
                      <span id="oldEffective" class="font-mono text-light-on-surface tabular-nums">15.2% eff.</span>
                    </div>
                  </div>
                </div>
                <p class="font-body text-body-sm text-light-on-surface-variant">Best when claiming high HRA, home loan interest, and 80C/80D.</p>
              </article>

              <article id="newRegimeCard" class="bg-light-surface-container-lowest rounded-md p-6 border-2 border-light-secondary flex flex-col justify-between gap-5">
                <div class="flex flex-col gap-4">
                  <header class="flex items-center justify-between gap-2">
                    <h3 class="font-headline text-headline-sm text-light-primary">New Tax Regime</h3>
                    <span id="newBadge" class="px-2.5 py-1 rounded-full bg-light-secondary text-light-on-secondary text-label-md font-semibold">Recommended</span>
                  </header>
                  <div class="flex flex-col gap-1">
                    <span class="font-body text-label-md text-light-on-surface-variant">Total Tax Payable (incl. 4% Cess)</span>
                    <span id="newTaxTotal" class="font-headline text-headline-lg text-light-secondary tabular-nums">₹1,50,800</span>
                  </div>
                  <div class="border-t border-light-outline-variant pt-4 flex flex-col gap-2.5">
                    <div class="flex justify-between text-body-sm">
                      <span class="text-light-on-surface-variant">Taxable Income</span>
                      <span id="newTaxable" class="font-mono text-light-on-surface tabular-nums">₹17,25,000</span>
                    </div>
                    <div class="flex justify-between text-body-sm">
                      <span class="text-light-on-surface-variant">Slab Tax + 4% Cess</span>
                      <span id="newEffective" class="font-mono text-light-on-surface tabular-nums">8.4% eff.</span>
                    </div>
                  </div>
                </div>
                <div class="p-3 rounded bg-light-secondary-container text-light-on-secondary-container">
                  <span id="regimeSavingsText" class="font-body text-label-md tabular-nums">You save ₹1,22,200 with the New Regime</span>
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>

      <!-- 2. GST Split -->
      <section id="gst-split" class="bg-light-surface-container-low py-14 border-b border-light-outline-variant">
        <div class="max-w-7xl mx-auto px-6 flex flex-col gap-8">
          <div class="flex flex-col gap-2" data-reveal>
            <h2 class="font-headline text-headline-lg text-light-primary">GST Inclusive &amp; Exclusive Split</h2>
            <p class="font-body text-body-md text-light-on-surface-variant">Instantly separate base invoice value from CGST + SGST or IGST components.</p>
          </div>

          <div class="bg-light-surface-container-lowest rounded-md p-6 lg:p-8 border border-light-outline-variant grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div class="lg:col-span-5 flex flex-col gap-5">
              <label class="flex flex-col gap-1.5">
                <span class="font-body text-label-md text-light-primary">Invoice Amount (₹)</span>
                <input id="gstAmount" type="number" value="100000" min="0" step="1000" class="w-full px-3.5 py-2.5 rounded bg-light-surface-container-lowest border border-light-outline-variant font-mono text-body-md text-light-on-surface tabular-nums focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none">
              </label>

              <div class="grid grid-cols-2 gap-4">
                <label class="flex flex-col gap-1.5">
                  <span class="font-body text-label-md text-light-primary">GST Slab</span>
                  <select id="gstRate" class="w-full px-3.5 py-2.5 rounded bg-light-surface-container-lowest border border-light-outline-variant text-body-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none">
                    <option value="5">5%</option>
                    <option value="12">12%</option>
                    <option value="18" selected>18%</option>
                    <option value="28">28%</option>
                  </select>
                </label>

                <label class="flex flex-col gap-1.5">
                  <span class="font-body text-label-md text-light-primary">Calculation Mode</span>
                  <select id="gstMode" class="w-full px-3.5 py-2.5 rounded bg-light-surface-container-lowest border border-light-outline-variant text-body-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none">
                    <option value="exclusive" selected>Exclusive (+GST)</option>
                    <option value="inclusive">Inclusive (Extract)</option>
                  </select>
                </label>
              </div>

              <label class="flex flex-col gap-1.5">
                <span class="font-body text-label-md text-light-primary">Supply Type</span>
                <select id="gstSupply" class="w-full px-3.5 py-2.5 rounded bg-light-surface-container-lowest border border-light-outline-variant text-body-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none">
                  <option value="intra" selected>Intra-State (CGST + SGST)</option>
                  <option value="inter">Inter-State (IGST)</option>
                </select>
              </label>
            </div>

            <div class="lg:col-span-7 flex flex-col gap-6">
              <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div class="p-4 rounded bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-1">
                  <span class="font-body text-label-md text-light-on-surface-variant">Base Amount</span>
                  <span id="gstBaseOut" class="font-mono text-title-lg text-light-primary tabular-nums">₹1,00,000</span>
                </div>
                <div class="p-4 rounded bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-1">
                  <span id="gstTaxLabel" class="font-body text-label-md text-light-on-surface-variant">Total GST (18%)</span>
                  <span id="gstTaxOut" class="font-mono text-title-lg text-light-secondary tabular-nums">₹18,000</span>
                </div>
                <div class="p-4 rounded bg-light-primary text-light-on-primary flex flex-col gap-1">
                  <span class="font-body text-label-md text-light-on-primary-container">Total Invoice</span>
                  <span id="gstTotalOut" class="font-mono text-title-lg text-light-on-primary tabular-nums">₹1,18,000</span>
                </div>
              </div>

              <div class="flex flex-col gap-3">
                <div class="flex justify-between text-body-sm">
                  <span class="text-light-primary font-semibold">Invoice Composition</span>
                  <span id="gstSplitText" class="font-mono text-light-on-surface-variant tabular-nums">CGST (9%): ₹9,000 • SGST (9%): ₹9,000</span>
                </div>
                <div class="w-full h-4 rounded-full bg-light-surface-container overflow-hidden flex">
                  <div id="gstBaseBar" class="h-full bg-light-primary bar-width-transition" style="width: 84.7%;"></div>
                  <div id="gstCgstBar" class="h-full bg-light-secondary bar-width-transition" style="width: 7.6%;"></div>
                  <div id="gstSgstBar" class="h-full bg-light-secondary-container bar-width-transition" style="width: 7.6%;"></div>
                </div>
                <div class="flex flex-wrap items-center gap-6 text-label-md">
                  <span class="inline-flex items-center gap-2"><span class="w-3 h-3 rounded-sm bg-light-primary inline-block"></span> Base Value</span>
                  <span id="gstLegend1" class="inline-flex items-center gap-2"><span class="w-3 h-3 rounded-sm bg-light-secondary inline-block"></span> CGST</span>
                  <span id="gstLegend2" class="inline-flex items-center gap-2"><span class="w-3 h-3 rounded-sm bg-light-secondary-container inline-block"></span> SGST</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 3. Loan EMI Calculator -->
      <section id="loan-emi" class="bg-light-surface py-14 border-b border-light-outline-variant">
        <div class="max-w-7xl mx-auto px-6 flex flex-col gap-8">
          <div class="flex flex-col gap-2" data-reveal>
            <h2 class="font-headline text-headline-lg text-light-primary">Business &amp; Home Loan EMI Calculator</h2>
            <p class="font-body text-body-md text-light-on-surface-variant">Adjust principal, interest rate, and tenure to plan monthly cash-flow commitments.</p>
          </div>

          <div class="bg-light-surface-container-lowest rounded-md p-6 lg:p-8 border border-light-outline-variant grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div class="lg:col-span-6 flex flex-col gap-6">
              <div class="flex flex-col gap-2">
                <div class="flex justify-between items-center">
                  <label for="emiAmount" class="font-body text-label-md text-light-primary">Loan Amount</label>
                  <span id="emiAmountVal" class="font-mono text-title-md text-light-primary tabular-nums">₹50,00,000</span>
                </div>
                <input id="emiAmount" type="range" min="500000" max="20000000" step="100000" value="5000000" class="w-full accent-light-secondary cursor-pointer">
              </div>

              <div class="flex flex-col gap-2">
                <div class="flex justify-between items-center">
                  <label for="emiRate" class="font-body text-label-md text-light-primary">Interest Rate (% p.a.)</label>
                  <span id="emiRateVal" class="font-mono text-title-md text-light-primary tabular-nums">8.75%</span>
                </div>
                <input id="emiRate" type="range" min="6" max="18" step="0.25" value="8.75" class="w-full accent-light-secondary cursor-pointer">
              </div>

              <div class="flex flex-col gap-2">
                <div class="flex justify-between items-center">
                  <label for="emiTenure" class="font-body text-label-md text-light-primary">Loan Tenure (Years)</label>
                  <span id="emiTenureVal" class="font-mono text-title-md text-light-primary tabular-nums">20 Years</span>
                </div>
                <input id="emiTenure" type="range" min="1" max="30" step="1" value="20" class="w-full accent-light-secondary cursor-pointer">
              </div>
            </div>

            <div class="lg:col-span-6 flex flex-col sm:flex-row items-center gap-8 bg-light-surface-container-low rounded-md p-6 border border-light-outline-variant">
              <div class="relative w-40 h-40 shrink-0 flex items-center justify-center">
                <svg viewBox="0 0 36 36" class="w-40 h-40 -rotate-90" aria-hidden="true">
                  <circle cx="18" cy="18" r="15.915" fill="none" stroke="currentColor" stroke-width="4" class="text-light-secondary"></circle>
                  <circle id="emiPrincipalArc" cx="18" cy="18" r="15.915" fill="none" stroke="currentColor" stroke-width="4" stroke-dasharray="47 53" class="text-light-primary svg-arc-transition"></circle>
                </svg>
                <div class="absolute inset-0 flex flex-col items-center justify-center text-center">
                  <span class="font-body text-label-sm text-light-on-surface-variant">Monthly EMI</span>
                  <span id="emiMonthlyOut" class="font-headline text-title-lg text-light-primary tabular-nums">₹44,186</span>
                </div>
              </div>

              <div class="flex-1 w-full flex flex-col gap-3">
                <div class="flex justify-between text-body-sm">
                  <span class="inline-flex items-center gap-2 text-light-on-surface-variant"><span class="w-3 h-3 rounded-sm bg-light-primary inline-block"></span> Principal</span>
                  <span id="emiPrincipalOut" class="font-mono text-light-primary tabular-nums">₹50,00,000</span>
                </div>
                <div class="flex justify-between text-body-sm">
                  <span class="inline-flex items-center gap-2 text-light-on-surface-variant"><span class="w-3 h-3 rounded-sm bg-light-secondary inline-block"></span> Total Interest</span>
                  <span id="emiInterestOut" class="font-mono text-light-secondary tabular-nums">₹56,04,529</span>
                </div>
                <div class="pt-3 border-t border-light-outline-variant flex justify-between text-title-md">
                  <span class="text-light-primary">Total Payable</span>
                  <span id="emiTotalOut" class="font-mono text-light-primary tabular-nums">₹1,06,04,529</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 4. CTC Breakdown -->
      <section id="ctc-breakdown" class="bg-light-surface-container-low py-14 border-b border-light-outline-variant">
        <div class="max-w-7xl mx-auto px-6 flex flex-col gap-8">
          <div class="flex flex-col gap-2" data-reveal>
            <h2 class="font-headline text-headline-lg text-light-primary">CTC to Take-Home Salary Breakdown</h2>
            <p class="font-body text-body-md text-light-on-surface-variant">See how your annual CTC translates into monthly in-hand pay after EPF, Professional Tax, and TDS.</p>
          </div>

          <div class="bg-light-surface-container-lowest rounded-md p-6 lg:p-8 border border-light-outline-variant grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div class="lg:col-span-4 flex flex-col gap-5">
              <label class="flex flex-col gap-1.5">
                <span class="font-body text-label-md text-light-primary">Annual CTC (₹)</span>
                <input id="ctcInput" type="number" value="1500000" min="300000" step="50000" class="w-full px-3.5 py-2.5 rounded bg-light-surface-container-lowest border border-light-outline-variant font-mono text-body-md text-light-on-surface tabular-nums focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none">
              </label>
              <div class="p-4 rounded bg-light-primary text-light-on-primary flex flex-col gap-1">
                <span class="font-body text-label-md text-light-on-primary-container">Estimated Monthly Take-Home</span>
                <span id="ctcMonthlyOut" class="font-headline text-headline-lg text-light-on-primary tabular-nums">₹1,10,037</span>
                <span id="ctcAnnualOut" class="font-body text-body-sm text-light-on-primary-container tabular-nums">₹13,20,439 / year net</span>
              </div>
            </div>

            <div class="lg:col-span-8 flex flex-col gap-6">
              <div class="flex flex-col gap-2.5">
                <span class="font-body text-label-md text-light-primary">Annual CTC Stack</span>
                <div class="w-full h-5 rounded-full bg-light-surface-container overflow-hidden flex">
                  <div id="ctcNetBar" class="h-full bg-light-secondary bar-width-transition" style="width: 88%;"></div>
                  <div id="ctcTaxBar" class="h-full bg-light-primary bar-width-transition" style="width: 6.2%;"></div>
                  <div id="ctcPfBar" class="h-full bg-light-outline bar-width-transition" style="width: 5.8%;"></div>
                </div>
                <div class="flex flex-wrap items-center gap-6 text-label-md">
                  <span class="inline-flex items-center gap-2"><span class="w-3 h-3 rounded-sm bg-light-secondary inline-block"></span> Net Take-Home</span>
                  <span class="inline-flex items-center gap-2"><span class="w-3 h-3 rounded-sm bg-light-primary inline-block"></span> Income Tax &amp; PT</span>
                  <span class="inline-flex items-center gap-2"><span class="w-3 h-3 rounded-sm bg-light-outline inline-block"></span> EPF (Employee + Employer)</span>
                </div>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                <div class="p-4 rounded bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-1">
                  <span class="text-label-md text-light-on-surface-variant">Gross Annual Salary</span>
                  <span id="ctcGrossOut" class="font-mono text-title-lg text-light-primary tabular-nums">₹14,56,800</span>
                </div>
                <div class="p-4 rounded bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-1">
                  <span class="text-label-md text-light-on-surface-variant">Total EPF + PT</span>
                  <span id="ctcDedOut" class="font-mono text-title-lg text-light-primary tabular-nums">₹88,800</span>
                </div>
                <div class="p-4 rounded bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-1">
                  <span class="text-label-md text-light-on-surface-variant">Annual Income Tax</span>
                  <span id="ctcTaxOut" class="font-mono text-title-lg text-light-primary tabular-nums">₹90,761</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 5. Capital Gains -->
      <section id="capital-gains" class="bg-light-surface py-14 border-b border-light-outline-variant">
        <div class="max-w-7xl mx-auto px-6 flex flex-col gap-8">
          <div class="flex flex-col gap-2" data-reveal>
            <h2 class="font-headline text-headline-lg text-light-primary">Capital Gains &amp; Advance Tax Estimator</h2>
            <p class="font-body text-body-md text-light-on-surface-variant">Estimate STCG/LTCG tax liability and quarterly advance tax installment dates.</p>
          </div>

          <div class="bg-light-surface-container-lowest rounded-md p-6 lg:p-8 border border-light-outline-variant flex flex-col gap-8">
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              <label class="flex flex-col gap-1.5">
                <span class="font-body text-label-md text-light-primary">Asset Class</span>
                <select id="cgAsset" class="w-full px-3.5 py-2.5 rounded bg-light-surface-container-lowest border border-light-outline-variant text-body-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none">
                  <option value="equity" selected>Listed Equity / Equity MF</option>
                  <option value="property">Real Estate / Property</option>
                </select>
              </label>

              <label class="flex flex-col gap-1.5">
                <span class="font-body text-label-md text-light-primary">Holding Term</span>
                <select id="cgTerm" class="w-full px-3.5 py-2.5 rounded bg-light-surface-container-lowest border border-light-outline-variant text-body-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none">
                  <option value="ltcg" selected>Long-Term (LTCG)</option>
                  <option value="stcg">Short-Term (STCG)</option>
                </select>
              </label>

              <label class="flex flex-col gap-1.5">
                <span class="font-body text-label-md text-light-primary">Purchase Value (₹)</span>
                <input id="cgBuy" type="number" value="1000000" min="0" step="50000" class="w-full px-3.5 py-2.5 rounded bg-light-surface-container-lowest border border-light-outline-variant font-mono text-body-md text-light-on-surface tabular-nums focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none">
              </label>

              <label class="flex flex-col gap-1.5">
                <span class="font-body text-label-md text-light-primary">Sale Value (₹)</span>
                <input id="cgSell" type="number" value="1850000" min="0" step="50000" class="w-full px-3.5 py-2.5 rounded bg-light-surface-container-lowest border border-light-outline-variant font-mono text-body-md text-light-on-surface tabular-nums focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none">
              </label>
            </div>

            <div class="bg-light-primary text-light-on-primary rounded-md p-6 flex flex-col gap-6">
              <div class="grid grid-cols-1 sm:grid-cols-3 gap-6 border-b border-light-outline pb-5">
                <div class="flex flex-col gap-1">
                  <span class="text-label-md text-light-on-primary-container">Net Capital Gain</span>
                  <span id="cgGainOut" class="font-headline text-headline-md text-light-on-primary tabular-nums">₹8,50,000</span>
                </div>
                <div class="flex flex-col gap-1">
                  <span class="text-label-md text-light-on-primary-container">Taxable Gain (After ₹1.25L Exemp.)</span>
                  <span id="cgTaxableOut" class="font-headline text-headline-md text-light-on-primary tabular-nums">₹7,25,000</span>
                </div>
                <div class="flex flex-col gap-1">
                  <span class="text-label-md text-light-secondary-container">Estimated Tax + 4% Cess</span>
                  <span id="cgTaxOut" class="font-headline text-headline-md text-light-secondary-container tabular-nums">₹94,250</span>
                </div>
              </div>

              <div class="flex flex-col gap-3">
                <span class="text-label-md text-light-on-primary-container">Quarterly Advance Tax Installment Schedule</span>
                <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  <div class="p-3 rounded bg-light-primary-container border border-light-outline flex flex-col gap-0.5">
                    <span class="text-label-sm text-light-on-primary-container">By 15 June (15%)</span>
                    <span id="advQ1" class="font-mono text-title-md text-light-on-primary tabular-nums">₹14,138</span>
                  </div>
                  <div class="p-3 rounded bg-light-primary-container border border-light-outline flex flex-col gap-0.5">
                    <span class="text-label-sm text-light-on-primary-container">By 15 Sept (45% cum.)</span>
                    <span id="advQ2" class="font-mono text-title-md text-light-on-primary tabular-nums">₹42,413</span>
                  </div>
                  <div class="p-3 rounded bg-light-primary-container border border-light-outline flex flex-col gap-0.5">
                    <span class="text-label-sm text-light-on-primary-container">By 15 Dec (75% cum.)</span>
                    <span id="advQ3" class="font-mono text-title-md text-light-on-primary tabular-nums">₹70,688</span>
                  </div>
                  <div class="p-3 rounded bg-light-primary-container border border-light-outline flex flex-col gap-0.5">
                    <span class="text-label-sm text-light-on-primary-container">By 15 Mar (100%)</span>
                    <span id="advQ4" class="font-mono text-title-md text-light-on-primary tabular-nums">₹94,250</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      `;
    },

    /* ======================================================================
       5. BLOG PAGE
       ====================================================================== */
    blog: function () {
      const cards = [
        { id: 'gstr-2b', topic: 'gst', badge: 'GST', time: '5 min read', author: 'By CA Meera Krishnan', title: 'GSTR-2B Reconciliation Checklist to Protect Input Tax Credit', desc: 'Avoid DRC-01 notices and vendor mismatch penalties with a monthly 3-step ITC verification routine.' },
        { id: 'pvt-vs-llp', topic: 'startup', badge: 'Startup Guides', time: '7 min read', author: 'By CA Kabir Sengupta', title: 'Private Limited vs. LLP: Choosing the Right Entity for Fundraising', desc: 'Compare equity dilution, ESOP rules, ROC compliance costs, and angel investor preferences before incorporating.' },
        { id: 'roc-calendar', topic: 'compliance', badge: 'Compliance', time: '4 min read', author: 'By CA Arjun Nicco', title: 'Annual ROC Compliance Calendar: AOC-4, MGT-7 & DIR-3 KYC', desc: 'Every statutory MCA filing date for Private Limited companies and LLPs to avoid ₹100/day late fees.' },
        { id: 'cma-data', topic: 'finance', badge: 'Finance', time: '6 min read', author: 'By CA Arjun Nicco', title: 'Working Capital & CMA Data: What Banks Expect in MSME Loan Audits', desc: 'Key financial ratios, DSCR benchmarks, and inventory turnover metrics that speed up credit approvals.' },
        { id: 'section-44ada', topic: 'income-tax', badge: 'Income Tax', time: '5 min read', author: 'By CA Meera Krishnan', title: 'Section 44ADA Presumptive Taxation for Doctors & Consultants', desc: 'How independent professionals with receipts up to ₹75 Lakhs can declare 50% profit and simplify compliance.' },
        { id: 'dpiit-80iac', topic: 'startup', badge: 'Startup Guides', time: '6 min read', author: 'By CA Kabir Sengupta', title: 'DPIIT Recognition & Section 80-IAC 3-Year Tax Holiday Guide', desc: 'Eligibility criteria, pitch-deck documentation, and Inter-Ministerial Board approval steps for eligible startups.' }
      ];

      return `
      <!-- Blog Header & Topic Filter -->
      <section class="bg-light-surface-container-lowest bg-vector-grid border-b border-light-outline-variant">
        <div class="max-w-7xl mx-auto px-6 py-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div class="lg:col-span-8 flex flex-col gap-5" data-reveal="left">
            <div class="inline-flex items-center gap-2 self-start px-3 py-1.5 rounded-full bg-light-surface-container-low border border-light-outline-variant">
              <span class="material-symbols-outlined text-label-lg text-light-secondary" aria-hidden="true">menu_book</span>
              <span class="font-body text-label-md text-light-primary">CA Advisory Journal</span>
            </div>
            <h1 class="font-headline text-display-md-mobile lg:text-display-md text-light-primary text-balance">
              Tax, GST, Finance &amp; Startup Compliance Guides
            </h1>
            <p class="font-body text-body-lg text-light-on-surface-variant text-pretty">
              Practical briefings written by our Chartered Accountants to help you make informed tax and regulatory decisions.
            </p>
            <div class="flex flex-wrap items-center gap-2.5 pt-2" role="tablist" aria-label="Filter articles by topic">
              <button type="button" data-topic="all" class="topic-tab px-4 py-2 rounded bg-light-primary text-light-on-primary transition-colors duration-150 font-body text-label-md">All Topics</button>
              <button type="button" data-topic="income-tax" class="topic-tab px-4 py-2 rounded bg-light-surface-container-low text-light-primary border border-light-outline-variant hover:border-light-primary transition-colors duration-150 font-body text-label-md">Income Tax</button>
              <button type="button" data-topic="gst" class="topic-tab px-4 py-2 rounded bg-light-surface-container-low text-light-primary border border-light-outline-variant hover:border-light-primary transition-colors duration-150 font-body text-label-md">GST</button>
              <button type="button" data-topic="finance" class="topic-tab px-4 py-2 rounded bg-light-surface-container-low text-light-primary border border-light-outline-variant hover:border-light-primary transition-colors duration-150 font-body text-label-md">Finance</button>
              <button type="button" data-topic="compliance" class="topic-tab px-4 py-2 rounded bg-light-surface-container-low text-light-primary border border-light-outline-variant hover:border-light-primary transition-colors duration-150 font-body text-label-md">Compliance</button>
              <button type="button" data-topic="startup" class="topic-tab px-4 py-2 rounded bg-light-surface-container-low text-light-primary border border-light-outline-variant hover:border-light-primary transition-colors duration-150 font-body text-label-md">Startup Guides</button>
            </div>
          </div>
          <div class="lg:col-span-4 flex justify-start lg:justify-end" data-reveal="right">
            ${CAApp.svg.subpageVector('blog')}
          </div>
        </div>
      </section>

      <!-- Articles Grid -->
      <section class="bg-light-surface py-16">
        <div class="max-w-7xl mx-auto px-6 flex flex-col gap-10">
          <!-- Featured Article -->
          <article data-reveal class="bg-light-primary bg-vector-grid-dark text-light-on-primary rounded-lg p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div class="lg:col-span-8 flex flex-col gap-4">
              <div class="flex items-center gap-3">
                <span class="px-3 py-1 rounded-full bg-light-secondary text-light-on-secondary text-label-md font-semibold">Income Tax</span>
                <span class="text-body-sm text-light-on-primary-container">Featured Guide • 6 min read</span>
              </div>
              <h2 class="font-headline text-headline-lg text-light-on-primary text-balance">
                Old vs. New Tax Regime for FY 2025–26: How Salaried &amp; Business Taxpayers Should Decide
              </h2>
              <p class="font-body text-body-md text-light-on-primary-container text-pretty">
                A clear breakeven analysis of HRA, Section 80C, home loan interest, and the ₹75,000 standard deduction so you never overpay advance tax.
              </p>
            </div>
            <div class="lg:col-span-4 flex lg:justify-end">
              <button type="button" data-read-article="featured-regime" class="inline-flex items-center gap-2 px-6 py-3 rounded bg-light-surface-container-lowest text-light-primary hover:bg-light-surface-container-low transition-colors duration-150 font-semibold">
                <span class="font-body text-label-lg">Read Full Briefing</span>
                <span class="material-symbols-outlined text-title-md" aria-hidden="true">arrow_forward</span>
              </button>
            </div>
          </article>

          <!-- 6-Card Editorial Grid -->
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            ${cards
              .map(
                (c, idx) => `
              <article data-topic="${c.topic}" data-reveal style="--reveal-delay: ${(idx % 3) * 70}ms" class="blog-card card-interactive-lift h-full bg-light-surface-container-lowest rounded-md p-6 border border-light-outline-variant flex flex-col justify-between gap-5">
                <div class="flex flex-col gap-3">
                  <div class="flex items-center justify-between gap-2">
                    <span class="px-2.5 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container text-label-md font-semibold">${c.badge}</span>
                    <span class="text-label-sm text-light-on-surface-variant">${c.time}</span>
                  </div>
                  <h3 class="font-headline text-title-lg text-light-primary text-balance">${c.title}</h3>
                  <p class="font-body text-body-sm text-light-on-surface-variant text-pretty">${c.desc}</p>
                </div>
                <footer class="pt-4 border-t border-light-outline-variant flex items-center justify-between">
                  <span class="text-label-sm text-light-on-surface-variant">${c.author}</span>
                  <button type="button" data-read-article="${c.id}" class="inline-flex items-center gap-1 text-light-primary hover:text-light-secondary font-semibold">
                    <span class="font-body text-label-lg">Read</span>
                    <span class="material-symbols-outlined text-title-md" aria-hidden="true">arrow_forward</span>
                  </button>
                </footer>
              </article>
            `
              )
              .join('')}
          </div>
        </div>
      </section>
      `;
    },

    /* ======================================================================
       6. INSIGHTS PAGE
       ====================================================================== */
    insights: function () {
      const portals = [
        {
          icon: 'account_balance',
          iconBg: 'bg-light-primary text-light-on-primary',
          tag: 'ITD • GOV.IN',
          title: 'Income Tax Department',
          desc: 'Official Central Board of Direct Taxes (CBDT) portal for ITR e-filing, AIS/TIS statements, Form 26AS, e-Verify Return, and Challan 280 payments.',
          domain: 'incometax.gov.in',
          url: 'https://www.incometax.gov.in/',
          cta: 'Visit ITD Portal',
          links: [
            ['e-Filing Portal', 'https://www.incometax.gov.in/iec/foportal/'],
            ['e-Pay Tax', 'https://eportal.incometax.gov.in/iec/foservices/#/e-pay-tax-prelogin/user-details'],
            ['Verify PAN', 'https://eportal.incometax.gov.in/iec/foservices/#/pre-login/verifyYourPAN']
          ]
        },
        {
          icon: 'verified_user',
          iconBg: 'bg-light-secondary text-light-on-secondary',
          tag: 'ICAI • STATUTORY BODY',
          title: 'ICAI Portal',
          desc: 'Institute of Chartered Accountants of India hub for UDIN certificate verification, Accounting & Auditing Standards, and Peer Review directories.',
          domain: 'icai.org',
          url: 'https://www.icai.org/',
          cta: 'Visit ICAI Portal',
          links: [
            ['Verify UDIN', 'https://udin.icai.org/'],
            ['SSP Portal', 'https://eservices.icai.org/'],
            ['Accounting Standards', 'https://www.icai.org/post/accounting-standards']
          ]
        },
        {
          icon: 'domain',
          iconBg: 'bg-light-primary text-light-on-primary',
          tag: 'MCA V3 • GOV.IN',
          title: 'Ministry of Corporate Affairs',
          desc: 'Official corporate registry for SPICe+ company incorporation, Company/LLP Master Data lookup, ROC annual filings (AOC-4, MGT-7), and DIR-3 KYC.',
          domain: 'mca.gov.in',
          url: 'https://www.mca.gov.in/',
          cta: 'Visit MCA Portal',
          links: [
            ['Master Data', 'https://www.mca.gov.in/content/mca/global/en/mca/master-data/MDS.html'],
            ['MCA V3 Login', 'https://www.mca.gov.in/content/mca/global/en/foportal/fologin.html'],
            ['Check Name', 'https://www.mca.gov.in/content/mca/global/en/mca/fo-llp-services/check-company-name.html']
          ]
        },
        {
          icon: 'receipt_long',
          iconBg: 'bg-light-secondary text-light-on-secondary',
          tag: 'GSTN • GOV.IN',
          title: 'GST Common Portal',
          desc: 'Goods and Services Tax Network portal for GSTIN taxpayer search, GSTR-1/3B/9 filing, HSN/SAC rate lookup, and e-Way Bill generation.',
          domain: 'gst.gov.in',
          url: 'https://www.gst.gov.in/',
          cta: 'Visit GST Portal',
          links: [
            ['Search GSTIN', 'https://services.gst.gov.in/services/searchtp'],
            ['e-Way Bill', 'https://ewaybillgst.gov.in/'],
            ['e-Invoice Portal', 'https://einvoice1.gst.gov.in/']
          ]
        }
      ];

      return `
      <!-- Insights Hero -->
      <section class="bg-light-surface-container-lowest bg-vector-grid border-b border-light-outline-variant">
        <div class="max-w-7xl mx-auto px-6 py-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div class="lg:col-span-8 flex flex-col gap-4" data-reveal="left">
            <div class="inline-flex items-center gap-2 self-start px-3 py-1.5 rounded-full bg-light-surface-container-low border border-light-outline-variant">
              <span class="material-symbols-outlined text-label-lg text-light-secondary" aria-hidden="true">policy</span>
              <span class="font-body text-label-md text-light-primary">Statutory Portals &amp; Regulatory Desk</span>
            </div>
            <h1 class="font-headline text-display-md-mobile lg:text-display-md text-light-primary text-balance">
              Regulatory Insights &amp; Official Portal Directory
            </h1>
            <p class="font-body text-body-lg text-light-on-surface-variant max-w-2xl text-pretty">
              Direct access to official Indian tax, corporate, and accounting portals—curated for founders, CFOs, and individual taxpayers.
            </p>
          </div>
          <div class="lg:col-span-4 flex justify-start lg:justify-end" data-reveal="right">
            ${CAApp.svg.subpageVector('insights')}
          </div>
        </div>
      </section>

      <!-- Official Portals -->
      <section class="bg-light-surface py-16 border-b border-light-outline-variant">
        <div class="max-w-7xl mx-auto px-6 flex flex-col gap-10">
          <div class="max-w-2xl flex flex-col gap-2" data-reveal>
            <h2 class="font-headline text-headline-lg text-light-primary">Official Statutory Portals</h2>
            <p class="font-body text-body-md text-light-on-surface-variant">Verified government and regulatory links for tax e-filing, UDIN checks, company master data, and GST verification.</p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            ${portals
              .map(
                (p, idx) => `
              <article data-reveal style="--reveal-delay: ${(idx % 2) * 80}ms" class="card-interactive-lift h-full bg-light-surface-container-lowest rounded-md p-6 lg:p-8 border border-light-outline-variant flex flex-col justify-between gap-6">
                <div class="flex flex-col gap-4">
                  <header class="flex items-start justify-between gap-4">
                    <div class="flex items-center gap-3.5">
                      <div class="w-11 h-11 rounded ${p.iconBg} flex items-center justify-center shrink-0">
                        <span class="material-symbols-outlined text-headline-sm" aria-hidden="true">${p.icon}</span>
                      </div>
                      <div>
                        <span class="font-mono text-label-md text-light-secondary">${p.tag}</span>
                        <h3 class="font-headline text-headline-sm text-light-primary">${p.title}</h3>
                      </div>
                    </div>
                  </header>
                  <p class="font-body text-body-md text-light-on-surface-variant text-pretty">${p.desc}</p>
                  <div class="flex flex-wrap gap-2 pt-1">
                    ${p.links
                      .map(
                        ([lbl, href]) => `
                      <a href="${href}" target="_blank" rel="noopener noreferrer" class="px-3 py-1.5 rounded bg-light-surface-container-low text-light-primary border border-light-outline-variant hover:border-light-primary text-label-md">${lbl}</a>
                    `
                      )
                      .join('')}
                  </div>
                </div>
                <footer class="pt-4 border-t border-light-outline-variant flex items-center justify-between gap-4">
                  <span class="font-mono text-body-sm text-light-on-surface-variant">${p.domain}</span>
                  <a href="${p.url}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors duration-150">
                    <span class="font-body text-label-lg">${p.cta}</span>
                    <span class="material-symbols-outlined text-title-md" aria-hidden="true">open_in_new</span>
                  </a>
                </footer>
              </article>
            `
              )
              .join('')}
          </div>
        </div>
      </section>

      <!-- Key Statutory Due Dates -->
      <section class="bg-light-surface-container-low py-16 border-b border-light-outline-variant">
        <div class="max-w-7xl mx-auto px-6 flex flex-col gap-8">
          <div class="flex flex-col gap-2" data-reveal>
            <h2 class="font-headline text-headline-lg text-light-primary">Monthly &amp; Annual Statutory Calendar</h2>
            <p class="font-body text-body-md text-light-on-surface-variant">Key recurring compliance dates across ITD, GST, and MCA.</p>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            ${[
              ['7th of Month', 'TDS / TCS Payment', 'Challan 281 deposit for deductions made in prior month.'],
              ['11th & 20th of Month', 'GSTR-1 & GSTR-3B', 'Monthly outward supply statement and GST summary return.'],
              ['31st July / 31st Oct', 'Income Tax & Audit', 'Non-audit ITR due July 31; Tax Audit ITR due October 31.'],
              ['30th Oct / 29th Nov', 'ROC AOC-4 & MGT-7', 'Annual financial statements and MCA annual return filings.']
            ]
              .map(
                ([dt, ttl, desc], idx) => `
              <div data-reveal style="--reveal-delay: ${idx * 70}ms" class="card-interactive-lift bg-light-surface-container-lowest rounded-md p-5 border border-light-outline-variant flex flex-col gap-1.5">
                <span class="font-mono text-label-md text-light-secondary">${dt}</span>
                <h3 class="text-title-md text-light-primary font-semibold">${ttl}</h3>
                <p class="text-body-sm text-light-on-surface-variant">${desc}</p>
              </div>
            `
              )
              .join('')}
          </div>
        </div>
      </section>

      <!-- Notice Assessment Banner -->
      <section class="bg-light-primary bg-vector-grid-dark text-light-on-primary py-14">
        <div class="max-w-4xl mx-auto px-6 text-center flex flex-col items-center gap-5" data-reveal>
          <h2 class="font-headline text-headline-lg text-light-on-primary text-balance">Received an ITD, GST, or MCA Notice?</h2>
          <p class="font-body text-body-md text-light-on-primary-container max-w-xl text-pretty">
            Share the notice reference with our Chartered Accountants for a same-day assessment and response plan.
          </p>
          <div class="flex flex-wrap items-center justify-center gap-4 pt-2">
            <button type="button" data-enquire-service="Audit & Assurance" class="inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-light-secondary text-light-on-secondary hover:bg-light-on-secondary-container transition-colors duration-150">
              <span class="font-body text-label-lg">Request Notice Review</span>
              <span class="material-symbols-outlined text-title-md" aria-hidden="true">arrow_forward</span>
            </button>
            <a href="https://wa.me/910000000000" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-5 py-3 rounded bg-light-primary-container text-light-on-primary border border-light-outline hover:bg-light-inverse-surface transition-colors duration-150">
              <span class="material-symbols-outlined text-title-md text-light-secondary-container" aria-hidden="true">chat</span>
              <span class="font-body text-label-lg">WhatsApp Us</span>
            </a>
          </div>
        </div>
      </section>
      `;
    },

    /* ======================================================================
       7. CONTACT PAGE
       ====================================================================== */
    contact: function () {
      return `
      <!-- Contact Hero -->
      <section class="bg-light-surface-container-lowest bg-vector-grid border-b border-light-outline-variant">
        <div class="max-w-7xl mx-auto px-6 py-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div class="lg:col-span-8 flex flex-col gap-4" data-reveal="left">
            <div class="inline-flex items-center gap-2 self-start px-3 py-1.5 rounded-full bg-light-surface-container-low border border-light-outline-variant">
              <span class="material-symbols-outlined text-label-lg text-light-secondary" aria-hidden="true">support_agent</span>
              <span class="font-body text-label-md text-light-primary">2-Hour Advisor Response SLA</span>
            </div>
            <h1 class="font-headline text-display-md-mobile lg:text-display-md text-light-primary text-balance">
              Speak With a Chartered Accountant Today
            </h1>
            <p class="font-body text-body-lg text-light-on-surface-variant max-w-2xl text-pretty">
              Book a free 20-minute consultation, call our advisory desk directly, or message us on WhatsApp for immediate guidance.
            </p>
          </div>
          <div class="lg:col-span-4 flex justify-start lg:justify-end" data-reveal="right">
            ${CAApp.svg.subpageVector('contact')}
          </div>
        </div>
      </section>

      <!-- Main Contact Grid -->
      <section class="bg-light-surface py-16 border-b border-light-outline-variant">
        <div class="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div class="lg:col-span-5 flex flex-col gap-6" data-reveal="left">
            <div class="bg-light-surface-container-lowest rounded-md p-6 border border-light-outline-variant flex flex-col gap-5">
              <h2 class="font-headline text-headline-sm text-light-primary">Direct Advisory Channels</h2>

              <div class="flex items-start gap-3.5">
                <div class="w-10 h-10 rounded bg-light-surface-container-low text-light-primary flex items-center justify-center shrink-0">
                  <span class="material-symbols-outlined text-title-lg" aria-hidden="true">call</span>
                </div>
                <div class="flex flex-col gap-0.5">
                  <span class="text-label-md text-light-on-surface-variant">Phone Consultation Desk</span>
                  <a href="tel:+910000000000" class="font-mono text-title-md text-light-primary hover:text-light-secondary tabular-nums">+91 00000 00000</a>
                </div>
              </div>

              <div class="flex items-start gap-3.5">
                <div class="w-10 h-10 rounded bg-light-surface-container-low text-light-primary flex items-center justify-center shrink-0">
                  <span class="material-symbols-outlined text-title-lg" aria-hidden="true">mail</span>
                </div>
                <div class="flex flex-col gap-0.5">
                  <span class="text-label-md text-light-on-surface-variant">Official Email</span>
                  <a href="mailto:contact@example.com" class="text-title-md text-light-primary hover:text-light-secondary">contact@example.com</a>
                </div>
              </div>

              <div class="flex items-start gap-3.5">
                <div class="w-10 h-10 rounded bg-light-surface-container-low text-light-primary flex items-center justify-center shrink-0">
                  <span class="material-symbols-outlined text-title-lg" aria-hidden="true">schedule</span>
                </div>
                <div class="flex flex-col gap-0.5">
                  <span class="text-label-md text-light-on-surface-variant">Business Hours</span>
                  <span class="text-body-md text-light-on-surface">Monday – Saturday: 9:30 AM – 7:00 PM IST</span>
                  <span class="text-body-sm text-light-on-surface-variant">Sunday: Closed (Urgent GST/Tax filing by appointment)</span>
                </div>
              </div>

              <div class="pt-3 border-t border-light-outline-variant flex flex-wrap gap-3">
                <a href="https://wa.me/910000000000" target="_blank" rel="noopener noreferrer" class="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded bg-light-secondary text-light-on-secondary hover:bg-light-on-secondary-container transition-colors duration-150">
                  <span class="material-symbols-outlined text-title-md" aria-hidden="true">chat</span>
                  <span class="font-body text-label-lg">WhatsApp Us</span>
                </a>
                <a href="tel:+910000000000" class="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded bg-light-surface-container-lowest text-light-primary border border-light-outline-variant hover:bg-light-surface-container-low transition-colors duration-150">
                  <span class="material-symbols-outlined text-title-md text-light-primary" aria-hidden="true">call</span>
                  <span class="font-body text-label-lg">Call Now</span>
                </a>
              </div>
            </div>
          </div>

          <div class="lg:col-span-7" data-reveal="right">
            <form id="contactPageForm" class="bg-light-surface-container-lowest rounded-lg p-6 lg:p-8 border border-light-outline-variant shadow-sm flex flex-col gap-5">
              <div>
                <h2 class="font-headline text-headline-sm text-light-primary">Send an Inquiry or Book a Consultation</h2>
                <p class="font-body text-body-sm text-light-on-surface-variant">Share your requirements and our senior CA partner will respond within 2 business hours.</p>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label class="flex flex-col gap-1.5">
                  <span class="font-body text-label-md text-light-primary">Full name</span>
                  <input type="text" required placeholder="e.g., John Doe" class="w-full px-3.5 py-2.5 rounded bg-light-surface-container-lowest border border-light-outline-variant text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none">
                </label>
                <label class="flex flex-col gap-1.5">
                  <span class="font-body text-label-md text-light-primary">Phone / WhatsApp</span>
                  <input type="tel" required inputmode="numeric" placeholder="+91 00000 00000" class="w-full px-3.5 py-2.5 rounded bg-light-surface-container-lowest border border-light-outline-variant text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none">
                </label>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label class="flex flex-col gap-1.5">
                  <span class="font-body text-label-md text-light-primary">Work email</span>
                  <div class="relative flex items-center">
                    <span aria-hidden="true" class="material-symbols-outlined text-title-md text-light-outline absolute left-3.5 pointer-events-none">mail</span>
                    <input type="email" required inputmode="email" placeholder="name@example.com" class="w-full pl-10 pr-3.5 py-2.5 rounded bg-light-surface-container-lowest border border-light-outline-variant text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none">
                  </div>
                </label>

                <label class="flex flex-col gap-1.5">
                  <span class="font-body text-label-md text-light-primary">Service required</span>
                  <select id="contactServiceSelect" class="w-full px-3.5 py-2.5 rounded bg-light-surface-container-lowest border border-light-outline-variant text-body-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none">
                    <option value="Income Tax Filing">Income Tax Filing</option>
                    <option value="GST Registration & Filing">GST Registration &amp; Filing</option>
                    <option value="Company Registration">Company Registration</option>
                    <option value="ROC Compliance">ROC Compliance</option>
                    <option value="Audit & Assurance">Audit &amp; Assurance</option>
                    <option value="Accounting & Bookkeeping">Accounting &amp; Bookkeeping</option>
                    <option value="Startup Advisory (Virtual CFO)">Startup Advisory (Virtual CFO)</option>
                    <option value="Business Compliance">Business Compliance</option>
                  </select>
                </label>
              </div>

              <label class="flex flex-col gap-1.5">
                <span class="font-body text-label-md text-light-primary">Brief note on your requirement</span>
                <textarea rows="4" placeholder="Tell us about your business entity, filing timeline, or tax notice..." class="w-full px-3.5 py-2.5 rounded bg-light-surface-container-lowest border border-light-outline-variant text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"></textarea>
              </label>

              <button type="submit" class="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-light-secondary text-light-on-secondary hover:bg-light-on-secondary-container transition-colors duration-150">
                <span class="font-body text-label-lg">Book Free Consultation</span>
                <span class="material-symbols-outlined text-title-md" aria-hidden="true">arrow_forward</span>
              </button>

              <div id="contactFormStatus" class="hidden p-3.5 rounded-md bg-light-secondary-container text-light-on-secondary-container text-body-sm font-semibold flex items-center gap-2" role="status">
                <span class="material-symbols-outlined text-title-md shrink-0" aria-hidden="true">check_circle</span>
                <span>Thank you. Your consultation request has been received; we will respond within 2 business hours.</span>
              </div>
            </form>
          </div>
        </div>
      </section>

      <!-- Office Locations with Vector Map Graphics -->
      <section class="bg-light-surface-container-low py-16">
        <div class="max-w-7xl mx-auto px-6 flex flex-col gap-10">
          <div class="max-w-2xl flex flex-col gap-2" data-reveal>
            <h2 class="font-headline text-headline-lg text-light-primary">Our Offices &amp; Directions</h2>
            <p class="font-body text-body-md text-light-on-surface-variant">Visit us in person by prior appointment or collaborate 100% remotely across India.</p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            <article data-reveal class="card-interactive-lift bg-light-surface-container-lowest rounded-md border border-light-outline-variant overflow-hidden flex flex-col justify-between">
              ${CAApp.svg.officeVectorMap('mumbai')}
              <div class="bg-light-surface-container px-6 py-4 border-y border-light-outline-variant flex items-center justify-between">
                <div class="flex items-center gap-3">
                  <div class="w-10 h-10 rounded-full bg-light-primary text-light-on-primary flex items-center justify-center">
                    <span class="material-symbols-outlined text-title-lg" aria-hidden="true">location_on</span>
                  </div>
                  <div>
                    <span class="text-label-md text-light-secondary font-semibold">Head Office</span>
                    <h3 class="font-headline text-title-lg text-light-primary">Mumbai — Nariman Point</h3>
                  </div>
                </div>
                <span class="font-mono text-label-sm text-light-on-surface-variant">18.9256° N, 72.8242° E</span>
              </div>
              <div class="p-6 flex flex-col gap-4">
                <p class="font-body text-body-md text-light-on-surface-variant">Suite 402, Maker Chambers V, Nariman Point, Mumbai, Maharashtra 400021</p>
                <a href="https://maps.google.com/?q=Maker+Chambers+V+Nariman+Point+Mumbai" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 text-light-primary hover:text-light-secondary self-start font-semibold">
                  <span class="material-symbols-outlined text-title-md" aria-hidden="true">map</span>
                  <span class="font-body text-label-lg">Open in Google Maps</span>
                  <span class="material-symbols-outlined text-title-md" aria-hidden="true">north_east</span>
                </a>
              </div>
            </article>

            <article data-reveal style="--reveal-delay: 100ms" class="card-interactive-lift bg-light-surface-container-lowest rounded-md border border-light-outline-variant overflow-hidden flex flex-col justify-between">
              ${CAApp.svg.officeVectorMap('bengaluru')}
              <div class="bg-light-surface-container px-6 py-4 border-y border-light-outline-variant flex items-center justify-between">
                <div class="flex items-center gap-3">
                  <div class="w-10 h-10 rounded-full bg-light-secondary text-light-on-secondary flex items-center justify-center">
                    <span class="material-symbols-outlined text-title-lg" aria-hidden="true">location_on</span>
                  </div>
                  <div>
                    <span class="text-label-md text-light-secondary font-semibold">Startup Advisory Hub</span>
                    <h3 class="font-headline text-title-lg text-light-primary">Bengaluru — Indiranagar</h3>
                  </div>
                </div>
                <span class="font-mono text-label-sm text-light-on-surface-variant">12.9784° N, 77.6408° E</span>
              </div>
              <div class="p-6 flex flex-col gap-4">
                <p class="font-body text-body-md text-light-on-surface-variant">2nd Floor, 100 Feet Road, HAL 2nd Stage, Indiranagar, Bengaluru, Karnataka 560038</p>
                <a href="https://maps.google.com/?q=100+Feet+Road+Indiranagar+Bengaluru" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 text-light-primary hover:text-light-secondary self-start font-semibold">
                  <span class="material-symbols-outlined text-title-md" aria-hidden="true">map</span>
                  <span class="font-body text-label-lg">Open in Google Maps</span>
                  <span class="material-symbols-outlined text-title-md" aria-hidden="true">north_east</span>
                </a>
              </div>
            </article>
          </div>
        </div>
      </section>
      `;
    }
  };

  /* Register dedicated page routes for all 8 services */
  (CAApp.servicesList || []).forEach((service) => {
    CAApp.pages[service.slug] = function () {
      return CAApp.renderServiceDetailPage(service.slug);
    };
  });
})(window);
