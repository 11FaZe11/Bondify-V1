import type { Site } from '../types';
import { escapeHtml, renderSite } from './render';
import { SITE_CSS } from './siteCss';

const FONT_LINK =
  'https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600;9..40,700&family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&family=Inter:wght@400;500;600;700&family=Manrope:wght@500;600;700;800&display=swap';

export function generateHtml(site: Site): string {
  const title = site.name.trim() || 'My website';
  const font = ['modern', 'editorial', 'minimal'].includes(site.font) ? site.font : 'modern';
  return `<!doctype html>
<!-- Built with Bondify by Abdo Zakaria — +2011007589099 — abdozakaria0106@gmail.com -->
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${escapeHtml(title)}</title>
  <meta name="description" content="${escapeHtml(title)} — built with Bondify." />
  <meta name="author" content="Abdo Zakaria" />
  <meta name="generator" content="Bondify" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="${FONT_LINK.replace(/&/g, '&amp;')}" rel="stylesheet" />
  <style>
${SITE_CSS}
  </style>
</head>
<body>
<main class="nb-page nb-font-${font}">
${renderSite(site)}
</main>
</body>
</html>
`;
}

function fileNameFor(site: Site): string {
  const base = site.name
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[^\w\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .slice(0, 48);
  return `${base || 'bondify-site'}.html`;
}

export function downloadHtml(site: Site): void {
  const html = generateHtml(site);
  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = fileNameFor(site);
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 2000);
}

export function openHtmlInNewTab(site: Site): void {
  const html = generateHtml(site);
  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  window.open(url, '_blank', 'noopener,noreferrer');
  window.setTimeout(() => URL.revokeObjectURL(url), 60000);
}
