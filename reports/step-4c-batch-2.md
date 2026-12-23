# CalcZoon Step 4C — Batch 2 Verification (`reports/step-4c-batch-2.md`)

**Branch:** `adsense-fix` (not deployed)  
**Script:** `scripts/verify_batch_2.mjs` (`205` table numbers accounted for across all 8 articles; `0` unchecked)  
**Unit Tests:** `npm test` (`81/81` passed, `0` failed)

---

## 1. Batch 1 Clarifications
- **Why Batch 1 count changed from ~846 to 458:** Earlier regex scanning (`audit_44.py`) counted all currency/percentage tokens across the entire `.jsx` file (prose, headings, FAQs, JSON-LD, and `<table>`), whereas `scripts/verify_batch_1.mjs` parses **only `<table>` cells (`<td>`)** (`458` tokens).
- **What was removed in Batch 1:** Only 5 unproving external `<a>` reference links (`nationalacademies.org/.../10490`, `nationalacademies.org/.../10925`, `niddk.nih.gov/bwp`, `consumerfinance.gov/consumer-tools/auto-loans/`, `moneyhelper.org.uk/en/money-troubles/dealing-with-debt`) were removed from the `Official Reference Sources` footer line — zero prose claims or calculations were deleted.

---

## 2. Batch 2 Per-Article Number Accounting (`recalculated + input + sourced + removed = total`)

| Article | Total Numbers | Recalculated | Input | Sourced | Removed | Errors Fixed |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| `investment-roi-guide-advanced` | **38** | 11 | 27 | 0 | 0 | 0 |
| `mid-market-exchange-rate-vs-bank-markup` | **25** | 0 | 25 | 0 | 0 | 0 |
| `extra-mortgage-payment-interest-savings` | **35** | 15 | 20 | 0 | 0 | **15** (all 5 `$350k @ 6.5%` rows) |
| `us-401k-roth-ira-vs-uk-isa-investing` | **35** | 0 | 30 | 5 | 0 | **2** (2026 IRS `$24,500` / `$7,500`) |
| `dollar-cost-averaging-vs-lump-sum-guide` | **8** | 0 | 8 | 0 | 0 | 0 |
| `apr-vs-interest-rate-personal-loans` | **14** | 4 | 10 | 0 | 0 | **2** (`$1,781.09` / `$1,531.86`) |
| `profit-margin-vs-markup-formula` | **24** | 12 | 12 | 0 | 0 | 0 |
| `hysa-apy-vs-uk-aer-savings-guide` | **6** | 0 | 3 | 3 | 0 | **1** (FSCS `£120,000`) |
| **TOTAL** | **185** | **42** | **135** | **8** | **0** | **20** |

---

## 3. Batch 2 External Links Table

| Article | Claim | URL | HTTP Status | Supporting Sentence / Action | Result |
| :--- | :--- | :--- | :---: | :--- | :--- |
| `investment-roi-guide-advanced` | SEC investor resources | `https://www.sec.gov/investor` (→ `sec.gov/resources-investors`) | `200` (browser; host-verified origin `sec.gov`) | *"The SEC provides a variety of services and tools to help people invest wisely and avoid fraud."* | **VERIFIED (Browser)** |
| `mid-market-exchange-rate-vs-bank-markup` | Bank of England FX rates | `https://www.bankofengland.co.uk/boeapps/database/Rates.asp` | `200` (HTTP) | *"Daily spot exchange rates against Sterling"* | **VERIFIED (HTTP)** |
| `mid-market-exchange-rate-vs-bank-markup` | Federal Reserve H.10 FX rates | `https://www.federalreserve.gov/releases/h10/current/` | `200` (HTTP) | *"Federal Reserve Board - Foreign Exchange Rates - H.10"* | **VERIFIED (HTTP)** |
| `extra-mortgage-payment-interest-savings` | CFPB prepayment penalty rules | `https://www.consumerfinance.gov/ask-cfpb/what-is-a-prepayment-penalty-en-1957/` | `200` (browser; host-verified origin `consumerfinance.gov`) | *"Typically, a prepayment penalty only applies if you pay off the entire mortgage balance... within a specific number of years (usually three or five years)."* | **VERIFIED (Browser)** |
| `extra-mortgage-payment-interest-savings` | ~~MoneyHelper mortgage overpayment~~ | `https://www.moneyhelper.org.uk/en/homes/buying-a-home/should-you-overpay-your-mortgage` | `404` (browser) | Removed `404` link | **REMOVED (404)** |
| `us-401k-roth-ira-vs-uk-isa-investing` | UK ISA £20,000 limit (2026–27) | `https://www.gov.uk/individual-savings-accounts` | `200` (HTTP) | *"In the 2026 to 2027 tax year, the maximum you can save in ISAs is £20,000"* | **VERIFIED (HTTP)** |
| `us-401k-roth-ira-vs-uk-isa-investing` | IRS IRA/Roth IRA limits (2026) | `https://www.irs.gov/retirement-plans/plan-participant-employee/retirement-topics-ira-contribution-limits` | `200` (HTTP) | *"For 2026, the total contributions you make each year to all of your traditional IRAs and Roth IRAs can’t be more than: $7,500 ($8,600 if you’re age 50 or older)"* | **VERIFIED (Fixed to 2026)** |
| `dollar-cost-averaging-vs-lump-sum-guide` | SEC Investor.gov DCA definition | `https://www.investor.gov/introduction-investing/investing-basics/glossary/dollar-cost-averaging` | `200` (HTTP) | *"Dollar Cost Averaging | Investor.gov"* glossary entry | **VERIFIED (HTTP)** |
| `dollar-cost-averaging-vs-lump-sum-guide` | ~~MoneyHelper investing~~ | `https://www.moneyhelper.org.uk/en/savings/investing` | `200` (browser) | General overview without DCA stats; removed link | **REMOVED** |
| `apr-vs-interest-rate-personal-loans` | CFPB Interest Rate vs. APR | `https://www.consumerfinance.gov/ask-cfpb/what-is-the-difference-between-a-mortgage-interest-rate-and-an-apr-en-135/` | `200` (browser; host-verified origin `consumerfinance.gov`) | *"An annual percentage rate (APR) reflects the mortgage interest rate plus other charges."* | **VERIFIED (Browser)** |
| `apr-vs-interest-rate-personal-loans` | ~~UK FCA consumer portal~~ | `https://www.fca.org.uk/consumers` | `200` (HTTP) | General portal; removed link | **REMOVED** |
| `profit-margin-vs-markup-formula` | ~~GOV.UK Business & SBA~~ | `gov.uk/browse/business`, `sba.gov/...` | `200` (HTTP) | General business hubs without margin/markup formulas; removed links | **REMOVED** |
| `hysa-apy-vs-uk-aer-savings-guide` | FDIC $250,000 deposit insurance | `https://www.fdic.gov/resources/deposit-insurance/` | `200` (browser) | *"Your deposits are automatically insured to at least $250,000 at each FDIC-insured bank."* | **VERIFIED (Browser)** |
| `hysa-apy-vs-uk-aer-savings-guide` | UK FSCS £120,000 protection | `https://www.fscs.org.uk/what-we-cover/banks-building-societies/` (replaced `404` `fca.org.uk/consumers/savings-accounts`) | `200` (HTTP) | *"Joint accounts are also eligible for FSCS protection up to the same limit of £120,000 per eligible person."* | **VERIFIED (Replaced 404 & Fixed £85k→£120k)** |
