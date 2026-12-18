/* html-document-style / base.js
   Shared behaviour and inline-SVG charts. No dependencies, no network.
   Includes seg buttons, SVG helper, scroll-spy, theme toggle and the chart helpers (bar, line, stacked).

   Usage in a document:
     Doc.cfg.symbol = "$";                       // currency prefix, default "$"
     Doc.bar("chartId", {items:[{label:"A", value:120}], ref:{value:100, label:"Target"}});
     Doc.line("chartId", {x:["Q1","Q2"], series:[{name:"Base", values:[1,2]}]});
     Doc.stacked("chartId", {x:["Q1","Q2"], series:[{name:"Product", values:[3,4]}]});
     Doc.seg("controlId", value => { ...re-render... });
*/
const Doc = (() => {
  const NS = "http://www.w3.org/2000/svg";
  const cfg = { symbol: "$", locale: "en-US" };
  const COLORS = ["var(--c1)", "var(--c2)", "var(--c3)", "var(--c4)", "var(--c5)", "var(--c6)", "var(--c7)"];

  /* ---------- formatting ---------- */
  const money = n => cfg.symbol + Math.round(n).toLocaleString(cfg.locale);
  const money2 = n => n.toLocaleString(cfg.locale, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const short = n => {
    const a = Math.abs(n), s = n < 0 ? "−" : "";
    if (a >= 1e9) return s + cfg.symbol + trim(a / 1e9) + "B";
    if (a >= 1e6) return s + cfg.symbol + trim(a / 1e6) + "M";
    if (a >= 1e3) return s + cfg.symbol + trim(a / 1e3) + "k";
    return s + cfg.symbol + trim(a);
  };
  const trim = x => (+x.toFixed(1)).toString();

  /* ---------- DOM and SVG helpers ---------- */
  const $ = t => (typeof t === "string" ? document.getElementById(t) : t);
  function mk(tag, attrs, text) {
    const el = document.createElementNS(NS, tag);
    for (const k in attrs) el.setAttribute(k, attrs[k]);
    if (text != null) el.textContent = text;
    return el;
  }
  function root(W, H, label) {
    return mk("svg", { viewBox: `0 0 ${W} ${H}`, class: "chart", role: "img", "aria-label": label || "Chart" });
  }
  function legend(entries) {
    const d = document.createElement("div");
    d.className = "legend";
    d.innerHTML = entries.map(e => {
      if (e.dash) return `<span><i style="background:transparent;border-top:2px dashed ${e.color};height:0;width:16px;border-radius:0"></i>${e.name}</span>`;
      if (e.band) return `<span><i style="background:${e.color};opacity:.25"></i>${e.name}</span>`;
      return `<span><i style="background:${e.color}"></i>${e.name}</span>`;
    }).join("");
    return d;
  }
  function niceScale(min, max, n = 4) {
    if (min === max) { min -= 1; max += 1; }
    const raw = (max - min) / n, mag = Math.pow(10, Math.floor(Math.log10(raw))), f = raw / mag;
    const step = (f <= 1 ? 1 : f <= 2 ? 2 : f <= 5 ? 5 : 10) * mag;
    const lo = Math.floor(min / step) * step, hi = Math.ceil(max / step) * step, ticks = [];
    for (let v = lo; v <= hi + step / 2; v += step) ticks.push(v);
    return { lo, hi, ticks };
  }
  function grid(svg, sc, py, L, W, R, fmt) {
    sc.ticks.forEach(v => {
      svg.appendChild(mk("line", { x1: L, x2: W - R, y1: py(v), y2: py(v), stroke: "var(--line)" }));
      svg.appendChild(mk("text", { x: L - 8, y: py(v) + 4, "text-anchor": "end", class: "ax" }, v === 0 ? "0" : fmt(v)));
    });
  }
  function refLine(svg, ref, py, L, W, R) {
    if (!ref) return;
    svg.appendChild(mk("line", { x1: L, x2: W - R, y1: py(ref.value), y2: py(ref.value), stroke: "var(--goal)", "stroke-width": 2, "stroke-dasharray": "6 4" }));
    if (ref.label) svg.appendChild(mk("text", { x: L + 4, y: py(ref.value) - 6, style: "fill:var(--goal);font-weight:700" }, ref.label));
  }

  /* ---------- bar chart: one value per category, zero baseline ---------- */
  function bar(target, o) {
    const W = o.width || 720, H = o.height || 270, L = 70, R = 20, T = 20, B = 44;
    const vals = o.items.map(i => i.value);
    const sc = niceScale(Math.min(0, ...vals), Math.max(...vals, o.ref ? o.ref.value : 0, o.max || 0));
    const fmt = o.axisFmt || short, vfmt = o.valueFmt || money;
    const py = v => T + (H - T - B) * (1 - (v - sc.lo) / (sc.hi - sc.lo));
    const svg = root(W, H, o.label);
    grid(svg, sc, py, L, W, R, fmt);
    const n = o.items.length, bw = Math.min(120, (W - L - R) / (n * 1.6)), gap = (W - L - R - bw * n) / (n + 1);
    o.items.forEach((it, i) => {
      const x = L + gap + i * (bw + gap), y0 = py(0), y1 = py(it.value);
      const color = it.color || (o.colorBy ? o.colorBy(it.value) : "var(--bar)");
      const r = mk("rect", { x, y: Math.min(y0, y1), width: bw, height: Math.max(Math.abs(y0 - y1), 1), fill: color, rx: 3 });
      r.appendChild(mk("title", {}, `${it.label}: ${vfmt(it.value)}`));
      svg.appendChild(r);
      svg.appendChild(mk("text", { x: x + bw / 2, y: (it.value >= 0 ? y1 - 7 : y1 + 15), "text-anchor": "middle", class: "halo" }, vfmt(it.value)));
      svg.appendChild(mk("text", { x: x + bw / 2, y: H - B + 20, "text-anchor": "middle" }, it.label));
    });
    refLine(svg, o.ref, py, L, W, R);
    $(target).replaceChildren(svg);
  }

  /* ---------- line chart: series over an ordered x axis, optional band and reference ---------- */
  function line(target, o) {
    const W = o.width || 720, H = o.height || 300, L = 64, R = o.endLabels === false ? 20 : 104, T = 16, B = 34;
    const all = [];
    o.series.forEach(s => s.values.forEach(v => { if (v != null) all.push(v); }));
    if (o.band) { all.push(...o.band.low, ...o.band.high); }
    if (o.ref) all.push(o.ref.value);
    if (o.zero) all.push(0);
    const sc = niceScale(Math.min(...all), Math.max(...all));
    const fmt = o.axisFmt || short, n = o.x.length;
    const px = i => L + (W - L - R) * (n === 1 ? 0.5 : i / (n - 1));
    const py = v => T + (H - T - B) * (1 - (v - sc.lo) / (sc.hi - sc.lo));
    const svg = root(W, H, o.label);
    grid(svg, sc, py, L, W, R, fmt);
    const step = Math.ceil(n / 8);
    o.x.forEach((lab, i) => { if (i % step === 0) svg.appendChild(mk("text", { x: px(i), y: H - B + 20, "text-anchor": "middle", class: "ax" }, lab)); });
    const entries = [];
    if (o.band) {
      const up = o.band.high.map((v, i) => `${px(i)},${py(v)}`);
      const dn = o.band.low.map((v, i) => `${px(i)},${py(v)}`).reverse();
      svg.appendChild(mk("polygon", { points: up.concat(dn).join(" "), fill: "var(--c2)", opacity: ".16" }));
      entries.push({ name: o.band.name || "Range", color: "var(--c2)", band: true });
    }
    refLine(svg, o.ref, py, L, W, R);
    if (o.ref) entries.push({ name: o.ref.label || "Reference", color: "var(--goal)", dash: true });
    const ends = [];
    o.series.forEach((s, k) => {
      const color = s.color || COLORS[k % COLORS.length];
      let d = "", pen = false, last = -1;
      s.values.forEach((v, i) => {
        if (v == null) { pen = false; return; }
        d += `${pen ? "L" : "M"}${px(i).toFixed(1)} ${py(v).toFixed(1)} `; pen = true; last = i;
      });
      const attrs = { d, fill: "none", stroke: color, "stroke-width": 2.5, "stroke-linejoin": "round", "stroke-linecap": "round" };
      if (s.dash) attrs["stroke-dasharray"] = "6 4";
      svg.appendChild(mk("path", attrs));
      if (last >= 0) {
        const dot = mk("circle", { cx: px(last), cy: py(s.values[last]), r: 3.5, fill: color });
        dot.appendChild(mk("title", {}, `${s.name}, ${o.x[last]}: ${(o.valueFmt || money)(s.values[last])}`));
        svg.appendChild(dot);
        ends.push({ y: py(s.values[last]), name: s.name, color, value: s.values[last] });
      }
      entries.push({ name: s.name, color, dash: !!s.dash });
    });
    if (o.endLabels !== false) {            // direct labels at the line ends, pushed apart so they do not overlap
      ends.sort((a, b) => a.y - b.y);
      for (let i = 1; i < ends.length; i++) if (ends[i].y - ends[i - 1].y < 14) ends[i].y = ends[i - 1].y + 14;
      ends.forEach(e => svg.appendChild(mk("text", { x: W - R + 8, y: e.y + 4, class: "halo", style: `fill:${e.color}` }, `${e.name} ${fmt(e.value)}`)));
    }
    const box = $(target);
    box.replaceChildren(svg, legend(entries));
  }

  /* ---------- stacked bar: composition of a total per period ---------- */
  function stacked(target, o) {
    const W = o.width || 720, H = o.height || 290, L = 70, R = 20, T = 20, B = 44;
    const n = o.x.length, totals = o.x.map((_, i) => o.series.reduce((a, s) => a + (s.values[i] || 0), 0));
    const sc = niceScale(0, Math.max(...totals));
    const fmt = o.axisFmt || short;
    const py = v => T + (H - T - B) * (1 - (v - sc.lo) / (sc.hi - sc.lo));
    const svg = root(W, H, o.label);
    grid(svg, sc, py, L, W, R, fmt);
    const bw = Math.min(90, (W - L - R) / (n * 1.5)), gap = (W - L - R - bw * n) / (n + 1);
    o.x.forEach((lab, i) => {
      const x = L + gap + i * (bw + gap);
      let acc = 0;
      o.series.forEach((s, k) => {
        const v = s.values[i] || 0, y1 = py(acc + v), y0 = py(acc);
        const r = mk("rect", { x, y: y1, width: bw, height: Math.max(y0 - y1, 0), fill: s.color || COLORS[k % COLORS.length] });
        r.appendChild(mk("title", {}, `${s.name}, ${lab}: ${(o.valueFmt || money)(v)}`));
        svg.appendChild(r);
        acc += v;
      });
      svg.appendChild(mk("text", { x: x + bw / 2, y: py(acc) - 7, "text-anchor": "middle", class: "halo" }, fmt(acc)));
      svg.appendChild(mk("text", { x: x + bw / 2, y: H - B + 20, "text-anchor": "middle" }, lab));
    });
    const box = $(target);
    box.replaceChildren(svg, legend(o.series.map((s, k) => ({ name: s.name, color: s.color || COLORS[k % COLORS.length] }))));
  }

  /* ---------- segmented control ---------- */
  function seg(id, onPick) {
    const box = $(id);
    box.addEventListener("click", e => {
      const b = e.target.closest("button"); if (!b) return;
      box.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b ? "true" : "false"));
      onPick(b.dataset.v);
    });
  }

  /* ---------- page behaviour: scroll-spy and theme toggle (kept in memory only) ---------- */
  function init() {
    const links = [...document.querySelectorAll("nav.tabs a[href^='#']")];
    if (links.length) {
      const secs = links.map(a => document.querySelector(a.getAttribute("href")));
      const onScroll = () => {
        let cur = 0; secs.forEach((s, i) => { if (s && s.getBoundingClientRect().top < 120) cur = i; });
        links.forEach((a, i) => a.classList.toggle("on", i === cur));
      };
      addEventListener("scroll", onScroll, { passive: true }); onScroll();
    }
    const btn = document.getElementById("themeBtn");
    if (btn) btn.addEventListener("click", () => {
      const r = document.documentElement, dark = matchMedia("(prefers-color-scheme: dark)").matches;
      const cur = r.getAttribute("data-theme") || (dark ? "dark" : "light");
      r.setAttribute("data-theme", cur === "dark" ? "light" : "dark");
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();

  return { cfg, COLORS, money, money2, short, mk, seg, legend, bar, line, stacked };
})();
