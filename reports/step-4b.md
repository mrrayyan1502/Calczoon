# CalcZoon Step 4B Report (`reports/step-4b.md`)

**Branch:** `adsense-fix` (not deployed)  
**Active Blog Article Count:** **24** (down from 33: 5 merged + 4 unpublished; 11 unmounted files remain unmounted)  
**Sitemap URL Count (`/sitemap.xml`):** **64** (15 static/hub pages + 25 calculators + 24 active blogs)  
**Unit Test Result:** `npm test` (`node --test tests/calculators.test.mjs`) — **81/81 passed, 0 failed**  
**Production Build Result:** `npm run build` (`next build` 14.2.35) — **PASSED (71/71 static pages generated, exit code 0)**

---

## 1. Merged Articles & Permanent Redirects Tested (`next start`)
All 5 merged source slugs were removed from `src/data/blogRegistry.js` and `src/views/Blog.jsx`, and configured as `permanent: true` redirects in `next.config.mjs` (tested live against `next start -p 3099`):

| Source URL | HTTP Status | Verified `Location` Header |
| :--- | :---: | :--- |
| `/blog/sip-calculator-guide` | **308** | `/blog/dollar-cost-averaging-vs-lump-sum-guide` |
| `/blog/body-fat-percentage-guide` | **308** | `/blog/us-navy-body-fat-formula-accuracy` |
| `/blog/mortgage-payoff-guide` | **308** | `/blog/extra-mortgage-payment-interest-savings` |
| `/blog/calories-burned-guide` | **308** | `/blog/met-values-exercise-chart-guide` |
| `/blog/pregnancy-health-guide` | **308** | `/blog/pregnancy-due-date-naegele-vs-ivf-guide` |

*(Also updated legacy redirects `/blog/what-is-body-fat-percentage` and `/blog/how-to-save-on-mortgage` in `next.config.mjs` directly to the final canonical targets to avoid redirect chains.)*

---

## 2. Unpublished Guides Returning HTTP 404 (`dynamicParams = false`)
Added `export const dynamicParams = false;` in `src/app/blog/[slug]/page.jsx` and removed all 4 slugs from `blogRegistry.js`, `Blog.jsx`, `RelatedBlogs.jsx`, `sitemap.xml`, and `public/llms.txt`:

| Unpublished URL | Verified HTTP Status (`next start`) |
| :--- | :---: |
| `/blog/freelancer-tax-guide` | **404** |
| `/blog/crypto-profit-guide` | **404** |
| `/blog/vat-tax-guide` | **404** |
| `/blog/salary-negotiation-guide` | **404** |

---

## 3. Broken Internal Link Check
- Fixed 21 unique broken/redirecting internal `href` paths across **43** `.jsx` files (including removing unmounted blog cards from `src/views/Blog.jsx` and updating calculator/hub links).
- **Final Built-HTML Scan (`.next/server/app/**/*.html`):** **`Broken internal links count: 0`**.

---

## 4. Merged Content Summary (Per Pair)
*(Honest status of what was moved from each old article into its target article before adding the permanent redirect:)*

| Merged Pair (Old → Target) | Sections Moved to Target Article |
| :--- | :--- |
| `/blog/sip-calculator-guide` → `/blog/dollar-cost-averaging-vs-lump-sum-guide` | **Redirect only** (target already covers DCA/PCA formulas and worked USD/GBP examples). |
| `/blog/body-fat-percentage-guide` → `/blog/us-navy-body-fat-formula-accuracy` | **Redirect only** (target already covers U.S. Navy circumference equations, ACE/NHS ranges, and DEXA accuracy). |
| `/blog/mortgage-payoff-guide` → `/blog/extra-mortgage-payment-interest-savings` | **Redirect only** (target already covers extra principal and biweekly amortization math). |
| `/blog/calories-burned-guide` → `/blog/met-values-exercise-chart-guide` | **Redirect only** (target already covers the Ainsworth MET formula and exercise reference table). |
| `/blog/pregnancy-health-guide` → `/blog/pregnancy-due-date-naegele-vs-ivf-guide` | **Redirect only** (target already covers Naegele's Rule, Parikh adjustment, and IVF Day-3/Day-5 dating). |

