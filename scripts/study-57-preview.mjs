import fs from 'node:fs';

const target = process.argv[2];
if (!target) throw new Error('Usage: node scripts/study-57-preview.mjs <html>');
let html = fs.readFileSync(target, 'utf8');
const replace = (before, after, minimum = 1) => {
  const count = html.split(before).length - 1;
  if (count < minimum) throw new Error('Missing expected source: ' + before);
  html = html.split(before).join(after);
};
const clock = html.match(/<script id="sm-preview-offer-calendar-clock-v1-runtime">[\s\S]*?<\/script>/)?.[0];
if (!clock) throw new Error('Daily midnight countdown missing');

// R$57 is 30% of R$190; R$190 + R$37 + R$47 in bonuses totals R$274.
replace('70% OFF', '70% OFF', 3);
replace('70% de desconto', '70% de desconto');
replace('Setenta por cento de desconto', 'Setenta por cento de desconto');
replace('R$ 223,33', 'R$ 190,00', 2);
replace('R$ 307,33', 'R$ 274,00', 3);
replace('12x de R$ 6,93', '12x de R$ 5,90');
replace('12x de R$6,93 ou R$67 à vista', '12x de R$5,90 ou R$57 à vista');
replace('<div class="sm-offer-value-final"><sup>R$</sup><strong>67</strong><span>,00</span></div>', '<div class="sm-offer-value-final"><sup>R$</sup><strong>57</strong><span>,00</span></div>');
replace('OFERTA ESPECIAL + 2 BÔNUS', 'VOLTA AOS ESTUDOS + 2 BÔNUS', 2);
replace('<span class="sm-offer-value-eyebrow">O QUE VOCÊ RECEBE</span>', '<span class="sm-offer-value-eyebrow">VOLTA AOS ESTUDOS • PORTUGUÊS COM MAIS CLAREZA</span>');
replace('<span class="sm-offer-clear-label">OFERTA VÁLIDA NOS DIAS</span>', '<span class="sm-offer-clear-label">VOLTA AOS ESTUDOS • 70% OFF</span>');
replace('QUERO DOMINAR PORTUGUÊS', 'APROVEITAR A OFERTA', 4);
replace('<div class="sm-dock-inventory">98 Supermapas + 50 Super-Resumos + 190 Supercards</div>', '<div class="sm-dock-inventory"><strong>VOLTA AOS ESTUDOS</strong><span>98 Supermapas + 2 bônus para estudar</span></div>');
replace('aria-label="Oferta termina hoje"><span>TERMINA HOJE</span>', 'aria-label="Oferta Volta aos Estudos termina hoje"><span>VOLTA AOS ESTUDOS</span>');

const giftIcon = '<svg viewBox="0 0 32 32" fill="none" aria-hidden="true" focusable="false"><path d="M16 8C12 4 6 4 3 6v21c4-2 9-2 13 1 4-3 9-3 13-1V6c-3-2-9-2-13 2Zm0 0v20M7 11c2-.5 4 0 6 1M7 16c2-.5 4 0 6 1M19 12c2-1 4-1.5 6-1M19 17c2-1 4-1.5 6-1" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const ornaments = '';
const ribbon = '<div class="sm-study-ribbon" role="note" aria-label="Oferta Volta aos Estudos, 70% de desconto">'+ornaments+'<span class="sm-study-spark" aria-hidden="true">'+giftIcon+'</span><strong>VOLTA AOS ESTUDOS</strong><span class="sm-study-discount">70% OFF</span><span class="sm-study-ribbon-note">RETOME COM MAIS CLAREZA</span></div>';
for (const kind of ['desktop', 'mobile']) {
  const section = `<section class="sm-${kind}-hero" id="inicio-${kind}" aria-label="Supermapas de Língua Portuguesa">`;
  replace(section, section + ribbon);
}

