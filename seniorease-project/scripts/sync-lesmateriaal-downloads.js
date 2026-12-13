#!/usr/bin/env node
/**
 * Kopieer lesmateriaal-PDF's naar private/lesmateriaal-downloads/
 * voor beveiligde fulfillment.
 *
 * Usage: node scripts/sync-lesmateriaal-downloads.js
 *
 * Versiebeleid: catalogus is v2. Bestaat v2 niet, val terug op v1 (tijdelijk).
 * Bestaat beide: altijd v2.
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const LM = path.join(ROOT, 'lesmateriaal');
const DEST = path.join(ROOT, 'private', 'lesmateriaal-downloads');

/** Mirrors lib/lesmateriaal-fulfillment PACKAGE_SOURCE (keep in sync). Alle bestandsnamen = v2. */
const PACKAGE_SOURCE = {
  'pakket-a': {
    folder: 'A-telefoon-tablet',
    lessons: [
      ['A1', 'A1-toestel-leren-kennen', 'SeniorEase-A1-Toestel-v2.pdf', 'SeniorEase-A1-Beamer-v2.pdf'],
      ['A2', 'A2-apps', 'SeniorEase-A2-Apps-v2.pdf', 'SeniorEase-A2-Beamer-v2.pdf'],
      ['A3', 'A3-wifi', 'SeniorEase-A3-Wifi-v2.pdf', 'SeniorEase-A3-Beamer-v2.pdf'],
      ['A4', 'A4-fotos', 'SeniorEase-A4-Fotos-v2.pdf', 'SeniorEase-A4-Beamer-v2.pdf'],
    ],
  },
  'pakket-b': {
    folder: 'B-computer',
    lessons: [
      ['B1', 'B1-muis-toetsenbord', 'SeniorEase-B1-Computer-bedienen-v2.pdf', 'SeniorEase-B1-Beamer-v2.pdf'],
      ['B2', 'B2-vensters', 'SeniorEase-B2-Werken-met-vensters-tabbladen-v2.pdf', 'SeniorEase-B2-Beamer-v2.pdf'],
      ['B3', 'B3-bestanden-mappen', 'SeniorEase-B3-Bestanden-opslaan-terugvinden-v2.pdf', 'SeniorEase-B3-Beamer-v2.pdf'],
      ['B4', 'B4-downloaden-printen', 'SeniorEase-B4-Downloaden-openen-printen-v2.pdf', 'SeniorEase-B4-Beamer-v2.pdf'],
    ],
  },
  'pakket-c': {
    folder: 'C-whatsapp',
    lessons: [
      ['C1', 'C1-berichten', 'SeniorEase-C1-Berichten-v2.pdf', 'SeniorEase-C1-Beamer-v2.pdf'],
      ['C2', 'C2-fotos-documenten', 'SeniorEase-C2-Fotos-Documenten-v2.pdf', 'SeniorEase-C2-Beamer-v2.pdf'],
      ['C3', 'C3-bellen-groepen', 'SeniorEase-C3-Bellen-Videobellen-v2.pdf', 'SeniorEase-C3-Beamer-v2.pdf'],
      ['C4', 'C4-privacy-fraude', 'SeniorEase-C4-Veilig-Prive-v2.pdf', 'SeniorEase-C4-Beamer-v2.pdf'],
    ],
  },
  'pakket-d': {
    folder: 'D-veilig-online',
    lessons: [
      ['D1', 'D1-nepberichten', 'SeniorEase-D1-Verdacht-Bericht-v2.pdf', 'SeniorEase-D1-Beamer-v2.pdf'],
      ['D2', 'D2-phishing-links-qr', 'SeniorEase-D2-Links-QR-v2.pdf', 'SeniorEase-D2-Beamer-v2.pdf'],
      ['D3', 'D3-whatsapp-sms-fraude', 'SeniorEase-D3-Telefoon-Helpdesk-v2.pdf', 'SeniorEase-D3-Beamer-v2.pdf'],
      ['D4', 'D4-veilig-betalen', 'SeniorEase-D4-Veilig-Betalen-v2.pdf', 'SeniorEase-D4-Beamer-v2.pdf'],
    ],
  },
  'pakket-e': {
    folder: 'E-digid',
    lessons: [
      ['E1', 'E1-digid', 'SeniorEase-E1-DigiD-v2.pdf', 'SeniorEase-E1-Beamer-v2.pdf'],
      ['E2', 'E2-mijnoverheid', 'SeniorEase-E2-MijnOverheid-v2.pdf', 'SeniorEase-E2-Beamer-v2.pdf'],
      ['E3', 'E3-gemeente-belastingdienst', 'SeniorEase-E3-Iets-Regelen-v2.pdf', 'SeniorEase-E3-Beamer-v2.pdf'],
      ['E4', 'E4-veilig-digid-berichten', 'SeniorEase-E4-Berichtenbox-Overheid-v2.pdf', 'SeniorEase-E4-Beamer-v2.pdf'],
    ],
  },
  'pakket-f-telefoon': {
    folder: 'F-internet-telefoon',
    lessons: [
      ['Ft1', 'Ft1-zoeken', 'SeniorEase-G1-Zoeken-internet-v2.pdf', 'SeniorEase-G1-Beamer-v2.pdf'],
      ['Ft2', 'Ft2-browser', 'SeniorEase-G2-Websites-tabbladen-v2.pdf', 'SeniorEase-G2-Beamer-v2.pdf'],
      ['Ft3', 'Ft3-qr-codes', 'SeniorEase-G3-QR-website-v2.pdf', 'SeniorEase-G3-Beamer-v2.pdf'],
      ['Ft4', 'Ft4-formulieren-downloads', 'SeniorEase-G4-Online-formulieren-v2.pdf', 'SeniorEase-G4-Beamer-v2.pdf'],
    ],
  },
  'pakket-f-computer': {
    folder: 'F-internet-computer',
    lessons: [
      ['Fc1', 'Fc1-zoeken-google', 'SeniorEase-F1-Zoeken-internet-v2.pdf', 'SeniorEase-F1-Beamer-v2.pdf'],
      ['Fc2', 'Fc2-websites-tabbladen', 'SeniorEase-F2-Websites-tabbladen-v2.pdf', 'SeniorEase-F2-Beamer-v2.pdf'],
      ['Fc3', 'Fc3-downloaden', 'SeniorEase-F3-Downloaden-internet-v2.pdf', 'SeniorEase-F3-Beamer-v2.pdf'],
      ['Fc4', 'Fc4-formulieren', 'SeniorEase-F4-Online-formulieren-v2.pdf', 'SeniorEase-F4-Beamer-v2.pdf'],
    ],
  },
  'pakket-g': {
    folder: 'G-ai',
    lessons: [
      // G1–G4 actieve distributie = goedgekeurde H1–H4 (fileIds blijven g*-)
      // Optioneel 5e element = bronfolder t.o.v. lesmateriaal/ (overschrijft package-folder)
      ['G1', 'H1-wat-kan-ai-voor-mij-doen', 'SeniorEase-H1-Wat-kan-AI-voor-mij-doen-v2.pdf', 'SeniorEase-H1-Beamer-v2.pdf', 'H-ai'],
      ['G2', 'H2-een-ai-assistent-gebruiken', 'SeniorEase-H2-Een-AI-assistent-gebruiken-v2.pdf', 'SeniorEase-H2-Beamer-v2.pdf', 'H-ai'],
      ['G3', 'H3-betere-vragen-stellen-aan-ai', 'SeniorEase-H3-Betere-vragen-stellen-aan-AI-v2.pdf', 'SeniorEase-H3-Beamer-v2.pdf', 'H-ai'],
      ['G4', 'H4-ai-antwoorden-controleren-en-veilig-gebruiken', 'SeniorEase-H4-AI-antwoorden-controleren-en-veilig-gebruiken-v2.pdf', 'SeniorEase-H4-Beamer-v2.pdf', 'H-ai'],
    ],
  },
};

