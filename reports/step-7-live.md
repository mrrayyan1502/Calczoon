# CalcZoon Step 7 Live Deployment & Verification Report (`reports/step-7-live.md`)

**Production URL:** `https://calczoon.com`  
**Branch Deployed:** `main` (pushed to `origin/main`)  
**Previous `main` Commit (Rollback Point):** `4ad8a983a417c819f6f4716103a96af914fef1ce` (`4ad8a983`)  
**Deployed Commits:**
- `c9f17c63` (`adsense-fix`) -> merged into `main` as `8e169b12`
- `45cf7269` on `main`: `fix(currency): proxy ECB rates via /api/currency to avoid Frankfurter CORS block` (discovered during live browser verification that `api.frankfurter.app` lacked CORS headers for `https://calczoon.com`; added same-origin `src/app/api/currency/route.js` fetching `https://api.frankfurter.dev/v1/latest`)

---

## 1. Live Page Status & `<title>` Tags in Page Source (`https://calczoon.com`)

| Route | HTTP Status | `<title>` in Live HTML Source |
| :--- | :---: | :--- |
| `/` | **200** | `Free Online Calculators: Finance, Health & Math \| CalcZoon` |
| `/financial/mortgage-calculator` | **200** | `15 & 30-Year Fixed Mortgage Calculator for US & UK` |
| `/financial/loan-calculator` | **200** | `Loan EMI Calculator: Monthly Payment, APR & Interest` |
| `/math/scientific-calculator` | **200** | `Scientific Calculator Online: Free Sin, Cos, Log, History` |
| `/financial/currency-converter` | **200** | `Currency Converter: Daily ECB Reference Exchange Rates` |

---

## 2. Live Currency Converter (Playwright Browser Test)
- **API Endpoint (`/api/currency?amount=100&from=USD&to=EUR`)**: HTTP **200** (`{"amount":100,"base":"USD","date":"2026-12-23","rates":{"EUR":93.65}}`)
- **Displayed Exchange Rate:** `Exchange rate: 1 USD = 0.9365 EUR`
- **Displayed ECB Rate Date:** `ECB daily reference rate — Rate date: 2026-12-23`
- **Offline Fallback Warning Present:** **No** (`None`)

---

## 3. `sitemap.xml`, `robots.txt`, and `ads.txt`
- **`/robots.txt`**: HTTP **200**, contains `Sitemap: https://calczoon.com/sitemap.xml`.
- **`/ads.txt`**: HTTP **200**, exact body: `google.com, pub-1668581059091583, DIRECT, f08c47fec0942fa0`.
- **`/sitemap.xml`**: HTTP **200**, **64 URLs**; `/blog/freelancer-tax-guide` and `/blog/sip-calculator-guide` are absent.

---

## 4. Redirect & 404 Checks
- **Merged Blog Redirect (`/blog/sip-calculator-guide`)**: HTTP **308**, `Location: /blog/dollar-cost-averaging-vs-lump-sum-guide`.
- **Removed Guide (`/blog/freelancer-tax-guide`)**: HTTP **404**.

---

## 5. Rollback Command (If Needed)
To revert `main` back to the pre-deployment commit:
```bash
git checkout main
git reset --hard 4ad8a983a417c819f6f4716103a96af914fef1ce
git push --force-with-lease origin main
```
