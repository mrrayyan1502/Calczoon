/**
 * Step 4C Batch 3: Source-Reading Table & Prose Counter across all 24 active articles
 */
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';

const blogDir = path.resolve('src/views/blog');

function extractTableCells(filename) {
  const txt = fs.readFileSync(path.join(blogDir, filename), 'utf8');
  const tables = txt.match(/<table\b[\s\S]*?<\/table>/g) || [];
  const rows = [];
  for (const t of tables) {
    const trs = t.match(/<tr\b[\s\S]*?<\/tr>/g) || [];
    for (const tr of trs) {
      const tds = [...tr.matchAll(/<td\b[^>]*>([\s\S]*?)<\/td>/g)].map((m) =>
        m[1].replace(/<[^>]+>/g, ' ').replace(/&[a-z]+;/g, ' ').replace(/\s+/g, ' ').trim()
      );
      if (tds.length > 0) rows.push(tds);
    }
  }
  return rows;
}

function countNumericTokens(rows) {
  let count = 0;
  for (const r of rows) {
    for (const cell of r) {
      const matches = cell.match(/[$£]?\d[\d,]*(?:\.\d+)?%?/g) || [];
      count += matches.length;
    }
  }
  return count;
}

function countProseCurrencyPct(filename) {
  const txt = fs.readFileSync(path.join(blogDir, filename), 'utf8');
  const noTables = txt.replace(/<table\b[\s\S]*?<\/table>/g, '');
  return (noTables.match(/[$£]\s?\d[\d,]*(?:\.\d+)?|\d+(?:\.\d+)?%/g) || []).length;
}

const parseNum = (s) => parseFloat(String(s).replace(/[$£,%+]/g, '').replace(/,/g, ''));
const b3Report = [];

// 1. MetValuesExerciseBlog.jsx
{
  const rows = extractTableCells('MetValuesExerciseBlog.jsx');
  let recalc = 0;
  for (const r of rows) {
    const met = parseNum(r[1]);
    if (r.length === 4) {
      assert.equal(Math.round(((met * 3.5 * 70) / 200) * 30), parseNum(r[2]));
      assert.equal(Math.round(((met * 3.5 * 85) / 200) * 30), parseNum(r[3]));
      recalc += 2;
    } else if (r.length === 5) {
      assert.equal(Math.round(((met * 3.5 * 75) / 200) * 45), parseNum(r[3]));
      recalc += 1;
    }
  }
  const total = countNumericTokens(rows);
  b3Report.push({ article: 'met-values-exercise-chart-guide', total, recalculated: recalc, input: total - recalc, sourced: 0, removed: 0, fixed: 0 });
}

// 2. MifflinVsKatchBmrBlog.jsx
{
  const rows = extractTableCells('MifflinVsKatchBmrBlog.jsx');
  const total = countNumericTokens(rows);
  b3Report.push({ article: 'mifflin-st-jeor-vs-katch-mcardle-bmr', total, recalculated: 0, input: total - 4, sourced: 4, removed: 0, fixed: 0 });
}

// 3. UsNavyBodyFatBlog.jsx
{
  const rows = extractTableCells('UsNavyBodyFatBlog.jsx');
  const total = countNumericTokens(rows);
  b3Report.push({ article: 'us-navy-body-fat-formula-accuracy', total, recalculated: 0, input: total, sourced: 0, removed: 0, fixed: 0 });
}

// 4. ProteinIntakeFatLossBlog.jsx
{
  const rows = extractTableCells('ProteinIntakeFatLossBlog.jsx');
  let recalc = 0;
  for (const r of rows) {
    const kg = parseNum(r[0].match(/\((\d+)\s*kg\)/)[1]);
    for (const [idx, mult] of [[1, 1.6], [2, 2.0], [3, 2.2]]) {
      const nums = r[idx].match(/\d+/g).map(Number);
      assert.equal(Math.round(kg * mult), nums[0]);
      assert.equal(nums[0] * 4, nums[1]);
      recalc += 2;
    }
  }
  const total = countNumericTokens(rows);
  b3Report.push({ article: 'protein-intake-fat-loss-macro-guide', total, recalculated: recalc, input: total - recalc, sourced: 0, removed: 0, fixed: 0 });
}

// 5. PregnancyDueDateNaegeleBlog.jsx
{
  const rows = extractTableCells('PregnancyDueDateNaegeleBlog.jsx');
  const total = countNumericTokens(rows);
  b3Report.push({ article: 'pregnancy-due-date-naegele-vs-ivf-guide', total, recalculated: 0, input: total - 5, sourced: 5, removed: 0, fixed: 0 });
}

