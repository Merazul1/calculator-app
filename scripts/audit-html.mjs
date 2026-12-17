import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.resolve(__dirname, '..', 'dist');

const tools = ['loan', 'salary', 'autoloan', 'currency', 'bmi', 'compound', 'percentage'];

console.log('--- AUDITING ALL 7 PRERENDERED HTML FILES ---');
let allPassed = true;

for (const tool of tools) {
  const filePath = path.resolve(distDir, `${tool}.html`);
  if (!fs.existsSync(filePath)) {
    console.error(`MISSING FILE: ${filePath}`);
    allPassed = false;
    continue;
  }
  const html = fs.readFileSync(filePath, 'utf-8');

  const titleMatch = html.match(/<title>(.*?)<\/title>/i);
  const title = titleMatch ? titleMatch[1] : '';

  const descMatch = html.match(/<meta name="description" content="(.*?)"/i);
  const desc = descMatch ? descMatch[1] : '';

  const canonicalMatch = html.match(/<link rel="canonical" href="(.*?)"/i);
  const canonical = canonicalMatch ? canonicalMatch[1] : '';

  const h1Matches = html.match(/<h1[\s\S]*?<\/h1>/gi) || [];
  const h1Text = h1Matches.map(m => m.replace(/<[^>]+>/g, '').trim());

  const cleanText = html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  const wordCount = cleanText.split(' ').length;

  const hasFaqJsonLd = html.includes('"@type": "FAQPage"') || html.includes('"@type":"FAQPage"');

  console.log(`\nTool: /${tool}`);
  console.log(`  Title (${title.length} chars): ${title}`);
  console.log(`  Desc (${desc.length} chars): ${desc}`);
  console.log(`  Canonical: ${canonical}`);
  console.log(`  H1 count: ${h1Matches.length} -> ${JSON.stringify(h1Text)}`);
  console.log(`  Visible Word Count: ${wordCount}`);
  console.log(`  FAQ JSON-LD: ${hasFaqJsonLd ? 'YES' : 'NO'}`);

  if (title.length < 40 || title.length > 65) {
    console.warn(`  [WARNING] Title length out of range: ${title.length}`);
  }
  if (desc.length < 120 || desc.length > 165) {
    console.warn(`  [WARNING] Description length out of range: ${desc.length}`);
  }
  if (h1Matches.length !== 1) {
    console.error(`  [ERROR] Page does not have exactly one H1! Count = ${h1Matches.length}`);
    allPassed = false;
  }
  if (wordCount < 1000) {
    console.error(`  [ERROR] Word count is under 1,000 words! Count = ${wordCount}`);
    allPassed = false;
  }
  if (tool === 'loan' && h1Text[0] !== 'Loan Calculator') {
    console.error(`  [ERROR] /loan H1 must be 'Loan Calculator', got '${h1Text[0]}'`);
    allPassed = false;
  }
}

console.log('\n--- AUDITING MULTILINGUAL & HREFLANG INTEGRATION ---');
const loanHtml = fs.readFileSync(path.resolve(distDir, 'loan.html'), 'utf-8');
const esLoanHtml = fs.readFileSync(path.resolve(distDir, 'es/loan.html'), 'utf-8');
const esCompoundHtml = fs.readFileSync(path.resolve(distDir, 'es/compound.html'), 'utf-8');
const esIndexFundsHtml = fs.readFileSync(path.resolve(distDir, 'es/calculadora-fondos-indexados.html'), 'utf-8');

for (const [slug, html] of [['es/loan', esLoanHtml], ['es/compound', esCompoundHtml], ['es/calculadora-fondos-indexados', esIndexFundsHtml]]) {
  const titleM = html.match(/<title>(.*?)<\/title>/i)?.[1] || '';
  const descM = html.match(/<meta name="description" content="(.*?)"/i)?.[1] || '';
  const h1M = (html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/gi) || []).map(m => m.replace(/<[^>]+>/g, '').trim());
  const canonM = html.match(/<link rel="canonical" href="([^"]+)"/i)?.[1] || '';
  const clean = html.replace(/<script[\s\S]*?<\/script>/gi, ' ').replace(/<style[\s\S]*?<\/style>/gi, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  console.log(`\n/${slug}: words=${clean.split(' ').length}, title(${titleM.length})="${titleM}", desc(${descM.length})="${descM}", H1=${JSON.stringify(h1M)}, canon=${canonM}`);
  if (h1M.length !== 1 || clean.split(' ').length < 900) {
    console.error(`[ERROR] /${slug} failed H1 or word count check`);
    allPassed = false;
  }
}

const loanHreflang = [...loanHtml.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)].map(m => `${m[1]} -> ${m[2]}`);
console.log('loan.html hreflang tags count:', loanHreflang.length);
loanHreflang.forEach(h => console.log('  ', h));

const esLoanHreflang = [...esLoanHtml.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)].map(m => `${m[1]} -> ${m[2]}`);
console.log('es/loan.html hreflang tags count:', esLoanHreflang.length);
const esCanonMatch = esLoanHtml.match(/<link rel="canonical" href="([^"]+)"/);
console.log('es/loan.html canonical:', esCanonMatch ? esCanonMatch[1] : 'NONE');

if (loanHreflang.length !== 3) {
  console.error(`[ERROR] Expected 3 indexable hreflang tags on loan.html (en, es, x-default), got ${loanHreflang.length}`);
  allPassed = false;
}
if (!esCanonMatch || esCanonMatch[1] !== 'https://smartcalclab.com/es/loan') {
  console.error(`[ERROR] es/loan.html canonical mismatch, got ${esCanonMatch?.[1]}`);
  allPassed = false;
}

for (const slug of ['loan.html', 'es/loan.html', 'es/compound.html', 'es/calculadora-fondos-indexados.html', 'es.html', 'methodology.html']) {
  const html = fs.readFileSync(path.resolve(distDir, slug), 'utf-8');
  if (!html.includes('content="index, follow')) {
    console.error(`[ERROR] Indexable page ${slug} is missing index, follow robots meta!`);
    allPassed = false;
  }
}

for (const slug of ['privacy.html', 'terms.html', 'disclaimer.html', 'contact.html']) {
  const html = fs.readFileSync(path.resolve(distDir, slug), 'utf-8');
  if (!html.includes('content="noindex, follow"')) {
    console.error(`[ERROR] Noindex page ${slug} is missing noindex, follow robots meta!`);
    allPassed = false;
  }
}

for (const removed of ['de/loan.html', 'es/salary.html', 'pt/compound.html', 'fr.html']) {
  if (fs.existsSync(path.resolve(distDir, removed))) {
    console.error(`[ERROR] Dropped thin page ${removed} still exists in dist!`);
    allPassed = false;
  }
}

if (allPassed) {
  console.log('\n✅ ALL 7 CALCULATOR PAGES FULLY PASSED SEO & AD-SENSE STANDARDS!');
} else {
  console.error('\n❌ SOME AUDIT CHECKS FAILED');
  process.exit(1);
}
