# CalcZoon (`https://calczoon.com/`) — Phase 1 SEO, GEO/AEO & AdSense Readiness Audit Report

**Audit Date:** December 17, 2026  
**Target Market:** **United Kingdom & United States (Tier-1 English Markets Only)** — USD (`$`) / GBP (`£`), US/UK English, and IRS/HMRC, 401(k)/Roth IRA/Stocks & Shares ISA/SIPP, CDC/NHS/AHA/ACOG, and US Customary / UK Imperial & Metric standards.  
**Repository Audited:** `C:\Users\qures\calczoon-fixed\Calczoon Fixed 01` at clean `HEAD` commit `f8a25e36`  
**Live Production Audited:** `https://calczoon.com/` (Vercel, Next.js 14.2.35 App Router SSG)  
**Scope:** **Phase 1 Audit Only** — Zero application code was modified.

---

## Executive Summary & Live-vs-Local Sync

Live `https://calczoon.com/` matches local git `HEAD` (`f8a25e36`): Next.js 14.2.35 App Router SSG serving **70 active routes** (**16** static/legal/hub pages, **25** interactive calculators, and **29** blog guides), with **69** indexable URLs in `sitemap.xml` (`/history` is correctly `noindex, nofollow`). An additional **29** legacy/unmounted view files remain in `src/views/` (16 removed calculators, 7 legacy/stub blog files, and 6 legacy page views), alongside 3 legacy Vite root files (`index.html`, `src/App.jsx`, `vite.config.js`).

### Top-Line Verdict
1. **Why Google AdSense Rejected `calczoon.com` Twice ("Low Value Content"):**  
   - **21 of 29 (72%) active blog guides are thin (<1,200 prose words)**, including **8 severe stubs (326–570 words)**, unparsed raw markdown (`**bold**`), UTF-8 mojibake (`â‚¹`, `Ã—`), and raw LaTeX tokens (`\frac`, `\sigma`).  
   - **Non-functioning interactive forms:** `/contact` (`src/views/Contact.jsx`) and `src/components/NewsletterCTA.jsx` simulate submission with `setTimeout` / toast reset without sending data to a backend or email endpoint.  
   - **Visual & Brand Asset Failures:** 5 referenced PNG assets (`/favicon-32x32.png`, `/favicon-16x16.png`, `/apple-touch-icon.png`, `/og-preview.png`, `/logo.png`) do not exist in `public/` (returning `200 text/html` Next.js fallback HTML instead of `image/png`), and `public/calczoon-logo.png` used in `Footer.jsx` and `Header.jsx` is a **92-byte 1x1 pixel stub**.  
   - **SSR `opacity:0` Rendering:** Framer Motion `initial={{ opacity: 0 }}` hides `<article>` and heading content in the initial SSR HTML across hub pages and 22+ blog posts (`style="opacity:0"`).  
   - **Regional Misalignment for Tier-1 UK/US Monetization:** Core financial pages (`SipCalculator.jsx`, `SipCalculatorGuide.jsx`, `LoanCalculator.jsx`, `CurrencyConverter.jsx`) contain `₹`/INR/Rupee, `Nifty`, India-centric "SIP" (Systematic Investment Plan) framing, and "EMI" terminology instead of UK/US Dollar-Cost/Pound-Cost Averaging, 401(k)/Roth IRA/ISA, and APR loan amortization.

---

## 1. Technical SEO Audit

| Area | Live / Local Finding | Status |
| :--- | :--- | :--- |
| **Live vs. Local Sync** | Live `https://calczoon.com/` (`69` sitemap URLs, `/history` `noindex, nofollow`, `google-adsense-account: ca-pub-1668581059091583`, no active `adsbygoogle` script) matches `HEAD` `f8a25e36`. | Pass (Synced) |
| **HTTPS & Security Headers** | Live site enforces HTTPS with `Strict-Transport-Security`, `X-Content-Type-Options: nosniff`, and `Referrer-Policy: strict-origin-when-cross-origin` (`vercel.json`). | Pass |
| **Indexation & `noindex`** | All 69 core routes are indexable (`200 OK`, no `X-Robots-Tag: noindex`). `/history` properly renders `<meta name="robots" content="noindex, nofollow"/>`. | Pass |
| **`robots.txt` Shadowing (`TECH-03`)** | `src/app/robots.js` overrides `public/robots.txt`. Live `https://calczoon.com/robots.txt` serves only 5 lines (`Disallow: /history`), stripping all AI crawler allowances (`OAI-SearchBot`, `GPTBot`, `ClaudeBot`, `PerplexityBot`, `Google-Extended`) and query-string crawl-budget rules (`/*?utm_`, `/*?share=`) present in `public/robots.txt`. | **High** |
| **`sitemap.xml` (`TECH-04`)** | `src/app/sitemap.js` includes all 69 indexable routes (0 `/history`, 0 301s), **but** sets `lastModified: new Date().toISOString()` on every build for every URL, destroying crawl-prioritization signals. `public/sitemap.xml.phase3a.bak` is leftover clutter. | **Medium** |
| **SSR `opacity:0` (`TECH-01`)** | Framer Motion `initial={{ opacity: 0 }}` causes initial SSR HTML to output `style="opacity:0"` (25 occurrences on `/` alone, plus all 4 category hubs, `/contact`, `/history`, `/lifestyle/discount-calculator`, and 19+ blog views). Delays LCP and hurts automated AdSense/crawler rendering checks. | **Critical** |
| **Dual Conflicting GA4 & Consent (`TECH-02`)** | `src/app/layout.jsx` unconditionally loads `G-8S1TR6NVS5` before user consent, while `src/components/CookieConsent.jsx` injects a second, different GA4 ID (`G-Q04GC32XEX`) upon "Accept All". Violates UK GDPR / PECR and duplicates analytics/script overhead. | **High** |
| **Broken Icons, OG Images & 92-Byte Logo (`TECH-05`)** | `src/app/layout.jsx` references `/favicon-32x32.png`, `/favicon-16x16.png`, `/apple-touch-icon.png`; 20+ blog `BlogPosting` schemas reference `/og-preview.png` and `/logo.png`. None exist in `public/` (live URLs return `200 text/html` fallback HTML). `public/calczoon-logo.png` is **92 bytes (1x1 px)** while `public/calczoon-logo-full.png` (49,808 bytes) exists. | **Critical** |
| **Render-Blocking Google Font (`TECH-05`)** | `src/app/layout.jsx` uses external `<link href="https://fonts.googleapis.com/css2?family=Inter...">` instead of `next/font/google` self-hosted optimization. | **Medium** |
| **Canonicals & Redirects (`TECH-06`)** | Live `/` outputs `<link rel="canonical" href="https://calczoon.com"/>` (no trailing slash), whereas `src/app/page.jsx` declares `https://calczoon.com/` and `orgSchema` uses `https://calczoon.com/`. `/tools -> /calculators` is duplicated in both `next.config.mjs` and `vercel.json`. | **Medium** |
| **Legacy Vite & Dead Files** | Root `index.html`, `src/App.jsx`, `vite.config.js`, and 29 unmounted files in `src/views/` (plus `public/.htaccess`, `public/_redirects`, `public/sitemap.xml.phase3a.bak`) create maintenance confusion. | **Low** |

