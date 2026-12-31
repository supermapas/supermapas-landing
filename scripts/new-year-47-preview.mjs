import fs from 'node:fs';

const target = process.argv[2];
if (!target) throw new Error('Usage: node scripts/new-year-47-preview.mjs <html>');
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
replace('OFERTA ESPECIAL + 2 BÔNUS', 'OFERTA DE ANO NOVO + 2 BÔNUS', 2);
replace('<span class="sm-offer-value-eyebrow">O QUE VOCÊ RECEBE</span>', '<span class="sm-offer-value-eyebrow">OFERTA DE ANO NOVO • MAIS CLAREZA PARA ESTUDAR</span>');
replace('<span class="sm-offer-clear-label">OFERTA VÁLIDA NOS DIAS</span>', '<span class="sm-offer-clear-label">OFERTA DE ANO NOVO • 80% OFF</span>');
replace('QUERO DOMINAR PORTUGUÊS', 'APROVEITAR A OFERTA', 4);
replace('<div class="sm-dock-inventory">98 Supermapas + 50 Super-Resumos + 190 Supercards</div>', '<div class="sm-dock-inventory"><strong>OFERTA DE ANO NOVO</strong><span>98 Supermapas + 2 bônus para estudar</span></div>');
replace('aria-label="Oferta termina hoje"><span>TERMINA HOJE</span>', 'aria-label="Oferta de Ano Novo termina hoje"><span>ANO NOVO</span>');

const giftIcon = '<svg viewBox="0 0 32 32" fill="none" aria-hidden="true" focusable="false"><path d="m16 2 3.6 9.5L29 15l-9.4 3.5L16 28l-3.6-9.5L3 15l9.4-3.5Z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="M26 2v6M23 5h6M5 24v6M2 27h6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>';
const ornaments = '<span class="sm-newyear-ornaments" aria-hidden="true"><svg viewBox="0 0 190 76" fill="none" focusable="false"><g stroke="#f8dda0" stroke-width="1.7" stroke-linecap="round"><path d="M40 10v10m0 30v12M14 36h11m29 0h12M22 18l8 8m20 20 8 8M22 54l8-8m20-20 8-8M121 4v9m0 24v10m-22-22h9m26 0h10m-39-16 7 7m18 18 7 7m-32 0 7-7m18-18 7-7"/></g><g fill="#f8dda0"><path d="m40 28 2.5 5.5 6 .7-4.5 4 .9 6-4.9-2.8-4.9 2.8.9-6-4.5-4 6-.7Z"/><circle cx="85" cy="55" r="2"/><circle cx="160" cy="40" r="2"/><path d="m171 9 2 5 5 2-5 2-2 5-2-5-5-2 5-2Z"/></g></svg></span>';
const ribbon = '<div class="sm-newyear-ribbon" role="note" aria-label="Oferta de Ano Novo, 80% de desconto">'+ornaments+'<span class="sm-newyear-spark" aria-hidden="true">'+giftIcon+'</span><strong>OFERTA DE ANO NOVO</strong><span class="sm-newyear-discount">80% OFF</span><span class="sm-newyear-ribbon-note">COMECE O ANO COM MAIS CLAREZA</span></div>';
for (const kind of ['desktop', 'mobile']) {
  const section = `<section class="sm-${kind}-hero" id="inicio-${kind}" aria-label="Supermapas de Língua Portuguesa">`;
  replace(section, section + ribbon);
}
replace('<span class="sm-offer-clear-label">OFERTA DE ANO NOVO • 80% OFF</span>', '<div class="sm-newyear-gift-seal" aria-hidden="true">'+giftIcon+'<span>COMECE O ANO COM MAIS CLAREZA</span></div><span class="sm-offer-clear-label">OFERTA DE ANO NOVO • 80% OFF</span>');

