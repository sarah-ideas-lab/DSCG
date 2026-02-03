import fs from 'fs';
import path from 'path';

const filePath = path.join(process.cwd(), 'src/planComptable.js');
const rawContent = fs.readFileSync(filePath, 'utf8');

const lines = rawContent.split('\n');
const accounts = [];

const compteRegex = /compte:\s*'([^']+)'/;
// Capture everything after libelle: ' until the end of the line, we'll clean it up manually
const libelleStartRegex = /libelle:\s*'(.*)/;

for (const line of lines) {
    const compteMatch = line.match(compteRegex);
    const libelleMatch = line.match(libelleStartRegex);

    if (compteMatch && libelleMatch) {
        let compte = compteMatch[1];
        let rawLibelle = libelleMatch[1];

        // Clean up the end of the line to find the actual string content
        // It usually ends with ' }, or ' } or '
        // But since the string itself might contain ', we have to be careful.
        // Based on the file, lines mostly end with ' }, or ' } or just ' if properly formed (but they aren't).
        // However, looking at the broken lines: 'Écart d'équivalence' },
        // The pattern seems to be: starts with ' and ends with quote + optional space + brace + comma/space

        // Let's assume the LAST quote on the line is the closing quote (before the object closing syntax)

        let lastQuoteIndex = rawLibelle.lastIndexOf("'");

        // Check if there are chars after the last quote that look like object closing
        const suffix = rawLibelle.substring(lastQuoteIndex);
        if (suffix.includes('}') || suffix.includes(',')) {
            // This is likely the closing quote
        } else {
            // Logic fallback
        }

        // Simpler approach: match the known suffix structure
        // The lines look like: ... libelle: 'STUFF' },
        // So we strip the trailing ` },` or ` }` or `,` 

        let cleanedLibelle = rawLibelle.trim();
        if (cleanedLibelle.endsWith("},")) {
            cleanedLibelle = cleanedLibelle.substring(0, cleanedLibelle.length - 2).trim();
        } else if (cleanedLibelle.endsWith("}")) {
            cleanedLibelle = cleanedLibelle.substring(0, cleanedLibelle.length - 1).trim();
        }

        // Now remove the trailing quote
        if (cleanedLibelle.endsWith("'")) {
            cleanedLibelle = cleanedLibelle.substring(0, cleanedLibelle.length - 1);
        }

        // Now escape single quotes inside the string
        cleanedLibelle = cleanedLibelle.replace(/'/g, "\\'");

        accounts.push({ compte, libelle: cleanedLibelle });
    }
}

console.log(`Processing ${lines.length} lines...`);

const newContent = `export const planComptable = [
${accounts.map(acc => `  { compte: '${acc.compte}', libelle: '${acc.libelle}' },`).join('\n')}
];
`;

try {
    fs.writeFileSync(path.join(process.cwd(), 'src/fixed_planComptable.js'), newContent);
    console.log('Successfully wrote to src/fixed_planComptable.js');
} catch (err) {
    console.error('Error writing file:', err);
}
