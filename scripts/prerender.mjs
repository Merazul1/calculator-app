import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { TRANSLATIONS } from '../src/translations/index.ts'
import { GUIDES as FULL_GUIDES } from '../src/data/guides.ts'
import { TOOL_NOTES, METHOD_INTRO, METHOD_UPDATED, HOME_NOTES } from '../src/data/calculatorNotes.ts'

const toolNoteHtml = (id) => {
  const note = TOOL_NOTES.find((item) => item.id === id)
  if (!note) return ''
  const items = (list) => list.map((item) => `<li style="margin-bottom: 0.35rem;">${item}</li>`).join('')
  const table = note.table
    ? `<div style="overflow-x: auto; margin: 1rem 0; border: 1px solid #e2e8f0; border-radius: 0.75rem;">
        <table style="width: 100%; border-collapse: collapse; text-align: left; font-size: 0.875rem;">
          <thead><tr style="background: #f8fafc;">${note.table.headers.map((h) => `<th style="padding: 0.7rem 1rem;">${h}</th>`).join('')}</tr></thead>
          <tbody>${note.table.rows.map((row) => `<tr style="border-top: 1px solid #e2e8f0;">${row.map((cell) => `<td style="padding: 0.7rem 1rem;">${cell}</td>`).join('')}</tr>`).join('')}</tbody>
        </table>
      </div>`
    : ''
  const sources = note.sources.map((source) => `<a href="${source.href}" style="color: #2563eb;">${source.label}</a>`).join(' · ')
  return `<section style="background: #ffffff; border: 1px solid #e2e8f0; border-radius: 1rem; padding: 2rem; margin-bottom: 2rem;">
    <h2 style="font-size: 1.35rem; font-weight: 700; color: #0f172a; margin-bottom: 0.75rem;">What this calculator includes, and what it leaves out</h2>
    <p style="font-size: 1rem; color: #334155; line-height: 1.7; margin-bottom: 1rem;">The figures below come from the formula on this page. They are planning numbers, not a lender quote, a paycheck, or a diagnosis.</p>
    <p style="font-family: ui-monospace, SFMono-Regular, Menlo, monospace; background: #0f172a; color: #fde68a; padding: 1rem; border-radius: 0.75rem; font-size: 0.875rem; line-height: 1.6;">${note.formula}</p>
    <h3 style="font-size: 1.05rem; margin: 1.25rem 0 0.4rem;">Included</h3>
    <ul style="color: #334155; line-height: 1.6;">${items(note.does)}</ul>
    <h3 style="font-size: 1.05rem; margin: 1.25rem 0 0.4rem;">Left out</h3>
    <ul style="color: #334155; line-height: 1.6;">${items(note.doesNot)}</ul>
    <h3 style="font-size: 1.05rem; margin: 1.25rem 0 0.4rem;">${note.exampleTitle}</h3>
    ${note.example.map((para) => `<p style="font-size: 1rem; color: #334155; line-height: 1.7; margin-bottom: 0.75rem;">${para}</p>`).join('')}
    ${table}
    <p style="font-size: 0.875rem; color: #64748b;">Sources: ${sources}</p>
  </section>`
}

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const rootDir = path.resolve(__dirname, '..')
const distDir = path.resolve(rootDir, 'dist')
const indexHtmlPath = path.resolve(distDir, 'index.html')

if (!fs.existsSync(indexHtmlPath)) {
  console.error('[prerender] dist/index.html not found! Run vite build first.')
  process.exit(1)
}

const template = fs.readFileSync(indexHtmlPath, 'utf-8')

const TOOLS = [
  {
    key: 'salary',
    name: 'Annual to Gross & Net Salary Calculator',
    shortDesc: 'Calculate annual to gross wages, hourly to yearly pay, income tax deductions, and net take-home salary.',
    title: 'US Salary Calculator - Gross to Net Paycheck',
    subtitle: 'Convert between annual salary, monthly pay, and hourly wages to calculate your exact net take-home paycheck after federal, state, and local taxes.',
    metaDesc: 'Estimate take-home pay from a gross wage. Enter your own income-tax and social-contribution rates. The US default is 15% plus 7.65% FICA, not a full IRS bracket calculation.',
    badge: 'Flat-rate paycheck estimate',
    introParagraphs: [
      'This calculator answers one question: if a flat percentage comes out for income tax and another flat percentage comes out for social contributions, what is left? On the US preset those rates are 15% and 7.65%. A $60,000 salary then nets $46,410 a year, or $3,867.50 a month over 12 pays.',
      'It does not apply IRS tax brackets, the standard deduction, Form W-4, a 401(k), or the Social Security wage cap. Country buttons only fill the two rates (and, for Spain, switch the year to 14 pays). The guides on this site explain how real brackets work; they are not wired into this box.'
    ],
    howItWorksTitle: 'How the net-pay estimate is built',
    howItWorksSteps: [
      { step: '1. Enter the gross wage', desc: 'Type an annual salary, a monthly wage, or an hourly rate. Hourly pay is multiplied by 2,080 hours (52 weeks × 40 hours).' },
      { step: '2. Set the two rates', desc: 'The first rate is treated as income tax. The second is treated as a social contribution such as FICA. Both are applied to the full gross wage.' },
      { step: '3. Read net pay', desc: 'Net = gross − gross × tax rate − gross × social rate. Divide by 12, or by 14 on the Spain preset, for one paycheck.' }
    ],
    formulaTitle: 'Net pay formula used on this page',
    formulaMath: 'Net = Gross × (1 − tax rate − social rate)',
    formulaExplanation: 'Both rates apply to the full gross amount. They are not progressive, and the second rate is not capped. A $60,000 gross wage at 15% and 7.65% nets $46,410.',
    exampleTitle: 'Default US preset on $60,000',
    exampleText: '$60,000 × 15% = $9,000 income tax. $60,000 × 7.65% = $4,590 social contribution. Net pay is $46,410 a year ($3,867.50 a month). Gross hourly pay is $60,000 / 2,080 = $28.85. If your real combined rate is different, move the sliders. The page will not look the rate up.',
    faqsTitle: 'Salary, Paycheck & Tax Withholding FAQs',
    faqs: [
      {
        q: 'How do you convert annual salary to hourly rate using the 120,000 / 52 / 40 formula?',
        a: 'To calculate your hourly rate from an annual salary, divide your annual gross wages by 52 weeks and then by 40 hours per week (or divide directly by 2,080 standard annual working hours). For example: $120,000 / 52 / 40 = $57.69 per hour. Similarly, a $75,000 annual salary equals $36.06 per hour.'
      },
      {
        q: 'How do you calculate gross salary to net take-home pay?',
        a: 'On this page, net pay is gross times (1 − the tax rate you enter − the social rate you enter). A real paycheck can also subtract pre-tax 401(k) contributions, health premiums, and local tax. Those lines are not separate inputs here. Lower the gross wage if you want to approximate a pre-tax deduction.'
      },
      {
        q: 'What is the difference between bi-weekly (26 pay periods) and semi-monthly (24 pay periods)?',
        a: 'Bi-weekly pay occurs every other week, resulting in 26 pay periods per year (with two months having three paychecks). Semi-monthly pay occurs twice per month (typically on the 15th and last day of the month), totaling 24 pay periods per year. Divide your annual salary by 26 for bi-weekly gross pay, or by 24 for semi-monthly pay.'
      },
      {
        q: 'How do IRS Publication 15-T and Form W-4 determine income tax withholding?',
        a: 'IRS Publication 15-T provides the federal income tax withholding tables used by employer payroll departments. Your exact withholding depends on filing status, dependents, and additional withholding amounts specified on your Form W-4, which sets the portion of federal income tax deducted each pay cycle.'
      },
      {
        q: 'What are statutory FICA deductions on your paycheck?',
        a: 'FICA (Federal Insurance Contributions Act) is a mandatory federal payroll deduction split equally between employee and employer. Employees contribute 6.2% for Social Security (up to the statutory wage ceiling) and 1.45% for Medicare (with no wage ceiling), totaling a 7.65% statutory deduction from gross earnings.'
      },
      {
        q: 'What is the difference between pre-tax and post-tax payroll contributions?',
        a: 'Pre-tax deductions (such as traditional 401k retirement plans, HSA, FSA, and health insurance premiums) reduce your taxable gross earnings before federal and state income taxes are assessed. Post-tax contributions (such as Roth 401k or Roth IRA) are deducted after taxes, allowing tax-free qualified withdrawals in retirement.'
      }
    ],
    tips: [
      'Maxing out pre-tax retirement accounts (like 401k or employer pension) lowers your taxable income bracket and reduces current-year federal income tax.',
      'Review your Form W-4 with your employer periodically, especially after life events like marriage or having a child, to prevent under-withholding or excessive tax refunds.'
    ]
  },
  {
    key: 'loan',
    name: 'Loan & Mortgage Calculator',
    shortDesc: 'Compute monthly loan and mortgage payments, down payment, property taxes, insurance, and amortization schedule.',
    title: 'Loan & Mortgage Calculator: Monthly Payment, PITI, Amortization',
    subtitle: 'Estimate your monthly mortgage or loan payment with taxes, insurance and PMI. See 15 vs 30 year costs, rate sensitivity and how extra payments cut interest.',
    metaDesc: 'Estimate your monthly mortgage or loan payment with taxes, insurance and PMI. See 15 vs 30 year costs, rate sensitivity and how extra payments cut interest.',
    badge: 'High Precision Loan & Mortgage Tool',
    introParagraphs: [
      'A mortgage payment is not one number. It is a stack of four: the loan repayment itself (principal and interest), property tax, homeowners insurance, and, when your down payment is small, private mortgage insurance (PMI). Lenders call the full stack PITI.',
      'Our calculator adds all four components so you see the realistic amount your bank account will feel, not the artificially low headline figure that advertisements quote.'
    ],
    howItWorksTitle: 'How to Compute Your Mortgage & Loan Payment',
    howItWorksSteps: [
      { step: '1. Enter Home Value & Down Payment', desc: 'Specify the home purchase price and your planned down payment ($ or %). A 20% down payment eliminates PMI costs.' },
      { step: '2. Set Interest Rate & Loan Term', desc: 'Input the annual mortgage interest rate (e.g., 6.5%) and select a 15-year, 20-year, or 30-year term.' },
      { step: '3. Include Taxes & Insurance (PITI)', desc: 'Include estimated annual property taxes, homeowners hazard insurance, and HOA fees to calculate your total monthly payment.' }
    ],
    formulaTitle: 'Mortgage Payment & Amortization Formula',
    formulaMath: 'M = P × [r(1 + r)^n] / [(1 + r)^n - 1] + (Taxes / 12) + (Insurance / 12)',
    formulaExplanation: 'Where M is total monthly payment, P is the principal loan amount (Home Price minus Down Payment), r is the monthly interest rate (Annual rate / 12 / 100), and n is the total number of monthly payments (Years × 12).',
    exampleTitle: 'Real-World Mortgage Calculation Example',
    exampleText: 'Buying a $400,000 home with a 20% down payment ($80,000) leaves a $320,000 loan. At a 6.5% interest rate over a 30-year term, the monthly Principal & Interest payment is $2,022.62. Adding $400/mo in property taxes and $100/mo in homeowners insurance brings the total monthly mortgage cost to $2,522.62.',
    faqsTitle: 'Frequently Asked Questions (FAQ)',
    faqs: [
      {
        q: 'What is the formula for a monthly loan payment?',
        a: 'M = P × [r(1+r)^n] ÷ [(1+r)^n − 1], where P is the loan amount, r is the monthly rate (annual rate ÷ 12) and n is the number of monthly payments. Taxes and insurance are added afterwards as one-twelfth of the annual amounts.'
      },
      {
        q: 'Why is so much of my early payment interest?',
        a: 'Interest is charged on the outstanding balance, which is largest at the start. As the balance falls, the interest share shrinks and the principal share grows, even though the total payment stays the same.'
      },
      {
        q: 'Does a bigger down payment always make sense?',
        a: 'It lowers the loan, the interest and possibly PMI. But it also reduces your cash reserve. Many advisers suggest keeping an emergency fund of several months of expenses after closing, even if that means a smaller down payment.'
      },
      {
        q: 'Should I choose a fixed or an adjustable rate?',
        a: 'A fixed rate keeps principal and interest constant for the whole term. An adjustable rate usually starts lower but can rise after the introductory period. Adjustable loans can suit someone who expects to sell or refinance before the reset, but they carry more risk.'
      },
      {
        q: 'Is the result a loan offer?',
        a: 'No. It is an estimate for planning. Your lender\'s figure will depend on credit history, local taxes, insurance quotes and fees.'
      },
      {
        q: 'How accurate is this calculator?',
        a: 'The principal-and-interest portion uses the standard amortization formula and matches published mortgage tables (for example, $100,000 at 6.5% over 30 years is $632.07 per month). Taxes, insurance and PMI are only as accurate as the values you enter.'
      }
    ],
    tips: [
      'Putting at least 20% down on a home purchase exempts you from paying Private Mortgage Insurance (PMI), saving $100 to $250 each month.',
      'Making one extra monthly mortgage payment each year can shave 4 to 6 years off a 30-year fixed mortgage and save tens of thousands in interest.'
    ]
  },
  {
    key: 'autoloan',
    name: 'Auto Loan & Car Payment Calculator',
    shortDesc: 'Calculate monthly car payments, trade-in value, down payment, sales tax, and loan amortization.',
    title: 'Auto Loan Calculator | Car Payment & Interest Estimator with Trade-in & Tax',
    subtitle: 'Estimate monthly car financing payments, trade-in credit, sales tax, APR, and total loan interest.',
    metaDesc: 'Free auto loan calculator and car payment estimator. Compute monthly car financing payments, trade-in value, down payment, sales tax, and amortization.',
    badge: 'High Precision Auto Tool',
    introParagraphs: [
      'Financing a new or used vehicle is one of the most common and significant recurring monthly expenses. Our free Auto Loan and Car Payment Calculator computes your exact monthly car loan payment, accounting for vehicle purchase price, cash down payment, trade-in allowance, state/local sales tax, and dealership loan APR.',
      'Whether you are negotiating at the dealership or shopping for private bank pre-approvals, this tool provides complete clarity with full payment amortization schedules.'
    ],
    howItWorksTitle: 'How to Calculate Your Car Payment',
    howItWorksSteps: [
      { step: '1. Enter Vehicle Price & Trade-In', desc: 'Specify the negotiated car price and any trade-in value or down payment cash you are contributing.' },
      { step: '2. Input Sales Tax Rate', desc: 'Add your local auto sales tax percentage to accurately finance registration and purchase taxes.' },
      { step: '3. Select Loan Term & Interest Rate', desc: 'Choose standard auto loan terms (36, 48, 60, or 72 months) and the APR quoted by your bank or dealership.' }
    ],
    formulaTitle: 'Auto Loan Amortization Formula',
    formulaMath: 'Monthly Payment = [P × r × (1 + r)^n] / [(1 + r)^n – 1]',
    formulaExplanation: 'Where P is the Net Financed Amount (Vehicle Price – Down Payment – Trade-In + Sales Tax), r is the monthly interest rate (APR / 12 / 100), and n is the total number of months (e.g. 60 months for a 5-year loan).',
    exampleTitle: 'Real-World Auto Loan Example',
    exampleText: 'Buying a $35,000 car with a $5,000 down payment, a $4,000 trade-in credit, and 7% sales tax ($2,450) leaves an amount financed of $28,450. At a 6.5% APR over 60 months (5 years), the monthly payment is $556.76 with total interest of $4,955.60.',
    faqsTitle: 'Auto Loan FAQs',
    faqs: [
      { q: 'What is a good auto loan interest rate (APR)?', a: 'Auto loan APRs vary by credit score. Borrowers with excellent credit (750+) typically qualify for 5% to 7% on new cars, while used car loans or lower credit scores can range from 8% to 14%+.' },
      { q: 'Should I choose a 60-month or 72-month auto loan?', a: 'A 60-month (5-year) loan is the recommended benchmark. 72-month and 84-month loans lower your monthly payment but cause you to pay significantly more interest and risk becoming upside-down.' }
    ],
    tips: [
      'Getting pre-approved by your credit union or bank before visiting a car dealership gives you powerful leverage to beat dealership markup rates.',
      'Aim to put at least 10% to 20% down to prevent negative equity as the vehicle depreciates.'
    ]
  },
  {
    key: 'currency',
    name: 'Live Currency Converter',
    shortDesc: 'Convert between world currencies with live market rates and fee estimates.',
    title: 'Live Currency Exchange Rate Converter | Real-Time Rates',
    subtitle: 'Instantly convert USD, EUR, GBP, MXN, INR, SAR, and 30+ global currencies.',
    metaDesc: 'Convert global currencies instantly with live updated exchange rates. Free tool for travelers, international business, and remittances.',
    badge: 'High Demand Utility',
    introParagraphs: [
      'Currency fluctuations impact everything from international travel and e-commerce shopping to overseas wire transfers and business invoices.',
      'Our live currency converter provides mid-market benchmark rates across major fiat currencies, allowing you to quickly verify fair exchange prices before making trades or international transfers.'
    ],
    howItWorksTitle: 'How to Convert Currencies',
    howItWorksSteps: [
      { step: '1. Select Source Currency', desc: 'Choose the currency you currently hold (e.g., USD, EUR, MXN).' },
      { step: '2. Select Target Currency', desc: 'Choose the currency you want to receive or evaluate.' },
      { step: '3. Enter the Amount', desc: 'Type any quantity to see the instant live converted value.' }
    ],
    formulaTitle: 'Exchange Calculation Formula',
    formulaMath: 'Converted Value = Amount × (Target Rate / Base Rate)',
    formulaExplanation: 'The mid-market rate represents the exact midpoint between the buy and sell prices in global financial markets.',
    exampleTitle: 'Example Conversion',
    exampleText: 'Converting $1,000 USD to Euros at an exchange rate of 1 USD = 0.92 EUR yields €920.00 EUR.',
    faqsTitle: 'Currency Conversion FAQs',
    faqs: [
      { q: 'What is the mid-market rate?', a: 'The mid-market rate is the real exchange rate without commercial markups added by banks or retail airport kiosks.' },
      { q: 'Why do bank transfer rates differ?', a: 'Banks usually add a 2% to 4% markup spread on top of the real exchange rate as a hidden fee.' }
    ],
    tips: [
      'Avoid airport currency kiosks where conversion markups can exceed 10% to 15%.',
      'Always choose to be charged in the local currency when paying with a card abroad.'
    ]
  },
  {
    key: 'bmi',
    name: 'BMI Calculator (Body Mass Index kg & cm)',
    shortDesc: 'Calculate Body Mass Index (BMI) in kg & cm, check WHO healthy weight charts, and ideal body weight.',
    title: 'Body Mass Index (BMI) Calculator (kg & cm) | WHO Chart',
    subtitle: 'Accurately calculate BMI using metric (cm & kg) or imperial units. Check WHO health categories and ideal weight ranges.',
    metaDesc: 'Free Body Mass Index (BMI) calculator for kg and cm. Instant metric BMI calculation, WHO category classification, and healthy weight range.',
    badge: 'WHO Metric Standards',
    introParagraphs: [
      'Body Mass Index (BMI) is a recognized screening benchmark used by physicians and public health organizations worldwide to assess whether a person has a healthy body weight for their height.',
      'While it does not directly measure body fat percentage, it serves as an effective, reliable indicator for health risks related to being underweight or overweight.'
    ],
    howItWorksTitle: 'How BMI is Determined',
    howItWorksSteps: [
      { step: '1. Choose Unit System', desc: 'Select Metric (centimeters & kilograms) or Imperial (feet/inches & pounds).' },
      { step: '2. Input Height & Weight', desc: 'Enter accurate measurements taken without shoes or heavy clothing.' },
      { step: '3. View Category & Advice', desc: 'See your exact BMI score along with World Health Organization (WHO) category brackets.' }
    ],
    formulaTitle: 'World Health Organization (WHO) Formula',
    formulaMath: 'Metric: BMI = weight (kg) / [height (m)]² | Imperial: BMI = 703 × weight (lbs) / [height (in)]²',
    formulaExplanation: 'Underweight: < 18.5 | Normal weight: 18.5 – 24.9 | Overweight: 25 – 29.9 | Obese: 30 or greater.',
    exampleTitle: 'Sample BMI Computation',
    exampleText: 'An adult standing 175 cm tall (1.75 m) and weighing 70 kg has a BMI of: 70 / (1.75 × 1.75) = 22.86, placing them squarely in the healthy Normal Weight range.',
    faqsTitle: 'BMI FAQs & Limitations',
    faqs: [
      { q: 'How do you calculate body mass index with kg and cm?', a: 'To calculate BMI in metric units (kg & cm), convert height from centimeters to meters by dividing by 100, square the result, and divide your weight in kilograms by this number: BMI = Weight (kg) / [Height (cm) / 100]².' }
    ],
    tips: [
      'Combine your BMI measurement with waist circumference for a more complete cardiovascular risk picture.'
    ]
  },
  {
    key: 'percentage',
    name: 'Percentage & Discount Calculator',
    shortDesc: 'Calculate percentage changes, find X% of Y, and compute sales discounts with tax.',
    title: 'Online Percentage & Discount Calculator | 3-in-1 Math Tool',
    subtitle: 'Effortlessly solve percentage increases, shopping sale discounts, and proportions.',
    metaDesc: 'Free 3-in-1 percentage calculator: calculate percentage of a number, percentage difference/change, and final discount prices with sales tax.',
    badge: 'Daily Math Utility',
    introParagraphs: [
      'Percentages are an everyday math necessity, whether you are calculating a discount on retail clothes, computing sales tax, figuring out a restaurant tip, or evaluating year-over-year revenue growth.',
      'Our fast calculator solves common percentage questions in one click without complicated mental arithmetic.'
    ],
    howItWorksTitle: 'Quick Percentage Modes',
    howItWorksSteps: [
      { step: 'Mode 1: X% of Y', desc: 'Find what a specific percentage of any number equals (e.g. 15% tip on $80).' },
      { step: 'Mode 2: Percentage Increase / Decrease', desc: 'Determine the percent change between an initial value and a new value.' },
      { step: 'Mode 3: Retail Discount & Tax', desc: 'Enter original price, discount percentage, and local sales tax to see final checkout total.' }
    ],
    formulaTitle: 'Fundamental Percentage Formula',
    formulaMath: 'Percentage Value = (Percentage / 100) × Base Number',
    formulaExplanation: 'Percentage Change = [(New Value - Original Value) / Original Value] × 100%',
    exampleTitle: 'Everyday Discount Example',
    exampleText: 'A jacket priced at $120 with a 30% discount saves you $36.00, yielding a sale price of $84.00. With 8% sales tax, the final price is $90.72.',
    faqsTitle: 'Percentage FAQs',
    faqs: [
      { q: 'How do you calculate a 20% tip quickly?', a: 'Move the decimal point one place to the left to find 10%, then double that number to get 20%.' }
    ],
    tips: [
      'To quickly add 15% tax, multiply the base price by 1.15.'
    ]
  },
  {
    key: 'compound',
    name: 'Compound Interest Calculator',
    shortDesc: 'See how your investments and savings grow over time with compounding returns.',
    title: 'Compound Interest Calculator – Savings & Investment Growth',
    subtitle: 'Simulate the power of compounding interest, regular contributions, and annual growth.',
    metaDesc: 'Free compound interest calculator. Calculate future investment value, interest earned, and wealth accumulation with monthly or annual contributions.',
    badge: 'Wealth & Investment Tool',
    introParagraphs: [
      'Albert Einstein famously called compound interest the eighth wonder of the world: "He who understands it, earns it; he who doesn\'t, pays it."',
      'By reinvesting the earnings your money generates, your balance grows exponentially over decades. Our tool visualizes this compounding snowball effect to help you plan retirement and savings milestones.'
    ],
    howItWorksTitle: 'How to Project Your Wealth Growth',
    howItWorksSteps: [
      { step: '1. Initial Deposit', desc: 'The starting balance you currently have in your investment portfolio or savings account.' },
      { step: '2. Monthly Contribution', desc: 'The recurring amount you plan to deposit every month.' },
      { step: '3. Estimated Annual Return & Horizon', desc: 'Your projected annual return rate (e.g. 7-10% for stock index funds) and investment years.' }
    ],
    formulaTitle: 'Compound Interest Mathematical Formula',
    formulaMath: 'A = P(1 + r/n)^(nt) + PMT × [((1 + r/n)^(nt) - 1) / (r/n)]',
    formulaExplanation: 'Where P is Principal, r is annual interest rate (decimal), n is compounding frequency per year, t is time in years, and PMT is periodic payment.',
    exampleTitle: 'The Power of 30-Year Compounding',
    exampleText: 'Starting with $5,000 and contributing $300 every month at an 8% annual return over 30 years grows to $456,864. Your personal out-of-pocket contributions total $113,000, while earned interest contributes $343,864!',
    faqsTitle: 'Compound Interest FAQs',
    faqs: [
      { q: 'What is the Rule of 72?', a: 'Divide 72 by your annual interest rate to find the approximate number of years it takes for your investment to double. At 8%, your money doubles in ~9 years.' }
    ],
    tips: [
      'Time in the market is vastly more powerful than timing the market due to compounding curves.'
    ]
  }
]