const css = `<style id="sm-newyear-47-design">
:root{--newyear-blue:#304d92;--newyear-deep:#111d3d;--newyear-gold:#f0ce83;--newyear-button:linear-gradient(135deg,#f8dda0,#e7b85d)}
.sm-newyear-ribbon{box-sizing:border-box;display:flex;align-items:center;justify-content:center;gap:18px;min-height:58px;padding:10px 20px;background:var(--newyear-deep);border-bottom:2px solid var(--newyear-gold);color:#fff;text-align:center}
.sm-newyear-ribbon strong{font-size:17px;font-weight:950;letter-spacing:.1em;white-space:nowrap;line-height:1.15}
.sm-newyear-spark{font-size:24px;color:var(--newyear-gold)}
.sm-newyear-discount{display:inline-flex;align-items:center;justify-content:center;padding:7px 11px;border-radius:8px;background:var(--newyear-button);color:#fff;font-size:13px;font-weight:950;white-space:nowrap;line-height:1}
.sm-newyear-ribbon-note{font-size:10px;font-weight:800;letter-spacing:.1em;color:#f0ce83}
.sm-desktop-hero,.sm-mobile-hero{background:radial-gradient(ellipse at 95% 95%,#e6eaf6 0%,transparent 45%),linear-gradient(150deg,#fff,#f7f8fd)!important}
.sm-dh-header{border-bottom-color:#304d9222!important}
.sm-desktop-hero h1>span,.sm-dh-title-accent,.sm-mh-title-line-accent{color:var(--newyear-blue)!important;-webkit-text-fill-color:var(--newyear-blue)!important}
.sm-hero-offer-badge-v3{background:var(--newyear-blue)!important;border-color:#f0ce83!important;box-shadow:0 8px 24px #111d3d17!important}
.sm-hero-offer-badge-v3 strong{background:var(--newyear-button)!important;color:#fff!important;-webkit-text-fill-color:#fff!important}
.sm-hero-offer-badge-v3 span{color:#fff!important;-webkit-text-fill-color:#fff!important}
.sm-dh-primary,.sm-mh-cta,.sm-desktop-hero .sm-dh-header .sm-dh-header-cta{background:var(--newyear-button)!important;color:#fff!important;-webkit-text-fill-color:#fff!important;box-shadow:0 12px 24px #be914b35!important}
.sm-dh-primary b,.sm-mh-cta b{background:#fff!important;color:#243b76!important;-webkit-text-fill-color:#243b76!important}
.sm-offer-value{background:linear-gradient(180deg,#f4f6fc,#fff)!important}
.sm-offer-value-eyebrow{background:var(--newyear-blue)!important;color:#fff!important;-webkit-text-fill-color:#fff!important;border-color:var(--newyear-blue)!important;font-size:11px!important;letter-spacing:.06em!important}
.sm-offer-value-checkout{background:radial-gradient(circle at 98% 0%,#f0ce8326,transparent 42%),linear-gradient(145deg,#111d3d,#293e78)!important;border:1px solid #c49b5066!important;border-top:4px solid var(--newyear-gold)!important;box-shadow:0 24px 55px #111d3d2b!important}
.sm-offer-clear-label{color:var(--newyear-gold)!important;-webkit-text-fill-color:var(--newyear-gold)!important;font-weight:950!important;letter-spacing:.06em!important}
.sm-offer-clear-range,.sm-offer-clear-countdown>div>strong{color:#fff!important;-webkit-text-fill-color:#fff!important}
.sm-offer-clear-countdown>i{color:var(--newyear-gold)!important;-webkit-text-fill-color:var(--newyear-gold)!important}
.sm-offer-clear-countdown small{color:#dce4f5!important;-webkit-text-fill-color:#dce4f5!important}
.sm-offer-clear-today,.sm-offer-price-today strong{background:var(--newyear-gold)!important;color:#111d3d!important;-webkit-text-fill-color:#111d3d!important;box-shadow:0 6px 16px #0002!important}
.sm-offer-value-was--total span,.sm-offer-value-was--total s,.sm-offer-value-installments,.sm-offer-value-installments strong,.sm-offer-value-perks strong,.sm-offer-value-perks b,.sm-offer-value-trust,.sm-offer-value-trust span{color:#fff!important;-webkit-text-fill-color:#fff!important}
.sm-offer-value-perks small{color:#dce4f5!important;-webkit-text-fill-color:#dce4f5!important}
.sm-offer-value-final,.sm-offer-value-final sup,.sm-offer-value-final strong,.sm-offer-value-final>span{color:#fff!important;-webkit-text-fill-color:#fff!important}
.sm-offer-value-cta{background:var(--newyear-button)!important;box-shadow:0 14px 30px #0003!important}
.sm-sales-dock{background:var(--newyear-deep)!important;border-color:#f0ce8380!important;box-shadow:0 -6px 24px #111d3d26!important}
.sm-sales-dock .sm-dock-discount{color:#f0ce83!important;-webkit-text-fill-color:#f0ce83!important}
.sm-sales-dock .sm-dock-discount strong{background:var(--newyear-gold)!important;color:#111d3d!important;-webkit-text-fill-color:#111d3d!important}
.sm-sales-dock .sm-dock-inventory{display:flex!important;flex-direction:column!important;gap:3px!important}
.sm-sales-dock .sm-dock-inventory strong{display:block!important;color:#fff!important;font-size:12px!important;letter-spacing:.04em!important}
.sm-sales-dock .sm-dock-inventory span{display:block!important;color:#dce4f5!important;font-size:10px!important}
.sm-sales-dock .sm-dock-urgency span{color:#f0ce83!important;-webkit-text-fill-color:#f0ce83!important;white-space:normal!important;text-align:center!important;line-height:1.1!important}
.sm-sales-dock .sm-dock-urgency strong{color:#fff!important;-webkit-text-fill-color:#fff!important}
.sm-sales-dock .sm-dock-checkout{background:var(--newyear-button)!important;border-color:#e7b85d!important;color:#fff!important;-webkit-text-fill-color:#fff!important}
.sm-sales-dock .sm-dock-checkout span,.sm-sales-dock .sm-dock-checkout b{color:#fff!important;-webkit-text-fill-color:#fff!important}
@media(max-width:820px){.sm-sales-dock .sm-dock-inventory{display:none!important}.sm-sales-dock .sm-dock-urgency span{font-size:7.4px!important;letter-spacing:0!important}.sm-newyear-ribbon-note{display:none}}
@media(max-width:640px){.sm-newyear-ribbon{min-height:46px;padding:8px 10px;gap:9px;flex-wrap:nowrap}.sm-newyear-ribbon strong{font-size:12px;letter-spacing:.04em}.sm-newyear-discount{font-size:10px;padding:6px 8px}.sm-newyear-spark{font-size:17px}.sm-hero-offer-badge-v3 span{font-size:10px!important;letter-spacing:0!important}.sm-offer-value-eyebrow{font-size:9px!important;letter-spacing:.025em!important}}
@media(max-width:360px){.sm-newyear-ribbon strong{font-size:11px}.sm-newyear-ribbon{gap:7px}.sm-hero-offer-badge-v3 span{font-size:9px!important}}

/* Midnight blue and gold New Year hierarchy: gold actions always use dark navy text. */
.sm-mobile-hero .sm-mh-first-line{color:#201d25!important;-webkit-text-fill-color:#201d25!important}
.sm-offer-value #sm-offer-value-title>span{color:#304d92!important;-webkit-text-fill-color:#304d92!important}
.sm-sales-dock .sm-dock-discount{background:linear-gradient(135deg,#f8dda0,#e7b85d)!important;color:#111d3d!important;-webkit-text-fill-color:#111d3d!important}
.sm-newyear-discount,.sm-hero-offer-badge-v3 strong{color:#111d3d!important;-webkit-text-fill-color:#111d3d!important}
.sm-dh-primary,.sm-mh-cta,.sm-dh-primary span,.sm-mh-cta span,.sm-desktop-hero .sm-dh-header .sm-dh-header-cta,.sm-offer-value-cta,.sm-offer-value-cta span,.sm-offer-value-cta b,.sm-sales-dock .sm-dock-checkout,.sm-sales-dock .sm-dock-checkout span,.sm-sales-dock .sm-dock-checkout b{color:#111d3d!important;-webkit-text-fill-color:#111d3d!important}
.sm-dh-primary b,.sm-mh-cta b,.sm-offer-value-cta b{background:#111d3d14!important;color:#111d3d!important;-webkit-text-fill-color:#111d3d!important}
.sm-sales-dock .sm-dock-checkout{border-color:#e7b85d!important;box-shadow:0 5px 16px #0002!important}
.sm-sales-dock .sm-dock-whatsapp{background:transparent!important;border:1px solid #f0ce8366!important;color:#f0ce83!important;-webkit-text-fill-color:#f0ce83!important}
.sm-sales-dock .sm-dock-whatsapp span,.sm-sales-dock .sm-dock-whatsapp svg{color:#f0ce83!important;-webkit-text-fill-color:#f0ce83!important;fill:currentColor!important}
/* Midnight blue, gold fireworks and celebration details, with no moving decoration. */
.sm-newyear-ribbon{position:relative;isolation:isolate;overflow:hidden;background:linear-gradient(110deg,#142449,#2b4282 55%,#1b2f60)!important;min-height:66px}
.sm-newyear-ribbon>strong,.sm-newyear-ribbon>.sm-newyear-spark,.sm-newyear-ribbon>.sm-newyear-discount,.sm-newyear-ribbon>.sm-newyear-ribbon-note{position:relative;z-index:1}
.sm-newyear-spark{display:inline-flex;align-items:center;justify-content:center;width:28px;height:30px}
.sm-newyear-spark svg{display:block;width:28px;height:30px}
.sm-newyear-ornaments{position:absolute;left:18px;top:0;width:190px;height:76px;opacity:.8;pointer-events:none;z-index:0}
.sm-newyear-ribbon:after{content:"✦  ·  ✧";position:absolute;right:28px;top:18px;color:#f8dda0;font-size:24px;letter-spacing:12px;pointer-events:none;opacity:.8}
.sm-hero-offer-badge-v3{background:linear-gradient(120deg,#20366b,#354f94)!important;border-color:#e7b85d!important}
.sm-desktop-hero,.sm-mobile-hero{background:radial-gradient(ellipse at 96% 92%,#e4eafa 0%,transparent 48%),linear-gradient(150deg,#fff,#f8f9ff)!important}
.sm-offer-value-checkout{background:radial-gradient(circle at 100% 0%,#ffd77b25,transparent 38%),linear-gradient(145deg,#243b76,#101d40)!important;border-top-color:#f8dda0!important;box-shadow:0 24px 55px #14244929!important}
.sm-offer-value #sm-offer-value-title>span,.sm-desktop-hero h1>span,.sm-mh-title-line-accent{color:#304d92!important;-webkit-text-fill-color:#304d92!important}
.sm-offer-value-eyebrow{background:#243b76!important;border-color:#243b76!important}
.sm-sales-dock{background:linear-gradient(110deg,#142449,#304d92)!important;border-color:#e7b85d!important;box-shadow:0 -6px 24px #14244926!important}
.sm-newyear-gift-seal{display:flex;flex-wrap:nowrap;align-items:center;justify-content:center;gap:8px;margin:0 auto 14px;color:#f8dda0;max-width:100%}
.sm-newyear-gift-seal svg{width:28px;height:30px;flex:none}
.sm-newyear-gift-seal span{font-size:9px;font-weight:850;letter-spacing:.04em;line-height:1;white-space:nowrap;max-width:none;text-align:left}
@media(max-width:640px){.sm-newyear-gift-seal{gap:7px}.sm-newyear-gift-seal svg{width:24px;height:26px}.sm-newyear-gift-seal span{font-size:8px;letter-spacing:.025em}}
.sm-offer-clear-label{display:block!important}
.sm-sales-dock .sm-dock-inventory strong:before{content:"✦ ";color:#f8dda0}
@media(max-width:1100px){.sm-newyear-ornaments{left:-38px;width:145px;opacity:.5}.sm-newyear-ribbon:after{right:9px;font-size:19px;letter-spacing:6px}}
@media(max-width:820px){.sm-newyear-ornaments,.sm-newyear-ribbon:after{display:none}.sm-newyear-ribbon{min-height:50px}.sm-newyear-spark,.sm-newyear-spark svg{width:21px;height:24px}}
@media(max-width:640px){.sm-mobile-hero .sm-mh-title-line-accent{white-space:normal!important;max-width:100%!important;line-height:1.05!important;overflow:visible!important;font-size:clamp(22px,6vw,30px)!important}}
@media(max-width:360px){.sm-mobile-hero .sm-hero-offer-badge-v3 span{font-size:8px!important;letter-spacing:-.02em!important;white-space:nowrap!important;min-width:0!important}}
</style>`;
if (html.match(/<script id="sm-preview-offer-calendar-clock-v1-runtime">[\s\S]*?<\/script>/)?.[0] !== clock) throw new Error('Countdown was changed');
html = html.replace('</head>', '<meta name="robots" content="noindex,nofollow">' + css + '</head>');
fs.writeFileSync(target, html);
console.log('New Year preview: R$47, 12x R$4,86, 80% OFF; R$235 reference and R$319 total; original daily countdown preserved.');
