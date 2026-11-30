import { LitElement as X, nothing as M, html as c, css as Y } from "lit";
import { property as Q, state as q } from "lit/decorators.js";
const x = () => window.salla ?? window.Salla, D = async () => {
  var t, a;
  try {
    await ((a = (t = x()) == null ? void 0 : t.onReady) == null ? void 0 : a.call(t));
  } catch {
  }
}, W = () => {
  var t, a, r, e, i;
  try {
    const s = ((a = (t = x()) == null ? void 0 : t.lang) == null ? void 0 : a.locale) ?? ((i = (e = (r = x()) == null ? void 0 : r.config) == null ? void 0 : e.get) == null ? void 0 : i.call(e, "user.language_code"));
    if (typeof s == "string" && s) return s.slice(0, 2);
  } catch {
  }
  return (document.documentElement.lang || "ar").slice(0, 2);
}, V = () => W() === "en", d = (t, a) => V() ? a : t, w = (t, a = "") => {
  if (t == null) return a;
  if (typeof t == "string") {
    const r = t.trim();
    if (r.startsWith("{") && r.endsWith("}"))
      try {
        return w(JSON.parse(r), a);
      } catch {
      }
    return r || a;
  }
  if (typeof t == "number" || typeof t == "boolean") return String(t);
  if (typeof t == "object") {
    const r = t, e = r[W()] ?? r.ar ?? r.en ?? Object.values(r).find((i) => typeof i == "string" && i);
    return typeof e == "string" && e.trim() ? e : a;
  }
  return a;
}, y = (t, a = "") => {
  const r = Array.isArray(t) ? t[0] : t, e = typeof r == "object" && r ? r.value : r;
  return e == null || e === "" ? a : String(e);
}, m = (t, a = 0) => {
  const r = Number(t);
  return t === "" || t == null || !Number.isFinite(r) ? a : r;
}, b = (t, a = !1) => t == null || t === "" ? a : t === !0 || t === "true" || t === 1 || t === "1", Z = (t) => Array.isArray(t) ? t : [], v = (t) => {
  const a = typeof t == "object" && t ? t.amount : t, r = Number(a);
  return Number.isFinite(r) ? r : 0;
}, tt = (t) => {
  if (!t) return null;
  const a = typeof t == "number" ? t < 1e12 ? t * 1e3 : t : Date.parse(String(t).replace(" ", "T"));
  return Number.isFinite(a) && a > Date.now() ? a : null;
};
function H(t) {
  var l, u, p, f, o, g, h, R, B;
  const a = v(t == null ? void 0 : t.sale_price), r = v((t == null ? void 0 : t.regular_price) ?? (t == null ? void 0 : t.price)), e = a && a < r ? a : v(t == null ? void 0 : t.price) || r, i = Math.max(v(t == null ? void 0 : t.regular_price), v(t == null ? void 0 : t.price), e), s = (Array.isArray(t == null ? void 0 : t.images) ? t.images : []).map((S) => String((S == null ? void 0 : S.url) ?? S ?? "")).filter(Boolean), n = (t == null ? void 0 : t.sold_quantity) ?? (t == null ? void 0 : t.sold);
  return {
    id: Number(t == null ? void 0 : t.id),
    name: String((t == null ? void 0 : t.name) ?? ""),
    url: String((t == null ? void 0 : t.url) ?? "#"),
    image: String(((l = t == null ? void 0 : t.image) == null ? void 0 : l.url) ?? (t == null ? void 0 : t.main_image) ?? (t == null ? void 0 : t.thumbnail) ?? s[0] ?? ""),
    images: s,
    price: e,
    regular: i,
    discount: i > e ? Math.round((1 - e / i) * 100) : 0,
    rating: v(((u = t == null ? void 0 : t.rating) == null ? void 0 : u.stars) ?? ((p = t == null ? void 0 : t.rating) == null ? void 0 : p.rate) ?? (t == null ? void 0 : t.rating)),
    ratingCount: v((f = t == null ? void 0 : t.rating) == null ? void 0 : f.count),
    qty: (t == null ? void 0 : t.quantity) == null || t != null && t.unlimited_quantity ? null : v(t == null ? void 0 : t.quantity),
    available: (t == null ? void 0 : t.is_available) !== !1 && (t == null ? void 0 : t.status) !== "out" && !((t == null ? void 0 : t.quantity) === 0 && !(t != null && t.unlimited_quantity)),
    sold: n == null || n === "" || !Number.isFinite(Number(n)) ? null : Number(n),
    endsAt: tt((t == null ? void 0 : t.discount_ends) ?? (t == null ? void 0 : t.sale_end) ?? (t == null ? void 0 : t.discount_end)),
    category: String(((o = t == null ? void 0 : t.category) == null ? void 0 : o.name) ?? ((h = (g = t == null ? void 0 : t.categories) == null ? void 0 : g[0]) == null ? void 0 : h.name) ?? ""),
    brand: String(((R = t == null ? void 0 : t.brand) == null ? void 0 : R.name) ?? ""),
    promo: String(((B = t == null ? void 0 : t.promotion) == null ? void 0 : B.title) ?? (t == null ? void 0 : t.promotion_title) ?? "")
  };
}
const j = (t) => (Array.isArray(t) ? t : []).map((a) => Number(typeof a == "object" && a ? a.value : a)).filter((a) => Number.isFinite(a) && a > 0), _ = /* @__PURE__ */ new Map();
async function at(t) {
  var e, i, s;
  const a = (e = x()) == null ? void 0 : e.product;
  if (!a) return null;
  const r = a.getDetails ? a.getDetails.bind(a) : (s = (i = a.api) == null ? void 0 : i.getDetails) == null ? void 0 : s.bind(a.api);
  if (!r) return null;
  try {
    const n = await r(t, ["images", "sold_quantity", "category"]), l = H((n == null ? void 0 : n.data) ?? n);
    return l.name ? l : null;
  } catch {
    return null;
  }
}
async function J(t) {
  await D();
  const a = "ids:" + t.join(",");
  return _.has(a) || _.set(a, Promise.all(t.map(at)).then((r) => r.filter((e) => !!e))), _.get(a);
}
async function O(t, a = [], r = 12) {
  await D();
  const e = `src:${t}:${a.join(",")}:${r}`;
  return _.has(e) || _.set(e, (async () => {
    var n, l, u, p;
    const i = (n = x()) == null ? void 0 : n.product, s = i != null && i.fetch ? i.fetch.bind(i) : (u = (l = i == null ? void 0 : i.api) == null ? void 0 : l.fetch) == null ? void 0 : u.bind(i.api);
    if (!s) return [];
    try {
      const f = { source: t, per_page: r };
      a.length && (f.source_value = a);
      const o = await s(f);
      return (Array.isArray(o == null ? void 0 : o.data) ? o.data : Array.isArray(o) ? o : ((p = o == null ? void 0 : o.data) == null ? void 0 : p.products) ?? []).map(H).filter((h) => h.name).slice(0, r);
    } catch {
      return [];
    }
  })()), _.get(e);
}
async function rt(t, a = "best_selling", r = 12) {
  const e = j(t);
  if (e.length) return { items: (await J(e)).slice(0, r), auto: !1 };
  let i = await O(a, [], r);
  return !i.length && a !== "latest" && (i = await O("latest", [], r)), { items: i, auto: !0 };
}
const k = (t) => {
  var a, r;
  try {
    const e = (r = (a = x()) == null ? void 0 : a.money) == null ? void 0 : r.call(a, t);
    if (e) return String(e);
  } catch {
  }
  return `${Math.round(t * 100) / 100} ${d("ر.س", "SAR")}`;
};
async function U(t, a = 1, r) {
  var e, i, s;
  await D();
  try {
    return await ((s = (i = (e = x()) == null ? void 0 : e.cart) == null ? void 0 : i.addItem) == null ? void 0 : s.call(i, r ? { id: t, quantity: a, notes: r } : { id: t, quantity: a })), !0;
  } catch {
    return !1;
  }
}
async function et(t) {
  var a, r, e;
  if (!t) return !1;
  try {
    return await ((e = (r = (a = x()) == null ? void 0 : a.cart) == null ? void 0 : r.addCoupon) == null ? void 0 : e.call(r, t)), !0;
  } catch {
    return !1;
  }
}
function K(t, a = !0) {
  var r, e, i;
  try {
    (i = a ? (r = x()) == null ? void 0 : r.success : (e = x()) == null ? void 0 : e.error) == null || i(t);
  } catch {
  }
}
const it = (t, a) => {
  var r, e, i;
  try {
    (i = (e = (r = x()) == null ? void 0 : r.event) == null ? void 0 : e.on) == null || i.call(e, t, a);
  } catch {
  }
}, N = "tw_smart_mem_v1", L = () => ({ first: Date.now(), last: 0, visits: 0, srcFirst: "", srcLast: "", seen: {}, carted: [], prices: [], tags: {}, answers: {}, avail: {}, dismissed: {} });
function C() {
  try {
    return { ...L(), ...JSON.parse(localStorage.getItem(N) || "{}") };
  } catch {
    return L();
  }
}
function nt(t) {
  try {
    localStorage.setItem(N, JSON.stringify(t));
  } catch {
  }
}
function G(t) {
  const a = C();
  return t(a), nt(a), a;
}
function st() {
  let t = !1;
  try {
    t = !sessionStorage.getItem(N), sessionStorage.setItem(N, "1");
  } catch {
  }
  return t ? G((a) => {
    a.visits += 1, a.last = Date.now();
  }) : C();
}
const z = (t, a = 1) => G((r) => {
  r.seen[t.id] = (r.seen[t.id] || 0) + a, r.prices = [...r.prices.slice(-29), t.price], t.category && (r.tags[t.category] = (r.tags[t.category] || 0) + a);
});
function ot() {
  const t = [...C().prices].sort((a, r) => a - r);
  return t.length >= 3 ? t[Math.floor(t.length / 2)] : 0;
}
function ct(t, a = C()) {
  let r = (a.seen[t.id] || 0) * 2 + (a.carted.includes(t.id) ? 4 : 0) + (t.category && a.tags[t.category] || 0);
  const e = ot();
  return e && (r += Math.max(0, 2 - Math.abs(t.price - e) / e * 2)), r;
}
const lt = (t, a = !0) => {
  if (!a) return t;
  const r = C();
  return t.map((e, i) => ({ p: e, i, s: ct(e, r) })).sort((e, i) => i.s - e.s || e.i - i.i).map((e) => e.p);
};
let P = !1;
function dt() {
  P || (P = !0, it("cart::item.added", (t) => {
    var r;
    const a = Number(((r = t == null ? void 0 : t.data) == null ? void 0 : r.product_id) ?? 0);
    a && G((e) => {
      e.carted.includes(a) || (e.carted = [...e.carted.slice(-40), a]);
    });
  }));
}
const gt = () => {
  const t = innerWidth, a = navigator.userAgent;
  return /iPad|Tablet/i.test(a) || t >= 700 && t < 1024 && "ontouchstart" in window ? "tablet" : /Mobi|Android|iPhone/i.test(a) || t < 700 ? "mobile" : "desktop";
}, ut = () => {
  try {
    return window.top !== window.self || /[?&](preview|edit_mode|theme_preview)=/.test(location.search);
  } catch {
    return !0;
  }
};
var pt = Object.defineProperty, ht = (t, a, r, e) => {
  for (var i = void 0, s = t.length - 1, n; s >= 0; s--)
    (n = t[s]) && (i = n(a, r, i) || i);
  return i && pt(a, r, i), i;
};
const ft = { tajawal: "Tajawal", cairo: "Cairo", almarai: "Almarai", plex: "IBM Plex Sans Arabic", messiri: "El Messiri", readex: "Readex Pro", kufi: "Noto Kufi Arabic", amiri: "Amiri", rubik: "Rubik" }, T = /* @__PURE__ */ new Set();
function mt(t) {
  const a = ft[t];
  if (!a || T.has(a)) return a;
  T.add(a);
  const r = document.createElement("link");
  return r.rel = "stylesheet", r.href = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(a)}:wght@400;500;700;800&display=swap`, document.head.appendChild(r), a;
}
const bt = { narrow: "960px", normal: "1240px", wide: "1440px", full: "100%" }, xt = ["none", "0 6px 18px -12px #0003", "0 14px 34px -20px #0004", "0 22px 50px -26px #0005", "0 30px 70px -30px #0007", "0 40px 90px -30px #0009"], I = class I extends X {
  get c() {
    return this.config ?? {};
  }
  connectedCallback() {
    super.connectedCallback(), dt(), st();
  }
  firstUpdated() {
    if (!("IntersectionObserver" in window)) {
      this.setAttribute("in", "");
      return;
    }
    this.io = new IntersectionObserver((a) => {
      var r;
      a.some((e) => e.isIntersecting) && (this.setAttribute("in", ""), (r = this.io) == null || r.disconnect());
    }, { threshold: 0.12 }), this.io.observe(this);
  }
  disconnectedCallback() {
    var a;
    super.disconnectedCallback(), (a = this.io) == null || a.disconnect();
  }
  /** Hidden by the merchant's device rule? */
  hiddenNow() {
    const a = this.c, r = gt();
    return !!(b(a.s_hide_mobile) && r === "mobile" || b(a.s_hide_desktop) && r !== "mobile");
  }
  vars(a = "") {
    const r = this.c, e = [], i = (n, l) => {
      l !== "" && l != null && e.push(`${n}:${l}`);
    };
    b(r.s_custom_colors) && (i("--a", r.s_accent || ""), i("--a2", r.s_accent2 || ""), i("--bgc", r.s_bg || ""), i("--fgc", r.s_text || ""), i("--cardc", r.s_card || "")), i("--r", `${m(r.s_radius, 22)}px`), i("--gap", `${m(r.s_gap, 18)}px`), i("--ts", `${m(r.s_title_size, 38)}px`), i("--fs", `${m(r.s_text_size, 16)}px`), i("--pt", `${m(r.s_pad_top, 56)}px`), i("--pb", `${m(r.s_pad_bottom, 56)}px`), i("--maxw", bt[y(r.s_width, "normal")] ?? "1240px"), i("--sh", xt[Math.max(0, Math.min(5, m(r.s_shadow, 2)))]), i("--ms", `${m(r.s_anim_ms, 700)}ms`), i("--ov", String(m(r.s_overlay, 45) / 100)), r.s_bg_image && i("--bgimg", `url("${String(r.s_bg_image)}")`);
    const s = mt(y(r.s_font, "inherit"));
    return s && i("font-family", `'${s}', inherit`), e.join(";") + (a ? ";" + a : "");
  }
  cls() {
    const a = this.c;
    return [
      "sec",
      `th-${y(a.s_theme, "auto")}`,
      `al-${y(a.s_align, "start")}`,
      `an-${y(a.s_anim, "rise")}`,
      `pt-${y(a.s_pattern, "none")}`,
      `bs-${y(a.s_btn_style, "pill")}`,
      b(a.s_border) ? "bordered" : "",
      b(a.s_stagger, !0) ? "stagger" : "",
      a.s_bg_image ? "has-img" : ""
    ].join(" ");
  }
  /** Section shell with the optional eyebrow, title and subtitle the merchant set (defaults are smart, in both languages). */
  shell(a, r = {}, e = "", i = "", s = !0) {
    if (this.hiddenNow()) return M;
    const n = this.c, l = w(n.eyebrow, r.eyebrow ?? ""), u = w(n.title, r.title ?? ""), p = w(n.subtitle, r.sub ?? ""), f = s && b(n.s_show_head, !0) && (l || u || p);
    return c`<section class="${this.cls()} ${e}" style=${this.vars(i)} id=${String(n.s_anchor || "") || M}>
      <div class="wrap">${f ? c`<header class="head">${l ? c`<span class="eyebrow">${l}</span>` : ""}${u ? c`<h2 class="title">${u}</h2>` : ""}${p ? c`<p class="sub">${p}</p>` : ""}</header>` : ""}
      ${a}</div></section>`;
  }
  /** Setup hints for the merchant, shown only inside Salla's theme editor preview, never to shoppers. */
  hints(a) {
    const r = a.filter(Boolean);
    return !r.length || !ut() || !b(this.c.s_hints, !0) ? "" : c`<aside class="hints" role="note"><b>💡 ${d("مساعد الإعداد (يظهر لك فقط)", "Setup assistant (only you see this)")}</b><ul>${r.map((e) => c`<li>${e}</li>`)}</ul></aside>`;
  }
  card(a, r = {}) {
    var e;
    return c`<article class="pc ${a.available ? "" : "oos"}">
      <a class="ph" href=${a.url} @click=${() => z(a)}><img src=${a.image} alt=${a.name} loading="lazy" />${(e = r.badges) != null && e.length ? c`<span class="badges">${r.badges}</span>` : ""}</a>
      <div class="pb"><a class="pn" href=${a.url} @click=${() => z(a)}>${a.name}</a>
        <div class="pr"><b>${k(a.price)}</b>${a.regular > a.price ? c`<s>${k(a.regular)}</s>` : ""}</div>
        ${r.rating !== !1 && a.rating > 0 ? c`<div class="rt">★ ${a.rating.toFixed(1)}${a.ratingCount ? c` <small>(${a.ratingCount})</small>` : ""}</div>` : ""}
        ${r.extra ?? ""}
        ${r.quick !== !1 ? c`<button class="btn sm" ?disabled=${!a.available} @click=${() => this.add(a)}>${a.available ? d("أضف للسلة", "Add to cart") : d("نفدت الكمية", "Sold out")}</button>` : ""}
      </div></article>`;
  }
  async add(a, r = 1, e) {
    z(a, 3), await U(a.id, r, e) ? K(d("تمت الإضافة للسلة", "Added to cart")) : location.href = a.url;
  }
};
I.base = Y`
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
let A = I;
ht([
  Q({ type: Object })
], A.prototype, "config");
const vt = (t, a) => a.filter((r) => t >= r.min).sort((r, e) => e.pct - r.pct)[0] ?? null, yt = (t, a) => a.filter((r) => t < r.min).sort((r, e) => r.min - e.min)[0] ?? null, wt = (t) => (Array.isArray(t) ? t : []).map((a) => ({ min: m(a.min, 0), pct: m(a.pct, 0) })).filter((a) => a.min > 0 && a.pct > 0);
async function $t(t, a = "") {
  let r = 0;
  for (const { p: e, q: i } of t) e.available && await U(e.id, i ?? 1) && r++;
  return a && await et(a), K(r ? d(`أضفنا ${r} منتج للسلة${a ? " وطبّقنا الكود" : ""}`, `Added ${r} items${a ? " and applied the code" : ""}`) : d("تعذّرت الإضافة", "Could not add"), !!r), r;
}
var kt = Object.defineProperty, E = (t, a, r, e) => {
  for (var i = void 0, s = t.length - 1, n; s >= 0; s--)
    (n = t[s]) && (i = n(a, r, i) || i);
  return i && kt(a, r, i), i;
};
const F = class F extends A {
  constructor() {
    super(...arguments), this.slots = [], this.pick = [], this.auto = !1, this.seq = 0;
  }
  willUpdate(a) {
    a.has("config") && this.load();
  }
  async load() {
    const a = ++this.seq, r = this.c;
    let e = [], i = !1;
    const s = Z(r.slots).filter((n) => j(n.products).length);
    if (s.length) e = await Promise.all(s.map(async (n) => ({ name: w(n.name), emoji: w(n.emoji, "✨"), req: b(n.required, !0), items: lt(await J(j(n.products)), b(r.personalize, !0)) })));
    else {
      i = !0;
      const n = (await rt(r.products, y(r.auto_source, "best_selling"), 30)).items;
      e = [...new Set(n.map((u) => u.category).filter(Boolean))].slice(0, m(r.auto_slots, 3)).map((u) => ({ name: u, emoji: "✨", req: !1, items: n.filter((p) => p.category === u) }));
    }
    a === this.seq && (this.slots = e, this.auto = i, this.pick = e.map((n) => {
      var l;
      return b(r.preselect, !0) ? ((l = n.items.find((u) => u.available)) == null ? void 0 : l.id) ?? null : null;
    }));
  }
  render() {
    const a = this.c, r = wt(a.tiers), e = this.slots.map((o, g) => o.items.find((h) => h.id === this.pick[g])).filter((o) => !!o), i = e.reduce((o, g) => o + g.price, 0), s = vt(e.length, r), n = yt(e.length, r), l = s ? Math.round(i * s.pct) / 100 : 0, u = this.slots.some((o, g) => o.req && !this.pick[g]), p = String(a.coupon || ""), f = [[4, 6, "-8deg"], [50, 2, "6deg"], [26, 40, "-2deg"], [2, 52, "10deg"], [52, 50, "-6deg"]];
    return this.shell(
      c`${this.hints([
        this.auto && d("لم تضف خانات؛ الخانات الآن أقسام متجرك تلقائياً. أضف خانات (عطر، بخور، تغليف...) واربطها بمنتجات.", "No slots yet: using your categories automatically."),
        r.length > 0 && !p && d("أنشئ كوبون أو عرض في سلة بنفس نسبة الخصم وضع الكود هنا ليتطبق تلقائياً.", "Create a matching coupon in Salla and add it here to apply it automatically.")
      ])}
      ${this.slots.length ? c`<div class="g"><div>${this.slots.map((o, g) => c`<div class="slot">
        <div class="sh"><span class="k">${g + 1}</span>${o.emoji} ${o.name} <small>${o.req ? d("مطلوب", "required") : d("اختياري", "optional")}</small>${this.pick[g] ? c`<span class="ok">✓</span>` : ""}</div>
        <div class="opts">${o.items.map((h) => c`<button class="o ${this.pick[g] === h.id ? "on" : ""}" aria-disabled=${!h.available} @click=${() => {
        h.available && (z(h), this.pick = Object.assign([...this.pick], { [g]: this.pick[g] === h.id && !o.req ? null : h.id }));
      }}>
          <img src=${h.image} alt="" loading="lazy" /><div>${h.name}<b>${k(h.price)}</b></div></button>`)}</div></div>`)}</div>
      <div class="panel sum"><b>${w(a.summary_title, d("طقمك", "Your set"))}</b>
        ${b(a.board, !0) ? c`<div class="board">${e.length ? e.slice(0, 5).map((o, g) => c`<img src=${o.image} alt=${o.name} style=${`left:${f[g][0]}%;top:${f[g][1]}%;--r0:${f[g][2]};transform:rotate(${f[g][2]})`} />`) : c`<div class="ph">${d("اختر قطعك وشوفها تتجمع هنا", "Pick your pieces and watch them come together")}</div>`}</div>` : ""}
        ${e.map((o) => c`<div class="ln"><span>${o.name}</span><span>${k(o.price)}</span></div>`)}
        ${l ? c`<div class="ln"><span>${d("خصم الطقم", "Set discount")} ${s.pct}%</span><span class="d">- ${k(l)}</span></div>` : ""}
        <div class="ln t"><span>${d("الإجمالي", "Total")}</span><span>${k(i - l)}</span></div>
        ${n && b(a.nudge, !0) ? c`<div class="tip">💡 ${d(`أضف ${n.min - e.length} قطعة وخذ خصم ${n.pct}%`, `Add ${n.min - e.length} more for ${n.pct}% off`)}</div>` : ""}
        <button class="btn w" ?disabled=${!e.length || u} @click=${() => $t(e.map((o) => ({ p: o })), p)}>${u ? d("كمّل الخانات المطلوبة", "Complete required slots") : w(a.button, d("أضف الطقم للسلة", "Add the set to cart"))}</button>
        ${p && l ? c`<div class="code">${d("الخصم يُطبّق بالكود", "Applied with code")} <b>${p}</b></div>` : ""}</div></div>` : c`<div class="skel"></div>`}`,
      { eyebrow: d("ركّب طقمك", "Build your set"), title: d("اختر قطعة من كل خانة… والباقي علينا", "One piece per slot, we do the rest") }
    );
  }
};
F.styles = [A.base, Y`
    .g { display: grid; grid-template-columns: 1fr 360px; gap: calc(var(--gap) * 1.4); align-items: start; } @media (max-width: 960px) { .g { grid-template-columns: 1fr; } .sum { position: static !important; } }
    .slot { margin-bottom: 20px; } .sh { display: flex; align-items: center; gap: 10px; margin-bottom: 10px; font-weight: 800; } .sh .k { width: 30px; height: 30px; border-radius: 50%; display: grid; place-items: center; background: var(--A); color: #fff; font-size: 14px; }
    .sh small { font-weight: 500; opacity: .6; } .sh .ok { color: #16a34a; }
    .opts { display: grid; grid-auto-flow: column; grid-auto-columns: 150px; gap: 10px; overflow-x: auto; padding-bottom: 6px; scroll-snap-type: x mandatory; }
    .o { all: unset; cursor: pointer; scroll-snap-align: start; border-radius: 16px; overflow: hidden; background: var(--CARD); border: 2px solid transparent; box-shadow: var(--sh); transition: all .25s; position: relative; }
    .o.on { border-color: var(--A); transform: translateY(-3px); } .o[aria-disabled=true] { opacity: .4; cursor: not-allowed; }
    .o img { width: 100%; aspect-ratio: 1; object-fit: cover; display: block; } .o div { padding: 8px 10px; font-size: 13px; } .o b { color: var(--A); display: block; }
    .o.on::after { content: '✓'; position: absolute; top: 8px; inset-inline-end: 8px; width: 26px; height: 26px; border-radius: 50%; background: var(--A); color: #fff; display: grid; place-items: center; font-weight: 800; }
    .sum { position: sticky; top: 90px; }
    .board { position: relative; height: 230px; margin: 4px 0 18px; border-radius: 18px; background: radial-gradient(circle at 50% 40%, color-mix(in srgb, var(--A) 18%, transparent), transparent 70%); }
    .board img { position: absolute; width: 46%; aspect-ratio: 1; object-fit: cover; border-radius: 18px; box-shadow: 0 18px 40px -18px #0009; border: 4px solid var(--CARD); animation: drop .5s cubic-bezier(.2,.9,.3,1.3); }
    @keyframes drop { from { transform: translateY(-30px) scale(.7) rotate(var(--r0)); opacity: 0; } }
    .board .ph { position: absolute; inset: 0; display: grid; place-items: center; opacity: .5; text-align: center; padding: 20px; }
    .ln { display: flex; justify-content: space-between; padding: 7px 0; font-size: 14px; border-bottom: 1px dashed var(--LINE); } .ln.t { font-size: 18px; font-weight: 800; border: 0; } .ln .d { color: #16a34a; }
    .tip { font-size: 13px; padding: 10px 12px; border-radius: 12px; background: color-mix(in srgb, var(--A) 10%, transparent); margin: 12px 0; } .btn.w { width: 100%; }
    .code { font-size: 12px; opacity: .7; margin-top: 8px; text-align: center; }
  `];
let $ = F;
E([
  q()
], $.prototype, "slots");
E([
  q()
], $.prototype, "pick");
E([
  q()
], $.prototype, "auto");
typeof $ < "u" && $.registerSallaComponent("salla-taqm-builder");
export {
  $ as default
};