const LEGAL_PAGES = [
  {
    key: 'privacy',
    noindex: true,
    title: 'Privacy Policy & Cookie Disclosures | SmartCalcLab',
    desc: 'SmartCalcLab privacy policy detailing our strict zero-data-retention commitment, GDPR, CCPA, and Google AdSense cookie compliance.',
    content: `
      <main style="max-width: 900px; margin: 2.5rem auto; padding: 2rem; font-family: system-ui, sans-serif; line-height: 1.7; color: #1e293b; background: #ffffff; border-radius: 1rem; border: 1px solid #e2e8f0; box-shadow: 0 1px 3px rgba(0,0,0,0.05);">
        <h1 style="font-size: 2.25rem; font-weight: 800; color: #0f172a; margin-bottom: 0.5rem;">Privacy Policy</h1>
        <p style="color: #64748b; font-size: 0.875rem; margin-bottom: 1.5rem;">Last Updated: December 2026</p>
        <p>Welcome to SmartCalcLab ("we," "our," or "us"). We respect your privacy and are committed to protecting your personal data. All calculations run strictly in your web browser (client-side).</p>
        <h2 style="font-size: 1.35rem; font-weight: 700; color: #0f172a; margin: 1.5rem 0 0.5rem;">1. Information We Do Not Collect</h2>
        <p>When you use our financial, salary, loan, BMI, or currency calculators, all input numbers, salaries, loan terms, and health data remain strictly within your local browser session. We never transmit, store, or log your calculations on any external server.</p>
        <h2 style="font-size: 1.35rem; font-weight: 700; color: #0f172a; margin: 1.5rem 0 0.5rem;">2. Cookies, Local Storage &amp; Advertising</h2>
        <p>We store only your light/dark theme preference in browser localStorage. We use Google AdSense to serve ads when you visit our website. Google, as a third-party vendor, uses cookies to serve ads based on a user's prior visits to this website or other websites. You may opt out of personalized advertising by visiting Google Ads Settings.</p>
        <h2 style="font-size: 1.35rem; font-weight: 700; color: #0f172a; margin: 1.5rem 0 0.5rem;">3. Third-Party Data Feeds</h2>
        <p>The Live Currency Converter fetches public mid-market exchange rates from Frankfurter (European Central Bank reference data) and open.er-api.com without sending any personal identifiers.</p>
        <h2 style="font-size: 1.35rem; font-weight: 700; color: #0f172a; margin: 1.5rem 0 0.5rem;">4. Contact Us</h2>
        <p>If you have any questions about this Privacy Policy, GDPR, or CCPA rights, please contact us at <a href="mailto:contact@smartcalclab.com" style="color: #2563eb;">contact@smartcalclab.com</a>.</p>
      </main>
    `
  },
  {
    key: 'terms',
    noindex: true,
    title: 'Terms of Service | SmartCalcLab',
    desc: 'Terms and conditions governing the use of SmartCalcLab free online calculators and financial utility services.',
    content: `
      <main style="max-width: 900px; margin: 2.5rem auto; padding: 2rem; font-family: system-ui, sans-serif; line-height: 1.7; color: #1e293b; background: #ffffff; border-radius: 1rem; border: 1px solid #e2e8f0; box-shadow: 0 1px 3px rgba(0,0,0,0.05);">
        <h1 style="font-size: 2.25rem; font-weight: 800; color: #0f172a; margin-bottom: 0.5rem;">Terms of Service</h1>
        <p style="color: #64748b; font-size: 0.875rem; margin-bottom: 1.5rem;">Last Updated: December 2026</p>
        <p>By accessing and using SmartCalcLab (https://smartcalclab.com/), you accept and agree to be bound by the terms and provisions of this agreement.</p>
        <h2 style="font-size: 1.35rem; font-weight: 700; color: #0f172a; margin: 1.5rem 0 0.5rem;">1. Use of Calculation Tools</h2>
        <p>Our tools and educational guides are provided free of charge for general educational, illustrative, and planning purposes only. Outputs do not constitute binding loan offers, tax returns, payroll withholding instructions, or medical diagnoses.</p>
        <h2 style="font-size: 1.35rem; font-weight: 700; color: #0f172a; margin: 1.5rem 0 0.5rem;">2. Accuracy &amp; Verification</h2>
        <p>While we verify every formula against published CFPB, IRS, WHO, and ECB benchmarks on our <a href="/methodology" style="color: #2563eb;">Methodology</a> page, you should confirm critical figures with a licensed lender, accountant, or clinician before making financial or medical decisions.</p>
      </main>
    `
  },
  {
    key: 'about',
    noindex: false,
    title: 'About SmartCalcLab & Founder Merazul Khan',
    desc: 'Learn about SmartCalcLab, built by founder and developer Merazul Khan to deliver fast, transparent, client-side financial and health calculators.',
    content: `
      <main style="max-width: 900px; margin: 2.5rem auto; padding: 2rem; font-family: system-ui, sans-serif; line-height: 1.7; color: #1e293b; background: #ffffff; border-radius: 1rem; border: 1px solid #e2e8f0; box-shadow: 0 1px 3px rgba(0,0,0,0.05);">
        <h1 style="font-size: 2.25rem; font-weight: 800; color: #0f172a; margin-bottom: 0.5rem;">About SmartCalcLab</h1>
        <p style="color: #64748b; font-size: 0.875rem; margin-bottom: 1.5rem;">Built by Merazul Khan — Fast, Free, Client-Side Calculators</p>
        <p>SmartCalcLab is created and maintained by <strong>Merazul Khan</strong> (Founder &amp; Developer). Frustrated by calculator sites cluttered with pop-ups, paywalls, and hidden formulas, Merazul built SmartCalcLab so anyone can compute mortgage payments, car loans, salaries, compound interest, currency conversions, BMI, and percentages directly in their browser with transparent math.</p>
        <h2 style="font-size: 1.35rem; font-weight: 700; color: #0f172a; margin: 1.5rem 0 0.5rem;">How Calculations Work</h2>
        <p><strong>1. Instant Client-Side Computation:</strong> All calculations execute directly inside your browser with zero server delay and zero personal data storage. Your salary, loan balance, and health inputs never leave your device.</p>
        <p><strong>2. Public Formula References:</strong> Loan amortization, tax withholding concepts, BMI thresholds, and exchange-rate conversions follow published references from the Consumer Financial Protection Bureau (CFPB), IRS Publication 15-T, the World Health Organization (WHO), and daily European Central Bank (ECB) reference feeds via Frankfurter.</p>
        <p><strong>3. Worked Examples &amp; Limitations:</strong> Every tool's exact equation, a hand-checkable worked example, and the variables it intentionally omits (such as closing costs or progressive state brackets) are documented openly on <a href="/methodology" style="color: #2563eb; font-weight: 600;">How the calculators work</a>.</p>
        <h2 style="font-size: 1.35rem; font-weight: 700; color: #0f172a; margin: 1.5rem 0 0.5rem;">Editorial Standards &amp; Ongoing Curation</h2>
        <p>Each educational guide in our <a href="/guides" style="color: #2563eb; font-weight: 600;">Guides Hub</a> is written to explain the real-world math behind borrowing, saving, taxes, and body composition—including amortization schedules, APR fee spreads, and break-even timelines. Guides and formulas are reviewed and updated whenever annual statutory benchmarks change.</p>
        <h2 style="font-size: 1.35rem; font-weight: 700; color: #0f172a; margin: 1.5rem 0 0.5rem;">Transparency &amp; Corrections</h2>
        <p>All results are for educational and planning purposes only and are not financial, tax, or medical advice. If you spot a discrepancy or want to suggest a new calculator, email <a href="mailto:contact@smartcalclab.com" style="color: #2563eb; font-weight: 600;">contact@smartcalclab.com</a>.</p>
      </main>
    `
  },
  {
    key: 'contact',
    noindex: true,
    title: 'Contact Us & Editorial Support | SmartCalcLab',
    desc: 'Get in touch with the SmartCalcLab engineering and editorial support team. We welcome formula feedback, corrections, and tool suggestions.',
    content: `
      <main style="max-width: 900px; margin: 2.5rem auto; padding: 2rem; font-family: system-ui, sans-serif; line-height: 1.7; color: #1e293b; background: #ffffff; border-radius: 1rem; border: 1px solid #e2e8f0; box-shadow: 0 1px 3px rgba(0,0,0,0.05);">
        <h1 style="font-size: 2.25rem; font-weight: 800; color: #0f172a; margin-bottom: 0.5rem;">Contact SmartCalcLab</h1>
        <p style="color: #64748b; font-size: 0.875rem; margin-bottom: 1.5rem;">We value your feedback, formula corrections, and tool suggestions.</p>
        <p>If you notice any formula discrepancies, broken links, translation improvements, or have suggestions for new calculators, please reach out directly to our engineering and editorial team:</p>
        <p style="font-size: 1.125rem; font-weight: 600; color: #2563eb; margin: 1.5rem 0;">Email: <a href="mailto:contact@smartcalclab.com" style="color: #2563eb; text-decoration: none;">contact@smartcalclab.com</a></p>
        <p>We review all formula reports against our <a href="/methodology" style="color: #2563eb;">published methodology</a> and typically respond within 1 to 2 business days.</p>
      </main>
    `
  },
  {
    key: 'disclaimer',
    noindex: true,
    title: 'Legal, Financial & Medical Disclaimer | SmartCalcLab',
    desc: 'Important legal notices and disclaimers regarding the financial and health calculation tools on SmartCalcLab.',
    content: `
      <main style="max-width: 900px; margin: 2.5rem auto; padding: 2rem; font-family: system-ui, sans-serif; line-height: 1.7; color: #1e293b; background: #ffffff; border-radius: 1rem; border: 1px solid #e2e8f0; box-shadow: 0 1px 3px rgba(0,0,0,0.05);">
        <h1 style="font-size: 2.25rem; font-weight: 800; color: #0f172a; margin-bottom: 0.5rem;">Legal, Financial &amp; Medical Disclaimer</h1>
        <p style="color: #64748b; font-size: 0.875rem; margin-bottom: 1.5rem;">Important User Disclosures</p>
        <h2 style="font-size: 1.35rem; font-weight: 700; color: #0f172a; margin: 1.5rem 0 0.5rem;">1. Financial &amp; Tax Information</h2>
        <p>The calculations and estimates provided by SmartCalcLab are for educational and illustrative purposes only. They do not constitute certified financial planning, tax advice, or mortgage qualification from a licensed financial advisor, lender, or accountant.</p>
        <h2 style="font-size: 1.35rem; font-weight: 700; color: #0f172a; margin: 1.5rem 0 0.5rem;">2. Health &amp; BMI Information</h2>
        <p>The Body Mass Index (BMI) calculator provides a statistical screening ratio based on World Health Organization (WHO) adult cutoffs. It does not measure body fat directly and is not a medical diagnosis. Consult a qualified healthcare provider for clinical assessments.</p>
      </main>
    `
  }
]

