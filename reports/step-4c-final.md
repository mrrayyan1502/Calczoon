# CalcZoon Step 4C — Final Verification Report (`reports/step-4c-final.md`)

**Branch:** `adsense-fix` (not deployed)  
**Active Articles Covered:** All **24 active blog articles** (Batch 1 + Batch 2 + Batch 3)  
**Scripts Saved:** `scripts/verify_batch_1.mjs`, `scripts/verify_batch_2.mjs`, `scripts/verify_batch_3.mjs`  
**Unit Test Result:** `npm test` (`81/81` passed, `0` failed)

---

## 1. Per-Article Summary Across All 24 Active Articles

| # | Article (`slug`) | Table Numbers | Prose/FAQ/JSON-LD Currency & % Numbers | Errors Fixed (Total) | Unverified Items |
| :---: | :--- | :---: | :---: | :---: | :--- |
| 1 | `macro-calculator-guide` | 84 | 14 | 0 | None (table P/C/F recalculated; `nationalacademies.org/10490` removed) |
| 2 | `understanding-bmi` | 58 | 2 | 0 | None (`who.int` & `cdc.gov` verified) |
| 3 | `tdee-calculator-guide` | 74 | 32 | 0 | None (`pubmed/2305711` verified; `niddk.nih.gov/bwp` removed) |
| 4 | `loan-calculator-guide` | 87 | 85 | **15** | None (`consumerfinance.gov` verified; `fca.org.uk/consumers` removed) |
| 5 | `savings-goal-guide` | 37 | 66 | **13** | None (`fscs.org.uk` £120k & `fdic.gov` $250k verified) |
| 6 | `retirement-planning-guide` | 24 | 40 | **1** | None (`irs.gov` $24,500 in 2026 & `gov.uk` £20,000 verified) |
| 7 | `water-intake-guide` | 72 | 17 | 0 | None (`nhs.uk` verified; `nationalacademies.org/10925` removed) |
| 8 | `debt-to-income-guide` | 22 | 29 | 0 | None (`consumerfinance.gov` DTI verified; `moneyhelper` removed) |
| 9 | `investment-roi-guide-advanced` | 38 | 140 | 0 | None (`sec.gov/resources-investors` 200 OK) |
| 10 | `mid-market-exchange-rate-vs-bank-markup` | 25 | 60 | 0 | None (`bankofengland.co.uk` & `federalreserve.gov` 200 OK) |
| 11 | `extra-mortgage-payment-interest-savings` | 35 | 55 | **15** | None (`consumerfinance.gov` verified; `moneyhelper` 404 removed) |
| 12 | `us-401k-roth-ira-vs-uk-isa-investing` | 35 | 54 | **4** | None (`irs.gov` $24,500/$7,500 & `gov.uk` £20,000 verified) |
| 13 | `dollar-cost-averaging-vs-lump-sum-guide` | 8 | 44 | 0 | None (`investor.gov` verified; `moneyhelper` removed) |
| 14 | `apr-vs-interest-rate-personal-loans` | 14 | 48 | **2** | None (`consumerfinance.gov` verified; `fca.org.uk/consumers` removed) |
| 15 | `profit-margin-vs-markup-formula` | 24 | 63 | 0 | None (general `gov.uk/browse/business` & `sba.gov` removed) |
| 16 | `hysa-apy-vs-uk-aer-savings-guide` | 6 | 31 | **2** | None (`fscs.org.uk` £120k & `fdic.gov` $250k verified; 404 replaced) |
| 17 | `met-values-exercise-chart-guide` | 55 | 11 | 0 | None (`pacompendium.com` & `cdc.gov` METs verified) |
| 18 | `mifflin-st-jeor-vs-katch-mcardle-bmr` | 11 | 6 | 0 | None (`pubmed/2305711` verified; `niddk.nih.gov/bwp` removed) |
| 19 | `us-navy-body-fat-formula-accuracy` | 36 | 17 | 0 | **2 links NOT VERIFIED** (`apps.dtic.mil` maintenance; `esd.whs.mil` index-only) |
| 20 | `protein-intake-fat-loss-macro-guide` | 48 | 22 | 0 | None (`dietaryguidelines.gov` 200 OK; `nationalacademies.org/10490` removed) |
| 21 | `pregnancy-due-date-naegele-vs-ivf-guide` | 26 | 15 | 0 | None (`acog.org` & `nhs.uk` 200 OK) |
| 22 | `uk-mpg-vs-us-mpg-fuel-cost-guide` | 41 | 34 | 0 | **1 link NOT VERIFIED** (`fueleconomy.gov` HTTP 503 maintenance; `nist.gov` 200 OK) |
| 23 | `us-tipping-vs-uk-service-charge-guide` | 38 | 61 | 0 | None (`dol.gov` $5.12 tip credit & `gov.uk/tips-at-work` 200 OK) |
| 24 | `sample-vs-population-standard-deviation` | 1 | 37 | 0 | None (`itl.nist.gov` 200 OK) |
| **TOTAL** | **24 Active Articles** | **899** | **997** | **52** | **3 external links NOT VERIFIED (maintenance/index-only)** |