---

## 2. On-Page SEO Audit

### Summary of On-Page Findings
- **Missing 25th Calculator on Hubs & Homepage (`ONPAGE-01`):** `/health/pregnancy-due-date-calculator` is active in `calculatorRegistry.js` and `sitemap.xml`, and appears in `HealthCalculators.jsx` and `Sitemap.jsx`, **but is missing** from `Home.jsx` featured grids and `src/components/CalculatorsList.jsx` (which is shared by `/calculators` and hubs), leaving it with only 3 inbound links.
- **Internal Links Pointing to 301 Redirects (`ONPAGE-02`):** **7 internal links** across 5 active blog views point to 301-redirected legacy paths instead of canonical `/category/slug` URLs:
  - `src/views/blog/BodyFatBlog.jsx` -> `/body-fat` (301 -> `/health/body-fat-calculator`)
  - `src/views/blog/MortgageBlog.jsx` -> `/mortgage` (301 -> `/financial/mortgage-calculator`)
  - `src/views/blog/TriangleBlog.jsx` -> `/triangle` (301 -> `/math/triangle-calculator`)
  - `src/views/blog/PercentageBlog.jsx` -> `/percentage` and `/math/triangle-area-calculator` (301s -> `/math/percentage-calculator`, `/math/triangle-calculator`)
  - `src/views/blog/FractionBlog.jsx` -> `/fraction` and `/math/triangle-area-calculator` (301s -> `/math/fraction-calculator`, `/math/triangle-calculator`)
- **Zero Calculator-to-Blog Internal Links (`ONPAGE-03`):** **0 of 25** active calculator pages link to any `/blog/*` guide.
- **Orphan & Near-Orphan Pages (`ONPAGE-04`):**
  - **0 inbound links** (outside `/blog` pagination/listing or `sitemap.xml`): `/partners`, `/scientific-references`, `/sitemap`, `/history`, plus **15 blog posts** (`/blog/financial-wellness-guide`, `/blog/top-financial-calculators-for-financial-planning`, `/blog/simplifying-complex-math`, `/blog/mortgage-payoff-guide`, `/blog/savings-goal-guide`, `/blog/calories-burned-guide`, `/blog/retirement-planning-guide`, `/blog/freelancer-tax-guide`, `/blog/water-intake-guide`, `/blog/debt-to-income-guide`, `/blog/crypto-profit-guide`, `/blog/pregnancy-health-guide`, `/blog/vat-tax-guide`, `/blog/investment-roi-guide-advanced`, `/blog/salary-negotiation-guide`). Note: `RelatedBlogs.jsx` also omits many newer posts.
- **Heading Hierarchy Violations (`ONPAGE-05`):** **6 active routes** skip heading levels:
  - `/contact` (`src/views/Contact.jsx`): `H1 -> H3`
  - `/history` (`src/views/History.jsx`): `H1 -> H3`
  - `/math/scientific-calculator` (`src/views/calculators/math/ScientificCalculator.jsx`): `H2 -> H4`
  - `/lifestyle/discount-calculator` (`src/views/calculators/other/DiscountCalculator.jsx`): `H2 -> H4`
  - `/blog/sip-calculator-guide` (`src/views/blog/SipCalculatorGuide.jsx`): `H2 -> H4`
  - `/blog/water-intake-guide` (`src/views/blog/WaterIntakeGuide.jsx`): `H2 -> H4`
- **Meta Description & Title Issues (`ONPAGE-06`):** `/about` meta description is only **20 characters** (`src/app/about/page.jsx`). Several titles exceed 60–64 chars (e.g., `/blog/body-fat-percentage-guide` and `/blog/vat-tax-guide` at **66 chars**).
- **Image Attributes (`ONPAGE-07`):** 10 newer blog views (`RetirementPlanningGuide.jsx` through `SalaryNegotiationGuide.jsx`) render hero `<img>` tags without explicit `width` and `height` attributes (CLS risk). `Footer.jsx` renders `/calczoon-logo.png` (the 92-byte 1x1 px stub) with `800x400`.
- **Orphaned Guides for Deleted Calculators (`ONPAGE-08`):** 8 active blog posts cover calculators that were removed and 301-redirected in `next.config.mjs` (`/blog/mortgage-payoff-guide`, `/blog/retirement-planning-guide` partially, `/blog/freelancer-tax-guide`, `/blog/debt-to-income-guide`, `/blog/crypto-profit-guide`, `/blog/vat-tax-guide`, `/blog/investment-roi-guide-advanced`, `/blog/salary-negotiation-guide`). Most link to `/financial-calculators` or `/financial/compound-interest-calculator`, `/financial/mortgage-calculator`, `/financial/savings-calculator`, `/math/percentage-calculator`, which is valid, **except** they must clearly frame the active calculators on CalcZoon rather than pretending a deleted tool exists on-site.

---

## 3. Content Audit & Exact Rendered Word Counts