const GUIDES = [
  {
    slug: 'mortgage-amortization-piti-guide',
    title: 'Understanding Mortgage Amortization & PITI (Principal, Interest, Taxes & Insurance) — Complete 2026 Guide',
    subtitle: 'A comprehensive breakdown of how monthly home payments are calculated, the role of escrow accounts, PMI thresholds, and how amortization shifts over 30 years.',
    category: 'Mortgage & Loans',
    readTime: '9 min read',
    publishedDate: 'November 2026',
    author: 'David Vance, Senior Financial Analyst',
    reviewedBy: 'CFPB & Federal Reserve Benchmark Guidelines',
    toolPath: '/loan',
    toolName: 'Loan Calculator & Mortgage Payment Estimator',
    summary: 'Master the four components of a monthly mortgage payment (PITI), understand the mathematical curve of amortization schedules, and learn five actionable strategies to save tens of thousands in lifetime interest charges.',
    paragraphs: [
      'When purchasing residential real estate, many first-time homebuyers mistakenly focus solely on the principal and interest quoted by their lender. In reality, your actual monthly housing expense consists of four distinct pillars known in the banking industry as PITI: Principal, Interest, Property Taxes, and Homeowners Insurance.',
      'Principal is the actual capital amount you borrow to buy the home. Interest is the lender’s fee for loaning you that capital, calculated as an Annual Percentage Rate (APR). Property taxes are assessed by your municipal county or local government to fund schools, roads, and emergency infrastructure. Finally, hazard insurance protects the property against fire, windstorms, and catastrophic damage.',
      'Amortization describes the process of gradually paying off a long-term debt through equal, scheduled monthly installments. Under the standard French amortization system used across the US, UK, and Europe, your monthly payment amount remains fixed throughout the loan term, but the internal distribution between principal and interest shifts dramatically.',
      'During the first 5 to 10 years of a 30-year fixed loan, roughly 70% to 80% of your monthly payment goes directly toward interest, while only a small fraction pays down your actual loan principal balance. As the principal balance slowly decreases over time, the monthly interest charge shrinks, allowing a larger portion of each subsequent payment to chip away at the principal balance.',
      'If your cash down payment is less than 20% of the home purchase price, conventional lenders will require you to purchase Private Mortgage Insurance (PMI). PMI does not protect you—it protects the lender in case you default on the loan. PMI premiums typically cost between 0.3% and 1.5% of your original loan amount annually, adding $100 to $300 to your monthly mortgage payment.'
    ]
  },
  {
    slug: 'gross-vs-net-salary-guide',
    title: 'Gross Pay vs. Net Pay: Complete 2026 Paycheck & Tax Withholding Breakdown',
    subtitle: 'How statutory withholdings, IRS Publication 15-T, standard deductions, and pre-tax 401(k) contributions affect your spendable income.',
    category: 'Salary & Taxes',
    readTime: '8 min read',
    publishedDate: 'November 2026',
    author: 'Sarah Jenkins, CPA & Payroll Tax Specialist',
    reviewedBy: 'IRS Publication 15-T & Statutory Withholding Guidelines',
    toolPath: '/salary',
    toolName: 'Annual to Gross & Net Salary Calculator',
    summary: 'Demystify your paystub by exploring the mathematical journey from gross wages to net take-home pay, statutory FICA contributions, progressive federal tax brackets, and pre-tax retirement advantages.',
    paragraphs: [
      'When negotiating compensation or accepting a job offer, employers state salary figures in gross terms—for example, $75,000 annually or $36.06 per hour. However, your actual spendable deposit on payday is your net take-home pay.',
      'Gross pay is the total compensation earned before any deductions are subtracted. Net pay is the final amount deposited into your checking account after mandatory federal income taxes, state taxes, municipal payroll taxes, statutory FICA contributions, and voluntary employer benefit deductions.',
      'In the United States and most developed economies, tax systems are progressive: income is taxed in marginal tiers where higher income bands pay progressively higher tax rates rather than your entire income being taxed at the top bracket.',
      'FICA (Federal Insurance Contributions Act) is a mandatory payroll tax split equally between employee and employer. Employees contribute 6.2% for Social Security (up to the annual wage cap) and 1.45% for Medicare with no wage cap, totaling 7.65% in statutory contributions.',
      'Pre-tax deductions (such as traditional 401k or 403b contributions, Health Savings Accounts (HSA), and employer-sponsored health insurance premiums) are subtracted from your gross earnings BEFORE income taxes are computed. This lowers your taxable income bracket, saving you significant tax dollars each pay period.'
    ]
  },
  {
    slug: 'auto-loan-financing-guide',
    title: 'How Car Financing & Auto Loan APR Works: A Complete Buyer\'s Guide',
    subtitle: 'Understand dealership APR, simple interest vs. add-on interest, how trade-in values reduce sales tax, and the danger of 72 to 84-month loan terms.',
    category: 'Auto Financing',
    readTime: '7 min read',
    publishedDate: 'November 2026',
    author: 'Marcus Thorne, Consumer Lending Specialist',
    reviewedBy: 'Consumer Financial Protection Bureau (CFPB) Guidelines',
    toolPath: '/autoloan',
    toolName: 'Auto Loan & Car Payment Calculator',
    summary: 'Learn how vehicle interest rates are calculated, how trade-in credits save you on sales tax, and how to avoid being upside-down on your auto loan with the 20/4/10 rule.',
    paragraphs: [
      'Financing a motor vehicle involves borrowing a specific sum of money from a commercial bank, credit union, or captive dealership finance arm. The amount you finance is determined by: Vehicle Purchase Price minus Cash Down Payment minus Trade-In Allowance plus Sales Tax, Documentation Fees, and Registration.',
      'Unlike consumer mortgages which compound monthly, most auto loans operate under a simple interest amortization model. Interest accrues daily based on the remaining unpaid loan balance, meaning making payments earlier in your billing cycle reduces total interest accrued over the lifespan of the loan.',
      'In most US states and international jurisdictions, trading in your existing vehicle at the dealership provides a significant tax benefit. The agreed trade-in value is subtracted from the new car’s purchase price BEFORE state and local sales taxes are assessed.',
      'Financial advisors widely recommend the 20/4/10 rule: put down at least 20%, finance for no longer than 4 years (48 months), and keep total vehicle expenses under 10% of your gross monthly income.'
    ]
  },
  {
    slug: 'compound-interest-wealth-guide',
    title: 'Simple vs. Compound Interest: The Mathematical Blueprint for Exponential Wealth',
    subtitle: 'How compounding frequency, recurring monthly deposits, and the Rule of 72 turn modest savings into substantial wealth.',
    category: 'Investing & Wealth',
    readTime: '8 min read',
    publishedDate: 'November 2026',
    author: 'David Vance, Senior Financial Analyst',
    reviewedBy: 'FINRA & Federal Reserve Educational Benchmarks',
    toolPath: '/compound',
    toolName: 'Compound Interest Calculator',
    summary: 'Discover the exponential mechanics of compounding interest, understand how compounding frequencies dictate yields, and see real-world scenarios showing the immense cost of waiting.',
    paragraphs: [
      'Simple interest is calculated exclusively on your original principal balance. If you deposit $10,000 at a 5% simple annual rate, you earn $500 every single year regardless of how long the money sits in the account.',
      'Compound interest, on the other hand, is interest earned on top of previously earned interest. In year one, your $10,000 earns $500. In year two, your interest is calculated on $10,500, generating $525. Over decades, this creates an exponential hockey-stick growth curve where your earned interest begins generating more income than your original contributions.',
      'The Rule of 72 is an intuitive shortcut used by investors to determine approximately how many years it will take for an investment to double at a given annual rate of return. Simply divide 72 by your expected annual return percentage.'
    ]
  },
  {
    slug: 'bmi-body-composition-guide',
    title: 'Body Mass Index (BMI) Explained: WHO Standards, Formulas & Health Limitations',
    subtitle: 'How BMI is calculated in metric (kg/cm) and imperial units, optimal health ranges, and why athletes need to look beyond the scale.',
    category: 'Health & Nutrition',
    readTime: '7 min read',
    publishedDate: 'November 2026',
    author: 'Dr. Elena Rostova, Biostatistics & Public Health Consultant',
    reviewedBy: 'World Health Organization (WHO) Guidelines',
    toolPath: '/bmi',
    toolName: 'BMI & Body Health Calculator',
    summary: 'A clinical exploration of Body Mass Index as a population screening tool, official WHO classification categories, mathematical formulas, and complementary metrics like waist-to-height ratio.',
    paragraphs: [
      'Body Mass Index (BMI) is an epidemiological screening metric developed in the 19th century by Belgian mathematician Adolphe Quetelet. It provides a standardized method for classifying whether an adult has a healthy body weight in proportion to their height.',
      'The World Health Organization (WHO) and National Institutes of Health (NIH) establish four core adult weight classifications: Underweight (< 18.5), Normal Weight (18.5 - 24.9), Overweight (25.0 - 29.9), and Obese (30.0 or greater).',
      'BMI calculates weight relative to height, but it cannot differentiate between skeletal muscle mass, bone density, and visceral adipose tissue. Healthcare providers recommend pairing BMI measurements with waist-to-height ratio for an accurate health evaluation.'
    ]
  },
  {
    slug: 'currency-exchange-bank-fees-guide',
    title: 'Foreign Exchange Rates & Hidden Bank Fees: How Mid-Market Rates Work',
    subtitle: 'The truth behind zero-commission currency exchanges, how banks calculate the bid-ask spread, and how to save money on international transfers.',
    category: 'Currency & Global Trade',
    readTime: '6 min read',
    publishedDate: 'November 2026',
    author: 'David Vance, Senior Financial Analyst',
    reviewedBy: 'Interbank Forex & Financial Consumer Standards',
    toolPath: '/currency',
    toolName: 'Live Currency Converter',
    summary: 'Understand the difference between the real interbank mid-market exchange rate and retail markups, learn how to spot hidden transaction fees, and avoid the Dynamic Currency Conversion (DCC) trap.',
    paragraphs: [
      'The mid-market exchange rate (also known as the interbank rate or spot rate) is the exact midpoint between global buy (bid) and sell (ask) rates across international currency markets. It represents the purest, fairest price of a currency before retail markups are added.',
      'Many airport currency booths and retail banks advertise "0% Commission" or "Fee-Free Transfers." In reality, they embed their profit margin directly into an unfavorable exchange rate spread, adding a hidden 5% to 10% markup.',
      'When paying with a credit or debit card abroad, always choose to be charged in the LOCAL CURRENCY rather than USD to avoid predatory Dynamic Currency Conversion (DCC) markup spreads.'
    ]
  },
  {
    slug: 'mortgage-refinance-break-even-guide',
    title: 'Mortgage Refinance Break-Even Analysis: Closing Costs, Interest Drops & Timeline (2026)',
    subtitle: 'A complete mathematical framework to calculate refinance closing cost payback periods, monthly savings, and avoid the 30-year amortization reset trap.',
    category: 'Mortgage & Loans',
    readTime: '9 min read',
    publishedDate: 'November 2026',
    author: 'David Vance, Senior Financial Analyst',
    reviewedBy: 'CFPB Benchmark Guidelines & Underwriting Standards',
    toolPath: '/loan',
    toolName: 'Loan Calculator & Mortgage Payment Estimator',
    summary: 'Master the refinance break-even formula: divide total upfront closing expenses by your net monthly savings to find your exact payback month. Compare rate drops, closing points, and loan balance resets.',
    paragraphs: [
      'A mortgage refinance replaces an existing home loan with a new loan featuring updated interest rates, term lengths, or principal balances. While refinancing can significantly reduce your monthly payments, it is rarely free.',
      'Lenders charge origination fees, appraisal fees, title insurance, and recording taxes that typically total 2% to 4% of the new loan balance. Your break-even point is the exact number of months it takes for your cumulative monthly payment savings to surpass those upfront closing costs. Break-Even (Months) = Total Refinance Closing Costs ÷ Net Monthly Payment Savings.',
      'One of the most dangerous oversights when refinancing is resetting the 30-year amortization clock. If you have already paid a 30-year mortgage for 7 years, refinancing into a brand new 30-year term adds 7 years of additional interest payments back onto your balance. To avoid this trap, refinance into a matching remaining term (e.g., a 20-year or 15-year fixed loan).'
    ]
  },
  {
    slug: 'extra-principal-payments-guide',
    title: 'How Extra Principal Payments Cut 30-Year Mortgages in Half: Amortization Acceleration',
    subtitle: 'The mathematics behind extra monthly principal payments, bi-weekly pay schedules, lump-sum recasting, and how one extra payment a year saves tens of thousands in lifetime interest.',
    category: 'Mortgage & Loans',
    readTime: '10 min read',
    publishedDate: 'November 2026',
    author: 'David Vance, Senior Financial Analyst',
    reviewedBy: 'Federal Reserve Amortization Guidelines',
    toolPath: '/loan',
    toolName: 'Loan Calculator & Mortgage Payment Estimator',
    summary: 'Learn how paying even $100 extra towards your monthly principal shrinks a 30-year amortization schedule, eliminates compound interest charges, and builds home equity years ahead of schedule.',
    paragraphs: [
      'Under standard French amortization schedules, your monthly mortgage payment consists of two parts: interest owed on the remaining principal, and a payment toward the principal itself. In the early years of a home loan, interest makes up over 70% of every dollar you pay.',
      'When you make an extra payment specifically designated toward principal, 100% of that extra dollar directly reduces your outstanding loan balance. Because subsequent monthly interest charges are calculated purely on the remaining unpaid balance, that single extra payment permanently reduces the interest calculated on every remaining monthly payment for the life of the loan.',
      'On a standard $350,000 mortgage at 6.50% fixed interest, adding just $250 extra per month cuts your repayment timeline from 30 years down to 23.3 years—saving over $103,450 in lifetime interest charges.',
      'Three proven accelerated payoff strategies include switching to bi-weekly payments (resulting in 13 full payments per year), adopting the 1/12th budget method, or making annual lump-sum payments paired with loan recasting.'
    ]
  },
  {
    slug: 'federal-tax-brackets-standard-deductions-guide',
    title: '2026 Federal Income Tax Brackets, Standard Deductions & Effective Tax Rate Guide',
    subtitle: 'How marginal tax brackets actually work, comparing effective vs. marginal tax rates, IRS Publication 15-T payroll withholding changes, and optimizing taxable gross income.',
    category: 'Salary & Taxes',
    readTime: '11 min read',
    publishedDate: 'November 2026',
    author: 'Sarah Jenkins, CPA & Payroll Tax Specialist',
    reviewedBy: 'IRS Publication 15-T (2026 Standards)',
    toolPath: '/salary',
    toolName: 'Annual to Gross & Net Salary Calculator',
    summary: 'Understand how the US progressive income tax system taxes your earnings in tiers. Master the difference between your highest marginal tax bracket and your true effective tax rate, and optimize pre-tax retirement deductions.',
    paragraphs: [
      'One of the most widespread personal finance myths is that earning a raise into a higher tax bracket causes you to take home less money. Under the United States progressive tax system, this is mathematically impossible because income is taxed in marginal buckets.',
      'Only the dollars that fall within each specific income bucket are taxed at that bucket\'s percentage rate. Every dollar earned below that threshold continues to be taxed at the lower statutory percentages (10%, 12%, 22%, 24%, 32%, 35%, 37%).',
      'Your marginal tax rate is the highest rate paid on your last dollar of taxable income, while your effective tax rate is your actual overall tax percentage. Pre-tax contributions to traditional 401(k), 403(b), or HSA accounts directly reduce your taxable gross income at your highest marginal rate.'
    ]
  },
  {
    slug: 'apr-vs-interest-rate-guide',
    title: 'APR vs. Interest Rate Explained: The Real Cost of Loans, Points & Financing Fees',
    subtitle: 'Learn why APR is always higher than your nominal interest rate, how discount points and lender origination fees alter borrowing costs, and how the Truth in Lending Act protects consumers.',
    category: 'Auto Financing & Loans',
    readTime: '8 min read',
    publishedDate: 'November 2026',
    author: 'Marcus Thorne, Consumer Lending Specialist',
    reviewedBy: 'Truth in Lending Act (Regulation Z) Standards',
    toolPath: '/autoloan',
    toolName: 'Auto Loan & Car Payment Calculator',
    summary: 'Demystify the difference between interest rate and Annual Percentage Rate (APR). See how lender origination fees, doc fees, and discount points turn a seemingly low rate into an expensive loan.',
    paragraphs: [
      'The interest rate is the baseline annual cost you pay to borrow principal, expressed as a simple percentage. It dictates your monthly Principal & Interest payment calculation.',
      'Annual Percentage Rate (APR) represents the true, comprehensive annual cost of credit, encompassing the interest rate PLUS all mandatory upfront lender fees, discount points, origination charges, and administrative processing fees amortized over the loan term.',
      'Under the federal Truth in Lending Act (TILA), all consumer lenders are legally mandated to disclose the APR prominently on loan estimates so borrowers can accurately compare competitive loan products.'
    ]
  },
  {
    slug: 'compound-growth-401k-vs-roth-ira-guide',
    title: 'Traditional 401(k) vs. Roth IRA Compounding: 30-Year Mathematical Wealth Modeling',
    subtitle: 'Evaluate upfront tax deductions vs. tax-free retirement withdrawals, calculate the compounding multiplier over decades, and determine your optimal investment allocation.',
    category: 'Investing & Wealth',
    readTime: '9 min read',
    publishedDate: 'November 2026',
    author: 'David Vance, Senior Financial Analyst',
    reviewedBy: 'FINRA & Statutory Retirement Benchmarks',
    toolPath: '/compound',
    toolName: 'Compound Interest & Wealth Calculator',
    summary: 'Model the long-term compounding growth of $500/month invested in traditional tax-deferred vs. Roth tax-exempt retirement vehicles. Learn how tax timing interacts with decades of exponential capital growth.',
    paragraphs: [
      'Both Traditional 401(k) accounts and Roth IRAs utilize compound interest to grow wealth over multiple decades. The sole mathematical difference between them is the timing of taxation: pre-tax contributions today with taxable withdrawals in retirement versus after-tax contributions today with 100% tax-free withdrawals in retirement.',
      'Over a 30-year investing horizon, contributing $500 per month at a 7% average annual return yields $610,227 from just $180,000 in total principal deposits. Over $430,000 represents pure compounding gains.',
      'In a Roth IRA, that entire $430,000 gain is withdrawn completely tax-free, making it exceptionally powerful for long-term compound growth.'
    ]
  },
  {
    slug: 'car-leasing-vs-buying-guide',
    title: 'Car Leasing vs. Buying: 5-Year Mathematical Cost Comparison & Depreciation Analysis',
    subtitle: 'Calculate total cost of ownership, understand lease money factors, residual values, acquisition fees, and determine whether financing or leasing a vehicle is more cost-effective.',
    category: 'Auto Financing',
    readTime: '8 min read',
    publishedDate: 'November 2026',
    author: 'Marcus Thorne, Consumer Lending Specialist',
    reviewedBy: 'Federal Trade Commission (FTC) Vehicle Financing Guidelines',
    toolPath: '/autoloan',
    toolName: 'Auto Loan & Car Payment Calculator',
    summary: 'Compare the 5-year financial footprint of leasing a new vehicle versus taking out an auto purchase loan. Analyze depreciation loss, mileage penalties, lease money factor conversions, and equity retention.',
    paragraphs: [
      'When you purchase a vehicle with an auto loan, your payments pay down principal to eventually own the asset free and clear. When you lease, you are merely renting the expected depreciation of the car over 36 months, plus financing interest (known as the money factor) and administrative bank fees.',
      'Because you never build equity in a lease, exiting consecutive leases over a 5 to 6 year period on a $42,000 vehicle typically costs $8,000 to $10,000 more than financing and owning the vehicle outright.',
      'To convert a dealer\'s quoted lease money factor to an equivalent APR, multiply the money factor by 2,400. For example, a money factor of 0.00250 represents an equivalent financing rate of 6.0% APR.'
    ]
  }
]

function replaceRoot(html, innerContent) {
  const rootStart = html.indexOf('<div id="root">')
  const bodyEnd = html.lastIndexOf('</body>')
  if (rootStart !== -1 && bodyEnd !== -1) {
    const lastDiv = html.lastIndexOf('</div>', bodyEnd)
    if (lastDiv !== -1 && lastDiv > rootStart) {
      return html.slice(0, rootStart) + `<div id="root">${innerContent}</div>` + html.slice(lastDiv + 6)
    }
  }
  return html
}

console.log('[prerender] Starting static pre-rendering...')

// 1. Pre-render Calculator Tools
const articlesDir = path.resolve(__dirname, 'articles')

