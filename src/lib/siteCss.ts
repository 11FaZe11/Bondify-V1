// Shared by the editor canvas, the preview iframe and the exported HTML file.
// Keep all selectors scoped under .nb- so the styles never touch the editor UI.
export const SITE_CSS = `
html { scroll-behavior: smooth; }
body { margin: 0; }
.nb-page, .nb-page *, .nb-page *::before, .nb-page *::after { box-sizing: border-box; }
.nb-page { font-family: 'Inter', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif; font-size: 16px; line-height: 1.6; color: #171717; background: #fff; -webkit-font-smoothing: antialiased; text-rendering: optimizeLegibility; }
.nb-page img { display: block; max-width: 100%; }
.nb-page a { color: inherit; text-decoration: none; }
.nb-page p, .nb-page h1, .nb-page h2, .nb-page h3, .nb-page figure { margin: 0; }
.nb-block { position: relative; overflow: hidden; container-type: inline-size; }
.nb-container { width: 100%; max-width: 1180px; margin: 0 auto; padding-left: 32px; padding-right: 32px; position: relative; z-index: 1; }
.nb-title { font-family: 'Manrope', 'Inter', sans-serif; font-weight: 800; letter-spacing: -0.04em; }
.nb-page.nb-font-editorial { font-family: 'DM Sans', ui-sans-serif, system-ui, sans-serif; }
.nb-page.nb-font-editorial .nb-title { font-family: 'Fraunces', Georgia, 'Times New Roman', serif; font-weight: 600; letter-spacing: -0.025em; }
.nb-page.nb-font-minimal .nb-title { font-family: 'Inter', ui-sans-serif, system-ui, sans-serif; font-weight: 700; letter-spacing: -0.045em; }

.nb-eyebrow { display: inline-flex; align-items: center; gap: 9px; margin-bottom: 18px; color: var(--nb-accent, #ff6b3d); font-family: 'Inter', sans-serif; font-size: 11.5px; font-weight: 700; letter-spacing: 0.16em; line-height: 1.3; text-transform: uppercase; }
.nb-eyebrow::before { content: ""; width: 22px; height: 2px; border-radius: 2px; background: currentColor; }

.nb-btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; padding: 15px 26px; border: 1.5px solid var(--nb-accent, #ff6b3d); border-radius: 999px; background: var(--nb-accent, #ff6b3d); color: #fff; box-shadow: 0 14px 28px -16px var(--nb-accent, #ff6b3d); font-family: 'Inter', sans-serif; font-size: 14.5px; font-weight: 600; letter-spacing: -0.005em; line-height: 1; white-space: nowrap; transition: transform 0.2s ease, opacity 0.2s ease, box-shadow 0.2s ease; }
.nb-btn:hover { transform: translateY(-2px); opacity: 0.94; }
.nb-btn-arrow::after { content: "\\2192"; font-size: 16px; line-height: 1; transition: transform 0.2s ease; }
.nb-btn-arrow:hover::after { transform: translateX(3px); }
.nb-btn-ghost { border-color: color-mix(in srgb, currentColor 24%, transparent); background: transparent; color: inherit; box-shadow: none; }
.nb-btn-ghost:hover { border-color: color-mix(in srgb, currentColor 65%, transparent); }
.nb-btn-sm { padding: 11px 20px; font-size: 13.5px; }

/* Navbar */
.nb-navbar .nb-container { display: flex; align-items: center; justify-content: space-between; gap: 22px; min-height: 78px; }
.nb-logo { display: inline-flex; align-items: center; gap: 10px; flex: none; font-family: 'Manrope', 'Inter', sans-serif; font-size: 21px; font-weight: 800; letter-spacing: -0.035em; line-height: 1; }
.nb-page.nb-font-editorial .nb-logo { font-family: 'Fraunces', Georgia, serif; font-weight: 600; }
.nb-page.nb-font-minimal .nb-logo { font-family: 'Inter', sans-serif; font-weight: 700; }
.nb-logo-mark { display: grid; place-items: center; width: 30px; height: 30px; border-radius: 9px; background: var(--nb-accent, #ff6b3d); color: #fff; transform: rotate(-6deg); }
.nb-logo-mark svg { width: 17px; height: 17px; display: block; }
.nb-nav-links { display: flex; align-items: center; gap: 30px; margin-left: auto; font-size: 14px; font-weight: 500; }
.nb-nav-links a { opacity: 0.72; transition: opacity 0.2s ease, color 0.2s ease; }
.nb-nav-links a:hover { opacity: 1; color: var(--nb-accent, #ff6b3d); }

/* Hero */
.nb-hero::before { content: ""; position: absolute; top: -220px; right: -160px; width: 560px; height: 560px; border-radius: 50%; background: radial-gradient(circle, color-mix(in srgb, var(--nb-accent, #ff6b3d) 24%, transparent) 0%, transparent 68%); pointer-events: none; }
.nb-hero::after { content: ""; position: absolute; left: -140px; bottom: -220px; width: 420px; height: 420px; border-radius: 50%; background: radial-gradient(circle, color-mix(in srgb, var(--nb-accent, #ff6b3d) 11%, transparent) 0%, transparent 70%); pointer-events: none; }
.nb-hero-inner { display: grid; grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr); align-items: center; gap: 52px; }
.nb-hero-copy { position: relative; z-index: 1; }
.nb-hero-title { margin-bottom: 22px; font-size: clamp(38px, 7.2cqw, 76px); font-weight: 800; letter-spacing: -0.05em; line-height: 1.02; }
.nb-hero-lead { max-width: 540px; margin-bottom: 30px; font-size: clamp(16px, 1.65cqw, 19px); line-height: 1.65; opacity: 0.68; }
.nb-hero-actions { display: flex; flex-wrap: wrap; gap: 12px; align-items: center; }
.nb-hero-note { display: flex; align-items: center; gap: 8px; margin-top: 24px; font-size: 13px; font-weight: 500; opacity: 0.62; }
.nb-hero-note svg { flex: none; width: 13px; height: 13px; color: var(--nb-accent, #ff6b3d); }
.nb-hero-media { position: relative; z-index: 1; }
.nb-hero-media::before { content: ""; position: absolute; inset: 20px -16px -16px 20px; border-radius: 28px; background: var(--nb-accent, #ff6b3d); transform: rotate(2.4deg); opacity: 0.95; }
.nb-hero-media img { position: relative; width: 100%; height: auto; aspect-ratio: 5 / 5.4; object-fit: cover; border-radius: 28px; box-shadow: 0 34px 60px -34px rgba(0, 0, 0, 0.5); }
.nb-hero-no-media .nb-hero-inner { grid-template-columns: minmax(0, 1fr); }
.nb-hero-no-media .nb-hero-copy { max-width: 820px; }
.nb-hero-center .nb-hero-inner { display: flex; flex-direction: column; gap: 46px; text-align: center; }
.nb-hero-center .nb-hero-copy { display: flex; flex-direction: column; align-items: center; max-width: 880px; margin: 0 auto; }
.nb-hero-center .nb-hero-lead { margin-left: auto; margin-right: auto; }
.nb-hero-center .nb-hero-actions { justify-content: center; }
.nb-hero-center .nb-hero-media { width: 100%; max-width: 960px; margin: 0 auto; }
.nb-hero-center .nb-hero-media::before { display: none; }
.nb-hero-center .nb-hero-media img { aspect-ratio: 16 / 8; }
.nb-hero-center.nb-hero-no-media .nb-hero-inner { gap: 0; }

/* Shared section headers */
.nb-section-head { display: flex; align-items: flex-end; justify-content: space-between; gap: 44px; margin-bottom: 44px; }
.nb-section-head > div { max-width: 660px; }
.nb-section-head-solo { display: block; }
.nb-section-title { font-size: clamp(29px, 4cqw, 48px); line-height: 1.08; }
.nb-section-desc { max-width: 390px; margin-bottom: 4px; font-size: 16px; line-height: 1.65; opacity: 0.65; }
.nb-section-center { max-width: 730px; margin: 0 auto 44px; text-align: center; }
.nb-section-center .nb-section-desc { max-width: 560px; margin: 16px auto 0; }

/* Features */
.nb-feature-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 18px; }
.nb-feature-card { position: relative; padding: 30px 26px 32px; border: 1px solid color-mix(in srgb, currentColor 11%, transparent); border-radius: 22px; background: color-mix(in srgb, currentColor 4%, transparent); transition: transform 0.25s ease, border-color 0.25s ease; }
.nb-feature-card:hover { transform: translateY(-4px); border-color: color-mix(in srgb, var(--nb-accent, #ff6b3d) 55%, transparent); }
.nb-feature-num { display: flex; align-items: center; gap: 10px; margin-bottom: 26px; color: var(--nb-accent, #ff6b3d); font-family: 'Manrope', 'Inter', sans-serif; font-size: 12px; font-weight: 800; letter-spacing: 0.12em; line-height: 1; }
.nb-feature-num::after { content: ""; flex: 1; height: 1px; background: color-mix(in srgb, currentColor 13%, transparent); }
.nb-feature-card h3 { margin-bottom: 11px; font-size: 22px; font-weight: 700; letter-spacing: -0.025em; line-height: 1.24; }
.nb-feature-card p { font-size: 15px; line-height: 1.65; opacity: 0.66; }

/* Text */
.nb-text-inner { max-width: 760px; }
.nb-text-center .nb-text-inner { margin: 0 auto; text-align: center; }
.nb-text-heading { margin-bottom: 20px; font-size: clamp(28px, 4cqw, 46px); line-height: 1.1; }
.nb-text-body { font-size: 16.5px; line-height: 1.75; opacity: 0.7; }
.nb-text-body p + p { margin-top: 15px; }

/* Image */
.nb-image-figure { max-width: 100%; }
.nb-image-frame { overflow: hidden; border-radius: var(--nb-radius, 20px); background: color-mix(in srgb, currentColor 6%, transparent); }
.nb-image-frame img { width: 100%; height: auto; max-height: 760px; object-fit: cover; }
.nb-image-frame.nb-ratio-16-9 { aspect-ratio: 16 / 9; }
.nb-image-frame.nb-ratio-4-3 { aspect-ratio: 4 / 3; }
.nb-image-frame.nb-ratio-1-1 { aspect-ratio: 1 / 1; }
.nb-image-frame.nb-ratio-16-9 img, .nb-image-frame.nb-ratio-4-3 img, .nb-image-frame.nb-ratio-1-1 img { height: 100%; max-height: none; }
.nb-image-figure figcaption { display: flex; align-items: center; gap: 9px; margin-top: 12px; font-size: 13px; opacity: 0.62; }
.nb-image-figure figcaption::before { content: ""; flex: none; width: 18px; height: 1px; background: var(--nb-accent, #ff6b3d); }

/* Gallery */
.nb-gallery-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(240px, 100%), 1fr)); gap: 16px; }
.nb-gallery-item { position: relative; overflow: hidden; aspect-ratio: 4 / 3.2; border-radius: 20px; background: color-mix(in srgb, currentColor 8%, transparent); }
.nb-gallery-item img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.6s cubic-bezier(0.2, 0.7, 0.2, 1); }
.nb-gallery-item:hover img { transform: scale(1.045); }
.nb-gallery-cap { position: absolute; right: 0; bottom: 0; left: 0; padding: 46px 20px 17px; background: linear-gradient(180deg, transparent, rgba(8, 10, 14, 0.82)); color: #fff; font-size: 13.5px; font-weight: 600; line-height: 1.35; }

/* Stats */
.nb-stats-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 26px 22px; }
.nb-stat { min-width: 0; }
.nb-stat-value { margin-bottom: 8px; color: var(--nb-accent, #ff6b3d); font-family: 'Manrope', 'Inter', sans-serif; font-size: clamp(34px, 5cqw, 56px); font-weight: 800; letter-spacing: -0.045em; line-height: 1; }
.nb-page.nb-font-editorial .nb-stat-value { font-family: 'Fraunces', Georgia, serif; font-weight: 600; }
.nb-stat-label { font-size: 13.5px; line-height: 1.45; opacity: 0.64; }

/* Testimonials */
.nb-quote-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 18px; }
.nb-quote-card { display: flex; flex-direction: column; padding: 28px 26px 26px; border: 1px solid color-mix(in srgb, currentColor 11%, transparent); border-radius: 22px; background: color-mix(in srgb, currentColor 4%, transparent); }
.nb-quote-glyph { margin-bottom: 14px; color: var(--nb-accent, #ff6b3d); font-family: Georgia, 'Times New Roman', serif; font-size: 48px; line-height: 0.75; }
.nb-quote-text { flex: 1; margin-bottom: 24px; font-size: 15.5px; line-height: 1.68; }
.nb-quote-person { display: flex; align-items: center; gap: 11px; }
.nb-quote-avatar { display: grid; place-items: center; flex: none; width: 40px; height: 40px; border-radius: 50%; background: color-mix(in srgb, var(--nb-accent, #ff6b3d) 18%, transparent); color: var(--nb-accent, #ff6b3d); font-size: 12px; font-weight: 700; letter-spacing: 0.02em; }
.nb-quote-name { font-size: 13.5px; font-weight: 600; line-height: 1.35; }
.nb-quote-role { margin-top: 2px; font-size: 12.5px; line-height: 1.35; opacity: 0.58; }

/* Pricing */
.nb-plan-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 18px; align-items: stretch; }
.nb-plan { display: flex; flex-direction: column; padding: 28px 25px 26px; border: 1px solid color-mix(in srgb, currentColor 11%, transparent); border-radius: 24px; background: color-mix(in srgb, currentColor 3.5%, transparent); }
.nb-plan-featured { border-color: var(--nb-accent, #ff6b3d); background: color-mix(in srgb, var(--nb-accent, #ff6b3d) 8%, transparent); box-shadow: 0 24px 48px -32px color-mix(in srgb, var(--nb-accent, #ff6b3d) 70%, transparent); }
.nb-plan-badge { align-self: flex-start; margin-bottom: 14px; padding: 6px 11px; border-radius: 999px; background: var(--nb-accent, #ff6b3d); color: #fff; font-size: 10.5px; font-weight: 700; letter-spacing: 0.12em; line-height: 1; text-transform: uppercase; }
.nb-plan-name { margin-bottom: 14px; font-size: 18px; font-weight: 600; line-height: 1.25; }
.nb-plan-price { display: flex; align-items: baseline; flex-wrap: wrap; gap: 5px; margin-bottom: 14px; }
.nb-plan-amount { font-size: clamp(34px, 4.2cqw, 46px); font-weight: 800; letter-spacing: -0.05em; line-height: 1; }
.nb-plan-period { font-size: 13px; opacity: 0.56; }
.nb-plan-desc { padding-bottom: 20px; margin-bottom: 20px; border-bottom: 1px solid color-mix(in srgb, currentColor 11%, transparent); font-size: 14px; line-height: 1.6; opacity: 0.65; }
.nb-plan-features { flex: 1; display: flex; flex-direction: column; gap: 10px; margin: 0 0 26px; padding: 0; list-style: none; font-size: 14px; line-height: 1.45; }
.nb-plan-features li { display: flex; align-items: flex-start; gap: 9px; }
.nb-plan-features li::before { content: "\\2713"; flex: none; color: var(--nb-accent, #ff6b3d); font-weight: 700; }
.nb-plan .nb-btn { width: 100%; }

/* CTA */
.nb-cta::before { content: ""; position: absolute; top: -160px; left: 50%; width: 620px; height: 620px; margin-left: -310px; border-radius: 50%; background: radial-gradient(circle, color-mix(in srgb, var(--nb-accent, #ff6b3d) 32%, transparent) 0%, transparent 68%); pointer-events: none; }
.nb-cta::after { content: ""; position: absolute; right: -110px; bottom: -150px; width: 330px; height: 330px; border: 1px solid color-mix(in srgb, var(--nb-accent, #ff6b3d) 45%, transparent); border-radius: 50%; pointer-events: none; }
.nb-cta-inner { max-width: 740px; margin: 0 auto; text-align: center; }
.nb-cta .nb-eyebrow { justify-content: center; }
.nb-cta-title { margin-bottom: 18px; font-size: clamp(31px, 5.2cqw, 58px); line-height: 1.06; }
.nb-cta-text { max-width: 560px; margin: 0 auto 28px; font-size: 16.5px; line-height: 1.68; opacity: 0.68; }
.nb-cta-note { margin-top: 18px; font-size: 12.5px; opacity: 0.55; }

/* Footer */
.nb-footer-top { display: flex; align-items: flex-start; justify-content: space-between; gap: 40px; padding-bottom: 32px; }
.nb-footer-tagline { max-width: 330px; margin-top: 16px; font-size: 14.5px; line-height: 1.65; opacity: 0.62; }
.nb-footer-right { display: flex; flex-direction: column; align-items: flex-end; gap: 16px; }
.nb-footer-links { display: flex; flex-wrap: wrap; gap: 22px; font-size: 13.5px; font-weight: 500; }
.nb-footer-links a { opacity: 0.7; transition: opacity 0.2s ease, color 0.2s ease; }
.nb-footer-links a:hover { opacity: 1; color: var(--nb-accent, #ff6b3d); }
.nb-footer-email { color: var(--nb-accent, #ff6b3d); font-size: 14.5px; font-weight: 600; border-bottom: 1px solid color-mix(in srgb, var(--nb-accent, #ff6b3d) 40%, transparent); padding-bottom: 2px; }
.nb-footer-bottom { display: flex; align-items: center; justify-content: space-between; gap: 20px; padding-top: 22px; border-top: 1px solid color-mix(in srgb, currentColor 12%, transparent); font-size: 12.5px; opacity: 0.56; }
.nb-footer-bottom a:hover { color: var(--nb-accent, #ff6b3d); opacity: 1; }

/* Responsive to the block width, not the browser width */
@container (max-width: 800px) {
  .nb-section-head { display: block; margin-bottom: 34px; }
  .nb-section-desc { max-width: 560px; margin-top: 16px; }
  .nb-feature-grid, .nb-quote-grid, .nb-plan-grid { grid-template-columns: minmax(0, 1fr); }
  .nb-feature-card { padding: 26px 24px 28px; }
}
@container (max-width: 720px) {
  .nb-container { padding-left: 22px; padding-right: 22px; }
  .nb-navbar .nb-container { min-height: 68px; }
  .nb-nav-links { display: none; }
  .nb-navbar .nb-btn { margin-left: auto; }
  .nb-hero-inner { grid-template-columns: minmax(0, 1fr); gap: 38px; }
  .nb-hero-no-media .nb-hero-inner { gap: 0; }
  .nb-hero-media { max-width: 520px; margin: 0 auto; width: 100%; }
  .nb-hero-media img { aspect-ratio: 4 / 3; }
  .nb-hero-title { margin-bottom: 18px; }
  .nb-hero-lead { margin-bottom: 26px; }
  .nb-hero-center .nb-hero-inner { gap: 36px; }
  .nb-hero-center .nb-hero-media img { aspect-ratio: 16 / 9; }
  .nb-footer-top { flex-direction: column; gap: 26px; }
  .nb-footer-right { align-items: flex-start; }
  .nb-footer-bottom { flex-direction: column; align-items: flex-start; gap: 10px; }
}
@container (max-width: 460px) {
  .nb-container { padding-left: 18px; padding-right: 18px; }
  .nb-btn { padding: 14px 22px; font-size: 14px; }
  .nb-hero-actions { width: 100%; }
  .nb-hero-actions .nb-btn { flex: 1 1 auto; }
  .nb-cta .nb-btn { width: 100%; }
  .nb-stats-grid { gap: 22px 16px; }
}
`;