/**
 * Prefer v2. Als v2 ontbreekt: tijdelijk v1 (tot die les is herbouwd).
 * Nooit v1 kiezen als v2 bestaat.
 */
function resolveSource(src) {
  if (fs.existsSync(src)) return { path: src, note: null };
  if (/-v2\.pdf$/i.test(src)) {
    const v1 = src.replace(/-v2\.pdf$/i, '-v1.pdf');
    if (fs.existsSync(v1)) {
      return { path: v1, note: `fallback-v1 ${path.relative(ROOT, v1)}` };
    }
  }
  if (/-v1\.pdf$/i.test(src)) {
    const v2 = src.replace(/-v1\.pdf$/i, '-v2.pdf');
    if (fs.existsSync(v2)) {
      return { path: v2, note: `prefer-v2 ${path.relative(ROOT, v2)}` };
    }
  }
  return { path: null, note: null };
}

function copyOne(src, dest) {
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  const { path: resolved, note } = resolveSource(src);
  if (!resolved) {
    console.warn('  MISS', path.relative(ROOT, src));
    return false;
  }
  if (note) console.log(' ', note);
  fs.copyFileSync(resolved, dest);
  console.log('  OK  ', path.relative(ROOT, dest));
  return true;
}

function main() {
  fs.mkdirSync(DEST, { recursive: true });
  let ok = 0;
  let miss = 0;
  for (const [slug, cfg] of Object.entries(PACKAGE_SOURCE)) {
    for (const lesson of cfg.lessons) {
      const [code, dir, printName, beamerName, folderOverride] = lesson;
      const id = code.toLowerCase();
      const sourceFolder = folderOverride || cfg.folder;
      const printSrc = path.join(LM, sourceFolder, dir, 'pdf', printName);
      const beamerSrc = path.join(LM, sourceFolder, dir, 'beamer', beamerName);
      const printDest = path.join(DEST, slug, `${id}-print.pdf`);
      const beamerDest = path.join(DEST, slug, `${id}-beamer.pdf`);
      if (copyOne(printSrc, printDest)) ok += 1;
      else miss += 1;
      if (copyOne(beamerSrc, beamerDest)) ok += 1;
      else miss += 1;
    }
  }
  console.log(`\nKlaar: ${ok} gekopieerd, ${miss} ontbrekend.`);

  // ChatGPT frozen ZIPs — bron buiten contentplan (die map staat in .vercelignore)
  const chatgptSrcDir = path.join(ROOT, 'private', 'chatgpt-klant-zips');
  const chatgptDestDir = path.join(DEST, 'chatgpt');
  const chatgptZips = [
    'SeniorEase-ChatGPT-Een-praktische-uitleg-Les-1.zip',
    'SeniorEase-ChatGPT-Een-praktische-uitleg-Les-2.zip',
    'SeniorEase-ChatGPT-Een-praktische-uitleg-Les-3.zip',
    'SeniorEase-ChatGPT-Een-praktische-uitleg-Les-4.zip',
    'SeniorEase-ChatGPT-Een-praktische-uitleg-Les-5.zip',
    'SeniorEase-ChatGPT-Een-praktische-uitleg-Les-6.zip',
    'SeniorEase-ChatGPT-Een-praktische-uitleg-Les-7.zip',
    'SeniorEase-ChatGPT-Een-praktische-uitleg-Les-8.zip',
    'SeniorEase-ChatGPT-Compleet-uitlegpakket.zip',
    'SeniorEase-ChatGPT-Organisatiepakket-een-locatie.zip',
    'SeniorEase-ChatGPT-Compleet-lespakket.zip',
  ];
  let chatgptOk = 0;
  let chatgptMiss = 0;
  fs.mkdirSync(chatgptDestDir, { recursive: true });
  for (const name of chatgptZips) {
    const src = path.join(chatgptSrcDir, name);
    const dest = path.join(chatgptDestDir, name);
    if (!fs.existsSync(src)) {
      console.warn('  MISS chatgpt', name);
      chatgptMiss += 1;
      continue;
    }
    fs.copyFileSync(src, dest);
    console.log('  OK   chatgpt/', name);
    chatgptOk += 1;
  }
  console.log(`ChatGPT ZIPs: ${chatgptOk} gekopieerd, ${chatgptMiss} ontbrekend.`);
  if (chatgptMiss > 0) {
    console.error(
      'VEREIST: ChatGPT frozen ZIPs ontbreken in private/chatgpt-klant-zips/ (niet contentplan — die is .vercelignore).',
    );
    process.exitCode = 1;
  } else if (process.env.VERCEL) {
    // Bron-ZIPs zijn na sync niet meer nodig in de serverless bundle (limiet 250MB).
    try {
      fs.rmSync(chatgptSrcDir, { recursive: true, force: true });
      console.log('  Vercel: bronmap private/chatgpt-klant-zips/ verwijderd na sync (bundle-grootte).');
    } catch (err) {
      console.warn('  Vercel: kon chatgpt-klant-zips niet opruimen:', err && err.message);
    }
  }

  // A+B moeten altijd compleet zijn (live betaalde pakketten). Overige missers: waarschuwing.
  const requiredOk = ['pakket-a', 'pakket-b'].every((slug) => {
    const cfg = PACKAGE_SOURCE[slug];
    return cfg.lessons.every((lesson) => {
      const [, dir, printName, beamerName, folderOverride] = lesson;
      const sourceFolder = folderOverride || cfg.folder;
      const printSrc = path.join(LM, sourceFolder, dir, 'pdf', printName);
      const beamerSrc = path.join(LM, sourceFolder, dir, 'beamer', beamerName);
      return resolveSource(printSrc).path && resolveSource(beamerSrc).path;
    });
  });
  if (!requiredOk) {
    console.error('VEREIST: pakket-a en pakket-b moeten volledig aanwezig zijn.');
    process.exitCode = 1;
  } else if (miss > 0) {
    console.warn('Niet-vereiste pakketten incompleet — build gaat door.');
    process.exitCode = 0;
  }
}

main();