for (const tool of TOOLS) {
  let html = template

  // Load dedicated pre-prepared article data if available
  const articleJsonPath = path.resolve(articlesDir, `${tool.key}.json`)
  let articleData = null
  if (fs.existsSync(articleJsonPath)) {
    try {
      articleData = JSON.parse(fs.readFileSync(articleJsonPath, 'utf-8'))
    } catch (e) {
      console.error(`[prerender] Error parsing article JSON for ${tool.key}:`, e)
    }
  }

  const h1Title = articleData?.h1 || tool.name
  const pageTitle = articleData?.seoTitle || (tool.key === 'loan'
    ? 'Loan Calculator - Mortgage & Payment Estimator | SmartCalcLab'
    : `${tool.title} | SmartCalcLab`)
  const pageDesc = articleData?.metaDesc || tool.metaDesc
  const ogTitle = articleData?.ogTitle || `${h1Title} | SmartCalcLab`
  const ogDesc = articleData?.ogDesc || pageDesc
  const canonicalUrl = `https://smartcalclab.com/${tool.key}`

  html = html.replace(/<title>.*?<\/title>/, `<title>${pageTitle}</title>`)
  html = html.replace(/<meta name="title" content=".*?" \/>/, `<meta name="title" content="${pageTitle}" />`)
  html = html.replace(/<meta name="description" content=".*?" \/>/, `<meta name="description" content="${pageDesc}" />`)
  html = html.replace(/<link rel="canonical" href=".*?" \/>/, `<link rel="canonical" href="${canonicalUrl}" />`)
  html = html.replace(/<meta property="og:title" content=".*?" \/>/, `<meta property="og:title" content="${ogTitle}" />`)
  html = html.replace(/<meta property="og:description" content=".*?" \/>/, `<meta property="og:description" content="${ogDesc}" />`)
  html = html.replace(/<meta property="og:url" content=".*?" \/>/, `<meta property="og:url" content="${canonicalUrl}" />`)
  html = html.replace(/<meta name="twitter:title" content=".*?" \/>/, `<meta name="twitter:title" content="${ogTitle}" />`)
  html = html.replace(/<meta name="twitter:description" content=".*?" \/>/, `<meta name="twitter:description" content="${ogDesc}" />`)
  html = html.replace(/<meta name="twitter:url" content=".*?" \/>/, `<meta name="twitter:url" content="${canonicalUrl}" />`)

  const authorBanner = tool.key === 'loan'
    ? `<span><strong>Author:</strong> <a href="/about" style="color: #2563eb; text-decoration: underline; font-weight: 700;">Merazul Khan</a> (Founder &amp; Developer, SmartCalcLab)</span>
       <span>Formula Reference: <strong>Standard French Amortization &amp; CFPB Definitions</strong></span>`
    : tool.key === 'salary'
    ? `<span><strong>Author:</strong> <a href="/about" style="color: #2563eb; text-decoration: underline; font-weight: 700;">Merazul Khan</a> (Founder &amp; Developer, SmartCalcLab)</span>
       <span>Tax Reference: <strong>IRS Publication 15-T (2026) &amp; FICA Benchmarks</strong></span>`
    : tool.key === 'autoloan'
    ? `<span><strong>Author:</strong> <a href="/about" style="color: #2563eb; text-decoration: underline; font-weight: 700;">Merazul Khan</a> (Founder &amp; Developer, SmartCalcLab)</span>
       <span>Formula Reference: <strong>Standard Auto Loan Amortization</strong></span>`
    : tool.key === 'bmi'
    ? `<span><strong>Author:</strong> <a href="/about" style="color: #2563eb; text-decoration: underline; font-weight: 700;">Merazul Khan</a> (Founder &amp; Developer, SmartCalcLab)</span>
       <span>Reference: <strong>WHO Adult BMI Thresholds (Informational Only)</strong></span>`
    : `<span><strong>Author:</strong> <a href="/about" style="color: #2563eb; text-decoration: underline; font-weight: 700;">Merazul Khan</a> (Founder &amp; Developer, SmartCalcLab)</span>
       <span>Reference: <strong>Standard Public Formulas &amp; Live ECB / ExchangeRate-API Feeds</strong></span>`

  const articleBodyHtml = articleData?.articleHtml || `
        <article style="background: #ffffff; border: 1px solid #e2e8f0; border-radius: 1rem; padding: 2rem; margin-bottom: 2rem; box-shadow: 0 1px 3px rgba(0,0,0,0.05);">
          <h2 style="font-size: 1.5rem; font-weight: 700; color: #0f172a; margin-bottom: 1rem;">Comprehensive Educational Guide &amp; Analysis</h2>
          <p style="font-size: 1rem; color: #334155; line-height: 1.7;">${tool.shortDesc}</p>
        </article>
  `

  const contentHtml = `
      <header class="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 py-4 px-6">
        <div style="max-width: 1200px; margin: 0 auto; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1rem;">
          <a href="/" style="font-weight: 800; font-size: 1.35rem; color: #2563eb; text-decoration: none;">SmartCalcLab</a>
          <nav style="display: flex; gap: 1.25rem; font-size: 0.875rem; flex-wrap: wrap;">
            <a href="/salary" style="color: #475569; text-decoration: none; font-weight: 500;">Salary</a>
            <a href="/loan" style="color: #475569; text-decoration: none; font-weight: 500;">Mortgage &amp; Loan</a>
            <a href="/autoloan" style="color: #475569; text-decoration: none; font-weight: 500;">Auto Loan</a>
            <a href="/currency" style="color: #475569; text-decoration: none; font-weight: 500;">Currency</a>
            <a href="/bmi" style="color: #475569; text-decoration: none; font-weight: 500;">BMI</a>
            <a href="/compound" style="color: #475569; text-decoration: none; font-weight: 500;">Compound</a>
            <a href="/percentage" style="color: #475569; text-decoration: none; font-weight: 500;">Percentage</a>
            <a href="/guides" style="color: #4f46e5; text-decoration: none; font-weight: 600;">Guides</a>
          </nav>
        </div>
      </header>

      <main style="max-width: 1100px; margin: 2rem auto; padding: 0 1rem; font-family: system-ui, -apple-system, sans-serif; line-height: 1.6; color: #1e293b;">
        <nav aria-label="Breadcrumb" style="font-size: 0.8125rem; color: #64748b; margin-bottom: 1.5rem;">
          <a href="/" style="color: #2563eb; text-decoration: none;">Home</a> &gt; <span>Calculators</span> &gt; <strong>${h1Title}</strong>
        </nav>

        <div style="padding: 0.875rem 1.25rem; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 0.75rem; font-size: 0.8125rem; color: #475569; margin-bottom: 2rem; display: flex; justify-content: space-between; flex-wrap: wrap; gap: 0.5rem;">
          ${authorBanner}
        </div>

        <h1 style="font-size: 2.25rem; font-weight: 800; color: #0f172a; margin-bottom: 0.5rem; line-height: 1.2;">${h1Title}</h1>
        <p style="font-size: 1.125rem; color: #475569; margin-bottom: 2rem;">${tool.subtitle}</p>

        <section style="background: #ffffff; border: 1px solid #e2e8f0; border-radius: 1rem; padding: 2rem; margin-bottom: 2.5rem; box-shadow: 0 1px 3px rgba(0,0,0,0.05);">
          <div style="display: inline-block; padding: 0.25rem 0.75rem; background: #eff6ff; color: #2563eb; border-radius: 9999px; font-size: 0.75rem; font-weight: 700; text-transform: uppercase; margin-bottom: 0.75rem;">
            ${tool.badge}
          </div>
          <h2 style="font-size: 1.25rem; font-weight: 700; color: #0f172a; margin-bottom: 0.5rem;">${tool.name}</h2>
          <p style="font-size: 0.9375rem; color: #64748b; margin-bottom: 1.5rem;">${tool.shortDesc}</p>
          <div style="padding: 1.5rem; background: #f8fafc; border: 1px dashed #cbd5e1; border-radius: 0.5rem; text-align: center; color: #64748b; font-size: 0.875rem;">
            Interactive calculation engine initialized. Enter values to view real-time computations, graphs, and schedules.
          </div>
        </section>

        ${articleBodyHtml}
        ${toolNoteHtml(tool.key)}
      </main>

      <footer class="bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 py-8 px-6 text-sm text-slate-500">
        <div style="max-width: 1200px; margin: 0 auto; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1.5rem;">
          <div>
            <strong style="color: #0f172a;">SmartCalcLab</strong> — 100% Free Financial, Health &amp; Daily Multi-Calculators.
            <p style="font-size: 0.75rem; margin-top: 0.35rem;">© 2026 SmartCalcLab. Calculations run in your browser and your inputs are not sent to our servers. Ads may use cookies.</p>
          </div>
          <div style="display: flex; gap: 1.25rem; font-size: 0.8125rem;">
            <a href="/guides" style="color: #4f46e5; text-decoration: none; font-weight: 600;">Guides</a>
            <a href="/privacy" style="color: #64748b; text-decoration: none;">Privacy Policy</a>
            <a href="/terms" style="color: #64748b; text-decoration: none;">Terms of Service</a>
            <a href="/about" style="color: #64748b; text-decoration: none;">About Us</a>
            <a href="/contact" style="color: #64748b; text-decoration: none;">Contact</a>
            <a href="/disclaimer" style="color: #64748b; text-decoration: none;">Disclaimer</a>
          </div>
        </div>
      </footer>
  `

  // JSON-LD injection
  if (articleData?.jsonLd) {
    const jsonLdRegex = /<script type="application\/ld\+json">[\s\S]*?<\/script>/
    html = html.replace(jsonLdRegex, `<script type="application/ld+json">\n${articleData.jsonLd}\n    </script>`)
  } else if (tool.faqs && tool.faqs.length) {
    const faqSchema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": tool.faqs.map(f => ({
        "@type": "Question",
        "name": f.q,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": f.a
        }
      }))
    }
    const jsonLdRegex = /<script type="application\/ld\+json">[\s\S]*?<\/script>/
    html = html.replace(jsonLdRegex, `<script type="application/ld+json">\n${JSON.stringify(faqSchema, null, 2)}\n    </script>`)
  }

  // Per-page modified date from the visible "Last updated" byline (keeps meta and page text consistent)
  const lastUpdated = articleData?.articleHtml?.match(/Last updated:\s*([A-Za-z]+ \d{1,2}, \d{4})/)
  if (lastUpdated) {
    const parsed = new Date(lastUpdated[1] + ' UTC')
    if (!Number.isNaN(parsed.getTime())) {
      html = html.replace(/(<meta property="article:modified_time" content=")[^"]*(")/, `$1${parsed.toISOString().slice(0, 10)}T00:00:00Z$2`)
    }
  }

  html = replaceRoot(html, contentHtml)

  const targetDir = path.resolve(distDir, tool.key)
  if (!fs.existsSync(targetDir)) {
    fs.mkdirSync(targetDir, { recursive: true })
  }
  fs.writeFileSync(path.resolve(targetDir, 'index.html'), html, 'utf-8')
  fs.writeFileSync(path.resolve(distDir, `${tool.key}.html`), html, 'utf-8')
  console.log(`[prerender] Rendered: /${tool.key}`)
}

// 2. Pre-render Legal Pages
for (const page of LEGAL_PAGES) {
  let html = template
  html = html.replace(/<title>.*?<\/title>/, `<title>${page.title}</title>`)
  html = html.replace(/<meta name="title" content=".*?" \/>/, `<meta name="title" content="${page.title}" />`)
  html = html.replace(/<meta name="description" content=".*?" \/>/, `<meta name="description" content="${page.desc}" />`)
  html = html.replace(/<link rel="canonical" href=".*?" \/>/, `<link rel="canonical" href="https://smartcalclab.com/${page.key}" />`)
  if (page.noindex) {
    html = html.replace(/<meta name="robots" content=".*?" \/>/, '<meta name="robots" content="noindex, follow" />')
  }

  const fullLegalHtml = `
      <header class="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 py-4 px-6">
        <div style="max-width: 1200px; margin: 0 auto; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1rem;">
          <a href="/" style="font-weight: 800; font-size: 1.35rem; color: #2563eb; text-decoration: none;">SmartCalcLab</a>
          <nav style="display: flex; gap: 1.25rem; font-size: 0.875rem; flex-wrap: wrap;">
            <a href="/salary" style="color: #475569; text-decoration: none; font-weight: 500;">Salary</a>
            <a href="/loan" style="color: #475569; text-decoration: none; font-weight: 500;">Mortgage & Loan</a>
            <a href="/autoloan" style="color: #475569; text-decoration: none; font-weight: 500;">Auto Loan</a>
            <a href="/currency" style="color: #475569; text-decoration: none; font-weight: 500;">Currency</a>
            <a href="/bmi" style="color: #475569; text-decoration: none; font-weight: 500;">BMI</a>
            <a href="/compound" style="color: #475569; text-decoration: none; font-weight: 500;">Compound</a>
            <a href="/percentage" style="color: #475569; text-decoration: none; font-weight: 500;">Percentage</a>
            <a href="/guides" style="color: #4f46e5; text-decoration: none; font-weight: 600;">Guides</a>
          </nav>
        </div>
      </header>
      ${page.content}
      <footer class="bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 py-8 px-6 text-sm text-slate-500">
        <div style="max-width: 1200px; margin: 0 auto; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1.5rem;">
          <div>
            <strong style="color: #0f172a;">SmartCalcLab</strong> — 100% Free Financial, Health & Daily Multi-Calculators.
            <p style="font-size: 0.75rem; margin-top: 0.35rem;">© 2026 SmartCalcLab. Calculations run in your browser and your inputs are not sent to our servers. Ads may use cookies.</p>
          </div>
          <div style="display: flex; gap: 1.25rem; font-size: 0.8125rem;">
            <a href="/guides" style="color: #4f46e5; text-decoration: none; font-weight: 600;">Guides</a>
            <a href="/privacy" style="color: #64748b; text-decoration: none;">Privacy Policy</a>
            <a href="/terms" style="color: #64748b; text-decoration: none;">Terms of Service</a>
            <a href="/about" style="color: #64748b; text-decoration: none;">About Us</a>
            <a href="/contact" style="color: #64748b; text-decoration: none;">Contact</a>
            <a href="/disclaimer" style="color: #64748b; text-decoration: none;">Disclaimer</a>
          </div>
        </div>
      </footer>
  `

  html = replaceRoot(html, fullLegalHtml)

  const targetDir = path.resolve(distDir, page.key)
  if (!fs.existsSync(targetDir)) {
    fs.mkdirSync(targetDir, { recursive: true })
  }
  fs.writeFileSync(path.resolve(targetDir, 'index.html'), html, 'utf-8')
  fs.writeFileSync(path.resolve(distDir, `${page.key}.html`), html, 'utf-8')
  console.log(`[prerender] Rendered: /${page.key}`)
}

// 2b. Formula record (/methodology), generated from src/data/calculatorNotes.ts
{
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  const sections = TOOL_NOTES.map((note) => `
    <section id="${note.id}" style="margin-top: 2.5rem;">
      <h2 style="font-size: 1.5rem; font-weight: 800; color: #0f172a;">${esc(note.name)}</h2>
      <p><a href="${note.path}" style="color: #2563eb; font-weight: 600;">Open the calculator</a></p>
      <p style="font-family: ui-monospace, SFMono-Regular, Menlo, monospace; background: #0f172a; color: #fde68a; padding: 1rem; border-radius: 0.75rem;">${esc(note.formula)}</p>
      <h3 style="font-size: 1.05rem; font-weight: 700;">What it includes</h3>
      <ul>${note.does.map((item) => `<li>${esc(item)}</li>`).join('')}</ul>
      <h3 style="font-size: 1.05rem; font-weight: 700;">What it leaves out</h3>
      <ul>${note.doesNot.map((item) => `<li>${esc(item)}</li>`).join('')}</ul>
      <h3 style="font-size: 1.05rem; font-weight: 700;">${esc(note.exampleTitle)}</h3>
      ${note.example.map((para) => `<p>${esc(para)}</p>`).join('')}
      ${note.table ? `<table style="width: 100%; border-collapse: collapse; font-size: 0.875rem;"><thead><tr>${note.table.headers.map((h) => `<th style="text-align: left; border-bottom: 1px solid #e2e8f0; padding: 0.4rem;">${esc(h)}</th>`).join('')}</tr></thead><tbody>${note.table.rows.map((row) => `<tr>${row.map((cell) => `<td style="border-bottom: 1px solid #f1f5f9; padding: 0.4rem;">${esc(cell)}</td>`).join('')}</tr>`).join('')}</tbody></table>` : ''}
      <ul>${note.sources.map((source) => `<li><a href="${source.href}" style="color: #2563eb;">${esc(source.label)}</a></li>`).join('')}</ul>
    </section>`).join('')
  const methodPage = {
    key: 'methodology',
    title: 'How the calculators work | SmartCalcLab',
    desc: 'The formula each SmartCalcLab calculator runs, a worked example you can check by hand, and what the tool leaves out.',
    content: `
      <main style="max-width: 900px; margin: 2.5rem auto; padding: 2rem; font-family: system-ui, sans-serif; line-height: 1.7; color: #1e293b; background: #ffffff; border-radius: 1rem; border: 1px solid #e2e8f0;">
        <h1 style="font-size: 2.25rem; font-weight: 800; color: #0f172a;">How the calculators work</h1>
        <p style="color: #64748b; font-size: 0.875rem;">Written by Merazul Khan. Last checked against the calculator code on ${esc(METHOD_UPDATED)}.</p>
        ${METHOD_INTRO.map((para) => `<p>${esc(para)}</p>`).join('')}
        ${sections}
        <h2 style="font-size: 1.35rem; font-weight: 800; margin-top: 2.5rem;">What changed in December 2026</h2>
        <p>The salary pages used to say the calculator applied federal brackets, Publication 15-T, and a separate 401(k) line. The calculator applies the two rates you type. The pages now say that.</p>
        <p>The mortgage guide table listed the first month’s interest next to a year-end balance. It now shows interest and principal for the full year on a $320,000 loan at 6.5% for 30 years.</p>
        <p><a href="/guides" style="color: #2563eb; font-weight: 600;">Read the longer guides</a></p>
      </main>`
  }
  LEGAL_PAGES.push(methodPage)
}

// Re-render methodology after it was appended. The loop above already ran, so write it here.
{
  const page = LEGAL_PAGES[LEGAL_PAGES.length - 1]
  let html = template
  html = html.replace(/<title>.*?<\/title>/, `<title>${page.title}</title>`)
  html = html.replace(/<meta name="title" content=".*?" \/>/, `<meta name="title" content="${page.title}" />`)
  html = html.replace(/<meta name="description" content=".*?" \/>/, `<meta name="description" content="${page.desc}" />`)
  html = html.replace(/<link rel="canonical" href=".*?" \/>/, `<link rel="canonical" href="https://smartcalclab.com/${page.key}" />`)
  if (page.noindex) {
    html = html.replace(/<meta name="robots" content=".*?" \/>/, '<meta name="robots" content="noindex, follow" />')
  }
  const fullLegalHtml = `
      <header class="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 py-4 px-6">
        <div style="max-width: 1200px; margin: 0 auto; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1rem;">
          <a href="/" style="font-weight: 800; font-size: 1.35rem; color: #2563eb; text-decoration: none;">SmartCalcLab</a>
          <nav style="display: flex; gap: 1.25rem; font-size: 0.875rem; flex-wrap: wrap;">
            <a href="/salary" style="color: #475569; text-decoration: none; font-weight: 500;">Salary</a>
            <a href="/loan" style="color: #475569; text-decoration: none; font-weight: 500;">Mortgage & Loan</a>
            <a href="/methodology" style="color: #4f46e5; text-decoration: none; font-weight: 600;">How the math works</a>
            <a href="/guides" style="color: #4f46e5; text-decoration: none; font-weight: 600;">Guides</a>
          </nav>
        </div>
      </header>
      ${page.content}
      <footer class="bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 py-8 px-6 text-sm text-slate-500">
        <div style="max-width: 1200px; margin: 0 auto;">
          <a href="/methodology" style="color: #2563eb; text-decoration: none; font-weight: 600;">How the math works</a>
        </div>
      </footer>`
  html = replaceRoot(html, fullLegalHtml)
  const targetDir = path.resolve(distDir, page.key)
  fs.mkdirSync(targetDir, { recursive: true })
  fs.writeFileSync(path.resolve(targetDir, 'index.html'), html, 'utf-8')
  fs.writeFileSync(path.resolve(distDir, `${page.key}.html`), html, 'utf-8')
  console.log('[prerender] Rendered: /methodology')
}

// 3. Pre-render Guides Hub (/guides)
{
  let html = template
  const hubTitle = 'Financial, Mortgage & Health Educational Guides | SmartCalcLab'
  const hubDesc = 'In-depth financial calculation guides, mortgage amortization schedules, take-home pay tax withholdings, and health metrics published by SmartCalcLab.'
  
  html = html.replace(/<title>.*?<\/title>/, `<title>${hubTitle}</title>`)
  html = html.replace(/<meta name="title" content=".*?" \/>/, `<meta name="title" content="${hubTitle}" />`)
  html = html.replace(/<meta name="description" content=".*?" \/>/, `<meta name="description" content="${hubDesc}" />`)
  html = html.replace(/<link rel="canonical" href=".*?" \/>/, `<link rel="canonical" href="https://smartcalclab.com/guides" />`)

  const hubHtml = `
      <header class="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 py-4 px-6">
        <div style="max-width: 1200px; margin: 0 auto; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1rem;">
          <a href="/" style="font-weight: 800; font-size: 1.35rem; color: #2563eb; text-decoration: none;">SmartCalcLab</a>
          <nav style="display: flex; gap: 1.25rem; font-size: 0.875rem; flex-wrap: wrap;">
            <a href="/salary" style="color: #475569; text-decoration: none; font-weight: 500;">Salary</a>
            <a href="/loan" style="color: #475569; text-decoration: none; font-weight: 500;">Mortgage & Loan</a>
            <a href="/autoloan" style="color: #475569; text-decoration: none; font-weight: 500;">Auto Loan</a>
            <a href="/currency" style="color: #475569; text-decoration: none; font-weight: 500;">Currency</a>
            <a href="/bmi" style="color: #475569; text-decoration: none; font-weight: 500;">BMI</a>
            <a href="/compound" style="color: #475569; text-decoration: none; font-weight: 500;">Compound</a>
            <a href="/percentage" style="color: #475569; text-decoration: none; font-weight: 500;">Percentage</a>
            <a href="/guides" style="color: #2563eb; text-decoration: none; font-weight: 700;">Guides</a>
          </nav>
        </div>
      </header>

      <main style="max-width: 1100px; margin: 2rem auto; padding: 0 1rem; font-family: system-ui, sans-serif; line-height: 1.6; color: #1e293b;">
        <nav aria-label="Breadcrumb" style="font-size: 0.8125rem; color: #64748b; margin-bottom: 1.5rem;">
          <a href="/" style="color: #2563eb; text-decoration: none;">Home</a> &gt; <strong>Educational Guides</strong>
        </nav>

        <section style="background: linear-gradient(135deg, #1e40af, #3730a3); color: #ffffff; padding: 2.5rem; border-radius: 1.25rem; margin-bottom: 2.5rem;">
          <span style="font-size: 0.75rem; font-weight: 700; text-transform: uppercase; background: rgba(255,255,255,0.15); padding: 0.25rem 0.75rem; border-radius: 9999px;">
            Educational Learning Hub
          </span>
          <h1 style="font-size: 2.25rem; font-weight: 800; margin: 1rem 0 0.5rem; line-height: 1.2;">
            Financial &amp; Health Calculation Guides
          </h1>
          <p style="font-size: 1.05rem; opacity: 0.9; max-width: 800px; margin: 0;">
            Original educational guides, mathematical breakdowns, and statutory benchmark analysis published by the SmartCalcLab editorial team.
          </p>
        </section>

        <section style="display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 1.75rem; margin-bottom: 3rem;">
          ${FULL_GUIDES.map(g => `
            <article style="background: #ffffff; border: 1px solid #e2e8f0; border-radius: 1rem; padding: 1.75rem; display: flex; flex-direction: column; justify-content: space-between; box-shadow: 0 1px 3px rgba(0,0,0,0.05);">
              <div>
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.75rem;">
                  <span style="font-size: 0.75rem; font-weight: 700; color: #2563eb; background: #eff6ff; padding: 0.2rem 0.6rem; border-radius: 9999px;">${g.category}</span>
                  <span style="font-size: 0.75rem; color: #64748b;">${g.readTime}</span>
                </div>
                <h2 style="font-size: 1.2rem; font-weight: 700; color: #0f172a; margin-bottom: 0.75rem; line-height: 1.35;">
                  <a href="/guides/${g.slug}" style="color: #0f172a; text-decoration: none;">${g.title}</a>
                </h2>
                <p style="font-size: 0.875rem; color: #475569; line-height: 1.5; margin-bottom: 1.25rem;">
                  ${g.summary}
                </p>
              </div>
              <div style="border-top: 1px solid #f1f5f9; padding-top: 1rem; display: flex; justify-content: space-between; align-items: center;">
                <a href="/guides/${g.slug}" style="color: #2563eb; font-weight: 600; font-size: 0.8125rem; text-decoration: none;">Read Complete Guide &rarr;</a>
                <span style="font-size: 0.75rem; color: #94a3b8;">${g.publishedDate}</span>
              </div>
            </article>
          `).join('')}
        </section>
      </main>

      <footer class="bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 py-8 px-6 text-sm text-slate-500">
        <div style="max-width: 1200px; margin: 0 auto; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1.5rem;">
          <div>
            <strong style="color: #0f172a;">SmartCalcLab</strong> — 100% Free Financial, Health & Daily Multi-Calculators.
            <p style="font-size: 0.75rem; margin-top: 0.35rem;">© 2026 SmartCalcLab. Calculations run in your browser and your inputs are not sent to our servers. Ads may use cookies.</p>
          </div>
          <div style="display: flex; gap: 1.25rem; font-size: 0.8125rem;">
            <a href="/guides" style="color: #2563eb; text-decoration: none; font-weight: 600;">Guides</a>
            <a href="/privacy" style="color: #64748b; text-decoration: none;">Privacy Policy</a>
            <a href="/terms" style="color: #64748b; text-decoration: none;">Terms of Service</a>
            <a href="/about" style="color: #64748b; text-decoration: none;">About Us</a>
            <a href="/contact" style="color: #64748b; text-decoration: none;">Contact</a>
            <a href="/disclaimer" style="color: #64748b; text-decoration: none;">Disclaimer</a>
          </div>
        </div>
      </footer>
  `

  html = replaceRoot(html, hubHtml)

  const targetDir = path.resolve(distDir, 'guides')
  if (!fs.existsSync(targetDir)) {
    fs.mkdirSync(targetDir, { recursive: true })
  }
  fs.writeFileSync(path.resolve(targetDir, 'index.html'), html, 'utf-8')
  fs.writeFileSync(path.resolve(distDir, 'guides.html'), html, 'utf-8')
  console.log('[prerender] Rendered: /guides Hub')
}

// 4. Pre-render Individual Guides (/guides/:slug) using full sections, tables, callouts & FAQs from src/data/guides.ts
for (const guide of FULL_GUIDES) {
  let html = template
  const canonicalUrl = `https://smartcalclab.com/guides/${guide.slug}`
  
  html = html.replace(/<title>.*?<\/title>/, `<title>${guide.title} | SmartCalcLab</title>`)
  html = html.replace(/<meta name="title" content=".*?" \/>/, `<meta name="title" content="${guide.title} | SmartCalcLab" />`)
  html = html.replace(/<meta name="description" content=".*?" \/>/, `<meta name="description" content="${guide.summary}" />`)
  html = html.replace(/<link rel="canonical" href=".*?" \/>/, `<link rel="canonical" href="${canonicalUrl}" />`)
  html = html.replace(/<meta property="og:title" content=".*?" \/>/, `<meta property="og:title" content="${guide.title} | SmartCalcLab" />`)
  html = html.replace(/<meta property="og:description" content=".*?" \/>/, `<meta property="og:description" content="${guide.summary}" />`)
  html = html.replace(/<meta property="og:url" content=".*?" \/>/, `<meta property="og:url" content="${canonicalUrl}" />`)

  const sectionsHtml = guide.sections.map((sec) => {
    const paragraphsHtml = sec.paragraphs
      .map((p) => `<p style="font-size: 1.02rem; color: #334155; line-height: 1.8; margin-bottom: 1.15rem;">${p}</p>`)
      .join('')
    const tableHtml = sec.table
      ? `<div style="overflow-x: auto; margin: 1.5rem 0; border: 1px solid #e2e8f0; border-radius: 0.75rem;">
          <table style="width: 100%; border-collapse: collapse; text-align: left; font-size: 0.875rem;">
            <thead>
              <tr style="background: #f8fafc; border-bottom: 1px solid #e2e8f0;">
                ${sec.table.headers.map((h) => `<th style="padding: 0.75rem 1rem; font-weight: 700; color: #0f172a;">${h}</th>`).join('')}
              </tr>
            </thead>
            <tbody>
              ${sec.table.rows.map((row) => `<tr style="border-bottom: 1px solid #f1f5f9;">${row.map((cell) => `<td style="padding: 0.75rem 1rem; color: #334155;">${cell}</td>`).join('')}</tr>`).join('')}
            </tbody>
          </table>
        </div>`
      : ''
    const calloutHtml = sec.callout
      ? `<div style="margin: 1.25rem 0; padding: 1rem 1.25rem; background: #eff6ff; border-left: 4px solid #2563eb; border-radius: 0.5rem;">
          <strong style="display: block; color: #1e40af; font-size: 0.875rem; margin-bottom: 0.25rem;">${sec.callout.title}</strong>
          <p style="margin: 0; font-size: 0.875rem; color: #1e3a8a; line-height: 1.6;">${sec.callout.text}</p>
        </div>`
      : ''
    return `<section style="margin-bottom: 2rem;">
        <h2 style="font-size: 1.35rem; font-weight: 700; color: #0f172a; margin-bottom: 0.85rem;">${sec.heading}</h2>
        ${paragraphsHtml}
        ${tableHtml}
        ${calloutHtml}
      </section>`
  }).join('')

  const guideNoteHtml = toolNoteHtml(String(guide.toolPath || '').replace(/^\//, ''))

  const faqsHtml = guide.faqs?.length
    ? `<section style="margin-top: 2rem; padding-top: 1.75rem; border-top: 1px solid #e2e8f0;">
        <h2 style="font-size: 1.35rem; font-weight: 700; color: #0f172a; margin-bottom: 1rem;">Frequently Asked Questions</h2>
        <div style="display: flex; flex-direction: column; gap: 1rem;">
          ${guide.faqs.map((f) => `<div style="padding: 1rem 1.25rem; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 0.75rem;">
              <h3 style="font-size: 1rem; font-weight: 700; color: #0f172a; margin: 0 0 0.4rem;">${f.q}</h3>
              <p style="font-size: 0.9rem; color: #475569; margin: 0; line-height: 1.6;">${f.a}</p>
            </div>`).join('')}
        </div>
      </section>`
    : ''

  if (guide.faqs?.length) {
    const guideSchema = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Article',
          headline: guide.title,
          description: guide.summary,
          author: { '@type': 'Person', name: guide.author },
          publisher: { '@type': 'Organization', name: 'SmartCalcLab', url: 'https://smartcalclab.com' },
          mainEntityOfPage: canonicalUrl,
        },
        {
          '@type': 'FAQPage',
          mainEntity: guide.faqs.map((f) => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.a },
          })),
        },
      ],
    }
    html = html.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, `<script type="application/ld+json">\n${JSON.stringify(guideSchema, null, 2)}\n    </script>`)
  }

  const guideHtml = `
      <header class="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 py-4 px-6">
        <div style="max-width: 1200px; margin: 0 auto; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1rem;">
          <a href="/" style="font-weight: 800; font-size: 1.35rem; color: #2563eb; text-decoration: none;">SmartCalcLab</a>
          <nav style="display: flex; gap: 1.25rem; font-size: 0.875rem; flex-wrap: wrap;">
            <a href="/salary" style="color: #475569; text-decoration: none; font-weight: 500;">Salary</a>
            <a href="/loan" style="color: #475569; text-decoration: none; font-weight: 500;">Mortgage & Loan</a>
            <a href="/autoloan" style="color: #475569; text-decoration: none; font-weight: 500;">Auto Loan</a>
            <a href="/currency" style="color: #475569; text-decoration: none; font-weight: 500;">Currency</a>
            <a href="/bmi" style="color: #475569; text-decoration: none; font-weight: 500;">BMI</a>
            <a href="/compound" style="color: #475569; text-decoration: none; font-weight: 500;">Compound</a>
            <a href="/percentage" style="color: #475569; text-decoration: none; font-weight: 500;">Percentage</a>
            <a href="/guides" style="color: #2563eb; text-decoration: none; font-weight: 700;">Guides</a>
          </nav>
        </div>
      </header>

      <main style="max-width: 900px; margin: 2rem auto; padding: 0 1rem; font-family: system-ui, sans-serif; line-height: 1.7; color: #1e293b;">
        <nav aria-label="Breadcrumb" style="font-size: 0.8125rem; color: #64748b; margin-bottom: 1.5rem;">
          <a href="/" style="color: #2563eb; text-decoration: none;">Home</a> &gt; 
          <a href="/guides" style="color: #2563eb; text-decoration: none;">Guides</a> &gt; 
          <strong>${guide.title}</strong>
        </nav>

        <header style="background: #ffffff; border: 1px solid #e2e8f0; border-radius: 1.25rem; padding: 2rem; margin-bottom: 2rem; box-shadow: 0 1px 3px rgba(0,0,0,0.05);">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem; font-size: 0.8125rem;">
            <span style="font-weight: 700; color: #2563eb; background: #eff6ff; padding: 0.25rem 0.75rem; border-radius: 9999px;">${guide.category}</span>
            <span style="color: #64748b;">${guide.readTime} • Updated ${guide.publishedDate}</span>
          </div>

          <h1 style="font-size: 2.15rem; font-weight: 800; color: #0f172a; margin-bottom: 0.75rem; line-height: 1.25;">
            ${guide.title}
          </h1>
          <p style="font-size: 1.1rem; color: #475569; margin-bottom: 1.5rem; line-height: 1.6;">
            ${guide.subtitle}
          </p>

          <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 0.75rem; padding: 0.875rem 1.25rem; font-size: 0.8125rem; color: #475569; display: flex; justify-content: space-between; flex-wrap: wrap; gap: 0.5rem;">
            <span><strong>Editorial Byline:</strong> ${guide.author}</span>
            <span>Public sources cited: <strong>${guide.reviewedBy}</strong></span>
          </div>
        </header>

        <!-- High-Impact Interactive Calculator Callout (Internal Link Booster) -->
        <div style="background: linear-gradient(135deg, #2563eb, #4338ca); color: #ffffff; border-radius: 1rem; padding: 1.5rem 2rem; margin-bottom: 2.5rem; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1rem; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1);">
          <div>
            <div style="font-size: 0.75rem; font-weight: 700; text-transform: uppercase; color: #bfdbfe; margin-bottom: 0.25rem;">Interactive Tool Available</div>
            <h2 style="font-size: 1.15rem; font-weight: 700; margin: 0; color: #ffffff;">Calculate your exact numbers with our free ${guide.toolName}</h2>
          </div>
          <a href="${guide.toolPath}" style="background: #ffffff; color: #1e40af; font-weight: 700; font-size: 0.875rem; padding: 0.65rem 1.25rem; border-radius: 0.75rem; text-decoration: none; box-shadow: 0 1px 2px rgba(0,0,0,0.05);">
            Open Free Calculator &rarr;
          </a>
        </div>

        <!-- Article Body Content -->
        <article style="background: #ffffff; border: 1px solid #e2e8f0; border-radius: 1.25rem; padding: 2.5rem; margin-bottom: 2.5rem; box-shadow: 0 1px 3px rgba(0,0,0,0.05);">
          ${sectionsHtml}
          ${guideNoteHtml}
          ${faqsHtml}
        </article>

        <!-- Return to Guides -->
        <div style="text-align: center; margin-bottom: 3rem;">
          <a href="/guides" style="display: inline-block; padding: 0.75rem 1.5rem; border: 1px solid #cbd5e1; border-radius: 0.75rem; color: #475569; font-weight: 600; text-decoration: none; font-size: 0.875rem;">
            &larr; Back to All Educational Guides
          </a>
        </div>
      </main>

      <footer class="bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 py-8 px-6 text-sm text-slate-500">
        <div style="max-width: 1200px; margin: 0 auto; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1.5rem;">
          <div>
            <strong style="color: #0f172a;">SmartCalcLab</strong> — 100% Free Financial, Health & Daily Multi-Calculators.
            <p style="font-size: 0.75rem; margin-top: 0.35rem;">© 2026 SmartCalcLab. Calculations run in your browser and your inputs are not sent to our servers. Ads may use cookies.</p>
          </div>
          <div style="display: flex; gap: 1.25rem; font-size: 0.8125rem;">
            <a href="/guides" style="color: #2563eb; text-decoration: none; font-weight: 600;">Guides</a>
            <a href="/privacy" style="color: #64748b; text-decoration: none;">Privacy Policy</a>
            <a href="/terms" style="color: #64748b; text-decoration: none;">Terms of Service</a>
            <a href="/about" style="color: #64748b; text-decoration: none;">About Us</a>
            <a href="/contact" style="color: #64748b; text-decoration: none;">Contact</a>
            <a href="/disclaimer" style="color: #64748b; text-decoration: none;">Disclaimer</a>
          </div>
        </div>
      </footer>
  `

  html = replaceRoot(html, guideHtml)

  const guideDir = path.resolve(distDir, 'guides', guide.slug)
  if (!fs.existsSync(guideDir)) {
    fs.mkdirSync(guideDir, { recursive: true })
  }
  fs.writeFileSync(path.resolve(guideDir, 'index.html'), html, 'utf-8')
  fs.writeFileSync(path.resolve(distDir, 'guides', `${guide.slug}.html`), html, 'utf-8')
  console.log(`[prerender] Rendered Guide: /guides/${guide.slug}`)
}