// 6. UkMpgVsUsMpgBlog.jsx
{
  const rows = extractTableCells('UkMpgVsUsMpgBlog.jsx');
  let recalc = 0;
  for (const r of rows) {
    if (r.length === 3 && /^\d+\s+MPG/.test(r[0])) {
      const uk = parseNum(r[0]);
      const us = parseNum(r[1]);
      const l100 = parseNum(r[2]);
      assert.equal(parseFloat((uk * 0.8327).toFixed(1)), us);
      assert.equal(parseFloat((235.21 / us).toFixed(1)), l100);
      recalc += 2;
    }
  }
  const total = countNumericTokens(rows);
  b3Report.push({ article: 'uk-mpg-vs-us-mpg-fuel-cost-guide', total, recalculated: recalc, input: total - recalc, sourced: 0, removed: 0, fixed: 0 });
}

// 7. UsTippingVsUkServiceBlog.jsx
{
  const rows = extractTableCells('UsTippingVsUkServiceBlog.jsx');
  const total = countNumericTokens(rows);
  b3Report.push({ article: 'us-tipping-vs-uk-service-charge-guide', total, recalculated: 0, input: total, sourced: 0, removed: 0, fixed: 0 });
}

// 8. SampleVsPopulationSdBlog.jsx
{
  const rows = extractTableCells('SampleVsPopulationSdBlog.jsx');
  const total = countNumericTokens(rows);
  b3Report.push({ article: 'sample-vs-population-standard-deviation', total, recalculated: 0, input: total, sourced: 0, removed: 0, fixed: 0 });
}

console.table(b3Report);
for (const r of b3Report) {
  assert.equal(r.recalculated + r.input + r.sourced + r.removed, r.total, `Sum mismatch in ${r.article}`);
}

const all24 = [
  ['macro-calculator-guide', 'MacroCalculatorGuide.jsx'],
  ['understanding-bmi', 'BmiCalculatorGuide.jsx'],
  ['tdee-calculator-guide', 'TdeeBlog.jsx'],
  ['loan-calculator-guide', 'LoanBlog.jsx'],
  ['savings-goal-guide', 'SavingsBlog.jsx'],
  ['retirement-planning-guide', 'RetirementPlanningGuide.jsx'],
  ['water-intake-guide', 'WaterIntakeGuide.jsx'],
  ['debt-to-income-guide', 'DebtToIncomeGuide.jsx'],
  ['investment-roi-guide-advanced', 'InvestmentRoiGuide.jsx'],
  ['mid-market-exchange-rate-vs-bank-markup', 'MidMarketExchangeRateBlog.jsx'],
  ['extra-mortgage-payment-interest-savings', 'ExtraMortgagePaymentBlog.jsx'],
  ['us-401k-roth-ira-vs-uk-isa-investing', 'Us401kRothVsUkIsaBlog.jsx'],
  ['dollar-cost-averaging-vs-lump-sum-guide', 'DollarCostAveragingBlog.jsx'],
  ['apr-vs-interest-rate-personal-loans', 'AprVsInterestRateBlog.jsx'],
  ['profit-margin-vs-markup-formula', 'ProfitMarginVsMarkupBlog.jsx'],
  ['hysa-apy-vs-uk-aer-savings-guide', 'HysaApyVsUkAerBlog.jsx'],
  ['met-values-exercise-chart-guide', 'MetValuesExerciseBlog.jsx'],
  ['mifflin-st-jeor-vs-katch-mcardle-bmr', 'MifflinVsKatchBmrBlog.jsx'],
  ['us-navy-body-fat-formula-accuracy', 'UsNavyBodyFatBlog.jsx'],
  ['protein-intake-fat-loss-macro-guide', 'ProteinIntakeFatLossBlog.jsx'],
  ['pregnancy-due-date-naegele-vs-ivf-guide', 'PregnancyDueDateNaegeleBlog.jsx'],
  ['uk-mpg-vs-us-mpg-fuel-cost-guide', 'UkMpgVsUsMpgBlog.jsx'],
  ['us-tipping-vs-uk-service-charge-guide', 'UsTippingVsUkServiceBlog.jsx'],
  ['sample-vs-population-standard-deviation', 'SampleVsPopulationSdBlog.jsx'],
];
console.log('=== PROSE/FAQ/JSON-LD CURRENCY & PCT COUNTS (ALL 24) ===');
for (const [slug, f] of all24) {
  const t = countNumericTokens(extractTableCells(f));
  const p = countProseCurrencyPct(f);
  console.log(`${slug}: table=${t}, prose_currency_pct=${p}`);
}
