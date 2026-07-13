import fs from 'node:fs';
const html=fs.readFileSync('index.html','utf8');
const checks=[
  ['lang="es"',html.includes('lang="es"')],
  ['one h1',(html.match(/<h1\b/g)||[]).length===1],
  ['canonical',html.includes('rel="canonical"')],
  ['JSON-LD',html.includes('application/ld+json')],
  ['skip link',html.includes('skip-link')],
  ['download pptx',html.includes('Norvu-plan-comercial.pptx')],
  ['no fake testimonials',!/(testimonio|clientes que confían|logos? inventados?)/i.test(html)]
];
let ok=true; for (const [name,pass] of checks){console.log(`${pass?'✓':'✗'} ${name}`); ok&&=pass;} if(!ok) process.exit(1);