// 5. Pre-render Multilingual Search Landing Pages (?lang=es, ?lang=ar, ?lang=pt)
const MULTILINGUAL_PAGES = [
  {
    toolKey: 'loan',
    lang: 'es',
    dir: 'ltr',
    canonical: 'https://smartcalclab.com/es/loan',
    title: 'Calculadora de Préstamos y Cuotas | SmartCalcLab Español',
    metaDesc: 'Calcula la cuota mensual, intereses totales y tabla de amortización de tu préstamo o hipoteca. Simulador gratis y sin registro.',
    name: 'Calculadora de Préstamos e Hipotecas Online',
    subtitle: 'Simula préstamos personales, hipotecas y créditos bancarios con cuota mensual exacta en España y Latinoamérica.',
    badge: 'Alta Rentabilidad Financiera',
    shortDesc: 'Calcula tu cuota mensual, intereses acumulados y cuadro de amortización completo.',
    introParagraphs: [
      'Conocer la cuota mensual antes de firmar una hipoteca o un préstamo personal evita aceptar condiciones que asfixian tu presupuesto. La mayoría de los bancos en España y Latinoamérica utilizan el sistema francés de amortización: pagas una cuota fija cada mes, pero la proporción interna entre intereses y capital cambia por completo a lo largo del préstamo.',
      'Esta calculadora gratuita de préstamos e hipotecas calcula al instante la cuota mensual, el total de intereses que cobrará el banco y el calendario de amortización completo, permitiéndote comparar plazos, tipos de interés (TIN y TAE) y el ahorro real de hacer amortizaciones anticipadas.'
    ],
    howItWorksTitle: 'Cómo Calcular la Cuota de tu Préstamo Paso a Paso',
    howItWorksSteps: [
      { step: '1. Introduce el Capital Solicitado', desc: 'Indica el importe neto que vas a pedir prestado tras restar la entrada o ahorro aportado (en viviendas suele recomendarse aportar al menos un 20% de entrada más gastos).' },
      { step: '2. Indica el Tipo de Interés Anual (TIN / TAE)', desc: 'Introduce el Tipo de Interés Nominal anual para calcular la cuota pura. Si comparas dos bancos, revisa siempre la TAE para incluir comisiones de apertura y seguros.' },
      { step: '3. Elige el Plazo en Años o Meses', desc: 'Alargar el plazo baja la cuota mensual pero dispara los intereses acumulados. Prueba plazos de 15, 20, 25 y 30 años para encontrar el equilibrio.' }
    ],
    formulaTitle: 'Fórmula de Amortización Francesa',
    formulaMath: 'Cuota = [C × i × (1 + i)^n] / [(1 + i)^n - 1]',
    formulaExplanation: 'Donde C es el Capital prestado, i es el tipo de interés mensual (TIN anual ÷ 12 ÷ 100) y n es el número total de cuotas mensuales (Años × 12). En el mes 1, los intereses son C × i y el resto de la cuota amortiza capital.',
    exampleTitle: 'Ejemplo Completo: Hipoteca de 150.000 € al 3,25% a 25 años',
    exampleText: 'Para un préstamo hipotecario de 150.000 € al 3,25% TIN fijo a 25 años (300 cuotas), el tipo mensual es 0,27083% y la cuota mensual exacta es de 730,97 €. En el primer mes pagas 406,25 € de intereses y solo 324,72 € de capital. Al cabo de 25 años habrás devuelto 219.292 €, de los cuales 69.292 € son intereses.',
    extraHtml: `
      <section style="background: #ffffff; border: 1px solid #e2e8f0; border-radius: 1rem; padding: 2rem; margin-bottom: 2rem; box-shadow: 0 1px 3px rgba(0,0,0,0.05);">
        <div style="font-size: 0.8125rem; color: #475569; background: #f8fafc; padding: 0.75rem 1rem; border-radius: 0.5rem; margin-bottom: 1.5rem; border: 1px solid #e2e8f0;">
          Por <a href="/about" style="color: #2563eb; font-weight: 700; text-decoration: none;">Merazul Khan</a> · Fundador y desarrollador de SmartCalcLab · Datos verificados con la fórmula de amortización francesa
        </div>

        <h2 style="font-size: 1.45rem; font-weight: 700; color: #0f172a; margin-bottom: 0.75rem;">Cuadro de amortización real: cómo evoluciona tu deuda mes a mes</h2>
        <p style="font-size: 0.95rem; color: #334155; line-height: 1.7; margin-bottom: 1rem;">
          Con el sistema francés, aunque la cuota mensual de <strong>730,97 €</strong> no varía en una hipoteca fija, en los primeros años la mayor parte del pago se destina a intereses porque el saldo pendiente es muy alto. Observa cómo cambia la distribución en un préstamo de 150.000 € al 3,25% a 25 años:
        </p>
        <div style="overflow-x: auto; margin-bottom: 1.75rem; border: 1px solid #e2e8f0; border-radius: 0.75rem;">
          <table style="width: 100%; border-collapse: collapse; text-align: left; font-size: 0.875rem;">
            <thead>
              <tr style="background: #f8fafc; border-bottom: 1px solid #e2e8f0;">
                <th style="padding: 0.75rem 1rem;">Cuota / Mes</th>
                <th style="padding: 0.75rem 1rem;">Cuota Fija</th>
                <th style="padding: 0.75rem 1rem;">Intereses Pagados</th>
                <th style="padding: 0.75rem 1rem;">Capital Amortizado</th>
                <th style="padding: 0.75rem 1rem;">Capital Pendiente</th>
              </tr>
            </thead>
            <tbody>
              <tr style="border-bottom: 1px solid #f1f5f9;"><td style="padding: 0.7rem 1rem;">Mes 1</td><td style="padding: 0.7rem 1rem;">730,97 €</td><td style="padding: 0.7rem 1rem;">406,25 €</td><td style="padding: 0.7rem 1rem;">324,72 €</td><td style="padding: 0.7rem 1rem;">149.675 €</td></tr>
              <tr style="border-bottom: 1px solid #f1f5f9;"><td style="padding: 0.7rem 1rem;">Año 1 (Mes 12)</td><td style="padding: 0.7rem 1rem;">730,97 €</td><td style="padding: 0.7rem 1rem;">396,44 €</td><td style="padding: 0.7rem 1rem;">334,53 €</td><td style="padding: 0.7rem 1rem;">146.045 €</td></tr>
              <tr style="border-bottom: 1px solid #f1f5f9;"><td style="padding: 0.7rem 1rem;">Año 5 (Mes 60)</td><td style="padding: 0.7rem 1rem;">730,97 €</td><td style="padding: 0.7rem 1rem;">350,07 €</td><td style="padding: 0.7rem 1rem;">380,91 €</td><td style="padding: 0.7rem 1rem;">128.875 €</td></tr>
              <tr style="border-bottom: 1px solid #f1f5f9;"><td style="padding: 0.7rem 1rem;">Año 10 (Mes 120)</td><td style="padding: 0.7rem 1rem;">730,97 €</td><td style="padding: 0.7rem 1rem;">282,96 €</td><td style="padding: 0.7rem 1rem;">448,02 €</td><td style="padding: 0.7rem 1rem;">104.028 €</td></tr>
              <tr style="border-bottom: 1px solid #f1f5f9;"><td style="padding: 0.7rem 1rem;">Año 15 (Mes 180)</td><td style="padding: 0.7rem 1rem;">730,97 €</td><td style="padding: 0.7rem 1rem;">204,02 €</td><td style="padding: 0.7rem 1rem;">526,95 €</td><td style="padding: 0.7rem 1rem;">74.804 €</td></tr>
              <tr style="border-bottom: 1px solid #f1f5f9;"><td style="padding: 0.7rem 1rem;">Año 20 (Mes 240)</td><td style="padding: 0.7rem 1rem;">730,97 €</td><td style="padding: 0.7rem 1rem;">111,18 €</td><td style="padding: 0.7rem 1rem;">619,80 €</td><td style="padding: 0.7rem 1rem;">40.430 €</td></tr>
              <tr><td style="padding: 0.7rem 1rem;">Año 25 (Mes 300)</td><td style="padding: 0.7rem 1rem;">730,97 €</td><td style="padding: 0.7rem 1rem;">1,97 €</td><td style="padding: 0.7rem 1rem;">729,00 €</td><td style="padding: 0.7rem 1rem;">0,00 €</td></tr>
            </tbody>
          </table>
        </div>

        <h2 style="font-size: 1.45rem; font-weight: 700; color: #0f172a; margin-bottom: 0.75rem;">Comparativa de plazos: 15, 20, 25 y 30 años para 150.000 € al 3,25%</h2>
        <p style="font-size: 0.95rem; color: #334155; line-height: 1.7; margin-bottom: 1rem;">
          Muchas personas solo miran si la cuota mensual cabe en su sueldo. Sin embargo, pasar de 15 a 30 años para bajar la cuota 401 €/mes hace que pagues más del doble en intereses totales:
        </p>
        <div style="overflow-x: auto; margin-bottom: 1.75rem; border: 1px solid #e2e8f0; border-radius: 0.75rem;">
          <table style="width: 100%; border-collapse: collapse; text-align: left; font-size: 0.875rem;">
            <thead>
              <tr style="background: #f8fafc; border-bottom: 1px solid #e2e8f0;">
                <th style="padding: 0.75rem 1rem;">Plazo</th>
                <th style="padding: 0.75rem 1rem;">Cuota Mensual</th>
                <th style="padding: 0.75rem 1rem;">Total Intereses</th>
                <th style="padding: 0.75rem 1rem;">Total Devuelto</th>
              </tr>
            </thead>
            <tbody>
              <tr style="border-bottom: 1px solid #f1f5f9;"><td style="padding: 0.7rem 1rem;">15 años (180 meses)</td><td style="padding: 0.7rem 1rem;">1.054,00 €</td><td style="padding: 0.7rem 1rem;">39.721 €</td><td style="padding: 0.7rem 1rem;">189.721 €</td></tr>
              <tr style="border-bottom: 1px solid #f1f5f9;"><td style="padding: 0.7rem 1rem;">20 años (240 meses)</td><td style="padding: 0.7rem 1rem;">850,79 €</td><td style="padding: 0.7rem 1rem;">54.190 €</td><td style="padding: 0.7rem 1rem;">204.190 €</td></tr>
              <tr style="border-bottom: 1px solid #f1f5f9;"><td style="padding: 0.7rem 1rem;">25 años (300 meses)</td><td style="padding: 0.7rem 1rem;">730,97 €</td><td style="padding: 0.7rem 1rem;">69.292 €</td><td style="padding: 0.7rem 1rem;">219.292 €</td></tr>
              <tr><td style="padding: 0.7rem 1rem;">30 años (360 meses)</td><td style="padding: 0.7rem 1rem;">652,81 €</td><td style="padding: 0.7rem 1rem;">85.011 €</td><td style="padding: 0.7rem 1rem;">235.011 €</td></tr>
            </tbody>
          </table>
        </div>

        <h2 style="font-size: 1.45rem; font-weight: 700; color: #0f172a; margin-bottom: 0.75rem;">Impacto del tipo de interés: 2,50% frente a 4,50%</h2>
        <p style="font-size: 0.95rem; color: #334155; line-height: 1.7; margin-bottom: 1rem;">
          En la misma hipoteca de 150.000 € a 25 años, conseguir un <strong>2,50% TIN</strong> deja la cuota en <strong>672,93 €</strong> (51.878 € de intereses), mientras que subir al <strong>4,50% TIN</strong> eleva la cuota a <strong>833,75 €</strong> y dispara los intereses hasta <strong>100.125 €</strong>. Negociar unas décimas con tres entidades distintas antes de firmar supone decenas de miles de euros de ahorro.
        </p>

        <h2 style="font-size: 1.45rem; font-weight: 700; color: #0f172a; margin-bottom: 0.75rem;">Errores frecuentes al calcular préstamos e hipotecas</h2>
        <ul style="font-size: 0.95rem; color: #334155; line-height: 1.7; padding-left: 1.25rem; margin-bottom: 1.5rem;">
          <li><strong>Mirar solo el TIN y olvidar la TAE:</strong> Una hipoteca al 2,90% TIN vinculada a seguros caros de hogar y vida puede tener una TAE superior a otra al 3,30% sin comisiones ni productos combinados.</li>
          <li><strong>No sumar impuestos ni gastos de compraventa:</strong> ITP o IVA, notaría, registro y tasación suelen exigir entre un 8% y un 12% adicional de ahorros aparte de la entrada.</li>
          <li><strong>Amortizar cuota cuando no necesitas liquidez:</strong> Si puedes afrontar tu cuota actual con holgura, amortizar anticipadamente reduciendo plazo ahorra muchos más intereses que reducir cuota.</li>
        </ul>

        <p style="font-size: 0.85rem; color: #64748b;">
          ¿Dudas o correcciones en el cálculo? Escríbenos a <a href="mailto:contact@smartcalclab.com" style="color: #2563eb;">contact@smartcalclab.com</a>. También puedes probar nuestra <a href="/es/compound" style="color: #2563eb;">Calculadora de Interés Compuesto</a> o la <a href="/es/autoloan" style="color: #2563eb;">Calculadora de Préstamo de Coche</a>.
        </p>
      </section>
    `,
    faqsTitle: 'Preguntas Frecuentes sobre Préstamos e Hipotecas',
    faqs: [
      { q: '¿Qué diferencia hay entre TIN y TAE?', a: 'El TIN (Tipo de Interés Nominal) es el porcentaje puro que cobra el banco por prestar el dinero y es el dato usado para calcular tu cuota mensual. La TAE (Tasa Anual Equivalente) incorpora además comisiones de apertura, mantenimiento y el coste de productos vinculados obligatorios, permitiendo comparar ofertas bancarias en igualdad de condiciones.' },
      { q: '¿Qué es el sistema francés de amortización?', a: 'Es el método más utilizado en España y Latinoamérica. Mantiene una cuota total constante cada mes (si el interés es fijo), pero al inicio pagas principalmente intereses sobre el capital pendiente; conforme baja la deuda, sube la parte de cuota que amortiza capital.' },
      { q: '¿Conviene amortizar cuota o amortizar plazo?', a: 'Desde el punto de vista financiero, amortizar plazo ahorra muchos más intereses porque recortas meses enteros de deuda. Amortizar cuota solo conviene si necesitas aliviar tu presupuesto mensual o reducir el riesgo ante una posible subida de tipos.' },
      { q: '¿Qué porcentaje de mis ingresos debería destinar a la cuota del préstamo?', a: 'La regla prudente utilizada por los departamentos de riesgo bancario fija un máximo del 30% al 35% de tus ingresos netos mensuales sumando todas tus cuotas de financiación (hipoteca, coche y préstamos personales).' },
      { q: '¿Esta calculadora sirve para préstamos personales en México, Colombia o Argentina?', a: 'Sí. La matemática de amortización de cuota fija es idéntica en cualquier divisa (euros, pesos o dólares). Ten en cuenta únicamente que en algunos países se añade IVA sobre los intereses o seguros obligatorios aparte de la cuota base.' }
    ],
    tips: [
      'Los expertos recomiendan que la cuota de tu hipoteca o préstamo no supere el 30%-35% de tus ingresos netos mensuales.',
      'Revisa si tu banco aplica comisiones por amortización anticipada parcial o total.'
    ]
  },
  {
    toolKey: 'compound',
    lang: 'es',
    dir: 'ltr',
    canonical: 'https://smartcalclab.com/es/compound',
    title: 'Calculadora de Interés Compuesto | SmartCalcLab Español',
    metaDesc: 'Calcula tu interés compuesto con aportes mensuales. Simulador gratis sin registro con gráfico, fórmula y tabla año por año.',
    name: 'Calculadora de Interés Compuesto Online Gratis',
    subtitle: 'Descubre el poder del interés compuesto con aportaciones mensuales y rentabilidad anual.',
    badge: 'Crecimiento Patrimonial',
    shortDesc: 'Proyecta el crecimiento de tus ahorros e inversiones a largo plazo gracias al interés compuesto.',
    introParagraphs: [
      'El interés compuesto consiste en reinvertir los rendimientos que genera tu capital para que esos beneficios también produzcan nuevos intereses en los periodos siguientes. Al principio el avance parece lento, pero a partir de los 10 a 15 años la curva se vuelve exponencial y los intereses generados terminan superando con creces tus aportaciones de bolsillo.',
      'Con este simulador de interés compuesto puedes calcular el valor futuro de tus ahorros o inversiones en fondos indexados, depósitos o planes de retiro combinando capital inicial, aportación mensual, tasa anual estimada y horizonte temporal con tabla año por año.'
    ],
    howItWorksTitle: 'Cómo Configurar tu Simulación de Interés Compuesto',
    howItWorksSteps: [
      { step: '1. Capital Inicial', desc: 'El importe de partida que ya tienes ahorrado o invertido hoy (puede ser 0 € si empiezas desde cero).' },
      { step: '2. Aportación Periódica Mensual', desc: 'La cantidad fija que planeas aportar cada mes de forma automática para aprovechar el promediado del coste.' },
      { step: '3. Rentabilidad Anual y Horizonte', desc: 'Introduce el rendimiento anual esperado (por ejemplo, entre 6% y 8% histórico nominal en renta variable global diversificada) y los años de inversión.' }
    ],
    formulaTitle: 'Ecuación del Interés Compuesto con Aportaciones',
    formulaMath: 'VF = C × (1 + r/n)^(nt) + PMT × [((1 + r/n)^(nt) - 1) / (r/n)]',
    formulaExplanation: 'Donde C es el capital inicial, r es la rentabilidad anual en decimal, n es el número de capitalizaciones al año (12 si es mensual), t son los años totales y PMT la aportación periódica al final de cada mes.',
    exampleTitle: 'Ejemplo Real: 3.000 € iniciales + 250 €/mes al 8% anual',
    exampleText: 'Si empiezas con 3.000 € y aportas 250 € cada mes al 8% anual capitalizado mensualmente durante 25 años, habrás puesto de tu bolsillo 78.000 € y terminarás con 259.777 €. ¡Los intereses compuestos generan 181.777 €, más del doble de todo lo que ahorraste!',
    extraHtml: `
      <section style="background: #ffffff; border: 1px solid #e2e8f0; border-radius: 1rem; padding: 2rem; margin-bottom: 2rem; box-shadow: 0 1px 3px rgba(0,0,0,0.05);">
        <div style="font-size: 0.8125rem; color: #475569; background: #f8fafc; padding: 0.75rem 1rem; border-radius: 0.5rem; margin-bottom: 1.5rem; border: 1px solid #e2e8f0;">
          Por <a href="/about" style="color: #2563eb; font-weight: 700; text-decoration: none;">Merazul Khan</a> · Fundador y desarrollador de SmartCalcLab · Cálculos verificados con capitalización mensual
        </div>

        <h2 style="font-size: 1.45rem; font-weight: 700; color: #0f172a; margin-bottom: 0.75rem;">Ejemplos rápidos: 10.000 al 8 % durante 10 años (simple vs. compuesto)</h2>
        <p style="font-size: 0.95rem; color: #334155; line-height: 1.7; margin-bottom: 1rem;">
          Con <strong>10.000</strong> al <strong>8 % anual</strong> durante <strong>10 años</strong>: el interés simple suma <strong>18.000</strong>; compuesto anual llega a <strong>21.589,25</strong>; y compuesto mensual alcanza <strong>22.196,40</strong>. Si además añades <strong>200 al mes</strong> (34.000 aportados en total), el capital final compuesto mensual sube a <strong>58.785,61</strong> (24.785,61 de intereses ganados).
        </p>

        <h2 style="font-size: 1.45rem; font-weight: 700; color: #0f172a; margin-bottom: 0.75rem;">Tabla de crecimiento año por año (3.000 € + 250 €/mes al 8% anual)</h2>
        <p style="font-size: 0.95rem; color: #334155; line-height: 1.7; margin-bottom: 1rem;">
          Esta tabla muestra por qué el tiempo es el factor más determinante en el interés compuesto. Durante los primeros 5 años tus aportaciones representan el 79% del saldo; a los 30 años, el 77% del patrimonio final proviene únicamente de los intereses acumulados:
        </p>
        <div style="overflow-x: auto; margin-bottom: 1.75rem; border: 1px solid #e2e8f0; border-radius: 0.75rem;">
          <table style="width: 100%; border-collapse: collapse; text-align: left; font-size: 0.875rem;">
            <thead>
              <tr style="background: #f8fafc; border-bottom: 1px solid #e2e8f0;">
                <th style="padding: 0.75rem 1rem;">Horizonte</th>
                <th style="padding: 0.75rem 1rem;">Total Aportado</th>
                <th style="padding: 0.75rem 1rem;">Intereses Generados</th>
                <th style="padding: 0.75rem 1rem;">Capital Total Final</th>
              </tr>
            </thead>
            <tbody>
              <tr style="border-bottom: 1px solid #f1f5f9;"><td style="padding: 0.7rem 1rem;">5 años</td><td style="padding: 0.7rem 1rem;">18.000 €</td><td style="padding: 0.7rem 1rem;">4.839 €</td><td style="padding: 0.7rem 1rem;">22.839 €</td></tr>
              <tr style="border-bottom: 1px solid #f1f5f9;"><td style="padding: 0.7rem 1rem;">10 años</td><td style="padding: 0.7rem 1rem;">33.000 €</td><td style="padding: 0.7rem 1rem;">19.395 €</td><td style="padding: 0.7rem 1rem;">52.395 €</td></tr>
              <tr style="border-bottom: 1px solid #f1f5f9;"><td style="padding: 0.7rem 1rem;">15 años</td><td style="padding: 0.7rem 1rem;">48.000 €</td><td style="padding: 0.7rem 1rem;">48.430 €</td><td style="padding: 0.7rem 1rem;">96.430 €</td></tr>
              <tr style="border-bottom: 1px solid #f1f5f9;"><td style="padding: 0.7rem 1rem;">20 años</td><td style="padding: 0.7rem 1rem;">63.000 €</td><td style="padding: 0.7rem 1rem;">99.036 €</td><td style="padding: 0.7rem 1rem;">162.036 €</td></tr>
              <tr style="border-bottom: 1px solid #f1f5f9;"><td style="padding: 0.7rem 1rem;">25 años</td><td style="padding: 0.7rem 1rem;">78.000 €</td><td style="padding: 0.7rem 1rem;">181.777 €</td><td style="padding: 0.7rem 1rem;">259.777 €</td></tr>
              <tr><td style="padding: 0.7rem 1rem;">30 años</td><td style="padding: 0.7rem 1rem;">93.000 €</td><td style="padding: 0.7rem 1rem;">312.397 €</td><td style="padding: 0.7rem 1rem;">405.397 €</td></tr>
            </tbody>
          </table>
        </div>

        <h2 style="font-size: 1.45rem; font-weight: 700; color: #0f172a; margin-bottom: 0.75rem;">Cómo afecta la rentabilidad anual (5%, 7%, 8% y 10%) a 25 años</h2>
        <p style="font-size: 0.95rem; color: #334155; line-height: 1.7; margin-bottom: 1rem;">
          Manteniendo los mismos 3.000 € iniciales y 250 €/mes durante 25 años (78.000 € aportados), una diferencia de pocos puntos porcentuales cambia radicalmente el resultado por culpa de la capitalización compuesta:
        </p>
        <div style="overflow-x: auto; margin-bottom: 1.75rem; border: 1px solid #e2e8f0; border-radius: 0.75rem;">
          <table style="width: 100%; border-collapse: collapse; text-align: left; font-size: 0.875rem;">
            <thead>
              <tr style="background: #f8fafc; border-bottom: 1px solid #e2e8f0;">
                <th style="padding: 0.75rem 1rem;">Rentabilidad Anual</th>
                <th style="padding: 0.75rem 1rem;">Intereses Generados</th>
                <th style="padding: 0.75rem 1rem;">Capital Final</th>
              </tr>
            </thead>
            <tbody>
              <tr style="border-bottom: 1px solid #f1f5f9;"><td style="padding: 0.7rem 1rem;">5% anual</td><td style="padding: 0.7rem 1rem;">81.321 €</td><td style="padding: 0.7rem 1rem;">159.321 €</td></tr>
              <tr style="border-bottom: 1px solid #f1f5f9;"><td style="padding: 0.7rem 1rem;">7% anual</td><td style="padding: 0.7rem 1rem;">141.694 €</td><td style="padding: 0.7rem 1rem;">219.694 €</td></tr>
              <tr style="border-bottom: 1px solid #f1f5f9;"><td style="padding: 0.7rem 1rem;">8% anual</td><td style="padding: 0.7rem 1rem;">181.777 €</td><td style="padding: 0.7rem 1rem;">259.777 €</td></tr>
              <tr><td style="padding: 0.7rem 1rem;">10% anual</td><td style="padding: 0.7rem 1rem;">289.879 €</td><td style="padding: 0.7rem 1rem;">367.879 €</td></tr>
            </tbody>
          </table>
        </div>

        <h2 style="font-size: 1.45rem; font-weight: 700; color: #0f172a; margin-bottom: 0.75rem;">Comisiones bancarias e inflación: los dos frenos del interés compuesto</h2>
        <p style="font-size: 0.95rem; color: #334155; line-height: 1.7; margin-bottom: 1rem;">
          Al simular inversiones en fondos indexados o planes de pensiones, ten en cuenta dos detalles clave: primero, las <strong>comisiones de gestión (TER)</strong> actúan como un interés compuesto negativo (pagar un 1,5% de comisión anual frente a un 0,20% en fondos indexados puede restarte decenas de miles de euros a 25 años). Segundo, la <strong>inflación</strong> reduce el poder adquisitivo futuro: si esperas un 8% nominal y una inflación media del 2,5%, calcula tu simulación con una rentabilidad real aproximada del <strong>5,5%</strong> para saber cuánto valdrá ese dinero en euros de hoy.
        </p>

        <p style="font-size: 0.85rem; color: #64748b;">
          Contacto para sugerencias o correcciones: <a href="mailto:contact@smartcalclab.com" style="color: #2563eb;">contact@smartcalclab.com</a>. Explora también nuestra <a href="/es/calculadora-fondos-indexados" style="color: #2563eb; font-weight: 700;">Calculadora de Fondos Indexados (TER + Inflación)</a>, la <a href="/es/loan" style="color: #2563eb;">Calculadora de Préstamos e Hipotecas</a> y la <a href="/es/salary" style="color: #2563eb;">Calculadora de Sueldo Neto</a>.
        </p>
      </section>
    `,
    faqsTitle: 'Preguntas Frecuentes sobre Interés Compuesto',
    faqs: [
      { q: '¿Qué es la Regla del 72?', a: 'Divide 72 entre la rentabilidad anual esperada para estimar cuántos años tardará tu dinero en duplicarse. Al 8% anual se duplica en unos 9 años (72 ÷ 8 = 9); al 6% anual tarda aproximadamente 12 años.' },
      { q: '¿Es mejor aportar mensual o anualmente?', a: 'Aportar cada mes pone tu dinero a trabajar antes y te ayuda a mantener el hábito automático, además de promediar el precio de compra cuando los mercados suben y bajan.' },
      { q: '¿Qué rentabilidad usar para simular fondos indexados?', a: 'Los índices globales de renta variable como el MSCI World han promediado históricamente entre un 7% y un 9% anual nominal a muy largo plazo, aunque con fuertes caídas temporales. Para estimar poder adquisitivo real tras inflación, conviene probar escenarios conservadores del 5% al 6%.' },
      { q: '¿Cómo influyen los impuestos en el interés compuesto?', a: 'En productos donde tributas cada año por los intereses (como depósitos o cuentas remuneradas), pagas impuestos sobre cada cobro y reinviertes menos. En fondos de acumulación traspasables o vehículos con diferimiento fiscal, todo el capital bruto sigue componiendo hasta el momento del reembolso.' },
      { q: '¿Cuál es la diferencia entre interés simple e interés compuesto?', a: 'El interés simple se calcula siempre sobre el capital inicial aportado. El interés compuesto suma los beneficios de cada periodo al capital acumulado, generando intereses sobre los propios intereses anteriores.' }
    ],
    tips: [
      'Cuanto antes empieces a invertir, mayor será el efecto multiplicador del interés compuesto sobre tus ahorros.',
      'Reinvertir todos los dividendos acelera el crecimiento exponencial de tu cartera.'
    ]
  },
  {
    toolKey: 'loan',
    lang: 'ar',
    dir: 'rtl',
    canonical: 'https://smartcalclab.com/ar/loan',
    title: 'حاسبة القروض والتمويل العقاري والشخصي | SmartCalcLab',
    metaDesc: 'حاسبة قروض مجانية لحساب القسط الشهري للتمويل الشخصي والعقاري مع جدول السداد والفوائد البنكية بدقة متناهية.',
    name: 'حاسبة القروض والتمويل العقاري',
    subtitle: 'احسب قسطك الشهري بدقة وإجمالي الأرباح وجدول الاستهلاك للتمويل الشخصي والسكني.',
    badge: 'دقة مصرفية عالية',
    shortDesc: 'حساب القسط الشهري وجدول سداد القرض والفوائد البنكية.',
    introParagraphs: [
      'تعتبر حاسبة القروض والتمويل العقاري أداة مصرفية أساسية لمعرفة القسط الشهري وإجمالي الفوائد قبل التوقيع على أي التزام مالي مع البنك.',
      'تعتمد الحاسبة معادلة الاستهلاك التناقصي المعتمدة في كافة البنوك لحساب حصة الفائدة ورأس المال لكل قسط شهري.'
    ],
    howItWorksTitle: 'كيفية حساب القسط الشهري',
    howItWorksSteps: [
      { step: '1. أدخل مبلغ التمويل', desc: 'إجمالي المبلغ الذي ترغب في اقتراضه من البنك.' },
      { step: '2. نسبة الفائدة السنوية', desc: 'النسبة المئوية المحددة من البنك سنوياً.' },
      { step: '3. مدة التمويل بالسنين', desc: 'عدد سنوات السداد المتبقية للقرض.' }
    ],
    formulaTitle: 'معادلة القسط الشهري',
    formulaMath: 'القسط = [المبلغ × الفائدة × (1 + الفائدة)^الشهور] / [(1 + الفائدة)^الشهور - 1]',
    formulaExplanation: 'حساب رياضي بنكي دقيق يضمن لك معرفة صافي الاستقطاع الشهري من الراتب.',
    exampleTitle: 'مثال واقعي',
    exampleText: 'لقرض شخصي بقيمة 100,000 ريال بفائدة 4% لمدة 5 سنوات (60 شهراً)، يكون القسط الشهري 1,841.65 ريال وإجمالي الأرباح 10,499 ريال.',
    faqsTitle: 'الأسئلة الشائعة حول القروض',
    faqs: [
      { q: 'ما هو القسط المتناقص والقسط الثابت؟', a: 'القسط الثابت هو دفع مبلغ متساوٍ كل شهر حتى نهاية المدة، بينما تنخفض حصة الفائدة شهرياً وترتفع حصة الأصل المسدد.' }
    ],
    tips: [
      'احرص دائماً على ألا يتجاوز إجمالي الالتزامات الشهرية 33% من صافي راتبك الشهري.'
    ]
  },
  {
    toolKey: 'bmi',
    lang: 'es',
    dir: 'ltr',
    canonical: 'https://smartcalclab.com/es/bmi',
    title: 'Calculadora de IMC (Índice de Masa Corporal kg y cm) | SmartCalcLab',
    metaDesc: 'Calculadora de IMC en kg y cm según la OMS. Calcula tu Índice de Masa Corporal, peso ideal y clasificación nutricional al instante.',
    name: 'Calculadora de IMC (Índice de Masa Corporal)',
    subtitle: 'Calcula tu IMC en kilos y centímetros según los baremos oficiales de la Organización Mundial de la Salud (OMS).',
    badge: 'Estándar OMS',
    shortDesc: 'Calcula tu Índice de Masa Corporal (IMC) en kg y cm y comprueba tu rango de peso saludable.',
    introParagraphs: [
      'El Índice de Masa Corporal (IMC) es la medida internacional estandarizada por la Organización Mundial de la Salud (OMS) para evaluar si una persona adulta tiene un peso adecuado respecto a su estatura.',
      'Permite detectar situaciones de bajo peso, peso normal, sobrepeso u obesidad para prevenir riesgos cardiovasculares y metabólicos.'
    ],
    howItWorksTitle: 'Cómo se Calcula el IMC',
    howItWorksSteps: [
      { step: '1. Selecciona el Sistema Métrico', desc: 'Introduce tu estatura en centímetros y tu peso en kilogramos.' },
      { step: '2. Pulsa Calcular', desc: 'El sistema aplica la fórmula oficial de la OMS en tiempo real.' },
      { step: '3. Revisa tu Rango', desc: 'Comprueba si estás en Normopeso (18.5 - 24.9), Sobrepeso (25 - 29.9) u Obesidad (> 30).' }
    ],
    formulaTitle: 'Fórmula Oficial de la OMS',
    formulaMath: 'IMC = Peso (kg) / [Altura (m)]²',
    formulaExplanation: 'Se divide el peso en kilogramos entre la estatura en metros elevada al cuadrado.',
    exampleTitle: 'Ejemplo de Cálculo',
    exampleText: 'Para una persona que mide 175 cm (1,75 m) y pesa 70 kg: 70 / (1,75 × 1,75) = 22,86 kg/m², situándose en rango de peso normal saludable.',
    faqsTitle: 'Preguntas Frecuentes sobre el IMC',
    faqs: [
      { q: '¿Qué limitaciones tiene el IMC?', a: 'El IMC no distingue entre masa muscular y grasa corporal. Personas deportistas con mucha masa muscular pueden tener un IMC elevado sin tener exceso de grasa.' }
    ],
    tips: [
      'Combina el valor del IMC con la medida del perímetro de cintura para una valoración cardiovascular más completa.'
    ]
  },
  {
    toolKey: 'salary',
    lang: 'es',
    dir: 'ltr',
    canonical: 'https://smartcalclab.com/es/salary',
    title: 'Calculadora de Sueldo Neto a Bruto | SmartCalcLab',
    metaDesc: 'Calculadora de sueldo bruto a neto. Calcula tu salario neto mensual y anual tras IRPF, Seguridad Social y retenciones en España y Latinoamérica.',
    name: 'Calculadora de Sueldo Bruto a Neto',
    subtitle: 'Calcula tu sueldo neto mensual en 12 o 14 pagas tras aplicar retenciones de IRPF y cotizaciones a la Seguridad Social.',
    badge: 'Cálculo Laboral y Nómina',
    shortDesc: 'Calcula tu sueldo neto a partir del bruto anual o mensual.',
    introParagraphs: [
      'Al negociar una oferta de empleo o revisar tu nómina, las empresas indican el salario en términos brutos anuales. Sin embargo, tu dinero disponible real cada mes es el sueldo neto.',
      'Nuestra calculadora laboral te permite estimar el salario neto en 12 o 14 pagas descontando IRPF y Seguridad Social.'
    ],
    howItWorksTitle: 'Cómo Calcular el Sueldo Neto',
    howItWorksSteps: [
      { step: '1. Introduce tu Salario Bruto Anual', desc: 'Indica la retribución total pactada con tu empresa antes de impuestos.' },
      { step: '2. Selecciona Número de Pagas', desc: 'Elige entre 12 pagas (pagas extras prorrateadas) o 14 pagas anuales.' },
      { step: '3. Revisa tu Nómina Estimada', desc: 'Comprueba el desglose entre IRPF, cotizaciones sociales y tu líquido mensual a percibir.' }
    ],
    formulaTitle: 'Fórmula de Cálculo de Nómina',
    formulaMath: 'Sueldo Neto = Sueldo Bruto - Retención IRPF - Cotizaciones Seguridad Social',
    formulaExplanation: 'El sueldo neto es la cantidad líquida que ingresa la empresa en tu cuenta bancaria cada mes.',
    exampleTitle: 'Ejemplo de Salario Bruto de 30.000 €',
    exampleText: 'Para un salario bruto de 30.000 € con un 15% de IRPF (4.500 €) y 6,35% de Seguridad Social (1.905 €), el sueldo neto anual es de 23.595 €, lo que equivale a 1.966,25 € al mes en 12 pagas (o 1.685,36 € en 14 pagas).',
    faqsTitle: 'Preguntas Frecuentes sobre Salarios',
    faqs: [
      { q: '¿Qué es mejor, 12 o 14 pagas?', a: 'La cantidad total anual es exactamente la misma. En 12 pagas cobras una cantidad fija mensual más alta todo el año, mientras que en 14 pagas recibes dos pagas extraordinarias (verano y Navidad).' }
    ],
    tips: [
      'Revisa tu tipo de retención de IRPF al cambiar de trabajo o tener hijos para evitar sorpresas en la Declaración de la Renta.'
    ]
  },
  {
    toolKey: 'salary',
    lang: 'pt',
    dir: 'ltr',
    canonical: 'https://smartcalclab.com/pt/salary',
    title: 'Calculadora de Salário Líquido | SmartCalcLab',
    metaDesc: 'Calculadora de salário líquido a partir do salário bruto. Calcule descontos de INSS, IRRF e seu salário a receber no Brasil e Portugal.',
    name: 'Calculadora de Salário Líquido',
    subtitle: 'Calcule seu salário líquido mensal após descontos oficiais de INSS e Imposto de Renda (IRRF).',
    badge: 'Cálculo Trabalhista Brasil',
    shortDesc: 'Calcule seu salário líquido a partir do salário bruto.',
    introParagraphs: [
      'Ao receber uma proposta de emprego no Brasil ou Portugal, o valor anunciado costuma ser o salário bruto. Contudo, o montante que realmente cai na sua conta bancária é o salário líquido.',
      'Nossa ferramenta aplica os descontos obrigatórios de INSS e tabela progressiva do IRRF para mostrar o valor líquido exato de cada mês.'
    ],
    howItWorksTitle: 'Como Calcular o Salário Líquido',
    howItWorksSteps: [
      { step: '1. Informe o Salário Bruto', desc: 'Digite o valor total do salário registrado em carteira (CLT).' },
      { step: '2. Desconto do INSS', desc: 'A alíquota progressiva do INSS é deduzida de acordo com as faixas salariais.' },
      { step: '3. Desconto do IRRF', desc: 'O Imposto de Renda é calculado sobre o saldo restante após a dedução do INSS.' }
    ],
    formulaTitle: 'Fórmula do Salário Líquido',
    formulaMath: 'Salário Líquido = Salário Bruto - INSS - IRRF - Outros Descontos',
    formulaExplanation: 'O salário líquido é o valor final depositado pelo empregador.',
    exampleTitle: 'Exemplo de Salário de R$ 5.000,00',
    exampleText: 'Com salário bruto de R$ 5.000,00, descontando INSS e IRRF pela tabela progressiva, o salário líquido a receber fica em aproximadamente R$ 4.120,00.',
    faqsTitle: 'Perguntas Frecuentes sobre Salário',
    faqs: [
      { q: 'O que desconta do salário bruto?', a: 'Os descontos legais obrigatórios são a previdência social (INSS) e o imposto de renda retido na fonte (IRRF), além de eventuais benefícios como vale-transporte e plano de saúde.' }
    ],
    tips: [
      'Planeje seus gastos mensais sempre com base no salário líquido e nunca no salário bruto.'
    ]
  }
]


