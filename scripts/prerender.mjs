import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const ssrEntryPath = path.join(rootDir, 'dist-ssr', 'entry-server.js');

const template = fs.readFileSync(path.join(distDir, 'index.html'), 'utf-8');
const { render } = await import(pathToFileURL(ssrEntryPath).href);

const routes = [
  { url: '/', outFile: path.join(distDir, 'index.html') },
  { url: '/privacy/', outFile: path.join(distDir, 'privacy', 'index.html') },
];

for (const route of routes) {
  const { html, head } = render(route.url);
  const finalHtml = template
    .replace('<!--app-head-->', head)
    .replace('<!--app-html-->', html);

  fs.mkdirSync(path.dirname(route.outFile), { recursive: true });
  fs.writeFileSync(route.outFile, finalHtml, 'utf-8');
  console.log(`Prerendered ${route.url} -> ${path.relative(rootDir, route.outFile)} (${finalHtml.length} bytes)`);
}

fs.rmSync(path.join(rootDir, 'dist-ssr'), { recursive: true, force: true });
