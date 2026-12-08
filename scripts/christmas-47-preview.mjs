import fs from 'node:fs';

const target = process.argv[2];
if (!target) throw new Error('Usage: node scripts/christmas-47-preview.mjs <html>');
let html = fs.readFileSync(target, 'utf8');
const replace = (before, after, minimum = 1) => {
  const count = html.split(before).length - 1;
  if (count < minimum) throw new Error('Missing expected source: ' + before);
  html = html.split(before).join(after);
};
const clock = html.match(/<script id="sm-preview-offer-calendar-clock-v1-runtime">[\s\S]*?<\/script>/)?.[0];
if (!clock) throw new Error('Daily midnight countdown missing');

// R$47 is 20% of R$235; material reference plus the two bonuses totals R$319.
replace('70% OFF', '80% OFF', 3);
replace('70% de desconto', '80% de desconto');
replace('Setenta por cento de desconto', 'Oitenta por cento de desconto');
replace('R$ 223,33', 'R$ 235,00', 2);
replace('R$ 307,33', 'R$ 319,00', 3);
replace('12x de R$ 6,93', '12x de R$ 4,86');
replace('12x de R$6,93 ou R$67 à vista', '12x de R$4,86 ou R$47 à vista');
replace('<div class="sm-offer-value-final"><sup>R$</sup><strong>67</strong><span>,00</span></div>', '<div class="sm-offer-value-final"><sup>R$</sup><strong>47</strong><span>,00</span></div>');
replace('OFERTA ESPECIAL + 2 BÔNUS', 'NATAL SUPERMAPAS + 2 BÔNUS', 2);
replace('<span class="sm-offer-value-eyebrow">O QUE VOCÊ RECEBE</span>', '<span class="sm-offer-value-eyebrow">NATAL SUPERMAPAS • SEU PRESENTE PARA ESTUDAR</span>');
replace('<span class="sm-offer-clear-label">OFERTA VÁLIDA NOS DIAS</span>', '<span class="sm-offer-clear-label">NATAL SUPERMAPAS • 80% OFF</span>');
replace('QUERO DOMINAR PORTUGUÊS', 'APROVEITAR A OFERTA', 4);
replace('<div class="sm-dock-inventory">98 Supermapas + 50 Super-Resumos + 190 Supercards</div>', '<div class="sm-dock-inventory"><strong>NATAL SUPERMAPAS</strong><span>98 Supermapas + 2 bônus de presente</span></div>');
replace('aria-label="Oferta termina hoje"><span>TERMINA HOJE</span>', 'aria-label="Oferta de Natal termina hoje"><span>OFERTA DE NATAL</span>');

const giftIcon = '<svg viewBox="0 0 32 32" fill="none" aria-hidden="true" focusable="false"><path d="M5 14h22v14H5zM3 9h26v6H3z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M16 9v19M16 9C5 10 6 0 11 3c3 2 5 6 5 6Zm0 0C27 10 26 0 21 3c-3 2-5 6-5 6Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>';
const ornaments = '<span class="sm-natal-ornaments" aria-hidden="true"><svg viewBox="0 0 190 76" fill="none" focusable="false"><path d="M15 0v22M70 0v40M128 0v16M170 0v35" stroke="#f8dda0" stroke-width="1.2"/><circle cx="15" cy="38" r="15" fill="#f8dda0"/><path d="M2 37h26M15 24c-8 8-8 19 0 28M15 24c8 8 8 19 0 28" stroke="#bf122a" stroke-width="1.4"/><circle cx="70" cy="52" r="11" fill="#ffffff18" stroke="#f8dda0"/><path d="m128 16 4 9 10 1-7 7 2 10-9-5-9 5 2-10-7-7 10-1Z" fill="#f8dda0"/><circle cx="170" cy="50" r="14" stroke="#f8dda0" fill="#ffffff12"/><path d="m160 48 10 8 10-8M160 42l10 8 10-8" stroke="#f8dda0" stroke-width="1.4"/></svg></span>';
const ribbon = '<div class="sm-natal-ribbon" role="note" aria-label="Natal Supermapas, 80% de desconto">'+ornaments+'<span class="sm-natal-spark" aria-hidden="true">'+giftIcon+'</span><strong>NATAL SUPERMAPAS</strong><span class="sm-natal-discount">80% OFF</span><span class="sm-natal-ribbon-note">UM PRESENTE PARA O SEU FUTURO</span></div>';
for (const kind of ['desktop', 'mobile']) {
  const section = `<section class="sm-${kind}-hero" id="inicio-${kind}" aria-label="Supermapas de Língua Portuguesa">`;
  replace(section, section + ribbon);
}
replace('<span class="sm-offer-clear-label">NATAL SUPERMAPAS • 80% OFF</span>', '<div class="sm-natal-gift-seal" aria-hidden="true">'+giftIcon+'<span>UM PRESENTE PARA O SEU FUTURO</span></div><span class="sm-offer-clear-label">NATAL SUPERMAPAS • 80% OFF</span>');

