import { build } from 'esbuild';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.resolve(__dirname, '../../Resources/3D');

fs.rmSync(outDir, { recursive: true, force: true });
fs.mkdirSync(outDir, { recursive: true });

await build({
  entryPoints: [path.join(__dirname, 'src/main.js')],
  outdir: outDir,
  bundle: true,
  splitting: true,
  format: 'esm',
  minify: true,
  sourcemap: false,
  target: ['safari15', 'es2022'],
  entryNames: 'app',
  chunkNames: 'chunks/[name]-[hash]',
  logLevel: 'info',
});

fs.copyFileSync(path.join(__dirname, 'index.html'), path.join(outDir, 'index.html'));
fs.copyFileSync(path.join(__dirname, 'styles.css'), path.join(outDir, 'styles.css'));

const threePkg = JSON.parse(fs.readFileSync(path.join(__dirname, 'node_modules/three/package.json'), 'utf8'));
const threeLicense = fs.readFileSync(path.join(__dirname, 'node_modules/three/LICENSE'), 'utf8');
const notice = [
  'Third-Party Licenses for XRG 3D Mode',
  '====================================',
  '',
  `Three.js (v${threePkg.version}) — MIT License`,
  '-------------------------------------------',
  threeLicense,
].join('\n');
fs.writeFileSync(path.join(outDir, 'THIRD_PARTY_LICENSES.txt'), notice, 'utf8');

console.log(`Built XRG 3D web assets into ${outDir}`);
