import { readFileSync, existsSync, statSync } from 'node:fs';
import { resolve } from 'node:path';

const root = process.cwd();
const errors = [];
const checks = [];

function assert(condition, message) {
  if (condition) {
    checks.push(`PASS: ${message}`);
  } else {
    errors.push(`FAIL: ${message}`);
  }
}

const indexPath = resolve(root, 'index.html');
const cssPath = resolve(root, 'assets/css/main.css');
const jsPath = resolve(root, 'assets/js/main.js');

assert(existsSync(indexPath), 'index.html exists');
assert(existsSync(cssPath), 'assets/css/main.css compiled output exists');
assert(existsSync(jsPath), 'assets/js/main.js exists');

if (existsSync(cssPath)) {
  const cssSize = statSync(cssPath).size;
  assert(cssSize > 1000, `Compiled CSS is non-empty (${cssSize} bytes)`);
}

if (existsSync(indexPath)) {
  const html = readFileSync(indexPath, 'utf8');

  const requiredTokens = [
    'Linh Nguyen Van',
    'nguyenvanlinh041298@gmail.com',
    'linkedin.com/in/linhnv041298',
    'Autonomous SDLC Multi-Agent Orchestration Harness',
    'ONE Tech Stop Vietnam',
    'Kozocom Vietnam',
    'CMS - ONE Line',
    'Cargo Release',
    'Shipping Instruction - ONE',
    'Quick Booking - ONE',
    'Duy Tan University',
    'C2 Academy',
    'Prompt Design in Vertex AI Skill Badge',
    'Build Real World AI Applications with Gemini and Imagen Skill Badge'
  ];

  for (const token of requiredTokens) {
    assert(html.includes(token), `index.html contains "${token}"`);
  }

  assert(html.includes('assets/css/main.css'), 'index.html links compiled CSS');
  assert(html.includes('assets/js/main.js'), 'index.html links main JS');
  assert(/<main[\s>]/.test(html), 'index.html uses semantic <main> landmark');
  assert(/<header[\s>]/.test(html), 'index.html uses semantic <header> landmark');
  assert(/<footer[\s>]/.test(html), 'index.html uses semantic <footer> landmark');
  assert(/<meta\s+name="description"/.test(html), 'index.html includes SEO meta description');
}

for (const line of checks) {
  console.log(line);
}

if (errors.length > 0) {
  console.error('\nVerification failed:');
  for (const err of errors) {
    console.error(err);
  }
  process.exit(1);
}

console.log(`\nAll ${checks.length} harness checks passed.`);
