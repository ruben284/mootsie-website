// Bouwt de site: vult src/index.html met de teksten uit content/home.json en zet alles in dist/.
// Geen afhankelijkheden; draait met Node 18 of nieuwer:  node scripts/bouwen.mjs
import { readFileSync, writeFileSync, mkdirSync, rmSync, cpSync } from 'node:fs';
import { execSync } from 'node:child_process';

const inhoud = JSON.parse(readFileSync('content/home.json', 'utf8'));
let html = readFileSync('src/index.html', 'utf8');

const fouten = [];
const esc = (v) => String(v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const haal = (pad) => pad.split('.').reduce((o, k) => (o == null ? undefined : o[k]), inhoud);

// Uitslag van de voorbeeldmotie: besluit, icoon en oordeel volgen uit de zetels.
const voor = Number(haal('demo.zetels_voor'));
const tegen = Number(haal('demo.zetels_tegen'));
if (!Number.isInteger(voor) || !Number.isInteger(tegen) || voor < 0 || tegen < 0 || voor + tegen > 150) {
  fouten.push('demo.zetels_voor en demo.zetels_tegen moeten hele getallen zijn die samen hooguit 150 zijn');
}
const aangenomen = voor > tegen;
const afgeleid = {
  'demo.besluit': aangenomen ? 'Aangenomen' : 'Verworpen',
  'demo.besluit_icoon': aangenomen ? 'M5 12.5l4.5 4.5L19 7.5' : 'M6 6l12 12M18 6L6 18',
  'demo.oordeel': aangenomen ? 'net als de meerderheid van de Kamer' : 'maar de meerderheid van de Kamer stemde tegen',
};

html = html.replace(/\{\{([a-z0-9_.]+)\}\}/g, (_, pad) => {
  const waarde = pad in afgeleid ? afgeleid[pad] : haal(pad);
  if (waarde === undefined || waarde === null || String(waarde).trim() === '') {
    fouten.push(`veld "${pad}" is leeg of ontbreekt in content/home.json`);
    return '';
  }
  return esc(waarde);
});

if (fouten.length) {
  console.error('De site is niet gebouwd:\n- ' + fouten.join('\n- '));
  process.exit(1);
}

rmSync('dist', { recursive: true, force: true });
mkdirSync('dist', { recursive: true });
cpSync('public', 'dist', { recursive: true });
writeFileSync('dist/index.html', html);

// versie.txt laat zien welke commit online staat (gebruikt door de knop "Site publiceren").
let versie = process.env.COMMIT_REF || '';
if (!versie) { try { versie = execSync('git rev-parse HEAD').toString().trim(); } catch { versie = 'onbekend'; } }
writeFileSync('dist/versie.txt', versie + '\n');
console.log('Gebouwd naar dist/ (versie ' + versie.slice(0, 7) + ')');