> Word counts below measure **actual rendered prose words** across each mounted view and its imported UI sections (excluding JSX tags, CSS classes, imports, and JS boilerplate) at clean `HEAD` (`f8a25e36`).

### 3A. Static, Legal & Category Hub Pages (16 Pages)

| Route | View File | Prose Words | H1 | H2 | Title Len | Desc Len | Status (<600w Flag) |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| `/` | `src/views/Home.jsx` | **1,432** | 1 | 4 | 54 | 149 | Pass |
| `/about` | `src/views/About.jsx` | **723** | 1 | 5 | 48 | **20** | Pass words (Desc too short) |
| `/blog` | `src/views/Blog.jsx` | **955** | 1 | 1 | 59 | 148 | Pass |
| `/scientific-references` | `src/views/ScientificReferences.jsx` | **773** | 1 | 1 | 43 | 120 | Pass |
| `/privacy` | `src/views/Privacy.jsx` | **540** | 1 | 5 | 25 | 155 | **FLAG (<600w)** + AdSense GDPR/CCPA gaps |
| `/calculators` | `src/views/Calculators.jsx` | **456** | 1 | 1 | 60 | 137 | **FLAG (<600w)** |
| `/financial-calculators` | `src/views/calculators/FinancialCalculators.jsx` | **438** | 1 | 2 | 44 | 158 | **FLAG (<600w)** |
| `/health-fitness-calculators` | `src/views/calculators/HealthCalculators.jsx` | **428** | 1 | 2 | 48 | 132 | **FLAG (<600w)** |
| `/lifestyle-everyday-calculators` | `src/views/calculators/LifestyleCalculators.jsx` | **380** | 1 | 2 | 43 | 146 | **FLAG (<600w)** |
| `/math-science-calculators` | `src/views/calculators/MathCalculators.jsx` | **360** | 1 | 2 | 46 | 147 | **FLAG (<600w)** |
| `/terms-of-service` | `src/views/TermsAndConditions.jsx` | **359** | 1 | 7 | 27 | 143 | **FLAG (<600w)** |
| `/disclaimer` | `src/views/Disclaimer.jsx` | **355** | 1 | 4 | 21 | 154 | **FLAG (<600w)** |
| `/sitemap` | `src/views/Sitemap.jsx` | **307** | 1 | 1 | 23 | 103 | **FLAG (<600w)** |
| `/contact` | `src/views/Contact.jsx` | **261** | 1 | 0 | 21 | 110 | **FLAG (<600w)** + Fake form |
| `/partners` | `src/views/Partners.jsx` | **208** | 1 | 4 | 31 | 126 | **FLAG (<600w)** (Thin stub) |
| `/history` | `src/views/History.jsx` | **90** | 1 | 0 | 30 | 139 | Excluded (`noindex, nofollow`) |

### 3B. Active Calculators (25 Pages — All Pass >=600w, Regional & Schema Issues Flagged)

| Route | Prose Words | H1 | H2 | Tables | Title Len | Desc Len | UK/US Tier-1 & Technical Flags |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| `/health/bmi-calculator` | **1,474** | 1 | 9 | 1 | 55 | 137 | FAQ parity mismatch (`calculatorSchemas.js`); 0 blog links |
| `/health/tdee-calculator` | **2,202** | 1 | 9 | 1 | 58 | 135 | FAQ parity mismatch; 0 blog links |
| `/health/macro-calculator` | **1,728** | 1 | 8 | 1 | 56 | 128 | FAQ parity mismatch; 0 blog links |
| `/health/body-fat-calculator` | **1,677** | 1 | 6 | 1 | 60 | 112 | FAQ parity mismatch; 0 blog links |
| `/health/calories-burned-calculator` | **1,682** | 1 | 9 | 1 | 61 | 120 | FAQ parity mismatch; 0 blog links |
| `/health/water-intake-calculator` | **1,783** | 1 | 9 | 1 | 57 | 109 | FAQ parity mismatch; 0 blog links |
| `/health/pregnancy-due-date-calculator` | **1,503** | 1 | 2 | 1 | 56 | 139 | Missing from `Home.jsx` & `CalculatorsList.jsx`; 0 blog links |
| `/financial/mortgage-calculator` | **1,482** | 1 | 9 | 1 | 60 | 125 | Mentions `SIP`, `EMI`; FAQ parity mismatch; 0 blog links |
| `/financial/loan-calculator` | **1,393** | 1 | 9 | 1 | 55 | 123 | **14x `EMI` / Equated Monthly Installment** (reframe to US/UK APR); 0 blog links |
| `/financial/compound-interest-calculator` | **1,270** | 1 | 9 | 1 | 58 | 105 | Mentions `SIP`, `EMI`; FAQ parity mismatch; 0 blog links |
| `/financial/currency-converter` | **1,622** | 1 | 8 | 1 | 62 | 112 | Contains `₹` & `INR`/`Rupee` examples; 0 blog links |
| `/financial/savings-calculator` | **1,501** | 1 | 9 | 1 | 60 | 107 | Mentions `SIP`; FAQ parity mismatch; 0 blog links |
| `/financial/retirement-calculator` | **1,617** | 1 | 9 | 1 | 63 | 127 | Mentions `SIP`; FAQ parity mismatch; 0 blog links |
| `/financial/sip-calculator` | **1,617** | 1 | 8 | 1 | 60 | 114 | **45x `SIP`**, `₹` (2x), `INR` (3x), `Nifty` (India-centric; reframe for US/UK DCA/PCA!) |
| `/math/percentage-calculator` | **1,482** | 1 | 8 | 1 | 61 | 122 | FAQ parity mismatch; 0 blog links |
| `/math/fraction-calculator` | **1,302** | 1 | 8 | 1 | 56 | 114 | FAQ parity mismatch; 0 blog links |
| `/math/scientific-calculator` | **1,835** | 1 | 8 | 1 | 61 | 120 | Heading skip `H2->H4`; FAQ parity mismatch; 0 blog links |
| `/math/triangle-calculator` | **1,452** | 1 | 9 | 1 | 59 | 132 | 0 blog links |
| `/math/statistics-calculator` | **1,395** | 1 | 8 | 1 | 62 | 112 | 0 blog links |
| `/lifestyle/age-calculator` | **1,636** | 1 | 8 | 1 | 60 | 116 | FAQ parity mismatch; 0 blog links |
| `/lifestyle/discount-calculator` | **1,673** | 1 | 8 | 1 | 63 | 116 | `opacity:0` SSR; Heading skip `H2->H4`; FAQ mismatch; 0 blog links |
| `/lifestyle/tip-calculator` | **1,712** | 1 | 8 | 1 | 60 | 113 | FAQ parity mismatch; 0 blog links |
| `/lifestyle/date-calculator` | **1,727** | 1 | 8 | 1 | 62 | 110 | FAQ parity mismatch; 0 blog links |
| `/lifestyle/unit-converter` | **1,734** | 1 | 8 | 1 | 56 | 121 | FAQ parity mismatch; 0 blog links |
| `/lifestyle/fuel-cost-calculator` | **1,687** | 1 | 8 | 1 | 57 | 119 | FAQ parity mismatch; 0 blog links |