// ---- Language URL helpers (keep in sync with src/lib/routes.ts) ----
const SITE = 'https://smartcalclab.com'
const LANGS = ['en', 'es', 'pt', 'fr', 'de', 'ar', 'hi']
const NON_EN = LANGS.filter((l) => l !== 'en')
const TOOL_KEYS = ['loan', 'autoloan', 'currency', 'bmi', 'percentage', 'compound', 'salary']
const DIRS = { en: 'ltr', es: 'ltr', pt: 'ltr', fr: 'ltr', de: 'ltr', ar: 'rtl', hi: 'ltr' }
const langPath = (l, page) => (l === 'en' ? (page ? `/${page}` : '/') : page ? `/${l}/${page}` : `/${l}`)
const langUrl = (l, page) => SITE + langPath(l, page)
const attr = (str) => String(str).replace(/&/g, '&amp;').replace(/"/g, '&quot;')
const ES_INDEXABLE = ['loan', 'compound']
const isIndexable = (l, page) => l === 'en' || (l === 'es' && (page === '' || ES_INDEXABLE.includes(page)))
const hreflangTags = (page) =>
  [...LANGS.filter((l) => isIndexable(l, page)).map((l) => [l, langUrl(l, page)]), ['x-default', langUrl('en', page)]]
    .map(([l, href]) => `    <link rel="alternate" hreflang="${l}" href="${href}" data-dynamic-hreflang="true" />`)
    .join('\n')

const LABELS = {
  es: { step: 'Paso', formula: 'Fórmula Matemática', example: 'Ejemplo Real', home: 'Inicio', calcs: 'Calculadoras', loading: 'Cargando la calculadora interactiva…', all: 'Todas las calculadoras' },
  pt: { step: 'Passo', formula: 'Fórmula Matemática', example: 'Exemplo Real', home: 'Início', calcs: 'Calculadoras', loading: 'Carregando a calculadora interativa…', all: 'Todas as calculadoras' },
  fr: { step: 'Étape', formula: 'Formule Mathématique', example: 'Exemple Concret', home: 'Accueil', calcs: 'Calculateurs', loading: 'Chargement du calculateur interactif…', all: 'Tous les calculateurs' },
  de: { step: 'Schritt', formula: 'Mathematische Formel', example: 'Praxisbeispiel', home: 'Startseite', calcs: 'Rechner', loading: 'Interaktiver Rechner wird geladen…', all: 'Alle Rechner' },
  ar: { step: 'الخطوة', formula: 'الصيغة الرياضية', example: 'مثال عملي', home: 'الرئيسية', calcs: 'الحاسبات', loading: 'جارٍ تحميل الحاسبة التفاعلية…', all: 'جميع الحاسبات' },
  hi: { step: 'चरण', formula: 'गणितीय सूत्र', example: 'व्यावहारिक उदाहरण', home: 'होम', calcs: 'कैलकुलेटर', loading: 'इंटरैक्टिव कैलकुलेटर लोड हो रहा है…', all: 'सभी कैलकुलेटर' },
}

// Localized crawlable header: real <a href> to /es/loan etc.
const langHeader = (lang) => {
  const t = TRANSLATIONS[lang]
  const links = TOOL_KEYS.filter((k) => isIndexable(lang, k)).map(
    (k) => `<a href="${langPath(lang, k)}" style="color: #475569; text-decoration: none; font-weight: 500;">${t.tools[k].name.split('(')[0].trim()}</a>`
  ).join('\n            ')
  return `<header class="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 py-4 px-6">
        <div style="max-width: 1200px; margin: 0 auto; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1rem;">
          <a href="${langPath(lang, '')}" style="font-weight: 800; font-size: 1.35rem; color: #2563eb; text-decoration: none;">${t.siteName}</a>
          <nav style="display: flex; gap: 1.25rem; font-size: 0.875rem; flex-wrap: wrap;">
            ${links}
            <a href="/guides" style="color: #4f46e5; text-decoration: none; font-weight: 600;">Guides</a>
          </nav>
        </div>
      </header>`
}

// Auto-generate a prerendered page for every (language x tool) not hand-written above,
// straight from src/translations so SPA and static HTML never drift apart.
const handWritten = new Set(MULTILINGUAL_PAGES.map((p) => `${p.lang}/${p.toolKey}`))
const GENERATED_PAGES = []
for (const lang of NON_EN) {
  const t = TRANSLATIONS[lang]
  for (const key of TOOL_KEYS) {
    if (handWritten.has(`${lang}/${key}`)) continue
    const tool = t.tools[key]
    const seo = tool.seo
    GENERATED_PAGES.push({
      toolKey: key,
      lang,
      dir: DIRS[lang],
      canonical: langUrl(lang, key),
      title: `${seo.title} | ${t.siteName}`,
      h1: seo.title,
      metaDesc: seo.metaDesc,
      name: tool.name,
      subtitle: seo.subtitle,
      badge: seo.badge,
      shortDesc: tool.shortDesc,
      introParagraphs: seo.introParagraphs,
      howItWorksTitle: seo.howItWorksTitle,
      howItWorksSteps: seo.howItWorksSteps,
      formulaTitle: seo.formulaTitle,
      formulaMath: seo.formulaMath,
      formulaExplanation: seo.formulaExplanation,
      exampleTitle: seo.exampleTitle,
      exampleText: seo.exampleText,
      faqsTitle: seo.faqsTitle,
      faqs: seo.faqs,
      tips: seo.tips,
    })
  }
}
const ALL_LANG_PAGES = [...MULTILINGUAL_PAGES, ...GENERATED_PAGES]

for (const p of ALL_LANG_PAGES) {
  if (!isIndexable(p.lang, p.toolKey)) continue
  const L = LABELS[p.lang]
  {
    const tr = TRANSLATIONS[p.lang]
    p.title = `${tr.tools[p.toolKey].seo.title} | ${tr.siteName}`
    p.metaDesc = tr.tools[p.toolKey].seo.metaDesc
  }
  let html = template
  html = html.replace(/<html lang=".*?" dir=".*?">/, `<html lang="${p.lang}" dir="${p.dir}">`)
  html = html.replace(/<title>.*?<\/title>/, () => `<title>${attr(p.title)}</title>`)
  html = html.replace(/<meta name="title" content=".*?" \/>/, () => `<meta name="title" content="${attr(p.title)}" />`)
  html = html.replace(/<meta name="description" content=".*?" \/>/, () => `<meta name="description" content="${attr(p.metaDesc)}" />`)
  html = html.replace(/<meta property="og:title" content=".*?" \/>/, () => `<meta property="og:title" content="${attr(p.title)}" />`)
  html = html.replace(/<meta property="og:description" content=".*?" \/>/, () => `<meta property="og:description" content="${attr(p.metaDesc)}" />`)
  html = html.replace(/<meta property="og:url" content=".*?" \/>/, () => `<meta property="og:url" content="${p.canonical}" />`)
  html = html.replace(/<meta property="og:locale" content=".*?" \/>/, () => `<meta property="og:locale" content="${{ en: 'en_US', es: 'es_ES', pt: 'pt_BR', fr: 'fr_FR', de: 'de_DE', ar: 'ar_AR', hi: 'hi_IN' }[p.lang]}" />`)
  html = html.replace(/<meta name="twitter:title" content=".*?" \/>/, () => `<meta name="twitter:title" content="${attr(p.title)}" />`)
  html = html.replace(/<meta name="twitter:description" content=".*?" \/>/, () => `<meta name="twitter:description" content="${attr(p.metaDesc)}" />`)
  html = html.replace(/<meta name="twitter:url" content=".*?" \/>/, () => `<meta name="twitter:url" content="${p.canonical}" />`)
  html = html.replace(/<link rel="canonical" href=".*?" \/>/, `<link rel="canonical" href="${p.canonical}" />`)
  html = html.replace('</head>', `${hreflangTags(p.toolKey)}\n  </head>`)

  const multiContentHtml = `
      ${langHeader(p.lang)}

      <main style="max-width: 1100px; margin: 2rem auto; padding: 0 1rem; font-family: system-ui, -apple-system, sans-serif; line-height: 1.6; color: #1e293b;" dir="${p.dir}">
        <nav aria-label="Breadcrumb" style="font-size: 0.8125rem; color: #64748b; margin-bottom: 1.5rem;">
          <a href="${langPath(p.lang, '')}" style="color: #2563eb; text-decoration: none;">${L.home}</a> &gt; <a href="${langPath(p.lang, '')}" style="color: #2563eb; text-decoration: none;">${L.calcs}</a> &gt; <strong>${p.name}</strong>
        </nav>

        <h1 style="font-size: 2.25rem; font-weight: 800; color: #0f172a; margin-bottom: 0.5rem; line-height: 1.2;">${p.name}</h1>
        <p style="font-size: 1.125rem; color: #475569; margin-bottom: 2rem;">${p.subtitle}</p>

        <section style="background: #ffffff; border: 1px solid #e2e8f0; border-radius: 1rem; padding: 2rem; margin-bottom: 2.5rem; box-shadow: 0 1px 3px rgba(0,0,0,0.05);">
          <div style="display: inline-block; padding: 0.25rem 0.75rem; background: #eff6ff; color: #2563eb; border-radius: 9999px; font-size: 0.75rem; font-weight: 700; text-transform: uppercase; margin-bottom: 0.75rem;">
            ${p.badge}
          </div>
          <h2 style="font-size: 1.25rem; font-weight: 700; color: #0f172a; margin-bottom: 0.5rem;">${p.name}</h2>
          <p style="font-size: 0.9375rem; color: #64748b; margin-bottom: 1.5rem;">${p.shortDesc}</p>
          <div style="padding: 1.5rem; background: #f8fafc; border: 1px dashed #cbd5e1; border-radius: 0.5rem; text-align: center; color: #64748b; font-size: 0.875rem;">
            ${L.loading}
          </div>
        </section>

        <article style="background: #ffffff; border: 1px solid #e2e8f0; border-radius: 1rem; padding: 2rem; margin-bottom: 2rem; box-shadow: 0 1px 3px rgba(0,0,0,0.05);">
          <h2 style="font-size: 1.5rem; font-weight: 700; color: #0f172a; margin-bottom: 1rem;">${p.name}</h2>
          ${p.introParagraphs.map(para => `<p style="margin-bottom: 1rem; font-size: 1rem; color: #334155; line-height: 1.7;">${para}</p>`).join('')}
        </article>

        <section style="background: #ffffff; border: 1px solid #e2e8f0; border-radius: 1rem; padding: 2rem; margin-bottom: 2rem; box-shadow: 0 1px 3px rgba(0,0,0,0.05);">
          <h3 style="font-size: 1.25rem; font-weight: 700; color: #0f172a; margin-bottom: 1.25rem;">${p.howItWorksTitle}</h3>
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 1.25rem;">
            ${p.howItWorksSteps.map((s, idx) => `
              <div style="padding: 1.25rem; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 0.75rem;">
                <div style="font-size: 0.75rem; font-weight: 700; color: #2563eb; text-transform: uppercase; margin-bottom: 0.35rem;">${L.step} 0${idx + 1}</div>
                <h4 style="font-weight: 600; font-size: 1rem; color: #0f172a; margin-bottom: 0.5rem;">${s.step}</h4>
                <p style="font-size: 0.875rem; color: #475569; line-height: 1.5;">${s.desc}</p>
              </div>
            `).join('')}
          </div>
        </section>

        <section style="display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 1.5rem; margin-bottom: 2rem;">
          <div style="background: #ffffff; border: 1px solid #e2e8f0; border-radius: 1rem; padding: 1.75rem; box-shadow: 0 1px 3px rgba(0,0,0,0.05);">
            <div style="font-size: 0.75rem; font-weight: 700; color: #4f46e5; text-transform: uppercase; margin-bottom: 0.35rem;">${L.formula}</div>
            <h3 style="font-size: 1.125rem; font-weight: 700; color: #0f172a; margin-bottom: 0.75rem;">${p.formulaTitle}</h3>
            <div style="background: #0f172a; color: #fde047; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; padding: 1rem; border-radius: 0.5rem; font-size: 0.875rem; margin-bottom: 1rem; word-break: break-all;">
              ${p.formulaMath}
            </div>
            <p style="font-size: 0.875rem; color: #475569; line-height: 1.5;">${p.formulaExplanation}</p>
          </div>

          <div style="background: #ffffff; border: 1px solid #e2e8f0; border-radius: 1rem; padding: 1.75rem; box-shadow: 0 1px 3px rgba(0,0,0,0.05);">
            <div style="font-size: 0.75rem; font-weight: 700; color: #059669; text-transform: uppercase; margin-bottom: 0.35rem;">${L.example}</div>
            <h3 style="font-size: 1.125rem; font-weight: 700; color: #0f172a; margin-bottom: 0.75rem;">${p.exampleTitle}</h3>
            <p style="font-size: 0.875rem; color: #475569; line-height: 1.6;">${p.exampleText}</p>
          </div>
        </section>

        <section style="background: #ffffff; border: 1px solid #e2e8f0; border-radius: 1rem; padding: 2rem; margin-bottom: 2rem; box-shadow: 0 1px 3px rgba(0,0,0,0.05);">
          <h3 style="font-size: 1.375rem; font-weight: 700; color: #0f172a; margin-bottom: 1.5rem;">${p.faqsTitle}</h3>
          <div style="display: flex; flex-direction: column; gap: 1rem;">
            ${p.faqs.map(f => `
              <div style="border: 1px solid #e2e8f0; border-radius: 0.75rem; padding: 1.25rem; background: #f8fafc;">
                <h4 style="font-weight: 600; font-size: 1rem; color: #0f172a; margin-bottom: 0.5rem;">${f.q}</h4>
                <p style="font-size: 0.875rem; color: #475569; line-height: 1.6;">${f.a}</p>
              </div>
            `).join('')}
          </div>
        </section>
        ${p.extraHtml || ''}
      </main>

      <footer class="bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 py-8 px-6 text-sm text-slate-500">
        <div style="max-width: 1200px; margin: 0 auto; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1.5rem;">
          <div>
            <strong style="color: #0f172a;">SmartCalcLab</strong> — 100% Free Financial, Health & Daily Multi-Calculators.
            <p style="font-size: 0.75rem; margin-top: 0.35rem;">© 2026 SmartCalcLab.</p>
          </div>
          <div style="display: flex; gap: 1.25rem; font-size: 0.8125rem;">
            <a href="/guides" style="color: #2563eb; text-decoration: none; font-weight: 600;">Guides</a>
            <a href="/privacy" style="color: #64748b; text-decoration: none;">Privacy Policy</a>
            <a href="/terms" style="color: #64748b; text-decoration: none;">Terms of Service</a>
          </div>
        </div>
      </footer>
  `

  const multiFaqSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': 'https://smartcalclab.com/#website',
        'url': 'https://smartcalclab.com/',
        'name': 'SmartCalcLab',
        'inLanguage': p.lang
      },
      {
        '@type': 'WebApplication',
        '@id': `${p.canonical}#webapp`,
        'name': p.title,
        'url': p.canonical,
        'inLanguage': p.lang,
        'applicationCategory': p.toolKey === 'bmi' ? 'HealthApplication' : 'FinanceApplication',
        'operatingSystem': 'All',
        'description': p.metaDesc,
        'offers': {
          '@type': 'Offer',
          'price': '0',
          'priceCurrency': 'USD'
        }
      },
      {
        '@type': 'BreadcrumbList',
        'itemListElement': [
          {
            '@type': 'ListItem',
            'position': 1,
            'name': 'Home',
            'item': langUrl(p.lang, '')
          },
          {
            '@type': 'ListItem',
            'position': 2,
            'name': p.name,
            'item': p.canonical
          }
        ]
      },
      {
        '@type': 'FAQPage',
        'mainEntity': p.faqs.map(f => ({
          '@type': 'Question',
          'name': f.q,
          'acceptedAnswer': {
            '@type': 'Answer',
            'text': f.a
          }
        }))
      }
    ]
  }

  const jsonLdRegex = /<script type="application\/ld\+json">[\s\S]*?<\/script>/
  html = html.replace(jsonLdRegex, `<script type="application/ld+json">\n${JSON.stringify(multiFaqSchema, null, 2)}\n    </script>`)

  html = replaceRoot(html, multiContentHtml)

  fs.mkdirSync(path.resolve(distDir, p.lang), { recursive: true })
  fs.writeFileSync(path.resolve(distDir, p.lang, `${p.toolKey}.html`), html, 'utf-8')
  console.log(`[prerender] Rendered: /${p.lang}/${p.toolKey}`)
}

