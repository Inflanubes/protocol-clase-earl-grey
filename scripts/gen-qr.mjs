// scripts/gen-qr.mjs — genera el QR de /lab una vez; el SVG se commitea.
import { writeFileSync } from 'node:fs';
import QRCode from 'qrcode';
const svg = await QRCode.toString('https://protocol418.com/lab', {
  type: 'svg', margin: 1,
  color: { dark: '#F0EBE2', light: '#00000000' },
});
writeFileSync('public/qr-lab.svg', svg);
console.log('public/qr-lab.svg listo');
