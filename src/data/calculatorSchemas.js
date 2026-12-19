import { allCalculators } from './calculatorRegistry';

export const calculatorFaqs = {
  "bmi-calculator": [
    {
      "q": "Is the healthy BMI range identical for men and women?",
      "a": "Yes, standard WHO guidelines define 18.5 to 24.9 as the normal range for both adult men and women. However, women naturally maintain a higher biological percentage of essential body fat (10-13% vs 3-5% for men) at the exact same numerical BMI."
    },
    {
      "q": "Can you be metabolically fit while classified as overweight?",
      "a": "Yes. Individuals with strong cardiovascular endurance, high skeletal muscle mass, and normal blood pressure, fasting glucose, and lipid profiles frequently exhibit 'metabolically healthy overweight' phenotypes."
    },
    {
      "q": "How many kilograms or pounds equal 1 point on the BMI scale?",
      "a": "For an adult of average height (5'7\\\" or 170 cm), approximately 2.9 kilograms (6.4 lbs) of body mass corresponds to exactly 1 BMI point."
    },
    {
      "q": "Does BMI criteria change for senior citizens over age 65?",
      "a": "Geriatric nutritionists and clinical studies recommend that seniors maintain a slightly higher BMI range of 23.0 to 27.0, as modest nutritional reserves provide vital protection against osteoporosis, fall injuries, and hospital convalescence."
    },
    {
      "q": "What tools should I consult alongside my BMI score?",
      "a": "Combine your BMI score with our Body Fat Calculator (using the U.S. Navy method for fat vs. lean mass analysis) and our TDEE Calculator to establish your precise daily maintenance caloric baseline."
    },
    {
      "q": "Why does BMI misclassify muscular athletes and bodybuilders?",
      "a": "BMI calculates total body mass relative to height without distinguishing between lean skeletal muscle and adipose tissue. Because muscle tissue is 18% denser than fat, muscular athletes often register in the overweight or obese ranges despite having low body fat."
    }
  ],
  "tdee-calculator": [
    {
      "q": "What is the fundamental difference between BMR and TDEE?",
      "a": "Basal Metabolic Rate (BMR) is the bare minimum energy your body requires to stay alive at complete rest (breathing, cellular repair, heartbeat). Total Daily Energy Expenditure (TDEE) accounts for all daily movement, digestion, walking, and physical exercise."
    },
    {
      "q": "How large of a calorie deficit is safe for fat loss?",
      "a": "A deficit of 300 to 500 calories below your maintenance TDEE is universally recommended. This produces a safe, sustainable fat loss rate of 0.35 to 0.5 kg (0.75 to 1 lb) per week without causing muscle wasting or hormonal disruption."
    },
    {
      "q": "What is NEAT and how does it affect my TDEE?",
      "a": "NEAT (Non-Exercise Activity Thermogenesis) encompasses all energy expended outside of sleeping, eating, and sports—such as pacing, typing, climbing stairs, and fidgeting. NEAT can vary by up to 800 calories between individuals of the same weight!"
    },
    {
      "q": "Why has my weight loss stalled even though I eat below my TDEE?",
      "a": "Plateaus are commonly caused by temporary water retention (cortisol from dieting), unmeasured weekend caloric splurges, or decreased unconscious NEAT movement. Weigh yourself daily and compare weekly averages over three to four weeks."
    },
    {
      "q": "How should I distribute my TDEE into macronutrients?",
      "a": "Once your calorie target is determined, use our Macro Calculator to split your calories into protein (1.6 to 2.2g per kg of bodyweight to preserve muscle), healthy fats (20% to 30% of total calories), and carbohydrates for workout performance."
    },
    {
      "q": "Should I eat back the calories burned during workouts?",
      "a": "No, you should not eat back workout calories. Your TDEE activity multiplier already incorporates your weekly exercise energy expenditure into your baseline maintenance figure. Adding tracked exercise calories back on top will erase your planned caloric deficit."
    }
  ],
  "macro-calculator": [
    {
      "q": "What is the biological difference between macros and total calories?",
      "a": "Calories determine whether you gain, lose, or maintain body weight (energy balance). Macronutrients determine the quality of that weight change—specifically, whether you lose pure adipose tissue while preserving skeletal muscle, or lose muscle while retaining stubborn fat. Protein provides amino acids for muscle protein synthesis (MPS), carbohydrates replenish muscle glycogen for high-intensity training, and fats sustain steroid hormone synthesis (testosterone, estrogen)."
    },
    {
      "q": "Why does fat contain 9 kcal/gram while protein and carbs only contain 4 kcal/gram?",
      "a": "Fat molecules (triglycerides) have a significantly higher ratio of carbon-hydrogen bonds and fewer oxygen atoms than carbohydrates or amino acids. This chemical structure makes fats more energy-dense, releasing 9 kilocalories of metabolic heat per gram upon oxidative phosphorylation, compared to 4 kcal/gram for glucose and proteins."
    },
    {
      "q": "How much protein is scientifically necessary for muscle preservation during a cut?",
      "a": "A comprehensive meta-analysis by Morton et al. in the British Journal of Sports Medicine and ISSN position stands indicate that 1.6 to 2.2 grams of protein per kilogram of total body weight (0.7 to 1.0 g/lb) is optimal for muscle protein synthesis. In a caloric deficit (cutting phase), increasing protein up to 2.3–2.8 g/kg of lean body mass prevents muscle catabolism and elevates satiety via peptide YY and GLP-1 secretion."
    },
    {
      "q": "What is 'Carb Cycling' and should beginners use it?",
      "a": "Carb cycling involves alternating between high-carbohydrate days (scheduled on heavy training days like legs or back) and low-carbohydrate, higher-fat days (on rest days). While it can optimize insulin sensitivity and training performance for advanced competitors, total weekly caloric deficit and consistent daily protein intake govern 90% of fat loss outcomes."
    },
    {
      "q": "Should I weigh my food raw or cooked when tracking macronutrients?",
      "a": "Always weigh foods raw when possible. Cooking alters water and moisture content drastically. For example, 100 grams of raw chicken breast contains ~23g of protein. After cooking, moisture loss shrinks it to ~75 grams while retaining the same 23g of protein. If you log 100g of cooked chicken as raw, you significantly miscalculate your protein and calorie intake."
    },
    {
      "q": "How does alcohol fit into daily macronutrient tracking?",
      "a": "Alcohol is often called the 'fourth macronutrient' because it yields 7 kcal per gram. However, it cannot be stored as glycogen or muscle tissue. When alcohol is present, hepatic liver enzymes prioritize acetate oxidation over fatty acid breakdown, temporarily arresting lipolysis (fat burning). To track alcohol, divide its total calories by 4 to log as carbs, or by 9 to log as dietary fat."
    }
  ],
  "body-fat-calculator": [
    {
      "q": "Why is body fat percentage a far superior health metric than BMI?",
      "a": "Body fat percentage distinguishes between fat mass and lean muscle mass, offering an accurate assessment of true metabolic health. Standard BMI formulas consider only height and weight, frequently misclassifying muscular athletes as 'overweight' while failing to diagnose sarcopenic 'skinny-fat' individuals who possess high visceral fat despite a low scale weight."
    },
    {
      "q": "How accurate is the U.S. Navy Circumference method compared to DEXA?",
      "a": "In clinical validations by the Naval Health Research Center, the U.S. Navy method demonstrates an average error rate of only 3% to 4% compared to clinical dual-energy X-ray absorptiometry (DEXA) scans. When neck, waist, and hip circumferences are measured consistently with proper tape tension, it serves as an exceptionally reliable tracking tool."
    },
    {
      "q": "What are the biological risks of dropping below essential body fat levels?",
      "a": "Dropping below essential fat levels (under 5% for men, under 12% for women) triggers severe endocrine collapse. For women, it can cause athletic amenorrhea (cessation of menstrual cycles) and premature bone demineralization (osteopenia). For men, it causes drastic testosterone depletion, chronic fatigue, immune suppression, and thyroid hormone reduction."
    },
    {
      "q": "What is the difference between visceral fat and subcutaneous fat?",
      "a": "Subcutaneous fat resides directly beneath the skin and serves primarily as insulation and energy storage. Visceral fat wraps around internal abdominal organs (liver, kidneys, intestines). High visceral fat is biologically active, releasing inflammatory cytokines that elevate the risk of arterial disease, non-alcoholic fatty liver, and type 2 diabetes."
    },
    {
      "q": "What is a realistic and healthy rate of body fat reduction per month?",
      "a": "A safe, sustainable rate of body fat loss is approximately 0.5% to 1.0% of body fat per month (equivalent to 1 to 2 lbs of pure adipose tissue per week for an average adult). Attempting to drop fat faster through extreme caloric deficits inevitably leads to muscle catabolism and metabolic slowdown."
    },
    {
      "q": "When and how frequently should I measure body circumferences?",
      "a": "Measure once every 2 to 4 weeks, consistently first thing in the morning in a fasted state before consuming breakfast or liquids. Daily measurements are discouraged because sodium intake, water retention, and digestion cause temporary perimeter fluctuations."
    }
  ],
  "calories-burned-calculator": [
    {
      "q": "How does the scientific MET formula calculate calories burned?",
      "a": "The Metabolic Equivalent of Task (MET) quantifies the oxygen consumption of physical work relative to resting quiet sitting (1 MET = 3.5 ml of oxygen consumed per kg of body weight per minute). One liter of oxygen consumed metabolizes roughly 5 kcal. Therefore, the formula: Calories/min = (MET × Body Weight in kg × 3.5) ÷ 200 precisely calculates metabolic energy expenditure across any duration."
    },
    {
      "q": "What is the difference between Gross Calories and Net Calories burned?",
      "a": "Gross calories burned includes both the energy cost of the exercise AND your basal metabolic rate (the calories you would have burned simply resting during those 45 minutes). Net calories burned subtracts your resting burn, revealing the true additional energy expenditure demanded by the workout. For a 45-minute workout, your resting burn accounts for roughly 40 to 60 kcal of the total reported figure."
    },
    {
      "q": "Why do heavier individuals burn more calories doing the exact same exercise?",
      "a": "Physical work is defined mathematically as Force × Distance. Moving a heavier mass against gravity—whether swinging legs while running, climbing steps, or pumping arms while swimming—requires more muscular tension, greater mechanical work, and higher oxygen consumption, resulting in a higher caloric expenditure."
    },
    {
      "q": "How accurate are smartwatches and fitness trackers compared to this formula?",
      "a": "A comprehensive Stanford University clinical study found that commercial fitness trackers (Apple Watch, Fitbit, Garmin) overestimate calories burned during cardio and weight lifting by 27% to 40% on average. Wrist-worn optical heart rate sensors struggle with grip changes and skin temperature. The MET-based clinical equation remains the standard academic benchmark used in metabolic research."
    },
    {
      "q": "What is the 'Afterburn Effect' (EPOC) and how many calories does it really burn?",
      "a": "Excess Post-Exercise Oxygen Consumption (EPOC) refers to the elevated metabolic rate following strenuous activity as your body restores ATP, clears lactate, and repairs muscle tissue. While fitness marketing often claims EPOC burns hundreds of extra calories for days, sports science demonstrates EPOC typically accounts for only 6% to 15% of the total exercise caloric cost, primarily after true high-intensity interval training (HIIT)."
    },
    {
      "q": "Is cardio or strength training better for long-term fat loss?",
      "a": "Cardio burns more calories *during* the workout session per minute. However, progressive resistance training stimulates muscle protein synthesis, preserving and building lean muscle mass. Because lean tissue is metabolically active, maintaining muscle prevents the drop in resting metabolic rate (BMR) that typically accompanies a caloric deficit, making a combination of both optimal."
    }
  ],
  "water-intake-calculator": [
    {
      "q": "Why is the traditional '8 glasses a day' rule outdated?",
      "a": "The '8x8 rule' (eight 8-ounce glasses daily, ~1.9 liters) is a general rule of thumb from the 1940s that disregards individual differences. Fluid needs vary drastically based on body mass, muscle percentage, sweat rate, ambient climate, and activity. A 50 kg sedentary person and a 95 kg construction worker require vastly different amounts of water. The weight-based rule of thumb (30–35 ml/kg) provides a practical, individualized starting estimate, though daily fluid needs vary with climate, diet, and metabolism."
    },
    {
      "q": "Does this calculation include water obtained from solid food?",
      "a": "No, this calculator specifically estimates your recommended fluid intake from drinking water and hydrating beverages. According to the National Academies of Sciences, Engineering, and Medicine (NASEM, formerly NAM/IOM), approximately 20% to 25% of total daily water intake typically comes from moisture in food (such as fruits, vegetables, and soups). The remaining 75% to 80% is obtained from beverages. Note that NASEM sets general population Adequate Intake benchmarks (3.7 L/day for adult men, 2.7 L/day for adult women across all sources combined), rather than endorsing a single mathematical equation."
    },
    {
      "q": "Do tea and coffee count towards my daily hydration goal?",
      "a": "Yes, caffeinated beverages like moderate coffee and tea do contribute to daily fluid intake. While caffeine has a mild diuretic property, extensive research published in PLOS ONE shows that for regular caffeine consumers, the fluid volume ingested far outweighs the mild diuretic effect, providing effective net hydration."
    },
    {
      "q": "What is the best way to verify if I am properly hydrated?",
      "a": "The most reliable, immediate biomarker is urine color. Pale straw or light lemonade-colored urine indicates optimal hydration. Dark yellow or amber urine signals mild-to-moderate dehydration, indicating you need to drink fluids immediately. Completely clear, water-like urine consistently throughout the day may indicate over-hydration and electrolyte dilution."
    },
    {
      "q": "Can drinking too much water be dangerous (Water Intoxication)?",
      "a": "Yes. Hyponatremia occurs when excessive plain water is consumed faster than the kidneys can excrete it (roughly 0.8 to 1.0 liter per hour). This dangerously dilutes blood sodium levels, causing cellular swelling, nausea, confusion, and in extreme cases, seizures. To prevent this, space your fluid intake evenly across the day and include electrolytes during heavy endurance workouts."
    },
    {
      "q": "How should I adjust water intake in hot or humid weather?",
      "a": "In ambient temperatures above 30°C (86°F) or during high relative humidity, sweat evaporation is less efficient, causing increased sweat volume. In hot climates, increase your baseline fluid consumption by 500 to 1,000 ml per day and consume mineral-rich fluids or an electrolyte supplement to replenish lost sodium and potassium."
    }
  ],
  "pregnancy-due-date-calculator": [
    {
      "q": "How is an estimated due date (EDD) calculated using Naegele's Rule?",
      "a": "Naegele's Rule adds 280 days (40 gestational weeks or 10 lunar months) to the first day of your last normal menstrual period (LMP). It assumes a standard 28-day menstrual cycle where ovulation occurs precisely on day 14. For longer or shorter cycles, days are added or subtracted accordingly."
    },
    {
      "q": "What percentage of babies are actually born on their exact calculated due date?",
      "a": "Statistically, only approximately 4% to 5% of infants arrive on their exact estimated due date. However, roughly 90% of spontaneous healthy births occur within a normal physiological window of two weeks before or two weeks after the projected date (between 37 and 42 completed gestational weeks)."
    },
    {
      "q": "Why does gestational age differ from the actual age of the developing fetus?",
      "a": "Gestational age is measured from the first day of the last menstrual period, roughly two weeks before conception occurs. Therefore, gestational age is approximately two weeks older than the actual embryonic post-conceptional age."
    },
    {
      "q": "How does an early first-trimester ultrasound affect my due date?",
      "a": "A crown-rump length (CRL) measurement taken via ultrasound between 8 and 13 weeks of gestation is the most accurate clinical dating method available. If the ultrasound estimate diverges from the LMP-calculated due date by more than 5 to 7 days, the American College of Obstetricians and Gynecologists (ACOG) recommends adopting the ultrasound date."
    },
    {
      "q": "How is due date calculated for In Vitro Fertilization (IVF) pregnancies?",
      "a": "For IVF pregnancies, the due date is calculated with absolute mathematical precision from the embryo transfer date. For a Day-3 embryo transfer, 263 days are added; for a Day-5 blastocyst transfer, 261 days are added."
    },
    {
      "q": "What are the clinical definitions of preterm, full term, and post-term pregnancy?",
      "a": "According to ACOG guidelines: Preterm is delivery prior to 37 completed weeks; Early Term is 37 weeks 0 days to 38 weeks 6 days; Full Term is 39 weeks 0 days to 40 weeks 6 days; Late Term is 41 weeks 0 days to 41 weeks 6 days; and Post-term is 42 weeks 0 days and beyond."
    },
    {
      "q": "How does irregular cycle length impact due date accuracy?",
      "a": "In women with cycles varying from 32 to 35 days, ovulation occurs later than day 14. Failing to adjust for cycle length leads to an artificially early due date, which can cause false clinical alarms regarding post-date induction."
    }
  ],
  "mortgage-calculator": [
    {
      "q": "Does this calculator include property taxes and insurance?",
      "a": "This calculator computes baseline Principal and Interest (P&I). To calculate your complete monthly housing budget, check your local municipal property tax rate and obtain a homeowner insurance quote, adding them to your monthly estimate."
    },
    {
      "q": "How much does a 20% down payment really save me?",
      "a": "A 20% down payment eliminates costly monthly PMI fees, secures superior interest rates from lenders, reduces your borrowed principal, and immediately provides a 20% home equity safety cushion against property market fluctuations."
    },
    {
      "q": "Can I pay extra toward my principal to shorten the mortgage?",
      "a": "Yes! Making just one additional monthly mortgage payment per year on a 30-year fixed loan can shorten your overall repayment term by four to seven years and save tens of thousands of dollars in interest charges."
    },
    {
      "q": "Should I choose a 15-year or 30-year mortgage term?",
      "a": "A 30-year loan offers lower required monthly payments, providing monthly cash flow flexibility. A 15-year mortgage offers lower interest rates and slashes total interest by more than half, but demands a significantly higher monthly cash outlay."
    },
    {
      "q": "How does refinancing my mortgage work?",
      "a": "Refinancing replaces your existing loan with a new loan at a lower interest rate or different term. If current market rates drop by 1% or more below your existing rate, refinancing can substantially lower your monthly obligations."
    },
    {
      "q": "What is the difference between mortgage interest rate and APR?",
      "a": "The nominal interest rate is the base percentage charged on your principal balance, whereas the Annual Percentage Rate (APR) incorporates upfront closing costs, discount points, broker fees, and lender origination fees, representing your true annual borrowing cost."
    }
  ],
  "loan-calculator": [
    {
      "q": "What is a Fixed Monthly Loan Payment (APR)?",
      "a": "A fixed monthly loan payment is a predictable installment made to a lender on a specific date each month. It covers both interest accrued and principal reduction so the debt reaches exactly zero at the end of the term."
    },
    {
      "q": "How much does a shorter loan term save in interest?",
      "a": "A shorter loan term requires higher monthly installments, but it drastically reduces the number of months interest compounds. For example, shortening a $20,000 loan from 5 years to 3 years can save over $1,500 in pure interest."
    },
    {
      "q": "Can I pay extra towards my loan principal each month?",
      "a": "Yes, on most standard amortized loans with no prepayment penalties, extra principal payments directly reduce the outstanding balance, lowering all subsequent interest calculations and accelerating debt payoff."
    },
    {
      "q": "What is the difference between a secured and unsecured loan?",
      "a": "A secured loan is backed by collateral (such as a vehicle or home title), which the lender can repossess upon default, resulting in lower interest rates. An unsecured loan (such as a personal loan) requires no collateral but carries higher rates."
    },
    {
      "q": "How does my credit score affect the loan interest rate?",
      "a": "Borrowers with excellent credit scores (740+) generally qualify for the lowest benchmark interest rates, while subprime scores (under 620) may result in rates two to four times higher, adding thousands of dollars to borrowing costs."
    },
    {
      "q": "Can I refinance an existing loan to a lower interest rate?",
      "a": "Yes, refinancing allows you to replace an existing debt with a new loan featuring a lower APR or shorter repayment term, lowering your monthly monthly payment and eliminating hundreds or thousands in lifetime interest expense."
    }
  ],
  "compound-interest-calculator": [
    {
      "q": "What is the difference between APR and APY?",
      "a": "APR (Annual Percentage Rate) reflects the simple annual interest rate without compounding. APY (Annual Percentage Yield) accounts for the frequency of compounding during the year, showing the true effective annual return."
    },
    {
      "q": "What is the \"Rule of 72\" in personal finance?",
      "a": "The Rule of 72 is a mental shortcut to estimate how many years it will take to double your money. Divide 72 by your annual interest rate. For example, at an 8% return rate, your investment doubles approximately every 9 years (72 ÷ 8 = 9)."
    },
    {
      "q": "Does compounding more frequently (daily vs. monthly) produce much more money?",
      "a": "While more frequent compounding always yields higher returns, the difference between monthly and daily compounding on retail balances is typically less than 0.1% due to the mathematical limits of continuous compounding (Euler's number e)."
    },
    {
      "q": "Can compound interest work negatively against me?",
      "a": "Yes. High-interest debt (such as credit cards carrying 20% to 28% APR) compounds against you. If you pay only the minimum balance, compounding interest can double your debt in just a few years."
    },
    {
      "q": "Are compound interest earnings subject to tax?",
      "a": "In taxable brokerage or savings accounts, earned interest and dividends are subject to capital gains or income taxes annually. Utilizing tax-advantaged accounts (such as a 401(k), Roth IRA, or UK ISA) allows your returns to compound completely tax-free."
    },
    {
      "q": "What is the difference between APR and APY in compounding?",
      "a": "APR (Annual Percentage Rate) reflects the base nominal interest rate without accounting for intra-year compounding. APY (Annual Percentage Yield) accounts for compounding frequency (monthly, daily), showing the genuine effective annual rate earned on your balance."
    }
  ],
  "currency-converter": [
    {
      "q": "What is the 'Mid-Market Exchange Rate' and why is it important?",
      "a": "The mid-market rate (also known as the interbank rate) represents the real-time midpoint between global wholesale buy (bid) and sell (ask) rates traded by major international banks. It is the fairest exchange rate without hidden markups. Our converter displays this true mid-market baseline so you can evaluate the hidden fees charged by retail banks and airport kiosks."
    },
    {
      "q": "Why do retail banks and credit cards offer worse rates than Google or CalcZoon?",
      "a": "Retail banks and currency exchange kiosks make substantial profit margins by adding a hidden markup (typically 2.5% to 5.0% for commercial banks, and up to 12% to 15% at airports) onto the real mid-market rate. They advertise '0% commission' while quietly manipulating the conversion rate in their favor."
    },
    {
      "q": "What is Dynamic Currency Conversion (DCC) and why should I always decline it abroad?",
      "a": "When using a credit or debit card abroad, overseas ATMs and card terminals often prompt: 'Do you want to be billed in your home currency (USD) or local currency (EUR)?' This is Dynamic Currency Conversion. Always select the LOCAL currency! If you choose your home currency, the local merchant's bank applies an exorbitant 4% to 8% markup over the interbank exchange rate."
    },
    {
      "q": "How do central bank interest rates influence currency fluctuations?",
      "a": "Foreign exchange valuations are heavily driven by interest rate differentials set by central banks (such as the Federal Reserve, European Central Bank, or Bank of England). Higher relative interest rates attract global capital seeking higher yields on government bonds, driving up demand and purchasing value for that nation's currency."
    },
    {
      "q": "What is the best way to transfer large sums of money internationally?",
      "a": "For transfers exceeding $1,000, specialized online international money transfer services (like Wise, OFX, or Interactive Brokers) typically charge between 0.3% and 0.6% over the mid-market rate, compared to traditional commercial wire transfers which charge fixed $30-$50 wire fees plus a 3% hidden exchange spread."
    },
    {
      "q": "How often do foreign exchange rates update in global markets?",
      "a": "The global forex market operates 24 hours a day, 5.5 days a week (from Sunday 5 PM EST to Friday 5 PM EST). High-frequency interbank currency quotes fluctuate continuously tick-by-tick based on global economic data releases, inflation reports, geopolitical events, and cross-border trade settlements."
    }
  ],
  "savings-calculator": [
    {
      "q": "How does monthly compounding affect my total savings interest?",
      "a": "Compounding frequency determines how often earned interest is added to your principal balance to start earning interest itself. With monthly compounding, your interest is recalculated and added to your balance 12 times per year. Over a 10-year period, monthly compounding generates significantly higher terminal returns than annual compounding because your principal base expands every 30 days."
    },
    {
      "q": "What is the difference between an APY and an APR on savings accounts?",
      "a": "The Annual Percentage Rate (APR) reflects the simple nominal interest rate over a year without accounting for compounding. The Annual Percentage Yield (APY) reflects the true annual return earned when compounding is factored in. For example, a high-yield savings account (HYSA) with a 5.00% APR compounded monthly produces an effective APY of approximately 5.12%."
    },
    {
      "q": "How many months of living expenses should I keep in an Emergency Fund?",
      "a": "Financial planners recommend maintaining 3 to 6 months of essential living expenses (rent/mortgage, utilities, food, insurance, debt minimums) in an accessible High-Yield Savings Account (HYSA). Freelancers, single-income households, or business owners should aim for 9 to 12 months of reserves to safeguard against economic volatility."
    },
    {
      "q": "When should I save in an HYSA versus investing in index funds?",
      "a": "Funds required within 1 to 3 years (emergency funds, home down payment, vehicle purchase, upcoming taxes) belong in capital-preservation instruments like high-yield savings accounts or Certificates of Deposit (CDs) to avoid market drawdown risk. Capital designated for horizons beyond 5 to 7 years should be invested in diversified index funds to outpace long-term inflation."
    },
    {
      "q": "Are high-yield savings accounts safe and insured against bank failure?",
      "a": "Yes, provided the bank is FDIC-insured (in the United States) or FSCS-insured (in the United Kingdom). In the US, the Federal Deposit Insurance Corporation (FDIC) guarantees deposits up to $250,000 per depositor, per insured bank, per ownership category. In the UK, the Financial Services Compensation Scheme protects up to £85,000."
    },
    {
      "q": "How does the 'Rule of 72' help estimate how fast savings double?",
      "a": "The Rule of 72 is a mental math shortcut to calculate the number of years required for an investment to double at a fixed annual rate of return. Simply divide 72 by the annual interest rate. For example, at a 6% return, your money doubles in approximately 12 years (72 ÷ 6 = 12). At 9%, it doubles in approximately 8 years (72 ÷ 9 = 8)."
    }
  ],
  "retirement-calculator": [
    {
      "q": "What is the 4% Safe Withdrawal Rule in retirement planning?",
      "a": "Formulated in the famous Trinity Study by Cooley, Hubbard, and Walz (1998), the 4% Rule states that a retiree can withdraw 4% of their total investment portfolio in the first year of retirement, and adjust subsequent annual withdrawals for inflation, with a 95% historical probability that the nest egg will last at least 30 years across diversified stocks and bonds."
    },
    {
      "q": "What is a realistic annual rate of return for a retirement portfolio?",
      "a": "Historically, the S&P 500 has averaged an annualized nominal return of approximately 10% (around 7% after adjusting for long-term historical inflation). For a diversified portfolio containing 70% equities and 30% fixed-income bonds, financial planners typically model a conservative 6% to 8% nominal annual return."
    },
    {
      "q": "How does inflation impact my projected retirement purchasing power?",
      "a": "Inflation erodes the purchasing power of money over time. An average annual inflation rate of 3% will cause prices to double roughly every 24 years (Rule of 72). Therefore, a $1,000,000 portfolio in 30 years will have the equivalent purchasing power of roughly $412,000 in today's money. To calculate inflation-adjusted values, subtract your expected inflation rate from your nominal return."
    },
    {
      "q": "Should I prioritize a Roth IRA / 401(k) or a Traditional account?",
      "a": "Traditional retirement accounts are funded with pre-tax dollars, lowering your current taxable income, but withdrawals in retirement are taxed as ordinary income. Roth accounts use after-tax contributions, allowing your investments and future withdrawals to compound 100% tax-free. Generally, if you expect to be in a higher tax bracket at retirement, Roth accounts are advantageous; if you expect a lower bracket, Traditional is often preferred."
    },
    {
      "q": "What is the biggest cost of delaying retirement investing by 10 years?",
      "a": "The greatest cost is lost compound interest. For example, an individual investing $300/month from age 25 to 65 at 8% return accumulates roughly $932,000 (having invested $144,000). If that same person waits until age 35 to start, they accumulate only $410,000. That 10-year delay costs over $520,000 in compound growth that cannot be made up without tripling monthly deposits."
    },
    {
      "q": "How much total savings do financial planners recommend before retiring?",
      "a": "A widely accepted benchmark (such as the Fidelity Retirement Savings Milestones) recommends saving: 1x your annual salary by age 30, 3x by age 40, 6x by age 50, 8x by age 60, and 10x to 12x your salary by age 67. Combined with Social Security or government pensions, this maintains pre-retirement lifestyle standards."
    }
  ],
  "sip-calculator": [
    {
      "q": "What is a Systematic Investment Plan (SIP) and how does it work?",
      "a": "A Systematic Investment Plan (SIP) is a structured investment methodology where you commit a fixed amount of capital at regular monthly intervals into a mutual fund, ETF, or index fund. By investing automatically every 30 days regardless of market fluctuations, you implement Dollar-Cost Averaging (DCA), buying more fund units when prices decline and fewer units when prices surge."
    },
    {
      "q": "Why does an SIP outperform trying to time the stock market?",
      "a": "Market timing requires being right twice: predicting the market peak to sell and predicting the bottom to rebuy. Historical studies by J.P. Morgan Asset Management show that missing just the 10 best trading days in the S&P 500 over a 20-year period cuts your overall portfolio returns by more than half. An SIP removes emotional market timing, ensuring you never miss explosive market recovery rallies."
    },
    {
      "q": "What is the difference between an Annuity Due (SIP) and Ordinary Annuity?",
      "a": "In an ordinary annuity, deposits are made at the *end* of each monthly cycle. In an SIP (Annuity Due), contributions occur at the *beginning* of the period. This means each monthly installment earns an additional 30 days of compounding, represented mathematically by multiplying the future value annuity formula by (1 + r)."
    },
    {
      "q": "Can I increase my monthly SIP amount as my salary rises (Step-Up SIP)?",
      "a": "Yes, this strategy is known as a Step-Up SIP. Increasing your monthly investment by 5% to 10% annually in step with annual career raises dramatically increases terminal wealth. For example, a 10% annual step-up on a 20-year SIP can double your final portfolio balance compared to a static flat contribution."
    },
    {
      "q": "What is a realistic expected annual CAGR return for an equity index SIP?",
      "a": "Historically, broad market equity indices (like the S&P 500 or MSCI World Index) have delivered nominal annualized returns between 9% and 11% over 20+ year horizons (approximately 6.5% to 7.5% real return after inflation). Financial planners recommend modeling 8% to 10% for conservative, realistic projections."
    },
    {
      "q": "Are there penalties for stopping, pausing, or modifying an SIP?",
      "a": "No. In modern open-ended mutual funds and retail brokerage platforms, you can pause, decrease, or terminate an SIP mandate at any time without administrative penalties. However, early redemption of fund units within 1 year may incur exit loads (typically 0.5% to 1.0%) or short-term capital gains tax depending on jurisdiction."
    }
  ],
  "percentage-calculator": [
    {
      "q": "How do you calculate the percentage of a number manually?",
      "a": "To find P% of a number X, divide the percentage P by 100 to convert it into a decimal fraction, and then multiply by the total number X. Mathematically: Result = (P / 100) * X. For instance, to compute 15% of $80, compute (15 / 100) * 80 = 0.15 * 80 = $12.00."
    },
    {
      "q": "How do I calculate a percentage increase or decrease between two values?",
      "a": "To calculate percentage change from initial value X to final value Y, subtract the starting value from the final value, divide by the original starting value, and multiply by 100: Percentage Change = ((Final - Initial) / Initial) * 100. A positive outcome represents percentage growth or markup, while a negative figure denotes a reduction or discount."
    },
    {
      "q": "What is the critical difference between percentage change and percentage points?",
      "a": "A percentage point represents the simple arithmetic difference between two percentage figures, whereas percentage change measures relative proportional movement. For example, if an interest rate moves from 5% to 6%, it has increased by 1 percentage point, but represents a 20% relative increase ((6 - 5) / 5 * 100 = 20%). Conflating the two is a frequent financial reporting error."
    },
    {
      "q": "Why does a 20% price increase followed by a 20% decrease not return to the original amount?",
      "a": "Percentage changes operate on asymmetric bases. If a $100 product rises by 20%, its new cost becomes $120. A subsequent 20% discount applies to the new $120 price base ($120 * 0.20 = $24 deduction), reducing the final price to $96. Because the reduction base is larger than the starting base, identical percentages do not cancel each other out."
    },
    {
      "q": "How can I calculate the original price before a discount was applied?",
      "a": "To find the original pre-discount price (reverse percentage), divide the sale price by (1 - (Discount % / 100)). For example, if a jacket sells for $80 after a 20% discount, divide $80 by (1 - 0.20) = $80 / 0.80 = $100.00 original price."
    },
    {
      "q": "How do I convert fractions and decimals into percentages?",
      "a": "To convert any fraction (such as 3/8) into a percentage, divide the numerator by denominator to get the decimal representation (3 / 8 = 0.375), and multiply by 100 (0.375 * 100 = 37.5%). To convert a decimal directly, shift the decimal point two digits to the right and append the % sign."
    }
  ],
  "fraction-calculator": [
    {
      "q": "How do you add or subtract fractions with unlike denominators?",
      "a": "To add or subtract fractions with different denominators, you must first find a common denominator—ideally the Least Common Multiple (LCM) of both denominators. Multiply the numerator and denominator of each fraction by the necessary factor to convert them to equivalent fractions with matching denominators, then add or subtract only the numerators while keeping the common denominator constant."
    },
    {
      "q": "What is the 'Keep, Change, Flip' (KCF) rule for dividing fractions?",
      "a": "Dividing by a fraction is mathematically identical to multiplying by its reciprocal. The KCF rule states: 1. Keep the first fraction as it is; 2. Change the division symbol (÷) to multiplication (×); 3. Flip the second fraction upside down (invert numerator and denominator). For example: (2/3) ÷ (4/5) becomes (2/3) × (5/4) = 10/12 = 5/6."
    },
    {
      "q": "What is the difference between a Proper, Improper, and Mixed Fraction?",
      "a": "A proper fraction has a numerator smaller than its denominator (e.g. 3/4), representing a value less than 1. An improper fraction has a numerator greater than or equal to its denominator (e.g. 7/4), representing a value greater than or equal to 1. A mixed fraction writes an improper fraction as a whole integer plus a proper fraction remainder (e.g. 1 3/4)."
    },
    {
      "q": "How do you simplify (reduce) a fraction to its lowest terms?",
      "a": "To simplify a fraction, calculate the Greatest Common Divisor (GCD) of both the numerator and denominator, then divide both numbers by that GCD. For example, in 24/36, the GCD is 12. Dividing 24 ÷ 12 = 2 and 36 ÷ 12 = 3 yields the simplified irreducible fraction 2/3."
    },
    {
      "q": "Why can the denominator of a fraction never be zero?",
      "a": "In mathematics, division by zero is undefined. A fraction represents dividing a whole quantity into equal parts (e.g. dividing a pizza into 4 slices). Dividing by zero would mean partitioning a finite quantity into zero parts, which creates an arithmetic contradiction that violates field axioms of real numbers."
    },
    {
      "q": "How do you convert a fraction into an exact decimal and percentage?",
      "a": "To convert a fraction to a decimal, divide the numerator by the denominator using long division (e.g. 5 ÷ 8 = 0.625). To express that decimal as a percentage, multiply the resulting decimal by 100 and append the % sign (0.625 × 100 = 62.5%)."
    }
  ],
  "scientific-calculator": [
    {
      "q": "How do I toggle between Degrees and Radians mode?",
      "a": "Click the RAD/DEG toggle button located on the top-left of the keypad. In DEG (degree) mode, trigonometric inputs like sin(30) evaluate against 360-degree angles (yielding 0.5). In RAD (radian) mode, angles are evaluated along circular arc lengths (where π radians equal 180 degrees)."
    },
    {
      "q": "What is the difference between log and ln on a scientific calculator?",
      "a": "The 'log' key denotes the common logarithm with base 10 (log₁₀), commonly used in acoustics (decibels), seismology (Richter scale), and chemistry (pH). The 'ln' key represents the natural logarithm with base e (where e ≈ 2.71828), ubiquitous in calculus, continuous compounding interest, physics, and biological population growth modeling."
    },
    {
      "q": "How does the scientific calculator handle Order of Operations (PEMDAS / BODMAS)?",
      "a": "The computation engine strictly follows standard algebraic operator precedence: Parentheses/Brackets first, Exponents and roots second, Multiplication and Division from left to right third, and Addition and Subtraction fourth. To override default precedence, nest terms within opening and closing parentheses."
    },
    {
      "q": "Why do I receive an 'Error' message on my calculation?",
      "a": "An 'Error' message occurs when an expression violates mathematical axioms or syntax rules. Frequent causes include mismatched or unclosed parentheses, attempting to divide a number by zero, taking the square root of a negative number without complex number mode, or evaluating tan(90°) in degree mode where tangent approaches infinity."
    },
    {
      "q": "Why do floating-point computer calculators sometimes produce micro-decimals like 0.30000000000000004?",
      "a": "Digital computers represent numbers using binary (base 2) floating-point arithmetic governed by the IEEE 754 standard. Certain base-10 fractions (such as 0.1 and 0.2) repeat infinitely in binary, creating tiny rounding artifacts. CalcZoon's engine applies precision rounding to eliminate these binary truncation artifacts."
    },
    {
      "q": "Is this scientific calculator free to use for academic exams and engineering homework?",
      "a": "Yes, CalcZoon's Scientific Calculator is 100% free with no registration or download required. It functions seamlessly on desktop computers, tablets, and smartphones, making it accessible for classroom exercises, engineering assignments, and lab work."
    }
  ],
  "triangle-calculator": [
    {
      "q": "What is Heron's Formula and when should it be used?",
      "a": "Heron's Formula is an algebraic equation derived by Heron of Alexandria around 60 AD that calculates the area of any triangle knowing exclusively the lengths of its three sides (a, b, c), without requiring perpendicular height or angle measurements. It works by first deriving the semi-perimeter: s = (a + b + c) ÷ 2, and then computing Area = √[s(s − a)(s − b)(s − c)]."
    },
    {
      "q": "What is the Triangle Inequality Theorem and why is it mandatory?",
      "a": "The Triangle Inequality Theorem states that for any valid geometric triangle, the sum of the lengths of any two sides must be strictly greater than the length of the remaining side: (a + b > c), (a + c > b), and (b + c > a). If the sum of two sides equals or is less than the third side, the line segments will collapse into a straight line or fail to meet, enclosing zero area."
    },
    {
      "q": "How do you calculate the area of an Equilateral Triangle?",
      "a": "Because all three sides are equal (a = b = c) and internal angles are 60°, the area formula simplifies to: Area = (√3 ÷ 4) × a² ≈ 0.43301 × a². For example, an equilateral triangle with 6 cm sides has an area of (√3 ÷ 4) × 36 = 9√3 ≈ 15.588 cm²."
    },
    {
      "q": "How do you find the area of a Right-Angled Triangle?",
      "a": "In a right triangle, the two perpendicular legs that meet at the 90° angle serve directly as the base and perpendicular height. Simply multiply the two shorter legs together and divide by 2: Area = (leg₁ × leg₂) ÷ 2. You do not need the hypotenuse to calculate area."
    },
    {
      "q": "What is the SAS (Side-Angle-Side) trigonometric area formula?",
      "a": "When you know the lengths of two adjacent sides (a and b) and the included angle (θ or C) between them, the area is calculated using the sine function: Area = ½ × a × b × sin(C). This eliminates the need to construct a perpendicular altitude."
    },
    {
      "q": "Why must perpendicular height be used instead of slant height?",
      "a": "Perpendicular height (altitude) represents the shortest orthogonal distance from the chosen base to the opposite apex vertex at an exact 90° angle. Using a slanted side length instead of true perpendicular height will artificially inflate your calculated area because hypotenuses are always longer than altitudes."
    }
  ],
  "statistics-calculator": [
    {
      "q": "What is the difference between Mean, Median, and Mode?",
      "a": "Mean is the mathematical average (sum of all values divided by count n). Median is the middle observation when values are arranged in ascending order, dividing the dataset into two equal halves. Mode is the value that appears with the highest frequency. When data contains extreme outliers or skewness, the median offers a much more accurate representation of central tendency than the mean."
    },
    {
      "q": "Why does Sample Standard Deviation divide by (n − 1) instead of n?",
      "a": "Dividing by (n − 1) is known as Bessel's Correction. In inferential statistics, calculating variance using sample mean (x̄) slightly underestimates true population variance because sample observations cluster closer to their sample mean than to the true unknown population mean (μ). Dividing by (n − 1) mathematically removes this negative bias."
    },
    {
      "q": "What does Standard Deviation communicate about data spread?",
      "a": "Standard deviation quantifies the average dispersion of data points around the mean. In a normal bell-curve distribution (Gaussian): approximately 68.2% of all data points fall within ±1 standard deviation of the mean, 95.4% fall within ±2 standard deviations, and 99.7% fall within ±3 standard deviations (the Empirical Rule)."
    },
    {
      "q": "When should I report Median instead of Mean?",
      "a": "Always report median for skewed distributions containing extreme outliers—such as household incomes, house sale prices, or website response latencies. For example, if nine people earn $50,000 and one person earns $5,000,000, the mean salary is $545,000 (misleading), while the median is $50,000 (accurately representative)."
    },
    {
      "q": "What is the difference between Sample Variance and Population Variance?",
      "a": "Population variance (σ²) is computed when you possess measurements for every single member of the target group (dividing by N). Sample variance (s²) is computed when you measure a subset or sample drawn from a larger population (dividing by n − 1 with Bessel's correction to prevent variance underestimation)."
    },
    {
      "q": "What does it mean if a dataset has 'No Unique Mode' or is 'Bimodal'?",
      "a": "If all numbers appear with equal frequency (e.g. 2, 4, 6, 8), no value is more frequent than any other, resulting in 'No Mode'. If two distinct values tie for the highest frequency, the distribution is Bimodal, indicating two separate clustering peaks (such as shoe sizes across a combined male and female group)."
    }
  ],
  "age-calculator": [
    {
      "q": "How is chronological age different from biological age?",
      "a": "Chronological age measures the absolute calendar time that has elapsed from your date of birth to the present. In contrast, biological age (epigenetic or physiological age) reflects the cellular health, organ integrity, and cumulative DNA damage of your tissues. Lifestyle choices (diet, exercise, stress, sleep) can cause biological age to be significantly younger or older than chronological age."
    },
    {
      "q": "On which date do people born on February 29th legally celebrate in non-leap years?",
      "a": "In common 365-day years, legal jurisdictions vary. Under English common law and in several US states, a leap-day baby is legally considered to reach their new age on March 1st. In other jurisdictions (such as France and New Zealand), the law specifies February 28th. Socially, leaplings often celebrate on either February 28th or March 1st."
    },
    {
      "q": "How does this calculator handle months with differing numbers of days?",
      "a": "The algorithm computes calendar age by borrowing days from the preceding calendar month when the reference day is smaller than the birth day. If you were born on March 31st and the reference date is April 30th, the system borrows March's 31 days to ensure mathematical precision without arbitrary 30-day approximations."
    },
    {
      "q": "Can I use this tool to calculate age on a past or future date?",
      "a": "Yes! By modifying the 'Age as of Date' input, you can calculate how old someone was on a historical date (such as their wedding day or graduation) or determine their future age (such as when they reach statutory retirement age or pension eligibility)."
    },
    {
      "q": "Why is precise chronological age critical in pediatric healthcare?",
      "a": "Pediatricians and clinical researchers track child development in exact weeks and months rather than rounded years. Pediatric immunization schedules, developmental milestones (sitting, walking, speech), and World Health Organization (WHO) growth charts for weight and head circumference depend on exact day counts."
    },
    {
      "q": "How does traditional East Asian age reckoning differ from Western age?",
      "a": "In traditional East Asian age reckoning (such as the historical Korean age or Chinese nominal age), a baby is considered 1 year old at birth, and everyone gains an additional year together on New Year's Day (or the Lunar New Year). Consequently, an infant born on December 31st would be considered 2 years old on January 1st under traditional reckoning, but only 1 day old under Western chronological reckoning."
    }
  ],
  "discount-calculator": [
    {
      "q": "Why aren't stackable promotional discounts added together directly?",
      "a": "In commercial retail, secondary or stackable coupons are applied sequentially to the already discounted subtotal, not to the original sticker price. For example, if an item has a 30% sale discount and you apply an extra 20% coupon, the 20% is subtracted from the 70% remaining balance (20% of 70% = 14%), resulting in an effective total discount of 44% (30% + 14%), rather than 50%."
    },
    {
      "q": "Is statutory sales tax calculated before or after the store discount is deducted?",
      "a": "For standard retailer store discounts, clearance markdowns, and store-issued promotional coupons, statutory sales tax is assessed strictly on the final discounted purchase price (the amount actually tendered). However, in certain US states, manufacturer coupons funded by third-party producers are taxed on the pre-coupon price because the store is reimbursed for the coupon value."
    },
    {
      "q": "How do I calculate the original price of an item if I only know the sale price?",
      "a": "To determine the original pre-discount price (reverse percentage), divide the sale price by (1 - (Discount % / 100)). For example, if a winter coat is on sale for $120 after a 25% discount, calculate: $120 / (1 - 0.25) = $120 / 0.75 = $160.00 original sticker price."
    },
    {
      "q": "What is the mathematical difference between retail profit margin and markup?",
      "a": "Markup represents the percentage added to the wholesale cost to establish the retail selling price: Markup % = ((Selling Price - Cost) / Cost) * 100. Profit Margin represents the percentage of the selling price that is profit: Margin % = ((Selling Price - Cost) / Selling Price) * 100. A 50% markup on a $100 item produces a $150 price, which yields a 33.3% profit margin."
    },
    {
      "q": "How does a 'Buy One, Get One 50% Off' (BOGO 50%) deal translate into percentage savings?",
      "a": "When purchasing two equally priced items under a 'Buy One, Get One 50% Off' promotion, you pay 100% for the first item and 50% for the second, totaling 150% of a single unit price for two units. Dividing by two reveals an effective average discount of 25% off each item (1 - (1.5 / 2) = 0.25 = 25%). If the second item is free (BOGO Free), the effective discount is exactly 50% across both units."
    },
    {
      "q": "Can I use this calculator for business wholesale bulk purchase discounts?",
      "a": "Yes! Input your wholesale list price, enter your primary trade discount in the Discount field, and input any additional cash payment settlement discount (such as 2% for net 10 payment terms) in the Additional Discount field to determine net payable supplier invoices."
    }
  ],
  "tip-calculator": [
    {
      "q": "What is considered a standard tipping percentage in the United States?",
      "a": "In the United States and Canada, standard gratuity at sit-down dining establishments typically ranges from 15% to 20%. A 15% tip reflects acceptable service, 18% is customary for attentive hospitality, and 20% or more recognizes exceptional dining care. For delivery drivers, 10% to 15% (with a $3 to $5 minimum) is standard."
    },
    {
      "q": "Should tip percentages be calculated before or after sales tax?",
      "a": "Etiquette and consumer finance experts universally recommend calculating tips on the pre-tax food and beverage subtotal. Sales tax is a government statutory levy, not a service provided by hospitality staff. Tipping on post-tax totals effectively compounds tax into personal gratuity, inflating your dining cost by 1% to 2% unnecessarily."
    },
    {
      "q": "What is an automatic gratuity or service charge on restaurant receipts?",
      "a": "Many restaurants automatically add an 18% to 20% 'auto-gratuity' for parties of 6 or more diners to protect waitstaff serving large tables. Always inspect your itemized bill before writing an additional tip; if an auto-gratuity is already added, you do not need to add another tip unless you wish to give extra."
    },
    {
      "q": "How should group bills be divided if some diners ordered alcohol and others did not?",
      "a": "While splitting total bills evenly among all diners is simple and common, it can be unfair if alcoholic beverages or premium steaks significantly inflate the total. For substantial cost disparities, calculate each individual's pre-tax meal subtotal, apply the tip percentage proportionally to each person's food and drinks, and split shared appetizers equally."
    },
    {
      "q": "Are tips expected for takeout, counter service, or coffee shops?",
      "a": "Tipping for takeout or counter service is entirely optional. While digital point-of-sale tablets commonly present 15%, 20%, or 25% prompts, counter staff are typically paid standard hourly minimum wages rather than tipped sub-minimum wage rates. Leaving $1 to $2 or 10% for custom preparation or large takeout orders is generous, but not mandatory."
    },
    {
      "q": "How do tipping customs differ across Europe, Asia, and Oceania?",
      "a": "In much of continental Europe, service is included by law ('service compris'), though rounding up the bill or leaving 5% to 10% in cash for good service is appreciated. In Japan and South Korea, tipping is culturally non-existent and can be viewed as insulting. In Australia and New Zealand, staff earn living wages, so tipping is purely optional for extraordinary hospitality."
    }
  ],
  "date-calculator": [
    {
      "q": "Does this date calculation include both the start and end date?",
      "a": "By standard mathematical convention, date differences count the elapsed duration (nights or full 24-hour intervals) between two dates. For instance, between June 1st and June 2nd is exactly 1 elapsed day. If your legal contract or vacation booking requires inclusive counting (both boundary dates counted as whole days), use the Inclusive Days metric displayed in the results, which equals Elapsed Days + 1."
    },
    {
      "q": "How are calendar months calculated when months have varying numbers of days?",
      "a": "Calendar month calculations honor standard Gregorian calendar boundaries. One full calendar month elapses between corresponding calendar day numbers (such as January 15th to February 15th), regardless of whether January has 31 days or February has 28 days. When an end month has fewer days than the start month (such as January 31st to February 28th), the residual days are adjusted according to the prior month's day count."
    },
    {
      "q": "How does the date calculator handle leap years and February 29th?",
      "a": "The calculator natively enforces Gregorian leap year rules: a year is a leap year if divisible by 4, except for century years which must be divisible by 400. If your selected date span bridges February 29th (such as in 2024, 2028, or 2032), the extra intercalary leap day is automatically incorporated into the total day count."
    },
    {
      "q": "What is the difference between calendar days and business days?",
      "a": "Calendar days encompass every successive 24-hour cycle including weekends (Saturdays and Sundays) and statutory national holidays. In contrast, business days (working days) exclude weekends and non-working holidays. A span of 14 calendar days typically corresponds to exactly 10 business days."
    },
    {
      "q": "Why do simple millisecond subtraction formulas often fail around Daylight Saving Time?",
      "a": "When clocks spring forward or fall back for Daylight Saving Time (DST), calendar days can contain 23 or 25 local solar hours rather than exactly 24 hours. Naive division by 86,400,000 milliseconds without UTC time normalization can yield fractional truncation errors. CalcZoon normalizes all dates to UTC midnight to guarantee exact integer day accuracy."
    },
    {
      "q": "What is the Julian Day Number (JDN) system used by astronomers and historians?",
      "a": "The Julian Day Number (JDN) is a continuous integer count of days elapsed since the beginning of the Julian Period (January 1, 4713 BCE). Astronomers, geodesists, and historical chronologists utilize JDN because it eliminates calendar discrepancies, month name variations, and leap year reform shifts when computing multi-century date spans."
    }
  ],
  "unit-converter": [
    {
      "q": "How do you convert kilograms to pounds accurately?",
      "a": "To convert kilograms to pounds, multiply the kilogram mass by 2.2046226218 (or divide by the exact international constant 0.45359237). For example, 70 kg converts to: 70 * 2.20462 = 154.32 lbs. To convert pounds to kilograms, multiply the pound value by 0.45359237."
    },
    {
      "q": "Why is one inch defined as exactly 2.54 centimeters?",
      "a": "Under the 1959 International Yard and Pound Agreement signed by the United States, United Kingdom, Canada, Australia, New Zealand, and South Africa, the international yard was standardized to exactly 0.9144 meters. Because an international yard comprises exactly 36 inches, one inch was officially fixed to: 0.9144 / 36 = 0.0254 meters (exactly 2.54 cm)."
    },
    {
      "q": "What is the difference between standard avoirdupois ounces and precious metal troy ounces?",
      "a": "Everyday grocery and postal items use the avoirdupois system, where 1 pound equals 16 ounces (1 oz ≈ 28.3495 grams). In contrast, precious metals (gold, silver, platinum) are weighed in troy ounces, where 1 troy ounce equals exactly 31.1034768 grams (approximately 9.7% heavier than an avoirdupois ounce)."
    },
    {
      "q": "What is a British stone and how does it convert to pounds and kilograms?",
      "a": "The stone (st) is an imperial unit of mass widely used in the United Kingdom and Ireland for human bodyweight. Exactly 1 stone equals 14 avoirdupois pounds, which translates to 6.35029318 kilograms. A person weighing 11 stone 4 pounds weighs 158 lbs or approximately 71.67 kg."
    },
    {
      "q": "How does the base-unit conversion method eliminate multi-unit rounding errors?",
      "a": "Rather than maintaining separate cross-conversion formulas for every pair of units (which would require N*(N-1) equations), our engine normalizes any input to the standard SI base unit (meters for length, kilograms for weight) before converting to the destination unit. This guarantees consistency across all conversions."
    },
    {
      "q": "Can I use this unit converter offline or on mobile devices?",
      "a": "Yes! All mathematical conversions are executed client-side directly in your web browser. Once loaded, the converter runs with zero network lag and never sends your proprietary dimensions or weights across external servers."
    }
  ],
  "fuel-cost-calculator": [
    {
      "q": "How do you calculate fuel cost for a road trip?",
      "a": "To calculate total trip fuel cost using imperial units, divide your total trip distance (in miles) by your vehicle's fuel efficiency rating (MPG) to determine gallons consumed, then multiply by the gas price per gallon: Total Cost = (Distance / MPG) * Price per Gallon. In metric units: Total Cost = (Distance in km / 100) * (L/100km) * Price per Liter."
    },
    {
      "q": "What is the difference between US MPG and UK Imperial MPG?",
      "a": "A US gallon is 3.785 liters, whereas a British Imperial gallon is 4.546 liters (approximately 20% larger). Consequently, a car that achieves 30 US MPG achieves approximately 36 Imperial MPG in the UK. When reviewing European car reviews, ensure you convert between US and UK gallons to avoid underestimating fuel consumption."
    },
    {
      "q": "How do I convert between MPG and Liters per 100 Kilometers (L/100km)?",
      "a": "Because MPG measures distance per volume while L/100km measures volume per fixed distance, the relationship is an inverse formula: L/100km = 235.215 / US MPG. For example, a vehicle rated at 30 US MPG consumes: 235.215 / 30 = 7.84 L/100km. Conversely: US MPG = 235.215 / (L/100km)."
    },
    {
      "q": "Does highway driving achieve better fuel economy than city stop-and-go driving?",
      "a": "Yes, internal combustion engine vehicles achieve 15% to 30% superior fuel economy on flat highway cruising compared to city driving. Frequent braking and idling waste kinetic energy as brake heat, while highway cruising allows engines to operate in high overdrive gears at optimal thermal efficiency."
    },
    {
      "q": "How much does vehicle air conditioning or carrying rooftop cargo penalize gas mileage?",
      "a": "Running air conditioning at maximum blast in warm weather reduces fuel economy by 5% to 15%. Roof-mounted cargo boxes, bike racks, or open windows at highway speeds dramatically increase aerodynamic drag (Cd), which can penalize fuel efficiency by 10% to 25% at speeds exceeding 65 mph (105 km/h)."
    },
    {
      "q": "How can I divide fuel expenses fairly among carpool companions?",
      "a": "Enter the number of travelers into the passengers field of our calculator. The engine divides total gas cost evenly among all riders. For multi-day road trips, it is customary to split fuel, highway tolls, and parking passes equally while the vehicle owner provides the automobile."
    }
  ]
};

export function getCalculatorSchemas(slug) {
  const calc = allCalculators[slug];
  if (!calc) return [];

  const categoryAppType = 
    calc.category === 'Health & Fitness' ? 'HealthApplication' :
    calc.category === 'Financial' ? 'FinancialApplication' :
    'EducationalApplication';

  const softwareSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": calc.title,
    "operatingSystem": "All",
    "applicationCategory": categoryAppType,
    "browserRequirements": "Requires JavaScript. Requires HTML5.",
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "USD"
    },
    "description": calc.description,
    "url": calc.canonicalUrl
  };

  const faqs = calculatorFaqs[slug];
  if (!faqs || faqs.length === 0) {
    return [softwareSchema];
  }

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(item => ({
      "@type": "Question",
      "name": item.q,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": item.a
      }
    }))
  };

  return [softwareSchema, faqSchema];
}