const css = `<style id="sm-natal-47-design">
:root{--natal-red:#8b2334;--natal-deep:#48131f;--natal-gold:#f0ce83;--natal-button:linear-gradient(135deg,#f8dda0,#e7b85d)}
.sm-natal-ribbon{box-sizing:border-box;display:flex;align-items:center;justify-content:center;gap:18px;min-height:58px;padding:10px 20px;background:var(--natal-deep);border-bottom:2px solid var(--natal-gold);color:#fff;text-align:center}
.sm-natal-ribbon strong{font-size:17px;font-weight:950;letter-spacing:.1em;white-space:nowrap;line-height:1.15}
.sm-natal-spark{font-size:24px;color:var(--natal-gold)}
.sm-natal-discount{display:inline-flex;align-items:center;justify-content:center;padding:7px 11px;border-radius:8px;background:var(--natal-button);color:#fff;font-size:13px;font-weight:950;white-space:nowrap;line-height:1}
.sm-natal-ribbon-note{font-size:10px;font-weight:800;letter-spacing:.1em;color:#f0ce83}
.sm-desktop-hero,.sm-mobile-hero{background:radial-gradient(ellipse at 95% 95%,#f3e3dc 0%,transparent 45%),linear-gradient(150deg,#fff,#fcfaf2)!important}
.sm-dh-header{border-bottom-color:#8b233422!important}
.sm-desktop-hero h1>span,.sm-dh-title-accent,.sm-mh-title-line-accent{color:var(--natal-red)!important;-webkit-text-fill-color:var(--natal-red)!important}
.sm-hero-offer-badge-v3{background:var(--natal-red)!important;border-color:#f0ce83!important;box-shadow:0 8px 24px #48131f17!important}
.sm-hero-offer-badge-v3 strong{background:var(--natal-button)!important;color:#fff!important;-webkit-text-fill-color:#fff!important}
.sm-hero-offer-badge-v3 span{color:#fff!important;-webkit-text-fill-color:#fff!important}
.sm-dh-primary,.sm-mh-cta,.sm-desktop-hero .sm-dh-header .sm-dh-header-cta{background:var(--natal-button)!important;color:#fff!important;-webkit-text-fill-color:#fff!important;box-shadow:0 12px 24px #be914b35!important}
.sm-dh-primary b,.sm-mh-cta b{background:#fff!important;color:#d75019!important;-webkit-text-fill-color:#d75019!important}
.sm-offer-value{background:linear-gradient(180deg,#fff9f2,#fff)!important}
.sm-offer-value-eyebrow{background:var(--natal-red)!important;color:#fff!important;-webkit-text-fill-color:#fff!important;border-color:var(--natal-red)!important;font-size:11px!important;letter-spacing:.06em!important}
.sm-offer-value-checkout{background:radial-gradient(circle at 98% 0%,#f0ce8326,transparent 42%),linear-gradient(145deg,#48131f,#762132)!important;border:1px solid #c49b5066!important;border-top:4px solid var(--natal-gold)!important;box-shadow:0 24px 55px #48131f2b!important}
.sm-offer-clear-label{color:var(--natal-gold)!important;-webkit-text-fill-color:var(--natal-gold)!important;font-weight:950!important;letter-spacing:.06em!important}
.sm-offer-clear-range,.sm-offer-clear-countdown>div>strong{color:#fff!important;-webkit-text-fill-color:#fff!important}
.sm-offer-clear-countdown>i{color:var(--natal-gold)!important;-webkit-text-fill-color:var(--natal-gold)!important}
.sm-offer-clear-countdown small{color:#f2dfd6!important;-webkit-text-fill-color:#f2dfd6!important}
.sm-offer-clear-today,.sm-offer-price-today strong{background:var(--natal-gold)!important;color:#48131f!important;-webkit-text-fill-color:#48131f!important;box-shadow:0 6px 16px #0002!important}
.sm-offer-value-was--total span,.sm-offer-value-was--total s,.sm-offer-value-installments,.sm-offer-value-installments strong,.sm-offer-value-perks strong,.sm-offer-value-perks b,.sm-offer-value-trust,.sm-offer-value-trust span{color:#fff!important;-webkit-text-fill-color:#fff!important}
.sm-offer-value-perks small{color:#f2dfd6!important;-webkit-text-fill-color:#f2dfd6!important}
.sm-offer-value-final,.sm-offer-value-final sup,.sm-offer-value-final strong,.sm-offer-value-final>span{color:#fff!important;-webkit-text-fill-color:#fff!important}
.sm-offer-value-cta{background:var(--natal-button)!important;box-shadow:0 14px 30px #0003!important}
.sm-sales-dock{background:var(--natal-deep)!important;border-color:#f0ce8380!important;box-shadow:0 -6px 24px #48131f26!important}
.sm-sales-dock .sm-dock-discount{color:#f0ce83!important;-webkit-text-fill-color:#f0ce83!important}
.sm-sales-dock .sm-dock-discount strong{background:var(--natal-gold)!important;color:#48131f!important;-webkit-text-fill-color:#48131f!important}
.sm-sales-dock .sm-dock-inventory{display:flex!important;flex-direction:column!important;gap:3px!important}
.sm-sales-dock .sm-dock-inventory strong{display:block!important;color:#fff!important;font-size:12px!important;letter-spacing:.04em!important}
.sm-sales-dock .sm-dock-inventory span{display:block!important;color:#f2dfd6!important;font-size:10px!important}
.sm-sales-dock .sm-dock-urgency span{color:#f0ce83!important;-webkit-text-fill-color:#f0ce83!important;white-space:normal!important;text-align:center!important;line-height:1.1!important}
.sm-sales-dock .sm-dock-urgency strong{color:#fff!important;-webkit-text-fill-color:#fff!important}
.sm-sales-dock .sm-dock-checkout{background:var(--natal-button)!important;border-color:#f36a2d!important;color:#fff!important;-webkit-text-fill-color:#fff!important}
.sm-sales-dock .sm-dock-checkout span,.sm-sales-dock .sm-dock-checkout b{color:#fff!important;-webkit-text-fill-color:#fff!important}
@media(max-width:820px){.sm-sales-dock .sm-dock-inventory{display:none!important}.sm-sales-dock .sm-dock-urgency span{font-size:7.4px!important;letter-spacing:0!important}.sm-natal-ribbon-note{display:none}}
@media(max-width:640px){.sm-natal-ribbon{min-height:46px;padding:8px 10px;gap:9px;flex-wrap:nowrap}.sm-natal-ribbon strong{font-size:12px;letter-spacing:.04em}.sm-natal-discount{font-size:10px;padding:6px 8px}.sm-natal-spark{font-size:17px}.sm-hero-offer-badge-v3 span{font-size:10px!important;letter-spacing:0!important}.sm-offer-value-eyebrow{font-size:9px!important;letter-spacing:.025em!important}}
@media(max-width:360px){.sm-natal-ribbon strong{font-size:11px}.sm-natal-ribbon{gap:7px}.sm-hero-offer-badge-v3 span{font-size:9px!important}}

/* Red and gold Christmas hierarchy: gold actions always use dark wine text. */
.sm-mobile-hero .sm-mh-first-line{color:#201d25!important;-webkit-text-fill-color:#201d25!important}
.sm-offer-value #sm-offer-value-title>span{color:#8b2334!important;-webkit-text-fill-color:#8b2334!important}
.sm-sales-dock .sm-dock-discount{background:linear-gradient(135deg,#f8dda0,#e7b85d)!important;color:#48131f!important;-webkit-text-fill-color:#48131f!important}
.sm-natal-discount,.sm-hero-offer-badge-v3 strong{color:#48131f!important;-webkit-text-fill-color:#48131f!important}
.sm-dh-primary,.sm-mh-cta,.sm-dh-primary span,.sm-mh-cta span,.sm-desktop-hero .sm-dh-header .sm-dh-header-cta,.sm-offer-value-cta,.sm-offer-value-cta span,.sm-offer-value-cta b,.sm-sales-dock .sm-dock-checkout,.sm-sales-dock .sm-dock-checkout span,.sm-sales-dock .sm-dock-checkout b{color:#48131f!important;-webkit-text-fill-color:#48131f!important}
.sm-dh-primary b,.sm-mh-cta b,.sm-offer-value-cta b{background:#48131f14!important;color:#48131f!important;-webkit-text-fill-color:#48131f!important}
.sm-sales-dock .sm-dock-checkout{border-color:#e7b85d!important;box-shadow:0 5px 16px #0002!important}
.sm-sales-dock .sm-dock-whatsapp{background:transparent!important;border:1px solid #f0ce8366!important;color:#f0ce83!important;-webkit-text-fill-color:#f0ce83!important}
.sm-sales-dock .sm-dock-whatsapp span,.sm-sales-dock .sm-dock-whatsapp svg{color:#f0ce83!important;-webkit-text-fill-color:#f0ce83!important;fill:currentColor!important}
/* A brighter Christmas red, gold baubles and gift details, with no moving decoration. */
.sm-natal-ribbon{position:relative;isolation:isolate;overflow:hidden;background:linear-gradient(110deg,#b20d23,#df1734 55%,#bf1029)!important;min-height:66px}
.sm-natal-ribbon>strong,.sm-natal-ribbon>.sm-natal-spark,.sm-natal-ribbon>.sm-natal-discount,.sm-natal-ribbon>.sm-natal-ribbon-note{position:relative;z-index:1}
.sm-natal-spark{display:inline-flex;align-items:center;justify-content:center;width:28px;height:30px}
.sm-natal-spark svg{display:block;width:28px;height:30px}
.sm-natal-ornaments{position:absolute;left:18px;top:0;width:190px;height:76px;opacity:.8;pointer-events:none;z-index:0}
.sm-natal-ribbon:after{content:"✦  ·  ✧";position:absolute;right:28px;top:18px;color:#f8dda0;font-size:24px;letter-spacing:12px;pointer-events:none;opacity:.8}
.sm-hero-offer-badge-v3{background:linear-gradient(120deg,#c6122b,#e31b36)!important;border-color:#e7b85d!important}
.sm-desktop-hero,.sm-mobile-hero{background:radial-gradient(ellipse at 96% 92%,#fce2dd 0%,transparent 48%),linear-gradient(150deg,#fff,#fffaf0)!important}
.sm-offer-value-checkout{background:radial-gradient(circle at 100% 0%,#ffd77b25,transparent 38%),linear-gradient(145deg,#cc132c,#aa0b21)!important;border-top-color:#f8dda0!important;box-shadow:0 24px 55px #b20d2329!important}
.sm-offer-value #sm-offer-value-title>span,.sm-desktop-hero h1>span,.sm-mh-title-line-accent{color:#d01630!important;-webkit-text-fill-color:#d01630!important}
.sm-offer-value-eyebrow{background:#cd142e!important;border-color:#cd142e!important}
.sm-sales-dock{background:linear-gradient(110deg,#b20d23,#d01630)!important;border-color:#e7b85d!important;box-shadow:0 -6px 24px #b20d2326!important}
.sm-natal-gift-seal{display:flex;flex-wrap:nowrap;align-items:center;justify-content:center;gap:8px;margin:0 auto 14px;color:#f8dda0;max-width:100%}
.sm-natal-gift-seal svg{width:28px;height:30px;flex:none}
.sm-natal-gift-seal span{font-size:9px;font-weight:850;letter-spacing:.04em;line-height:1;white-space:nowrap;max-width:none;text-align:left}
@media(max-width:640px){.sm-natal-gift-seal{gap:7px}.sm-natal-gift-seal svg{width:24px;height:26px}.sm-natal-gift-seal span{font-size:8px;letter-spacing:.025em}}
.sm-offer-clear-label{display:block!important}
.sm-sales-dock .sm-dock-inventory strong:before{content:"✦ ";color:#f8dda0}
@media(max-width:1100px){.sm-natal-ornaments{left:-38px;width:145px;opacity:.5}.sm-natal-ribbon:after{right:9px;font-size:19px;letter-spacing:6px}}
@media(max-width:820px){.sm-natal-ornaments,.sm-natal-ribbon:after{display:none}.sm-natal-ribbon{min-height:50px}.sm-natal-spark,.sm-natal-spark svg{width:21px;height:24px}}
</style>`;
if (html.match(/<script id="sm-preview-offer-calendar-clock-v1-runtime">[\s\S]*?<\/script>/)?.[0] !== clock) throw new Error('Countdown was changed');
html = html.replace('</head>', '<meta name="robots" content="noindex,nofollow">' + css + '</head>');
fs.writeFileSync(target, html);
console.log('Christmas preview: R$47, 12x R$4,86, 80% OFF; R$235 reference and R$319 total; original daily countdown preserved.');
