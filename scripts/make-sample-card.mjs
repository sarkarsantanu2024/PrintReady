// Builds public/samples/sample-id-card.pdf: a made-up student's card in the
// layout PrintReady reads (orange header, photo on the left, labelled rows).
// Run: node scripts/make-sample-card.mjs <avatar.png> [out.pdf] [name] [guardian]
import { readFile, writeFile } from 'node:fs/promises';
import { PDFDocument, StandardFonts, rgb } from 'pdf-lib';

const doc = await PDFDocument.create();
const page = doc.addPage([595.28, 841.89]);
const font = await doc.embedFont(StandardFonts.Helvetica);
const bold = await doc.embedFont(StandardFonts.HelveticaBold);
const photo = await doc.embedPng(await readFile(process.argv[2]));

const cx = 60, cy = 520, cw = 475, ch = 250;
page.drawRectangle({ x: cx, y: cy, width: cw, height: ch, borderColor: rgb(0.8, 0.8, 0.8), borderWidth: 1 });
page.drawRectangle({ x: cx, y: cy + ch - 50, width: cw, height: 50, color: rgb(0.91, 0.49, 0.18) });
page.drawText('SAMPLE CARD', { x: cx + 165, y: cy + ch - 26, size: 16, font: bold, color: rgb(1, 1, 1) });
page.drawText('Made-up details for trying PrintReady. Not a real person.', { x: cx + 165, y: cy + ch - 42, size: 8, font, color: rgb(1, 1, 1) });
page.drawImage(photo, { x: cx + 20, y: cy + 30, width: 120, height: 150 });

const rows = [
  ['Name', process.argv[4] ?? 'Riya Sen'],
  ['Center Name', 'Sample Centre'],
  ['Phone No', '98300 00000'],
  ['Address', '12 Example Road, Kolkata'],
  ['Guardians Name', process.argv[5] ?? 'Arun Sen'],
];
let y = cy + 165;
for (const [label, value] of rows) {
  page.drawText(`${label} :`, { x: cx + 165, y, size: 11, font: bold, color: rgb(0.25, 0.25, 0.25) });
  page.drawText(value, { x: cx + 275, y, size: 11, font, color: rgb(0.1, 0.1, 0.1) });
  y -= 30;
}
const out = process.argv[3] ?? 'public/samples/sample-id-card.pdf';
await writeFile(out, await doc.save());
console.log('wrote', out);