### 3C. Active Blog Posts (29 Posts — **21 FAIL <1,200w**, Only 8 Pass)

| Route | View File | Prose Words | Tables | FAQs | Formatting, Schema & Regional Defects |
| :--- | :--- | :---: | :---: | :---: | :--- |
| `/blog/loan-calculator-guide` | `LoanBlog.jsx` | **326** | 0 | 0 | **CRITICAL (<600w)**; 92B logo; no FAQ |
| `/blog/top-financial-calculators-for-financial-planning` | `FinancialBlog.jsx` | **356** | 0 | 0 | **CRITICAL (<600w)**; 92B logo; no FAQ |
| `/blog/compound-interest-guide` | `CompoundInterestBlog.jsx` | **403** | 0 | 0 | **CRITICAL (<600w)**; 92B logo; no FAQ |
| `/blog/simplifying-complex-math` | `MathBlog.jsx` | **424** | 0 | 0 | **CRITICAL (<600w)**; 92B logo; no FAQ |
| `/blog/tdee-calculator-guide` | `TdeeBlog.jsx` | **448** | 0 | 0 | **CRITICAL (<600w)**; 92B logo; no FAQ |
| `/blog/financial-wellness-guide` | `FinancialWellnessGuide.jsx` | **453** | 0 | 0 | **CRITICAL (<600w)**; 92B logo; `SIP` ref; no FAQ |
| `/blog/macro-calculator-guide` | `MacroCalculatorGuide.jsx` | **478** | 0 | 0 | **CRITICAL (<600w)**; 92B logo; no FAQ |
| `/blog/understanding-bmi` | `BmiCalculatorGuide.jsx` | **570** | 1 | 0 | **CRITICAL (<600w)**; `/logo.png` 404; no FAQ |
| `/blog/sip-calculator-guide` | `SipCalculatorGuide.jsx` | **609** | 0 | 0 | **FAIL (<1,200w)**; mojibake `â‚¹` + `Rupee` + 28x `SIP`; H2->H4; `/og-preview.png` & `/logo.png` 404 |
| `/blog/fuel-cost-guide` | `FuelCostBlog.jsx` | **696** | 0 | 5 | **FAIL (<1,200w)**; missing `FAQPage` schema; 404 schema imgs |
| `/blog/mortgage-payoff-guide` | `MortgageBlog.jsx` | **704** | 0 | 5 | **FAIL (<1,200w)**; 301 link `/mortgage`; missing `FAQPage` schema; 404 imgs |
| `/blog/savings-goal-guide` | `SavingsBlog.jsx` | **733** | 0 | 5 | **FAIL (<1,200w)**; 4 raw LaTeX tokens; `SIP` ref; missing `FAQPage` schema; 404 imgs |
| `/blog/statistics-calculator-guide` | `StatisticsBlog.jsx` | **741** | 0 | 5 | **FAIL (<1,200w)**; 3 raw LaTeX tokens; missing `FAQPage` schema; 404 imgs |
| `/blog/body-fat-percentage-guide` | `BodyFatBlog.jsx` | **769** | 0 | 5 | **FAIL (<1,200w)**; 301 link `/body-fat`; missing `FAQPage` schema; 404 imgs |
| `/blog/calories-burned-guide` | `CaloriesBurnedBlog.jsx` | **775** | 0 | 5 | **FAIL (<1,200w)**; missing `FAQPage` schema; 404 imgs |
| `/blog/retirement-planning-guide` | `RetirementPlanningGuide.jsx` | **889** | 1 | 0 | **FAIL (<1,200w)**; no FAQ; no img width/height; 404 schema imgs |
| `/blog/freelancer-tax-guide` | `FreelancerTaxGuide.jsx` | **923** | 1 | 0 | **FAIL (<1,200w)**; no FAQ; no img width/height; 404 schema imgs |
| `/blog/age-calculator-guide` | `AgeBlog.jsx` | **946** | 0 | 5 | **FAIL (<1,200w)**; missing `FAQPage` schema; 404 schema imgs |
| `/blog/fraction-calculator-guide` | `FractionBlog.jsx` | **989** | 0 | 5 | **FAIL (<1,200w)**; **5x raw `**` markdown**; 2x 301 links; missing `FAQPage` schema; 404 imgs |
| `/blog/percentage-calculator-guide` | `PercentageBlog.jsx` | **1,004** | 0 | 5 | **FAIL (<1,200w)**; **5x raw `**` markdown**; 2x 301 links; missing `FAQPage` schema; 404 imgs |
| `/blog/triangle-area-guide` | `TriangleBlog.jsx` | **1,048** | 0 | 5 | **FAIL (<1,200w)**; **4x raw `**` markdown**; `Ã—` mojibake; 301 link `/triangle`; missing `FAQPage` schema; 404 imgs |
| `/blog/vat-tax-guide` | `VatTaxGuide.jsx` | **1,245** | 3 | 0 | Pass words; missing `FAQPage` schema; no img dims; 404 schema imgs |
| `/blog/crypto-profit-guide` | `CryptoProfitGuide.jsx` | **1,275** | 1 | 0 | Pass words; 1 LaTeX token; missing `FAQPage` schema; 404 schema imgs |
| `/blog/debt-to-income-guide` | `DebtToIncomeGuide.jsx` | **1,401** | 2 | 0 | Pass words; missing `FAQPage` schema; no img dims; 404 schema imgs |
| `/blog/discount-shopping-guide` | `DiscountShoppingGuide.jsx` | **1,599** | 1 | 0 | Pass words; missing `FAQPage` schema; no img dims; 404 schema imgs |
| `/blog/pregnancy-health-guide` | `PregnancyHealthGuide.jsx` | **1,698** | 1 | 0 | Pass words; truncated JSON-LD `description`; no FAQ; 404 schema imgs |
| `/blog/water-intake-guide` | `WaterIntakeGuide.jsx` | **1,786** | 1 | 0 | Pass words; truncated JSON-LD `description`; H2->H4; missing `FAQPage` schema; 404 schema imgs |
| `/blog/investment-roi-guide-advanced` | `InvestmentRoiGuide.jsx` | **2,983** | 3 | 5+ | Pass words & schemas; **10x raw LaTeX tokens**; `SIP` ref; no img dims |
| `/blog/salary-negotiation-guide` | `SalaryNegotiationGuide.jsx` | **3,593** | 3 | 5+ | Pass words & schemas; **2x raw LaTeX tokens**; `SIP` ref; no img dims |

