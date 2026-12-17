import { cpSync, mkdirSync, writeFileSync, rmSync } from 'node:fs';
import { relative, sep } from 'node:path';

const out = new URL('../out/', import.meta.url);
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });

// Keep the visual study, unused models and source manifests in version history only.
const excluded = new Set([
  'media/project-detail-reference', 'media/project-index',
  'reference-content.json', 'portrait-model.js', 'media/portrait.glb',
  'media/portrait-static.png', 'main.js', 'spiral.js'
]);
cpSync('portfolio-static', out, {
  recursive: true,
  filter(src) {
    const file = relative('portfolio-static', src).split(sep).join('/');
    if (file.startsWith('media/reference/'))
      return file === 'media/reference/simon-hathaway.glb' || file === 'media/reference/simon-render-fallback.png';
    if (file.startsWith('media/') && file.endsWith('.json')) return false;
    if (file.startsWith('media/portraits/') && /\.[a-z]+$/i.test(file))
      return file === 'media/portraits/2026-10-26/rin-portrait-user-final-v2.jpg';
    return !excluded.has(file);
  }
});
writeFileSync(new URL('.nojekyll', out), '');
console.log('Portfolio static export ready in out/');
