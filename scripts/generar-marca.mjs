// Genera los favicons (public/) y las imágenes para compartir en redes (public/og/).
// Uso: node scripts/generar-marca.mjs   (solo hace falta repetirlo si cambia el logo o la foto)
import { mkdirSync, writeFileSync } from 'node:fs';
import sharp from 'sharp';

const FONDO = '#f0e4c5';
const LOGO = 'src/images/47C.png';

// La "ë" con espigas del logo, sobre el crema de la marca.
const recorte = await sharp(LOGO).extract({ left: 745, top: 20, width: 264, height: 372 }).png().toBuffer();
const letra = await sharp(recorte).trim().png().toBuffer();
const icono = async (lado, margen) => {
  const alto = Math.round(lado * (1 - 2 * margen));
  const dentro = await sharp(letra).resize(alto, alto, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer();
  return sharp({ create: { width: lado, height: lado, channels: 4, background: FONDO } }).composite([{ input: dentro }]).png().toBuffer();
};

writeFileSync('public/apple-touch-icon.png', await icono(180, 0.12));
writeFileSync('public/icon-192.png', await icono(192, 0.12));
writeFileSync('public/icon-512.png', await icono(512, 0.18));

// .ico con un PNG de 48 px adentro.
const png = await icono(48, 0.04);
const cabecera = Buffer.alloc(22);
cabecera.writeUInt16LE(1, 2);
cabecera.writeUInt16LE(1, 4);
cabecera.writeUInt8(48, 6);
cabecera.writeUInt8(48, 7);
cabecera.writeUInt16LE(1, 10);
cabecera.writeUInt16LE(32, 12);
cabecera.writeUInt32LE(png.length, 14);
cabecera.writeUInt32LE(22, 18);
writeFileSync('public/favicon.ico', Buffer.concat([cabecera, png]));

mkdirSync('public/og', { recursive: true });
const og = (origen, top, destino) =>
  sharp(origen).extract({ left: 0, top, width: 1200, height: 630 }).jpeg({ quality: 82, mozjpeg: true }).toFile(`public/og/${destino}`);
await og('src/images/favorites/pan-de-chocolate.jpg', 1010, 'pan-de-chocolate-buke.jpg');
await og('src/images/favorites/lasagna-casera.jpg', 800, 'lasagna-casera-buke.jpg');