---

## 4. Keyword Strategy & 20 Low-Competition UK & USA (Tier-1) Keywords

### Current Keyword Gaps (UK & USA Tier-1)
- Over-indexation on non-Tier-1 or generic terms (`SIP` / `EMI` / `₹` / `INR` / `Nifty`) instead of high-CPM US & UK search intent: **401(k)**, **Roth IRA**, **Stocks & Shares ISA**, **SIPP**, **Dollar-Cost / Pound-Cost Averaging**, **US 30-year fixed vs. UK 10% mortgage overpayment**, **APR vs. nominal rate**, **US Customary vs. UK Imperial MPG/ounces**, and **IRS/HMRC freelancer & VAT/sales tax**.
- Missing mid-funnel comparison and formula-accuracy articles that earn featured snippets and AI Overviews citations.

### 20 Low-Competition UK & USA Tier-1 Target Keywords (15 New Blog Guides + 5 Calculators)

| # | Target Keyword (UK & USA Tier-1) | Search Intent | Target URL | UK / US Content Angle |
| :---: | :--- | :--- | :--- | :--- |
| **1** | `mid-market exchange rate vs bank markup` | Informational / Commercial | `/blog/mid-market-exchange-rate-vs-bank-markup` *(New 1,200w+)* | Calculate hidden FX spreads on USD/GBP/EUR wires & avoid Dynamic Currency Conversion traps; links to `/financial/currency-converter`. |
| **2** | `how much extra mortgage payment saves in interest` | Informational | `/blog/extra-mortgage-payment-interest-savings` *(New 1,200w+)* | US 30-yr fixed biweekly/extra principal math ($) vs. UK 10% annual overpayment allowance (£); links to `/financial/mortgage-calculator`. |
| **3** | `401k vs roth ira vs uk stocks and shares isa` | Informational | `/blog/us-401k-roth-ira-vs-uk-isa-investing` *(New 1,200w+)* | Compare US pre-tax/Roth compounding ($) and UK ISA/SIPP (£20,000 allowance) tax drag; links to `/financial/retirement-calculator`. |
| **4** | `dollar cost averaging vs lump sum investing` | Informational | `/blog/dollar-cost-averaging-vs-lump-sum-guide` *(New 1,200w+)* | US S&P 500 DCA ($) and UK FTSE/Global index Pound-Cost Averaging (£) volatility math; links to `/financial/sip-calculator`. |
| **5** | `apr vs interest rate personal loan calculator` | Informational | `/blog/apr-vs-interest-rate-personal-loans` *(New 1,200w+)* | Truth in Lending (US) & FCA Representative APR (UK) fee-inclusive borrowing math; links to `/financial/loan-calculator`. |
| **6** | `how to calculate net profit margin and markup` | Informational / Commercial | `/blog/profit-margin-vs-markup-formula` *(New 1,200w+)* | US/UK small business pricing formulas, gross vs. net margin, and retail markup tables; links to `/math/percentage-calculator`. |
| **7** | `high yield savings account apy vs uk aer` | Informational | `/blog/hysa-apy-vs-uk-aer-savings-guide` *(New 1,200w+)* | Daily/monthly compounding math comparing US FDIC-insured HYSA APY ($) vs. UK Cash ISA AER (£); links to `/financial/savings-calculator`. |
| **8** | `met values exercise chart calories burned` | Informational | `/blog/met-values-exercise-chart-guide` *(New 1,200w+)* | Compendium of Physical Activities MET tables for US/UK workouts in lbs & kg; links to `/health/calories-burned-calculator`. |
| **9** | `mifflin st jeor vs katch mcardle tdee formula` | Informational | `/blog/mifflin-st-jeor-vs-katch-mcardle-bmr` *(New 1,200w+)* | Clinical BMR accuracy breakdown using US lbs/inches and UK stone/kg benchmarks; links to `/health/tdee-calculator`. |
| **10** | `us navy body fat formula accuracy vs dexa` | Informational | `/blog/us-navy-body-fat-formula-accuracy` *(New 1,200w+)* | Circumference measurement protocol, ACE/NHS healthy ranges, and DEXA error margins; links to `/health/body-fat-calculator`. |
| **11** | `protein intake for fat loss per pound vs kg` | Informational | `/blog/protein-intake-fat-loss-macro-guide` *(New 1,200w+)* | Evidence-based g/lb and g/kg macro targets for muscle retention in a calorie deficit; links to `/health/macro-calculator`. |
| **12** | `pregnancy due date ivf transfer vs lmp naegele` | Informational | `/blog/pregnancy-due-date-naegele-vs-ivf-guide` *(New 1,200w+)* | ACOG & NHS gestational dating comparison: Naegele's Rule vs. Day-3/Day-5 IVF embryo transfer; links to `/health/pregnancy-due-date-calculator`. |
| **13** | `uk mpg vs us mpg fuel cost conversion` | Informational | `/blog/uk-mpg-vs-us-mpg-fuel-cost-guide` *(New 1,200w+)* | Why UK Imperial gallon (4.546L) differs from US gallon (3.785L), plus GBP/litre & USD/gallon road trip math; links to `/lifestyle/fuel-cost-calculator`. |
| **14** | `us tipping etiquette vs uk service charge` | Informational | `/blog/us-tipping-vs-uk-service-charge-guide` *(New 1,200w+)* | Pre-tax vs. post-tax tipping math in the US (15%–22%) vs. UK discretionary 12.5% service charge; links to `/lifestyle/tip-calculator`. |
| **15** | `standard deviation sample vs population formula` | Informational | `/blog/sample-vs-population-standard-deviation` *(New 1,200w+)* | Bessel's correction (`n - 1` vs `N`) with worked US/UK exam & finance examples; links to `/math/statistics-calculator`. |
| **16** | `free mortgage amortization calculator with extra payments` | Transactional-Tool | `/financial/mortgage-calculator` *(Existing)* | Target US/UK homeowners modeling principal curtailment, PMI/LTV, and payoff dates. |
| **17** | `compound interest calculator monthly contribution` | Transactional-Tool | `/financial/compound-interest-calculator` *(Existing)* | Highlight USD `$` and GBP `£` monthly compounding schedules for 401(k) & ISA savers. |
| **18** | `tdee calculator mifflin st jeor macros` | Transactional-Tool | `/health/tdee-calculator` *(Existing)* | Target US/UK fitness users seeking exact maintenance & deficit calorie targets. |
| **19** | `us navy body fat percentage calculator` | Transactional-Tool | `/health/body-fat-calculator` *(Existing)* | Target US/UK users measuring waist/neck/hip in inches or cm without calipers. |
| **20** | `pregnancy due date calculator by lmp and conception` | Transactional-Tool | `/health/pregnancy-due-date-calculator` *(Existing)* | Target US/UK expectant parents using LMP, cycle length, and ACOG/NHS trimester milestones. |

