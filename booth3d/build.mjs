// รวมทุกอย่างเป็น index.html ไฟล์เดียว เปิดได้ทั้งบนเว็บและจากเครื่องโดยไม่ต้องต่ออินเทอร์เน็ต
// วิธีใช้: npm install แล้ว node build.mjs
import { build } from 'esbuild';
import { readFileSync as r, writeFileSync as w } from 'node:fs';
const b64 = (f) => r(f).toString('base64');
const js = (await build({ entryPoints: ['src/main.js'], bundle: true, minify: true, format: 'iife', target: 'es2020', write: false, legalComments: 'inline', charset: 'utf8', loader: { '.webp': 'dataurl' } })).outputFiles[0].text;
const face = (fam, wt, f) => `@font-face{font-family:${fam};font-weight:${wt};font-display:swap;src:url(data:font/woff2;base64,${b64(`src/assets/${f}.woff2`)})}`;
const css = [face('Prompt', 500, 'Prompt-Medium'), face('Prompt', 600, 'Prompt-SemiBold'), face('Sarabun', 400, 'Sarabun-Regular'), face('Sarabun', 500, 'Sarabun-Medium'), r('src/style.css', 'utf8')].join('\n');
const html = r('src/template.html', 'utf8').replace('/*CSS*/', () => css).replace('/*CREST*/', () => `data:image/webp;base64,${b64('src/assets/crest.webp')}`).replace('/*JS*/', () => js.replace(/<\/script/g, '<\\/script'));
w('index.html', html); console.log('index.html', Math.round(html.length / 1024), 'KB');
