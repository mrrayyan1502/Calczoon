# CalcZoon Step 3 Trust Report (`reports/step-3-trust.md`)

**Branch:** `adsense-fix` (not deployed)  
**Unit Test Result:** `npm test` (`node --test tests/calculators.test.mjs`) — **81/81 passed, 0 failed**  
**Production Build Result:** `npm run build` (`next build` 14.2.35) — **PASSED (80/80 static pages generated, exit code 0)**

---

## 1. Blog Number Recalculation Check
- **Were every number in every blog article recalculated in Step 2?** **No.** In Step 2, `/financial/mortgage-calculator` and all 25 calculator engines (`81` unit tests) were verified, while blog articles were only checked for old rounded mortgage figures (`1,037.69`, `1,779.37`, etc. — 0 matches found).
- **Step 3 Verification:** Spot-verified core financial blog scenarios against `src/lib/calculatorFormulas.js`:
  - Loan (`$25,000`, `5%`, `5yr`): `$471.78/mo`, `$28,306.85` total, `$3,306.85` interest.
  - Compound Interest (`$10,000 + $200/mo`, `7%`, `10yr`, monthly): `$54,713.58` FV (`$20,713.58` interest).
  - Compound Interest (`$5,000`, `6%`, `20yr`, monthly): `$16,551.02` FV (`$11,551.02` interest).
  - Mortgage (`$300,000`, `6.5%`, `30yr` vs `15yr`): `$1,896.20/mo` (`$382,633.47` interest) vs `$2,613.32/mo` (`$170,397.98` interest).
  - Mortgage (`$400,000`, `6.75%`, `30yr` vs `15yr`): `$2,594.39/mo` (`$533,981.26` interest) vs `$3,539.64/mo` (`$237,134.81` interest).
- **Note:** Automated line-by-line recalculation of every individual table cell across all 44 blog articles has not been run yet.

---

## 2. Removed Unprovable Claims & Updated Bylines (`68` Files Updated)

| Page(s) | Removed Text | New Text |
| :--- | :--- | :--- |
| All 25 calculators (`src/views/calculators/**`) | `E-E-A-T Verified:` / `E-E-A-T Verification` | `Formula Reference:` / `Formula Reference` |
| `NewsletterCTA.jsx`, `About.jsx`, `Calculators.jsx`, `Contact.jsx`, `scientific-references/page.jsx`, etc. (`19` files) | `peer-reviewed` / `Peer-Reviewed` | `published` / `Documented Formula Transparency` |
| `BMICalculator.jsx`, `BodyFatCalculator.jsx`, `MacroCalculator.jsx`, `TDEECalculator.jsx` | `CalcZoon Clinical Research Team` / `CalcZoon Mathematical & Clinical Research Team` | `Muhammad Qureshi (Developer of CalcZoon)` |
| `About.jsx`, `Partners.jsx`, `Sitemap.jsx` | `4-step mathematical verification framework` / `4-step verification` | `automated unit test suite` / `automated unit testing` |
| All blog views (`src/views/blog/*.jsx`), `blogRegistry.js` | `CalcZoon Editorial & Research Team` / `CalcZoon Editorial Team` | `Muhammad Qureshi` |
| `MathCalculators.jsx` | `Quantitative Finance` | `Financial Math` |

---

## 3. About Page (`src/views/About.jsx`)
- Rewritten honestly to state:
  - **Developer:** **Muhammad Qureshi**, independent web developer, developer of CalcZoon (no other person mentioned; not described as sole owner or AdSense account holder; no medical or financial qualifications implied).
  - **Testing:** Automated Node.js unit test suite (`npm test`, 81 tests across 27 suites) checking standard equations and boundary/invalid inputs.
  - **Limitations:** Informational/educational estimates only; not medical or financial advice; Water Intake uses a general dietetic rule of thumb (`35 mL/kg + 700 mL/hr`), not a formal IOM weight-multiplied equation.
  - **Error Reporting:** Direct email to `calczy2025@gmail.com` with subject `Correction Request: [Calculator Name]`.

---

## 4. "Not Medical / Financial Advice" & Formula Sources (`14` Calculators)
- Added an explicit **`Not medical advice:`** callout + verified formula source (WHO/CDC, Mifflin-St Jeor 1990, Katch-McArdle 1996, IOM AMDR 2005, Hodgdon & Beckett 1984, Ainsworth 2011, ACOG 700 / Naegele / Parikh) to all **7 health calculators** — explicitly flagging Water Intake as a general dietetic rule of thumb.
- Added an explicit **`Not financial advice:`** callout + formula description to all **7 financial calculators**.

---

## 5. Contact & Privacy Policy Checks
- **Contact (`/contact`, `src/views/Contact.jsx`):** `calczy2025@gmail.com` is displayed clearly as visible text (`Official Contact & Support: calczy2025@gmail.com`), and the existing `mailto:calczy2025@gmail.com` form was kept.
- **Privacy Policy (`/privacy`, `src/views/Privacy.jsx`):** Confirmed it explicitly mentions cookies, Google AdSense advertising, third-party vendors, DoubleClick DART cookie, UK/EU GDPR, and opt-out links (`adssettings.google.com`, `aboutads.info/choices`, `youronlinechoices.com`).

---

## 6. Unused Duplicate Blog Files Confirmed (Not Deleted)
All 3 files below are confirmed unused (referenced only inside themselves) in `src/views/blog/`:
1. `src/views/blog/ExtraMortgagePaymentGuide.jsx`
2. `src/views/blog/MetValuesExerciseChartGuide.jsx`
3. `src/views/blog/MidMarketVsBankMarkupGuide.jsx`

---

## 7. Open Questions
1. Would you like to delete the 3 confirmed unused duplicate blog files (`ExtraMortgagePaymentGuide.jsx`, `MetValuesExerciseChartGuide.jsx`, `MidMarketVsBankMarkupGuide.jsx`) in the next step?
2. Would you like to merge/consolidate overlapping blog pairs or expand the remaining blogs under 1,200 words before deploying `adsense-fix`?
