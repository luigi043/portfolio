const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const portuguese = require('../js/translations-pt.js');

// Names, technologies and terms that read the same in Portuguese.
const unchanged = new Set([
    'Luiz Fehlberg', 'Android', 'Freelance', 'Insurex', 'Porto, Portugal', 'Email', 'cluiz4003@outlook.pt',
    'React', 'Angular', 'Node.js', 'Spring Boot', 'C# / .NET', 'Laravel', 'Kotlin', 'Jetpack Compose', 'Python', 'Java',
    'Docker', 'Arduino', 'ASP.NET Web Forms', 'WCF', 'SQL Server', 'FusionCharts', 'PHP / Laravel', 'JavaScript',
    'TypeScript', 'SQL', 'HTML/CSS', 'Redshift III Innovation, Lda', 'JNCQUOI Beach Club · Comporta',
    'El Corte Inglés — Grandes Armazéns S.A.', 'PWS — Soluções e Recursos Logística, Lda', 'Barman',
    'JNCQUOI Beach Club, Algarve', 'POS', 'Hotel Vila Galé Nep Kids, Albufeira', 'Jul 2023', 'SAL — Comporta Soul, Lda',
    'BK Portugal, S.A. (Burger King)', 'Stock', '2019 – 2024 · Beja, Portugal', 'Adobe Creative Suite', 'Coursera · IBM',
    'Google UX Design', 'Coursera · Google', 'Figma', 'Board Infinity', '.NET Framework', 'C#', 'React.js', 'JavaScript ES6+',
    'C# · ASP.NET Core · React · TypeScript · Node.js · PostgreSQL · Git',
    'Kotlin · Jetpack Compose · Laravel · MySQL · Docker', 'Angular · Spring Boot · Python · MongoDB',
    'LinkedIn', 'GitHub',
]);

const root = path.resolve(__dirname, '..');
const body = fs.readFileSync(path.join(root, 'index.html'), 'utf8')
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<script\b[\s\S]*?<\/script>/g, '')
    .replace(/^[\s\S]*?<body>/, '')
    // Project names and technology lists come from the catalogue and stay as written.
    .replace(/<p class="project-stack">[\s\S]*?<\/p>/g, '')
    .replace(/(<div class="project-content">\s*)<h3>[\s\S]*?<\/h3>/g, '$1');
const decode = (text) => text.replace(/&amp;/g, '&').replace(/&copy;/g, '©').replace(/&#39;/g, "'").replace(/\s+/g, ' ').trim();
const isCovered = (text) => unchanged.has(text)
    || Object.hasOwn(portuguese.text, text)
    || portuguese.patterns.some(([pattern]) => pattern.test(text));

test('every homepage text and accessible name has a Portuguese version', () => {
    const texts = body.split(/<[^>]+>/).map(decode);
    const names = Array.from(body.matchAll(/\s(?:aria-label|placeholder|title|alt)="([^"]*)"/g), (match) => decode(match[1]));
    const missing = [...texts, ...names].filter((text) => /\p{L}/u.test(text) && !isCovered(text));
    assert.deepEqual([...new Set(missing)], []);
});

test('the homepage carries no archived markup', () => {
    const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
    const comments = html.match(/<!--[\s\S]*?-->/g) || [];
    assert.deepEqual(comments.filter((comment) => /<\w/.test(comment.slice(4))), []);
});