// 6. Spanish home only. Other language homes were thin copies of the same tools.
for (const lang of NON_EN) {
  if (lang !== 'es') continue
  const t = TRANSLATIONS[lang]
  const L = LABELS[lang]
  const title = `${t.siteName} - ${t.tagline}`
  const desc = attr(`${t.tagline}. ${TOOL_KEYS.map((k) => t.tools[k].name.split('(')[0].trim()).join(', ')}.`)
  let html = template
  html = html.replace(/<html lang=".*?" dir=".*?">/, `<html lang="${lang}" dir="${DIRS[lang]}">`)
  html = html.replace(/<title>.*?<\/title>/, () => `<title>${attr(title)}</title>`)
  html = html.replace(/<meta name="title" content=".*?" \/>/, () => `<meta name="title" content="${attr(title)}" />`)
  html = html.replace(/<meta name="description" content=".*?" \/>/, () => `<meta name="description" content="${desc}" />`)
  html = html.replace(/<meta property="og:title" content=".*?" \/>/, () => `<meta property="og:title" content="${attr(title)}" />`)
  html = html.replace(/<meta property="og:description" content=".*?" \/>/, () => `<meta property="og:description" content="${desc}" />`)
  html = html.replace(/<meta property="og:url" content=".*?" \/>/, () => `<meta property="og:url" content="${langUrl(lang, '')}" />`)
  html = html.replace(/<link rel="canonical" href=".*?" \/>/, `<link rel="canonical" href="${langUrl(lang, '')}" />`)
  html = html.replace('</head>', `${hreflangTags('')}\n  </head>`)
  const cards = TOOL_KEYS.filter((k) => isIndexable(lang, k)).map(
    (k) => `<div style="padding: 1.5rem; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 1rem;">
        <h3 style="font-size: 1.125rem; font-weight: 700; margin-bottom: 0.5rem;"><a href="${langPath(lang, k)}" style="color: #2563eb; text-decoration: none;">${t.tools[k].name}</a></h3>
        <p style="font-size: 0.875rem; color: #475569;">${t.tools[k].shortDesc}</p>
      </div>`
  ).join('\n')
  const extraEsCard = lang === 'es'
    ? `\n      <div style="padding: 1.5rem; background: #ffffff; border: 1px solid #c7d2fe; border-radius: 1rem;">
        <h3 style="font-size: 1.125rem; font-weight: 700; margin-bottom: 0.5rem;"><a href="/es/calculadora-fondos-indexados" style="color: #4f46e5; text-decoration: none;">Calculadora de Fondos Indexados (TER + Inflación)</a></h3>
        <p style="font-size: 0.875rem; color: #475569;">Simula MSCI World y S&amp;P 500 con aportaciones mensuales, comisiones anuales TER e inflación año por año.</p>
      </div>`
    : ''
  const homeHtml = `${langHeader(lang)}
      <main style="max-width: 1100px; margin: 2rem auto; padding: 0 1rem; font-family: system-ui, -apple-system, sans-serif; line-height: 1.6; color: #1e293b;" dir="${DIRS[lang]}">
        <h1 style="font-size: 2.25rem; font-weight: 800; color: #0f172a; margin-bottom: 1rem; line-height: 1.2;">${t.tagline}</h1>
        ${(HOME_NOTES[lang] || []).map((para) => `<p style="font-size: 1rem; color: #334155; margin-bottom: 0.75rem;">${para}</p>`).join('')}
        <p style="margin-bottom: 1.5rem;"><a href="/methodology" style="color: #2563eb; font-weight: 600;">Formulas</a></p>
        <h2 style="font-size: 1.5rem; font-weight: 700; margin-bottom: 1.25rem;">${L.all}</h2>
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 1.5rem;">
          ${cards}${extraEsCard}
        </div>
      </main>`
  html = replaceRoot(html, homeHtml)
  fs.writeFileSync(path.resolve(distDir, `${lang}.html`), html, 'utf-8')
  console.log(`[prerender] Rendered: /${lang}`)
}