---

## 2. Batch 3 External Link Quotes (`No quote = NOT VERIFIED`)
- `https://pacompendium.com/` (**200 OK**): *"Compendium of Physical Activities – Quantifying Physical Activity Energy Expenditure"* — **VERIFIED**.
- `https://www.cdc.gov/physical-activity-basics/measuring/index.html` (**200 OK browser**): *"Physical activity that burns 3 to 5.9 METs is moderate intensity. Physical activity that burns 6.0 METs or more is vigorous intensity."* — **VERIFIED**.
- `https://pubmed.ncbi.nlm.nih.gov/2305711/` (**203 browser**): *"REE (males) = 10 x weight (kg) + 6.25 x height (cm) - 5 x age (y) + 5; REE (females) = 10 x weight (kg) + 6.25 x height (cm) - 5 x age (y) - 161."* — **VERIFIED**.
- `https://apps.dtic.mil/sti/citations/ADA144156` (**maintenance page**): **NOT VERIFIED**.
- `https://www.esd.whs.mil/Directives/issuances/dodi/` (**index table entry only, no equation**): **NOT VERIFIED**.
- `https://www.dietaryguidelines.gov/` (**200 OK**): *"Dietary Guidelines for Americans"* — **VERIFIED**.
- `https://www.acog.org/clinical/clinical-guidance/committee-opinion/articles/2017/05/methods-for-estimating-the-due-date` & `https://www.nhs.uk/pregnancy/finding-out/due-date-calculator/` (**200 OK**): **VERIFIED**.
- `https://www.nist.gov/pml/special-publication-811` (**200 OK**): *"Special Publication 811 | NIST"* — **VERIFIED**.
- `https://www.fueleconomy.gov/` (**HTTP 503 maintenance**): **NOT VERIFIED**.
- `https://www.dol.gov/agencies/whd/fact-sheets/15-tipped-employees-flsa` (**200 OK browser**): *"The maximum tip credit that an employer can currently claim is $5.12 per hour: ($7.25 - $2.13 direct (or cash) wage = $5.12)."* — **VERIFIED**.
- `https://www.gov.uk/tips-at-work` (**200 OK**): *"Tips at work: Overview - GOV.UK"* — **VERIFIED**.
- `https://www.itl.nist.gov/div898/handbook/eda/section3/eda356.htm` (**200 OK**): *"Measures of Scale Scale, Variability, or Spread"* — **VERIFIED**.

---

## 3. UK Cash ISA April 2027 Check (`gov.uk`)
- Checked `https://www.gov.uk/individual-savings-accounts` (`200 OK`): states *"In the 2026 to 2027 tax year, the maximum you can save in ISAs is £20,000"*. **No April 2027 Cash ISA limit change was present on that page**, so none was added.

---

## 4. Prose / FAQ / JSON-LD Sweep Across All 24 Articles
- Fixed prose remnants in `HysaApyVsUkAerBlog.jsx` (`£85,000` → `£120,000`) and `Us401kRothVsUkIsaBlog.jsx` (`$23,500` → `$24,500`, `$7,000` → `$7,500`) so all prose/FAQs match the corrected tables.