const css = `<style id="sm-study-47-design">
:root{--study-blue:#304d92;--study-deep:#111d3d;--study-gold:#f0ce83;--study-button:linear-gradient(135deg,#f8dda0,#e7b85d)}
.sm-study-ribbon{box-sizing:border-box;display:flex;align-items:center;justify-content:center;gap:18px;min-height:58px;padding:10px 20px;background:var(--study-deep);border-bottom:2px solid var(--study-gold);color:#fff;text-align:center}
.sm-study-ribbon strong{font-size:17px;font-weight:950;letter-spacing:.1em;white-space:nowrap;line-height:1.15}
.sm-study-spark{font-size:24px;color:var(--study-gold)}
.sm-study-discount{display:inline-flex;align-items:center;justify-content:center;padding:7px 11px;border-radius:8px;background:var(--study-button);color:#fff;font-size:13px;font-weight:950;white-space:nowrap;line-height:1}
.sm-study-ribbon-note{font-size:10px;font-weight:800;letter-spacing:.1em;color:#f0ce83}
.sm-desktop-hero,.sm-mobile-hero{background:radial-gradient(ellipse at 95% 95%,#e6eaf6 0%,transparent 45%),linear-gradient(150deg,#fff,#f7f8fd)!important}
.sm-dh-header{border-bottom-color:#304d9222!important}
.sm-desktop-hero h1>span,.sm-dh-title-accent,.sm-mh-title-line-accent{color:var(--study-blue)!important;-webkit-text-fill-color:var(--study-blue)!important}
.sm-hero-offer-badge-v3{background:var(--study-blue)!important;border-color:#f0ce83!important;box-shadow:0 8px 24px #111d3d17!important}
.sm-hero-offer-badge-v3 strong{background:var(--study-button)!important;color:#fff!important;-webkit-text-fill-color:#fff!important}
.sm-hero-offer-badge-v3 span{color:#fff!important;-webkit-text-fill-color:#fff!important}
.sm-dh-primary,.sm-mh-cta,.sm-desktop-hero .sm-dh-header .sm-dh-header-cta{background:var(--study-button)!important;color:#fff!important;-webkit-text-fill-color:#fff!important;box-shadow:0 12px 24px #be914b35!important}
.sm-dh-primary b,.sm-mh-cta b{background:#fff!important;color:#243b76!important;-webkit-text-fill-color:#243b76!important}
.sm-offer-value{background:linear-gradient(180deg,#f4f6fc,#fff)!important}
.sm-offer-value-eyebrow{background:var(--study-blue)!important;color:#fff!important;-webkit-text-fill-color:#fff!important;border-color:var(--study-blue)!important;font-size:11px!important;letter-spacing:.06em!important}
.sm-offer-value-checkout{background:radial-gradient(circle at 98% 0%,#f0ce8326,transparent 42%),linear-gradient(145deg,#111d3d,#293e78)!important;border:1px solid #c49b5066!important;border-top:4px solid var(--study-gold)!important;box-shadow:0 24px 55px #111d3d2b!important}
.sm-offer-clear-label{color:var(--study-gold)!important;-webkit-text-fill-color:var(--study-gold)!important;font-weight:950!important;letter-spacing:.06em!important}
.sm-offer-clear-range,.sm-offer-clear-countdown>div>strong{color:#fff!important;-webkit-text-fill-color:#fff!important}
.sm-offer-clear-countdown>i{color:var(--study-gold)!important;-webkit-text-fill-color:var(--study-gold)!important}
.sm-offer-clear-countdown small{color:#dce4f5!important;-webkit-text-fill-color:#dce4f5!important}
.sm-offer-clear-today,.sm-offer-price-today strong{background:var(--study-gold)!important;color:#111d3d!important;-webkit-text-fill-color:#111d3d!important;box-shadow:0 6px 16px #0002!important}
.sm-offer-value-was--total span,.sm-offer-value-was--total s,.sm-offer-value-installments,.sm-offer-value-installments strong,.sm-offer-value-perks strong,.sm-offer-value-perks b,.sm-offer-value-trust,.sm-offer-value-trust span{color:#fff!important;-webkit-text-fill-color:#fff!important}
.sm-offer-value-perks small{color:#dce4f5!important;-webkit-text-fill-color:#dce4f5!important}
.sm-offer-value-final,.sm-offer-value-final sup,.sm-offer-value-final strong,.sm-offer-value-final>span{color:#fff!important;-webkit-text-fill-color:#fff!important}
.sm-offer-value-cta{background:var(--study-button)!important;box-shadow:0 14px 30px #0003!important}
.sm-sales-dock{background:var(--study-deep)!important;border-color:#f0ce8380!important;box-shadow:0 -6px 24px #111d3d26!important}
.sm-sales-dock .sm-dock-discount{color:#f0ce83!important;-webkit-text-fill-color:#f0ce83!important}
.sm-sales-dock .sm-dock-discount strong{background:var(--study-gold)!important;color:#111d3d!important;-webkit-text-fill-color:#111d3d!important}
.sm-sales-dock .sm-dock-inventory{display:flex!important;flex-direction:column!important;gap:3px!important}
.sm-sales-dock .sm-dock-inventory strong{display:block!important;color:#fff!important;font-size:12px!important;letter-spacing:.04em!important}
.sm-sales-dock .sm-dock-inventory span{display:block!important;color:#dce4f5!important;font-size:10px!important}
.sm-sales-dock .sm-dock-urgency span{color:#f0ce83!important;-webkit-text-fill-color:#f0ce83!important;white-space:normal!important;text-align:center!important;line-height:1.1!important}
.sm-sales-dock .sm-dock-urgency strong{color:#fff!important;-webkit-text-fill-color:#fff!important}
.sm-sales-dock .sm-dock-checkout{background:var(--study-button)!important;border-color:#e7b85d!important;color:#fff!important;-webkit-text-fill-color:#fff!important}
.sm-sales-dock .sm-dock-checkout span,.sm-sales-dock .sm-dock-checkout b{color:#fff!important;-webkit-text-fill-color:#fff!important}
@media(max-width:820px){.sm-sales-dock .sm-dock-inventory{display:none!important}.sm-sales-dock .sm-dock-urgency span{font-size:7.4px!important;letter-spacing:0!important}.sm-study-ribbon-note{display:none}}
@media(max-width:640px){.sm-study-ribbon{min-height:46px;padding:8px 10px;gap:9px;flex-wrap:nowrap}.sm-study-ribbon strong{font-size:12px;letter-spacing:.04em}.sm-study-discount{font-size:10px;padding:6px 8px}.sm-study-spark{font-size:17px}.sm-hero-offer-badge-v3 span{font-size:10px!important;letter-spacing:0!important}.sm-offer-value-eyebrow{font-size:9px!important;letter-spacing:.025em!important}}
@media(max-width:360px){.sm-study-ribbon strong{font-size:11px}.sm-study-ribbon{gap:7px}.sm-hero-offer-badge-v3 span{font-size:9px!important}}

/* Midnight blue and gold New Year hierarchy: gold actions always use dark navy text. */
.sm-mobile-hero .sm-mh-first-line{color:#201d25!important;-webkit-text-fill-color:#201d25!important}
.sm-offer-value #sm-offer-value-title>span{color:#304d92!important;-webkit-text-fill-color:#304d92!important}
.sm-sales-dock .sm-dock-discount{background:linear-gradient(135deg,#f8dda0,#e7b85d)!important;color:#111d3d!important;-webkit-text-fill-color:#111d3d!important}
.sm-study-discount,.sm-hero-offer-badge-v3 strong{color:#111d3d!important;-webkit-text-fill-color:#111d3d!important}
.sm-dh-primary,.sm-mh-cta,.sm-dh-primary span,.sm-mh-cta span,.sm-desktop-hero .sm-dh-header .sm-dh-header-cta,.sm-offer-value-cta,.sm-offer-value-cta span,.sm-offer-value-cta b,.sm-sales-dock .sm-dock-checkout,.sm-sales-dock .sm-dock-checkout span,.sm-sales-dock .sm-dock-checkout b{color:#111d3d!important;-webkit-text-fill-color:#111d3d!important}
.sm-dh-primary b,.sm-mh-cta b,.sm-offer-value-cta b{background:#111d3d14!important;color:#111d3d!important;-webkit-text-fill-color:#111d3d!important}
.sm-sales-dock .sm-dock-checkout{border-color:#e7b85d!important;box-shadow:0 5px 16px #0002!important}
.sm-sales-dock .sm-dock-whatsapp{background:transparent!important;border:1px solid #f0ce8366!important;color:#f0ce83!important;-webkit-text-fill-color:#f0ce83!important}
.sm-sales-dock .sm-dock-whatsapp span,.sm-sales-dock .sm-dock-whatsapp svg{color:#f0ce83!important;-webkit-text-fill-color:#f0ce83!important;fill:currentColor!important}
/* Midnight blue, gold fireworks and celebration details, with no moving decoration. */
.sm-study-ribbon{position:relative;isolation:isolate;overflow:hidden;background:linear-gradient(110deg,#142449,#2b4282 55%,#1b2f60)!important;min-height:66px}
.sm-study-ribbon>strong,.sm-study-ribbon>.sm-study-spark,.sm-study-ribbon>.sm-study-discount,.sm-study-ribbon>.sm-study-ribbon-note{position:relative;z-index:1}
.sm-study-spark{display:inline-flex;align-items:center;justify-content:center;width:28px;height:30px}
.sm-study-spark svg{display:block;width:28px;height:30px}
.sm-study-ornaments{position:absolute;left:18px;top:0;width:190px;height:76px;opacity:.8;pointer-events:none;z-index:0}
.sm-study-ribbon:after{content:none;position:absolute;right:28px;top:18px;color:#f8dda0;font-size:24px;letter-spacing:12px;pointer-events:none;opacity:.8}
.sm-hero-offer-badge-v3{background:linear-gradient(120deg,#20366b,#354f94)!important;border-color:#e7b85d!important}
.sm-desktop-hero,.sm-mobile-hero{background:radial-gradient(ellipse at 96% 92%,#e4eafa 0%,transparent 48%),linear-gradient(150deg,#fff,#f8f9ff)!important}
.sm-offer-value-checkout{background:radial-gradient(circle at 100% 0%,#ffd77b25,transparent 38%),linear-gradient(145deg,#243b76,#101d40)!important;border-top-color:#f8dda0!important;box-shadow:0 24px 55px #14244929!important}
.sm-offer-value #sm-offer-value-title>span,.sm-desktop-hero h1>span,.sm-mh-title-line-accent{color:#304d92!important;-webkit-text-fill-color:#304d92!important}
.sm-offer-value-eyebrow{background:#243b76!important;border-color:#243b76!important}
.sm-sales-dock{background:linear-gradient(110deg,#142449,#304d92)!important;border-color:#e7b85d!important;box-shadow:0 -6px 24px #14244926!important}
.sm-offer-clear-label{display:block!important}
.sm-sales-dock .sm-dock-inventory strong:before{content:"✦ ";color:#f8dda0}
@media(max-width:1100px){.sm-study-ornaments{left:-38px;width:145px;opacity:.5}.sm-study-ribbon:after{right:9px;font-size:19px;letter-spacing:6px}}
@media(max-width:820px){.sm-study-ornaments,.sm-study-ribbon:after{display:none}.sm-study-ribbon{min-height:50px}.sm-study-spark,.sm-study-spark svg{width:21px;height:24px}}
@media(max-width:640px){.sm-mobile-hero .sm-mh-title-line-accent{white-space:normal!important;max-width:100%!important;line-height:1.05!important;overflow:visible!important;font-size:clamp(22px,6vw,30px)!important}}
@media(max-width:360px){.sm-mobile-hero .sm-hero-offer-badge-v3 span{font-size:8px!important;letter-spacing:-.02em!important;white-space:nowrap!important;min-width:0!important}}
/* Use the space above the offer for a clearer title, date and countdown. */
@media(max-width:820px){.sm-offer-value-layout{grid-template-columns:minmax(0,1fr)!important;min-width:0!important}.sm-offer-value-layout>*{box-sizing:border-box!important;min-width:0!important;width:100%!important;max-width:100%!important}.sm-offer-value-bridge p{max-width:100%!important;white-space:normal!important}}
.sm-offer-value-checkout .sm-offer-clear-label{font-size:13px!important;line-height:1.2!important;letter-spacing:.055em!important}
.sm-offer-value-checkout .sm-offer-clear-range{font-size:28px!important;line-height:1.12!important}
.sm-offer-value-checkout .sm-offer-clear-countdown>div>strong{font-size:56px!important}
.sm-offer-value-checkout .sm-offer-clear-countdown>div>small{font-size:9px!important}
.sm-offer-value-checkout .sm-offer-clear-countdown>i{font-size:44px!important}
@media(max-width:640px){.sm-offer-value-checkout .sm-offer-clear-label{font-size:13px!important;letter-spacing:.025em!important}.sm-offer-value-checkout .sm-offer-clear-range{font-size:clamp(24px,7vw,28px)!important}.sm-offer-value-checkout .sm-offer-clear-countdown{gap:7px!important}.sm-offer-value-checkout .sm-offer-clear-countdown>div{min-width:54px!important}.sm-offer-value-checkout .sm-offer-clear-countdown>div>strong{font-size:clamp(48px,13.5vw,56px)!important}.sm-offer-value-checkout .sm-offer-clear-countdown>i{font-size:39px!important}}
@media(max-width:360px){.sm-offer-value-checkout .sm-offer-clear-label{font-size:12px!important;letter-spacing:0!important}.sm-offer-value-checkout .sm-offer-clear-countdown{gap:5px!important}.sm-offer-value-checkout .sm-offer-clear-countdown>div{min-width:50px!important}.sm-offer-value-checkout .sm-offer-clear-countdown>i{font-size:36px!important}}
/* Larger mobile offer bar, using the full copy width and balanced label spacing. */
@media(max-width:640px){.sm-mobile-hero .sm-hero-offer-badge-v3{box-sizing:border-box!important;display:flex!important;align-items:center!important;width:100%!important;max-width:100%!important;min-height:56px!important;padding:5px 6px!important;gap:8px!important}.sm-mobile-hero .sm-hero-offer-badge-v3 strong{display:flex!important;align-items:center!important;justify-content:center!important;flex:0 0 auto!important;box-sizing:border-box!important;min-height:42px!important;padding:8px 12px!important;font-size:14px!important;line-height:1!important;white-space:nowrap!important}.sm-mobile-hero .sm-hero-offer-badge-v3 span{display:flex!important;align-items:center!important;justify-content:center!important;flex:1 1 auto!important;min-width:0!important;width:auto!important;padding:0!important;font-size:clamp(10px,3vw,12px)!important;line-height:1.15!important;letter-spacing:0!important;white-space:nowrap!important;text-align:center!important}}
</style>`;
if (html.match(/<script id="sm-preview-offer-calendar-clock-v1-runtime">[\s\S]*?<\/script>/)?.[0] !== clock) throw new Error('Countdown was changed');
html = html.replace('</head>', '<meta name="robots" content="noindex,nofollow">' + css + '</head>');
fs.writeFileSync(target, html);
console.log('Study preview: R$57, 12x R$5,90, 70% OFF; R$190 reference and R$274 total; original daily countdown preserved.');
