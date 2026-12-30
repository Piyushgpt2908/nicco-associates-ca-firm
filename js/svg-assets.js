/* ==========================================================================
   Nicco & Associates — Bespoke Vector Illustrations & Graphic Motifs
   ========================================================================== */

(function (global) {
  const CAApp = (global.CAApp = global.CAApp || {});

  CAApp.svg = {
    /* Custom Brand Emblem */
    brandLogo: `
      <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-10 h-10" aria-hidden="true">
        <rect width="40" height="40" rx="8" fill="#001428"/>
        <path d="M9 30H31" stroke="#97F5CC" stroke-width="2" stroke-linecap="round"/>
        <path d="M12 26V17M20 26V14M28 26V19" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M10 15L20 9L30 15" stroke="#97F5CC" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="20" cy="14" r="1.75" fill="#97F5CC"/>
      </svg>
    `,

    /* Hero Financial & Compliance Isometric Vector Artwork */
    heroIllustration: `
      <div class="relative w-full select-none">
        <!-- Decorative Ambient Glow -->
        <div class="absolute -top-4 -right-4 w-52 h-52 rounded-full bg-light-secondary-container/40 blur-2xl pointer-events-none"></div>

        <!-- Seamless Vector Dashboard Canvas (Single Clean Elevated Frame) -->
        <div class="relative rounded-xl border border-light-outline-variant shadow-[0_18px_42px_-16px_rgba(0,20,40,0.12)] overflow-hidden bg-light-surface-container-lowest">
          <svg viewBox="0 0 560 328" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-full h-auto block" role="img" aria-label="Vector illustration showing tax savings analytics, GST reconciliation, and ICAI compliance">
            <defs>
              <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#006C4E" stop-opacity="0.28"/>
                <stop offset="100%" stop-color="#006C4E" stop-opacity="0.01"/>
              </linearGradient>
              <linearGradient id="navyCard" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#001428"/>
                <stop offset="100%" stop-color="#0F2942"/>
              </linearGradient>
              <pattern id="dotGrid" x="0" y="0" width="18" height="18" patternUnits="userSpaceOnUse">
                <circle cx="2" cy="2" r="1.1" fill="#C3C6CE" opacity="0.5"/>
              </pattern>
            </defs>

            <!-- Canvas Background -->
            <rect width="560" height="328" fill="#F8FAFC"/>
            <rect width="560" height="328" fill="url(#dotGrid)"/>

            <!-- Top Executive Summary Card -->
            <rect x="20" y="18" width="336" height="114" rx="12" fill="url(#navyCard)"/>
            <circle cx="324" cy="48" r="38" fill="#006C4E" opacity="0.26"/>
            <circle cx="342" cy="108" r="24" fill="#97F5CC" opacity="0.16"/>
            <text x="40" y="45" fill="#97F5CC" font-family="Manrope, sans-serif" font-size="10.5" font-weight="700" letter-spacing="1.1">TAX OPTIMIZATION &amp; COMPLIANCE</text>
            <text x="40" y="80" fill="#FFFFFF" font-family="League Spartan, sans-serif" font-size="27" font-weight="700">99.8% Filing Accuracy</text>

            <!-- Crisp Vector Pill -->
            <rect x="40" y="95" width="152" height="24" rx="12" fill="#006C4E"/>
            <circle cx="54" cy="107" r="6" fill="#97F5CC"/>
            <path d="M51.5 107L53.2 108.7L56.8 105.2" stroke="#003827" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
            <text x="66" y="111" fill="#FFFFFF" font-family="Manrope, sans-serif" font-size="11" font-weight="600">ICAI Peer Reviewed</text>

            <!-- Floating Right Compliance Shield Vector -->
            <g class="animate-float-slow">
              <rect x="372" y="18" width="168" height="142" rx="12" fill="#FFFFFF" stroke="#D5D8DF" stroke-width="1.2"/>
              <circle cx="456" cy="64" r="28" fill="#97F5CC" opacity="0.5"/>
              <path d="M456 42L474 49V64C474 76 466 85 456 89C446 85 438 76 438 64V49L456 42Z" fill="#001428"/>
              <path d="M449 64L454 69L464 59" stroke="#97F5CC" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
              <text x="456" y="114" text-anchor="middle" fill="#001428" font-family="League Spartan, sans-serif" font-size="14.5" font-weight="700">Zero Penalties</text>
              <text x="456" y="132" text-anchor="middle" fill="#43474D" font-family="Manrope, sans-serif" font-size="11" font-weight="500">ITD • GST • MCA</text>
            </g>

            <!-- Growth & Savings Chart Panel -->
            <rect x="20" y="146" width="336" height="164" rx="12" fill="#FFFFFF" stroke="#D5D8DF" stroke-width="1.2"/>
            <text x="38" y="172" fill="#001428" font-family="League Spartan, sans-serif" font-size="14.5" font-weight="700">Client Tax &amp; Working Capital Impact</text>
            <text x="38" y="189" fill="#006C4E" font-family="Source Code Pro, monospace" font-size="11" font-weight="600">+28.4% Avg. ITC &amp; Deduction Efficiency</text>

            <!-- Subtle Background Bars -->
            <rect x="64" y="252" width="18" height="24" rx="4" fill="#ECEEF0"/>
            <rect x="140" y="238" width="18" height="38" rx="4" fill="#ECEEF0"/>
            <rect x="216" y="220" width="18" height="56" rx="4" fill="#E6F4EE"/>
            <rect x="292" y="202" width="18" height="74" rx="4" fill="#97F5CC" opacity="0.65"/>

            <!-- Horizontal Chart Gridlines -->
            <line x1="38" y1="214" x2="334" y2="214" stroke="#E6E8EA" stroke-dasharray="4 4"/>
            <line x1="38" y1="245" x2="334" y2="245" stroke="#E6E8EA" stroke-dasharray="4 4"/>
            <line x1="38" y1="276" x2="334" y2="276" stroke="#E6E8EA"/>

            <!-- Area Fill & Animated Line -->
            <path d="M40 272 C88 264, 114 238, 149 242 C188 246, 224 214, 260 212 C292 210, 312 198, 332 190 L332 276 L40 276 Z" fill="url(#areaGrad)"/>
            <path class="animate-draw-chart" d="M40 272 C88 264, 114 238, 149 242 C188 246, 224 214, 260 212 C292 210, 312 198, 332 190" stroke="#006C4E" stroke-width="3" stroke-linecap="round"/>

            <!-- Data Nodes -->
            <circle cx="149" cy="242" r="4.5" fill="#FFFFFF" stroke="#006C4E" stroke-width="2.5"/>
            <circle cx="260" cy="212" r="4.5" fill="#FFFFFF" stroke="#006C4E" stroke-width="2.5"/>
            <circle cx="332" cy="190" r="5.5" fill="#001428" stroke="#97F5CC" stroke-width="2.5"/>

            <text x="64" y="294" fill="#74777E" font-family="Source Code Pro, monospace" font-size="10">Q1</text>
            <text x="142" y="294" fill="#74777E" font-family="Source Code Pro, monospace" font-size="10">Q2</text>
            <text x="220" y="294" fill="#74777E" font-family="Source Code Pro, monospace" font-size="10">Q3</text>
            <text x="296" y="294" fill="#001428" font-family="Source Code Pro, monospace" font-size="10" font-weight="700">Q4</text>

            <!-- Bottom Right Donut & Turnaround Card -->
            <g class="animate-float-reverse">
              <rect x="372" y="174" width="168" height="136" rx="12" fill="#FFFFFF" stroke="#D5D8DF" stroke-width="1.2"/>
              <circle cx="418" cy="224" r="22" fill="none" stroke="#ECEEF0" stroke-width="6"/>
              <circle cx="418" cy="224" r="22" fill="none" stroke="#006C4E" stroke-width="6" stroke-dasharray="108 140" stroke-linecap="round" transform="rotate(-90 418 224)"/>
              <text x="418" y="229" text-anchor="middle" fill="#001428" font-family="League Spartan, sans-serif" font-size="13" font-weight="700">2 Hr</text>
              <text x="454" y="220" fill="#001428" font-family="League Spartan, sans-serif" font-size="14" font-weight="700">Advisor</text>
              <text x="454" y="236" fill="#006C4E" font-family="Manrope, sans-serif" font-size="11.5" font-weight="600">Response</text>
              <rect x="388" y="266" width="136" height="28" rx="7" fill="#F2F4F6"/>
              <text x="456" y="284" text-anchor="middle" fill="#001428" font-family="Manrope, sans-serif" font-size="11" font-weight="600">Fixed-Fee SLA</text>
            </g>
          </svg>
        </div>
      </div>
    `,

    /* Decorative Header Vector for Subpages */
    subpageVector: function (variant) {
      const variants = {
        services: `
          <svg viewBox="0 0 260 160" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-full max-w-[240px] h-auto" aria-hidden="true">
            <rect x="14" y="18" width="144" height="124" rx="12" fill="#001428"/>
            <rect x="32" y="38" width="68" height="10" rx="5" fill="#97F5CC"/>
            <rect x="32" y="58" width="104" height="8" rx="4" fill="#B0C9E8" opacity="0.45"/>
            <rect x="32" y="74" width="88" height="8" rx="4" fill="#B0C9E8" opacity="0.3"/>
            <rect x="32" y="98" width="96" height="24" rx="6" fill="#006C4E"/>
            <circle cx="194" cy="64" r="40" fill="#97F5CC" opacity="0.45"/>
            <rect x="162" y="42" width="76" height="86" rx="12" fill="#FFFFFF" stroke="#C3C6CE" stroke-width="1.5"/>
            <path d="M185 84L196 95L218 72" stroke="#006C4E" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        `,
        about: `
          <svg viewBox="0 0 260 140" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-full max-w-[240px] h-auto" aria-hidden="true">
            <circle cx="72" cy="70" r="46" fill="#001428"/>
            <circle cx="132" cy="70" r="46" fill="#006C4E" opacity="0.88"/>
            <circle cx="192" cy="70" r="46" fill="#97F5CC" stroke="#006C4E" stroke-width="1.5"/>
            <text x="72" y="75" text-anchor="middle" fill="#FFFFFF" font-family="League Spartan, sans-serif" font-size="16" font-weight="700">2008</text>
            <text x="132" y="75" text-anchor="middle" fill="#FFFFFF" font-family="League Spartan, sans-serif" font-size="16" font-weight="700">35+</text>
            <text x="192" y="75" text-anchor="middle" fill="#003827" font-family="League Spartan, sans-serif" font-size="16" font-weight="700">ICAI</text>
          </svg>
        `,
        calculator: `
          <svg viewBox="0 0 260 150" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-full max-w-[230px] h-auto" aria-hidden="true">
            <rect x="30" y="14" width="120" height="122" rx="14" fill="#001428"/>
            <rect x="46" y="30" width="88" height="28" rx="6" fill="#0F2942" stroke="#97F5CC" stroke-width="1.2"/>
            <text x="124" y="49" text-anchor="end" fill="#97F5CC" font-family="Source Code Pro, monospace" font-size="14" font-weight="600">₹1,22,200</text>
            <rect x="46" y="70" width="24" height="20" rx="4" fill="#1D3B5C"/>
            <rect x="78" y="70" width="24" height="20" rx="4" fill="#1D3B5C"/>
            <rect x="110" y="70" width="24" height="20" rx="4" fill="#006C4E"/>
            <rect x="46" y="98" width="24" height="20" rx="4" fill="#1D3B5C"/>
            <rect x="78" y="98" width="24" height="20" rx="4" fill="#1D3B5C"/>
            <rect x="110" y="98" width="24" height="20" rx="4" fill="#97F5CC"/>
            <circle cx="194" cy="90" r="38" fill="#FFFFFF" stroke="#C3C6CE" stroke-width="1.5"/>
            <path d="M194 64A26 26 0 1 1 170 100" stroke="#006C4E" stroke-width="7" stroke-linecap="round"/>
            <path d="M170 100A26 26 0 0 1 194 64" stroke="#001428" stroke-width="7" stroke-linecap="round"/>
          </svg>
        `,
        blog: `
          <svg viewBox="0 0 260 150" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-full max-w-[230px] h-auto" aria-hidden="true">
            <rect x="24" y="22" width="150" height="108" rx="12" fill="#FFFFFF" stroke="#C3C6CE" stroke-width="1.5"/>
            <rect x="42" y="40" width="52" height="18" rx="9" fill="#97F5CC"/>
            <rect x="42" y="70" width="112" height="10" rx="5" fill="#001428"/>
            <rect x="42" y="88" width="88" height="8" rx="4" fill="#74777E" opacity="0.5"/>
            <rect x="42" y="104" width="68" height="8" rx="4" fill="#74777E" opacity="0.35"/>
            <circle cx="196" cy="54" r="32" fill="#001428"/>
            <path d="M185 54H207M196 43V65" stroke="#97F5CC" stroke-width="3" stroke-linecap="round"/>
          </svg>
        `,
        insights: `
          <svg viewBox="0 0 260 150" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-full max-w-[230px] h-auto" aria-hidden="true">
            <path d="M40 116H220" stroke="#001428" stroke-width="3" stroke-linecap="round"/>
            <path d="M56 54L130 22L204 54H56Z" fill="#001428"/>
            <rect x="68" y="58" width="18" height="54" rx="3" fill="#0F2942"/>
            <rect x="104" y="58" width="18" height="54" rx="3" fill="#006C4E"/>
            <rect x="140" y="58" width="18" height="54" rx="3" fill="#0F2942"/>
            <rect x="176" y="58" width="18" height="54" rx="3" fill="#006C4E"/>
            <circle cx="130" cy="40" r="6" fill="#97F5CC"/>
          </svg>
        `,
        contact: `
          <svg viewBox="0 0 260 150" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-full max-w-[230px] h-auto" aria-hidden="true">
            <rect x="26" y="24" width="166" height="104" rx="14" fill="#001428"/>
            <path d="M26 38L109 86L192 38" stroke="#97F5CC" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
            <circle cx="196" cy="100" r="28" fill="#006C4E"/>
            <path d="M186 100L193 107L208 92" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        `
      };
      return variants[variant] || variants.services;
    },

    /* Stylized Office Vector Map Header */
    officeVectorMap: function (city) {
      const isMumbai = city === 'mumbai';
      return `
        <svg viewBox="0 0 480 120" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-full h-28 object-cover" aria-hidden="true">
          <rect width="480" height="120" fill="${isMumbai ? '#EDF3F8' : '#ECF7F2'}"/>
          <path d="M0 36 H480 M0 78 H480 M90 0 V120 M210 0 V120 M340 0 V120" stroke="#C3C6CE" stroke-width="1.5" stroke-dasharray="4 4"/>
          <path d="M0 95 Q130 60 240 82 T480 50" stroke="${isMumbai ? '#001428' : '#006C4E'}" stroke-width="3" opacity="0.25"/>
          <circle cx="240" cy="62" r="26" fill="${isMumbai ? '#001428' : '#006C4E'}" opacity="0.14"/>
          <circle cx="240" cy="62" r="14" fill="${isMumbai ? '#001428' : '#006C4E'}"/>
          <circle cx="240" cy="62" r="5" fill="#97F5CC"/>
          <rect x="268" y="46" width="128" height="32" rx="8" fill="#FFFFFF" stroke="#C3C6CE"/>
          <text x="282" y="66" fill="#001428" font-family="Manrope, sans-serif" font-size="12" font-weight="600">${isMumbai ? 'Nariman Point' : 'Indiranagar 100ft Rd'}</text>
        </svg>
      `;
    },

    /* Category-Specific Engaging Vector Artwork for Individual Service Pages */
    serviceCategoryVector: function (category, title, badge) {
      if (category === 'tax') {
        return `
          <svg viewBox="0 0 320 200" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-full max-w-[300px] h-auto" aria-hidden="true">
            <rect x="12" y="16" width="212" height="164" rx="14" fill="#001428"/>
            <circle cx="196" cy="48" r="32" fill="#006C4E" opacity="0.28"/>
            <text x="30" y="44" fill="#97F5CC" font-family="Manrope, sans-serif" font-size="10" font-weight="700" letter-spacing="0.8">TAX &amp; GST DESK</text>
            <text x="30" y="72" fill="#FFFFFF" font-family="League Spartan, sans-serif" font-size="18" font-weight="700">${badge}</text>
            <rect x="30" y="90" width="156" height="8" rx="4" fill="#1D3B5C"/>
            <rect x="30" y="90" width="124" height="8" rx="4" fill="#97F5CC"/>
            <rect x="30" y="110" width="156" height="8" rx="4" fill="#1D3B5C"/>
            <rect x="30" y="110" width="142" height="8" rx="4" fill="#006C4E"/>
            <rect x="30" y="134" width="112" height="24" rx="6" fill="#006C4E"/>
            <text x="86" y="150" text-anchor="middle" fill="#FFFFFF" font-family="Manrope, sans-serif" font-size="10.5" font-weight="600">100% Verified</text>
            <g class="animate-float-slow">
              <rect x="186" y="48" width="122" height="118" rx="14" fill="#FFFFFF" stroke="#C3C6CE" stroke-width="1.3"/>
              <circle cx="247" cy="92" r="24" fill="#97F5CC" opacity="0.5"/>
              <path d="M247 73L262 79V92C262 102 255 110 247 113C239 110 232 102 232 92V79L247 73Z" fill="#001428"/>
              <path d="M241 92L245 96L253 88" stroke="#97F5CC" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
              <text x="247" y="136" text-anchor="middle" fill="#001428" font-family="League Spartan, sans-serif" font-size="12.5" font-weight="700">Zero Notice Risk</text>
              <text x="247" y="151" text-anchor="middle" fill="#43474D" font-family="Manrope, sans-serif" font-size="10">CA Reviewed</text>
            </g>
          </svg>
        `;
      }
      if (category === 'incorporation') {
        return `
          <svg viewBox="0 0 320 200" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-full max-w-[300px] h-auto" aria-hidden="true">
            <rect x="14" y="16" width="212" height="164" rx="14" fill="#001428"/>
            <path d="M50 66L120 34L190 66H50Z" fill="#97F5CC"/>
            <rect x="64" y="72" width="18" height="62" rx="3" fill="#FFFFFF"/>
            <rect x="98" y="72" width="18" height="62" rx="3" fill="#006C4E"/>
            <rect x="132" y="72" width="18" height="62" rx="3" fill="#FFFFFF"/>
            <rect x="166" y="72" width="18" height="62" rx="3" fill="#006C4E"/>
            <rect x="44" y="138" width="152" height="10" rx="5" fill="#97F5CC" opacity="0.85"/>
            <g class="animate-float-slow">
              <rect x="184" y="48" width="124" height="118" rx="14" fill="#FFFFFF" stroke="#C3C6CE" stroke-width="1.3"/>
              <circle cx="246" cy="92" r="24" fill="#97F5CC" opacity="0.5"/>
              <path d="M236 92L243 99L257 85" stroke="#006C4E" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
              <text x="246" y="134" text-anchor="middle" fill="#001428" font-family="League Spartan, sans-serif" font-size="12.5" font-weight="700">MCA &amp; Statutory</text>
              <text x="246" y="150" text-anchor="middle" fill="#43474D" font-family="Manrope, sans-serif" font-size="10">${badge}</text>
            </g>
          </svg>
        `;
      }
      return `
        <svg viewBox="0 0 320 200" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-full max-w-[300px] h-auto" aria-hidden="true">
          <rect x="14" y="16" width="212" height="164" rx="14" fill="#001428"/>
          <text x="32" y="44" fill="#97F5CC" font-family="Manrope, sans-serif" font-size="10" font-weight="700" letter-spacing="0.8">AUDIT &amp; CFO ADVISORY</text>
          <rect x="38" y="114" width="22" height="40" rx="4" fill="#1D3B5C"/>
          <rect x="74" y="96" width="22" height="58" rx="4" fill="#006C4E"/>
          <rect x="110" y="78" width="22" height="76" rx="4" fill="#97F5CC"/>
          <rect x="146" y="64" width="22" height="90" rx="4" fill="#FFFFFF"/>
          <path class="animate-draw-chart" d="M38 106 L85 88 L121 68 L157 52" stroke="#97F5CC" stroke-width="2.5" stroke-linecap="round"/>
          <g class="animate-float-slow">
            <rect x="184" y="48" width="124" height="118" rx="14" fill="#FFFFFF" stroke="#C3C6CE" stroke-width="1.3"/>
            <circle cx="246" cy="92" r="22" fill="none" stroke="#ECEEF0" stroke-width="5"/>
            <circle cx="246" cy="92" r="22" fill="none" stroke="#006C4E" stroke-width="5" stroke-dasharray="106 140" stroke-linecap="round" transform="rotate(-90 246 92)"/>
            <text x="246" y="96" text-anchor="middle" fill="#001428" font-family="League Spartan, sans-serif" font-size="11.5" font-weight="700">UDIN</text>
            <text x="246" y="134" text-anchor="middle" fill="#001428" font-family="League Spartan, sans-serif" font-size="12.5" font-weight="700">Partner-Led</text>
            <text x="246" y="150" text-anchor="middle" fill="#43474D" font-family="Manrope, sans-serif" font-size="10">${badge}</text>
          </g>
        </svg>
      `;
    },

    /* Partner Monogram SVG fallback */
    partnerAvatar: function (initials, name) {
      return `
        <svg viewBox="0 0 400 280" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-full h-72 object-cover" role="img" aria-label="${name}">
          <rect width="400" height="280" fill="#001428"/>
          <circle cx="320" cy="50" r="80" fill="#006C4E" opacity="0.35"/>
          <circle cx="80" cy="240" r="70" fill="#97F5CC" opacity="0.12"/>
          <circle cx="200" cy="126" r="56" fill="#0F2942" stroke="#97F5CC" stroke-width="2"/>
          <text x="200" y="140" text-anchor="middle" fill="#FFFFFF" font-family="League Spartan, sans-serif" font-size="36" font-weight="700">${initials}</text>
          <text x="200" y="220" text-anchor="middle" fill="#D1E4FF" font-family="Manrope, sans-serif" font-size="15" font-weight="600">${name}</text>
        </svg>
      `;
    }
  };
})(window);
