export interface NoteTable {
  headers: string[];
  rows: string[][];
}

export interface ToolNote {
  id: string;
  name: string;
  path: string;
  formula: string;
  does: string[];
  doesNot: string[];
  exampleTitle: string;
  example: string[];
  table?: NoteTable;
  sources: { label: string; href: string }[];
}

export const METHOD_UPDATED = 'December 7, 2026';

export const METHOD_INTRO = [
  'SmartCalcLab is a set of calculators that run in your browser. This page is the record of what each one actually computes, a figure you can check by hand, and the inputs it deliberately ignores. The numbers below were produced by the same formulas in the calculators, not by a separate write-up.',
  'Nothing here is a loan offer, a tax return, a payroll withholding instruction, or a medical diagnosis. If a result matters for a contract or a filing, confirm it with the lender, the payroll office, or a clinician. Corrections go to contact@smartcalclab.com.',
];

export const TOOL_NOTES: ToolNote[] = [
  {
    id: 'loan',
    name: 'Mortgage and loan payment',
    path: '/loan',
    formula: 'M = P × [r(1+r)^n] / [(1+r)^n − 1], where r is the annual rate divided by 12 and n is years × 12. Property tax, insurance, and HOA are added as monthly amounts. If the down payment is under 20% and the tax/insurance toggle is on, PMI is estimated as 0.6% of the original loan per year, divided by 12.',
    does: [
      'Standard fixed monthly principal-and-interest payment.',
      'A year-by-year split of interest and principal, and the balance left at each year end.',
      'Optional monthly property tax, homeowners insurance, and HOA.',
      'A flat PMI estimate when the down payment is below 20%.',
    ],
    doesNot: [
      'Closing costs, points, mortgage insurance quotes that depend on credit score, or adjustable-rate resets.',
      'A lender’s actual PMI. 0.6% a year is a midpoint of the commonly published 0.3%–1.5% range, not an offer.',
      'Extra principal payments inside the default schedule. Those are discussed in the extra-payment guide; the on-screen schedule is the contractual payment only.',
    ],
    exampleTitle: '$400,000 home, 20% down, 6.5% fixed, 30 years',
    example: [
      'Down payment is $80,000, so the loan is $320,000. The monthly principal-and-interest payment is $2,022.62.',
      'In month one, interest is $1,733.33 and principal is $289.29. Over the whole first year, interest totals $20,694.69 and principal totals $3,576.72. The balance at the end of year 1 is $316,423.28.',
      'With the default tax and insurance ($4,800 and $1,200 a year) the housing payment is $2,022.62 + $400 + $100 = $2,522.62. PMI is $0 because the down payment is 20%. Drop the down payment below 20% and the tool adds (loan × 0.006) / 12.',
    ],
    table: {
      headers: ['Year', 'Interest paid that year', 'Principal paid that year', 'Balance at year end'],
      rows: [
        ['1', '$20,694.69', '$3,576.72', '$316,423.28'],
        ['5', '$19,635.91', '$4,635.50', '$299,555.13'],
        ['10', '$17,861.36', '$6,410.06', '$271,283.60'],
        ['20', '$12,014.21', '$12,257.20', '$178,128.90'],
        ['30', '$833.39', '$23,438.03', '$0.00'],
      ],
    },
    sources: [
      { label: 'CFPB: how to calculate a mortgage payment', href: 'https://www.consumerfinance.gov/owning-a-home/loan-estimate/' },
      { label: 'Homeowners Protection Act, PMI cancellation at 78% of original value', href: 'https://www.consumerfinance.gov/ask-cfpb/what-is-private-mortgage-insurance-en-122/' },
    ],
  },
  {
    id: 'autoloan',
    name: 'Auto loan',
    path: '/autoloan',
    formula: 'Taxable amount = max(0, vehicle price − trade-in). Sales tax = taxable amount × tax rate. Amount financed = price − down payment − trade-in + sales tax. The monthly payment uses the same fixed-rate formula as the mortgage tool, with the APR divided by 12.',
    does: [
      'Sales tax on the price after the trade-in credit.',
      'Amount financed after down payment and trade-in.',
      'Monthly payment, total interest, and a month-by-month balance.',
    ],
    doesNot: [
      'Dealer documentation fees, title, registration, negative equity from a previous loan, or a lease (money factor and residual).',
      'Tax rules that tax the full price before the trade-in. Some states do. This tool taxes price minus trade-in.',
    ],
    exampleTitle: '$28,000 vehicle, $2,000 down, $3,000 trade-in, 7% tax, 6.9% APR, 60 months',
    example: [
      'Taxable amount is $25,000. Sales tax is $1,750. Amount financed is $28,000 − $2,000 − $3,000 + $1,750 = $24,750.',
      'The monthly payment is $488.91. Over 60 months the interest is $4,584.77. Cash leaving your pocket, including the down payment and the trade-in you gave up, is down payment + trade-in + all payments.',
    ],
    sources: [
      { label: 'CFPB: auto loan basics', href: 'https://www.consumerfinance.gov/consumer-tools/auto-loans/' },
    ],
  },
  {
    id: 'salary',
    name: 'Gross to net salary',
    path: '/salary',
    formula: 'Gross annual = the wage you enter, converted with 12 months or 2,080 hours (52 × 40). Income tax = gross × the tax rate you set. Social contribution = gross × the second rate you set. Net = gross − those two amounts. Each paycheck is net divided by 12 or 14. Hourly gross is gross ÷ 2,080.',
    does: [
      'A flat-rate estimate. You choose both percentages. Country buttons only fill those two rates and, for Spain, switch the paycheck count to 14.',
      'US default: 15% income tax and 7.65% (6.2% Social Security + 1.45% Medicare). UK default: 20% and 8%. Canada: 16% and 7.2%. Spain: 19% and 6.35% over 14 pays. India: 10% and 12%.',
    ],
    doesNot: [
      'IRS tax brackets, the standard deduction, Form W-4, Publication 15-T withholding tables, or the Social Security wage cap. A 15% default is a single blended rate, not “15% federal plus state.”',
      'Pre-tax 401(k), HSA, health premiums, bonuses, or local income tax as separate lines. To approximate a pre-tax contribution, lower the gross wage before you calculate.',
      'The guides on this site explain how US brackets work. Those articles are background. They are not what the salary box computes.',
    ],
    exampleTitle: 'Default US preset on a $60,000 salary',
    example: [
      'Tax is 60,000 × 0.15 = $9,000. FICA-style contribution is 60,000 × 0.0765 = $4,590. Net is $46,410 a year, or $3,867.50 a month on 12 pays.',
      'Gross hourly at 2,080 hours is $28.85. If your real marginal rate is 22% and your state tax is 5%, set the tax slider to a blended rate you choose. The tool will not look that up for you.',
    ],
    table: {
      headers: ['Gross', 'Tax rate you enter', 'Social rate you enter', 'Net'],
      rows: [
        ['$60,000', '15%', '7.65%', '$46,410'],
        ['$60,000', '22%', '7.65%', '$42,210'],
        ['€30,000 (Spain preset, 14 pays)', '19%', '6.35%', '€22,395, about €1,599.64 per pay'],
      ],
    },
    sources: [
      { label: 'IRS Publication 15-T (withholding tables this tool does not apply)', href: 'https://www.irs.gov/publications/p15t' },
      { label: 'Social Security tax rates', href: 'https://www.ssa.gov/oact/cola/cbb.html' },
    ],
  },
  {
    id: 'compound',
    name: 'Compound interest',
    path: '/compound',
    formula: 'Each month the balance becomes balance × (1 + annual rate / 12) + monthly contribution. The contribution is added after that month’s interest. The loop always uses monthly compounding. There is no separate frequency control on the page.',
    does: [
      'Future value of a starting balance plus a fixed monthly deposit.',
      'Total cash you put in, interest earned, and a milestone balance every five years.',
    ],
    doesNot: [
      'Fees, taxes, inflation, or a variable return. An 8% field is a constant annual rate split into twelve equal months.',
      'Contributions at the start of the month. Adding the deposit before interest would produce a slightly higher balance.',
    ],
    exampleTitle: '$5,000 start, $300 a month, 8% a year, 20 years',
    example: [
      'After 12 months the balance is $9,149.98. You have put in $8,600 ($5,000 + 12 × $300).',
      'After 20 years the balance is $201,340.14. Cash contributed is $77,000. Interest earned is $124,340.14.',
    ],
    sources: [
      { label: 'Investor.gov compound interest explanation', href: 'https://www.investor.gov/additional-resources/information/youth/teachers-classroom-resources/what-compound-interest' },
    ],
  },
  {
    id: 'currency',
    name: 'Currency converter',
    path: '/currency',
    formula: 'Converted amount = amount × (rate of the target currency per 1 USD) / (rate of the source currency per 1 USD). Rates are requested from Frankfurter (European Central Bank reference rates) and, if that fails, from open.er-api.com. If both fail, a built-in table is used and the page says the live feed was unreachable.',
    does: [
      'A mid-market conversion using the latest successful feed.',
      'A side illustration of a 3.5% haircut, so you can see how far a bank or card spread can move the amount. That 3.5% is an example, not your bank’s fee.',
    ],
    doesNot: [
      'The buy/sell spread, wire fee, or dynamic currency conversion your provider will charge.',
      'Every currency. The list is the one returned by the feed plus the built-in fallback.',
    ],
    exampleTitle: 'How to read the result',
    example: [
      'If the feed says 1 USD = 0.92 EUR, then 100 USD is 92.00 EUR before any fee. A 3.5% spread on that result would keep about 3.22 EUR. Your card may charge less or more.',
    ],
    sources: [
      { label: 'Frankfurter, ECB reference rates', href: 'https://www.frankfurter.app/' },
      { label: 'European Central Bank euro foreign exchange reference rates', href: 'https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/index.en.html' },
    ],
  },
  {
    id: 'bmi',
    name: 'Body mass index',
    path: '/bmi',
    formula: 'Metric: BMI = kilograms / meters². Imperial: BMI = 703 × pounds / inches². The bands are the WHO adult cutoffs: under 18.5 underweight, 18.5–24.9 normal, 25–29.9 overweight, 30 and above obesity. The “ideal weight” range is those 18.5 and 24.9 cutoffs solved for weight at your height.',
    does: [
      'The adult screening ratio and the WHO category for the height and weight you enter.',
      'The weight interval that would land between 18.5 and 24.9 at that height.',
    ],
    doesNot: [
      'Body fat, muscle, age, sex, pregnancy, or children. WHO adult cutoffs are a poor description of those cases.',
      'A diagnosis. Two people with the same BMI can have very different health.',
    ],
    exampleTitle: '175 cm and 72 kg',
    example: [
      'BMI = 72 / 1.75² = 72 / 3.0625 = 23.51, inside the WHO normal band.',
      'At 175 cm, BMI 18.5 corresponds to about 56.7 kg and BMI 24.9 to about 76.3 kg. That interval is arithmetic, not a personal target.',
    ],
    sources: [
      { label: 'WHO body mass index classification', href: 'https://www.who.int/data/gho/data/themes/topics/topic-details/GHO/body-mass-index' },
    ],
  },
  {
    id: 'percentage',
    name: 'Percentage, change, and discount',
    path: '/percentage',
    formula: 'Percent of a number: (percent / 100) × total. What percent A is of B: (A / B) × 100. Discount: savings = price × discount rate; price after discount = price − savings; tax = that price × tax rate; final = price after discount + tax.',
    does: [
      'Those three operations, each on its own tab.',
      'Sales tax applied after the discount, which is how most retail receipts work.',
    ],
    doesNot: [
      'Two stacked discounts on one tab. A second markdown has to be run again on the new price. 25% off and then another 25% off is not 50% off: 0.75 × 0.75 = 0.5625, which is 43.75% off.',
      'Margin versus markup. Profit / cost and profit / selling price are different denominators.',
    ],
    exampleTitle: '$120 item, 25% off, then 10% sales tax',
    example: [
      'Discount is $30. Price after discount is $90. Tax is $9. You pay $99.',
      'A price that rises from $1,200 to $1,320 is a 10% increase: (1,320 − 1,200) / 1,200.',
    ],
    sources: [
      { label: 'NIST guide to the SI (percent is a pure ratio)', href: 'https://www.nist.gov/pml/owm/metric-si/si-units' },
    ],
  },
];