// 6b. Dedicated Spanish Index Funds page: /es/calculadora-fondos-indexados
{
  const title = 'Calculadora de Fondos Indexados | SmartCalcLab Español'
  const desc = 'Simula tus inversiones en fondos indexados (MSCI World, S&P 500) con interés compuesto, impacto real de comisiones TER e inflación año a año.'
  const canon = 'https://smartcalclab.com/es/calculadora-fondos-indexados'
  const h1 = 'Calculadora de Fondos Indexados e Interés Compuesto'
  const faqs = [
    {
      q: '¿Qué rentabilidad anual realista puedo usar para simular un fondo indexado?',
      a: 'Históricamente, índices globales como el MSCI World o el S&P 500 han promediado alrededor de un 7 % a 9 % anual nominal en periodos de 20 a 30 años, aunque con caídas temporales. Para planificar con margen de seguridad, prueba escenarios del 5 % al 7 % neto o descuenta un 2,5 % de inflación.'
    },
    {
      q: '¿Cuánto dinero me quita una comisión TER del 1,75 % frente a un 0,20 %?',
      a: 'Con 5.000 € iniciales y 300 €/mes al 8 % bruto, un fondo indexado con 0,20 % de TER alcanza 196.052 € en 20 años y 480.880 € en 30 años, frente a 160.188 € y 348.622 € en un fondo tradicional al 1,75 %: una diferencia de 35.864 € a 20 años y 132.258 € a 30 años.'
    },
    {
      q: '¿Conviene elegir fondos de acumulación o de distribución?',
      a: 'Para aprovechar el interés compuesto a largo plazo suele preferirse un fondo indexado de acumulación, porque reinvierte automáticamente los dividendos dentro del propio fondo sin tributar en cada cobro.'
    },
    {
      q: '¿Es mejor invertir todo de golpe o hacer aportaciones mensuales (DCA)?',
      a: 'Las aportaciones periódicas mensuales (DCA) encajan con el ahorro del sueldo mensual y compran más participaciones cuando el mercado baja y menos cuando sube.'
    },
    {
      q: '¿Cuál es la diferencia entre un fondo indexado y un ETF?',
      a: 'Los ETFs cotizan en bolsa en tiempo real durante la sesión, mientras que los fondos indexados tradicionales operan a valor liquidativo diario y en países como España permiten traspasos sin tributación inmediata.'
    }
  ]

  let html = template
  html = html.replace(/<html lang=".*?" dir=".*?">/, '<html lang="es" dir="ltr">')
  html = html.replace(/<title>.*?<\/title>/, () => `<title>${attr(title)}</title>`)
  html = html.replace(/<meta name="title" content=".*?" \/>/, () => `<meta name="title" content="${attr(title)}" />`)
  html = html.replace(/<meta name="description" content=".*?" \/>/, () => `<meta name="description" content="${attr(desc)}" />`)
  html = html.replace(/<meta property="og:title" content=".*?" \/>/, () => `<meta property="og:title" content="${attr(title)}" />`)
  html = html.replace(/<meta property="og:description" content=".*?" \/>/, () => `<meta property="og:description" content="${attr(desc)}" />`)
  html = html.replace(/<meta property="og:url" content=".*?" \/>/, () => `<meta property="og:url" content="${canon}" />`)
  html = html.replace(/<meta property="og:locale" content=".*?" \/>/, () => '<meta property="og:locale" content="es_ES" />')
  html = html.replace(/<meta name="twitter:title" content=".*?" \/>/, () => `<meta name="twitter:title" content="${attr(title)}" />`)
  html = html.replace(/<meta name="twitter:description" content=".*?" \/>/, () => `<meta name="twitter:description" content="${attr(desc)}" />`)
  html = html.replace(/<meta name="twitter:url" content=".*?" \/>/, () => `<meta name="twitter:url" content="${canon}" />`)
  html = html.replace(/<link rel="canonical" href=".*?" \/>/, `<link rel="canonical" href="${canon}" />`)

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': 'https://smartcalclab.com/#website',
        'url': 'https://smartcalclab.com/',
        'name': 'SmartCalcLab',
        'inLanguage': 'es'
      },
      {
        '@type': 'WebApplication',
        '@id': `${canon}#webapp`,
        'name': h1,
        'url': canon,
        'inLanguage': 'es',
        'applicationCategory': 'FinanceApplication',
        'operatingSystem': 'All',
        'description': desc,
        'offers': { '@type': 'Offer', 'price': '0', 'priceCurrency': 'EUR' }
      },
      {
        '@type': 'BreadcrumbList',
        'itemListElement': [
          { '@type': 'ListItem', 'position': 1, 'name': 'Inicio', 'item': 'https://smartcalclab.com/es' },
          { '@type': 'ListItem', 'position': 2, 'name': 'Calculadora de Fondos Indexados', 'item': canon }
        ]
      },
      {
        '@type': 'FAQPage',
        'mainEntity': faqs.map(f => ({
          '@type': 'Question',
          'name': f.q,
          'acceptedAnswer': { '@type': 'Answer', 'text': f.a }
        }))
      }
    ]
  }
  html = html.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, `<script type="application/ld+json">\n${JSON.stringify(schema, null, 2)}\n    </script>`)

  const bodyHtml = `${langHeader('es')}
      <main style="max-width: 1100px; margin: 2rem auto; padding: 0 1rem; font-family: system-ui, -apple-system, sans-serif; line-height: 1.6; color: #1e293b;" dir="ltr">
        <nav aria-label="Breadcrumb" style="font-size: 0.8125rem; color: #64748b; margin-bottom: 1.5rem;">
          <a href="/es" style="color: #2563eb; text-decoration: none;">Inicio</a> &gt; <strong>Calculadora de Fondos Indexados</strong>
        </nav>

        <h1 style="font-size: 2.25rem; font-weight: 800; color: #0f172a; margin-bottom: 0.5rem; line-height: 1.2;">${h1}</h1>
        <p style="font-size: 1.125rem; color: #475569; margin-bottom: 2rem;">Simula tus inversiones en fondos indexados (MSCI World, S&amp;P 500) con interés compuesto, comisiones anuales (TER) e inflación año por año.</p>

        <section style="background: #ffffff; border: 1px solid #e2e8f0; border-radius: 1rem; padding: 2rem; margin-bottom: 2.5rem; box-shadow: 0 1px 3px rgba(0,0,0,0.05);">
          <div style="font-size: 0.8125rem; color: #475569; background: #f8fafc; padding: 0.75rem 1rem; border-radius: 0.5rem; margin-bottom: 1.5rem; border: 1px solid #e2e8f0;">
            Por <a href="/about" style="color: #2563eb; font-weight: 700; text-decoration: none;">Merazul Khan</a> · Fundador y desarrollador de SmartCalcLab · Simulador TER e Inflación
          </div>
          <h2 style="font-size: 1.45rem; font-weight: 700; color: #0f172a; margin-bottom: 0.75rem;">Por qué un simulador de fondos indexados debe incluir comisiones (TER) e inflación</h2>
          <p style="font-size: 0.95rem; color: #334155; line-height: 1.7; margin-bottom: 1rem;">
            La mayoría de las calculadoras genéricas de interés compuesto asumen cero comisiones y olvidan la inflación. Cuando inviertes en fondos indexados o ETFs sobre el MSCI World o el S&amp;P 500, tu rentabilidad neta real depende del rendimiento bruto del mercado menos el <strong>TER (Total Expense Ratio)</strong> anual del fondo y la pérdida de poder adquisitivo por inflación.
          </p>
          <p style="font-size: 0.95rem; color: #334155; line-height: 1.7; margin-bottom: 1.25rem;">
            Con <strong>5.000 € iniciales</strong> y <strong>300 €/mes</strong> al 8 % bruto anual durante 30 años (113.000 € aportados), un fondo indexado con 0,20 % de TER alcanza <strong>480.880 €</strong> (229.256 € en valor real con 2,5 % de inflación), frente a <strong>348.622 €</strong> en un fondo tradicional con 1,75 % de comisión: una diferencia acumulada de <strong>132.258 €</strong> en comisiones.
          </p>
          <p style="font-size: 0.95rem; color: #334155; line-height: 1.7; margin-bottom: 1.25rem;">
            Para planificar con criterio, introduce siempre tres escenarios de rentabilidad bruta (conservador al 6 %, base al 8 % y optimista al 10 %) y fíjate en la columna de <strong>Valor Real</strong>: esa cifra muestra el poder adquisitivo equivalente en euros o dólares de hoy tras descontar la inflación acumulada.
          </p>

          <div style="overflow-x: auto; margin-bottom: 1.75rem; border: 1px solid #e2e8f0; border-radius: 0.75rem;">
            <table style="width: 100%; border-collapse: collapse; text-align: left; font-size: 0.875rem;">
              <thead>
                <tr style="background: #f8fafc; border-bottom: 1px solid #e2e8f0;">
                  <th style="padding: 0.75rem 1rem;">Horizonte</th>
                  <th style="padding: 0.75rem 1rem;">Aportado</th>
                  <th style="padding: 0.75rem 1rem;">Indexado (0,20% TER)</th>
                  <th style="padding: 0.75rem 1rem;">Banco (1,75% TER)</th>
                  <th style="padding: 0.75rem 1rem;">Ahorro TER</th>
                  <th style="padding: 0.75rem 1rem;">Valor Real (2,5% infl.)</th>
                </tr>
              </thead>
              <tbody>
                <tr style="border-bottom: 1px solid #f1f5f9;"><td style="padding: 0.7rem 1rem;">5 años</td><td style="padding: 0.7rem 1rem;">23.000 €</td><td style="padding: 0.7rem 1rem;">29.304 €</td><td style="padding: 0.7rem 1rem;">27.895 €</td><td style="padding: 0.7rem 1rem;">+1.409 €</td><td style="padding: 0.7rem 1rem;">25.901 €</td></tr>
                <tr style="border-bottom: 1px solid #f1f5f9;"><td style="padding: 0.7rem 1rem;">10 años</td><td style="padding: 0.7rem 1rem;">41.000 €</td><td style="padding: 0.7rem 1rem;">65.156 €</td><td style="padding: 0.7rem 1rem;">59.163 €</td><td style="padding: 0.7rem 1rem;">+5.993 €</td><td style="padding: 0.7rem 1rem;">50.899 €</td></tr>
                <tr style="border-bottom: 1px solid #f1f5f9;"><td style="padding: 0.7rem 1rem;">15 años</td><td style="padding: 0.7rem 1rem;">59.000 €</td><td style="padding: 0.7rem 1rem;">118.041 €</td><td style="padding: 0.7rem 1rem;">101.866 €</td><td style="padding: 0.7rem 1rem;">+16.175 €</td><td style="padding: 0.7rem 1rem;">81.503 €</td></tr>
                <tr style="border-bottom: 1px solid #f1f5f9;"><td style="padding: 0.7rem 1rem;">20 años</td><td style="padding: 0.7rem 1rem;">77.000 €</td><td style="padding: 0.7rem 1rem;">196.052 €</td><td style="padding: 0.7rem 1rem;">160.188 €</td><td style="padding: 0.7rem 1rem;">+35.864 €</td><td style="padding: 0.7rem 1rem;">119.645 €</td></tr>
                <tr style="border-bottom: 1px solid #f1f5f9;"><td style="padding: 0.7rem 1rem;">25 años</td><td style="padding: 0.7rem 1rem;">95.000 €</td><td style="padding: 0.7rem 1rem;">311.129 €</td><td style="padding: 0.7rem 1rem;">239.839 €</td><td style="padding: 0.7rem 1rem;">+71.290 €</td><td style="padding: 0.7rem 1rem;">167.820 €</td></tr>
                <tr><td style="padding: 0.7rem 1rem;">30 años</td><td style="padding: 0.7rem 1rem;">113.000 €</td><td style="padding: 0.7rem 1rem;">480.880 €</td><td style="padding: 0.7rem 1rem;">348.622 €</td><td style="padding: 0.7rem 1rem;">+132.258 €</td><td style="padding: 0.7rem 1rem;">229.256 €</td></tr>
              </tbody>
            </table>
          </div>

          <h2 style="font-size: 1.45rem; font-weight: 700; color: #0f172a; margin-bottom: 0.75rem;">Fórmula aplicada: rentabilidad neta tras TER e inflación</h2>
          <p style="font-size: 0.95rem; color: #334155; line-height: 1.7; margin-bottom: 1rem;">
            Para evitar proyecciones irreales, el simulador descuenta la comisión anual del fondo (<em>TER</em>) mes a mes antes de capitalizar los rendimientos, y después ajusta el resultado por la inflación esperada:
          </p>
          <div style="background: #0f172a; color: #fde047; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; padding: 1rem; border-radius: 0.5rem; font-size: 0.875rem; margin-bottom: 1.5rem;">
            <div>Tasa mensual neta = (Rentabilidad bruta − TER) ÷ 12 ÷ 100</div>
            <div>Valor real (hoy) = Capital nominal ÷ (1 + Inflación anual)^Años</div>
          </div>

          <h2 style="font-size: 1.45rem; font-weight: 700; color: #0f172a; margin-bottom: 0.75rem;">Qué revisar antes de elegir un fondo indexado</h2>
          <ul style="font-size: 0.95rem; color: #334155; line-height: 1.7; padding-left: 1.25rem; margin-bottom: 1.5rem;">
            <li><strong>Índice de referencia:</strong> un fondo MSCI World invierte en más de 1.400 empresas de 23 países desarrollados, mientras que el S&amp;P 500 concentra las 500 mayores empresas de Estados Unidos. Si quieres incluir economías emergentes (China, India, Brasil), puedes usar MSCI ACWI o combinar ambos índices.</li>
            <li><strong>TER y comisiones de custodia:</strong> revisa tanto los gastos corrientes del fondo (TER entre 0,10 % y 0,30 %) como las posibles comisiones de custodia del bróker o banco, que pueden restar un 0,30 % extra cada año.</li>
            <li><strong>Horizonte temporal:</strong> la renta variable indexada tiene sentido para dinero que no vayas a necesitar en al menos 7 a 10 años; para metas de corto plazo (como la entrada de una casa en 2 años) existe riesgo de vender en mitad de una caída.</li>
          </ul>

          <h2 style="font-size: 1.45rem; font-weight: 700; color: #0f172a; margin-bottom: 0.75rem;">Errores frecuentes que reducen tu rentabilidad</h2>
          <ul style="font-size: 0.95rem; color: #334155; line-height: 1.7; padding-left: 1.25rem; margin-bottom: 1.5rem;">
            <li><strong>Vender en pánico durante caídas del 20 % al 35 %:</strong> la renta variable sufre correcciones cada pocos años; retirar el dinero en mínimos consolida pérdidas e impide aprovechar la recuperación.</li>
            <li><strong>Pagar un 1,5 % o 2 % en fondos bancarios tradicionales:</strong> muchos fondos comercializados en sucursales replican carteras similares al índice pero cobran comisiones hasta diez veces mayores.</li>
            <li><strong>Detener tus aportaciones mensuales cuando baja la bolsa:</strong> mantener el ahorro periódico en momentos de caída te permite comprar más participaciones a menor precio, mejorando tu rentabilidad futura.</li>
          </ul>
        </section>

        <section style="background: #ffffff; border: 1px solid #e2e8f0; border-radius: 1rem; padding: 2rem; margin-bottom: 2rem; box-shadow: 0 1px 3px rgba(0,0,0,0.05);">
          <h2 style="font-size: 1.375rem; font-weight: 700; color: #0f172a; margin-bottom: 1.5rem;">Preguntas frecuentes sobre fondos indexados</h2>
          <div style="display: flex; flex-direction: column; gap: 1rem;">
            ${faqs.map(f => `
              <div style="border: 1px solid #e2e8f0; border-radius: 0.75rem; padding: 1.25rem; background: #f8fafc;">
                <h3 style="font-weight: 600; font-size: 1rem; color: #0f172a; margin-bottom: 0.5rem;">${f.q}</h3>
                <p style="font-size: 0.875rem; color: #475569; line-height: 1.6;">${f.a}</p>
              </div>
            `).join('')}
          </div>
          <p style="font-size: 0.85rem; color: #64748b; margin-top: 1.5rem;">
            Contacto: <a href="mailto:contact@smartcalclab.com" style="color: #2563eb;">contact@smartcalclab.com</a> · Ver también: <a href="/es/compound" style="color: #2563eb;">Calculadora de Interés Compuesto</a> y <a href="/es/loan" style="color: #2563eb;">Calculadora de Préstamos</a>.
          </p>
        </section>
      </main>`
  html = replaceRoot(html, bodyHtml)
  fs.mkdirSync(path.resolve(distDir, 'es', 'calculadora-fondos-indexados'), { recursive: true })
  fs.writeFileSync(path.resolve(distDir, 'es', 'calculadora-fondos-indexados.html'), html, 'utf-8')
  fs.writeFileSync(path.resolve(distDir, 'es', 'calculadora-fondos-indexados', 'index.html'), html, 'utf-8')
  console.log('[prerender] Rendered: /es/calculadora-fondos-indexados')
}

// 7. hreflang on the English pages (home + 7 tools) so every language version is cross-linked
for (const key of ['', ...TOOL_KEYS]) {
  const targets = key
    ? [path.resolve(distDir, `${key}.html`), path.resolve(distDir, key, 'index.html')]
    : [path.resolve(distDir, 'index.html')]
  for (const f of targets) {
    if (!fs.existsSync(f)) continue
    let h = fs.readFileSync(f, 'utf-8')
    if (h.includes('hreflang="x-default"')) continue
    h = h.replace('</head>', `${hreflangTags(key)}\n  </head>`)
    fs.writeFileSync(f, h, 'utf-8')
  }
}

// 9. noindex every localized page that has no full hand-written article (thin translated copies)
for (const lang of NON_EN) {
  for (const key of ['', ...TOOL_KEYS]) {
    if (isIndexable(lang, key)) continue
    const targets = key
      ? [path.resolve(distDir, lang, `${key}.html`), path.resolve(distDir, lang, key, 'index.html')]
      : [path.resolve(distDir, `${lang}.html`), path.resolve(distDir, lang, 'index.html')]
    for (const f of targets) {
      if (!fs.existsSync(f)) continue
      let h = fs.readFileSync(f, 'utf-8')
      h = h.replace(/<meta name="robots" content=".*?" \/>/, '<meta name="robots" content="noindex, follow" />')
      h = h.replace(/\s*<link rel="alternate" hreflang="[^"]*"[^>]*\/>/g, '')
      fs.writeFileSync(f, h, 'utf-8')
    }
  }
}

// 8. 404.html: real 404 status for unknown URLs (replaces the catch-all rewrite). No app script, noindex.
{
  let h = template
  h = h.replace(/<title>.*?<\/title>/, '<title>Page not found | SmartCalcLab</title>')
  h = h.replace(/<link rel="canonical" href=".*?" \/>/, '')
  h = h.replace(/<meta name="robots" content=".*?" \/>/, '<meta name="robots" content="noindex, follow" />')
  h = h.replace(/<script type="module"[^>]*><\/script>/g, '').replace(/<link rel="modulepreload"[^>]*>/g, '')
  h = replaceRoot(h, `${langHeader('en')}
      <main style="max-width: 720px; margin: 4rem auto; padding: 0 1rem; font-family: system-ui, sans-serif; text-align: center;">
        <h1 style="font-size: 2rem; font-weight: 800;">404 - Page not found</h1>
        <p style="margin: 1rem 0 2rem; color: #475569;">That page doesn't exist. Try one of our free calculators.</p>
        <a href="/" style="color: #2563eb; font-weight: 600;">&larr; SmartCalcLab home</a>
      </main>`)
  fs.writeFileSync(path.resolve(distDir, '404.html'), h, 'utf-8')
  console.log('[prerender] Rendered: 404.html')
}

console.log('[prerender] Complete! Generated static HTML for all routes, languages & educational guides.')

