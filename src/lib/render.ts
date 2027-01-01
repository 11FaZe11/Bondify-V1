import type { Block, BlockProps, BlockType, Site } from '../types';

/* ---------- Safe text and value helpers ---------- */

export function escapeHtml(value: unknown): string {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function safeColor(value: unknown, fallback: string): string {
  const s = typeof value === 'string' ? value.trim() : '';
  return /^#([0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/i.test(s) ? s : fallback;
}

export function safeUrl(value: unknown, fallback = '#'): string {
  const s = typeof value === 'string' ? value.trim() : '';
  if (!s) return fallback;
  if (/^(https?:\/\/|mailto:|tel:)/i.test(s)) return s;
  if (s === '#' || /^#[A-Za-z0-9_-]+$/.test(s)) return s;
  if (/^\/(?!\/)/.test(s)) return s;
  return fallback;
}

function safeImageUrl(value: unknown): string {
  const s = typeof value === 'string' ? value.trim() : '';
  if (!s) return '';
  if (/^https?:\/\//i.test(s)) return s;
  if (/^data:image\/(png|jpe?g|webp|gif);base64,/i.test(s)) return s;
  if (/^\/[^/]/.test(s)) return s;
  return '';
}

function safeEmail(value: unknown): string {
  const s = typeof value === 'string' ? value.trim() : '';
  return /^[^\s<>"']+@[^\s<>"']+\.[^\s<>"']+$/.test(s) ? s : '';
}

function clampNum(value: unknown, fallback: number, min: number, max: number): number {
  const n = Number(value);
  if (!Number.isFinite(n)) return fallback;
  return Math.min(max, Math.max(min, Math.round(n)));
}

function slugify(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[^\w\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-');
}

function commaList(value: unknown): string[] {
  return String(value ?? '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
}

function lines(value: unknown): string[] {
  return String(value ?? '')
    .split(/\r?\n/)
    .map((s) => s.trim())
    .filter(Boolean);
}

function list<T = Record<string, any>>(value: unknown): T[] {
  if (!Array.isArray(value)) return [];
  return value.filter((item) => item && typeof item === 'object') as T[];
}

function richLine(value: unknown): string {
  return escapeHtml(value).replace(/\r?\n/g, '<br />');
}

function paragraphs(value: unknown): string {
  const parts = String(value ?? '')
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);
  return parts.map((p) => `<p>${escapeHtml(p).replace(/\n/g, '<br />')}</p>`).join('');
}

function initials(name: unknown): string {
  const words = String(name ?? '')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (words.length === 0) return '•';
  return words
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();
}

/* ---------- Small building pieces ---------- */

const STAR = `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 1.8l2.7 7.5 7.5 2.7-7.5 2.7L12 22.2l-2.7-7.5L1.8 12l7.5-2.7L12 1.8z"/></svg>`;

const SECTION_IDS: Partial<Record<BlockType, string>> = {
  navbar: 'top',
  hero: 'home',
  features: 'services',
  gallery: 'work',
  testimonials: 'stories',
  pricing: 'pricing',
  cta: 'contact',
  footer: 'footer',
  stats: 'stats',
};

function styleAttr(
  p: BlockProps,
  opts: { pad?: boolean; bg?: string; text?: string; accent?: string } = {},
): string {
  const bg = safeColor(p.bg, opts.bg ?? '#ffffff');
  const text = safeColor(p.text, opts.text ?? '#171717');
  const accent = safeColor(p.accent, opts.accent ?? '#ff6b3d');
  let style = `background:${bg};color:${text};--nb-accent:${accent};`;
  if (opts.pad) {
    const py = clampNum(p.paddingY, 80, 0, 200);
    style += `padding-top:${py}px;padding-bottom:${py}px;`;
  }
  return style;
}

function eyebrow(value: unknown): string {
  const text = String(value ?? '').trim();
  return text ? `<span class="nb-eyebrow">${escapeHtml(text)}</span>` : '';
}

function button(label: unknown, href: unknown, cls = ''): string {
  const text = String(label ?? '').trim();
  if (!text) return '';
  return `<a class="nb-btn ${cls}" href="${escapeHtml(safeUrl(href))}">${escapeHtml(text)}</a>`;
}

function sectionHead(p: BlockProps): string {
  const eb = eyebrow(p.eyebrow);
  const title = p.title
    ? `<h2 class="nb-title nb-section-title">${richLine(p.title)}</h2>`
    : '';
  const desc = p.description
    ? `<p class="nb-section-desc">${escapeHtml(p.description)}</p>`
    : '';
  if (!eb && !title) {
    return desc
      ? `<div class="nb-section-head nb-section-head-solo"><div>${desc}</div></div>`
      : '';
  }
  if (!desc) {
    return `<div class="nb-section-head nb-section-head-solo"><div>${eb}${title}</div></div>`;
  }
  return `<div class="nb-section-head"><div>${eb}${title}</div>${desc}</div>`;
}

function centeredHead(p: BlockProps): string {
  const eb = eyebrow(p.eyebrow);
  const title = p.title
    ? `<h2 class="nb-title nb-section-title">${richLine(p.title)}</h2>`
    : '';
  const desc = p.description
    ? `<p class="nb-section-desc">${escapeHtml(p.description)}</p>`
    : '';
  if (!eb && !title && !desc) return '';
  return `<div class="nb-section-center">${eb}${title}${desc}</div>`;
}

function imageTag(url: unknown, alt: unknown, eager = false): string {
  const src = safeImageUrl(url);
  if (!src) return '';
  return `<img src="${escapeHtml(src)}" alt="${escapeHtml(alt)}"${eager ? '' : ' loading="lazy"'} />`;
}

/* ---------- Block renderers ---------- */

function renderNavbar(p: BlockProps): string {
  const links = commaList(p.links)
    .map((label) => `<a href="#${slugify(label) || 'top'}">${escapeHtml(label)}</a>`)
    .join('');
  const logo = escapeHtml(p.logo || 'Brand');
  return `<section id="top" class="nb-block nb-navbar" style="${styleAttr(p)}">
  <div class="nb-container">
    <a class="nb-logo" href="#top"><span class="nb-logo-mark">${STAR}</span>${logo}</a>
    ${links ? `<nav class="nb-nav-links" aria-label="Primary">${links}</nav>` : ''}
    ${button(p.buttonLabel, p.buttonUrl, 'nb-btn-sm')}
  </div>
</section>`;
}

function renderHero(p: BlockProps): string {
  const isCenter = p.layout === 'center';
  const media = safeImageUrl(p.image)
    ? `<div class="nb-hero-media">${imageTag(p.image, p.title || 'Hero image', true)}</div>`
    : '';
  const cls = [
    'nb-block nb-hero',
    isCenter ? 'nb-hero-center' : 'nb-hero-split',
    media ? '' : 'nb-hero-no-media',
  ]
    .filter(Boolean)
    .join(' ');
  const buttons = [
    button(p.primaryLabel, p.primaryUrl, 'nb-btn-arrow'),
    button(p.secondaryLabel, p.secondaryUrl, 'nb-btn-ghost'),
  ]
    .filter(Boolean)
    .join('');
  const note = String(p.note ?? '').trim()
    ? `<div class="nb-hero-note">${STAR}<span>${escapeHtml(p.note)}</span></div>`
    : '';
  return `<section id="home" class="${cls}" style="${styleAttr(p, { pad: true })}">
  <div class="nb-container nb-hero-inner">
    <div class="nb-hero-copy">
      ${eyebrow(p.eyebrow)}
      <h1 class="nb-title nb-hero-title">${richLine(p.title)}</h1>
      <p class="nb-hero-lead">${richLine(p.description)}</p>
      ${buttons ? `<div class="nb-hero-actions">${buttons}</div>` : ''}
      ${note}
    </div>
    ${media}
  </div>
</section>`;
}

function renderFeatures(p: BlockProps): string {
  const cards = list(p.items)
    .map(
      (item, i) => `<article class="nb-feature-card">
        <div class="nb-feature-num">${String(i + 1).padStart(2, '0')}</div>
        <h3 class="nb-title">${richLine(item.title)}</h3>
        <p>${richLine(item.text)}</p>
      </article>`,
    )
    .join('');
  return `<section id="services" class="nb-block nb-features" style="${styleAttr(p, { pad: true })}">
  <div class="nb-container">
    ${sectionHead(p)}
    <div class="nb-feature-grid">${cards}</div>
  </div>
</section>`;
}

function renderText(p: BlockProps): string {
  const centered = p.align === 'center';
  return `<section class="nb-block nb-text ${centered ? 'nb-text-center' : 'nb-text-left'}" style="${styleAttr(p, { pad: true })}">
  <div class="nb-container">
    <div class="nb-text-inner">
      ${eyebrow(p.eyebrow)}
      <h2 class="nb-title nb-text-heading">${richLine(p.heading)}</h2>
      <div class="nb-text-body">${paragraphs(p.body)}</div>
    </div>
  </div>
</section>`;
}

function renderImage(p: BlockProps): string {
  const src = safeImageUrl(p.url);
  const ratio = String(p.ratio ?? 'auto');
  const ratioClass =
    ratio === '16 / 9' ? 'nb-ratio-16-9' : ratio === '4 / 3' ? 'nb-ratio-4-3' : ratio === '1 / 1' ? 'nb-ratio-1-1' : '';
  const radius = clampNum(p.rounded, 24, 0, 80);
  const inner = src
    ? `<div class="nb-image-frame ${ratioClass}" style="--nb-radius:${radius}px">${imageTag(p.url, p.alt || p.caption || 'Image')}</div>`
    : `<div class="nb-image-frame ${ratioClass}" style="--nb-radius:${radius}px;min-height:220px"></div>`;
  const caption = String(p.caption ?? '').trim()
    ? `<figcaption>${escapeHtml(p.caption)}</figcaption>`
    : '';
  return `<section class="nb-block nb-image" style="${styleAttr(p, { pad: true })}">
  <div class="nb-container">
    <figure class="nb-image-figure">
      ${inner}
      ${caption}
    </figure>
  </div>
</section>`;
}

function renderGallery(p: BlockProps): string {
  const items = list(p.images)
    .map((item) => {
      const cap = String(item.caption ?? '').trim()
        ? `<span class="nb-gallery-cap">${escapeHtml(item.caption)}</span>`
        : '';
      return `<figure class="nb-gallery-item">${imageTag(item.url, item.caption || 'Project image')}${cap}</figure>`;
    })
    .join('');
  return `<section id="work" class="nb-block nb-gallery" style="${styleAttr(p, { pad: true })}">
  <div class="nb-container">
    ${sectionHead(p)}
    ${items ? `<div class="nb-gallery-grid">${items}</div>` : ''}
  </div>
</section>`;
}

function renderStats(p: BlockProps): string {
  const items = list(p.items)
    .map(
      (item) => `<div class="nb-stat">
        <div class="nb-stat-value">${escapeHtml(item.value)}</div>
        <div class="nb-stat-label">${escapeHtml(item.label)}</div>
      </div>`,
    )
    .join('');
  return `<section id="stats" class="nb-block nb-stats" style="${styleAttr(p, { pad: true })}">
  <div class="nb-container">
    <div class="nb-stats-grid">${items}</div>
  </div>
</section>`;
}

function renderTestimonials(p: BlockProps): string {
  const cards = list(p.items)
    .map(
      (item) => `<figure class="nb-quote-card">
        <div class="nb-quote-glyph" aria-hidden="true">&ldquo;</div>
        <blockquote class="nb-quote-text">${escapeHtml(item.quote)}</blockquote>
        <figcaption class="nb-quote-person">
          <span class="nb-quote-avatar" aria-hidden="true">${escapeHtml(initials(item.name))}</span>
          <div>
            <div class="nb-quote-name">${escapeHtml(item.name)}</div>
            <div class="nb-quote-role">${escapeHtml(item.role)}</div>
          </div>
        </figcaption>
      </figure>`,
    )
    .join('');
  return `<section id="stories" class="nb-block nb-testimonials" style="${styleAttr(p, { pad: true })}">
  <div class="nb-container">
    ${centeredHead(p)}
    <div class="nb-quote-grid">${cards}</div>
  </div>
</section>`;
}

function renderPricing(p: BlockProps): string {
  const plans = list(p.items)
    .map((item) => {
      const featured = Boolean(item.featured);
      const features = lines(item.features)
        .map((f) => `<li>${escapeHtml(f)}</li>`)
        .join('');
      const desc = String(item.description ?? '').trim()
        ? `<p class="nb-plan-desc">${escapeHtml(item.description)}</p>`
        : '';
      const period = String(item.period ?? '').trim()
        ? `<span class="nb-plan-period">${escapeHtml(item.period)}</span>`
        : '';
      const cta = item.buttonLabel
        ? button(item.buttonLabel, '#contact', featured ? 'nb-btn-arrow' : 'nb-btn-ghost')
        : '';
      return `<article class="nb-plan ${featured ? 'nb-plan-featured' : ''}">
        ${featured ? '<span class="nb-plan-badge">Most popular</span>' : ''}
        <h3 class="nb-plan-name">${escapeHtml(item.name)}</h3>
        <div class="nb-plan-price">
          <span class="nb-title nb-plan-amount">${escapeHtml(item.price)}</span>
          ${period}
        </div>
        ${desc}
        <ul class="nb-plan-features">${features}</ul>
        ${cta}
      </article>`;
    })
    .join('');
  return `<section id="pricing" class="nb-block nb-pricing" style="${styleAttr(p, { pad: true })}">
  <div class="nb-container">
    ${centeredHead(p)}
    <div class="nb-plan-grid">${plans}</div>
  </div>
</section>`;
}

function renderCta(p: BlockProps): string {
  const note = String(p.note ?? '').trim()
    ? `<div class="nb-cta-note">${escapeHtml(p.note)}</div>`
    : '';
  return `<section id="contact" class="nb-block nb-cta" style="${styleAttr(p, { pad: true })}">
  <div class="nb-container">
    <div class="nb-cta-inner">
      ${eyebrow(p.eyebrow)}
      <h2 class="nb-title nb-cta-title">${richLine(p.title)}</h2>
      <p class="nb-cta-text">${richLine(p.description)}</p>
      ${button(p.buttonLabel, p.buttonUrl, 'nb-btn-arrow')}
      ${note}
    </div>
  </div>
</section>`;
}

function renderFooter(p: BlockProps): string {
  const links = commaList(p.links)
    .map((label) => `<a href="#${slugify(label) || 'top'}">${escapeHtml(label)}</a>`)
    .join('');
  const email = safeEmail(p.email);
  const emailLink = email
    ? `<a class="nb-footer-email" href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a>`
    : '';
  const tagline = String(p.tagline ?? '').trim()
    ? `<p class="nb-footer-tagline">${richLine(p.tagline)}</p>`
    : '';
  return `<footer id="footer" class="nb-block nb-footer" style="${styleAttr(p, { pad: true })}">
  <div class="nb-container">
    <div class="nb-footer-top">
      <div class="nb-footer-brand">
        <a class="nb-logo" href="#top"><span class="nb-logo-mark">${STAR}</span>${escapeHtml(p.logo || 'Brand')}</a>
        ${tagline}
      </div>
      <div class="nb-footer-right">
        ${links ? `<nav class="nb-footer-links" aria-label="Footer">${links}</nav>` : ''}
        ${emailLink}
      </div>
    </div>
    <div class="nb-footer-bottom">
      <span>${escapeHtml(p.copyright)}</span>
      <a href="#top">Back to top &uarr;</a>
    </div>
  </div>
</footer>`;
}

const RENDERERS: Record<BlockType, (p: BlockProps) => string> = {
  navbar: renderNavbar,
  hero: renderHero,
  features: renderFeatures,
  text: renderText,
  image: renderImage,
  gallery: renderGallery,
  stats: renderStats,
  testimonials: renderTestimonials,
  pricing: renderPricing,
  cta: renderCta,
  footer: renderFooter,
};

export function renderBlock(block: Block): string {
  const renderer = RENDERERS[block.type];
  return renderer ? renderer(block.props ?? {}) : '';
}

export function renderSite(site: Site): string {
  return site.blocks.map(renderBlock).join('\n');
}
