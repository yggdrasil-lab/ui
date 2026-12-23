var Vt = Object.defineProperty;
var Ht = (e, t, r) => t in e ? Vt(e, t, { enumerable: !0, configurable: !0, writable: !0, value: r }) : e[t] = r;
var H = (e, t, r) => Ht(e, typeof t != "symbol" ? t + "" : t, r);
import { jsxs as u, jsx as s, Fragment as de } from "react/jsx-runtime";
import ae, { forwardRef as ht, createElement as we, useState as E, useRef as P, useEffect as D, useCallback as $, useId as Ut, useMemo as Gt } from "react";
import { createPortal as Wt } from "react-dom";
const cs = [
  "default",
  "midas",
  "kratos",
  "kairos",
  "odysseus"
], ds = {
  default: {
    id: "default",
    label: "Yggdrasil Slate",
    subtitle: "Default Amber & Slate",
    swatchHex: "#f59e0b",
    secondaryHex: "#10b981"
  },
  midas: {
    id: "midas",
    label: "Midas",
    subtitle: "Obsidian & Burnished Gold",
    swatchHex: "#d4a038",
    secondaryHex: "#34d399"
  },
  kratos: {
    id: "kratos",
    label: "Kratos",
    subtitle: "Carbon Forge & Crimson",
    swatchHex: "#f43f5e",
    secondaryHex: "#fb923c"
  },
  kairos: {
    id: "kairos",
    label: "Kairos",
    subtitle: "Twilight Mist & Candle",
    swatchHex: "#c4b5fd",
    secondaryHex: "#e5c185"
  },
  odysseus: {
    id: "odysseus",
    label: "Odysseus",
    subtitle: "Aegean Deep & Compass Teal",
    swatchHex: "#38bdf8",
    secondaryHex: "#f59e0b"
  }
}, j = {
  amber: "text-amber-400",
  blue: "text-blue-400",
  emerald: "text-emerald-400",
  purple: "text-purple-400",
  slate: "text-slate-300",
  brand: "text-accent"
}, ue = {
  amber: "text-amber-400",
  blue: "text-blue-400",
  emerald: "text-emerald-400",
  purple: "text-purple-400",
  slate: "text-slate-100",
  brand: "text-accent"
}, me = {
  amber: "text-amber-400 hover:text-amber-300",
  blue: "text-blue-400 hover:text-blue-300",
  emerald: "text-emerald-400 hover:text-emerald-300",
  purple: "text-purple-400 hover:text-purple-300",
  slate: "text-slate-300 hover:text-slate-100",
  brand: "text-accent hover:opacity-80"
}, Le = {
  amber: "bg-amber-500 text-slate-950",
  blue: "bg-blue-600 text-white",
  emerald: "bg-emerald-500 text-slate-950",
  purple: "bg-purple-600 text-white",
  slate: "bg-slate-700 text-white",
  brand: "bg-accent text-accent-fg"
}, $e = {
  amber: "bg-amber-500 text-slate-950 shadow",
  blue: "bg-blue-600 text-white shadow",
  emerald: "bg-emerald-500 text-slate-950 shadow",
  purple: "bg-purple-600 text-white shadow",
  slate: "bg-slate-200 text-slate-950 shadow",
  brand: "bg-accent text-accent-fg shadow"
}, Pe = {
  amber: "text-amber-400 bg-amber-500/10 font-semibold active",
  blue: "text-blue-400 bg-blue-500/10 font-semibold active",
  emerald: "text-emerald-400 bg-emerald-500/10 font-semibold active",
  purple: "text-purple-400 bg-purple-500/10 font-semibold active",
  slate: "text-slate-100 bg-slate-700/50 font-semibold active",
  brand: "text-accent bg-accent/15 font-semibold active"
}, Be = {
  amber: "bg-amber-500/5",
  blue: "bg-blue-500/5",
  emerald: "bg-emerald-500/5",
  purple: "bg-purple-500/5",
  slate: "bg-slate-500/5",
  brand: "bg-accent/10"
}, Ie = {
  amber: "border-amber-500 bg-amber-500/5",
  blue: "border-blue-500 bg-blue-500/5",
  emerald: "border-emerald-500 bg-emerald-500/5",
  purple: "border-purple-500 bg-purple-500/5",
  slate: "border-slate-500 bg-slate-500/5",
  brand: "border-accent bg-accent/5"
}, _e = {
  amber: "bg-amber-500/10 border-amber-500/40 shadow-md ring-1 ring-amber-500/30",
  blue: "bg-blue-500/10 border-blue-500/40 shadow-md ring-1 ring-blue-500/30",
  emerald: "bg-emerald-500/10 border-emerald-500/40 shadow-md ring-1 ring-emerald-500/30",
  purple: "bg-purple-500/10 border-purple-500/40 shadow-md ring-1 ring-purple-500/30",
  slate: "bg-slate-800/50 border-slate-600 shadow-md ring-1 ring-slate-500/30",
  brand: "bg-accent/10 border-accent/40 shadow-md ring-1 ring-accent/30"
}, be = {
  amber: "bg-amber-500/20 text-amber-300 border-amber-500/40 shadow-sm",
  blue: "bg-blue-500/20 text-blue-300 border-blue-500/40 shadow-sm",
  emerald: "bg-emerald-500/20 text-emerald-300 border-emerald-500/40 shadow-sm",
  purple: "bg-purple-500/20 text-purple-300 border-purple-500/40 shadow-sm",
  slate: "bg-slate-700/50 text-slate-100 border-slate-600 shadow-sm",
  brand: "bg-accent/15 text-accent border-accent/40 shadow-sm"
}, O = {
  amber: "focus:border-amber-500",
  blue: "focus:border-blue-500",
  emerald: "focus:border-emerald-500",
  purple: "focus:border-purple-500",
  slate: "focus:border-slate-500",
  brand: "focus:border-accent"
}, fe = {
  amber: {
    container: "bg-amber-500/10 border-amber-500/25",
    header: "text-amber-300"
  },
  blue: {
    container: "bg-blue-500/10 border-blue-500/25",
    header: "text-blue-300"
  },
  emerald: {
    container: "bg-emerald-500/10 border-emerald-500/25",
    header: "text-emerald-300"
  },
  purple: {
    container: "bg-purple-500/10 border-purple-500/25",
    header: "text-purple-300"
  },
  slate: {
    container: "bg-slate-700/30 border-slate-600/50",
    header: "text-slate-200"
  },
  brand: {
    container: "bg-accent/10 border-accent/25",
    header: "text-accent"
  }
}, pe = {
  amber: {
    eyebrow: "text-amber-400",
    bar: "from-amber-500 to-emerald-400"
  },
  blue: {
    eyebrow: "text-sky-400",
    bar: "from-blue-500 to-emerald-400"
  },
  emerald: {
    eyebrow: "text-emerald-400",
    bar: "from-emerald-500 to-sky-400"
  },
  purple: {
    eyebrow: "text-purple-400",
    bar: "from-purple-500 to-emerald-400"
  },
  slate: {
    eyebrow: "text-slate-300",
    bar: "from-slate-400 to-emerald-400"
  },
  brand: {
    eyebrow: "text-accent",
    bar: "from-accent to-secondary"
  }
}, K = {
  amber: "amber",
  blue: "blue",
  emerald: "emerald",
  purple: "blue",
  slate: "secondary",
  brand: "brand"
}, ke = "-", qt = (e) => {
  const t = Jt(e), {
    conflictingClassGroups: r,
    conflictingClassGroupModifiers: n
  } = e;
  return {
    getClassGroupId: (l) => {
      const i = l.split(ke);
      return i[0] === "" && i.length !== 1 && i.shift(), gt(i, t) || Kt(l);
    },
    getConflictingClassGroupIds: (l, i) => {
      const d = r[l] || [];
      return i && n[l] ? [...d, ...n[l]] : d;
    }
  };
}, gt = (e, t) => {
  var l;
  if (e.length === 0)
    return t.classGroupId;
  const r = e[0], n = t.nextPart.get(r), a = n ? gt(e.slice(1), n) : void 0;
  if (a)
    return a;
  if (t.validators.length === 0)
    return;
  const o = e.join(ke);
  return (l = t.validators.find(({
    validator: i
  }) => i(o))) == null ? void 0 : l.classGroupId;
}, ze = /^\[(.+)\]$/, Kt = (e) => {
  if (ze.test(e)) {
    const t = ze.exec(e)[1], r = t == null ? void 0 : t.substring(0, t.indexOf(":"));
    if (r)
      return "arbitrary.." + r;
  }
}, Jt = (e) => {
  const {
    theme: t,
    prefix: r
  } = e, n = {
    nextPart: /* @__PURE__ */ new Map(),
    validators: []
  };
  return Yt(Object.entries(e.classGroups), r).forEach(([o, l]) => {
    Ne(l, n, o, t);
  }), n;
}, Ne = (e, t, r, n) => {
  e.forEach((a) => {
    if (typeof a == "string") {
      const o = a === "" ? t : De(t, a);
      o.classGroupId = r;
      return;
    }
    if (typeof a == "function") {
      if (Zt(a)) {
        Ne(a(n), t, r, n);
        return;
      }
      t.validators.push({
        validator: a,
        classGroupId: r
      });
      return;
    }
    Object.entries(a).forEach(([o, l]) => {
      Ne(l, De(t, o), r, n);
    });
  });
}, De = (e, t) => {
  let r = e;
  return t.split(ke).forEach((n) => {
    r.nextPart.has(n) || r.nextPart.set(n, {
      nextPart: /* @__PURE__ */ new Map(),
      validators: []
    }), r = r.nextPart.get(n);
  }), r;
}, Zt = (e) => e.isThemeGetter, Yt = (e, t) => t ? e.map(([r, n]) => {
  const a = n.map((o) => typeof o == "string" ? t + o : typeof o == "object" ? Object.fromEntries(Object.entries(o).map(([l, i]) => [t + l, i])) : o);
  return [r, a];
}) : e, Xt = (e) => {
  if (e < 1)
    return {
      get: () => {
      },
      set: () => {
      }
    };
  let t = 0, r = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map();
  const a = (o, l) => {
    r.set(o, l), t++, t > e && (t = 0, n = r, r = /* @__PURE__ */ new Map());
  };
  return {
    get(o) {
      let l = r.get(o);
      if (l !== void 0)
        return l;
      if ((l = n.get(o)) !== void 0)
        return a(o, l), l;
    },
    set(o, l) {
      r.has(o) ? r.set(o, l) : a(o, l);
    }
  };
}, xt = "!", Qt = (e) => {
  const {
    separator: t,
    experimentalParseClassName: r
  } = e, n = t.length === 1, a = t[0], o = t.length, l = (i) => {
    const d = [];
    let c = 0, b = 0, f;
    for (let v = 0; v < i.length; v++) {
      let x = i[v];
      if (c === 0) {
        if (x === a && (n || i.slice(v, v + o) === t)) {
          d.push(i.slice(b, v)), b = v + o;
          continue;
        }
        if (x === "/") {
          f = v;
          continue;
        }
      }
      x === "[" ? c++ : x === "]" && c--;
    }
    const h = d.length === 0 ? i : i.substring(b), p = h.startsWith(xt), m = p ? h.substring(1) : h, g = f && f > b ? f - b : void 0;
    return {
      modifiers: d,
      hasImportantModifier: p,
      baseClassName: m,
      maybePostfixModifierPosition: g
    };
  };
  return r ? (i) => r({
    className: i,
    parseClassName: l
  }) : l;
}, er = (e) => {
  if (e.length <= 1)
    return e;
  const t = [];
  let r = [];
  return e.forEach((n) => {
    n[0] === "[" ? (t.push(...r.sort(), n), r = []) : r.push(n);
  }), t.push(...r.sort()), t;
}, tr = (e) => ({
  cache: Xt(e.cacheSize),
  parseClassName: Qt(e),
  ...qt(e)
}), rr = /\s+/, nr = (e, t) => {
  const {
    parseClassName: r,
    getClassGroupId: n,
    getConflictingClassGroupIds: a
  } = t, o = [], l = e.trim().split(rr);
  let i = "";
  for (let d = l.length - 1; d >= 0; d -= 1) {
    const c = l[d], {
      modifiers: b,
      hasImportantModifier: f,
      baseClassName: h,
      maybePostfixModifierPosition: p
    } = r(c);
    let m = !!p, g = n(m ? h.substring(0, p) : h);
    if (!g) {
      if (!m) {
        i = c + (i.length > 0 ? " " + i : i);
        continue;
      }
      if (g = n(h), !g) {
        i = c + (i.length > 0 ? " " + i : i);
        continue;
      }
      m = !1;
    }
    const v = er(b).join(":"), x = f ? v + xt : v, k = x + g;
    if (o.includes(k))
      continue;
    o.push(k);
    const C = a(g, m);
    for (let S = 0; S < C.length; ++S) {
      const T = C[S];
      o.push(x + T);
    }
    i = c + (i.length > 0 ? " " + i : i);
  }
  return i;
};
function ar() {
  let e = 0, t, r, n = "";
  for (; e < arguments.length; )
    (t = arguments[e++]) && (r = yt(t)) && (n && (n += " "), n += r);
  return n;
}
const yt = (e) => {
  if (typeof e == "string")
    return e;
  let t, r = "";
  for (let n = 0; n < e.length; n++)
    e[n] && (t = yt(e[n])) && (r && (r += " "), r += t);
  return r;
};
function sr(e, ...t) {
  let r, n, a, o = l;
  function l(d) {
    const c = t.reduce((b, f) => f(b), e());
    return r = tr(c), n = r.cache.get, a = r.cache.set, o = i, i(d);
  }
  function i(d) {
    const c = n(d);
    if (c)
      return c;
    const b = nr(d, r);
    return a(d, b), b;
  }
  return function() {
    return o(ar.apply(null, arguments));
  };
}
const M = (e) => {
  const t = (r) => r[e] || [];
  return t.isThemeGetter = !0, t;
}, vt = /^\[(?:([a-z-]+):)?(.+)\]$/i, or = /^\d+\/\d+$/, lr = /* @__PURE__ */ new Set(["px", "full", "screen"]), ir = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, cr = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/, dr = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix)\(.+\)$/, ur = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, mr = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, q = (e) => X(e) || lr.has(e) || or.test(e), J = (e) => Q(e, "length", vr), X = (e) => !!e && !Number.isNaN(Number(e)), ye = (e) => Q(e, "number", X), te = (e) => !!e && Number.isInteger(Number(e)), br = (e) => e.endsWith("%") && X(e.slice(0, -1)), N = (e) => vt.test(e), Z = (e) => ir.test(e), fr = /* @__PURE__ */ new Set(["length", "size", "percentage"]), pr = (e) => Q(e, fr, wt), hr = (e) => Q(e, "position", wt), gr = /* @__PURE__ */ new Set(["image", "url"]), xr = (e) => Q(e, gr, Nr), yr = (e) => Q(e, "", wr), re = () => !0, Q = (e, t, r) => {
  const n = vt.exec(e);
  return n ? n[1] ? typeof t == "string" ? n[1] === t : t.has(n[1]) : r(n[2]) : !1;
}, vr = (e) => (
  // `colorFunctionRegex` check is necessary because color functions can have percentages in them which which would be incorrectly classified as lengths.
  // For example, `hsl(0 0% 0%)` would be classified as a length without this check.
  // I could also use lookbehind assertion in `lengthUnitRegex` but that isn't supported widely enough.
  cr.test(e) && !dr.test(e)
), wt = () => !1, wr = (e) => ur.test(e), Nr = (e) => mr.test(e), kr = () => {
  const e = M("colors"), t = M("spacing"), r = M("blur"), n = M("brightness"), a = M("borderColor"), o = M("borderRadius"), l = M("borderSpacing"), i = M("borderWidth"), d = M("contrast"), c = M("grayscale"), b = M("hueRotate"), f = M("invert"), h = M("gap"), p = M("gradientColorStops"), m = M("gradientColorStopPositions"), g = M("inset"), v = M("margin"), x = M("opacity"), k = M("padding"), C = M("saturate"), S = M("scale"), T = M("sepia"), I = M("skew"), F = M("space"), V = M("translate"), G = () => ["auto", "contain", "none"], z = () => ["auto", "hidden", "clip", "visible", "scroll"], U = () => ["auto", N, t], w = () => [N, t], R = () => ["", q, J], _ = () => ["auto", X, N], le = () => ["bottom", "center", "left", "left-bottom", "left-top", "right", "right-bottom", "right-top", "top"], ie = () => ["solid", "dashed", "dotted", "double", "none"], Ae = () => ["normal", "multiply", "screen", "overlay", "darken", "lighten", "color-dodge", "color-burn", "hard-light", "soft-light", "difference", "exclusion", "hue", "saturation", "color", "luminosity"], xe = () => ["start", "end", "center", "between", "around", "evenly", "stretch"], ee = () => ["", "0", N], Me = () => ["auto", "avoid", "all", "avoid-page", "page", "left", "right", "column"], W = () => [X, N];
  return {
    cacheSize: 500,
    separator: ":",
    theme: {
      colors: [re],
      spacing: [q, J],
      blur: ["none", "", Z, N],
      brightness: W(),
      borderColor: [e],
      borderRadius: ["none", "", "full", Z, N],
      borderSpacing: w(),
      borderWidth: R(),
      contrast: W(),
      grayscale: ee(),
      hueRotate: W(),
      invert: ee(),
      gap: w(),
      gradientColorStops: [e],
      gradientColorStopPositions: [br, J],
      inset: U(),
      margin: U(),
      opacity: W(),
      padding: w(),
      saturate: W(),
      scale: W(),
      sepia: ee(),
      skew: W(),
      space: w(),
      translate: w()
    },
    classGroups: {
      // Layout
      /**
       * Aspect Ratio
       * @see https://tailwindcss.com/docs/aspect-ratio
       */
      aspect: [{
        aspect: ["auto", "square", "video", N]
      }],
      /**
       * Container
       * @see https://tailwindcss.com/docs/container
       */
      container: ["container"],
      /**
       * Columns
       * @see https://tailwindcss.com/docs/columns
       */
      columns: [{
        columns: [Z]
      }],
      /**
       * Break After
       * @see https://tailwindcss.com/docs/break-after
       */
      "break-after": [{
        "break-after": Me()
      }],
      /**
       * Break Before
       * @see https://tailwindcss.com/docs/break-before
       */
      "break-before": [{
        "break-before": Me()
      }],
      /**
       * Break Inside
       * @see https://tailwindcss.com/docs/break-inside
       */
      "break-inside": [{
        "break-inside": ["auto", "avoid", "avoid-page", "avoid-column"]
      }],
      /**
       * Box Decoration Break
       * @see https://tailwindcss.com/docs/box-decoration-break
       */
      "box-decoration": [{
        "box-decoration": ["slice", "clone"]
      }],
      /**
       * Box Sizing
       * @see https://tailwindcss.com/docs/box-sizing
       */
      box: [{
        box: ["border", "content"]
      }],
      /**
       * Display
       * @see https://tailwindcss.com/docs/display
       */
      display: ["block", "inline-block", "inline", "flex", "inline-flex", "table", "inline-table", "table-caption", "table-cell", "table-column", "table-column-group", "table-footer-group", "table-header-group", "table-row-group", "table-row", "flow-root", "grid", "inline-grid", "contents", "list-item", "hidden"],
      /**
       * Floats
       * @see https://tailwindcss.com/docs/float
       */
      float: [{
        float: ["right", "left", "none", "start", "end"]
      }],
      /**
       * Clear
       * @see https://tailwindcss.com/docs/clear
       */
      clear: [{
        clear: ["left", "right", "both", "none", "start", "end"]
      }],
      /**
       * Isolation
       * @see https://tailwindcss.com/docs/isolation
       */
      isolation: ["isolate", "isolation-auto"],
      /**
       * Object Fit
       * @see https://tailwindcss.com/docs/object-fit
       */
      "object-fit": [{
        object: ["contain", "cover", "fill", "none", "scale-down"]
      }],
      /**
       * Object Position
       * @see https://tailwindcss.com/docs/object-position
       */
      "object-position": [{
        object: [...le(), N]
      }],
      /**
       * Overflow
       * @see https://tailwindcss.com/docs/overflow
       */
      overflow: [{
        overflow: z()
      }],
      /**
       * Overflow X
       * @see https://tailwindcss.com/docs/overflow
       */
      "overflow-x": [{
        "overflow-x": z()
      }],
      /**
       * Overflow Y
       * @see https://tailwindcss.com/docs/overflow
       */
      "overflow-y": [{
        "overflow-y": z()
      }],
      /**
       * Overscroll Behavior
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      overscroll: [{
        overscroll: G()
      }],
      /**
       * Overscroll Behavior X
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      "overscroll-x": [{
        "overscroll-x": G()
      }],
      /**
       * Overscroll Behavior Y
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      "overscroll-y": [{
        "overscroll-y": G()
      }],
      /**
       * Position
       * @see https://tailwindcss.com/docs/position
       */
      position: ["static", "fixed", "absolute", "relative", "sticky"],
      /**
       * Top / Right / Bottom / Left
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      inset: [{
        inset: [g]
      }],
      /**
       * Right / Left
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-x": [{
        "inset-x": [g]
      }],
      /**
       * Top / Bottom
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-y": [{
        "inset-y": [g]
      }],
      /**
       * Start
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      start: [{
        start: [g]
      }],
      /**
       * End
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      end: [{
        end: [g]
      }],
      /**
       * Top
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      top: [{
        top: [g]
      }],
      /**
       * Right
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      right: [{
        right: [g]
      }],
      /**
       * Bottom
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      bottom: [{
        bottom: [g]
      }],
      /**
       * Left
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      left: [{
        left: [g]
      }],
      /**
       * Visibility
       * @see https://tailwindcss.com/docs/visibility
       */
      visibility: ["visible", "invisible", "collapse"],
      /**
       * Z-Index
       * @see https://tailwindcss.com/docs/z-index
       */
      z: [{
        z: ["auto", te, N]
      }],
      // Flexbox and Grid
      /**
       * Flex Basis
       * @see https://tailwindcss.com/docs/flex-basis
       */
      basis: [{
        basis: U()
      }],
      /**
       * Flex Direction
       * @see https://tailwindcss.com/docs/flex-direction
       */
      "flex-direction": [{
        flex: ["row", "row-reverse", "col", "col-reverse"]
      }],
      /**
       * Flex Wrap
       * @see https://tailwindcss.com/docs/flex-wrap
       */
      "flex-wrap": [{
        flex: ["wrap", "wrap-reverse", "nowrap"]
      }],
      /**
       * Flex
       * @see https://tailwindcss.com/docs/flex
       */
      flex: [{
        flex: ["1", "auto", "initial", "none", N]
      }],
      /**
       * Flex Grow
       * @see https://tailwindcss.com/docs/flex-grow
       */
      grow: [{
        grow: ee()
      }],
      /**
       * Flex Shrink
       * @see https://tailwindcss.com/docs/flex-shrink
       */
      shrink: [{
        shrink: ee()
      }],
      /**
       * Order
       * @see https://tailwindcss.com/docs/order
       */
      order: [{
        order: ["first", "last", "none", te, N]
      }],
      /**
       * Grid Template Columns
       * @see https://tailwindcss.com/docs/grid-template-columns
       */
      "grid-cols": [{
        "grid-cols": [re]
      }],
      /**
       * Grid Column Start / End
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-start-end": [{
        col: ["auto", {
          span: ["full", te, N]
        }, N]
      }],
      /**
       * Grid Column Start
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-start": [{
        "col-start": _()
      }],
      /**
       * Grid Column End
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-end": [{
        "col-end": _()
      }],
      /**
       * Grid Template Rows
       * @see https://tailwindcss.com/docs/grid-template-rows
       */
      "grid-rows": [{
        "grid-rows": [re]
      }],
      /**
       * Grid Row Start / End
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-start-end": [{
        row: ["auto", {
          span: [te, N]
        }, N]
      }],
      /**
       * Grid Row Start
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-start": [{
        "row-start": _()
      }],
      /**
       * Grid Row End
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-end": [{
        "row-end": _()
      }],
      /**
       * Grid Auto Flow
       * @see https://tailwindcss.com/docs/grid-auto-flow
       */
      "grid-flow": [{
        "grid-flow": ["row", "col", "dense", "row-dense", "col-dense"]
      }],
      /**
       * Grid Auto Columns
       * @see https://tailwindcss.com/docs/grid-auto-columns
       */
      "auto-cols": [{
        "auto-cols": ["auto", "min", "max", "fr", N]
      }],
      /**
       * Grid Auto Rows
       * @see https://tailwindcss.com/docs/grid-auto-rows
       */
      "auto-rows": [{
        "auto-rows": ["auto", "min", "max", "fr", N]
      }],
      /**
       * Gap
       * @see https://tailwindcss.com/docs/gap
       */
      gap: [{
        gap: [h]
      }],
      /**
       * Gap X
       * @see https://tailwindcss.com/docs/gap
       */
      "gap-x": [{
        "gap-x": [h]
      }],
      /**
       * Gap Y
       * @see https://tailwindcss.com/docs/gap
       */
      "gap-y": [{
        "gap-y": [h]
      }],
      /**
       * Justify Content
       * @see https://tailwindcss.com/docs/justify-content
       */
      "justify-content": [{
        justify: ["normal", ...xe()]
      }],
      /**
       * Justify Items
       * @see https://tailwindcss.com/docs/justify-items
       */
      "justify-items": [{
        "justify-items": ["start", "end", "center", "stretch"]
      }],
      /**
       * Justify Self
       * @see https://tailwindcss.com/docs/justify-self
       */
      "justify-self": [{
        "justify-self": ["auto", "start", "end", "center", "stretch"]
      }],
      /**
       * Align Content
       * @see https://tailwindcss.com/docs/align-content
       */
      "align-content": [{
        content: ["normal", ...xe(), "baseline"]
      }],
      /**
       * Align Items
       * @see https://tailwindcss.com/docs/align-items
       */
      "align-items": [{
        items: ["start", "end", "center", "baseline", "stretch"]
      }],
      /**
       * Align Self
       * @see https://tailwindcss.com/docs/align-self
       */
      "align-self": [{
        self: ["auto", "start", "end", "center", "stretch", "baseline"]
      }],
      /**
       * Place Content
       * @see https://tailwindcss.com/docs/place-content
       */
      "place-content": [{
        "place-content": [...xe(), "baseline"]
      }],
      /**
       * Place Items
       * @see https://tailwindcss.com/docs/place-items
       */
      "place-items": [{
        "place-items": ["start", "end", "center", "baseline", "stretch"]
      }],
      /**
       * Place Self
       * @see https://tailwindcss.com/docs/place-self
       */
      "place-self": [{
        "place-self": ["auto", "start", "end", "center", "stretch"]
      }],
      // Spacing
      /**
       * Padding
       * @see https://tailwindcss.com/docs/padding
       */
      p: [{
        p: [k]
      }],
      /**
       * Padding X
       * @see https://tailwindcss.com/docs/padding
       */
      px: [{
        px: [k]
      }],
      /**
       * Padding Y
       * @see https://tailwindcss.com/docs/padding
       */
      py: [{
        py: [k]
      }],
      /**
       * Padding Start
       * @see https://tailwindcss.com/docs/padding
       */
      ps: [{
        ps: [k]
      }],
      /**
       * Padding End
       * @see https://tailwindcss.com/docs/padding
       */
      pe: [{
        pe: [k]
      }],
      /**
       * Padding Top
       * @see https://tailwindcss.com/docs/padding
       */
      pt: [{
        pt: [k]
      }],
      /**
       * Padding Right
       * @see https://tailwindcss.com/docs/padding
       */
      pr: [{
        pr: [k]
      }],
      /**
       * Padding Bottom
       * @see https://tailwindcss.com/docs/padding
       */
      pb: [{
        pb: [k]
      }],
      /**
       * Padding Left
       * @see https://tailwindcss.com/docs/padding
       */
      pl: [{
        pl: [k]
      }],
      /**
       * Margin
       * @see https://tailwindcss.com/docs/margin
       */
      m: [{
        m: [v]
      }],
      /**
       * Margin X
       * @see https://tailwindcss.com/docs/margin
       */
      mx: [{
        mx: [v]
      }],
      /**
       * Margin Y
       * @see https://tailwindcss.com/docs/margin
       */
      my: [{
        my: [v]
      }],
      /**
       * Margin Start
       * @see https://tailwindcss.com/docs/margin
       */
      ms: [{
        ms: [v]
      }],
      /**
       * Margin End
       * @see https://tailwindcss.com/docs/margin
       */
      me: [{
        me: [v]
      }],
      /**
       * Margin Top
       * @see https://tailwindcss.com/docs/margin
       */
      mt: [{
        mt: [v]
      }],
      /**
       * Margin Right
       * @see https://tailwindcss.com/docs/margin
       */
      mr: [{
        mr: [v]
      }],
      /**
       * Margin Bottom
       * @see https://tailwindcss.com/docs/margin
       */
      mb: [{
        mb: [v]
      }],
      /**
       * Margin Left
       * @see https://tailwindcss.com/docs/margin
       */
      ml: [{
        ml: [v]
      }],
      /**
       * Space Between X
       * @see https://tailwindcss.com/docs/space
       */
      "space-x": [{
        "space-x": [F]
      }],
      /**
       * Space Between X Reverse
       * @see https://tailwindcss.com/docs/space
       */
      "space-x-reverse": ["space-x-reverse"],
      /**
       * Space Between Y
       * @see https://tailwindcss.com/docs/space
       */
      "space-y": [{
        "space-y": [F]
      }],
      /**
       * Space Between Y Reverse
       * @see https://tailwindcss.com/docs/space
       */
      "space-y-reverse": ["space-y-reverse"],
      // Sizing
      /**
       * Width
       * @see https://tailwindcss.com/docs/width
       */
      w: [{
        w: ["auto", "min", "max", "fit", "svw", "lvw", "dvw", N, t]
      }],
      /**
       * Min-Width
       * @see https://tailwindcss.com/docs/min-width
       */
      "min-w": [{
        "min-w": [N, t, "min", "max", "fit"]
      }],
      /**
       * Max-Width
       * @see https://tailwindcss.com/docs/max-width
       */
      "max-w": [{
        "max-w": [N, t, "none", "full", "min", "max", "fit", "prose", {
          screen: [Z]
        }, Z]
      }],
      /**
       * Height
       * @see https://tailwindcss.com/docs/height
       */
      h: [{
        h: [N, t, "auto", "min", "max", "fit", "svh", "lvh", "dvh"]
      }],
      /**
       * Min-Height
       * @see https://tailwindcss.com/docs/min-height
       */
      "min-h": [{
        "min-h": [N, t, "min", "max", "fit", "svh", "lvh", "dvh"]
      }],
      /**
       * Max-Height
       * @see https://tailwindcss.com/docs/max-height
       */
      "max-h": [{
        "max-h": [N, t, "min", "max", "fit", "svh", "lvh", "dvh"]
      }],
      /**
       * Size
       * @see https://tailwindcss.com/docs/size
       */
      size: [{
        size: [N, t, "auto", "min", "max", "fit"]
      }],
      // Typography
      /**
       * Font Size
       * @see https://tailwindcss.com/docs/font-size
       */
      "font-size": [{
        text: ["base", Z, J]
      }],
      /**
       * Font Smoothing
       * @see https://tailwindcss.com/docs/font-smoothing
       */
      "font-smoothing": ["antialiased", "subpixel-antialiased"],
      /**
       * Font Style
       * @see https://tailwindcss.com/docs/font-style
       */
      "font-style": ["italic", "not-italic"],
      /**
       * Font Weight
       * @see https://tailwindcss.com/docs/font-weight
       */
      "font-weight": [{
        font: ["thin", "extralight", "light", "normal", "medium", "semibold", "bold", "extrabold", "black", ye]
      }],
      /**
       * Font Family
       * @see https://tailwindcss.com/docs/font-family
       */
      "font-family": [{
        font: [re]
      }],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-normal": ["normal-nums"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-ordinal": ["ordinal"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-slashed-zero": ["slashed-zero"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-figure": ["lining-nums", "oldstyle-nums"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-spacing": ["proportional-nums", "tabular-nums"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-fraction": ["diagonal-fractions", "stacked-fractions"],
      /**
       * Letter Spacing
       * @see https://tailwindcss.com/docs/letter-spacing
       */
      tracking: [{
        tracking: ["tighter", "tight", "normal", "wide", "wider", "widest", N]
      }],
      /**
       * Line Clamp
       * @see https://tailwindcss.com/docs/line-clamp
       */
      "line-clamp": [{
        "line-clamp": ["none", X, ye]
      }],
      /**
       * Line Height
       * @see https://tailwindcss.com/docs/line-height
       */
      leading: [{
        leading: ["none", "tight", "snug", "normal", "relaxed", "loose", q, N]
      }],
      /**
       * List Style Image
       * @see https://tailwindcss.com/docs/list-style-image
       */
      "list-image": [{
        "list-image": ["none", N]
      }],
      /**
       * List Style Type
       * @see https://tailwindcss.com/docs/list-style-type
       */
      "list-style-type": [{
        list: ["none", "disc", "decimal", N]
      }],
      /**
       * List Style Position
       * @see https://tailwindcss.com/docs/list-style-position
       */
      "list-style-position": [{
        list: ["inside", "outside"]
      }],
      /**
       * Placeholder Color
       * @deprecated since Tailwind CSS v3.0.0
       * @see https://tailwindcss.com/docs/placeholder-color
       */
      "placeholder-color": [{
        placeholder: [e]
      }],
      /**
       * Placeholder Opacity
       * @see https://tailwindcss.com/docs/placeholder-opacity
       */
      "placeholder-opacity": [{
        "placeholder-opacity": [x]
      }],
      /**
       * Text Alignment
       * @see https://tailwindcss.com/docs/text-align
       */
      "text-alignment": [{
        text: ["left", "center", "right", "justify", "start", "end"]
      }],
      /**
       * Text Color
       * @see https://tailwindcss.com/docs/text-color
       */
      "text-color": [{
        text: [e]
      }],
      /**
       * Text Opacity
       * @see https://tailwindcss.com/docs/text-opacity
       */
      "text-opacity": [{
        "text-opacity": [x]
      }],
      /**
       * Text Decoration
       * @see https://tailwindcss.com/docs/text-decoration
       */
      "text-decoration": ["underline", "overline", "line-through", "no-underline"],
      /**
       * Text Decoration Style
       * @see https://tailwindcss.com/docs/text-decoration-style
       */
      "text-decoration-style": [{
        decoration: [...ie(), "wavy"]
      }],
      /**
       * Text Decoration Thickness
       * @see https://tailwindcss.com/docs/text-decoration-thickness
       */
      "text-decoration-thickness": [{
        decoration: ["auto", "from-font", q, J]
      }],
      /**
       * Text Underline Offset
       * @see https://tailwindcss.com/docs/text-underline-offset
       */
      "underline-offset": [{
        "underline-offset": ["auto", q, N]
      }],
      /**
       * Text Decoration Color
       * @see https://tailwindcss.com/docs/text-decoration-color
       */
      "text-decoration-color": [{
        decoration: [e]
      }],
      /**
       * Text Transform
       * @see https://tailwindcss.com/docs/text-transform
       */
      "text-transform": ["uppercase", "lowercase", "capitalize", "normal-case"],
      /**
       * Text Overflow
       * @see https://tailwindcss.com/docs/text-overflow
       */
      "text-overflow": ["truncate", "text-ellipsis", "text-clip"],
      /**
       * Text Wrap
       * @see https://tailwindcss.com/docs/text-wrap
       */
      "text-wrap": [{
        text: ["wrap", "nowrap", "balance", "pretty"]
      }],
      /**
       * Text Indent
       * @see https://tailwindcss.com/docs/text-indent
       */
      indent: [{
        indent: w()
      }],
      /**
       * Vertical Alignment
       * @see https://tailwindcss.com/docs/vertical-align
       */
      "vertical-align": [{
        align: ["baseline", "top", "middle", "bottom", "text-top", "text-bottom", "sub", "super", N]
      }],
      /**
       * Whitespace
       * @see https://tailwindcss.com/docs/whitespace
       */
      whitespace: [{
        whitespace: ["normal", "nowrap", "pre", "pre-line", "pre-wrap", "break-spaces"]
      }],
      /**
       * Word Break
       * @see https://tailwindcss.com/docs/word-break
       */
      break: [{
        break: ["normal", "words", "all", "keep"]
      }],
      /**
       * Hyphens
       * @see https://tailwindcss.com/docs/hyphens
       */
      hyphens: [{
        hyphens: ["none", "manual", "auto"]
      }],
      /**
       * Content
       * @see https://tailwindcss.com/docs/content
       */
      content: [{
        content: ["none", N]
      }],
      // Backgrounds
      /**
       * Background Attachment
       * @see https://tailwindcss.com/docs/background-attachment
       */
      "bg-attachment": [{
        bg: ["fixed", "local", "scroll"]
      }],
      /**
       * Background Clip
       * @see https://tailwindcss.com/docs/background-clip
       */
      "bg-clip": [{
        "bg-clip": ["border", "padding", "content", "text"]
      }],
      /**
       * Background Opacity
       * @deprecated since Tailwind CSS v3.0.0
       * @see https://tailwindcss.com/docs/background-opacity
       */
      "bg-opacity": [{
        "bg-opacity": [x]
      }],
      /**
       * Background Origin
       * @see https://tailwindcss.com/docs/background-origin
       */
      "bg-origin": [{
        "bg-origin": ["border", "padding", "content"]
      }],
      /**
       * Background Position
       * @see https://tailwindcss.com/docs/background-position
       */
      "bg-position": [{
        bg: [...le(), hr]
      }],
      /**
       * Background Repeat
       * @see https://tailwindcss.com/docs/background-repeat
       */
      "bg-repeat": [{
        bg: ["no-repeat", {
          repeat: ["", "x", "y", "round", "space"]
        }]
      }],
      /**
       * Background Size
       * @see https://tailwindcss.com/docs/background-size
       */
      "bg-size": [{
        bg: ["auto", "cover", "contain", pr]
      }],
      /**
       * Background Image
       * @see https://tailwindcss.com/docs/background-image
       */
      "bg-image": [{
        bg: ["none", {
          "gradient-to": ["t", "tr", "r", "br", "b", "bl", "l", "tl"]
        }, xr]
      }],
      /**
       * Background Color
       * @see https://tailwindcss.com/docs/background-color
       */
      "bg-color": [{
        bg: [e]
      }],
      /**
       * Gradient Color Stops From Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-from-pos": [{
        from: [m]
      }],
      /**
       * Gradient Color Stops Via Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-via-pos": [{
        via: [m]
      }],
      /**
       * Gradient Color Stops To Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-to-pos": [{
        to: [m]
      }],
      /**
       * Gradient Color Stops From
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-from": [{
        from: [p]
      }],
      /**
       * Gradient Color Stops Via
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-via": [{
        via: [p]
      }],
      /**
       * Gradient Color Stops To
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-to": [{
        to: [p]
      }],
      // Borders
      /**
       * Border Radius
       * @see https://tailwindcss.com/docs/border-radius
       */
      rounded: [{
        rounded: [o]
      }],
      /**
       * Border Radius Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-s": [{
        "rounded-s": [o]
      }],
      /**
       * Border Radius End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-e": [{
        "rounded-e": [o]
      }],
      /**
       * Border Radius Top
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-t": [{
        "rounded-t": [o]
      }],
      /**
       * Border Radius Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-r": [{
        "rounded-r": [o]
      }],
      /**
       * Border Radius Bottom
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-b": [{
        "rounded-b": [o]
      }],
      /**
       * Border Radius Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-l": [{
        "rounded-l": [o]
      }],
      /**
       * Border Radius Start Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-ss": [{
        "rounded-ss": [o]
      }],
      /**
       * Border Radius Start End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-se": [{
        "rounded-se": [o]
      }],
      /**
       * Border Radius End End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-ee": [{
        "rounded-ee": [o]
      }],
      /**
       * Border Radius End Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-es": [{
        "rounded-es": [o]
      }],
      /**
       * Border Radius Top Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-tl": [{
        "rounded-tl": [o]
      }],
      /**
       * Border Radius Top Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-tr": [{
        "rounded-tr": [o]
      }],
      /**
       * Border Radius Bottom Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-br": [{
        "rounded-br": [o]
      }],
      /**
       * Border Radius Bottom Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-bl": [{
        "rounded-bl": [o]
      }],
      /**
       * Border Width
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w": [{
        border: [i]
      }],
      /**
       * Border Width X
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-x": [{
        "border-x": [i]
      }],
      /**
       * Border Width Y
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-y": [{
        "border-y": [i]
      }],
      /**
       * Border Width Start
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-s": [{
        "border-s": [i]
      }],
      /**
       * Border Width End
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-e": [{
        "border-e": [i]
      }],
      /**
       * Border Width Top
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-t": [{
        "border-t": [i]
      }],
      /**
       * Border Width Right
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-r": [{
        "border-r": [i]
      }],
      /**
       * Border Width Bottom
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-b": [{
        "border-b": [i]
      }],
      /**
       * Border Width Left
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-l": [{
        "border-l": [i]
      }],
      /**
       * Border Opacity
       * @see https://tailwindcss.com/docs/border-opacity
       */
      "border-opacity": [{
        "border-opacity": [x]
      }],
      /**
       * Border Style
       * @see https://tailwindcss.com/docs/border-style
       */
      "border-style": [{
        border: [...ie(), "hidden"]
      }],
      /**
       * Divide Width X
       * @see https://tailwindcss.com/docs/divide-width
       */
      "divide-x": [{
        "divide-x": [i]
      }],
      /**
       * Divide Width X Reverse
       * @see https://tailwindcss.com/docs/divide-width
       */
      "divide-x-reverse": ["divide-x-reverse"],
      /**
       * Divide Width Y
       * @see https://tailwindcss.com/docs/divide-width
       */
      "divide-y": [{
        "divide-y": [i]
      }],
      /**
       * Divide Width Y Reverse
       * @see https://tailwindcss.com/docs/divide-width
       */
      "divide-y-reverse": ["divide-y-reverse"],
      /**
       * Divide Opacity
       * @see https://tailwindcss.com/docs/divide-opacity
       */
      "divide-opacity": [{
        "divide-opacity": [x]
      }],
      /**
       * Divide Style
       * @see https://tailwindcss.com/docs/divide-style
       */
      "divide-style": [{
        divide: ie()
      }],
      /**
       * Border Color
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color": [{
        border: [a]
      }],
      /**
       * Border Color X
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-x": [{
        "border-x": [a]
      }],
      /**
       * Border Color Y
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-y": [{
        "border-y": [a]
      }],
      /**
       * Border Color S
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-s": [{
        "border-s": [a]
      }],
      /**
       * Border Color E
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-e": [{
        "border-e": [a]
      }],
      /**
       * Border Color Top
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-t": [{
        "border-t": [a]
      }],
      /**
       * Border Color Right
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-r": [{
        "border-r": [a]
      }],
      /**
       * Border Color Bottom
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-b": [{
        "border-b": [a]
      }],
      /**
       * Border Color Left
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-l": [{
        "border-l": [a]
      }],
      /**
       * Divide Color
       * @see https://tailwindcss.com/docs/divide-color
       */
      "divide-color": [{
        divide: [a]
      }],
      /**
       * Outline Style
       * @see https://tailwindcss.com/docs/outline-style
       */
      "outline-style": [{
        outline: ["", ...ie()]
      }],
      /**
       * Outline Offset
       * @see https://tailwindcss.com/docs/outline-offset
       */
      "outline-offset": [{
        "outline-offset": [q, N]
      }],
      /**
       * Outline Width
       * @see https://tailwindcss.com/docs/outline-width
       */
      "outline-w": [{
        outline: [q, J]
      }],
      /**
       * Outline Color
       * @see https://tailwindcss.com/docs/outline-color
       */
      "outline-color": [{
        outline: [e]
      }],
      /**
       * Ring Width
       * @see https://tailwindcss.com/docs/ring-width
       */
      "ring-w": [{
        ring: R()
      }],
      /**
       * Ring Width Inset
       * @see https://tailwindcss.com/docs/ring-width
       */
      "ring-w-inset": ["ring-inset"],
      /**
       * Ring Color
       * @see https://tailwindcss.com/docs/ring-color
       */
      "ring-color": [{
        ring: [e]
      }],
      /**
       * Ring Opacity
       * @see https://tailwindcss.com/docs/ring-opacity
       */
      "ring-opacity": [{
        "ring-opacity": [x]
      }],
      /**
       * Ring Offset Width
       * @see https://tailwindcss.com/docs/ring-offset-width
       */
      "ring-offset-w": [{
        "ring-offset": [q, J]
      }],
      /**
       * Ring Offset Color
       * @see https://tailwindcss.com/docs/ring-offset-color
       */
      "ring-offset-color": [{
        "ring-offset": [e]
      }],
      // Effects
      /**
       * Box Shadow
       * @see https://tailwindcss.com/docs/box-shadow
       */
      shadow: [{
        shadow: ["", "inner", "none", Z, yr]
      }],
      /**
       * Box Shadow Color
       * @see https://tailwindcss.com/docs/box-shadow-color
       */
      "shadow-color": [{
        shadow: [re]
      }],
      /**
       * Opacity
       * @see https://tailwindcss.com/docs/opacity
       */
      opacity: [{
        opacity: [x]
      }],
      /**
       * Mix Blend Mode
       * @see https://tailwindcss.com/docs/mix-blend-mode
       */
      "mix-blend": [{
        "mix-blend": [...Ae(), "plus-lighter", "plus-darker"]
      }],
      /**
       * Background Blend Mode
       * @see https://tailwindcss.com/docs/background-blend-mode
       */
      "bg-blend": [{
        "bg-blend": Ae()
      }],
      // Filters
      /**
       * Filter
       * @deprecated since Tailwind CSS v3.0.0
       * @see https://tailwindcss.com/docs/filter
       */
      filter: [{
        filter: ["", "none"]
      }],
      /**
       * Blur
       * @see https://tailwindcss.com/docs/blur
       */
      blur: [{
        blur: [r]
      }],
      /**
       * Brightness
       * @see https://tailwindcss.com/docs/brightness
       */
      brightness: [{
        brightness: [n]
      }],
      /**
       * Contrast
       * @see https://tailwindcss.com/docs/contrast
       */
      contrast: [{
        contrast: [d]
      }],
      /**
       * Drop Shadow
       * @see https://tailwindcss.com/docs/drop-shadow
       */
      "drop-shadow": [{
        "drop-shadow": ["", "none", Z, N]
      }],
      /**
       * Grayscale
       * @see https://tailwindcss.com/docs/grayscale
       */
      grayscale: [{
        grayscale: [c]
      }],
      /**
       * Hue Rotate
       * @see https://tailwindcss.com/docs/hue-rotate
       */
      "hue-rotate": [{
        "hue-rotate": [b]
      }],
      /**
       * Invert
       * @see https://tailwindcss.com/docs/invert
       */
      invert: [{
        invert: [f]
      }],
      /**
       * Saturate
       * @see https://tailwindcss.com/docs/saturate
       */
      saturate: [{
        saturate: [C]
      }],
      /**
       * Sepia
       * @see https://tailwindcss.com/docs/sepia
       */
      sepia: [{
        sepia: [T]
      }],
      /**
       * Backdrop Filter
       * @deprecated since Tailwind CSS v3.0.0
       * @see https://tailwindcss.com/docs/backdrop-filter
       */
      "backdrop-filter": [{
        "backdrop-filter": ["", "none"]
      }],
      /**
       * Backdrop Blur
       * @see https://tailwindcss.com/docs/backdrop-blur
       */
      "backdrop-blur": [{
        "backdrop-blur": [r]
      }],
      /**
       * Backdrop Brightness
       * @see https://tailwindcss.com/docs/backdrop-brightness
       */
      "backdrop-brightness": [{
        "backdrop-brightness": [n]
      }],
      /**
       * Backdrop Contrast
       * @see https://tailwindcss.com/docs/backdrop-contrast
       */
      "backdrop-contrast": [{
        "backdrop-contrast": [d]
      }],
      /**
       * Backdrop Grayscale
       * @see https://tailwindcss.com/docs/backdrop-grayscale
       */
      "backdrop-grayscale": [{
        "backdrop-grayscale": [c]
      }],
      /**
       * Backdrop Hue Rotate
       * @see https://tailwindcss.com/docs/backdrop-hue-rotate
       */
      "backdrop-hue-rotate": [{
        "backdrop-hue-rotate": [b]
      }],
      /**
       * Backdrop Invert
       * @see https://tailwindcss.com/docs/backdrop-invert
       */
      "backdrop-invert": [{
        "backdrop-invert": [f]
      }],
      /**
       * Backdrop Opacity
       * @see https://tailwindcss.com/docs/backdrop-opacity
       */
      "backdrop-opacity": [{
        "backdrop-opacity": [x]
      }],
      /**
       * Backdrop Saturate
       * @see https://tailwindcss.com/docs/backdrop-saturate
       */
      "backdrop-saturate": [{
        "backdrop-saturate": [C]
      }],
      /**
       * Backdrop Sepia
       * @see https://tailwindcss.com/docs/backdrop-sepia
       */
      "backdrop-sepia": [{
        "backdrop-sepia": [T]
      }],
      // Tables
      /**
       * Border Collapse
       * @see https://tailwindcss.com/docs/border-collapse
       */
      "border-collapse": [{
        border: ["collapse", "separate"]
      }],
      /**
       * Border Spacing
       * @see https://tailwindcss.com/docs/border-spacing
       */
      "border-spacing": [{
        "border-spacing": [l]
      }],
      /**
       * Border Spacing X
       * @see https://tailwindcss.com/docs/border-spacing
       */
      "border-spacing-x": [{
        "border-spacing-x": [l]
      }],
      /**
       * Border Spacing Y
       * @see https://tailwindcss.com/docs/border-spacing
       */
      "border-spacing-y": [{
        "border-spacing-y": [l]
      }],
      /**
       * Table Layout
       * @see https://tailwindcss.com/docs/table-layout
       */
      "table-layout": [{
        table: ["auto", "fixed"]
      }],
      /**
       * Caption Side
       * @see https://tailwindcss.com/docs/caption-side
       */
      caption: [{
        caption: ["top", "bottom"]
      }],
      // Transitions and Animation
      /**
       * Tranisition Property
       * @see https://tailwindcss.com/docs/transition-property
       */
      transition: [{
        transition: ["none", "all", "", "colors", "opacity", "shadow", "transform", N]
      }],
      /**
       * Transition Duration
       * @see https://tailwindcss.com/docs/transition-duration
       */
      duration: [{
        duration: W()
      }],
      /**
       * Transition Timing Function
       * @see https://tailwindcss.com/docs/transition-timing-function
       */
      ease: [{
        ease: ["linear", "in", "out", "in-out", N]
      }],
      /**
       * Transition Delay
       * @see https://tailwindcss.com/docs/transition-delay
       */
      delay: [{
        delay: W()
      }],
      /**
       * Animation
       * @see https://tailwindcss.com/docs/animation
       */
      animate: [{
        animate: ["none", "spin", "ping", "pulse", "bounce", N]
      }],
      // Transforms
      /**
       * Transform
       * @see https://tailwindcss.com/docs/transform
       */
      transform: [{
        transform: ["", "gpu", "none"]
      }],
      /**
       * Scale
       * @see https://tailwindcss.com/docs/scale
       */
      scale: [{
        scale: [S]
      }],
      /**
       * Scale X
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-x": [{
        "scale-x": [S]
      }],
      /**
       * Scale Y
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-y": [{
        "scale-y": [S]
      }],
      /**
       * Rotate
       * @see https://tailwindcss.com/docs/rotate
       */
      rotate: [{
        rotate: [te, N]
      }],
      /**
       * Translate X
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-x": [{
        "translate-x": [V]
      }],
      /**
       * Translate Y
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-y": [{
        "translate-y": [V]
      }],
      /**
       * Skew X
       * @see https://tailwindcss.com/docs/skew
       */
      "skew-x": [{
        "skew-x": [I]
      }],
      /**
       * Skew Y
       * @see https://tailwindcss.com/docs/skew
       */
      "skew-y": [{
        "skew-y": [I]
      }],
      /**
       * Transform Origin
       * @see https://tailwindcss.com/docs/transform-origin
       */
      "transform-origin": [{
        origin: ["center", "top", "top-right", "right", "bottom-right", "bottom", "bottom-left", "left", "top-left", N]
      }],
      // Interactivity
      /**
       * Accent Color
       * @see https://tailwindcss.com/docs/accent-color
       */
      accent: [{
        accent: ["auto", e]
      }],
      /**
       * Appearance
       * @see https://tailwindcss.com/docs/appearance
       */
      appearance: [{
        appearance: ["none", "auto"]
      }],
      /**
       * Cursor
       * @see https://tailwindcss.com/docs/cursor
       */
      cursor: [{
        cursor: ["auto", "default", "pointer", "wait", "text", "move", "help", "not-allowed", "none", "context-menu", "progress", "cell", "crosshair", "vertical-text", "alias", "copy", "no-drop", "grab", "grabbing", "all-scroll", "col-resize", "row-resize", "n-resize", "e-resize", "s-resize", "w-resize", "ne-resize", "nw-resize", "se-resize", "sw-resize", "ew-resize", "ns-resize", "nesw-resize", "nwse-resize", "zoom-in", "zoom-out", N]
      }],
      /**
       * Caret Color
       * @see https://tailwindcss.com/docs/just-in-time-mode#caret-color-utilities
       */
      "caret-color": [{
        caret: [e]
      }],
      /**
       * Pointer Events
       * @see https://tailwindcss.com/docs/pointer-events
       */
      "pointer-events": [{
        "pointer-events": ["none", "auto"]
      }],
      /**
       * Resize
       * @see https://tailwindcss.com/docs/resize
       */
      resize: [{
        resize: ["none", "y", "x", ""]
      }],
      /**
       * Scroll Behavior
       * @see https://tailwindcss.com/docs/scroll-behavior
       */
      "scroll-behavior": [{
        scroll: ["auto", "smooth"]
      }],
      /**
       * Scroll Margin
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-m": [{
        "scroll-m": w()
      }],
      /**
       * Scroll Margin X
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mx": [{
        "scroll-mx": w()
      }],
      /**
       * Scroll Margin Y
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-my": [{
        "scroll-my": w()
      }],
      /**
       * Scroll Margin Start
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-ms": [{
        "scroll-ms": w()
      }],
      /**
       * Scroll Margin End
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-me": [{
        "scroll-me": w()
      }],
      /**
       * Scroll Margin Top
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mt": [{
        "scroll-mt": w()
      }],
      /**
       * Scroll Margin Right
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mr": [{
        "scroll-mr": w()
      }],
      /**
       * Scroll Margin Bottom
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mb": [{
        "scroll-mb": w()
      }],
      /**
       * Scroll Margin Left
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-ml": [{
        "scroll-ml": w()
      }],
      /**
       * Scroll Padding
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-p": [{
        "scroll-p": w()
      }],
      /**
       * Scroll Padding X
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-px": [{
        "scroll-px": w()
      }],
      /**
       * Scroll Padding Y
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-py": [{
        "scroll-py": w()
      }],
      /**
       * Scroll Padding Start
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-ps": [{
        "scroll-ps": w()
      }],
      /**
       * Scroll Padding End
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pe": [{
        "scroll-pe": w()
      }],
      /**
       * Scroll Padding Top
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pt": [{
        "scroll-pt": w()
      }],
      /**
       * Scroll Padding Right
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pr": [{
        "scroll-pr": w()
      }],
      /**
       * Scroll Padding Bottom
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pb": [{
        "scroll-pb": w()
      }],
      /**
       * Scroll Padding Left
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pl": [{
        "scroll-pl": w()
      }],
      /**
       * Scroll Snap Align
       * @see https://tailwindcss.com/docs/scroll-snap-align
       */
      "snap-align": [{
        snap: ["start", "end", "center", "align-none"]
      }],
      /**
       * Scroll Snap Stop
       * @see https://tailwindcss.com/docs/scroll-snap-stop
       */
      "snap-stop": [{
        snap: ["normal", "always"]
      }],
      /**
       * Scroll Snap Type
       * @see https://tailwindcss.com/docs/scroll-snap-type
       */
      "snap-type": [{
        snap: ["none", "x", "y", "both"]
      }],
      /**
       * Scroll Snap Type Strictness
       * @see https://tailwindcss.com/docs/scroll-snap-type
       */
      "snap-strictness": [{
        snap: ["mandatory", "proximity"]
      }],
      /**
       * Touch Action
       * @see https://tailwindcss.com/docs/touch-action
       */
      touch: [{
        touch: ["auto", "none", "manipulation"]
      }],
      /**
       * Touch Action X
       * @see https://tailwindcss.com/docs/touch-action
       */
      "touch-x": [{
        "touch-pan": ["x", "left", "right"]
      }],
      /**
       * Touch Action Y
       * @see https://tailwindcss.com/docs/touch-action
       */
      "touch-y": [{
        "touch-pan": ["y", "up", "down"]
      }],
      /**
       * Touch Action Pinch Zoom
       * @see https://tailwindcss.com/docs/touch-action
       */
      "touch-pz": ["touch-pinch-zoom"],
      /**
       * User Select
       * @see https://tailwindcss.com/docs/user-select
       */
      select: [{
        select: ["none", "text", "all", "auto"]
      }],
      /**
       * Will Change
       * @see https://tailwindcss.com/docs/will-change
       */
      "will-change": [{
        "will-change": ["auto", "scroll", "contents", "transform", N]
      }],
      // SVG
      /**
       * Fill
       * @see https://tailwindcss.com/docs/fill
       */
      fill: [{
        fill: [e, "none"]
      }],
      /**
       * Stroke Width
       * @see https://tailwindcss.com/docs/stroke-width
       */
      "stroke-w": [{
        stroke: [q, J, ye]
      }],
      /**
       * Stroke
       * @see https://tailwindcss.com/docs/stroke
       */
      stroke: [{
        stroke: [e, "none"]
      }],
      // Accessibility
      /**
       * Screen Readers
       * @see https://tailwindcss.com/docs/screen-readers
       */
      sr: ["sr-only", "not-sr-only"],
      /**
       * Forced Color Adjust
       * @see https://tailwindcss.com/docs/forced-color-adjust
       */
      "forced-color-adjust": [{
        "forced-color-adjust": ["auto", "none"]
      }]
    },
    conflictingClassGroups: {
      overflow: ["overflow-x", "overflow-y"],
      overscroll: ["overscroll-x", "overscroll-y"],
      inset: ["inset-x", "inset-y", "start", "end", "top", "right", "bottom", "left"],
      "inset-x": ["right", "left"],
      "inset-y": ["top", "bottom"],
      flex: ["basis", "grow", "shrink"],
      gap: ["gap-x", "gap-y"],
      p: ["px", "py", "ps", "pe", "pt", "pr", "pb", "pl"],
      px: ["pr", "pl"],
      py: ["pt", "pb"],
      m: ["mx", "my", "ms", "me", "mt", "mr", "mb", "ml"],
      mx: ["mr", "ml"],
      my: ["mt", "mb"],
      size: ["w", "h"],
      "font-size": ["leading"],
      "fvn-normal": ["fvn-ordinal", "fvn-slashed-zero", "fvn-figure", "fvn-spacing", "fvn-fraction"],
      "fvn-ordinal": ["fvn-normal"],
      "fvn-slashed-zero": ["fvn-normal"],
      "fvn-figure": ["fvn-normal"],
      "fvn-spacing": ["fvn-normal"],
      "fvn-fraction": ["fvn-normal"],
      "line-clamp": ["display", "overflow"],
      rounded: ["rounded-s", "rounded-e", "rounded-t", "rounded-r", "rounded-b", "rounded-l", "rounded-ss", "rounded-se", "rounded-ee", "rounded-es", "rounded-tl", "rounded-tr", "rounded-br", "rounded-bl"],
      "rounded-s": ["rounded-ss", "rounded-es"],
      "rounded-e": ["rounded-se", "rounded-ee"],
      "rounded-t": ["rounded-tl", "rounded-tr"],
      "rounded-r": ["rounded-tr", "rounded-br"],
      "rounded-b": ["rounded-br", "rounded-bl"],
      "rounded-l": ["rounded-tl", "rounded-bl"],
      "border-spacing": ["border-spacing-x", "border-spacing-y"],
      "border-w": ["border-w-s", "border-w-e", "border-w-t", "border-w-r", "border-w-b", "border-w-l"],
      "border-w-x": ["border-w-r", "border-w-l"],
      "border-w-y": ["border-w-t", "border-w-b"],
      "border-color": ["border-color-s", "border-color-e", "border-color-t", "border-color-r", "border-color-b", "border-color-l"],
      "border-color-x": ["border-color-r", "border-color-l"],
      "border-color-y": ["border-color-t", "border-color-b"],
      "scroll-m": ["scroll-mx", "scroll-my", "scroll-ms", "scroll-me", "scroll-mt", "scroll-mr", "scroll-mb", "scroll-ml"],
      "scroll-mx": ["scroll-mr", "scroll-ml"],
      "scroll-my": ["scroll-mt", "scroll-mb"],
      "scroll-p": ["scroll-px", "scroll-py", "scroll-ps", "scroll-pe", "scroll-pt", "scroll-pr", "scroll-pb", "scroll-pl"],
      "scroll-px": ["scroll-pr", "scroll-pl"],
      "scroll-py": ["scroll-pt", "scroll-pb"],
      touch: ["touch-x", "touch-y", "touch-pz"],
      "touch-x": ["touch"],
      "touch-y": ["touch"],
      "touch-pz": ["touch"]
    },
    conflictingClassGroupModifiers: {
      "font-size": ["leading"]
    }
  };
}, y = /* @__PURE__ */ sr(kr), us = ({
  header: e,
  bottomNav: t,
  children: r,
  className: n = "",
  mainClassName: a
}) => /* @__PURE__ */ u("div", { className: `min-h-screen bg-background text-foreground flex flex-col justify-between w-full selection:bg-accent selection:text-accent-fg ${n}`, children: [
  e,
  /* @__PURE__ */ s("main", { className: y("max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-5 pb-24 lg:pb-8 flex-1", a), children: r }),
  t
] });
/**
 * @license lucide-react v0.454.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Cr = (e) => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), Nt = (...e) => e.filter((t, r, n) => !!t && t.trim() !== "" && n.indexOf(t) === r).join(" ").trim();
/**
 * @license lucide-react v0.454.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var Sr = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round"
};
/**
 * @license lucide-react v0.454.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Er = ht(
  ({
    color: e = "currentColor",
    size: t = 24,
    strokeWidth: r = 2,
    absoluteStrokeWidth: n,
    className: a = "",
    children: o,
    iconNode: l,
    ...i
  }, d) => we(
    "svg",
    {
      ref: d,
      ...Sr,
      width: t,
      height: t,
      stroke: e,
      strokeWidth: n ? Number(r) * 24 / Number(t) : r,
      className: Nt("lucide", a),
      ...i
    },
    [
      ...l.map(([c, b]) => we(c, b)),
      ...Array.isArray(o) ? o : [o]
    ]
  )
);
/**
 * @license lucide-react v0.454.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const A = (e, t) => {
  const r = ht(
    ({ className: n, ...a }, o) => we(Er, {
      ref: o,
      iconNode: t,
      className: Nt(`lucide-${Cr(e)}`, n),
      ...a
    })
  );
  return r.displayName = `${e}`, r;
};
/**
 * @license lucide-react v0.454.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Tr = A("ArrowRightLeft", [
  ["path", { d: "m16 3 4 4-4 4", key: "1x1c3m" }],
  ["path", { d: "M20 7H4", key: "zbl0bi" }],
  ["path", { d: "m8 21-4-4 4-4", key: "h9nckh" }],
  ["path", { d: "M4 17h16", key: "g4d7ey" }]
]);
/**
 * @license lucide-react v0.454.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Rr = A("ArrowUpRight", [
  ["path", { d: "M7 7h10v10", key: "1tivn9" }],
  ["path", { d: "M7 17 17 7", key: "1vkiza" }]
]);
/**
 * @license lucide-react v0.454.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ar = A("Calendar", [
  ["path", { d: "M8 2v4", key: "1cmpym" }],
  ["path", { d: "M16 2v4", key: "4m81vk" }],
  ["rect", { width: "18", height: "18", x: "3", y: "4", rx: "2", key: "1hopcy" }],
  ["path", { d: "M3 10h18", key: "8toen8" }]
]);
/**
 * @license lucide-react v0.454.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const kt = A("Check", [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]);
/**
 * @license lucide-react v0.454.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ct = A("ChevronDown", [
  ["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]
]);
/**
 * @license lucide-react v0.454.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Mr = A("ChevronLeft", [
  ["path", { d: "m15 18-6-6 6-6", key: "1wnfg3" }]
]);
/**
 * @license lucide-react v0.454.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ce = A("ChevronRight", [
  ["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]
]);
/**
 * @license lucide-react v0.454.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Lr = A("CircleCheck", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
]);
/**
 * @license lucide-react v0.454.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const St = A("Copy", [
  ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
  ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
]);
/**
 * @license lucide-react v0.454.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const $r = A("Delete", [
  [
    "path",
    {
      d: "M10 5a2 2 0 0 0-1.344.519l-6.328 5.74a1 1 0 0 0 0 1.481l6.328 5.741A2 2 0 0 0 10 19h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2z",
      key: "1yo7s0"
    }
  ],
  ["path", { d: "m12 9 6 6", key: "anjzzh" }],
  ["path", { d: "m18 9-6 6", key: "1fp51s" }]
]);
/**
 * @license lucide-react v0.454.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Pr = A("FileText", [
  ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z", key: "1rqfz7" }],
  ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
  ["path", { d: "M10 9H8", key: "b1mrlr" }],
  ["path", { d: "M16 13H8", key: "t4e002" }],
  ["path", { d: "M16 17H8", key: "z1uh3a" }]
]);
/**
 * @license lucide-react v0.454.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Se = A("LoaderCircle", [
  ["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]
]);
/**
 * @license lucide-react v0.454.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Br = A("Minus", [["path", { d: "M5 12h14", key: "1ays0h" }]]);
/**
 * @license lucide-react v0.454.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ir = A("Pause", [
  ["rect", { x: "14", y: "4", width: "4", height: "16", rx: "1", key: "zuxfzm" }],
  ["rect", { x: "6", y: "4", width: "4", height: "16", rx: "1", key: "1okwgv" }]
]);
/**
 * @license lucide-react v0.454.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const _r = A("PenLine", [
  ["path", { d: "M12 20h9", key: "t2du7b" }],
  [
    "path",
    {
      d: "M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.855.506l-2.872.838a.5.5 0 0 1-.62-.62l.838-2.872a2 2 0 0 1 .506-.854z",
      key: "1ykcvy"
    }
  ]
]);
/**
 * @license lucide-react v0.454.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const zr = A("Play", [
  ["polygon", { points: "6 3 20 12 6 21 6 3", key: "1oa8hb" }]
]);
/**
 * @license lucide-react v0.454.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Dr = A("Plus", [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "M12 5v14", key: "s699le" }]
]);
/**
 * @license lucide-react v0.454.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const jr = A("RefreshCw", [
  ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
  ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
  ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
  ["path", { d: "M8 16H3v5", key: "1cv678" }]
]);
/**
 * @license lucide-react v0.454.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Or = A("Save", [
  [
    "path",
    {
      d: "M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",
      key: "1c8476"
    }
  ],
  ["path", { d: "M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7", key: "1ydtos" }],
  ["path", { d: "M7 3v4a1 1 0 0 0 1 1h7", key: "t51u73" }]
]);
/**
 * @license lucide-react v0.454.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Et = A("Search", [
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
  ["path", { d: "m21 21-4.3-4.3", key: "1qie3q" }]
]);
/**
 * @license lucide-react v0.454.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Fr = A("Smartphone", [
  ["rect", { width: "14", height: "20", x: "5", y: "2", rx: "2", ry: "2", key: "1yt0o3" }],
  ["path", { d: "M12 18h.01", key: "mhygvu" }]
]);
/**
 * @license lucide-react v0.454.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Vr = A("Sparkles", [
  [
    "path",
    {
      d: "M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",
      key: "4pj2yx"
    }
  ],
  ["path", { d: "M20 3v4", key: "1olli1" }],
  ["path", { d: "M22 5h-4", key: "1gvqau" }],
  ["path", { d: "M4 17v2", key: "vumght" }],
  ["path", { d: "M5 18H3", key: "zchphs" }]
]);
/**
 * @license lucide-react v0.454.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Tt = A("Target", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["circle", { cx: "12", cy: "12", r: "6", key: "1vlfrh" }],
  ["circle", { cx: "12", cy: "12", r: "2", key: "1c9p78" }]
]);
/**
 * @license lucide-react v0.454.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Rt = A("Timer", [
  ["line", { x1: "10", x2: "14", y1: "2", y2: "2", key: "14vaq8" }],
  ["line", { x1: "12", x2: "15", y1: "14", y2: "11", key: "17fdiu" }],
  ["circle", { cx: "12", cy: "14", r: "8", key: "1e1u0o" }]
]);
/**
 * @license lucide-react v0.454.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Hr = A("TrendingDown", [
  ["polyline", { points: "22 17 13.5 8.5 8.5 13.5 2 7", key: "1r2t7k" }],
  ["polyline", { points: "16 17 22 17 22 11", key: "11uiuu" }]
]);
/**
 * @license lucide-react v0.454.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ur = A("TrendingUp", [
  ["polyline", { points: "22 7 13.5 15.5 8.5 10.5 2 17", key: "126l90" }],
  ["polyline", { points: "16 7 22 7 22 13", key: "kwv8wd" }]
]);
/**
 * @license lucide-react v0.454.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ee = A("TriangleAlert", [
  [
    "path",
    {
      d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
      key: "wmoenq"
    }
  ],
  ["path", { d: "M12 9v4", key: "juzpu7" }],
  ["path", { d: "M12 17h.01", key: "p32p05" }]
]);
/**
 * @license lucide-react v0.454.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const se = A("X", [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
]);
function Gr(e, t) {
  return t.some((r) => e.startsWith(r));
}
function At(e, t) {
  if (t) {
    t(e);
    return;
  }
  console.error("[yggdrasil-ui] Service worker unregister failed:", e);
}
async function oe(e = {}) {
  if (typeof window > "u" || !("caches" in window) || !window.caches || typeof window.caches.keys != "function" || typeof window.caches.delete != "function")
    return 0;
  const t = (e.preservePrefixes ?? []).filter(
    (r) => r.length > 0
  );
  try {
    const r = await window.caches.keys(), n = t.length > 0 ? r.filter((o) => !Gr(o, t)) : r;
    return (await Promise.allSettled(
      n.map((o) => window.caches.delete(o))
    )).filter(
      (o) => o.status === "fulfilled" && o.value === !0
    ).length;
  } catch {
    return 0;
  }
}
async function Wr(e) {
  if (typeof navigator > "u" || !("serviceWorker" in navigator) || !navigator.serviceWorker || typeof navigator.serviceWorker.getRegistrations != "function")
    return 0;
  const t = await navigator.serviceWorker.getRegistrations(), r = await Promise.allSettled(
    t.map(
      (a) => typeof (a == null ? void 0 : a.unregister) == "function" ? a.unregister() : Promise.resolve(!1)
    )
  );
  let n = 0;
  for (const a of r)
    a.status === "rejected" ? At(a.reason, e) : a.value === !0 && (n += 1);
  return n;
}
async function Mt(e = {}) {
  const { clearCaches: t = !0, preservePrefixes: r, onError: n } = e;
  let a = 0;
  try {
    a = await Wr(n);
  } catch (o) {
    At(o, n), a = 0;
  }
  return t !== !1 && await oe({ preservePrefixes: r }), a;
}
async function qr() {
  var e;
  await Mt(), await oe(), typeof window < "u" && typeof ((e = window.location) == null ? void 0 : e.reload) == "function" && window.location.reload();
}
const Kr = ({
  brandInitial: e,
  brandIcon: t,
  brandBg: r,
  title: n,
  subtitle: a
}) => /* @__PURE__ */ u("div", { className: "flex items-center space-x-3", children: [
  (e || t) && /* @__PURE__ */ s("div", { className: `w-8 h-8 rounded-ui-control ${r} flex items-center justify-center font-black text-sm shadow-md`, children: t || e }),
  /* @__PURE__ */ u("div", { children: [
    /* @__PURE__ */ s("h1", { className: "text-sm font-bold font-display text-foreground tracking-wide uppercase leading-tight", children: n }),
    a && /* @__PURE__ */ s("p", { className: "text-[10px] text-muted font-medium tracking-wider uppercase", children: a })
  ] })
] }), Jr = ({
  tabs: e,
  activeTab: t,
  tabActiveStyle: r,
  onChangeTab: n
}) => /* @__PURE__ */ s("nav", { className: "hidden lg:flex items-center space-x-1 bg-background/80 p-1 rounded-ui-control border border-border/80", children: e.map((a) => {
  const o = t === a.id;
  return /* @__PURE__ */ u(
    "button",
    {
      onClick: () => n == null ? void 0 : n(a.id),
      className: `px-3.5 py-1.5 rounded-ui-control text-xs font-semibold flex items-center space-x-1.5 transition-all ${o ? r : "text-muted hover:text-foreground"}`,
      children: [
        a.icon,
        /* @__PURE__ */ s("span", { children: a.label })
      ]
    },
    a.id
  );
}) }), Zr = ({ onRefresh: e, isRefreshing: t, spinnerColor: r }) => /* @__PURE__ */ s(
  "button",
  {
    onClick: () => {
      oe(), e();
    },
    className: "p-2 rounded-ui-control bg-background/80 hover:bg-background border border-border text-muted hover:text-foreground active:scale-95 transition-all",
    title: "Refresh data",
    "aria-label": "Refresh data",
    "data-testid": "refresh-button",
    children: /* @__PURE__ */ s(jr, { className: `w-3.5 h-3.5 ${t ? `animate-spin ${r}` : ""}` })
  }
), ms = (e) => {
  const { variant: t = "blue", tabs: r, activeTab: n, activeTabClass: a, onChangeTab: o, onRefresh: l } = e, { isRefreshing: i = !1, actions: d, className: c = "" } = e, b = e.brandColor || Le[t] || Le.blue, f = a || $e[t] || $e.blue, h = j[t] || j.blue;
  return /* @__PURE__ */ s(
    "header",
    {
      className: y(
        "border-b border-border/60 bg-[var(--ui-header-bg)] backdrop-blur-md sticky top-0 z-40 w-full pt-safe",
        c
      ),
      style: {
        paddingTop: "env(safe-area-inset-top, 0px)",
        paddingLeft: "env(safe-area-inset-left, 0px)",
        paddingRight: "env(safe-area-inset-right, 0px)"
      },
      children: /* @__PURE__ */ u("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between", children: [
        /* @__PURE__ */ s(
          Kr,
          {
            brandInitial: e.brandInitial,
            brandIcon: e.brandIcon,
            brandBg: b,
            title: e.title,
            subtitle: e.subtitle
          }
        ),
        r && r.length > 0 && /* @__PURE__ */ s(
          Jr,
          {
            tabs: r,
            activeTab: n,
            tabActiveStyle: f,
            onChangeTab: o
          }
        ),
        /* @__PURE__ */ u("div", { className: "flex items-center space-x-2", children: [
          d,
          l && /* @__PURE__ */ s(
            Zr,
            {
              onRefresh: l,
              isRefreshing: i,
              spinnerColor: h
            }
          )
        ] })
      ] })
    }
  );
}, bs = ({
  tabs: e,
  activeTab: t,
  onChangeTab: r,
  variant: n = "blue",
  activeTabClass: a,
  hideOnDesktop: o = !1,
  className: l = ""
}) => {
  const i = o ? "block lg:hidden" : "block", d = a || Pe[n] || Pe.blue;
  return /* @__PURE__ */ s(
    "nav",
    {
      className: y(
        i,
        "fixed bottom-0 left-0 right-0 z-40 bg-[var(--ui-header-bg)] backdrop-blur-md border-t border-border shadow-2xl pb-safe transform-gpu will-change-transform",
        l
      ),
      style: {
        paddingBottom: "max(0.5rem, env(safe-area-inset-bottom, 0px))",
        paddingLeft: "env(safe-area-inset-left, 0px)",
        paddingRight: "env(safe-area-inset-right, 0px)",
        WebkitTransform: "translate3d(0, 0, 0)",
        transform: "translate3d(0, 0, 0)",
        WebkitBackfaceVisibility: "hidden",
        backfaceVisibility: "hidden"
      },
      "aria-label": "Main Mobile Navigation",
      children: /* @__PURE__ */ s(
        "div",
        {
          className: "max-w-lg mx-auto grid gap-1 p-2",
          style: { gridTemplateColumns: `repeat(${e.length}, minmax(0, 1fr))` },
          children: e.map((c) => {
            const b = t === c.id;
            return /* @__PURE__ */ u(
              "button",
              {
                onClick: () => r(c.id),
                className: `bottom-nav-item py-2 px-1.5 sm:px-3 rounded-ui-control flex flex-col items-center space-y-1 transition-all ${b ? d : "text-muted hover:text-foreground"}`,
                "aria-label": c.ariaLabel || c.label,
                children: [
                  /* @__PURE__ */ u("div", { className: "relative flex items-center justify-center", children: [
                    c.icon,
                    c.badgeDot && /* @__PURE__ */ s(
                      "span",
                      {
                        className: "active-workout-dot absolute -top-1 -right-1 w-2 h-2 rounded-full bg-emerald-400 animate-pulse",
                        title: "Workout in progress"
                      }
                    )
                  ] }),
                  /* @__PURE__ */ s("span", { className: "text-[10px] truncate max-w-full tracking-tight", children: c.label })
                ]
              },
              c.id
            );
          })
        }
      )
    }
  );
}, je = {
  info: "bg-blue-500/12 border-blue-500/30 text-blue-200",
  success: "bg-emerald-500/12 border-emerald-500/30 text-emerald-200",
  warning: "bg-amber-500/12 border-amber-500/30 text-amber-200",
  error: "bg-rose-500/12 border-rose-500/30 text-rose-200"
}, Oe = {
  info: "text-slate-100",
  success: "text-emerald-300",
  warning: "text-amber-300",
  error: "text-rose-300"
}, Lt = ({
  variant: e = "info",
  title: t,
  children: r,
  icon: n,
  action: a,
  role: o = "alert",
  className: l = "",
  ...i
}) => {
  const d = je[e] || je.info, c = Oe[e] || Oe.info;
  return /* @__PURE__ */ u(
    "div",
    {
      role: o,
      className: y(
        "rounded-xl border px-3.5 py-2.5 text-xs flex items-start justify-between gap-3",
        d,
        l
      ),
      ...i,
      children: [
        /* @__PURE__ */ u("div", { className: "flex items-start gap-2.5 flex-1 min-w-0", children: [
          n && /* @__PURE__ */ s("span", { className: "text-sm leading-snug shrink-0 mt-0.5", children: n }),
          /* @__PURE__ */ u("div", { className: "flex-1 min-w-0 leading-relaxed", children: [
            t && /* @__PURE__ */ s("div", { className: `font-semibold mb-0.5 ${c}`, children: t }),
            r && /* @__PURE__ */ s("div", { className: "opacity-95", children: r })
          ] })
        ] }),
        a && /* @__PURE__ */ s("div", { className: "shrink-0 self-center", children: a })
      ]
    }
  );
}, Yr = {
  primary: "bg-accent hover:opacity-90 active:opacity-95 text-accent-fg font-bold shadow-lg border border-transparent",
  brand: "bg-accent hover:opacity-90 active:opacity-95 text-accent-fg font-bold shadow-lg border border-transparent",
  amber: "bg-amber-500 hover:bg-amber-400 active:bg-amber-500 text-slate-950 font-bold shadow-md shadow-amber-500/10 border border-transparent",
  blue: "bg-blue-600 hover:bg-blue-500 active:bg-blue-600 text-white font-bold shadow-md shadow-blue-500/20 border border-transparent",
  emerald: "bg-emerald-500 hover:bg-emerald-400 active:bg-emerald-500 text-slate-950 font-bold shadow-md shadow-emerald-500/10 border border-transparent",
  rose: "bg-rose-600 hover:bg-rose-500 active:bg-rose-600 text-white font-bold shadow-md shadow-rose-600/15 border border-transparent",
  secondary: "bg-card hover:bg-slate-800 active:bg-card text-slate-200 hover:text-white border border-border font-semibold shadow-sm",
  outline: "bg-transparent hover:bg-slate-800/60 active:bg-slate-800/30 text-slate-300 hover:text-white border border-border font-semibold",
  ghost: "bg-transparent hover:bg-slate-800/40 active:bg-slate-800/20 text-slate-400 hover:text-slate-200 border border-transparent font-medium",
  danger: "bg-rose-950/40 hover:bg-rose-900/60 active:bg-rose-950/80 border border-rose-500/40 text-rose-200 font-semibold shadow-sm"
}, Xr = {
  xs: "px-2.5 py-1 text-xs rounded-ui-control gap-1.5",
  sm: "px-3 py-1.5 text-xs rounded-ui-control gap-1.5",
  md: "px-4 py-2.5 text-xs sm:text-sm rounded-ui-control gap-2",
  lg: "px-5 py-3.5 text-sm sm:text-base rounded-ui-control gap-2"
}, L = ae.forwardRef(
  ({
    children: e,
    variant: t = "secondary",
    size: r = "sm",
    icon: n,
    iconPosition: a = "left",
    loading: o = !1,
    loadingText: l,
    fullWidth: i = !1,
    disabled: d = !1,
    className: c = "",
    type: b = "button",
    ...f
  }, h) => {
    const p = d || o, m = o && l ? l : e, g = m != null && m !== !1 && m !== "";
    return /* @__PURE__ */ u(
      "button",
      {
        ref: h,
        type: b,
        disabled: p,
        className: y(
          "inline-flex items-center justify-center transition-all duration-150 active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none disabled:active:scale-100 select-none",
          Yr[t],
          Xr[r],
          i && "w-full",
          c
        ),
        ...f,
        children: [
          o ? /* @__PURE__ */ s(Se, { className: "w-3.5 h-3.5 animate-spin shrink-0" }) : n && a === "left" ? /* @__PURE__ */ s("span", { className: "shrink-0", children: n }) : null,
          g && /* @__PURE__ */ s("span", { children: m }),
          !o && n && a === "right" ? /* @__PURE__ */ s("span", { className: "shrink-0", children: n }) : null
        ]
      }
    );
  }
);
L.displayName = "Button";
const Fe = {
  amber: "bg-amber-500 text-slate-950 font-semibold border border-amber-400",
  blue: "bg-blue-500/25 text-blue-300 font-semibold border border-blue-500",
  emerald: "bg-emerald-500 text-slate-950 font-semibold border border-emerald-400",
  purple: "bg-purple-500/25 text-purple-300 font-semibold border border-purple-500",
  slate: "bg-slate-200 text-slate-950 font-semibold border border-slate-300",
  rose: "bg-rose-500/20 text-rose-400 font-semibold border border-rose-500",
  brand: "bg-accent text-accent-fg font-semibold border border-accent"
}, fs = ({
  options: e,
  selected: t,
  selectedValues: r = [],
  onChange: n,
  onChangeValues: a,
  multiSelect: o = !1,
  equalWidth: l = !1,
  variant: i = "amber",
  size: d = "sm",
  className: c = "",
  ...b
}) => {
  const f = Fe[i] || Fe.amber, h = d === "sm" ? "px-3 py-1.5 text-xs" : "px-4 py-2 text-sm", p = (m) => {
    if (o) {
      const g = r.includes(m) ? r.filter((v) => v !== m) : [...r, m];
      a && a(g), n && n(m);
    } else n && n(m);
  };
  return /* @__PURE__ */ s(
    "div",
    {
      className: y("flex", l ? "w-full gap-2" : "flex-wrap gap-1.5", c),
      ...b,
      children: e.map((m) => {
        const g = typeof m == "string" ? m : m.value, v = typeof m == "string" ? m : m.label, x = o ? r.includes(g) : t === g;
        return /* @__PURE__ */ s(
          "button",
          {
            type: "button",
            onClick: () => p(g),
            className: `${h} ${l ? "flex-1 text-center" : ""} rounded-lg font-medium transition-all duration-150 active:scale-95 ${x ? f : "bg-background text-slate-400 hover:text-slate-200 border border-border"}`,
            children: v
          },
          g
        );
      })
    }
  );
}, Ve = {
  dashed: "border-2 border-dashed border-border/80 bg-background/40",
  glass: "glass-panel bg-card/60 backdrop-blur-md border border-border/80"
}, ps = ({
  title: e,
  description: t,
  icon: r,
  action: n,
  variant: a = "dashed",
  className: o = "",
  ...l
}) => {
  const i = Ve[a] || Ve.dashed;
  return /* @__PURE__ */ u(
    "div",
    {
      className: y(
        "rounded-2xl p-6 text-center flex flex-col items-center justify-center space-y-2",
        i,
        o
      ),
      ...l,
      children: [
        r && /* @__PURE__ */ s("div", { className: "text-slate-400 mb-1 flex items-center justify-center", children: r }),
        /* @__PURE__ */ s("div", { className: "text-sm font-semibold text-slate-200", children: e }),
        t && /* @__PURE__ */ s("div", { className: "text-xs text-slate-400 max-w-md leading-relaxed", children: t }),
        n && /* @__PURE__ */ s("div", { className: "pt-2", children: n })
      ]
    }
  );
}, Qr = ({
  file: e,
  title: t,
  description: r,
  highlightClass: n,
  onClearFile: a
}) => /* @__PURE__ */ u(de, { children: [
  /* @__PURE__ */ s(Pr, { className: "w-8 h-8 text-slate-400 mx-auto" }),
  /* @__PURE__ */ s("div", { className: "text-xs text-slate-300 font-medium", children: e ? /* @__PURE__ */ u("div", { className: "inline-flex items-center space-x-2 bg-card px-3 py-1 rounded-lg border border-border", children: [
    /* @__PURE__ */ s("span", { className: `${n} font-semibold truncate max-w-[240px]`, children: e.name }),
    /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        onClick: (o) => {
          o.preventDefault(), o.stopPropagation(), a();
        },
        className: "text-slate-400 hover:text-slate-200 p-0.5 rounded",
        children: /* @__PURE__ */ s(se, { className: "w-3.5 h-3.5" })
      }
    )
  ] }) : /* @__PURE__ */ u(de, { children: [
    /* @__PURE__ */ s("span", { children: t.split("browse")[0] }),
    /* @__PURE__ */ s("span", { className: `${n} underline`, children: "browse" }),
    /* @__PURE__ */ s("span", { children: t.split("browse")[1] || "" })
  ] }) }),
  /* @__PURE__ */ s("p", { className: "text-[10px] text-slate-500", children: r })
] }), hs = ({
  file: e,
  onFileChange: t,
  acceptedFormats: r = ".pdf,.csv",
  title: n = "Drop your file here, or browse",
  description: a = "Supports official PDF and CSV documents",
  variant: o = "amber",
  className: l = "",
  children: i,
  ...d
}) => {
  const [c, b] = E(!1), f = ae.useId(), h = (x) => {
    x.preventDefault(), x.stopPropagation(), x.type === "dragenter" || x.type === "dragover" ? b(!0) : x.type === "dragleave" && b(!1);
  }, p = (x) => {
    x.preventDefault(), x.stopPropagation(), b(!1), x.dataTransfer.files && x.dataTransfer.files[0] && t(x.dataTransfer.files[0]);
  }, m = (x) => {
    x.target.files && x.target.files[0] && t(x.target.files[0]);
  }, g = Ie[o] || Ie.amber, v = j[o] || j.amber;
  return /* @__PURE__ */ u(
    "div",
    {
      ...d,
      onDragEnter: h,
      onDragOver: h,
      onDragLeave: h,
      onDrop: p,
      className: y(
        "border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-all",
        c ? g : "border-border hover:border-slate-600 bg-background/50",
        l
      ),
      children: [
        /* @__PURE__ */ s(
          "input",
          {
            type: "file",
            accept: r,
            id: f,
            onChange: m,
            className: "hidden"
          }
        ),
        /* @__PURE__ */ s("label", { htmlFor: f, className: "cursor-pointer space-y-2 block", children: /* @__PURE__ */ s(
          Qr,
          {
            file: e,
            title: n,
            description: a,
            highlightClass: v,
            onClearFile: () => t(null)
          }
        ) }),
        i && /* @__PURE__ */ s("div", { className: "mt-4", children: i })
      ]
    }
  );
}, en = {
  amber: "bg-amber-500/20 text-amber-300 border-amber-500/40 font-semibold",
  blue: "bg-blue-500/20 text-blue-300 border-blue-500/40 font-semibold",
  emerald: "bg-emerald-500/20 text-emerald-300 border-emerald-500/40 font-semibold",
  purple: "bg-purple-500/20 text-purple-300 border-purple-500/40 font-semibold",
  slate: "bg-slate-700/50 text-slate-100 border-slate-500 font-semibold",
  brand: "bg-accent/15 text-accent border-accent/40 font-semibold"
}, tn = {
  amber: "bg-amber-500 text-slate-950 border-amber-400 font-bold",
  blue: "bg-blue-600 text-white border-blue-500 font-bold",
  emerald: "bg-emerald-500 text-slate-950 border-emerald-400 font-bold",
  purple: "bg-purple-600 text-white border-purple-500 font-bold",
  slate: "bg-slate-200 text-slate-950 border-slate-300 font-bold",
  brand: "bg-accent text-accent-fg border-accent font-bold"
}, He = {
  amber: "bg-amber-500/10 text-amber-200 border-amber-500/25 hover:border-amber-500/40",
  blue: "bg-blue-500/10 text-blue-200 border-blue-500/25 hover:border-blue-500/40",
  emerald: "bg-emerald-500/10 text-emerald-200 border-emerald-500/25 hover:border-emerald-500/40",
  purple: "bg-purple-500/10 text-purple-200 border-purple-500/25 hover:border-purple-500/40",
  slate: "bg-slate-700/30 text-slate-200 border-slate-600/50 hover:border-slate-500",
  brand: "bg-accent/10 text-accent border-accent/25 hover:border-accent/40"
}, Ue = {
  xs: "min-h-[36px] px-2.5 py-1 text-[11px] rounded-lg gap-1.5",
  sm: "min-h-[44px] px-3 py-1.5 text-xs rounded-lg gap-1.5"
}, rn = "bg-card/50 text-slate-300 border-border hover:text-slate-100 hover:border-slate-600";
function nn(e, t, r, n) {
  if (e) {
    const a = n === "solid" ? tn : en;
    return a[r] || a.amber;
  }
  return t ? He[r] || He.amber : rn;
}
const gs = ({
  options: e,
  selectedId: t,
  onSelect: r,
  toggleDeselectId: n,
  variant: a = "amber",
  tone: o = "soft",
  size: l = "sm",
  scrollable: i = !1,
  prefix: d,
  className: c = "",
  ...b
}) => {
  const f = i ? "flex items-center gap-1.5 overflow-x-auto py-1 scrollbar-none" : "flex flex-wrap items-center gap-1.5", h = Ue[l] || Ue.sm, p = (m, g) => {
    if (g && n !== void 0) {
      r(n);
      return;
    }
    r(m);
  };
  return /* @__PURE__ */ u("div", { className: y(f, c), ...b, children: [
    !!d && /* @__PURE__ */ s("span", { className: "shrink-0", children: d }),
    e.map((m) => {
      const g = t === m.id, v = nn(g, m.highlight, a, o);
      return /* @__PURE__ */ u(
        "button",
        {
          type: "button",
          "aria-pressed": g,
          "data-testid": m.testId,
          onClick: () => p(m.id, g),
          className: y(
            "inline-flex items-center border transition-colors active:scale-95",
            i && "shrink-0",
            h,
            v
          ),
          children: [
            /* @__PURE__ */ s("span", { children: m.label }),
            m.count !== void 0 && /* @__PURE__ */ s("span", { className: "font-mono text-[10px] px-1.5 py-0.5 rounded bg-background/60 text-slate-300", children: m.count })
          ]
        },
        m.id
      );
    })
  ] });
}, xs = ({
  label: e,
  htmlFor: t,
  hint: r,
  error: n,
  required: a = !1,
  rightSlot: o,
  children: l,
  className: i = "",
  ...d
}) => /* @__PURE__ */ u("div", { className: y("space-y-1.5", i), ...d, children: [
  /* @__PURE__ */ u("div", { className: "flex items-center justify-between gap-2", children: [
    /* @__PURE__ */ u(
      "label",
      {
        htmlFor: t,
        className: "block text-xs font-medium text-slate-300",
        children: [
          e,
          a && /* @__PURE__ */ s("span", { className: "ml-1 text-rose-400", "aria-hidden": "true", children: "*" })
        ]
      }
    ),
    o && /* @__PURE__ */ s("div", { className: "shrink-0 text-xs text-slate-400", children: o })
  ] }),
  l,
  n ? /* @__PURE__ */ s("div", { className: "text-rose-400 text-xs", role: "alert", children: n }) : r ? /* @__PURE__ */ s("div", { className: "text-slate-400 text-xs", children: r }) : null
] }), an = {
  none: "",
  sm: "p-3",
  md: "p-4",
  lg: "p-5"
}, sn = {
  glass: "glass-panel bg-card/70 backdrop-blur-md border border-border/80",
  solid: "bg-card border border-border"
}, B = ({
  children: e,
  as: t = "div",
  className: r,
  onClick: n,
  padding: a = "lg",
  tone: o = "glass",
  hoverGlow: l = !1,
  ...i
}) => {
  const d = !!n;
  return /* @__PURE__ */ s(
    t,
    {
      onClick: n,
      className: y(
        "rounded-ui-card shadow-ui-card",
        sn[o],
        an[a],
        l && "hover:border-border transition-all duration-200 hover:shadow-xl",
        d && "cursor-pointer active:scale-[0.99] transition-transform select-none",
        r
      ),
      ...i,
      children: e
    }
  );
}, ys = ({
  label: e = "Loading...",
  variant: t = "amber",
  className: r = "",
  ...n
}) => {
  const a = j[t] || j.amber;
  return /* @__PURE__ */ u(
    "div",
    {
      role: "status",
      "aria-live": "polite",
      className: y(
        "flex flex-col items-center justify-center py-8 px-4 text-center space-y-2",
        r
      ),
      ...n,
      children: [
        /* @__PURE__ */ s(Se, { className: `w-6 h-6 animate-spin ${a}` }),
        e && /* @__PURE__ */ s("span", { className: "text-xs font-medium text-slate-400", children: e })
      ]
    }
  );
}, Ge = "width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover", on = "width=device-width, initial-scale=1.0, viewport-fit=cover";
function We() {
  if (typeof document > "u" || typeof window > "u")
    return;
  const e = document.activeElement;
  typeof HTMLElement < "u" && e instanceof HTMLElement && e.blur();
  const t = document.querySelector('meta[name="viewport"]');
  t && ((t.getAttribute("content") ?? "") === Ge && t.setAttribute("content", on), t.setAttribute("content", Ge)), window.scrollTo({ left: 0, top: window.scrollY });
}
function ln(e, t, r) {
  const n = P(!1);
  D(() => (e ? (n.current = !0, document.body.style.overflow = "hidden") : (document.body.style.overflow = "", n.current && (n.current = !1, We())), () => {
    document.body.style.overflow = "";
  }), [e]), D(() => () => {
    n.current && (n.current = !1, We());
  }, []), D(() => {
    if (!e) return;
    const a = (o) => {
      o.key === "Escape" && !t && r();
    };
    return window.addEventListener("keydown", a), () => window.removeEventListener("keydown", a);
  }, [e, r, t]);
}
const cn = ({
  title: e,
  subtitle: t,
  headerIcon: r,
  disableClose: n,
  onClose: a
}) => /* @__PURE__ */ u("div", { className: "flex items-start justify-between px-5 py-4 border-b border-border/80", children: [
  e ? /* @__PURE__ */ u("div", { className: "space-y-0.5", children: [
    /* @__PURE__ */ u("div", { className: "flex items-center gap-2", children: [
      r && /* @__PURE__ */ s("span", { className: "text-lg leading-none", children: r }),
      /* @__PURE__ */ s("h2", { className: "text-base font-bold text-foreground m-0", children: e })
    ] }),
    t && /* @__PURE__ */ s("p", { className: "text-xs text-accent m-0", children: t })
  ] }) : /* @__PURE__ */ s("div", {}),
  /* @__PURE__ */ s(
    "button",
    {
      type: "button",
      onClick: a,
      disabled: n,
      className: "p-1.5 rounded-ui-control bg-background hover:bg-card-muted text-muted hover:text-foreground transition-colors disabled:opacity-50",
      "aria-label": "Close dialog",
      children: /* @__PURE__ */ s(se, { className: "w-4 h-4" })
    }
  )
] }), $t = ({
  isOpen: e,
  onClose: t,
  title: r,
  subtitle: n,
  headerIcon: a,
  disableClose: o = !1,
  footer: l,
  children: i,
  className: d = "",
  ...c
}) => {
  if (ln(e, o, t), !e) return null;
  const b = /* @__PURE__ */ s(
    "div",
    {
      className: "modal-backdrop modal-overlay fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/80 backdrop-blur-sm animate-fade-in",
      onClick: (f) => {
        f.target === f.currentTarget && !o && t();
      },
      children: /* @__PURE__ */ u(
        "div",
        {
          className: y(
            "modal-card modal-content w-full max-w-md bg-card border border-border rounded-t-ui-card sm:rounded-ui-card shadow-2xl overflow-hidden flex flex-col max-h-[92vh] sm:max-h-[85vh] transition-all transform animate-slide-up pb-safe",
            d
          ),
          ...c,
          children: [
            /* @__PURE__ */ s(
              cn,
              {
                title: r,
                subtitle: n,
                headerIcon: a,
                disableClose: o,
                onClose: t
              }
            ),
            /* @__PURE__ */ s("div", { className: "p-5 overflow-y-auto space-y-4 flex-1", children: i }),
            l && /* @__PURE__ */ s("div", { className: "px-5 py-3.5 border-t border-border/80 bg-card/95 shrink-0", children: l })
          ]
        }
      )
    }
  );
  return typeof document < "u" ? Wt(b, document.body) : b;
};
function dn(e) {
  const t = e.map((n) => ({
    ...n,
    value: Math.max(0, Number(n.value) || 0)
  })), r = t.reduce((n, a) => n + a.value, 0);
  return r <= 0 ? [] : t.map((n) => ({
    ...n,
    widthPct: n.value / r * 100
  }));
}
const vs = ({
  segments: e,
  showLegend: t = !0,
  heightClass: r = "h-2.5",
  className: n = "",
  ...a
}) => {
  const o = dn(e);
  return o.length === 0 ? null : /* @__PURE__ */ u("div", { className: y("space-y-1.5", n), ...a, children: [
    /* @__PURE__ */ s(
      "div",
      {
        className: `w-full ${r} rounded-full overflow-hidden flex bg-slate-800/80 border border-slate-700/50 shadow-inner`,
        children: o.map((l) => {
          if (l.widthPct <= 0) return null;
          const i = l.valueLabel || `${Math.round(l.widthPct)}%`;
          return /* @__PURE__ */ s(
            "div",
            {
              style: { width: `${l.widthPct}%` },
              className: `h-full ${l.barColor} transition-all duration-500`,
              title: `${l.label}: ${i}`
            },
            l.id
          );
        })
      }
    ),
    t && /* @__PURE__ */ s("div", { className: "flex items-center gap-2.5 flex-wrap text-[10px] sm:text-xs text-slate-300", children: o.map((l) => {
      const i = l.minVisiblePct ?? 0.5;
      if (l.widthPct < i) return null;
      const d = l.dotColor || l.barColor, c = l.textColor || "text-slate-200", b = l.valueLabel || `${Math.round(l.widthPct)}%`;
      return /* @__PURE__ */ u("span", { className: "inline-flex items-center gap-1 font-medium", children: [
        /* @__PURE__ */ s("span", { className: `w-2 h-2 rounded-full shrink-0 ${d}` }),
        /* @__PURE__ */ s("span", { className: c, children: l.label }),
        /* @__PURE__ */ s("span", { className: "text-slate-400", children: b })
      ] }, l.id);
    }) })
  ] });
}, un = ({
  label: e,
  value: t,
  unit: r,
  variant: n = "blue",
  valueColor: a,
  className: o = "",
  ...l
}) => {
  const i = a || ue[n] || ue.blue;
  return /* @__PURE__ */ u(
    "div",
    {
      className: y(
        "p-4 bg-background/80 rounded-2xl border border-border/80 text-center",
        o
      ),
      ...l,
      children: [
        /* @__PURE__ */ s("span", { className: "text-xs uppercase text-slate-400 font-semibold tracking-wider block mb-1", children: e }),
        /* @__PURE__ */ u("div", { className: `text-4xl font-black ${i} tracking-tight`, children: [
          t || "0",
          r && /* @__PURE__ */ s("span", { className: "text-sm font-normal text-slate-400 ml-1.5 uppercase", children: r })
        ] })
      ]
    }
  );
}, qe = {
  emerald: "bg-emerald-500/15 border-emerald-500 text-emerald-300",
  amber: "bg-amber-500/15 border-amber-500 text-amber-300",
  orange: "bg-orange-500/15 border-orange-500 text-orange-300",
  rose: "bg-rose-500/15 border-rose-500 text-rose-300",
  blue: "bg-blue-500/15 border-blue-500 text-slate-100",
  purple: "bg-purple-500/15 border-purple-500 text-purple-300"
};
function ws({
  label: e,
  options: t,
  value: r,
  onChange: n,
  className: a = "",
  ...o
}) {
  return /* @__PURE__ */ u("div", { className: y("space-y-2", a), ...o, children: [
    e && /* @__PURE__ */ s("label", { className: "block font-semibold text-sm text-slate-200", children: e }),
    /* @__PURE__ */ s("div", { className: "flex flex-col gap-2", children: t.map((l) => {
      const i = r === l.value, d = l.accent || "blue", c = qe[d] || qe.blue;
      return /* @__PURE__ */ u(
        "button",
        {
          type: "button",
          onClick: () => n(l.value),
          className: `flex items-start gap-3 px-4 py-3 rounded-xl text-left border transition-all duration-150 cursor-pointer ${i ? c : "bg-background/60 hover:bg-slate-800/50 border-border text-slate-300"}`,
          children: [
            l.icon && /* @__PURE__ */ s("span", { className: "text-xl leading-none shrink-0 mt-0.5", children: l.icon }),
            /* @__PURE__ */ u("div", { className: "flex-1 min-w-0", children: [
              /* @__PURE__ */ s("div", { className: `font-semibold text-sm ${i ? "text-slate-100" : "text-slate-300"}`, children: l.label }),
              l.description && /* @__PURE__ */ s("div", { className: "text-xs text-slate-400 mt-0.5 leading-snug", children: l.description })
            ] })
          ]
        },
        l.value
      );
    }) })
  ] });
}
const Ke = {
  emerald: "bg-emerald-400",
  amber: "bg-amber-400",
  rose: "bg-rose-500",
  blue: "bg-blue-500",
  purple: "bg-purple-500",
  slate: "bg-slate-400",
  brand: "bg-gradient-to-r from-accent to-secondary"
}, mn = {
  sm: "h-2",
  md: "h-2.5"
}, bn = {
  default: "duration-500",
  linear: "duration-300 ease-linear"
}, ge = (e) => {
  const {
    value: t,
    max: r = 100,
    tone: n = "gradient",
    variant: a = "blue",
    size: o = "md",
    transition: l = "default",
    round: i = !0,
    label: d,
    trackClassName: c,
    fillClassName: b,
    className: f,
    ...h
  } = e, p = pn(t, r, i), m = fn(n, a);
  return /* @__PURE__ */ s(
    "div",
    {
      role: "progressbar",
      "aria-valuemin": 0,
      "aria-valuemax": 100,
      "aria-valuenow": Math.round(p),
      "aria-label": d || void 0,
      className: y(
        "w-full rounded-ui-pill bg-background border border-border/50 overflow-hidden",
        mn[o],
        c,
        f
      ),
      ...h,
      children: /* @__PURE__ */ s(
        "div",
        {
          className: y("h-full rounded-ui-pill transition-all", bn[l], m, b),
          style: { width: `${p}%` }
        }
      )
    }
  );
};
function fn(e, t) {
  return e === "gradient" ? `bg-gradient-to-r ${(pe[t] ?? pe.blue).bar}` : Ke[e] ?? Ke.slate;
}
function pn(e, t = 100, r = !0) {
  if (!Number.isFinite(e) || !Number.isFinite(t) || t <= 0)
    return 0;
  const n = Math.min(100, Math.max(0, e / t * 100));
  return r ? Math.round(n) : n;
}
const Je = {
  amber: "accent-amber-500",
  sky: "accent-sky-400",
  blue: "accent-blue-500",
  emerald: "accent-emerald-400",
  purple: "accent-purple-400"
}, Ns = ({
  label: e,
  valueDisplay: t,
  valueClassName: r = "text-slate-200",
  min: n,
  max: a,
  step: o = 1,
  value: l,
  onChange: i,
  minLabel: d,
  midLabel: c,
  maxLabel: b,
  variant: f = "amber",
  className: h = "",
  ...p
}) => {
  const m = Je[f] || Je.amber;
  return /* @__PURE__ */ u("div", { className: y("space-y-1", h), ...p, children: [
    /* @__PURE__ */ u("div", { className: "flex justify-between text-xs", children: [
      /* @__PURE__ */ s("span", { className: "text-slate-400", children: e }),
      /* @__PURE__ */ s("span", { className: `font-semibold ${r}`, children: t })
    ] }),
    /* @__PURE__ */ s(
      "input",
      {
        type: "range",
        min: n,
        max: a,
        step: o,
        value: l,
        onChange: (g) => i(Number(g.target.value)),
        className: `w-full ${m} cursor-pointer h-1.5 bg-background rounded-lg appearance-none`
      }
    ),
    (d || c || b) && /* @__PURE__ */ u("div", { className: "flex justify-between text-[10px] text-slate-500", children: [
      /* @__PURE__ */ s("span", { children: d }),
      /* @__PURE__ */ s("span", { children: c }),
      /* @__PURE__ */ s("span", { children: b })
    ] })
  ] });
}, ks = ({
  value: e,
  onChange: t,
  placeholder: r = "Search...",
  variant: n = "amber",
  rightSlot: a,
  className: o = "",
  "data-testid": l,
  ...i
}) => {
  const d = O[n] || O.amber;
  return /* @__PURE__ */ u("div", { className: y("flex items-center gap-2", o), ...i, children: [
    /* @__PURE__ */ u("div", { className: "relative flex-1 min-w-0", children: [
      /* @__PURE__ */ s(Et, { className: "w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" }),
      /* @__PURE__ */ s(
        "input",
        {
          type: "text",
          value: e,
          onChange: (c) => t(c.target.value),
          placeholder: r,
          "data-testid": l,
          className: `w-full pl-9 pr-8 py-2 bg-background border border-border rounded-xl text-base sm:text-xs text-slate-200 placeholder-slate-500 focus:outline-none ${d} transition-colors`
        }
      ),
      e.length > 0 && /* @__PURE__ */ s(
        "button",
        {
          type: "button",
          onClick: () => t(""),
          "aria-label": "Clear search",
          className: "absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200 p-0.5 rounded transition-colors",
          children: /* @__PURE__ */ s(se, { className: "w-3.5 h-3.5" })
        }
      )
    ] }),
    a && /* @__PURE__ */ s("div", { className: "shrink-0", children: a })
  ] });
}, Ze = {
  amber: "bg-amber-500/10 text-amber-400 border-amber-500/20",
  blue: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  emerald: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  purple: "bg-purple-500/10 text-purple-400 border-purple-500/20",
  slate: "bg-slate-500/10 text-slate-300 border-slate-500/20",
  rose: "bg-rose-500/10 text-rose-400 border-rose-500/20",
  sky: "bg-sky-500/10 text-sky-400 border-sky-500/20",
  orange: "bg-orange-500/10 text-orange-400 border-orange-500/20",
  brand: "bg-accent/15 text-accent border-accent/25"
}, Cs = ({
  title: e,
  subtitle: t,
  icon: r,
  variant: n = "amber",
  actions: a,
  titleAs: o = "h3",
  uppercaseTitle: l = !1,
  size: i = "sm",
  className: d = "",
  ...c
}) => {
  const b = Ze[n] || Ze.amber, f = o, h = i === "md" ? `text-base font-bold text-slate-100 ${l ? "tracking-wide uppercase" : ""}` : `text-sm font-semibold text-slate-200 ${l ? "tracking-wide uppercase" : ""}`, p = i === "md" ? "p-2.5 rounded-xl border" : "p-1.5 rounded-lg border";
  return /* @__PURE__ */ u(
    "div",
    {
      className: y("flex flex-wrap items-center justify-between gap-3", d),
      ...c,
      children: [
        /* @__PURE__ */ u("div", { className: "flex items-center space-x-2.5 min-w-[200px] flex-1", children: [
          r && /* @__PURE__ */ s("div", { className: `${p} shrink-0 ${b}`, children: r }),
          /* @__PURE__ */ u("div", { className: "min-w-0", children: [
            /* @__PURE__ */ s(f, { className: h, children: e }),
            t && /* @__PURE__ */ s("p", { className: "text-xs text-slate-400", children: t })
          ] })
        ] }),
        a && /* @__PURE__ */ s("div", { className: "flex flex-wrap items-center gap-2 max-w-full", children: a })
      ]
    }
  );
}, Ye = {
  xs: "px-2.5 py-1 text-xs",
  sm: "px-3 py-1.5 text-xs",
  md: "px-3.5 py-2 text-sm"
};
function hn({
  options: e,
  value: t,
  onChange: r,
  variant: n = "amber",
  size: a = "xs",
  fullWidth: o = !1,
  className: l = "",
  idPrefix: i = "segmented",
  style: d,
  ...c
}) {
  const b = be[n] || be.amber, f = Ye[a] || Ye.xs;
  return /* @__PURE__ */ s(
    "div",
    {
      role: "tablist",
      className: y(
        "inline-flex items-center bg-card/60 p-0.5 rounded-ui-control border border-border",
        o && "w-full grid",
        l
      ),
      style: o ? { ...d, gridTemplateColumns: `repeat(${e.length}, minmax(0, 1fr))` } : d,
      ...c,
      children: e.map((h) => {
        const p = t === h.id;
        return /* @__PURE__ */ u(
          "button",
          {
            role: "tab",
            "aria-selected": p,
            type: "button",
            "data-testid": `${i}-${h.id}`,
            onClick: () => r(h.id),
            className: `font-medium rounded-ui-control border transition-all duration-150 flex items-center justify-center gap-1.5 ${f} ${p ? `${b} font-semibold` : "border-transparent text-muted hover:text-foreground hover:bg-card-muted/60"}`,
            children: [
              h.icon && /* @__PURE__ */ s("span", { className: "shrink-0", children: h.icon }),
              /* @__PURE__ */ s("span", { children: h.label }),
              h.badge !== void 0 && /* @__PURE__ */ s("span", { className: "text-[10px] px-1.5 py-0.2 rounded-full bg-slate-800 text-slate-300 font-mono", children: h.badge })
            ]
          },
          h.id
        );
      })
    }
  );
}
const gn = "min-h-[44px] w-full appearance-none bg-background border border-border rounded-xl pl-3 pr-9 py-2 text-base sm:text-xs text-slate-100 focus:outline-none transition-colors disabled:opacity-50", xn = "border-rose-500/70 focus:border-rose-500";
function yn(e, t, r) {
  const n = t ? xn : O[e] || O.amber;
  return y(gn, n, r);
}
const vn = ae.forwardRef(
  ({
    options: e,
    placeholder: t,
    variant: r = "amber",
    error: n = !1,
    containerClassName: a = "",
    className: o = "",
    children: l,
    ...i
  }, d) => /* @__PURE__ */ u("div", { className: y("relative w-full", a), children: [
    /* @__PURE__ */ u(
      "select",
      {
        ref: d,
        "aria-invalid": n || void 0,
        className: yn(r, n, o),
        ...i,
        children: [
          t !== void 0 && /* @__PURE__ */ s("option", { value: "", disabled: i.required, children: t }),
          e == null ? void 0 : e.map((c) => /* @__PURE__ */ s("option", { value: c.value, disabled: c.disabled, children: c.label }, c.value)),
          l
        ]
      }
    ),
    /* @__PURE__ */ s(
      Ct,
      {
        "aria-hidden": "true",
        className: "w-4 h-4 text-slate-400 pointer-events-none absolute right-3 top-1/2 -translate-y-1/2"
      }
    )
  ] })
);
vn.displayName = "SelectInput";
const wn = ({
  title: e,
  subtitle: t,
  value: r,
  valueSuffix: n,
  subvalue: a,
  subvalueTrend: o = "neutral",
  badge: l,
  icon: i,
  isSelected: d = !1,
  disabled: c = !1,
  onClick: b,
  variant: f = "amber",
  className: h = "",
  type: p = "button",
  ...m
}) => {
  const g = _e[f] || _e.amber, v = o === "positive" ? "text-emerald-400" : o === "negative" ? "text-rose-400" : "text-slate-400";
  return /* @__PURE__ */ u(
    "button",
    {
      type: p,
      disabled: c,
      onClick: b,
      className: y(
        "text-left p-3.5 rounded-xl border transition-all duration-150 w-full disabled:opacity-50 disabled:pointer-events-none",
        d ? g : "bg-background/60 border-border/60 hover:border-slate-700",
        h
      ),
      ...m,
      children: [
        /* @__PURE__ */ u("div", { className: "flex items-center justify-between gap-2 mb-1.5", children: [
          /* @__PURE__ */ u("span", { className: "text-xs font-semibold text-slate-200 truncate flex items-center gap-1.5", children: [
            i && /* @__PURE__ */ s("span", { className: "shrink-0", children: i }),
            /* @__PURE__ */ s("span", { className: "truncate", children: e })
          ] }),
          l && /* @__PURE__ */ s("div", { className: "shrink-0", children: l })
        ] }),
        r !== void 0 && /* @__PURE__ */ u("div", { className: "text-lg font-bold text-slate-100 font-mono", children: [
          r,
          n && /* @__PURE__ */ s("span", { className: "text-xs font-normal text-slate-400 ml-1", children: n })
        ] }),
        (t || a) && /* @__PURE__ */ u("div", { className: "flex items-center justify-between text-[11px] text-slate-400 mt-1", children: [
          t && /* @__PURE__ */ s("span", { className: "truncate", children: t }),
          a && /* @__PURE__ */ s("span", { className: `font-mono font-medium shrink-0 ml-1.5 ${v}`, children: a })
        ] })
      ]
    }
  );
}, Xe = {
  sm: "px-2.5 py-1 text-xs",
  xs: "px-2 py-0.5 text-[10px]"
}, Qe = {
  idle: {
    bg: "bg-slate-800/80 text-slate-300 border-slate-700/60",
    dot: "bg-slate-400"
  },
  busy: {
    bg: "bg-amber-500/15 text-amber-300 border-amber-500/30",
    dot: "bg-amber-400 animate-pulse"
  },
  success: {
    bg: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
    dot: "bg-emerald-400"
  },
  error: {
    bg: "bg-rose-500/15 text-rose-300 border-rose-500/30",
    dot: "bg-rose-400"
  },
  warning: {
    bg: "bg-amber-500/15 text-amber-300 border-amber-500/30",
    dot: "bg-amber-400"
  },
  info: {
    bg: "bg-sky-500/15 text-sky-300 border-sky-500/30",
    dot: "bg-sky-400"
  },
  purple: {
    bg: "bg-purple-500/15 text-purple-300 border-purple-500/30",
    dot: "bg-purple-400"
  },
  orange: {
    bg: "bg-orange-500/15 text-orange-300 border-orange-500/30",
    dot: "bg-orange-400"
  }
}, Te = ({
  label: e,
  variant: t = "idle",
  size: r = "sm",
  icon: n,
  showDot: a = !0,
  isPulsing: o = !1,
  className: l = "",
  ...i
}) => {
  const d = Qe[t] || Qe.idle, c = Xe[r] || Xe.sm;
  return /* @__PURE__ */ u(
    "div",
    {
      className: y(
        "status-badge inline-flex items-center rounded-full font-medium border backdrop-blur-sm",
        c,
        d.bg,
        l
      ),
      ...i,
      children: [
        n ? /* @__PURE__ */ s("span", { className: "mr-1.5 shrink-0 flex items-center", children: n }) : a ? /* @__PURE__ */ s(
          "span",
          {
            className: y(
              "w-1.5 h-1.5 rounded-full mr-1.5 shrink-0",
              d.dot,
              o && "animate-pulse"
            )
          }
        ) : null,
        /* @__PURE__ */ s("span", { className: "truncate", children: e })
      ]
    }
  );
};
function Nn(e, t, r, n) {
  if (t === ".")
    return !r || e.includes(".") ? null : e === "" ? "0." : e + ".";
  if (e.includes(".")) {
    const a = e.split(".");
    if (a[1] && a[1].length >= n) return null;
  }
  return e === "0" ? t : e + t;
}
const kn = ({
  value: e,
  onChange: t,
  onClear: r,
  maxDecimalPlaces: n = 2,
  variant: a = "blue",
  actionColor: o,
  allowDecimals: l = !0,
  className: i = "",
  ...d
}) => {
  const c = (m) => {
    const g = Nn(e, m, l, n);
    g !== null && t(g);
  }, b = () => {
    t(e.length <= 1 ? "" : e.slice(0, -1));
  }, f = () => {
    r ? r() : t("");
  }, h = o || me[a] || me.blue, p = ["1", "2", "3", "4", "5", "6", "7", "8", "9", l ? "." : "", "0"];
  return /* @__PURE__ */ u(
    "div",
    {
      className: y("grid grid-cols-3 gap-2 w-full max-w-sm mx-auto", i),
      ...d,
      children: [
        p.map(
          (m, g) => m ? /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              onClick: () => c(m),
              className: "h-14 sm:h-16 rounded-2xl bg-card hover:bg-slate-800 active:scale-95 border border-border/80 text-xl font-semibold text-slate-100 shadow-sm transition-all flex items-center justify-center select-none",
              children: m
            },
            m
          ) : /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              onClick: f,
              className: `h-14 sm:h-16 rounded-2xl bg-card hover:bg-slate-800 active:scale-95 border border-border/80 text-xs font-bold ${h} shadow-sm transition-all flex items-center justify-center select-none uppercase tracking-wider`,
              title: "Clear all",
              children: "C"
            },
            `empty-${g}`
          )
        ),
        /* @__PURE__ */ s(
          "button",
          {
            type: "button",
            onClick: b,
            onDoubleClick: f,
            className: `h-14 sm:h-16 rounded-2xl bg-card hover:bg-slate-800 active:scale-95 border border-border/80 ${h} shadow-sm transition-all flex items-center justify-center select-none`,
            title: "Backspace (double tap to clear all)",
            "aria-label": "Backspace",
            children: /* @__PURE__ */ s($r, { className: "w-5 h-5" })
          }
        )
      ]
    }
  );
}, et = {
  amber: {
    pill: "bg-amber-500/10 text-amber-300 border border-amber-500/20",
    removeBtn: "text-amber-400/70 hover:text-amber-200"
  },
  slate: {
    pill: "bg-slate-800 text-slate-300 border border-slate-700/80",
    removeBtn: "opacity-60 hover:opacity-100 text-slate-400 hover:text-rose-400"
  }
};
function Cn(e) {
  return e.trim().toLowerCase().replace(/^#+/, "").replace(/\s+/g, "-");
}
const Sn = ({
  disabled: e,
  placeholder: t,
  addButtonLabel: r,
  addButtonTestId: n,
  inputTestId: a,
  onCommitTag: o
}) => {
  const [l, i] = E(!1), [d, c] = E(""), b = () => {
    const f = d;
    c(""), i(!1), o(f);
  };
  return l ? /* @__PURE__ */ s(
    "form",
    {
      onSubmit: (f) => {
        f.preventDefault(), b();
      },
      className: "inline-flex items-center gap-1",
      children: /* @__PURE__ */ s(
        "input",
        {
          type: "text",
          value: d,
          onChange: (f) => c(f.target.value),
          onBlur: b,
          onKeyDown: (f) => {
            f.key === "Escape" && (f.preventDefault(), c(""), i(!1));
          },
          placeholder: t,
          autoFocus: !0,
          "data-testid": a,
          className: "w-28 sm:w-24 px-1.5 py-0.5 text-base sm:text-[10px] rounded bg-background border border-amber-500/50 text-slate-200 focus:outline-none"
        }
      )
    }
  ) : /* @__PURE__ */ u(
    "button",
    {
      type: "button",
      onClick: () => {
        c(""), i(!0);
      },
      disabled: e,
      "data-testid": n,
      className: "inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-slate-800/70 hover:bg-slate-800 text-slate-400 hover:text-amber-300 border border-border/70 text-[10px] transition-colors",
      children: [
        /* @__PURE__ */ s(Dr, { className: "w-2.5 h-2.5" }),
        /* @__PURE__ */ s("span", { children: r })
      ]
    }
  );
}, Ss = ({
  tags: e,
  onAddTag: t,
  onRemoveTag: r,
  disabled: n = !1,
  placeholder: a = "add tag...",
  variant: o = "amber",
  addButtonLabel: l = "tag",
  addButtonTestId: i,
  inputTestId: d,
  className: c = "",
  ...b
}) => {
  if (e.length === 0 && !t)
    return null;
  const f = et[o] || et.amber, h = (p) => {
    const m = Cn(p);
    m && !e.includes(m) && t && t(m);
  };
  return /* @__PURE__ */ u("div", { className: y("flex items-center flex-wrap gap-1", c), ...b, children: [
    e.map((p) => /* @__PURE__ */ u(
      "span",
      {
        className: `inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-medium ${f.pill}`,
        children: [
          /* @__PURE__ */ u("span", { children: [
            "#",
            p
          ] }),
          r && /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              onClick: () => void r(p),
              disabled: n,
              "aria-label": `Remove tag ${p}`,
              title: `Remove tag #${p}`,
              className: `transition-colors ${f.removeBtn}`,
              children: /* @__PURE__ */ s(se, { className: "w-2.5 h-2.5" })
            }
          )
        ]
      },
      p
    )),
    t && /* @__PURE__ */ s(
      Sn,
      {
        disabled: n,
        placeholder: a,
        addButtonLabel: l,
        addButtonTestId: i,
        inputTestId: d,
        onCommitTag: h
      }
    )
  ] });
}, En = "min-h-[88px] w-full bg-background border border-border rounded-xl px-3 py-2.5 text-base sm:text-xs text-slate-100 placeholder-slate-500 focus:outline-none transition-colors disabled:opacity-50", Tn = "border-rose-500/70 focus:border-rose-500", Pt = ae.forwardRef(
  ({ variant: e = "amber", error: t = !1, rows: r = 3, className: n = "", ...a }, o) => {
    const l = t ? Tn : O[e] || O.amber;
    return /* @__PURE__ */ s(
      "textarea",
      {
        ref: o,
        rows: r,
        "aria-invalid": t || void 0,
        className: y(En, l, n),
        ...a
      }
    );
  }
);
Pt.displayName = "TextArea";
const Rn = "min-h-[44px] w-full bg-background border border-border rounded-xl px-3 py-2 text-base sm:text-xs text-slate-100 placeholder-slate-500 focus:outline-none transition-colors disabled:opacity-50", An = "border-rose-500/70 focus:border-rose-500";
function Mn(e, t, r, n, a) {
  const o = t ? An : O[e] || O.amber;
  return y(
    Rn,
    o,
    r ? "pl-9" : "",
    n ? "pr-10" : "",
    a
  );
}
const Ln = ae.forwardRef(
  ({
    variant: e = "amber",
    leftIcon: t,
    rightSlot: r,
    error: n = !1,
    containerClassName: a = "",
    className: o = "",
    ...l
  }, i) => /* @__PURE__ */ u("div", { className: y("relative w-full", a), children: [
    t && /* @__PURE__ */ s("span", { className: "pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 flex items-center text-slate-400", children: t }),
    /* @__PURE__ */ s(
      "input",
      {
        ref: i,
        "aria-invalid": n || void 0,
        className: Mn(
          e,
          n,
          !!t,
          !!r,
          o
        ),
        ...l
      }
    ),
    r && /* @__PURE__ */ s("div", { className: "absolute right-3 top-1/2 -translate-y-1/2 flex items-center", children: r })
  ] })
);
Ln.displayName = "TextInput";
const tt = {
  amber: "bg-amber-500/15 text-amber-400 border border-amber-500/25",
  blue: "bg-blue-500/15 text-blue-400 border border-blue-500/25",
  emerald: "bg-emerald-500/15 text-emerald-400 border border-emerald-500/25",
  purple: "bg-purple-500/15 text-purple-400 border border-purple-500/25",
  slate: "bg-slate-700/40 text-slate-300 border border-slate-600/40",
  brand: "bg-accent/15 text-accent border border-accent/25"
}, Es = ({
  title: e,
  subtitle: t,
  icon: r,
  badge: n,
  variant: a = "amber",
  onClick: o,
  disabled: l = !1,
  className: i = "",
  "data-testid": d
}) => {
  const c = tt[a] || tt.amber, b = r ? /* @__PURE__ */ s("span", { className: y("inline-flex items-center justify-center w-7 h-7 rounded-lg shrink-0", c), children: r }) : void 0;
  return /* @__PURE__ */ s(
    wn,
    {
      title: e,
      subtitle: t,
      icon: b,
      badge: n,
      variant: a,
      disabled: l,
      onClick: l ? void 0 : o,
      "data-testid": d,
      className: y(
        "min-h-[44px]",
        l ? "cursor-not-allowed" : "cursor-pointer",
        i
      )
    }
  );
}, Ts = ({
  isOpen: e,
  onClose: t,
  title: r,
  subtitle: n = "Sports Physiology & Circadian Research Grounding",
  headerIcon: a = "🧠",
  citationTitle: o,
  citationIcon: l = "📚",
  pillars: i = [],
  inputLabel: d = "Constraints, Body State, or Schedule Shifts (Optional)",
  inputPlaceholder: c = "e.g. Left shoulder is pinching; only have 35 minutes today; meeting moved to 1:30 PM",
  inputRows: b = 3,
  submitLabel: f = "Synthesize with AI",
  submittingLabel: h = "Synthesizing...",
  errorFallbackMessage: p = "Synthesis failed. Please verify Muninn connection or try again.",
  variant: m = "blue",
  onSynthesize: g
}) => {
  const [v, x] = E(""), [k, C] = E(!1), [S, T] = E(null), I = async () => {
    C(!0), T(null);
    try {
      await g(v.trim() || void 0), x(""), t();
    } catch {
      T(p);
    } finally {
      C(!1);
    }
  }, F = fe[m] || fe.blue, V = O[m] || O.blue, G = K[m] || K.blue;
  return /* @__PURE__ */ s(
    $t,
    {
      isOpen: e,
      onClose: t,
      title: r,
      subtitle: n,
      headerIcon: a,
      disableClose: k,
      children: /* @__PURE__ */ u("div", { className: "space-y-4", children: [
        (o || i.length > 0) && /* @__PURE__ */ u("div", { className: `rounded-xl border p-3 text-xs ${F.container}`, children: [
          o && /* @__PURE__ */ u("div", { className: `font-semibold mb-1.5 flex items-center gap-1.5 ${F.header}`, children: [
            /* @__PURE__ */ s("span", { children: l }),
            /* @__PURE__ */ s("span", { children: o })
          ] }),
          i.length > 0 && /* @__PURE__ */ s("ul", { className: "m-0 pl-4 text-slate-300 space-y-1 leading-relaxed text-xs list-disc", children: i.map((z, U) => /* @__PURE__ */ u("li", { children: [
            /* @__PURE__ */ u("strong", { className: "text-slate-100", children: [
              z.label,
              ":"
            ] }),
            " ",
            z.description
          ] }, U)) })
        ] }),
        /* @__PURE__ */ u("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ s("label", { className: "block text-xs font-semibold text-slate-200", children: d }),
          /* @__PURE__ */ s(
            "textarea",
            {
              rows: b,
              value: v,
              onChange: (z) => x(z.target.value),
              disabled: k,
              placeholder: c,
              className: `w-full bg-background/80 border border-border rounded-xl px-3 py-2 text-slate-100 text-base sm:text-xs placeholder-slate-500 focus:outline-none ${V} resize-y`
            }
          )
        ] }),
        S && /* @__PURE__ */ s("div", { className: "text-rose-400 text-xs bg-rose-500/10 border border-rose-500/30 rounded-xl px-3 py-2", children: S }),
        /* @__PURE__ */ u("div", { className: "flex gap-2.5 justify-end pt-1", children: [
          /* @__PURE__ */ s(
            L,
            {
              variant: "secondary",
              size: "md",
              onClick: t,
              disabled: k,
              children: "Cancel"
            }
          ),
          /* @__PURE__ */ s(
            L,
            {
              variant: G,
              size: "md",
              loading: k,
              loadingText: h,
              icon: /* @__PURE__ */ s("span", { children: "⚡" }),
              onClick: I,
              children: f
            }
          )
        ] })
      ] })
    }
  );
}, Rs = (e) => {
  const { title: t, subtitle: r, icon: n, currentValue: a, targetValue: o, action: l, deltaBadge: i, className: d = "" } = e, { currencyPrefix: c = "$", currencySuffix: b = "NZD" } = e, { percent: f, remaining: h, percentTextColor: p } = In(a, o);
  return /* @__PURE__ */ u(B, { tone: "solid", padding: "lg", className: d, children: [
    /* @__PURE__ */ s($n, { title: t, subtitle: r, icon: n, action: l }),
    /* @__PURE__ */ s(
      Pn,
      {
        title: t,
        currentValue: a,
        targetValue: o,
        currencyPrefix: c,
        percent: f,
        percentTextColor: p
      }
    ),
    /* @__PURE__ */ s(
      Bn,
      {
        remaining: h,
        currencyPrefix: c,
        currencySuffix: b,
        deltaBadge: i
      }
    )
  ] });
}, $n = ({ title: e, subtitle: t, icon: r, action: n }) => /* @__PURE__ */ u("div", { className: "flex flex-wrap items-center justify-between gap-2 mb-3", children: [
  /* @__PURE__ */ u("div", { className: "flex items-center gap-2 min-w-0 flex-1", children: [
    !!r && /* @__PURE__ */ s("div", { className: "p-1.5 rounded-lg bg-amber-500/10 text-amber-400 shrink-0", children: r }),
    /* @__PURE__ */ u("div", { className: "min-w-0", children: [
      /* @__PURE__ */ s("h3", { className: "text-sm font-semibold text-slate-200", children: e }),
      !!t && /* @__PURE__ */ s("p", { className: "text-xs text-slate-400", children: t })
    ] })
  ] }),
  !!n && /* @__PURE__ */ s("div", { className: "shrink-0", children: n })
] }), Pn = (e) => /* @__PURE__ */ u("div", { className: "space-y-1.5 my-3", children: [
  /* @__PURE__ */ u("div", { className: "flex flex-wrap justify-between items-baseline gap-2 text-xs", children: [
    /* @__PURE__ */ u("span", { className: "text-slate-400", children: [
      "Spent",
      " ",
      /* @__PURE__ */ u("strong", { className: "text-slate-200", children: [
        e.currencyPrefix,
        Math.round(e.currentValue).toLocaleString("en-NZ")
      ] }),
      " ",
      "of ",
      e.currencyPrefix,
      Math.round(e.targetValue).toLocaleString("en-NZ")
    ] }),
    /* @__PURE__ */ u("span", { className: `${e.percentTextColor} shrink-0 tabular-nums`, children: [
      e.percent,
      "%"
    ] })
  ] }),
  /* @__PURE__ */ s(
    ge,
    {
      value: e.percent,
      tone: _n(e.percent),
      size: "md",
      label: `${e.title} progress`
    }
  )
] }), Bn = (e) => {
  const { remaining: t, currencyPrefix: r, currencySuffix: n, deltaBadge: a } = e;
  return /* @__PURE__ */ u("div", { className: "flex flex-wrap items-center justify-between gap-x-2 gap-y-1.5 pt-2 border-t border-border/50 text-xs", children: [
    /* @__PURE__ */ u("span", { className: "text-slate-400", children: [
      "Remaining allowance:",
      " ",
      /* @__PURE__ */ u("strong", { className: "text-slate-200", children: [
        r,
        Math.round(t).toLocaleString("en-NZ"),
        " ",
        n
      ] })
    ] }),
    a && /* @__PURE__ */ u(
      "div",
      {
        className: `flex items-center font-medium px-2 py-0.5 rounded-md shrink-0 whitespace-nowrap ${a.isPositive ? "text-emerald-300 bg-emerald-500/10" : "text-rose-300 bg-rose-500/10"}`,
        children: [
          /* @__PURE__ */ s(Rr, { className: `w-3.5 h-3.5 mr-1 ${a.isPositive ? "" : "rotate-90"}` }),
          /* @__PURE__ */ s("span", { children: a.label })
        ]
      }
    )
  ] });
};
function In(e, t) {
  const r = t > 0 ? t : 1, n = Math.min(100, Math.max(0, Math.round(e / r * 100))), a = Math.max(0, t - e);
  return n > 90 ? { percent: n, remaining: a, barColor: "bg-rose-500", percentTextColor: "text-rose-400 font-semibold" } : n > 70 ? { percent: n, remaining: a, barColor: "bg-amber-400", percentTextColor: "text-amber-400 font-semibold" } : { percent: n, remaining: a, barColor: "bg-emerald-400", percentTextColor: "text-slate-400 font-medium" };
}
function _n(e) {
  return e > 90 ? "rose" : e > 70 ? "amber" : "emerald";
}
const zn = {
  normal: "emerald",
  warning: "amber",
  danger: "rose"
}, rt = {
  normal: "bg-emerald-500",
  warning: "bg-amber-500",
  danger: "bg-rose-500"
}, As = (e) => {
  const { category: t, icon: r, spendFormatted: n, transactionCount: a, transactionCountLabel: o } = e, { percentage: l = 0, isTransfer: i = !1, onRowClick: d, "data-testid": c } = e;
  return /* @__PURE__ */ u(
    "div",
    {
      "data-testid": c,
      onClick: d,
      title: `Click to inspect transactions in ${t}`,
      className: "p-3 bg-card/40 hover:bg-card/70 rounded-xl border border-border hover:border-slate-600 transition-all cursor-pointer space-y-1.5 group",
      children: [
        /* @__PURE__ */ s(
          jn,
          {
            category: t,
            icon: r,
            spendFormatted: n,
            transactionCount: a,
            transactionCountLabel: o,
            percentage: l,
            isTransfer: i
          }
        ),
        /* @__PURE__ */ s(Dn, { ...e })
      ]
    }
  );
}, Dn = (e) => {
  const { isTransfer: t = !1, budgetSummaryLabel: r, transferNote: n } = e;
  return t ? /* @__PURE__ */ s(
    On,
    {
      transferNote: n ?? "Internal transfers between accounts - Excluded from spend"
    }
  ) : r ? /* @__PURE__ */ s(
    Fn,
    {
      category: e.category,
      budgetSummaryLabel: r,
      remainingOrOverFormatted: e.remainingOrOverFormatted,
      percentUsed: e.percentUsed,
      isOverBudget: !!e.isOverBudget,
      warningLevel: e.warningLevel ?? "normal",
      onEditTargetClick: e.onEditTargetClick
    }
  ) : /* @__PURE__ */ s(Hn, { onEditTargetClick: e.onEditTargetClick });
}, jn = (e) => {
  const { category: t, icon: r, spendFormatted: n, transactionCount: a, transactionCountLabel: o, percentage: l, isTransfer: i } = e, d = o ?? `${a} ${a === 1 ? "txn" : "txns"}`;
  return /* @__PURE__ */ u("div", { className: "flex items-center justify-between text-xs gap-2", children: [
    /* @__PURE__ */ u("div", { className: "flex items-center space-x-2 min-w-0", children: [
      !!r && /* @__PURE__ */ s("div", { className: "p-1 rounded bg-background border border-border shrink-0", children: r }),
      /* @__PURE__ */ s("span", { className: "font-medium text-slate-200 group-hover:text-amber-300 transition-colors truncate", children: t }),
      /* @__PURE__ */ u("span", { className: "text-[10px] text-slate-500 font-mono shrink-0", children: [
        d,
        !i && ` (${Math.round(l)}%)`
      ] })
    ] }),
    /* @__PURE__ */ u("div", { className: "flex items-center space-x-2 shrink-0", children: [
      /* @__PURE__ */ s("span", { className: `font-semibold font-mono ${i ? "text-sky-300" : "text-slate-100"}`, children: n }),
      /* @__PURE__ */ s("div", { className: "p-1 rounded bg-card/80 text-slate-400 group-hover:text-slate-200 border border-transparent group-hover:border-border transition-colors", children: /* @__PURE__ */ s(Et, { className: "w-3 h-3" }) })
    ] })
  ] });
}, On = ({ transferNote: e }) => /* @__PURE__ */ u("div", { className: "flex justify-between items-center text-[10px] text-sky-400/90 pt-0.5", children: [
  /* @__PURE__ */ u("span", { className: "flex items-center space-x-1", children: [
    /* @__PURE__ */ s(Tr, { className: "w-2.5 h-2.5 shrink-0" }),
    /* @__PURE__ */ s("span", { children: e })
  ] }),
  /* @__PURE__ */ s("span", { className: "text-slate-400 hover:text-slate-200 shrink-0", children: "Inspect txns" })
] }), Fn = (e) => {
  const { category: t, budgetSummaryLabel: r, remainingOrOverFormatted: n, percentUsed: a } = e, { isOverBudget: o, warningLevel: l, onEditTargetClick: i } = e;
  return /* @__PURE__ */ u("div", { className: "space-y-1", children: [
    /* @__PURE__ */ s(
      ge,
      {
        value: a ?? 0,
        round: !1,
        size: "sm",
        tone: zn[l] ?? "emerald",
        trackClassName: "border-border",
        fillClassName: rt[l] ?? rt.normal,
        label: `${t} budget usage`
      }
    ),
    /* @__PURE__ */ u("div", { className: "flex justify-between items-center text-[10px] text-slate-400 font-mono", children: [
      /* @__PURE__ */ s("span", { children: r }),
      /* @__PURE__ */ u("div", { className: "flex items-center space-x-2", children: [
        !!n && /* @__PURE__ */ s(Vn, { isOverBudget: o, label: n }),
        i && /* @__PURE__ */ s(
          "button",
          {
            type: "button",
            onClick: i,
            title: "Edit budget target",
            className: "text-slate-500 hover:text-amber-400 p-0.5",
            children: /* @__PURE__ */ s(Tt, { className: "w-2.5 h-2.5" })
          }
        )
      ] })
    ] })
  ] });
}, Vn = ({
  isOverBudget: e,
  label: t
}) => e ? /* @__PURE__ */ u("span", { className: "text-rose-400 font-semibold flex items-center space-x-1", children: [
  /* @__PURE__ */ s(Ee, { className: "w-3 h-3" }),
  /* @__PURE__ */ s("span", { children: t })
] }) : /* @__PURE__ */ s("span", { className: "text-emerald-400", children: t }), Hn = ({
  onEditTargetClick: e
}) => /* @__PURE__ */ u("div", { className: "flex justify-between items-center text-[10px] text-slate-500 pt-0.5", children: [
  /* @__PURE__ */ s("span", { children: "No target budget configured" }),
  e && /* @__PURE__ */ u(
    "button",
    {
      type: "button",
      onClick: e,
      className: "text-amber-400/80 hover:text-amber-300 flex items-center space-x-0.5",
      children: [
        /* @__PURE__ */ s(Tt, { className: "w-2.5 h-2.5" }),
        /* @__PURE__ */ s("span", { children: "Set target" })
      ]
    }
  )
] }), Un = ({
  title: e,
  icon: t,
  isOpen: r,
  onToggle: n,
  expandLabel: a,
  collapseLabel: o,
  headerActions: l,
  headerClassName: i = "",
  contentClassName: d = "",
  toggleTestId: c,
  children: b,
  className: f
}) => /* @__PURE__ */ u(B, { padding: "md", className: f, children: [
  /* @__PURE__ */ u("div", { className: y("flex items-center justify-between gap-2", i), children: [
    /* @__PURE__ */ u(
      "button",
      {
        type: "button",
        "data-testid": c,
        "aria-expanded": r,
        onClick: n,
        className: "flex-1 min-w-0 min-h-[44px] sm:min-h-0 flex items-center justify-between text-left bg-transparent border-none p-0 cursor-pointer gap-2",
        children: [
          /* @__PURE__ */ u("span", { className: "font-semibold text-sm text-slate-100 flex items-center gap-2 min-w-0", children: [
            !!t && /* @__PURE__ */ s("span", { className: "shrink-0", children: t }),
            /* @__PURE__ */ s("span", { className: "truncate", children: e })
          ] }),
          /* @__PURE__ */ s("span", { className: "text-xs text-slate-400 shrink-0", children: r ? o : a })
        ]
      }
    ),
    !!l && /* @__PURE__ */ s("div", { className: "shrink-0 flex items-center gap-1.5", children: l })
  ] }),
  r && /* @__PURE__ */ s("div", { className: y("mt-3 pt-3 border-t border-border/60", d), children: b })
] }), Gn = ({
  title: e,
  icon: t,
  isOpen: r,
  onToggle: n,
  headerActions: a,
  headerClassName: o = "",
  contentClassName: l = "",
  toggleTestId: i,
  children: d,
  className: c
}) => /* @__PURE__ */ u("div", { className: y("pt-2 border-t border-border/40", c), children: [
  /* @__PURE__ */ u("div", { className: y("flex items-center justify-between gap-2", o), children: [
    /* @__PURE__ */ u(
      "button",
      {
        type: "button",
        "data-testid": i,
        "aria-expanded": r,
        onClick: n,
        className: "bg-transparent border-none p-0 min-h-[44px] sm:min-h-0 inline-flex items-center gap-1.5 text-sky-400 hover:text-sky-300 text-xs cursor-pointer",
        children: [
          !!t && /* @__PURE__ */ s("span", { className: "shrink-0", children: t }),
          /* @__PURE__ */ s("span", { className: "underline", children: e }),
          /* @__PURE__ */ s("span", { className: "text-[10px]", children: r ? "▲" : "▼" })
        ]
      }
    ),
    !!a && /* @__PURE__ */ s("div", { className: "shrink-0 flex items-center gap-1.5", children: a })
  ] }),
  r && /* @__PURE__ */ s(
    "div",
    {
      className: y(
        "mt-2 px-3 py-2.5 rounded-xl bg-background/70 border border-border/50 text-xs text-slate-300 leading-relaxed space-y-1",
        l
      ),
      children: d
    }
  )
] }), Ms = ({
  title: e,
  icon: t,
  defaultOpen: r = !1,
  open: n,
  onOpenChange: a,
  variant: o = "inline",
  expandLabel: l = "▼ Expand",
  collapseLabel: i = "▲ Hide",
  headerActions: d,
  headerClassName: c = "",
  contentClassName: b = "",
  toggleTestId: f,
  children: h,
  className: p = ""
}) => {
  const [m, g] = E(r), v = n !== void 0;
  return /* @__PURE__ */ s(
    o === "card" ? Un : Gn,
    {
      title: e,
      icon: t,
      isOpen: v ? n : m,
      onToggle: () => {
        if (v) {
          a == null || a(!n);
          return;
        }
        const S = !m;
        g(S), a == null || a(S);
      },
      expandLabel: l,
      collapseLabel: i,
      headerActions: d,
      headerClassName: c,
      contentClassName: b,
      toggleTestId: f,
      className: p,
      children: h
    }
  );
}, nt = {
  danger: {
    container: "bg-rose-500/10 border-rose-500/30",
    title: "text-rose-200",
    icon: "text-rose-400",
    confirmVariant: "rose"
  },
  warning: {
    container: "bg-amber-500/10 border-amber-500/30",
    title: "text-amber-200",
    icon: "text-amber-400",
    confirmVariant: "amber"
  }
}, Ls = ({
  title: e,
  description: t,
  confirmLabel: r = "Confirm",
  cancelLabel: n = "Cancel",
  onConfirm: a,
  onCancel: o,
  loading: l = !1,
  variant: i = "danger",
  className: d = ""
}) => {
  const c = nt[i] || nt.danger;
  return /* @__PURE__ */ u(
    "div",
    {
      role: "alertdialog",
      className: `p-3.5 rounded-xl border space-y-2.5 ${c.container} ${d}`,
      children: [
        /* @__PURE__ */ u("div", { className: "flex items-start gap-2.5", children: [
          /* @__PURE__ */ s(Ee, { className: `w-4 h-4 shrink-0 mt-0.5 ${c.icon}` }),
          /* @__PURE__ */ u("div", { className: "flex-1 min-w-0", children: [
            /* @__PURE__ */ s("div", { className: `text-xs font-semibold ${c.title}`, children: e }),
            t && /* @__PURE__ */ s("div", { className: "text-[11px] text-slate-300 mt-0.5 leading-relaxed", children: t })
          ] })
        ] }),
        /* @__PURE__ */ u("div", { className: "flex items-center justify-end gap-2", children: [
          /* @__PURE__ */ s(
            L,
            {
              variant: "secondary",
              size: "xs",
              onClick: o,
              disabled: l,
              children: n
            }
          ),
          /* @__PURE__ */ s(
            L,
            {
              variant: c.confirmVariant,
              size: "xs",
              loading: l,
              onClick: a,
              children: r
            }
          )
        ] })
      ]
    }
  );
};
function Wn(e, t, r) {
  const n = e > 0 ? "up" : e < 0 ? "down" : "flat";
  return n === "flat" ? {
    variant: "idle",
    sign: "",
    icon: /* @__PURE__ */ s(Br, { className: r })
  } : n === "up" ? {
    variant: t ? "success" : "error",
    sign: "+",
    icon: /* @__PURE__ */ s(Ur, { className: r })
  } : {
    variant: t ? "error" : "success",
    sign: "-",
    icon: /* @__PURE__ */ s(Hr, { className: r })
  };
}
const $s = ({
  value: e,
  precision: t = 2,
  prefix: r = "",
  suffix: n = "",
  positiveIsGood: a = !0,
  showZero: o = !1,
  size: l = "xs",
  className: i = ""
}) => {
  if (e == null || !Number.isFinite(e) || !o && e === 0)
    return null;
  const c = Wn(e, a, l === "xs" ? "w-2.5 h-2.5" : "w-3 h-3"), b = Math.abs(e).toFixed(t), f = `${c.sign}${r}${b}${n}`;
  return /* @__PURE__ */ s(
    Te,
    {
      variant: c.variant,
      size: l,
      showDot: !1,
      icon: c.icon,
      label: f,
      className: y("font-mono font-semibold", i)
    }
  );
}, Ps = (e) => {
  const { eyebrow: t, progressPercent: r, startLabel: n, centerLabel: a, targetLabel: o, variant: l = "blue", className: i = "" } = e;
  return /* @__PURE__ */ u(B, { className: y("bg-card/80 border-blue-500/25 animate-slide-up", i), children: [
    /* @__PURE__ */ s(qn, { ...e, variant: l }),
    /* @__PURE__ */ s(
      ge,
      {
        value: r,
        tone: "gradient",
        variant: l,
        size: "md",
        trackClassName: "bg-background/80 my-3",
        label: `${t} progress`
      }
    ),
    /* @__PURE__ */ u("div", { className: "flex justify-between text-xs text-slate-400", children: [
      /* @__PURE__ */ s("span", { children: n }),
      !!a && /* @__PURE__ */ s("span", { children: a }),
      /* @__PURE__ */ s("span", { children: o })
    ] })
  ] });
}, qn = (e) => {
  const { eyebrow: t, currentValueLabel: r, deltaLabel: n, deltaPositive: a = !0 } = e, { milestoneLabel: o = "Next Milestone", milestoneValue: l, variant: i = "blue" } = e, d = pe[i] || pe.blue;
  return /* @__PURE__ */ u("div", { className: "flex justify-between items-center mb-2", children: [
    /* @__PURE__ */ u("div", { children: [
      /* @__PURE__ */ s("span", { className: `text-xs font-bold uppercase tracking-wider ${d.eyebrow}`, children: t }),
      /* @__PURE__ */ u("div", { className: "text-xl font-bold text-slate-100 mt-0.5 flex items-baseline gap-1.5", children: [
        /* @__PURE__ */ s("span", { children: r }),
        !!n && /* @__PURE__ */ s("span", { className: `text-sm font-semibold ${a ? "text-emerald-400" : "text-rose-400"}`, children: n })
      ] })
    ] }),
    !!l && /* @__PURE__ */ u("div", { className: "text-right", children: [
      /* @__PURE__ */ s("div", { className: "text-xs text-slate-400", children: o }),
      /* @__PURE__ */ s("div", { className: "text-lg font-bold text-purple-400", children: l })
    ] })
  ] });
}, Kn = ({
  draft: e,
  onDraftChange: t,
  placeholder: r,
  rows: n,
  variant: a,
  saving: o,
  error: l,
  saveLabel: i,
  savingLabel: d,
  onCancel: c,
  onSubmit: b
}) => /* @__PURE__ */ u("div", { className: "space-y-2 pt-1", children: [
  /* @__PURE__ */ s(
    Pt,
    {
      value: e,
      onChange: (f) => t(f.target.value),
      placeholder: r,
      rows: n,
      variant: a,
      disabled: o,
      error: !!l,
      className: "min-h-[68px]"
    }
  ),
  !!l && /* @__PURE__ */ s("p", { role: "alert", className: "text-xs text-rose-400", children: l }),
  /* @__PURE__ */ u("div", { className: "flex justify-end gap-2", children: [
    /* @__PURE__ */ s(
      L,
      {
        variant: "outline",
        size: "sm",
        onClick: c,
        disabled: o,
        className: "min-h-[44px] sm:min-h-[32px]",
        children: "Cancel"
      }
    ),
    /* @__PURE__ */ s(
      L,
      {
        variant: K[a] || "amber",
        size: "sm",
        loading: o,
        loadingText: d,
        disabled: o,
        icon: /* @__PURE__ */ s(Or, { className: "w-3.5 h-3.5" }),
        onClick: b,
        className: "min-h-[44px] sm:min-h-[32px]",
        children: i
      }
    )
  ] })
] }), Jn = ({
  value: e,
  emptyText: t
}) => e && e.trim().length > 0 ? /* @__PURE__ */ s("p", { className: "text-slate-300 text-xs whitespace-pre-wrap bg-background/40 p-2 rounded border border-border/40", children: e }) : /* @__PURE__ */ s("p", { className: "text-slate-500 text-xs italic", children: t }), Bs = ({
  value: e,
  onSave: t,
  title: r = "Notes",
  emptyText: n = "No notes added yet.",
  placeholder: a = "Add notes...",
  addLabel: o = "Add Note",
  editLabel: l = "Edit",
  saveLabel: i = "Save Note",
  savingLabel: d = "Saving...",
  variant: c = "amber",
  rows: b = 2,
  className: f = ""
}) => {
  const [h, p] = E(!1), [m, g] = E(e ?? ""), [v, x] = E(!1), [k, C] = E(null), S = me[c] || me.amber, T = !!(e && e.trim().length > 0), I = () => {
    g(e ?? ""), C(null), p(!0);
  }, F = async () => {
    x(!0), C(null);
    try {
      await t(m), p(!1);
    } catch (V) {
      C(V instanceof Error ? V.message : "Failed to save note");
    } finally {
      x(!1);
    }
  };
  return /* @__PURE__ */ u("div", { className: y("p-2.5 bg-card/40 rounded-lg border border-border/50 text-xs space-y-1.5", f), children: [
    /* @__PURE__ */ u("div", { className: "flex items-center justify-between gap-2", children: [
      /* @__PURE__ */ s("span", { className: "text-[10px] uppercase font-semibold text-slate-400 tracking-wider", children: r }),
      !h && /* @__PURE__ */ s(
        L,
        {
          variant: "ghost",
          size: "xs",
          icon: /* @__PURE__ */ s(_r, { className: "w-3 h-3" }),
          onClick: I,
          className: y("min-h-[44px] sm:min-h-[28px] px-2 text-[11px]", S),
          children: T ? l : o
        }
      )
    ] }),
    h ? /* @__PURE__ */ s(
      Kn,
      {
        draft: m,
        onDraftChange: g,
        placeholder: a,
        rows: b,
        variant: c,
        saving: v,
        error: k,
        saveLabel: i,
        savingLabel: d,
        onCancel: () => {
          p(!1), C(null);
        },
        onSubmit: () => void F()
      }
    ) : /* @__PURE__ */ s(Jn, { value: e, emptyText: n })
  ] });
};
function Zn(e, t, r) {
  return t || r ? !1 : /iPhone|iPad|iPod/i.test(e) && /AppleWebKit/i.test(e);
}
function Yn() {
  return typeof window > "u" ? !1 : window.navigator.standalone === !0 ? !0 : typeof window.matchMedia == "function" ? window.matchMedia("(display-mode: standalone)").matches : !1;
}
function Xn(e) {
  try {
    return typeof window > "u" || !window.localStorage ? !1 : window.localStorage.getItem(e) === "true";
  } catch {
    return !1;
  }
}
function Qn(e) {
  try {
    typeof window < "u" && window.localStorage && window.localStorage.setItem(e, "true");
  } catch {
  }
}
const ea = "Tap Share then Add to Home Screen so iOS keeps your offline data and session storage longer.", Is = ({
  appName: e,
  storageKey: t,
  title: r,
  description: n = ea,
  forceVisible: a = !1,
  className: o = ""
}) => {
  const [l, i] = E(
    () => a ? !1 : Xn(t)
  ), d = typeof navigator < "u" ? navigator.userAgent : "";
  if (!(!l && (a || Zn(d, Yn(), !1)))) return null;
  const b = () => {
    i(!0), a || Qn(t);
  };
  return /* @__PURE__ */ s(
    Lt,
    {
      variant: "info",
      title: r ?? `Install ${e} on iPhone or iPad`,
      className: o,
      icon: /* @__PURE__ */ s(Fr, { className: "w-4 h-4 text-sky-300" }),
      action: /* @__PURE__ */ s(L, { variant: "ghost", size: "xs", className: "min-h-[44px] sm:min-h-[34px]", onClick: b, children: "Dismiss" }),
      children: n
    }
  );
};
async function ta(e) {
  var r;
  if (!e)
    return !1;
  try {
    if (typeof navigator < "u" && ((r = navigator.clipboard) != null && r.writeText))
      return await navigator.clipboard.writeText(e), !0;
  } catch {
  }
  if (typeof document > "u")
    return !1;
  const t = document.createElement("textarea");
  t.value = e, t.setAttribute("readonly", ""), t.style.position = "fixed", t.style.top = "-9999px", t.style.left = "-9999px", t.style.opacity = "0", document.body.appendChild(t);
  try {
    return t.focus(), t.select(), t.setSelectionRange(0, t.value.length), document.execCommand("copy");
  } catch {
    return !1;
  } finally {
    document.body.removeChild(t);
  }
}
function Bt(e = 2e3) {
  const [t, r] = E(null), n = P(null);
  D(() => () => {
    n.current !== null && clearTimeout(n.current);
  }, []);
  const a = $(
    async (o, l = "default") => await ta(o) ? (r(l), n.current !== null && clearTimeout(n.current), n.current = setTimeout(() => {
      r(null), n.current = null;
    }, e), !0) : !1,
    [e]
  );
  return { copiedKey: t, copyText: a };
}
const at = {
  1: "grid-cols-1",
  2: "grid-cols-1 sm:grid-cols-2"
}, ra = ({ item: e, itemKey: t, isCopied: r, onCopy: n }) => {
  const a = typeof e.copyValue == "string" && e.copyValue.length > 0, o = e.value === null || e.value === void 0 || e.value === "";
  return /* @__PURE__ */ u(
    B,
    {
      tone: "solid",
      padding: "none",
      className: "rounded-xl shadow-none bg-background/60 border-border/60 px-3 py-2.5 flex items-start justify-between gap-2.5 min-w-0",
      children: [
        /* @__PURE__ */ u("div", { className: "min-w-0 flex-1", children: [
          /* @__PURE__ */ s("dt", { className: "text-[11px] uppercase tracking-wider text-slate-400 font-medium truncate", children: e.label }),
          /* @__PURE__ */ s(
            "dd",
            {
              className: `m-0 mt-1 text-sm sm:text-xs text-slate-100 min-w-0 ${e.mono ? "font-mono break-all" : "break-words"}`,
              children: o ? /* @__PURE__ */ s("span", { className: "text-slate-500", children: "-" }) : e.value
            }
          )
        ] }),
        a && /* @__PURE__ */ s(
          L,
          {
            variant: "secondary",
            size: "sm",
            onClick: () => n(e.copyValue, t),
            "aria-label": r ? `Copied ${e.label}` : `Copy ${e.label}`,
            title: r ? "Copied" : `Copy ${e.label}`,
            "data-copied": r ? "true" : "false",
            icon: r ? /* @__PURE__ */ s(kt, { className: "w-4 h-4" }) : /* @__PURE__ */ s(St, { className: "w-4 h-4" }),
            className: y(
              "min-w-[44px] min-h-[44px] p-0 shrink-0 shadow-none focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/60",
              r ? "bg-emerald-500/15 border-emerald-500/40 text-emerald-300 hover:bg-emerald-500/20 hover:text-emerald-200" : "bg-card/80 border-border/70 text-slate-400 hover:text-slate-100 hover:bg-slate-800"
            )
          }
        )
      ]
    }
  );
}, _s = ({
  items: e,
  columns: t = 1,
  emptyMessage: r = "No metadata available",
  className: n = ""
}) => {
  const { copiedKey: a, copyText: o } = Bt();
  if (e.length === 0)
    return /* @__PURE__ */ s(
      B,
      {
        tone: "solid",
        padding: "none",
        className: y(
          "border-2 border-dashed border-border/80 bg-background/40 shadow-none px-4 py-6 text-center text-xs text-slate-400",
          n
        ),
        children: r
      }
    );
  const l = at[t] || at[1];
  return /* @__PURE__ */ s("dl", { className: `grid ${l} gap-2.5 m-0 ${n}`, children: e.map((i, d) => {
    const c = i.id || `${i.label}-${d}`;
    return /* @__PURE__ */ s(
      ra,
      {
        item: i,
        itemKey: c,
        isCopied: a === c,
        onCopy: (b, f) => void o(b, f)
      },
      c
    );
  }) });
}, zs = ({
  loadedCount: e,
  totalCount: t,
  loading: r = !1,
  loadingText: n = "Loading more...",
  onLoadMore: a,
  loadMoreTestId: o,
  doneLabel: l = "Done",
  onDone: i,
  rightSlot: d,
  className: c = ""
}) => {
  const b = e < t, f = !!d || !!i;
  return /* @__PURE__ */ u("div", { className: y("space-y-2.5", c), children: [
    b && /* @__PURE__ */ s(
      L,
      {
        variant: "secondary",
        size: "sm",
        fullWidth: !0,
        loading: r,
        loadingText: n,
        onClick: a,
        "data-testid": o,
        className: "min-h-[44px]",
        children: `Load more (Showing ${e} of ${t})`
      }
    ),
    /* @__PURE__ */ u("div", { className: "flex items-center justify-between gap-2 pt-1", children: [
      /* @__PURE__ */ s("span", { className: "text-xs text-slate-400 tabular-nums", children: `Showing ${e} of ${t}` }),
      f && /* @__PURE__ */ u("div", { className: "flex items-center gap-2 shrink-0", children: [
        !!d && d,
        !!i && /* @__PURE__ */ s(
          L,
          {
            variant: "outline",
            size: "sm",
            onClick: i,
            className: "min-h-[44px] sm:min-h-[36px]",
            children: l
          }
        )
      ] })
    ] })
  ] });
}, na = {
  emerald: "bg-emerald-500/20 text-emerald-300 border-emerald-500/40",
  sky: "bg-sky-500/20 text-sky-300 border-sky-500/40",
  rose: "bg-rose-500/20 text-rose-300 border-rose-500/40",
  amber: "bg-amber-500/20 text-amber-300 border-amber-500/40",
  blue: "bg-blue-500/20 text-blue-300 border-blue-500/40"
}, aa = {
  emerald: "success",
  sky: "info",
  rose: "error",
  amber: "warning",
  blue: "info"
}, Ds = ({
  title: e,
  primaryValue: t,
  primaryUnit: r,
  secondaryValue: n,
  secondaryUnit: a,
  toggleHint: o,
  badge: l,
  variant: i = "blue",
  unitColor: d,
  glowColor: c,
  children: b,
  className: f = ""
}) => {
  const [h, p] = E(!1), m = (l == null ? void 0 : l.variant) ?? "blue", g = n !== void 0 && a !== void 0, v = d || j[i] || j.blue, x = c || Be[i] || Be.blue;
  return /* @__PURE__ */ u(
    B,
    {
      tone: "solid",
      padding: "none",
      className: y("p-6 shadow-xl relative overflow-hidden", f),
      children: [
        /* @__PURE__ */ s(
          "div",
          {
            className: `absolute top-0 right-0 -mr-16 -mt-16 w-48 h-48 ${x} rounded-full blur-3xl pointer-events-none`
          }
        ),
        /* @__PURE__ */ u("div", { className: "flex items-center justify-between mb-4", children: [
          /* @__PURE__ */ s("span", { className: "text-xs font-semibold tracking-[var(--ui-eyebrow-tracking)] uppercase text-muted", children: e }),
          l && /* @__PURE__ */ s(
            Te,
            {
              label: l.label,
              variant: aa[m],
              icon: l.icon || /* @__PURE__ */ s(Vr, { className: "w-3.5 h-3.5" }),
              className: na[m]
            }
          )
        ] }),
        /* @__PURE__ */ u(
          "div",
          {
            className: `text-center my-6 ${g ? "cursor-pointer select-none" : ""}`,
            onClick: () => g && p(!h),
            children: [
              /* @__PURE__ */ u("div", { className: "text-5xl sm:text-6xl font-black font-display text-foreground tracking-[var(--ui-display-tracking)]", children: [
                h ? n : t,
                /* @__PURE__ */ s("span", { className: `text-2xl font-semibold ${v} ml-2`, children: h ? a : r })
              ] }),
              o && /* @__PURE__ */ s("p", { className: "text-xs text-muted mt-1", children: o })
            ]
          }
        ),
        b
      ]
    }
  );
}, js = ({
  isOpen: e,
  onClose: t,
  title: r,
  subtitle: n,
  displayLabel: a,
  value: o,
  displayValue: l,
  unit: i,
  onChange: d,
  onSubmit: c,
  submitLabel: b = "Apply",
  loading: f = !1,
  loadingText: h = "Saving...",
  submitDisabled: p = !1,
  allowDecimals: m = !0,
  maxDecimalPlaces: g = 2,
  variant: v = "blue",
  error: x,
  children: k
}) => {
  const C = K[v] || K.blue;
  return /* @__PURE__ */ s(
    $t,
    {
      isOpen: e,
      onClose: t,
      title: r,
      subtitle: n,
      disableClose: f,
      children: /* @__PURE__ */ u("div", { className: "space-y-4", children: [
        x && /* @__PURE__ */ s(Lt, { variant: "error", icon: "⚠️", children: x }),
        /* @__PURE__ */ s(
          un,
          {
            label: a,
            value: l !== void 0 ? l : o || "0",
            unit: i,
            variant: v
          }
        ),
        k,
        /* @__PURE__ */ s(
          kn,
          {
            value: o,
            onChange: d,
            allowDecimals: m,
            maxDecimalPlaces: g,
            variant: v
          }
        ),
        /* @__PURE__ */ s(
          L,
          {
            variant: C,
            size: "lg",
            fullWidth: !0,
            loading: f,
            loadingText: h,
            disabled: p,
            onClick: c,
            children: b
          }
        )
      ] })
    }
  );
}, st = "min-h-[44px] min-w-[44px] px-3.5 bg-background/70 shadow-none disabled:opacity-45 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/60";
function sa(e, t, r, n, a) {
  const o = Number.isFinite(t) && t > 0 ? Math.floor(t) : 1, l = Number.isFinite(r) && r > 0 ? Math.floor(r) : 0, i = Math.max(1, Math.ceil(l / o)), d = Number.isFinite(e) ? Math.floor(e) : 1, c = Math.min(Math.max(1, d), i), b = l === 0 ? 0 : (c - 1) * o + 1, f = l === 0 ? 0 : Math.min(c * o, l), h = a ? ` ${a}` : "", p = l === 0 ? `Showing 0 of 0${h}` : `Showing ${b}-${f} of ${l}${h}`;
  return {
    currentPage: c,
    totalPages: i,
    summaryText: p,
    isPrevDisabled: n || c <= 1,
    isNextDisabled: n || c >= i || l === 0
  };
}
const Os = ({
  page: e,
  pageSize: t,
  totalItems: r,
  onPageChange: n,
  loading: a = !1,
  itemLabel: o,
  className: l = ""
}) => {
  const { currentPage: i, totalPages: d, summaryText: c, isPrevDisabled: b, isNextDisabled: f } = sa(e, t, r, a, o);
  return /* @__PURE__ */ u(
    B,
    {
      as: "nav",
      "aria-label": "Pagination",
      "aria-busy": a,
      padding: "none",
      className: y(
        "w-full min-w-0 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5 px-3.5 py-2.5",
        l
      ),
      children: [
        /* @__PURE__ */ s("div", { className: "text-xs text-slate-400 text-center sm:text-left tabular-nums", children: c }),
        /* @__PURE__ */ u("div", { className: "flex items-center justify-between sm:justify-end gap-2", children: [
          /* @__PURE__ */ s(
            L,
            {
              variant: "secondary",
              size: "sm",
              onClick: () => n(i - 1),
              disabled: b,
              "aria-label": "Previous page",
              icon: /* @__PURE__ */ s(Mr, { className: "w-4 h-4" }),
              iconPosition: "left",
              className: st,
              children: "Prev"
            }
          ),
          /* @__PURE__ */ u(
            "span",
            {
              "aria-live": "polite",
              className: "inline-flex items-center justify-center gap-1.5 px-2 text-xs font-medium text-slate-200 whitespace-nowrap tabular-nums",
              children: [
                a && /* @__PURE__ */ s(Se, { className: "w-3.5 h-3.5 animate-spin text-amber-400 shrink-0" }),
                /* @__PURE__ */ u("span", { children: [
                  "Page ",
                  i,
                  " of ",
                  d
                ] })
              ]
            }
          ),
          /* @__PURE__ */ s(
            L,
            {
              variant: "secondary",
              size: "sm",
              onClick: () => n(i + 1),
              disabled: f,
              "aria-label": "Next page",
              icon: /* @__PURE__ */ s(Ce, { className: "w-4 h-4" }),
              iconPosition: "right",
              className: st,
              children: "Next"
            }
          )
        ] })
      ]
    }
  );
};
function Fs(e, t = {}) {
  const {
    currency: r = "$",
    locale: n = "en-NZ",
    maximumFractionDigits: a = 0,
    minimumFractionDigits: o = 0,
    showPlusSign: l = !1
  } = t, i = Number.isFinite(e) ? e : 0, d = Math.max(o, a), c = Math.abs(i).toLocaleString(n, {
    minimumFractionDigits: o,
    maximumFractionDigits: d
  });
  return i < 0 ? `-${r}${c}` : l && i > 0 ? `+${r}${c}` : `${r}${c}`;
}
function Vs(e = /* @__PURE__ */ new Date()) {
  var o, l, i;
  const t = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Pacific/Auckland",
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).formatToParts(e), r = ((o = t.find((d) => d.type === "year")) == null ? void 0 : o.value) ?? "1970", n = ((l = t.find((d) => d.type === "month")) == null ? void 0 : l.value) ?? "01", a = ((i = t.find((d) => d.type === "day")) == null ? void 0 : i.value) ?? "01";
  return `${r}-${n}-${a}`;
}
function Hs(e = /* @__PURE__ */ new Date()) {
  return new Intl.DateTimeFormat("en-NZ", {
    timeZone: "Pacific/Auckland",
    hour: "2-digit",
    minute: "2-digit",
    hour12: !1
  }).format(e);
}
function oa(e, t = {}) {
  if (!Number.isFinite(e) || e <= 0)
    return "0 B";
  if (e < 1024)
    return `${Math.round(e)} B`;
  const r = Math.max(0, t.decimals ?? 1), n = e / 1024;
  if (n < 1024)
    return `${n.toFixed(r)} KB`;
  const a = n / 1024;
  return a < 1024 ? `${a.toFixed(r)} MB` : `${(a / 1024).toFixed(r)} GB`;
}
const la = [
  "authorization",
  "x-api-key",
  "api_key",
  "apikey",
  "cookie",
  "set-cookie",
  "password",
  "secret",
  "webhook_secret",
  "access_token",
  "refresh_token",
  "private_key"
], ia = /\u001b\[[0-9;?]*[ -/]*[@-~]/g, ca = /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, da = /[\u202a-\u202e\u2066-\u2069]/g;
function ce(e) {
  return e.replace(ia, "").replace(/\r\n?/g, `
`).replace(ca, "").replace(da, "");
}
function he(e, t, r) {
  if (e == null)
    return e;
  if (typeof e == "string")
    return ce(e);
  if (typeof e == "bigint")
    return e.toString();
  if (typeof e == "function")
    return "[Function]";
  if (typeof e != "object")
    return e;
  if (e instanceof Date)
    return Number.isNaN(e.getTime()) ? "Invalid Date" : e.toISOString();
  if (e instanceof Error)
    return {
      name: ce(e.name),
      message: ce(e.message)
    };
  if (r.has(e))
    return "[Circular]";
  r.add(e);
  try {
    if (Array.isArray(e))
      return e.map((a) => he(a, t, r));
    const n = {};
    for (const [a, o] of Object.entries(e))
      t.has(a.toLowerCase()) ? n[a] = "[REDACTED]" : n[a] = he(o, t, r);
    return n;
  } finally {
    r.delete(e);
  }
}
function ua(e, t) {
  if (e == null)
    return { text: "", isEmpty: !0, bytes: 0, lines: 0, formatLabel: "EMPTY" };
  const r = new Set(t.map((i) => i.toLowerCase()));
  let n = "", a = "TEXT";
  if (typeof e == "string") {
    const i = ce(e), d = i.trim();
    if (!d)
      return { text: "", isEmpty: !0, bytes: 0, lines: 0, formatLabel: "EMPTY" };
    if (d.startsWith("{") || d.startsWith("["))
      try {
        const c = JSON.parse(d);
        if (c !== null && typeof c == "object") {
          const b = he(c, r, /* @__PURE__ */ new WeakSet());
          n = JSON.stringify(b, null, 2), a = "JSON";
        } else
          n = i;
      } catch {
        n = i;
      }
    else
      n = i;
  } else {
    const i = he(e, r, /* @__PURE__ */ new WeakSet());
    n = JSON.stringify(i, null, 2) ?? "", a = "JSON";
  }
  if (!n)
    return { text: "", isEmpty: !0, bytes: 0, lines: 0, formatLabel: "EMPTY" };
  const o = typeof TextEncoder < "u" ? new TextEncoder().encode(n).length : n.length, l = n.split(`
`).length;
  return {
    text: n,
    isEmpty: !1,
    bytes: o,
    lines: l,
    formatLabel: a
  };
}
const ma = ({
  title: e,
  subtitle: t,
  panelId: r,
  isExpanded: n,
  onToggle: a,
  summaryBadge: o,
  isEmpty: l,
  isCopied: i,
  onCopy: d
}) => /* @__PURE__ */ u("div", { className: "flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5 min-w-0", children: [
  /* @__PURE__ */ u(
    "button",
    {
      type: "button",
      onClick: a,
      "aria-expanded": n,
      "aria-controls": r,
      className: "flex-1 min-w-[180px] min-h-[44px] flex items-center gap-2 text-left bg-transparent border-0 p-0 cursor-pointer rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/60",
      children: [
        n ? /* @__PURE__ */ s(Ct, { className: "w-4 h-4 text-slate-400 shrink-0" }) : /* @__PURE__ */ s(Ce, { className: "w-4 h-4 text-slate-400 shrink-0" }),
        /* @__PURE__ */ u("div", { className: "min-w-0 flex-1", children: [
          /* @__PURE__ */ s("div", { className: "text-sm sm:text-xs font-semibold text-slate-100 truncate", children: e }),
          t && /* @__PURE__ */ s("div", { className: "text-xs text-slate-400 truncate mt-0.5", children: t })
        ] })
      ]
    }
  ),
  /* @__PURE__ */ u("div", { className: "flex items-center gap-2 shrink-0 max-w-full", children: [
    /* @__PURE__ */ s(
      Te,
      {
        label: o,
        variant: "idle",
        showDot: !1,
        className: "text-[11px] font-mono whitespace-nowrap"
      }
    ),
    /* @__PURE__ */ s(
      L,
      {
        variant: "secondary",
        size: "sm",
        disabled: l,
        onClick: d,
        "aria-label": i ? `Copied ${e}` : `Copy ${e}`,
        "data-copied": i ? "true" : "false",
        icon: i ? /* @__PURE__ */ s(kt, { className: "w-4 h-4" }) : /* @__PURE__ */ s(St, { className: "w-4 h-4" }),
        className: y(
          "min-h-[44px] min-w-[44px] px-2.5 font-medium shadow-none disabled:opacity-40 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/60",
          i ? "bg-emerald-500/15 border-emerald-500/40 text-emerald-300 hover:bg-emerald-500/20 hover:text-emerald-200" : "bg-background/70 border-border/70 text-slate-300 hover:text-white hover:bg-slate-800"
        ),
        children: i ? "Copied" : "Copy"
      }
    )
  ] })
] }), ba = ({
  panelId: e,
  formatted: t,
  emptyMessage: r,
  maxHeightClassName: n
}) => /* @__PURE__ */ s("div", { id: e, className: "border-t border-border/60 bg-background/80 p-3 min-w-0 max-w-full", children: t.isEmpty ? /* @__PURE__ */ s("div", { className: "px-2 py-3 text-xs text-slate-400 text-center", children: r }) : /* @__PURE__ */ s(
  "pre",
  {
    className: `overflow-x-auto overflow-y-auto ${n} w-full max-w-full m-0 p-3 rounded-xl bg-background border border-border/60 font-mono text-xs leading-relaxed text-slate-200 whitespace-pre`,
    children: t.text
  }
) }), Us = ({
  payload: e,
  title: t,
  subtitle: r,
  defaultExpanded: n = !1,
  emptyMessage: a = "No payload recorded",
  redactKeys: o = la,
  maxHeightClassName: l = "max-h-96",
  className: i = ""
}) => {
  const [d, c] = E(n), { copiedKey: b, copyText: f } = Bt(), h = Ut(), p = Gt(() => ua(e, o), [e, o]), m = b === "payload", g = `${p.lines} ${p.lines === 1 ? "line" : "lines"}`, v = `${p.formatLabel} | ${oa(p.bytes)} | ${g}`;
  return /* @__PURE__ */ u(
    B,
    {
      padding: "none",
      className: y("w-full min-w-0 max-w-full overflow-hidden", i),
      children: [
        /* @__PURE__ */ s(
          ma,
          {
            title: t,
            subtitle: r,
            panelId: h,
            isExpanded: d,
            onToggle: () => c((x) => !x),
            summaryBadge: v,
            isEmpty: p.isEmpty,
            isCopied: m,
            onCopy: () => void f(p.text, "payload")
          }
        ),
        d && /* @__PURE__ */ s(
          ba,
          {
            panelId: h,
            formatted: p,
            emptyMessage: a,
            maxHeightClassName: l
          }
        )
      ]
    }
  );
};
function Gs(e = 30) {
  const t = /* @__PURE__ */ new Date(), r = /* @__PURE__ */ new Date();
  r.setDate(t.getDate() - e);
  const n = (a) => `${a.getFullYear()}-${String(a.getMonth() + 1).padStart(2, "0")}-${String(a.getDate()).padStart(2, "0")}`;
  return { startDate: n(r), endDate: n(t) };
}
function Ws({
  period: e,
  onPeriodChange: t,
  options: r,
  customValue: n = "custom",
  startDate: a,
  endDate: o,
  onStartDateChange: l,
  onEndDateChange: i,
  variant: d = "amber",
  idPrefix: c,
  className: b = ""
}) {
  const f = O[d] || O.amber, h = K[d] || K.amber, p = e === n;
  return /* @__PURE__ */ u("div", { className: `flex flex-col gap-2 ${b}`, children: [
    /* @__PURE__ */ u("div", { className: "flex items-center gap-1.5 flex-wrap", children: [
      /* @__PURE__ */ s(
        hn,
        {
          options: r,
          value: p ? "" : e,
          onChange: t,
          variant: d,
          size: "xs",
          idPrefix: c
        }
      ),
      /* @__PURE__ */ s(
        L,
        {
          variant: p ? h : "outline",
          size: "xs",
          icon: /* @__PURE__ */ s(Ar, { className: "w-3 h-3" }),
          onClick: () => t(n),
          "data-testid": c ? `${c}-custom-btn` : void 0,
          children: "Custom"
        }
      )
    ] }),
    p && /* @__PURE__ */ u("div", { className: "flex items-center gap-2 flex-wrap text-xs", children: [
      /* @__PURE__ */ u("label", { className: "flex items-center gap-1.5 text-slate-400", children: [
        /* @__PURE__ */ s("span", { children: "From" }),
        /* @__PURE__ */ s(
          "input",
          {
            type: "date",
            value: a,
            max: o || void 0,
            onChange: (m) => l(m.target.value),
            className: `bg-background/80 border border-border/70 rounded-lg px-2 py-1 text-base sm:text-xs text-slate-200 focus:outline-none ${f}`
          }
        )
      ] }),
      /* @__PURE__ */ u("label", { className: "flex items-center gap-1.5 text-slate-400", children: [
        /* @__PURE__ */ s("span", { children: "To" }),
        /* @__PURE__ */ s(
          "input",
          {
            type: "date",
            value: o,
            min: a || void 0,
            onChange: (m) => i(m.target.value),
            className: `bg-background/80 border border-border/70 rounded-lg px-2 py-1 text-base sm:text-xs text-slate-200 focus:outline-none ${f}`
          }
        )
      ] })
    ] })
  ] });
}
const fa = "flex flex-wrap items-center justify-between gap-2 p-3 px-4 rounded-xl border-blue-500/40 bg-slate-900/90 shadow-xl animate-slide-up", qs = ({
  message: e = "New version available",
  reloadLabel: t = "Reload to update",
  laterLabel: r = "Later",
  onReload: n,
  onDismiss: a,
  className: o = ""
}) => /* @__PURE__ */ u(
  B,
  {
    role: "status",
    "data-testid": "pwa-update-banner",
    padding: "none",
    className: y(fa, o),
    children: [
      /* @__PURE__ */ s("span", { className: "text-xs sm:text-sm font-medium text-slate-100 min-w-0 flex-1", children: e }),
      /* @__PURE__ */ u("div", { className: "flex items-center gap-2 shrink-0 ml-auto", children: [
        /* @__PURE__ */ s(L, { variant: "blue", size: "sm", onClick: n, className: "rounded-lg font-semibold shadow shrink-0", children: t }),
        /* @__PURE__ */ s(
          L,
          {
            variant: "secondary",
            size: "sm",
            onClick: a,
            className: "px-2.5 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-300 font-medium border-slate-700/60 shadow-none shrink-0",
            children: r
          }
        )
      ] })
    ]
  }
), It = 90, pa = 250;
function Y(e) {
  const t = Number.isFinite(e) ? Math.max(0, Math.floor(e)) : 0, r = Math.floor(t / 60), n = t % 60;
  return `${r}:${n.toString().padStart(2, "0")}`;
}
function ot(e, t = It) {
  return !Number.isFinite(e) || e <= 0 ? t : Math.max(1, Math.round(e));
}
function ve(e, t = Date.now()) {
  return Math.max(0, Math.ceil((e - t) / 1e3));
}
function ha() {
  var e;
  try {
    typeof navigator < "u" && ((e = navigator.vibrate) == null || e.call(navigator, [200, 100, 200]));
  } catch {
  }
}
function ga() {
  try {
    if (typeof window > "u") return;
    const e = window.AudioContext || window.webkitAudioContext;
    if (!e) return;
    const t = new e(), r = t.currentTime, n = t.createOscillator(), a = t.createGain();
    n.type = "sine", n.frequency.setValueAtTime(880, r), a.gain.setValueAtTime(1e-3, r), a.gain.exponentialRampToValueAtTime(0.15, r + 0.02), a.gain.exponentialRampToValueAtTime(1e-4, r + 0.35), n.connect(a), a.connect(t.destination), n.onended = () => {
      t.close().catch(() => {
      });
    }, n.start(r), n.stop(r + 0.36);
  } catch {
  }
}
function xa() {
  ha(), ga();
}
function Ks(e = It) {
  const t = ot(e), [r, n] = E(t), [a, o] = E(0), [l, i] = E(0), [d, c] = E(!1), [b, f] = E(!1), [h, p] = E(!1), m = P(null), g = P(0), v = P(t), x = P(!1), k = P(!1), C = P(!1), S = P(!1), T = $((w) => {
    m.current = null, g.current = 0, x.current = !1, k.current = !1, C.current = !0, i(0), c(!1), f(!1), p(!0), w && !S.current && (S.current = !0, xa());
  }, []), I = $(() => {
    const w = m.current;
    if (w === null || !x.current)
      return;
    const R = ve(w);
    R <= 0 ? T(!0) : i(R);
  }, [T]);
  D(() => {
    if (!d || typeof window > "u" || typeof document > "u")
      return;
    I();
    const w = window.setInterval(I, pa), R = () => {
      document.visibilityState === "visible" && I();
    };
    return document.addEventListener("visibilitychange", R), () => {
      window.clearInterval(w), document.removeEventListener("visibilitychange", R);
    };
  }, [d, I]);
  const F = $((w) => {
    const R = w !== void 0 ? ot(w, v.current) : v.current;
    w !== void 0 && (v.current = R, n(R)), m.current = Date.now() + R * 1e3, g.current = R, x.current = !0, k.current = !1, C.current = !1, S.current = !1, o(R), i(R), c(!0), f(!1), p(!1);
  }, []), V = $(() => {
    if (!x.current || m.current === null)
      return;
    const w = ve(m.current);
    if (w <= 0) {
      T(!0);
      return;
    }
    m.current = null, g.current = w, x.current = !1, k.current = !0, C.current = !1, i(w), c(!1), f(!0), p(!1);
  }, [T]), G = $(() => {
    if (!k.current || x.current)
      return;
    const w = g.current;
    if (w <= 0) {
      T(!0);
      return;
    }
    m.current = Date.now() + w * 1e3, x.current = !0, k.current = !1, C.current = !1, i(w), c(!0), f(!1), p(!1);
  }, [T]), z = $(
    (w) => {
      if (!(!Number.isFinite(w) || w === 0)) {
        if (x.current && m.current !== null) {
          const R = m.current + w * 1e3, _ = ve(R);
          if (_ <= 0) {
            T(!0);
            return;
          }
          m.current = R, g.current = _, i(_), o((le) => Math.max(le, _));
          return;
        }
        if (k.current) {
          const R = Math.max(0, g.current + Math.round(w));
          if (R <= 0) {
            T(!0);
            return;
          }
          g.current = R, i(R), o((_) => Math.max(_, R));
          return;
        }
        if (C.current && w > 0) {
          const R = Math.max(1, Math.round(w));
          m.current = Date.now() + R * 1e3, g.current = R, x.current = !0, k.current = !1, C.current = !1, S.current = !1, i(R), o((_) => Math.max(_, R)), c(!0), f(!1), p(!1);
        }
      }
    },
    [T]
  ), U = $(() => {
    m.current = null, g.current = 0, x.current = !1, k.current = !1, C.current = !1, S.current = !1, i(0), o(0), c(!1), f(!1), p(!1);
  }, []);
  return {
    remainingSeconds: l,
    totalSeconds: a,
    isRunning: d,
    isPaused: b,
    isComplete: h,
    activePresetSeconds: r,
    startTimer: F,
    pauseTimer: V,
    resumeTimer: G,
    adjustTimer: z,
    dismissTimer: U
  };
}
const ya = [60, 90, 120, 180], Js = (e) => {
  const { remainingSeconds: t, totalSeconds: r, isRunning: n, isPaused: a, isComplete: o } = e, { presets: l = ya, variant: i = "blue", className: d = "" } = e;
  if (!n && !a && !o)
    return /* @__PURE__ */ s(va, { presets: l, variant: i, onStart: e.onStart, className: d });
  const c = r > 0 ? r : 0, b = Math.max(0, t), f = o ? "emerald" : a ? "amber" : "gradient", h = o ? 100 : c > 0 ? c - b : 0, p = o ? 100 : c > 0 ? c : 100;
  return /* @__PURE__ */ u(
    B,
    {
      "data-testid": "rest-timer-bar",
      role: "region",
      "aria-label": "Rest timer",
      padding: "none",
      className: y("p-3.5 shadow-xl space-y-2.5 transition-colors animate-slide-up", Sa(o, a), d),
      children: [
        /* @__PURE__ */ s(wa, { ...e, safeTotal: c, clampedRemaining: b, variant: i }),
        /* @__PURE__ */ s(ge, { value: h, max: p, tone: f, variant: i, size: "sm", transition: "linear", trackClassName: "bg-background/90", label: "Rest progress" }),
        /* @__PURE__ */ s(Ca, { clampedRemaining: b, totalSeconds: r, isComplete: o, presets: l, variant: i, onStart: e.onStart, onAdjust: e.onAdjust })
      ]
    }
  );
}, va = ({ presets: e, variant: t, onStart: r, className: n }) => {
  const a = j[t] || j.blue, o = fe[t] || fe.blue;
  return /* @__PURE__ */ u(
    B,
    {
      "data-testid": "rest-timer-bar",
      padding: "none",
      className: y("bg-card/90 border-border px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2", n),
      children: [
        /* @__PURE__ */ u("div", { className: "flex items-center gap-2 min-w-0", children: [
          /* @__PURE__ */ s("span", { className: `p-1.5 rounded-lg border shrink-0 ${o.container}`, children: /* @__PURE__ */ s(Rt, { className: `w-4 h-4 ${a}` }) }),
          /* @__PURE__ */ s("span", { className: "text-xs font-semibold text-slate-200 whitespace-nowrap", children: "Rest Timer" })
        ] }),
        /* @__PURE__ */ s("div", { className: "flex items-center gap-1.5 flex-wrap", children: e.map((l) => /* @__PURE__ */ s(
          "button",
          {
            type: "button",
            onClick: () => r(l),
            "aria-label": `Start ${Y(l)} rest timer`,
            className: "px-2.5 py-1.5 min-h-[34px] rounded-xl text-xs font-semibold tabular-nums bg-background/80 hover:bg-slate-800 border border-border text-slate-200 hover:text-white transition-all active:scale-95",
            children: Y(l)
          },
          l
        )) })
      ]
    }
  );
}, wa = (e) => /* @__PURE__ */ u("div", { className: "flex items-center justify-between gap-2", children: [
  /* @__PURE__ */ s(
    Na,
    {
      safeTotal: e.safeTotal,
      clampedRemaining: e.clampedRemaining,
      isRunning: e.isRunning,
      isPaused: e.isPaused,
      isComplete: e.isComplete,
      variant: e.variant
    }
  ),
  /* @__PURE__ */ s(
    ka,
    {
      isRunning: e.isRunning,
      isComplete: e.isComplete,
      variant: e.variant,
      onPause: e.onPause,
      onResume: e.onResume,
      onDismiss: e.onDismiss
    }
  )
] }), Na = (e) => {
  const { safeTotal: t, clampedRemaining: r, isRunning: n, isPaused: a, isComplete: o, variant: l } = e, i = j[l] || j.blue, d = ue[l] || ue.blue, c = a ? "Paused" : t > 0 ? `of ${Y(t)}` : "Rest";
  return /* @__PURE__ */ u("div", { className: "flex items-center gap-2.5 min-w-0", children: [
    o ? /* @__PURE__ */ s(Lr, { className: "w-5 h-5 text-emerald-400 shrink-0" }) : /* @__PURE__ */ s(Rt, { className: `w-5 h-5 shrink-0 ${i} ${n ? "animate-pulse" : ""}` }),
    /* @__PURE__ */ s("div", { className: "min-w-0", children: o ? /* @__PURE__ */ u(de, { children: [
      /* @__PURE__ */ s("div", { className: "text-xs font-bold text-emerald-300 leading-snug", children: "Rest Complete - Ready for next set" }),
      /* @__PURE__ */ s("div", { "data-testid": "rest-timer-countdown", className: "text-lg font-black tabular-nums text-emerald-400 leading-tight", children: Y(r) })
    ] }) : /* @__PURE__ */ u("div", { className: "flex items-baseline gap-2", children: [
      /* @__PURE__ */ s("span", { "data-testid": "rest-timer-countdown", className: `text-2xl font-black tabular-nums tracking-tight leading-none ${a ? "text-amber-300" : d}`, children: Y(r) }),
      /* @__PURE__ */ s("span", { className: "text-xs font-medium text-slate-400 whitespace-nowrap", children: c })
    ] }) })
  ] });
}, ka = (e) => {
  const { isRunning: t, isComplete: r, variant: n, onPause: a, onResume: o, onDismiss: l } = e, i = K[n] || K.blue;
  return /* @__PURE__ */ u("div", { className: "flex items-center gap-1.5 shrink-0", children: [
    !r && /* @__PURE__ */ s(
      L,
      {
        variant: i,
        size: "xs",
        icon: t ? /* @__PURE__ */ s(Ir, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ s(zr, { className: "w-3.5 h-3.5" }),
        onClick: t ? a : o,
        "aria-label": t ? "Pause rest timer" : "Resume rest timer",
        children: t ? "Pause" : "Resume"
      }
    ),
    /* @__PURE__ */ s(
      L,
      {
        variant: r ? "emerald" : "ghost",
        size: "xs",
        icon: /* @__PURE__ */ s(se, { className: "w-3.5 h-3.5" }),
        onClick: l,
        "aria-label": r ? "Dismiss rest timer" : "Skip rest timer",
        children: r ? "Dismiss" : "Skip"
      }
    )
  ] });
}, Ca = (e) => {
  const { clampedRemaining: t, totalSeconds: r, isComplete: n, presets: a, variant: o, onStart: l, onAdjust: i } = e, d = be[o] || be.blue;
  return /* @__PURE__ */ u("div", { className: "flex items-center justify-between gap-2 flex-wrap", children: [
    /* @__PURE__ */ u("div", { className: "flex items-center gap-1.5", children: [
      /* @__PURE__ */ s(L, { variant: "secondary", size: "xs", disabled: n || t <= 0, onClick: () => i(-15), "aria-label": "Subtract 15 seconds", className: "tabular-nums", children: "-15s" }),
      /* @__PURE__ */ s(L, { variant: "secondary", size: "xs", onClick: () => i(15), "aria-label": "Add 15 seconds", className: "tabular-nums", children: "+15s" })
    ] }),
    /* @__PURE__ */ s("div", { className: "flex items-center gap-1 flex-wrap", children: a.map((c) => {
      const b = !n && r === c;
      return /* @__PURE__ */ s(
        "button",
        {
          type: "button",
          onClick: () => l(c),
          "aria-label": `Restart ${Y(c)} rest timer`,
          className: `px-2 py-1 rounded-lg text-xs font-semibold tabular-nums border transition-all active:scale-95 ${b ? d : "bg-background/70 hover:bg-slate-800 border-border text-slate-400 hover:text-slate-200"}`,
          children: Y(c)
        },
        c
      );
    }) })
  ] });
};
function Sa(e, t) {
  return e ? "border-emerald-500/50 bg-emerald-950/30 shadow-emerald-950/20" : t ? "border-amber-500/40 bg-slate-900/95" : "border-border bg-slate-900/95";
}
const Zs = ({
  message: e = "Authentik session expired - tap to re-authenticate",
  actionLabel: t = "Log in",
  onReauth: r,
  icon: n,
  className: a = "",
  testId: o = "session-expired-banner"
}) => {
  const l = (i) => {
    i && i.stopPropagation(), r ? r() : typeof window < "u" && window.location.reload();
  };
  return /* @__PURE__ */ u(
    B,
    {
      role: "alert",
      "aria-live": "assertive",
      "data-testid": o,
      onClick: l,
      padding: "none",
      className: y(
        "flex items-center justify-between p-3.5 px-4 rounded-xl border-rose-500/50 bg-rose-950/30 text-slate-100 shadow-rose-950/20 transition-all animate-slide-up",
        a
      ),
      children: [
        /* @__PURE__ */ u("div", { className: "flex items-center gap-2.5 min-w-0 pr-2", children: [
          n ? /* @__PURE__ */ s("span", { className: "shrink-0 flex items-center", children: n }) : /* @__PURE__ */ s(Ee, { className: "w-5 h-5 text-rose-400 shrink-0" }),
          /* @__PURE__ */ s("span", { className: "text-xs sm:text-sm font-medium text-slate-100 truncate sm:whitespace-normal", children: e })
        ] }),
        /* @__PURE__ */ s(
          L,
          {
            variant: "rose",
            size: "sm",
            onClick: l,
            className: "rounded-lg font-semibold shadow-md shrink-0",
            children: t
          }
        )
      ]
    }
  );
}, Ea = {
  default: {
    container: "bg-background/60 border-border/60",
    value: "text-slate-200",
    icon: "text-slate-400"
  },
  card: {
    container: "bg-card border-border/80",
    value: "text-slate-200",
    icon: "text-slate-400"
  },
  amber: {
    container: "bg-amber-500/5 border-amber-500/20",
    value: "text-amber-300",
    icon: "text-amber-400"
  },
  emerald: {
    container: "bg-emerald-500/5 border-emerald-500/20",
    value: "text-emerald-400",
    icon: "text-emerald-400"
  },
  sky: {
    container: "bg-sky-500/5 border-sky-500/20",
    value: "text-sky-300",
    icon: "text-sky-400"
  }
}, Ys = ({
  title: e,
  value: t,
  subtitle: r,
  icon: n,
  variant: a = "default",
  className: o = "",
  onClick: l
}) => {
  const i = Ea[a], d = !!l;
  return /* @__PURE__ */ u(
    B,
    {
      tone: "solid",
      padding: "none",
      onClick: l,
      className: y(
        "p-2.5 sm:p-3 rounded-xl shadow-none transition-all duration-150",
        i.container,
        d && "hover:border-border",
        o
      ),
      children: [
        /* @__PURE__ */ u("div", { className: "flex items-center text-[10px] sm:text-xs text-slate-400 mb-1 truncate", children: [
          n && /* @__PURE__ */ s("span", { className: `mr-1 shrink-0 ${i.icon}`, children: n }),
          /* @__PURE__ */ s("span", { className: "truncate uppercase font-medium tracking-tight sm:tracking-normal text-[10px] sm:text-xs text-slate-400", children: e })
        ] }),
        /* @__PURE__ */ s("div", { className: `text-sm sm:text-base font-bold truncate ${i.value}`, children: t }),
        r && /* @__PURE__ */ s("div", { className: "text-[10px] sm:text-xs text-slate-400 truncate mt-0.5", children: r })
      ]
    }
  );
}, lt = {
  2: "grid-cols-2",
  3: "grid-cols-3",
  4: "grid-cols-2 sm:grid-cols-4"
}, it = {
  amber: {
    hover: "hover:border-amber-500/50 focus-visible:ring-amber-500/60",
    active: "border-amber-500/60 bg-amber-500/10 ring-1 ring-amber-500/30"
  },
  blue: {
    hover: "hover:border-blue-500/50 focus-visible:ring-blue-500/60",
    active: "border-blue-500/60 bg-blue-500/10 ring-1 ring-blue-500/30"
  },
  emerald: {
    hover: "hover:border-emerald-500/50 focus-visible:ring-emerald-500/60",
    active: "border-emerald-500/60 bg-emerald-500/10 ring-1 ring-emerald-500/30"
  },
  purple: {
    hover: "hover:border-purple-500/50 focus-visible:ring-purple-500/60",
    active: "border-purple-500/60 bg-purple-500/10 ring-1 ring-purple-500/30"
  },
  slate: {
    hover: "hover:border-slate-400/50 focus-visible:ring-slate-400/60",
    active: "border-slate-500/70 bg-slate-700/40 ring-1 ring-slate-500/30"
  },
  brand: {
    hover: "hover:border-accent/50 focus-visible:ring-accent/60",
    active: "border-accent/60 bg-accent/10 ring-1 ring-accent/30"
  }
}, Ta = "min-w-0 px-2.5 py-2 rounded-xl bg-background/60 border border-border/60", Ra = "w-full min-h-[44px] flex flex-col items-stretch justify-center text-center cursor-pointer transition-[border-color,background-color,box-shadow,transform] hover:bg-background/90 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 group", Xs = ({
  items: e,
  columns: t = 3,
  variant: r = "amber",
  className: n = ""
}) => {
  const a = lt[t] || lt[3];
  return /* @__PURE__ */ s("div", { className: y("grid gap-2 text-center", a, n), children: e.map((o, l) => /* @__PURE__ */ s(
    Aa,
    {
      item: o,
      gridVariant: r
    },
    o.id || `${o.label}-${l}`
  )) });
}, Aa = ({
  item: e,
  gridVariant: t
}) => {
  const r = typeof e.onClick == "function", n = e.variant ?? t, a = it[n] || it.amber;
  return r ? /* @__PURE__ */ s(
    "button",
    {
      type: "button",
      onClick: e.onClick,
      "aria-pressed": e.active !== void 0 ? e.active : void 0,
      "aria-label": e.ariaLabel,
      "data-testid": e.testId,
      className: y(
        Ta,
        Ra,
        a.hover,
        e.active ? a.active : ""
      ),
      children: /* @__PURE__ */ s(ct, { item: e, isInteractive: !0 })
    }
  ) : /* @__PURE__ */ s(
    B,
    {
      tone: "solid",
      padding: "none",
      "data-testid": e.testId,
      className: "min-w-0 px-2.5 py-2 rounded-xl shadow-none bg-background/60 border-border/60",
      children: /* @__PURE__ */ s(ct, { item: e, isInteractive: !1 })
    }
  );
}, ct = ({
  item: e,
  isInteractive: t
}) => /* @__PURE__ */ u(de, { children: [
  /* @__PURE__ */ u("span", { className: "text-[10px] uppercase tracking-wider text-slate-400 font-medium flex items-center justify-center gap-1 min-w-0", children: [
    e.icon && /* @__PURE__ */ s("span", { className: "shrink-0", children: e.icon }),
    /* @__PURE__ */ s("span", { className: "truncate", children: e.label }),
    t && /* @__PURE__ */ s(
      Ce,
      {
        "aria-hidden": "true",
        className: "w-3 h-3 text-slate-500 group-hover:text-slate-300 transition-colors shrink-0"
      }
    )
  ] }),
  /* @__PURE__ */ s(
    "span",
    {
      className: `block text-sm font-bold mt-0.5 truncate ${e.valueClassName || "text-slate-100"}`,
      children: e.value
    }
  ),
  e.subvalue && /* @__PURE__ */ s("span", { className: "block text-[10px] text-slate-400 mt-0.5 truncate", children: e.subvalue })
] });
function Ma(e, t, r) {
  const n = () => {
    const o = Date.now();
    o - t.current < e || (t.current = o, r.current());
  }, a = () => {
    document.visibilityState === "visible" && n();
  };
  return document.addEventListener("visibilitychange", a), window.addEventListener("online", n), () => {
    document.removeEventListener("visibilitychange", a), window.removeEventListener("online", n);
  };
}
function Qs(e, t = {}) {
  const { enabled: r = !0, minIntervalMs: n = 1e3 } = t, a = P(e), o = P(0);
  a.current = e, D(() => {
    if (!(!r || typeof window > "u" || typeof document > "u"))
      return Ma(
        n,
        o,
        a
      );
  }, [r, n]);
}
function eo(e, t = 250) {
  const [r, n] = E(e);
  return D(() => {
    if (t <= 0) {
      n(e);
      return;
    }
    const a = setTimeout(() => {
      n(e);
    }, t);
    return () => {
      clearTimeout(a);
    };
  }, [e, t]), r;
}
const La = "(min-width: 1024px)";
function dt(e) {
  return typeof window > "u" || typeof window.matchMedia != "function" ? null : window.matchMedia(e);
}
function $a(e, t = !1) {
  const [r, n] = E(
    () => {
      var a;
      return ((a = dt(e)) == null ? void 0 : a.matches) ?? t;
    }
  );
  return D(() => {
    const a = dt(e);
    if (!a) {
      n(t);
      return;
    }
    n(a.matches);
    const o = (l) => {
      n(l.matches);
    };
    if (typeof a.addEventListener == "function")
      return a.addEventListener("change", o), () => {
        a.removeEventListener("change", o);
      };
    if (typeof a.addListener == "function")
      return a.addListener(o), () => {
        a.removeListener(o);
      };
  }, [e, t]), r;
}
function to(e = !1) {
  return $a(La, e);
}
function ut() {
  return typeof navigator > "u" || typeof navigator.onLine != "boolean" ? !1 : !navigator.onLine;
}
function ro() {
  const [e, t] = E(() => ut());
  return D(() => {
    if (typeof window > "u")
      return;
    t(ut());
    const r = () => t(!1), n = () => t(!0);
    return window.addEventListener("online", r), window.addEventListener("offline", n), () => {
      window.removeEventListener("online", r), window.removeEventListener("offline", n);
    };
  }, []), e;
}
function Pa(e, t, r) {
  return r ? [...e, ...t] : t;
}
function Ba(e) {
  return e instanceof Error ? e.message : "Failed to load items";
}
async function Ia(e, t, r) {
  var o, l;
  const n = ++e.requestSeqRef.current, a = r > 0;
  a ? e.setLoadingMore(!0) : e.setLoading(!0), e.setError(null);
  try {
    const i = await e.optionsRef.current.fetcher(t, r);
    if (n !== e.requestSeqRef.current) return;
    const d = e.optionsRef.current.mergeItems ?? Pa;
    e.setTotalCount(i.totalCount), e.setItems((c) => d(c, i.items, a)), (l = (o = e.optionsRef.current).onPageLoaded) == null || l.call(o, i, t, r);
  } catch (i) {
    if (n !== e.requestSeqRef.current) return;
    a || (e.setItems([]), e.setTotalCount(0));
    const d = e.optionsRef.current.formatError ?? Ba;
    e.setError(d(i, t));
  } finally {
    n === e.requestSeqRef.current && (e.setLoading(!1), e.setLoadingMore(!1));
  }
}
function no(e) {
  const [t, r] = E([]), [n, a] = E(0), [o, l] = E(!!e.initialLoading), [i, d] = E(!1), [c, b] = E(null), f = P(0), h = P(e);
  h.current = e;
  const p = P({ loading: o, loadingMore: i, itemsLength: t.length, totalCount: n });
  p.current = { loading: o, loadingMore: i, itemsLength: t.length, totalCount: n };
  const m = $(async (k, C = 0) => {
    await Ia(
      { requestSeqRef: f, optionsRef: h, setItems: r, setTotalCount: a, setLoading: l, setLoadingMore: d, setError: b },
      k,
      C
    );
  }, []), g = $(async (k, C) => {
    const S = p.current, T = C ?? S.itemsLength;
    S.loading || S.loadingMore || T >= S.totalCount || await m(k, T);
  }, [m]), v = $(
    (k, C) => {
      r(
        (S) => S.map((T) => k(T) ? typeof C == "function" ? C(T) : { ...T, ...C } : T)
      );
    },
    []
  ), x = $(() => {
    f.current += 1, r([]), a(0), l(!1), d(!1), b(null);
  }, []);
  return { items: t, setItems: r, totalCount: n, loading: o, loadingMore: i, error: c, setError: b, fetchPage: m, loadMore: g, patchItem: v, reset: x };
}
const _a = 60 * 60 * 1e3;
function za(e) {
  return new Promise((t) => {
    const r = () => {
      (e.state === "installed" || e.state === "activated" || e.state === "redundant") && (e.removeEventListener("statechange", r), t());
    };
    e.addEventListener("statechange", r);
  });
}
async function mt(e, t) {
  return await e.update(), e.waiting || e.installing && (await za(e.installing), e.waiting) ? (t(), !0) : !1;
}
function Da() {
  const e = P(void 0), [t, r] = E(null), n = $((o) => {
    r(o), !(typeof window > "u") && (e.current !== void 0 && window.clearTimeout(e.current), e.current = window.setTimeout(() => r(null), 3500));
  }, []), a = $(() => {
    e.current !== void 0 && typeof window < "u" && window.clearTimeout(e.current);
  }, []);
  return { message: t, setMessage: r, showMessage: n, clearTimer: a };
}
function ja(e, t) {
  const r = P(
    e ?? void 0
  );
  return D(() => {
    e && (r.current = e, e.waiting && t());
  }, [e, t]), { getRegistration: $(async () => {
    if (r.current)
      return r.current;
    if (typeof navigator < "u" && "serviceWorker" in navigator) {
      const a = await navigator.serviceWorker.getRegistration();
      if (a)
        return r.current = a, a;
    }
  }, []) };
}
function Oa({
  clearCachesOnMount: e,
  preserveCachePrefixesRef: t,
  triggerSilentUpdateCheck: r,
  pollIntervalMs: n,
  clearTimer: a
}) {
  D(() => {
    if (typeof window > "u" || typeof document > "u") return;
    e === !0 && oe({ preservePrefixes: t.current }), r();
    const o = () => {
      document.visibilityState === "visible" && r();
    };
    document.addEventListener("visibilitychange", o);
    const l = window.setInterval(() => void r(), n);
    return () => {
      document.removeEventListener("visibilitychange", o), window.clearInterval(l), a();
    };
  }, [e, t, r, n, a]);
}
function Fa(e) {
  D(() => {
    if (typeof navigator > "u" || !("serviceWorker" in navigator)) return;
    let t = !1;
    const r = navigator.serviceWorker.controller !== null, n = () => {
      !e.current && !r || t || (t = !0, window.location.reload());
    };
    return navigator.serviceWorker.addEventListener("controllerchange", n), () => {
      navigator.serviceWorker.removeEventListener("controllerchange", n);
    };
  }, [e]);
}
function Va(e) {
  const {
    getRegistration: t,
    onNeedRefresh: r,
    setCheckingForUpdate: n,
    setMessage: a,
    showMessage: o,
    clearCachesOnApply: l,
    preserveCachePrefixesRef: i,
    updateRequestedRef: d,
    updateServiceWorker: c
  } = e, b = $(async () => {
    try {
      const p = await t();
      p && await mt(p, r);
    } catch {
    }
  }, [t, r]), f = $(async () => {
    n(!0), a(null);
    try {
      const p = await t();
      if (!p) {
        o("Up to date");
        return;
      }
      const m = await mt(p, r);
      o(m ? "Update ready" : "Up to date");
    } catch {
      o("Update check failed");
    } finally {
      n(!1);
    }
  }, [t, r, n, a, o]), h = $(async () => {
    var m;
    d.current = !0, l !== !1 && await oe({ preservePrefixes: i.current });
    const p = await t();
    (m = p == null ? void 0 : p.waiting) == null || m.postMessage({ type: "SKIP_WAITING" }), c ? await c(!0) : typeof window < "u" && window.location.reload();
  }, [l, t, i, d, c]);
  return { triggerSilentUpdateCheck: b, checkForUpdates: f, applyUpdate: h };
}
function ao(e = {}) {
  const {
    pollIntervalMs: t = _a,
    externalNeedRefresh: r,
    onExternalNeedRefreshChange: n,
    updateServiceWorker: a,
    registration: o,
    clearCachesOnMount: l = !1,
    clearCachesOnApply: i = !0,
    preserveCachePrefixes: d
  } = e, c = P(d);
  c.current = d;
  const b = P(!1), [f, h] = E(!1), [p, m] = E(!1), { message: g, setMessage: v, showMessage: x, clearTimer: k } = Da(), C = $(
    (U) => {
      h(U), n == null || n(U);
    },
    [n]
  ), S = $(() => C(!0), [C]), { getRegistration: T } = ja(o, S), { triggerSilentUpdateCheck: I, checkForUpdates: F, applyUpdate: V } = Va({
    getRegistration: T,
    onNeedRefresh: S,
    setCheckingForUpdate: m,
    setMessage: v,
    showMessage: x,
    clearCachesOnApply: i,
    preserveCachePrefixesRef: c,
    updateRequestedRef: b,
    updateServiceWorker: a
  });
  Oa({
    clearCachesOnMount: l,
    preserveCachePrefixesRef: c,
    triggerSilentUpdateCheck: I,
    pollIntervalMs: t,
    clearTimer: k
  }), Fa(b);
  const G = $(() => C(!1), [C]), z = $(async () => qr(), []);
  return {
    needRefresh: r ?? f,
    checkingForUpdate: p,
    updateCheckMessage: g,
    checkForUpdates: F,
    applyUpdate: V,
    dismissUpdate: G,
    hardReset: z
  };
}
const Ha = "/api/client-errors", Ua = 25, ne = /* @__PURE__ */ new Set();
let _t = Ha, bt = !1;
async function ft(e, t, r) {
  try {
    let n = "Unknown error", a, o = "Error";
    if (e instanceof Error)
      n = e.message || e.name, a = e.stack, o = e.name || "Error";
    else if (typeof e == "string")
      n = e;
    else if (e && typeof e == "object") {
      const m = e;
      n = m.message || JSON.stringify(e), a = m.stack, o = m.name || "Object";
    }
    const l = (t == null ? void 0 : t.source) || void 0, i = typeof (t == null ? void 0 : t.lineno) == "number" ? t.lineno : void 0, d = typeof (t == null ? void 0 : t.colno) == "number" ? t.colno : void 0, c = (t == null ? void 0 : t.error_type) || o, b = `${n}:${l || ""}:${i || 0}:${c}`;
    if (ne.has(b))
      return;
    ne.add(b);
    const f = (r == null ? void 0 : r.maxRecentErrors) ?? Ua;
    if (ne.size > f) {
      const m = ne.values().next().value;
      m && ne.delete(m);
    }
    const h = {
      message: n,
      error_type: c,
      source: l,
      lineno: i,
      colno: d,
      stack: a,
      url: typeof window < "u" ? window.location.href : void 0,
      user_agent: typeof navigator < "u" ? navigator.userAgent : void 0,
      timestamp: (/* @__PURE__ */ new Date()).toISOString(),
      extra: t || {}
    }, p = (r == null ? void 0 : r.endpoint) || _t;
    typeof fetch < "u" && await fetch(p, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(h)
    }).catch(() => {
    });
  } catch {
  }
}
function so(e) {
  e != null && e.endpoint && (_t = e.endpoint), !(bt || typeof window > "u") && (bt = !0, window.addEventListener("error", (t) => {
    ft(
      t.error || t.message,
      {
        source: t.filename,
        lineno: t.lineno,
        colno: t.colno,
        error_type: "WindowError"
      },
      e
    );
  }), window.addEventListener("unhandledrejection", (t) => {
    ft(
      t.reason,
      {
        error_type: "UnhandledRejection"
      },
      e
    );
  }));
}
async function oo(e) {
  return Mt({ clearCaches: !1, onError: e });
}
function Ga() {
  return typeof window < "u" && typeof navigator < "u" && "serviceWorker" in navigator && !!navigator.serviceWorker && typeof navigator.serviceWorker.register == "function";
}
function lo(e = {}) {
  const { swUrl: t = "/sw.js", isProd: r = !1, onRegistered: n, onError: a } = e;
  if (!r || !Ga())
    return () => {
    };
  const o = () => {
    navigator.serviceWorker.register(t).then((l) => n == null ? void 0 : n(l)).catch((l) => a == null ? void 0 : a(l));
  };
  return typeof document < "u" && document.readyState === "complete" ? (o(), () => {
  }) : (window.addEventListener("load", o), () => {
    window.removeEventListener("load", o);
  });
}
async function io() {
  if (typeof navigator > "u" || !navigator.storage)
    return !1;
  try {
    return typeof navigator.storage.persisted == "function" && await navigator.storage.persisted() ? !0 : typeof navigator.storage.persist != "function" ? !1 : !!await navigator.storage.persist();
  } catch {
    return !1;
  }
}
const Wa = [
  "/outpost.goauthentik.io/",
  "/flows/executor/",
  "/application/o/authorize/"
];
class zt extends Error {
  constructor(r = "Authentik session expired", n) {
    super(r);
    H(this, "status");
    H(this, "contentType");
    H(this, "url");
    this.name = "SessionExpiredError", this.status = n == null ? void 0 : n.status, this.contentType = n == null ? void 0 : n.contentType, this.url = n == null ? void 0 : n.url, Object.setPrototypeOf(this, new.target.prototype);
  }
}
function co(e) {
  return e instanceof zt || e instanceof Error && e.name === "SessionExpiredError";
}
class Dt extends Error {
  constructor(r = "Unexpected HTML response from API endpoint", n) {
    super(r);
    H(this, "status");
    H(this, "contentType");
    H(this, "url");
    this.name = "ApiRoutingError", this.status = n == null ? void 0 : n.status, this.contentType = n == null ? void 0 : n.contentType, this.url = n == null ? void 0 : n.url, Object.setPrototypeOf(this, new.target.prototype);
  }
}
function uo(e) {
  return e instanceof Dt || e instanceof Error && e.name === "ApiRoutingError";
}
function pt(e) {
  return e ? Wa.some((t) => e.includes(t)) : !1;
}
function qa(e) {
  var t;
  if (!e || typeof window > "u" || !((t = window.location) != null && t.origin))
    return !1;
  try {
    return new URL(e, window.location.origin).origin !== window.location.origin;
  } catch {
    return !1;
  }
}
function Re(e) {
  const t = e.status, r = (e.headers.get("content-type") || "").toLowerCase(), n = e.url || "";
  return t === 401 || t === 403 || t >= 300 && t < 400 || pt(n) ? !0 : e.redirected ? !n || pt(n) || qa(n) || r.includes("text/html") : !1;
}
function Ka(e) {
  const t = (e.headers.get("content-type") || "").toLowerCase();
  return !Re(e) && t.includes("text/html");
}
function mo(e) {
  return Re(e);
}
function jt(e, t = {}) {
  const { checkSessionExpiry: r = !0, checkSpaFallthrough: n = !0 } = t, a = e.headers.get("content-type") || "";
  if (r && Re(e))
    throw new zt(
      `Authentik session expired (status: ${e.status}, content-type: ${a})`,
      {
        status: e.status,
        contentType: a,
        url: e.url
      }
    );
  if (n && Ka(e))
    throw new Dt(
      `Unexpected HTML response from API endpoint (status: ${e.status}, content-type: ${a})`,
      {
        status: e.status,
        contentType: a,
        url: e.url
      }
    );
}
function bo(e) {
  jt(e, { checkSessionExpiry: !0, checkSpaFallthrough: !0 });
}
async function Ja(e, t) {
  const {
    checkSessionExpiry: r = !0,
    checkSpaFallthrough: n = !0,
    ...a
  } = t || {}, o = await fetch(e, {
    // Default to 'no-store' to ensure WebKit/iOS Safari standalone PWAs never serve stale cache
    cache: "no-store",
    ...a
  });
  return (r || n) && jt(o, { checkSessionExpiry: r, checkSpaFallthrough: n }), o;
}
class Ot extends Error {
  constructor(r, n, a) {
    super((a == null ? void 0 : a.message) ?? n);
    H(this, "status");
    H(this, "detail");
    H(this, "url");
    H(this, "body");
    this.name = "HttpApiError", this.status = r, this.detail = n, this.url = a == null ? void 0 : a.url, this.body = a == null ? void 0 : a.body, Object.setPrototypeOf(this, new.target.prototype);
  }
}
function fo(e) {
  return e instanceof Ot || e instanceof Error && e.name === "HttpApiError";
}
function Za(e) {
  if (!e || typeof e != "object")
    return null;
  const t = e;
  if (typeof t.msg != "string" || !t.msg.trim())
    return null;
  const r = t.msg.trim();
  if (Array.isArray(t.loc) && t.loc.length > 0) {
    const n = t.loc.map((a) => String(a)).filter(Boolean).join(".");
    return n ? `${n}: ${r}` : r;
  }
  return r;
}
function Ya(e) {
  const t = e.map(Za).filter((r) => r !== null);
  return t.length > 0 ? t.join("; ") : null;
}
function Xa(e, t = "Request failed") {
  if (typeof e == "string")
    return e.trim() || t;
  if (!e || typeof e != "object")
    return t;
  const r = e;
  if (typeof r.detail == "string" && r.detail.trim())
    return r.detail.trim();
  if (Array.isArray(r.detail)) {
    const n = Ya(r.detail);
    if (n)
      return n;
  }
  return typeof r.message == "string" && r.message.trim() ? r.message.trim() : typeof r.error == "string" && r.error.trim() ? r.error.trim() : t;
}
function Qa(e, t) {
  if (!e || /^https?:\/\//i.test(t))
    return t;
  const r = e.replace(/\/+$/, ""), n = t.startsWith("/") ? t : `/${t}`;
  return `${r}${n}`;
}
function Ft(e) {
  return typeof FormData < "u" && e instanceof FormData;
}
function es(e) {
  return typeof e == "string" || typeof Blob < "u" && e instanceof Blob || typeof URLSearchParams < "u" && e instanceof URLSearchParams || typeof ArrayBuffer < "u" && (e instanceof ArrayBuffer || ArrayBuffer.isView(e)) || typeof ReadableStream < "u" && e instanceof ReadableStream ? !0 : Ft(e);
}
function ts(e, t) {
  const { body: r, headers: n, ...a } = t, o = new Headers(e.defaultHeaders);
  n && new Headers(n).forEach((i, d) => {
    o.set(d, i);
  });
  let l;
  return r != null && (Ft(r) ? (l = r, o.delete("Content-Type")) : es(r) ? l = r : (l = JSON.stringify(r), o.has("Content-Type") || o.set("Content-Type", "application/json"))), {
    credentials: e.credentials,
    checkSessionExpiry: e.checkSessionExpiry ?? !0,
    checkSpaFallthrough: e.checkSpaFallthrough ?? !0,
    ...a,
    headers: o,
    body: l
  };
}
function rs(e, t) {
  const r = e.trim();
  if (!r)
    return;
  if (!(t.includes("json") || r.startsWith("{") || r.startsWith("[")))
    return e;
  try {
    return JSON.parse(r);
  } catch {
    return e;
  }
}
async function ns(e) {
  const t = (e.headers.get("content-type") || "").toLowerCase();
  let r;
  try {
    const o = await e.text();
    r = rs(o, t);
  } catch {
    r = void 0;
  }
  const n = e.statusText || `HTTP ${e.status}`, a = Xa(r, n);
  return new Ot(e.status, a, {
    url: e.url,
    body: r
  });
}
async function as(e) {
  if (e.status === 204 || e.status === 205)
    return;
  const t = await e.text();
  if (!t.trim())
    return;
  const r = (e.headers.get("content-type") || "").toLowerCase();
  return r.includes("json") || !r ? JSON.parse(t) : t;
}
function po(e = {}) {
  const t = e.baseUrl ?? "", r = async (n, a = {}) => {
    const o = Qa(t, n), l = ts(e, a), i = await Ja(o, l);
    if (!i.ok)
      throw await ns(i);
    return as(i);
  };
  return {
    request: r,
    get: (n, a) => r(n, { ...a, method: "GET" }),
    post: (n, a, o) => r(n, { ...o, method: "POST", body: a }),
    put: (n, a, o) => r(n, { ...o, method: "PUT", body: a }),
    patch: (n, a, o) => r(n, { ...o, method: "PATCH", body: a }),
    delete: (n, a) => r(n, { ...a, method: "DELETE" })
  };
}
export {
  cs as APP_THEMES,
  ds as APP_THEME_META,
  Es as ActionTile,
  Ts as AiSynthesizerModal,
  Lt as AlertBanner,
  Rs as AllowanceProgressBar,
  Dt as ApiRoutingError,
  ms as AppHeader,
  us as AppShell,
  bs as BottomNav,
  As as BudgetProgressRow,
  L as Button,
  fs as ChipSelector,
  Ms as CollapsibleSection,
  Ls as ConfirmActionBox,
  ya as DEFAULT_REST_TIMER_PRESETS,
  La as DESKTOP_MEDIA_QUERY,
  $s as DeltaBadge,
  ps as EmptyState,
  hs as FileDropzone,
  gs as FilterChipBar,
  xs as FormField,
  B as GlassCard,
  Ps as GoalProgressCard,
  Ot as HttpApiError,
  Bs as InlineNotesEditor,
  Is as IosInstallBanner,
  _s as KeyValueList,
  zs as LoadMoreFooter,
  ys as LoadingState,
  Ds as MetricHero,
  $t as Modal,
  vs as MultiSegmentBar,
  un as NumberInputDisplay,
  js as NumericKeypadModal,
  ws as OptionCardGroup,
  Os as PaginationBar,
  Us as PayloadViewer,
  Ws as PeriodFilterBar,
  ge as ProgressBar,
  qs as PwaUpdateBanner,
  Ns as RangeSlider,
  Js as RestTimerBar,
  _a as SW_UPDATE_POLL_INTERVAL_MS,
  ks as SearchInput,
  Cs as SectionHeader,
  hn as SegmentedControl,
  vn as SelectInput,
  wn as SelectableCard,
  Zs as SessionExpiredBanner,
  zt as SessionExpiredError,
  Ys as StatCard,
  Te as StatusBadge,
  Xs as SummaryMetricGrid,
  me as THEME_ACTION_TEXT,
  $e as THEME_ACTIVE_TAB,
  Pe as THEME_BOTTOM_NAV_ACTIVE,
  Le as THEME_BRAND_BADGE,
  K as THEME_BUTTON_VARIANT,
  fe as THEME_CALLOUT_BOX,
  Ie as THEME_DROPZONE_ACTIVE,
  O as THEME_FOCUS_BORDER,
  Be as THEME_GLOW_BG,
  pe as THEME_GOAL_GRADIENT,
  _e as THEME_RING_SELECTED,
  be as THEME_SEGMENT_ACTIVE,
  j as THEME_TEXT_COLORS,
  ue as THEME_VALUE_COLORS,
  kn as TactileKeypad,
  Ss as TagPillList,
  Pt as TextArea,
  Ln as TextInput,
  jt as assertApiResponse,
  bo as assertSessionNotExpired,
  Ja as authFetch,
  pn as clampProgressPercent,
  oe as clearBrowserCaches,
  ta as copyToClipboard,
  po as createJsonApiClient,
  Xa as extractFastApiErrorDetail,
  Vs as formatAucklandDate,
  Hs as formatAucklandTime,
  oa as formatBytes,
  Fs as formatCurrency,
  Y as formatRestTime,
  In as getAllowanceThresholdState,
  Gs as getDefaultCustomRange,
  so as initGlobalErrorReporter,
  uo as isApiRoutingError,
  pt as isAuthentikAuthUrl,
  Re as isAuthentikRedirectResponse,
  qa as isCrossOriginUrl,
  fo as isHttpApiError,
  co as isSessionExpiredError,
  mo as isSessionExpiredResponse,
  Ka as isUnexpectedHtmlResponse,
  dn as normalizeSegments,
  Cn as normalizeTagToken,
  ut as readNavigatorOffline,
  lo as registerProductionServiceWorker,
  ft as reportClientError,
  io as requestPersistentStorage,
  qr as resetClientCacheAndReload,
  We as resetMobileViewportZoom,
  Zn as shouldShowIosInstallBanner,
  Mt as unregisterServiceWorkers,
  oo as unregisterStaleServiceWorkers,
  Qs as useAppResumeRefresh,
  Bt as useCopyFeedback,
  eo as useDebouncedValue,
  to as useIsDesktop,
  $a as useMediaQuery,
  ro as useOfflineStatus,
  no as useOffsetPagination,
  ao as usePwaUpdate,
  Ks as useRestTimer
};
//# sourceMappingURL=index.js.map