export const HOME_NOTES: Record<string, string[]> = {
  en: [],
  es: [
    'SmartCalcLab publica la fórmula de cada calculadora, un ejemplo que se puede repetir a mano y la lista de lo que el cálculo deja fuera. Sirve para planificar. No es una oferta de hipoteca, una nómina ni un diagnóstico.',
    'En español hay tres textos largos: la calculadora de préstamos, la de interés compuesto y la de fondos indexados (comisión TER e inflación). Salario, préstamo del coche, divisas, IMC y porcentajes se explican en inglés en la página de cada herramienta.',
    'Hipoteca de ejemplo. Un préstamo de 320.000 dólares al 6,5 % a 30 años tiene una cuota de capital e intereses de 2.022,62 dólares. El primer mes, 1.733,33 dólares son intereses y 289,29 dólares son capital. En el año 1 se pagan 20.694,69 dólares de intereses y 3.576,72 dólares de capital. El saldo al cerrar el año es 316.423,28 dólares. Con una entrada del 20 % no se suma el seguro hipotecario privado. Si la entrada baja del 20 %, la herramienta añade una estimación fija del 0,6 % anual del préstamo, no la prima que cotizaría un banco.',
    'Interés compuesto. La calculadora general capitaliza la aportación mensual con la tasa que escribes y no descuenta comisiones ni inflación. La calculadora de fondos indexados sí resta el TER mes a mes y muestra el valor real después de inflación. Con 5.000 euros iniciales y 300 euros al mes al 8 % bruto, un fondo al 0,20 % de TER llega a unos 480.880 euros en 30 años, frente a unos 348.622 euros si la comisión es del 1,75 %.',
    'Salario. El neto es el bruto menos los dos porcentajes que indicas. El preajuste de Estados Unidos es 15 % de impuesto y 7,65 % de cotización: 60.000 dólares quedan en 46.410. No consulta tramos del IRS ni del IRPF, ni la deducción estándar, ni un plan de pensiones.',
    'IMC. La fórmula es el peso en kilos dividido por la estatura en metros al cuadrado, con los cortes de la OMS para adultos. 175 cm y 72 kg dan 23,51, dentro de 18,5–24,9. No distingue músculo de grasa y no es un diagnóstico.',
    'Si la cifra va a un contrato, una declaración o una consulta médica, confírmala con el prestamista, la nómina o un profesional. Correcciones: contact@smartcalclab.com.',
  ],
  pt: [
    'As calculadoras rodam no navegador e servem para planejar. Não substituem uma proposta de crédito, um holerite oficial nem um diagnóstico.',
    'Um financiamento de US$ 320.000 a 6,5 % em 30 anos tem parcela de principal e juros de US$ 2.022,62. No primeiro ano os juros somam US$ 20.694,69 e o principal amortizado é US$ 3.576,72.',
    'O salário líquido desconta as duas alíquotas que você informa. No preset dos EUA, 15 % e 7,65 % transformam US$ 60.000 em US$ 46.410. A ferramenta não consulta a tabela do IRRF nem os brackets do IRS. 175 cm e 72 kg dão IMC 23,51, na faixa normal da OMS (18,5–24,9).',
  ],
  fr: [
    'Les calculateurs s’exécutent dans le navigateur. Ils servent à préparer un chiffre, pas à remplacer une offre de prêt, une fiche de paie ou un avis médical.',
    'Un prêt de 320 000 $ à 6,5 % sur 30 ans donne une mensualité capital et intérêts de 2 022,62 $. La première année, les intérêts représentent 20 694,69 $ et le capital remboursé 3 576,72 $.',
    'Le salaire net retire les deux taux que vous saisissez. Le préréglage États-Unis (15 % et 7,65 %) fait passer 60 000 $ à 46 410 $. Il ne lit pas le barème de l’impôt. 175 cm et 72 kg donnent un IMC de 23,51, dans la bande OMS 18,5–24,9.',
  ],
  de: [
    'Die Rechner laufen im Browser und sind Planungshilfen. Sie ersetzen kein Kreditangebot, keine Gehaltsabrechnung und keine Diagnose.',
    'Ein Darlehen über 320.000 $ zu 6,5 % auf 30 Jahre kostet 2.022,62 $ im Monat für Zins und Tilgung. Im ersten Jahr entfallen 20.694,69 $ auf Zinsen und 3.576,72 $ auf Tilgung. Die Restschuld beträgt 316.423,28 $.',
    'Der Nettolohn zieht die beiden Prozentsätze ab, die Sie eintragen. Die US-Vorgabe (15 % und 7,65 %) macht aus 60.000 $ genau 46.410 $. Es gibt keinen Abruf der IRS-Steuertabelle. 175 cm und 72 kg ergeben einen BMI von 23,51 (WHO-Normalbereich 18,5–24,9).',
  ],
  ar: [
    'تعمل الحاسبات داخل المتصفح وتفيد في التقدير. ليست عرض قرض من البنك، ولا مسير راتب رسمي، ولا تشخيصًا طبيًا.',
    'قرض بمبلغ 320000 دولار بفائدة 6.5٪ لمدة 30 سنة قسطه الشهري من الأصل والفائدة 2022.62 دولارًا. في السنة الأولى تبلغ الفائدة 20694.69 دولارًا، ولا يُسدَّد من الأصل سوى 3576.72 دولارًا.',
    'صافي الراتب يطرح النسبتين اللتين تكتبهما أنت. الإعداد الأمريكي الافتراضي 15٪ و7.65٪ يحوّل 60000 دولار إلى 46410 دولارات، من غير الرجوع إلى شرائح الضريبة. طول 175 سم ووزن 72 كجم يعطيان مؤشر كتلة 23.51 ضمن نطاق منظمة الصحة العالمية 18.5–24.9.',
  ],
  hi: [
    'ये कैलकुलेटर ब्राउज़र में चलते हैं और योजना बनाने के लिए हैं। ये बैंक का लोन ऑफर, आधिकारिक सैलरी स्लिप या चिकित्सा निदान नहीं हैं।',
    '320,000 डॉलर का ऋण 6.5% पर 30 वर्ष के लिए मूल और ब्याज की मासिक किस्त 2,022.62 डॉलर है। पहले वर्ष ब्याज 20,694.69 डॉलर है और मूल केवल 3,576.72 डॉलर घटता है।',
    'नेट सैलरी आपके लिखे दो प्रतिशत घटाती है। अमेरिकी डिफ़ॉल्ट 15% और 7.65% पर 60,000 डॉलर बचकर 46,410 डॉलर होते हैं। यह IRS स्लैब नहीं देखता। 175 सेमी और 72 किलो पर BMI 23.51 है, WHO की सामान्य सीमा 18.5–24.9 के अंदर।',
  ],
};
