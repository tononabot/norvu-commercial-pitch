import fs from 'node:fs';
const html = fs.readFileSync('index.html', 'utf8');
const checks = [
  ['lang="es"', html.includes('lang="es"')],
  ['one h1', (html.match(/<h1\b/g) || []).length === 1],
  ['canonical to norvu.io', html.includes('rel="canonical" href="https://norvu.io/"')],
  ['meta refresh to norvu.io', /http-equiv="refresh"[^>]+https:\/\/norvu\.io\//i.test(html)],
  ['JS replace fallback', html.includes("window.location.replace('https://norvu.io/')")],
  ['JSON-LD', html.includes('application/ld+json')],
  ['accessible manual link', html.includes('href="https://norvu.io/"')],
  ['no fake testimonials', !/(testimonio|clientes que confían|logos? inventados?)/i.test(html)]
];
let ok = true;
for (const [name, pass] of checks) {
  console.log(`${pass ? '✓' : '✗'} ${name}`);
  ok &&= pass;
}
if (!ok) process.exit(1);