---

## 5. GEO / AEO (AI Search & E-E-A-T) Audit

1. **AI Crawler Access (`robots.txt` & `llms.txt`) (`GEO-04`):**
   - `src/app/robots.js` blocks AI-specific directives in `public/robots.txt`.
   - `public/llms.txt` is **severely corrupted**: contains `https://calczoon.com/https://calczoon.com/`, lists `/404`, `/testimonials`, `/tools`, `/history`, and 16 deleted calculators, and truncates descriptions mid-sentence (`debunking the`, `how it`).
2. **Calculator `FAQPage` Schema Mismatch (`GEO-01`):** `src/data/calculatorSchemas.js` injects `FAQPage` JSON-LD whose questions/answers **do not match** the visible `faqItems` rendered in 20+ calculator views (e.g., `BmiCalculator.jsx`, `TdeeCalculator.jsx`, `MacroCalculator.jsx`, `LoanCalculator.jsx`, `SavingsCalculator.jsx`, `RetirementCalculator.jsx`). Visible/schema mismatch violates Google structured-data guidelines.
3. **Broken Schema Images & Truncated Descriptions (`GEO-02`):** 20+ blog `BlogPosting` schemas point to 404 `/og-preview.png` and `/logo.png`, or the 92-byte `/calczoon-logo.png`. `WaterIntakeGuide.jsx` and `PregnancyHealthGuide.jsx` have truncated JSON-LD `description` strings.
4. **Missing `FAQPage` JSON-LD on Blogs (`GEO-03`):** 16 blog views render visible FAQs (or lack them) without `FAQPage` JSON-LD schema.
5. **Direct Answer & E-E-A-T Signals (`GEO-05`):** Calculator and blog pages lack a standardized 40–60 word "Direct Answer & Formula Summary" block at the top of the page, visible editorial review attribution, and contextual links to `/scientific-references` and `/about`.

---

## 6. AdSense Readiness Audit

**Diagnosis of Two "Low Value Content" Rejections:**
Google AdSense's automated and manual reviewers evaluate site-wide content depth, originality, functional completeness, and user trust:
1. **21 of 29 blog posts are thin (<1,200w)** with 8 under 600 words, raw `**` markdown, mojibake, and raw LaTeX — signaling unfinished/auto-generated content.
2. **8 of 15 non-home static/hub pages are <600 words** (`/partners` 208w, `/contact` 261w, `/sitemap` 307w, `/disclaimer` 355w, `/terms-of-service` 359w, `/math-science-calculators` 360w, `/lifestyle-everyday-calculators` 380w, `/privacy` 540w).
3. **Broken/Fake Interactive Forms (`ADSENSE-01`):** `/contact` and `NewsletterCTA.jsx` pretend to submit forms via `setTimeout`/toast without actually delivering inquiries.
4. **Broken Brand Assets:** 1x1 px 92-byte `calczoon-logo.png` in Footer/Header and 404 `favicon`/`og-preview.png`/`logo.png` assets look like an incomplete template site.
5. **SSR `opacity:0` Wrappers:** Hiding main page content at `opacity: 0` in initial HTML degrades automated DOM/visual quality scoring.

### AdSense Policy Compliance Checklist

