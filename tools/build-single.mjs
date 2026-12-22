// אורז את כל המשחק לקובץ HTML אחד: npm i esbuild && node tools/build-single.mjs out.html
import { build } from 'esbuild'; import fs from 'node:fs';
const b64 = f => fs.readFileSync(f).toString('base64');
const js = (await build({ entryPoints: ['js/main.js'], bundle: true, format: 'iife', minify: true, charset: 'utf8', write: false, define: { 'import.meta.url': '"about:blank"' } })).outputFiles[0].text.replace(/<\/script/gi, '<\\/script');
const css = fs.readFileSync('css/style.css', 'utf8').replace(/url\(\.\.\/(fonts\/[^)]+)\)/g, (_, f) => `url(data:font/woff2;base64,${b64(f)})`);
const voice = Object.fromEntries(fs.readdirSync('assets/voice').map(f => [f.slice(0, -4), b64('assets/voice/' + f)]));
let h = fs.readFileSync('index.html', 'utf8'); const put = (a, b) => { if (!h.includes(a)) throw new Error('missing ' + a); h = h.replace(a, () => b); };
put('<link rel="manifest" href="manifest.webmanifest">\n', ''); put('<link rel="apple-touch-icon" href="icons/icon-192.png">\n', '');
put('href="icons/icon-192.png"', `href="data:image/png;base64,${b64('icons/icon-192.png')}"`);
put('<link rel="stylesheet" href="css/style.css">', `<style>${css}</style>`);
put('<script type="module" src="js/main.js"></script>', `<script>globalThis.VOICE_DATA=${JSON.stringify(voice)}</script>\n<script>${js}</script>`);
fs.writeFileSync(process.argv[2], h); console.log((h.length / 1e6).toFixed(2) + 'MB');
