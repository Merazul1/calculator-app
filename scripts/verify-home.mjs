import fs from 'node:fs';

const html = fs.readFileSync('dist/index.html', 'utf-8');
const titleMatch = html.match(/<title>(.*?)<\/title>/i);
const title = (titleMatch ? titleMatch[1] : '').replace(/&amp;/g, '&');
if (title.length < 50 || title.length > 60) {
  console.error(`Invalid title length (${title.length}): ${title}`);
  process.exit(1);
}

const schemas = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
if (schemas.length !== 1) {
  console.error(`Expected 1 JSON-LD script block, found ${schemas.length}`);
  process.exit(1);
}
const parsed = JSON.parse(schemas[0][1]);
if (!Array.isArray(parsed['@graph']) || parsed['@graph'].length !== 3) {
  console.error('Expected 3 @graph entities (WebSite, WebApplication, FAQPage)');
  process.exit(1);
}

for (const meta of ['property="og:image"', 'property="article:published_time"', 'property="article:modified_time"']) {
  if (!html.includes(meta)) {
    console.error(`Missing meta tag: ${meta}`);
    process.exit(1);
  }
}

for (const expected of [
  'Popular Tools',
  'BMI Calculator (Body Mass Index kg &amp; cm)',
  'Compound Interest Calculator',
  '$400,000 home, 20% down, 6.5% fixed, 30 years',
  'How accurate are SmartCalcLab',
  'How do I calculate a monthly mortgage payment with PITI?',
  'How is net take-home salary estimated from gross pay?',
  'Frequently Asked Questions',
  'Understanding Mortgage Amortization &amp; PITI (Principal, Interest, Taxes &amp; Insurance) — Complete 2026 Guide',
  'Gross Pay vs. Net Pay: Complete 2026 Paycheck &amp; Tax Withholding Breakdown',
  "How Car Financing &amp; Auto Loan APR Works: A Complete Buyer's Guide",
  'Available in Global Languages &amp; Regional Formats',
]) {
  if (!html.includes(expected)) {
    console.error(`Missing static HTML content: ${expected}`);
    process.exit(1);
  }
}

console.log('HOMEPAGE_VERIFIED_OK');