| Policy Requirement | Current Status | Action Required |
| :--- | :--- | :--- |
| **Sufficient Original Content** | **FAIL** (21 thin blogs, 12 thin hubs/static pages) | Expand all 21 thin blogs to 1,200+ words; expand hubs/static pages to 600+ words; add 15 new UK/US 1,200+ word guides. |
| **About / Contact / Privacy / Terms / Disclaimer** | **PARTIAL FAIL** (`/contact` form is simulated; `/privacy` lacks explicit Google AdSense DART/personalized ads & UK GDPR/US state opt-out disclosures) | Wire `/contact` to a working email/API handler or clear direct mailto; update `/privacy` with AdSense cookie/vendor disclosures (`adssettings.google.com`, `aboutads.info`); expand `/terms-of-service` & `/disclaimer`. |
| **Clear Navigation & Complete Site** | **PARTIAL FAIL** (broken 92B logo, 301 internal links, missing 25th calculator on hubs) | Fix brand icons/logos, fix 301 internal links, link all 25 calculators and all blogs cleanly. |
| **No Policy-Violating / Copied Content / Fake Claims** | **PASS** (fake address & `Ltd` removed in `c6b85388`; real email `calczy2025@gmail.com` in `7ffc8a1e`) | Keep clean; ensure no fake author personas or unverified medical/financial guarantees. |
| **`ads.txt` & AdSense Meta** | **PASS** (`public/ads.txt` valid for `pub-1668581059091583`; AdSense script kept off until approval) | Keep `adsbygoogle.js` disabled during fixes until site is clean and re-submitted. |

---

## 7. Complete Prioritized Issue Ledger

