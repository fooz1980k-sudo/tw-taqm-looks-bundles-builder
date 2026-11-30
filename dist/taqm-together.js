import { LitElement as Q, nothing as O, html as c, css as J } from "lit";
import { property as V, state as D } from "lit/decorators.js";
const f = () => window.salla ?? window.Salla, E = async () => {
  var t, a;
  try {
    await ((a = (t = f()) == null ? void 0 : t.onReady) == null ? void 0 : a.call(t));
  } catch {
  }
}, U = () => {
  var t, a, e, r, n;
  try {
    const i = ((a = (t = f()) == null ? void 0 : t.lang) == null ? void 0 : a.locale) ?? ((n = (r = (e = f()) == null ? void 0 : e.config) == null ? void 0 : r.get) == null ? void 0 : n.call(r, "user.language_code"));
    if (typeof i == "string" && i) return i.slice(0, 2);
  } catch {
  }
  return (document.documentElement.lang || "ar").slice(0, 2);
}, Z = () => U() === "en", u = (t, a) => Z() ? a : t, _ = (t, a = "") => {
  if (t == null) return a;
  if (typeof t == "string") {
    const e = t.trim();
    if (e.startsWith("{") && e.endsWith("}"))
      try {
        return _(JSON.parse(e), a);
      } catch {
      }
    return e || a;
  }
  if (typeof t == "number" || typeof t == "boolean") return String(t);
  if (typeof t == "object") {
    const e = t, r = e[U()] ?? e.ar ?? e.en ?? Object.values(e).find((n) => typeof n == "string" && n);
    return typeof r == "string" && r.trim() ? r : a;
  }
  return a;
}, p = (t, a = "") => {
  const e = Array.isArray(t) ? t[0] : t, r = typeof e == "object" && e ? e.value : e;
  return r == null || r === "" ? a : String(r);
}, g = (t, a = 0) => {
  const e = Number(t);
  return t === "" || t == null || !Number.isFinite(e) ? a : e;
}, b = (t, a = !1) => t == null || t === "" ? a : t === !0 || t === "true" || t === 1 || t === "1", x = (t) => {
  const a = typeof t == "object" && t ? t.amount : t, e = Number(a);
  return Number.isFinite(e) ? e : 0;
}, tt = (t) => {
  if (!t) return null;
  const a = typeof t == "number" ? t < 1e12 ? t * 1e3 : t : Date.parse(String(t).replace(" ", "T"));
  return Number.isFinite(a) && a > Date.now() ? a : null;
};
function Y(t) {
  var l, s, d, m, h, N, C, R, q;
  const a = x(t == null ? void 0 : t.sale_price), e = x((t == null ? void 0 : t.regular_price) ?? (t == null ? void 0 : t.price)), r = a && a < e ? a : x(t == null ? void 0 : t.price) || e, n = Math.max(x(t == null ? void 0 : t.regular_price), x(t == null ? void 0 : t.price), r), i = (Array.isArray(t == null ? void 0 : t.images) ? t.images : []).map((S) => String((S == null ? void 0 : S.url) ?? S ?? "")).filter(Boolean), o = (t == null ? void 0 : t.sold_quantity) ?? (t == null ? void 0 : t.sold);
  return {
    id: Number(t == null ? void 0 : t.id),
    name: String((t == null ? void 0 : t.name) ?? ""),
    url: String((t == null ? void 0 : t.url) ?? "#"),
    image: String(((l = t == null ? void 0 : t.image) == null ? void 0 : l.url) ?? (t == null ? void 0 : t.main_image) ?? (t == null ? void 0 : t.thumbnail) ?? i[0] ?? ""),
    images: i,
    price: r,
    regular: n,
    discount: n > r ? Math.round((1 - r / n) * 100) : 0,
    rating: x(((s = t == null ? void 0 : t.rating) == null ? void 0 : s.stars) ?? ((d = t == null ? void 0 : t.rating) == null ? void 0 : d.rate) ?? (t == null ? void 0 : t.rating)),
    ratingCount: x((m = t == null ? void 0 : t.rating) == null ? void 0 : m.count),
    qty: (t == null ? void 0 : t.quantity) == null || t != null && t.unlimited_quantity ? null : x(t == null ? void 0 : t.quantity),
    available: (t == null ? void 0 : t.is_available) !== !1 && (t == null ? void 0 : t.status) !== "out" && !((t == null ? void 0 : t.quantity) === 0 && !(t != null && t.unlimited_quantity)),
    sold: o == null || o === "" || !Number.isFinite(Number(o)) ? null : Number(o),
    endsAt: tt((t == null ? void 0 : t.discount_ends) ?? (t == null ? void 0 : t.sale_end) ?? (t == null ? void 0 : t.discount_end)),
    category: String(((h = t == null ? void 0 : t.category) == null ? void 0 : h.name) ?? ((C = (N = t == null ? void 0 : t.categories) == null ? void 0 : N[0]) == null ? void 0 : C.name) ?? ""),
    brand: String(((R = t == null ? void 0 : t.brand) == null ? void 0 : R.name) ?? ""),
    promo: String(((q = t == null ? void 0 : t.promotion) == null ? void 0 : q.title) ?? (t == null ? void 0 : t.promotion_title) ?? "")
  };
}
const y = (t) => (Array.isArray(t) ? t : []).map((a) => Number(typeof a == "object" && a ? a.value : a)).filter((a) => Number.isFinite(a) && a > 0), $ = /* @__PURE__ */ new Map();
async function at(t) {
  var r, n, i;
  const a = (r = f()) == null ? void 0 : r.product;
  if (!a) return null;
  const e = a.getDetails ? a.getDetails.bind(a) : (i = (n = a.api) == null ? void 0 : n.getDetails) == null ? void 0 : i.bind(a.api);
  if (!e) return null;
  try {
    const o = await e(t, ["images", "sold_quantity", "category"]), l = Y((o == null ? void 0 : o.data) ?? o);
    return l.name ? l : null;
  } catch {
    return null;
  }
}
async function j(t) {
  await E();
  const a = "ids:" + t.join(",");
  return $.has(a) || $.set(a, Promise.all(t.map(at)).then((e) => e.filter((r) => !!r))), $.get(a);
}
async function L(t, a = [], e = 12) {
  await E();
  const r = `src:${t}:${a.join(",")}:${e}`;
  return $.has(r) || $.set(r, (async () => {
    var o, l, s, d;
    const n = (o = f()) == null ? void 0 : o.product, i = n != null && n.fetch ? n.fetch.bind(n) : (s = (l = n == null ? void 0 : n.api) == null ? void 0 : l.fetch) == null ? void 0 : s.bind(n.api);
    if (!i) return [];
    try {
      const m = { source: t, per_page: e };
      a.length && (m.source_value = a);
      const h = await i(m);
      return (Array.isArray(h == null ? void 0 : h.data) ? h.data : Array.isArray(h) ? h : ((d = h == null ? void 0 : h.data) == null ? void 0 : d.products) ?? []).map(Y).filter((C) => C.name).slice(0, e);
    } catch {
      return [];
    }
  })()), $.get(r);
}
async function P(t, a = "best_selling", e = 12) {
  const r = y(t);
  if (r.length) return { items: (await j(r)).slice(0, e), auto: !1 };
  let n = await L(a, [], e);
  return !n.length && a !== "latest" && (n = await L("latest", [], e)), { items: n, auto: !0 };
}
const w = (t) => {
  var a, e;
  try {
    const r = (e = (a = f()) == null ? void 0 : a.money) == null ? void 0 : e.call(a, t);
    if (r) return String(r);
  } catch {
  }
  return `${Math.round(t * 100) / 100} ${u("ر.س", "SAR")}`;
};
async function K(t, a = 1, e) {
  var r, n, i;
  await E();
  try {
    return await ((i = (n = (r = f()) == null ? void 0 : r.cart) == null ? void 0 : n.addItem) == null ? void 0 : i.call(n, e ? { id: t, quantity: a, notes: e } : { id: t, quantity: a })), !0;
  } catch {
    return !1;
  }
}
async function et(t) {
  var a, e, r;
  if (!t) return !1;
  try {
    return await ((r = (e = (a = f()) == null ? void 0 : a.cart) == null ? void 0 : e.addCoupon) == null ? void 0 : r.call(e, t)), !0;
  } catch {
    return !1;
  }
}
function X(t, a = !0) {
  var e, r, n;
  try {
    (n = a ? (e = f()) == null ? void 0 : e.success : (r = f()) == null ? void 0 : r.error) == null || n(t);
  } catch {
  }
}
const rt = (t, a) => {
  var e, r, n;
  try {
    (n = (r = (e = f()) == null ? void 0 : e.event) == null ? void 0 : r.on) == null || n.call(r, t, a);
  } catch {
  }
}, z = "tw_smart_mem_v1", T = () => ({ first: Date.now(), last: 0, visits: 0, srcFirst: "", srcLast: "", seen: {}, carted: [], prices: [], tags: {}, answers: {}, avail: {}, dismissed: {} });
function A() {
  try {
    return { ...T(), ...JSON.parse(localStorage.getItem(z) || "{}") };
  } catch {
    return T();
  }
}
function nt(t) {
  try {
    localStorage.setItem(z, JSON.stringify(t));
  } catch {
  }
}
function I(t) {
  const a = A();
  return t(a), nt(a), a;
}
function it() {
  let t = !1;
  try {
    t = !sessionStorage.getItem(z), sessionStorage.setItem(z, "1");
  } catch {
  }
  return t ? I((a) => {
    a.visits += 1, a.last = Date.now();
  }) : A();
}
const G = (t, a = 1) => I((e) => {
  e.seen[t.id] = (e.seen[t.id] || 0) + a, e.prices = [...e.prices.slice(-29), t.price], t.category && (e.tags[t.category] = (e.tags[t.category] || 0) + a);
});
function st() {
  const t = [...A().prices].sort((a, e) => a - e);
  return t.length >= 3 ? t[Math.floor(t.length / 2)] : 0;
}
function ot(t, a = A()) {
  let e = (a.seen[t.id] || 0) * 2 + (a.carted.includes(t.id) ? 4 : 0) + (t.category && a.tags[t.category] || 0);
  const r = st();
  return r && (e += Math.max(0, 2 - Math.abs(t.price - r) / r * 2)), e;
}
const ct = (t, a = !0) => {
  if (!a) return t;
  const e = A();
  return t.map((r, n) => ({ p: r, i: n, s: ot(r, e) })).sort((r, n) => n.s - r.s || r.i - n.i).map((r) => r.p);
};
let W = !1;
function lt() {
  W || (W = !0, rt("cart::item.added", (t) => {
    var e;
    const a = Number(((e = t == null ? void 0 : t.data) == null ? void 0 : e.product_id) ?? 0);
    a && I((r) => {
      r.carted.includes(a) || (r.carted = [...r.carted.slice(-40), a]);
    });
  }));
}
const dt = () => {
  const t = innerWidth, a = navigator.userAgent;
  return /iPad|Tablet/i.test(a) || t >= 700 && t < 1024 && "ontouchstart" in window ? "tablet" : /Mobi|Android|iPhone/i.test(a) || t < 700 ? "mobile" : "desktop";
}, ut = () => {
  try {
    return window.top !== window.self || /[?&](preview|edit_mode|theme_preview)=/.test(location.search);
  } catch {
    return !0;
  }
};
var gt = Object.defineProperty, ht = (t, a, e, r) => {
  for (var n = void 0, i = t.length - 1, o; i >= 0; i--)
    (o = t[i]) && (n = o(a, e, n) || n);
  return n && gt(a, e, n), n;
};
const ft = { tajawal: "Tajawal", cairo: "Cairo", almarai: "Almarai", plex: "IBM Plex Sans Arabic", messiri: "El Messiri", readex: "Readex Pro", kufi: "Noto Kufi Arabic", amiri: "Amiri", rubik: "Rubik" }, H = /* @__PURE__ */ new Set();
function bt(t) {
  const a = ft[t];
  if (!a || H.has(a)) return a;
  H.add(a);
  const e = document.createElement("link");
  return e.rel = "stylesheet", e.href = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(a)}:wght@400;500;700;800&display=swap`, document.head.appendChild(e), a;
}
const mt = { narrow: "960px", normal: "1240px", wide: "1440px", full: "100%" }, pt = ["none", "0 6px 18px -12px #0003", "0 14px 34px -20px #0004", "0 22px 50px -26px #0005", "0 30px 70px -30px #0007", "0 40px 90px -30px #0009"], F = class F extends Q {
  get c() {
    return this.config ?? {};
  }
  connectedCallback() {
    super.connectedCallback(), lt(), it();
  }
  firstUpdated() {
    if (!("IntersectionObserver" in window)) {
      this.setAttribute("in", "");
      return;
    }
    this.io = new IntersectionObserver((a) => {
      var e;
      a.some((r) => r.isIntersecting) && (this.setAttribute("in", ""), (e = this.io) == null || e.disconnect());
    }, { threshold: 0.12 }), this.io.observe(this);
  }
  disconnectedCallback() {
    var a;
    super.disconnectedCallback(), (a = this.io) == null || a.disconnect();
  }
  /** Hidden by the merchant's device rule? */
  hiddenNow() {
    const a = this.c, e = dt();
    return !!(b(a.s_hide_mobile) && e === "mobile" || b(a.s_hide_desktop) && e !== "mobile");
  }
  vars(a = "") {
    const e = this.c, r = [], n = (o, l) => {
      l !== "" && l != null && r.push(`${o}:${l}`);
    };
    b(e.s_custom_colors) && (n("--a", e.s_accent || ""), n("--a2", e.s_accent2 || ""), n("--bgc", e.s_bg || ""), n("--fgc", e.s_text || ""), n("--cardc", e.s_card || "")), n("--r", `${g(e.s_radius, 22)}px`), n("--gap", `${g(e.s_gap, 18)}px`), n("--ts", `${g(e.s_title_size, 38)}px`), n("--fs", `${g(e.s_text_size, 16)}px`), n("--pt", `${g(e.s_pad_top, 56)}px`), n("--pb", `${g(e.s_pad_bottom, 56)}px`), n("--maxw", mt[p(e.s_width, "normal")] ?? "1240px"), n("--sh", pt[Math.max(0, Math.min(5, g(e.s_shadow, 2)))]), n("--ms", `${g(e.s_anim_ms, 700)}ms`), n("--ov", String(g(e.s_overlay, 45) / 100)), e.s_bg_image && n("--bgimg", `url("${String(e.s_bg_image)}")`);
    const i = bt(p(e.s_font, "inherit"));
    return i && n("font-family", `'${i}', inherit`), r.join(";") + (a ? ";" + a : "");
  }
  cls() {
    const a = this.c;
    return [
      "sec",
      `th-${p(a.s_theme, "auto")}`,
      `al-${p(a.s_align, "start")}`,
      `an-${p(a.s_anim, "rise")}`,
      `pt-${p(a.s_pattern, "none")}`,
      `bs-${p(a.s_btn_style, "pill")}`,
      b(a.s_border) ? "bordered" : "",
      b(a.s_stagger, !0) ? "stagger" : "",
      a.s_bg_image ? "has-img" : ""
    ].join(" ");
  }
  /** Section shell with the optional eyebrow, title and subtitle the merchant set (defaults are smart, in both languages). */
  shell(a, e = {}, r = "", n = "", i = !0) {
    if (this.hiddenNow()) return O;
    const o = this.c, l = _(o.eyebrow, e.eyebrow ?? ""), s = _(o.title, e.title ?? ""), d = _(o.subtitle, e.sub ?? ""), m = i && b(o.s_show_head, !0) && (l || s || d);
    return c`<section class="${this.cls()} ${r}" style=${this.vars(n)} id=${String(o.s_anchor || "") || O}>
      <div class="wrap">${m ? c`<header class="head">${l ? c`<span class="eyebrow">${l}</span>` : ""}${s ? c`<h2 class="title">${s}</h2>` : ""}${d ? c`<p class="sub">${d}</p>` : ""}</header>` : ""}
      ${a}</div></section>`;
  }
  /** Setup hints for the merchant, shown only inside Salla's theme editor preview, never to shoppers. */
  hints(a) {
    const e = a.filter(Boolean);
    return !e.length || !ut() || !b(this.c.s_hints, !0) ? "" : c`<aside class="hints" role="note"><b>💡 ${u("مساعد الإعداد (يظهر لك فقط)", "Setup assistant (only you see this)")}</b><ul>${e.map((r) => c`<li>${r}</li>`)}</ul></aside>`;
  }
  card(a, e = {}) {
    var r;
    return c`<article class="pc ${a.available ? "" : "oos"}">
      <a class="ph" href=${a.url} @click=${() => G(a)}><img src=${a.image} alt=${a.name} loading="lazy" />${(r = e.badges) != null && r.length ? c`<span class="badges">${e.badges}</span>` : ""}</a>
      <div class="pb"><a class="pn" href=${a.url} @click=${() => G(a)}>${a.name}</a>
        <div class="pr"><b>${w(a.price)}</b>${a.regular > a.price ? c`<s>${w(a.regular)}</s>` : ""}</div>
        ${e.rating !== !1 && a.rating > 0 ? c`<div class="rt">★ ${a.rating.toFixed(1)}${a.ratingCount ? c` <small>(${a.ratingCount})</small>` : ""}</div>` : ""}
        ${e.extra ?? ""}
        ${e.quick !== !1 ? c`<button class="btn sm" ?disabled=${!a.available} @click=${() => this.add(a)}>${a.available ? u("أضف للسلة", "Add to cart") : u("نفدت الكمية", "Sold out")}</button>` : ""}
      </div></article>`;
  }
  async add(a, e = 1, r) {
    G(a, 3), await K(a.id, e, r) ? X(u("تمت الإضافة للسلة", "Added to cart")) : location.href = a.url;
  }
};
F.base = J`
  :host { display: block; font-family: inherit; direction: inherit;
    --A: var(--a, var(--color-primary, #b88a44)); --A2: var(--a2, color-mix(in srgb, var(--A) 55%, #000)); --BG: var(--bgc, transparent); --FG: var(--fgc, inherit); --CARD: var(--cardc, #fff); --LINE: color-mix(in srgb, currentColor 14%, transparent); }
  :host([hidden]) { display: none; }
  *, *::before, *::after { box-sizing: border-box; }
  .sec { position: relative; background: var(--BG); color: var(--FG); font-size: var(--fs, 16px); overflow: hidden; isolation: isolate; }
  .sec.has-img::before { content: ''; position: absolute; inset: 0; z-index: -2; background: var(--bgimg) center/cover no-repeat; }
  .sec.has-img::after { content: ''; position: absolute; inset: 0; z-index: -1; background: #000; opacity: var(--ov, .45); }
  .th-light { --BG: var(--bgc, #fff); --FG: var(--fgc, #17140f); --CARD: var(--cardc, #faf8f4); }
  .th-ivory { --BG: var(--bgc, #f7f2e9); --FG: var(--fgc, #1d160c); --CARD: var(--cardc, #fffdf8); }
  .th-dark { --BG: var(--bgc, #111014); --FG: var(--fgc, #f4efe6); --CARD: var(--cardc, #1c1b22); }
  .th-midnight { --BG: var(--bgc, radial-gradient(900px 500px at 85% -10%, #2c1d55 0, transparent 60%), #0f0c18); --FG: var(--fgc, #f6f1e7); --CARD: var(--cardc, #19142d); }
  .th-glass { --BG: var(--bgc, linear-gradient(135deg, color-mix(in srgb, var(--A) 14%, #fff), #fff 60%)); --FG: var(--fgc, #15130f); --CARD: var(--cardc, rgba(255,255,255,.6)); }
  .th-glass .pc, .th-glass .panel { backdrop-filter: blur(14px); }
  .th-accent { --BG: var(--bgc, linear-gradient(135deg, var(--A), var(--A2))); --FG: var(--fgc, #fff); --CARD: var(--cardc, rgba(255,255,255,.12)); }
  .th-dark, .th-midnight, .th-accent { --LINE: rgba(255,255,255,.14); }
  /* On dark themes a dark store colour disappears; lift it so icons, prices and buttons stay readable. */
  .th-dark, .th-midnight { --A: color-mix(in srgb, var(--a, var(--color-primary, #b88a44)) 62%, #fff); } .th-dark .btn:not(.ghost), .th-midnight .btn:not(.ghost) { color: #111; } .th-dark .bdg:not(.alt):not(.ok):not(.warn):not(.soft), .th-midnight .bdg:not(.alt):not(.ok):not(.warn):not(.soft) { color: #111; }
  .pt-dots { background-image: radial-gradient(color-mix(in srgb, currentColor 12%, transparent) 1px, transparent 1.4px), var(--BG); background-size: 18px 18px, auto; }
  .pt-grid { background-image: linear-gradient(var(--LINE) 1px, transparent 1px), linear-gradient(90deg, var(--LINE) 1px, transparent 1px), var(--BG); background-size: 36px 36px, 36px 36px, auto; }
  .pt-arabesque { background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='56' height='56'%3E%3Cpath d='M28 4l7 17 17 7-17 7-7 17-7-17-17-7 17-7z' fill='none' stroke='%23999' stroke-opacity='.18'/%3E%3C/svg%3E"), var(--BG); }
  .pt-waves { background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='20'%3E%3Cpath d='M0 10q20-10 40 0t40 0' fill='none' stroke='%23999' stroke-opacity='.2'/%3E%3C/svg%3E"), var(--BG); }
  .wrap { max-width: var(--maxw, 1240px); margin: 0 auto; padding: var(--pt, 56px) clamp(16px, 4vw, 32px) var(--pb, 56px); }
  .head { margin-bottom: calc(var(--gap, 18px) * 1.4); }
  .al-center .head { text-align: center; } .al-center .head .sub { margin-inline: auto; } .al-end .head { text-align: end; }
  .eyebrow { display: inline-block; letter-spacing: .2em; font-size: 12px; font-weight: 700; text-transform: uppercase; color: var(--A); margin-bottom: 10px; }
  .th-accent .eyebrow { color: inherit; opacity: .85; }
  h2.title { margin: 0 0 8px; font-size: clamp(22px, calc(var(--ts, 38px) * .62 + 1.2vw), var(--ts, 38px)); line-height: 1.25; font-weight: 800; }
  .sub { margin: 0; opacity: .72; line-height: 1.8; max-width: 720px; }
  .btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; border: 0; cursor: pointer; text-decoration: none; font: inherit; font-weight: 700;
    padding: 13px 24px; border-radius: 999px; background: var(--A); color: #fff; transition: transform .25s, box-shadow .25s, opacity .2s; }
  .btn:hover { transform: translateY(-2px); box-shadow: 0 14px 30px -12px var(--A); } .btn[disabled] { opacity: .45; cursor: not-allowed; transform: none; box-shadow: none; }
  .btn.ghost { background: transparent; color: inherit; border: 1.5px solid currentColor; } .btn.sm { padding: 9px 16px; font-size: 14px; }
  .th-accent .btn:not(.ghost) { background: #fff; color: var(--A2); }
  .bs-rounded .btn { border-radius: 12px; } .bs-square .btn { border-radius: 0; } .bs-outline .btn:not(.ghost) { background: transparent; color: var(--A); border: 1.5px solid var(--A); }
  .bs-underline .btn { background: none; color: var(--A); padding-inline: 0; border-radius: 0; border-bottom: 2px solid var(--A); }
  .bordered .pc, .bordered .panel { border: 1px solid var(--LINE); }
  .panel { background: var(--CARD); border-radius: var(--r, 22px); box-shadow: var(--sh); padding: clamp(16px, 2.4vw, 28px); }
  .grid { display: grid; gap: var(--gap, 18px); grid-template-columns: repeat(var(--cols, 4), minmax(0, 1fr)); }
  @media (max-width: 860px) { .grid { grid-template-columns: repeat(var(--mcols, 2), minmax(0, 1fr)); } }
  .rail { display: grid; grid-auto-flow: column; grid-auto-columns: minmax(220px, calc((100% - var(--gap) * (var(--cols, 4) - 1)) / var(--cols, 4))); gap: var(--gap, 18px); overflow-x: auto; scroll-snap-type: x mandatory; padding-bottom: 8px; scrollbar-width: thin; }
  @media (max-width: 860px) { .rail { grid-auto-columns: calc((100% - var(--gap)) / var(--mcols, 2) - 8px); } }
  .rail > * { scroll-snap-align: start; }
  .pc { position: relative; display: flex; flex-direction: column; background: var(--CARD); border-radius: var(--r, 22px); overflow: hidden; box-shadow: var(--sh); transition: transform .35s; color: inherit; }
  .pc:hover { transform: translateY(-4px); } .pc.oos { opacity: .55; }
  .ph { position: relative; display: block; aspect-ratio: var(--ratio, 1); background: color-mix(in srgb, currentColor 6%, transparent); }
  .ph img { width: 100%; height: 100%; object-fit: cover; display: block; }
  .badges { position: absolute; inset: 10px 10px auto 10px; display: flex; flex-wrap: wrap; gap: 6px; }
  .bdg { font-size: 11px; font-weight: 800; padding: 4px 9px; border-radius: 999px; background: var(--A); color: #fff; line-height: 1.4; }
  .bdg.alt { background: #111; } .bdg.ok { background: #15803d; } .bdg.warn { background: #b45309; } .bdg.soft { background: #fff; color: #111; }
  .pb { padding: 12px 14px 14px; display: grid; gap: 6px; flex: 1; align-content: start; }
  .pn { color: inherit; text-decoration: none; font-weight: 700; line-height: 1.5; font-size: .95em; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
  .pr { display: flex; gap: 8px; align-items: baseline; flex-wrap: wrap; } .pr b { color: var(--A); } .th-accent .pr b { color: inherit; } .pr s { opacity: .5; font-size: .85em; }
  .rt { font-size: 13px; color: #d4a017; } .rt small { opacity: .7; color: inherit; }
  .pb .btn { margin-top: auto; width: 100%; }
  .chip { display: inline-flex; align-items: center; gap: 6px; padding: 9px 16px; border-radius: 999px; border: 1.5px solid var(--LINE); background: var(--CARD); color: inherit; font: inherit; font-size: 14px; cursor: pointer; transition: all .25s; }
  .chip:hover { border-color: var(--A); } .chip.on { background: var(--A); border-color: var(--A); color: #fff; }
  .muted { opacity: .65; } .center { text-align: center; }
  .skel { background: linear-gradient(90deg, #8881 0, #8882 50%, #8881 100%); background-size: 200% 100%; animation: sk 1.4s infinite; border-radius: var(--r, 22px); min-height: 220px; }
  @keyframes sk { to { background-position: -200% 0; } }
  .hints { margin: 0 0 18px; padding: 14px 18px; border-radius: 14px; background: #fff8e1; color: #5b4300; border: 1px dashed #e0b84a; font-size: 13px; line-height: 1.8; }
  .hints ul { margin: 6px 0 0; padding-inline-start: 18px; }
  /* reveal motion */
  .sec .wrap > * { transition: opacity var(--ms, .7s) ease, transform var(--ms, .7s) cubic-bezier(.2,.7,.2,1), filter var(--ms, .7s); }
  :host(:not([in])) .an-fade .wrap > * { opacity: 0; }
  :host(:not([in])) .an-rise .wrap > * { opacity: 0; transform: translateY(28px); }
  :host(:not([in])) .an-zoom .wrap > * { opacity: 0; transform: scale(.94); }
  :host(:not([in])) .an-blur .wrap > * { opacity: 0; filter: blur(12px); }
  :host(:not([in])) .an-slide .wrap > * { opacity: 0; transform: translateX(40px); }
  .stagger .wrap > *:nth-child(2) { transition-delay: .08s; } .stagger .wrap > *:nth-child(3) { transition-delay: .16s; } .stagger .wrap > *:nth-child(4) { transition-delay: .24s; }
  @media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation: none !important; transition: none !important; } :host .sec .wrap > * { opacity: 1 !important; transform: none !important; filter: none !important; } }
  `;
let k = F;
ht([
  V({ type: Object })
], k.prototype, "config");
async function xt(t, a = "") {
  let e = 0;
  for (const { p: r, q: n } of t) r.available && await K(r.id, n ?? 1) && e++;
  return a && await et(a), X(e ? u(`أضفنا ${e} منتج للسلة${a ? " وطبّقنا الكود" : ""}`, `Added ${e} items${a ? " and applied the code" : ""}`) : u("تعذّرت الإضافة", "Could not add"), !!e), e;
}
var vt = Object.defineProperty, B = (t, a, e, r) => {
  for (var n = void 0, i = t.length - 1, o; i >= 0; i--)
    (o = t[i]) && (n = o(a, e, n) || n);
  return n && vt(a, e, n), n;
};
const M = class M extends k {
  constructor() {
    super(...arguments), this.main = null, this.adds = [], this.on = [], this.seq = 0;
  }
  willUpdate(a) {
    a.has("config") && this.load();
  }
  async load() {
    const a = ++this.seq, e = this.c, r = y(e.main).length ? (await j(y(e.main)))[0] : (await P(null, p(e.auto_source, "best_selling"), 1)).items[0];
    let n = y(e.addons).length ? await j(y(e.addons)) : (await P(null, p(e.addon_source, "best_selling"), 20)).items.filter((i) => i.id !== (r == null ? void 0 : r.id) && i.available);
    r && b(e.harmony, !0) && !y(e.addons).length && (n = n.filter((i) => i.price <= r.price * g(e.harmony_ratio, 60) / 100 + 1).concat(n.filter((i) => i.price > r.price * g(e.harmony_ratio, 60) / 100 + 1))), n = ct(n, b(e.personalize, !0)).slice(0, g(e.limit, 3)), a === this.seq && (this.main = r ?? null, this.adds = n, this.on = b(e.preselect, !0) ? n.filter((i) => i.available).map((i) => i.id) : []);
  }
  render() {
    const a = this.c, e = this.main;
    if (!e) return this.shell(c`<div class="skel"></div>`);
    const r = [e, ...this.adds.filter((s) => this.on.includes(s.id))], n = r.reduce((s, d) => s + d.price, 0), i = r.reduce((s, d) => s + d.regular, 0), o = g(a.discount, 0), l = r.length > 1 && o ? Math.round(n * o) / 100 : 0;
    return this.shell(
      c`<div class="row">${[e, ...this.adds].map((s, d) => c`${d ? c`<span class="plus">+</span>` : ""}<a class="it ${d && !this.on.includes(s.id) ? "off" : ""}" href=${s.url}><img src=${s.image} alt=${s.name} loading="lazy" />${d === 0 ? c`<span class="bdg main-b">${u("الأساسي", "Main")}</span>` : ""}</a>`)}</div>
      <div class="lst">${[e, ...this.adds].map((s, d) => c`<label class="l"><input type="checkbox" ?checked=${d === 0 || this.on.includes(s.id)} ?disabled=${d === 0 || !s.available} @change=${() => this.on = this.on.includes(s.id) ? this.on.filter((m) => m !== s.id) : [...this.on, s.id]} />
        <span>${d === 0 ? c`<b>${u("هذا المنتج:", "This item:")}</b> ` : ""}${s.name}</span>${s.regular > s.price ? c`<s>${w(s.regular)}</s>` : ""}<b>${w(s.price)}</b></label>`)}</div>
      <div class="tot"><div>${u("السعر الإجمالي", "Total price")}: <b>${w(n - l)}</b> ${i - n + l > 0 ? c`<span class="save">· ${u("توفّر", "save")} ${w(i - n + l)}</span>` : ""}</div>
        <button class="btn" @click=${() => xt(r.map((s) => ({ p: s })), l ? String(a.coupon || "") : "")}>${_(a.button, u(`أضف ${r.length} للسلة`, `Add ${r.length} to cart`))}</button></div>`,
      { eyebrow: u("يُشترى معاً", "Bought together"), title: u("كمّلها صح", "Complete it right"), sub: "" },
      "",
      "",
      !0
    );
  }
};
M.styles = [k.base, J`
    .row { display: flex; align-items: center; gap: 14px; flex-wrap: wrap; justify-content: center; margin-bottom: 22px; }
    .it { width: clamp(120px, 15vw, 170px); text-align: center; position: relative; transition: opacity .3s; } .it.off { opacity: .35; }
    .it img { width: 100%; aspect-ratio: 1; object-fit: cover; border-radius: 20px; box-shadow: var(--sh); } .it .main-b { position: absolute; top: 8px; inset-inline-start: 8px; }
    .plus { font-size: 26px; opacity: .45; font-weight: 300; }
    .lst { display: grid; gap: 8px; max-width: 640px; margin: 0 auto; } label.l { display: flex; gap: 12px; align-items: center; padding: 10px 14px; border-radius: 14px; background: var(--CARD); cursor: pointer; box-shadow: var(--sh); }
    label.l input { width: 20px; height: 20px; accent-color: var(--A); } label.l span { flex: 1; } label.l s { opacity: .5; font-size: 13px; margin-inline-end: 6px; }
    .tot { display: flex; justify-content: space-between; align-items: center; gap: 12px; max-width: 640px; margin: 16px auto 0; flex-wrap: wrap; } .tot b { font-size: 24px; color: var(--A); }
    .save { color: #16a34a; font-weight: 700; font-size: 14px; }
  `];
let v = M;
B([
  D()
], v.prototype, "main");
B([
  D()
], v.prototype, "adds");
B([
  D()
], v.prototype, "on");
typeof v < "u" && v.registerSallaComponent("salla-taqm-together");
export {
  v as default
};