| ID | Severity | URL(s) & File Path(s) | Current Defect | Exact Fix Needed & Owner |
| :--- | :--- | :--- | :--- | :--- |
| `TECH-01` | **Critical** | `/`, hubs, `/contact`, `/lifestyle/discount-calculator`, 19+ blogs (`src/views/**`) | Framer Motion `initial={{ opacity: 0 }}` outputs `style="opacity:0"` in SSR HTML. | Remove `initial={{ opacity: 0 }}` (use `initial={false}` or plain HTML/CSS) on all above-the-fold and `<article>` wrappers. **Owner:** `@onpage` |
| `TECH-02` | **High** | Site-wide (`src/app/layout.jsx`, `src/components/CookieConsent.jsx`) | `layout.jsx` fires GA4 `G-8S1TR6NVS5` before consent; `CookieConsent.jsx` loads a second ID `G-Q04GC32XEX`. | Consolidate to one GA4 ID (`G-8S1TR6NVS5`) gated behind consent (or Google Consent Mode v2). **Owner:** `@onpage` |
| `TECH-03` | **High** | `/robots.txt` (`src/app/robots.js`, `public/robots.txt`) | `src/app/robots.js` shadows `public/robots.txt`, dropping AI crawler allow rules and query-param disallows. | Update `src/app/robots.js` to include AI bots (`OAI-SearchBot`, `GPTBot`, `ClaudeBot`, `PerplexityBot`, `Google-Extended`) and query disallows. **Owner:** `@onpage` |
| `TECH-04` | **Medium** | `/sitemap.xml` (`src/app/sitemap.js`, `public/sitemap.xml.phase3a.bak`) | Uses `new Date().toISOString()` on every build for all 69 URLs; leftover `.bak` file in `public/`. | Use fixed/real per-route `lastModified` dates; remove `public/sitemap.xml.phase3a.bak`. **Owner:** `@onpage` |
| `TECH-05` | **Critical** | Site-wide (`src/app/layout.jsx`, `public/`, `Header.jsx`, `Footer.jsx`, 20+ blogs) | Missing `/favicon-32x32.png`, `/favicon-16x16.png`, `/apple-touch-icon.png`, `/og-preview.png`, `/logo.png`; `public/calczoon-logo.png` is 92 bytes (1x1 px); render-blocking Google Fonts `<link>`. | Generate real PNG favicons/OG/logo assets from `calczoon-logo-full.png`, replace 92B `calczoon-logo.png`, switch `Inter` to `next/font/google`. **Owner:** `@onpage` |
| `TECH-06` | **Medium** | `/`, `/tools` (`src/app/page.jsx`, `next.config.mjs`, `vercel.json`) | `/` canonical trailing-slash mismatch (`https://calczoon.com/` vs `https://calczoon.com`); duplicate `/tools` redirect. | Standardize canonical & `orgSchema` URL; deduplicate `/tools` redirect. **Owner:** `@onpage` |
| `ONPAGE-01` | **High** | `/health/pregnancy-due-date-calculator` (`Home.jsx`, `CalculatorsList.jsx`) | Active 25th calculator is omitted from `Home.jsx` and `CalculatorsList.jsx`. | Add `/health/pregnancy-due-date-calculator` to `Home.jsx` and `CalculatorsList.jsx`. **Owner:** `@onpage` |
| `ONPAGE-02` | **High** | 5 blog files (`BodyFatBlog.jsx`, `MortgageBlog.jsx`, `TriangleBlog.jsx`, `PercentageBlog.jsx`, `FractionBlog.jsx`) | 7 internal links point to 301-redirected legacy paths (`/body-fat`, `/mortgage`, `/triangle`, `/percentage`, `/fraction`, `/math/triangle-area-calculator`). | Update all 7 links to canonical `/health/*`, `/financial/*`, and `/math/*` URLs. **Owner:** `@onpage` / `@content-writer` |
| `ONPAGE-03` | **High** | All 25 calculators (`src/views/calculators/**`) | 0 of 25 calculators link to companion `/blog/*` guides. | Add 2–3 contextual "Companion In-Depth Guides" links on each calculator page. **Owner:** `@onpage` / `@geo-aeo` |
| `ONPAGE-04` | **High** | `/partners`, `/scientific-references`, `/sitemap`, 15 blogs (`RelatedBlogs.jsx`, `Footer.jsx`) | 15 blogs & 3 static pages have 0 inbound internal body links outside `/blog` / `sitemap.xml`. | Expand `RelatedBlogs.jsx` to include all blogs and cross-link from calculators, hubs, and footer. **Owner:** `@onpage` |
| `ONPAGE-05` | **Medium** | `/contact`, `/history`, `ScientificCalculator.jsx`, `DiscountCalculator.jsx`, `SipCalculatorGuide.jsx`, `WaterIntakeGuide.jsx` | Skipped heading levels (`H1 -> H3` and `H2 -> H4`). | Fix heading hierarchy so levels increment sequentially (`H1 -> H2 -> H3 -> H4`). **Owner:** `@onpage` |
| `ONPAGE-06` | **Medium** | `/about` (`src/app/about/page.jsx`), `blogRegistry.js` | `/about` meta description is 20 chars; some blog titles exceed 64 chars. | Write 135–155 char description for `/about`; trim blog titles <=60 chars. **Owner:** `@onpage` |
| `ONPAGE-07` | **Medium** | 10 newer blog views (`RetirementPlanningGuide.jsx`..`SalaryNegotiationGuide.jsx`) | Missing `width` and `height` attributes on hero `<img>` tags (CLS risk). | Add explicit `width={1200} height={630}` (or `675`) on all blog hero images. **Owner:** `@onpage` |
| `ONPAGE-08` | **High** | `SipCalculator.jsx`, `LoanCalculator.jsx`, `CurrencyConverter.jsx`, `SipCalculatorGuide.jsx`, `calculatorRegistry.js`, `calculatorSchemas.js`, `Home.jsx`, `FinancialCalculators.jsx` | Non-UK/US artifacts: `₹`/INR/`Rupee`/`Nifty` + 45x India-centric `SIP` + 14x `EMI` terms. | Reframe `/financial/sip-calculator` & `/blog/sip-calculator-guide` to **Dollar-Cost & Pound-Cost Averaging (USD `$` / GBP `£`)** (keeping URLs intact), replace `EMI` with US/UK APR monthly payment, and remove `₹`/INR examples. **Owner:** `@content-writer` & `@onpage` |
| `CONTENT-01` | **Critical** | 8 severe blog stubs (`LoanBlog.jsx` 326w, `FinancialBlog.jsx` 356w, `CompoundInterestBlog.jsx` 403w, `MathBlog.jsx` 424w, `TdeeBlog.jsx` 448w, `FinancialWellnessGuide.jsx` 453w, `MacroCalculatorGuide.jsx` 478w, `BmiCalculatorGuide.jsx` 570w) | Under 600 words; direct trigger for AdSense "Low Value Content". | Expand each to **1,200+ prose words** with UK/US examples (`$`/`£`), tables, and 5+ FAQs. **Owner:** `@content-writer` |
| `CONTENT-02` | **Critical** | 13 thin blog posts (`SipCalculatorGuide.jsx` 609w through `TriangleBlog.jsx` 1,048w) | Under 1,200 words; raw `**` markdown (`TriangleBlog`, `PercentageBlog`, `FractionBlog`); mojibake (`â‚¹`, `Ã—`); raw LaTeX (`StatisticsBlog`, `SavingsBlog`). | Expand all 13 to **1,200+ prose words**, replace `**` with `<strong>`, fix mojibake & raw LaTeX. **Owner:** `@content-writer` |
| `CONTENT-03` | **High** | `InvestmentRoiGuide.jsx` (10x LaTeX), `SalaryNegotiationGuide.jsx` (2x LaTeX), `CryptoProfitGuide.jsx` (1x LaTeX) | Raw LaTeX syntax renders literally instead of readable formulas. | Convert raw LaTeX tokens to clean HTML `<code>` / Unicode math symbols (`×`, `÷`, `√`, `ⁿ`). **Owner:** `@content-writer` |
| `CONTENT-04` | **High** | 11 thin static/hub pages (`/partners` 208w, `/contact` 261w, `/sitemap` 307w, `/disclaimer` 355w, `/terms-of-service` 359w, `/math-science-calculators` 360w, `/lifestyle-everyday-calculators` 380w, `/health-fitness-calculators` 428w, `/financial-calculators` 438w, `/calculators` 456w, `/privacy` 540w) | Under 600 words of original prose on indexed pages. | Expand all category hubs and static/legal pages to **600+ prose words**; enrich `/partners` or set `noindex` if stub. **Owner:** `@onpage` / `@content-writer` |
| `CONTENT-05` | **High** | 15 new Tier-1 UK/US blog URLs (Section 4) | Keyword & topical authority gaps across high-CPM UK & US queries. | Write **15 brand-new original 1,200+ word UK/US guides** registered in `blogRegistry.js` and `sitemap.js`. **Owner:** `@content-writer` |
| `GEO-01` | **Critical** | `src/data/calculatorSchemas.js` vs. 20+ calculator views | `FAQPage` JSON-LD questions/answers do not match visible `faqItems`. | Synchronize `calculatorSchemas.js` `FAQPage` entries 1:1 with visible view `faqItems`. **Owner:** `@geo-aeo` |
| `GEO-02` | **High** | 20+ blog views (`WaterIntakeGuide.jsx`, `PregnancyHealthGuide.jsx`, etc.) | `BlogPosting` schemas reference 404 `/og-preview.png` & `/logo.png`; 2 descriptions are truncated. | Point schema `image`/`logo` to valid PNGs; fix truncated JSON-LD descriptions. **Owner:** `@geo-aeo` |
| `GEO-03` | **High** | 16 blog views with missing `FAQPage` JSON-LD | Visible FAQs (or missing FAQs) lack matching `FAQPage` JSON-LD. | Add matching `FAQPage` JSON-LD to every blog post. **Owner:** `@geo-aeo` |
| `GEO-04` | **High** | `/llms.txt` (`public/llms.txt`) | Corrupted URLs (`https://calczoon.com/https://calczoon.com/`), deleted tools, `/404`, `/testimonials`, truncated text. | Rewrite `public/llms.txt` cleanly with only active 69 URLs and UK/US descriptions. **Owner:** `@geo-aeo` |
| `GEO-05` | **Medium** | All 25 calculators & blog posts | Lack 40–60w Direct Answer summary box and visible E-E-A-T editorial verification links. | Add a Direct Answer & Formula Summary callout + E-E-A-T links to `/scientific-references` & `/about`. **Owner:** `@geo-aeo` |
| `ADSENSE-01` | **Critical** | `/contact` (`Contact.jsx`), `NewsletterCTA.jsx`, `/privacy` (`Privacy.jsx`) | `/contact` and `NewsletterCTA` simulate submission with `setTimeout`/toast; `/privacy` lacks Google AdSense DART/personalized ad & UK GDPR/US opt-out language. | Wire `/contact` to a working email/form endpoint (or remove fake form state in favor of direct `mailto:` + Formspree/API) and update `/privacy` with full AdSense/GDPR/CCPA disclosures. **Owner:** `@onpage` |
