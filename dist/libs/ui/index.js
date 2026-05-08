import { n as e, t } from "./server-CtV5FUYw.mjs";
import { Fragment as n, jsx as r, jsxs as i } from "react/jsx-runtime";
import * as a from "react";
import o, { Children as s, Component as c, PureComponent as l, cloneElement as u, createContext as d, createElement as f, forwardRef as p, isValidElement as m, memo as h, useCallback as g, useContext as _, useEffect as v, useImperativeHandle as y, useLayoutEffect as b, useMemo as x, useRef as S, useState as C } from "react";
import * as w from "react-dom";
import T, { createPortal as E } from "react-dom";
//#region \0rolldown/runtime.js
var D = Object.create, O = Object.defineProperty, k = Object.getOwnPropertyDescriptor, ee = Object.getOwnPropertyNames, A = Object.getPrototypeOf, j = Object.prototype.hasOwnProperty, M = (e, t) => () => (t || (e((t = { exports: {} }).exports, t), e = null), t.exports), te = (e, t) => {
	let n = {};
	for (var r in e) O(n, r, {
		get: e[r],
		enumerable: !0
	});
	return t || O(n, Symbol.toStringTag, { value: "Module" }), n;
}, ne = (e, t, n, r) => {
	if (t && typeof t == "object" || typeof t == "function") for (var i = ee(t), a = 0, o = i.length, s; a < o; a++) s = i[a], !j.call(e, s) && s !== n && O(e, s, {
		get: ((e) => t[e]).bind(null, s),
		enumerable: !(r = k(t, s)) || r.enumerable
	});
	return e;
}, N = (e, t, n) => (n = e == null ? {} : D(A(e)), ne(t || !e || !e.__esModule ? O(n, "default", {
	value: e,
	enumerable: !0
}) : n, e)), re = /* @__PURE__ */ ((e) => typeof require < "u" ? require : typeof Proxy < "u" ? new Proxy(e, { get: (e, t) => (typeof require < "u" ? require : e)[t] }) : e)(function(e) {
	if (typeof require < "u") return require.apply(this, arguments);
	throw Error("Calling `require` for \"" + e + "\" in an environment that doesn't expose the `require` function. See https://rolldown.rs/in-depth/bundling-cjs#require-external-modules for more details.");
});
//#endregion
//#region ../../node_modules/clsx/dist/clsx.mjs
function ie(e) {
	var t, n, r = "";
	if (typeof e == "string" || typeof e == "number") r += e;
	else if (typeof e == "object") if (Array.isArray(e)) {
		var i = e.length;
		for (t = 0; t < i; t++) e[t] && (n = ie(e[t])) && (r && (r += " "), r += n);
	} else for (n in e) e[n] && (r && (r += " "), r += n);
	return r;
}
function P() {
	for (var e, t, n = 0, r = "", i = arguments.length; n < i; n++) (e = arguments[n]) && (t = ie(e)) && (r && (r += " "), r += t);
	return r;
}
//#endregion
//#region ../../node_modules/tailwind-merge/dist/bundle-mjs.mjs
var ae = (e, t) => {
	let n = Array(e.length + t.length);
	for (let t = 0; t < e.length; t++) n[t] = e[t];
	for (let r = 0; r < t.length; r++) n[e.length + r] = t[r];
	return n;
}, F = (e, t) => ({
	classGroupId: e,
	validator: t
}), oe = (e = /* @__PURE__ */ new Map(), t = null, n) => ({
	nextPart: e,
	validators: t,
	classGroupId: n
}), se = "-", ce = [], le = "arbitrary..", ue = (e) => {
	let t = pe(e), { conflictingClassGroups: n, conflictingClassGroupModifiers: r } = e;
	return {
		getClassGroupId: (e) => {
			if (e.startsWith("[") && e.endsWith("]")) return fe(e);
			let n = e.split(se);
			return de(n, +(n[0] === "" && n.length > 1), t);
		},
		getConflictingClassGroupIds: (e, t) => {
			if (t) {
				let t = r[e], i = n[e];
				return t ? i ? ae(i, t) : t : i || ce;
			}
			return n[e] || ce;
		}
	};
}, de = (e, t, n) => {
	if (e.length - t === 0) return n.classGroupId;
	let r = e[t], i = n.nextPart.get(r);
	if (i) {
		let n = de(e, t + 1, i);
		if (n) return n;
	}
	let a = n.validators;
	if (a === null) return;
	let o = t === 0 ? e.join(se) : e.slice(t).join(se), s = a.length;
	for (let e = 0; e < s; e++) {
		let t = a[e];
		if (t.validator(o)) return t.classGroupId;
	}
}, fe = (e) => e.slice(1, -1).indexOf(":") === -1 ? void 0 : (() => {
	let t = e.slice(1, -1), n = t.indexOf(":"), r = t.slice(0, n);
	return r ? le + r : void 0;
})(), pe = (e) => {
	let { theme: t, classGroups: n } = e;
	return me(n, t);
}, me = (e, t) => {
	let n = oe();
	for (let r in e) {
		let i = e[r];
		he(i, n, r, t);
	}
	return n;
}, he = (e, t, n, r) => {
	let i = e.length;
	for (let a = 0; a < i; a++) {
		let i = e[a];
		ge(i, t, n, r);
	}
}, ge = (e, t, n, r) => {
	if (typeof e == "string") {
		_e(e, t, n);
		return;
	}
	if (typeof e == "function") {
		ve(e, t, n, r);
		return;
	}
	ye(e, t, n, r);
}, _e = (e, t, n) => {
	let r = e === "" ? t : be(t, e);
	r.classGroupId = n;
}, ve = (e, t, n, r) => {
	if (xe(e)) {
		he(e(r), t, n, r);
		return;
	}
	t.validators === null && (t.validators = []), t.validators.push(F(n, e));
}, ye = (e, t, n, r) => {
	let i = Object.entries(e), a = i.length;
	for (let e = 0; e < a; e++) {
		let [a, o] = i[e];
		he(o, be(t, a), n, r);
	}
}, be = (e, t) => {
	let n = e, r = t.split(se), i = r.length;
	for (let e = 0; e < i; e++) {
		let t = r[e], i = n.nextPart.get(t);
		i || (i = oe(), n.nextPart.set(t, i)), n = i;
	}
	return n;
}, xe = (e) => "isThemeGetter" in e && e.isThemeGetter === !0, Se = (e) => {
	if (e < 1) return {
		get: () => void 0,
		set: () => {}
	};
	let t = 0, n = Object.create(null), r = Object.create(null), i = (i, a) => {
		n[i] = a, t++, t > e && (t = 0, r = n, n = Object.create(null));
	};
	return {
		get(e) {
			let t = n[e];
			if (t !== void 0) return t;
			if ((t = r[e]) !== void 0) return i(e, t), t;
		},
		set(e, t) {
			e in n ? n[e] = t : i(e, t);
		}
	};
}, Ce = "!", we = ":", Te = [], Ee = (e, t, n, r, i) => ({
	modifiers: e,
	hasImportantModifier: t,
	baseClassName: n,
	maybePostfixModifierPosition: r,
	isExternal: i
}), De = (e) => {
	let { prefix: t, experimentalParseClassName: n } = e, r = (e) => {
		let t = [], n = 0, r = 0, i = 0, a, o = e.length;
		for (let s = 0; s < o; s++) {
			let o = e[s];
			if (n === 0 && r === 0) {
				if (o === we) {
					t.push(e.slice(i, s)), i = s + 1;
					continue;
				}
				if (o === "/") {
					a = s;
					continue;
				}
			}
			o === "[" ? n++ : o === "]" ? n-- : o === "(" ? r++ : o === ")" && r--;
		}
		let s = t.length === 0 ? e : e.slice(i), c = s, l = !1;
		s.endsWith(Ce) ? (c = s.slice(0, -1), l = !0) : s.startsWith(Ce) && (c = s.slice(1), l = !0);
		let u = a && a > i ? a - i : void 0;
		return Ee(t, l, c, u);
	};
	if (t) {
		let e = t + we, n = r;
		r = (t) => t.startsWith(e) ? n(t.slice(e.length)) : Ee(Te, !1, t, void 0, !0);
	}
	if (n) {
		let e = r;
		r = (t) => n({
			className: t,
			parseClassName: e
		});
	}
	return r;
}, Oe = (e) => {
	let t = /* @__PURE__ */ new Map();
	return e.orderSensitiveModifiers.forEach((e, n) => {
		t.set(e, 1e6 + n);
	}), (e) => {
		let n = [], r = [];
		for (let i = 0; i < e.length; i++) {
			let a = e[i], o = a[0] === "[", s = t.has(a);
			o || s ? (r.length > 0 && (r.sort(), n.push(...r), r = []), n.push(a)) : r.push(a);
		}
		return r.length > 0 && (r.sort(), n.push(...r)), n;
	};
}, ke = (e) => ({
	cache: Se(e.cacheSize),
	parseClassName: De(e),
	sortModifiers: Oe(e),
	...ue(e)
}), Ae = /\s+/, je = (e, t) => {
	let { parseClassName: n, getClassGroupId: r, getConflictingClassGroupIds: i, sortModifiers: a } = t, o = [], s = e.trim().split(Ae), c = "";
	for (let e = s.length - 1; e >= 0; --e) {
		let t = s[e], { isExternal: l, modifiers: u, hasImportantModifier: d, baseClassName: f, maybePostfixModifierPosition: p } = n(t);
		if (l) {
			c = t + (c.length > 0 ? " " + c : c);
			continue;
		}
		let m = !!p, h = r(m ? f.substring(0, p) : f);
		if (!h) {
			if (!m) {
				c = t + (c.length > 0 ? " " + c : c);
				continue;
			}
			if (h = r(f), !h) {
				c = t + (c.length > 0 ? " " + c : c);
				continue;
			}
			m = !1;
		}
		let g = u.length === 0 ? "" : u.length === 1 ? u[0] : a(u).join(":"), _ = d ? g + Ce : g, v = _ + h;
		if (o.indexOf(v) > -1) continue;
		o.push(v);
		let y = i(h, m);
		for (let e = 0; e < y.length; ++e) {
			let t = y[e];
			o.push(_ + t);
		}
		c = t + (c.length > 0 ? " " + c : c);
	}
	return c;
}, Me = (...e) => {
	let t = 0, n, r, i = "";
	for (; t < e.length;) (n = e[t++]) && (r = Ne(n)) && (i && (i += " "), i += r);
	return i;
}, Ne = (e) => {
	if (typeof e == "string") return e;
	let t, n = "";
	for (let r = 0; r < e.length; r++) e[r] && (t = Ne(e[r])) && (n && (n += " "), n += t);
	return n;
}, Pe = (e, ...t) => {
	let n, r, i, a, o = (o) => (n = ke(t.reduce((e, t) => t(e), e())), r = n.cache.get, i = n.cache.set, a = s, s(o)), s = (e) => {
		let t = r(e);
		if (t) return t;
		let a = je(e, n);
		return i(e, a), a;
	};
	return a = o, (...e) => a(Me(...e));
}, Fe = [], Ie = (e) => {
	let t = (t) => t[e] || Fe;
	return t.isThemeGetter = !0, t;
}, Le = /^\[(?:(\w[\w-]*):)?(.+)\]$/i, Re = /^\((?:(\w[\w-]*):)?(.+)\)$/i, ze = /^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/, Be = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, Ve = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/, He = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix)\(.+\)$/, Ue = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, We = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, Ge = (e) => ze.test(e), I = (e) => !!e && !Number.isNaN(Number(e)), Ke = (e) => !!e && Number.isInteger(Number(e)), qe = (e) => e.endsWith("%") && I(e.slice(0, -1)), Je = (e) => Be.test(e), Ye = () => !0, Xe = (e) => Ve.test(e) && !He.test(e), Ze = () => !1, Qe = (e) => Ue.test(e), $e = (e) => We.test(e), et = (e) => !L(e) && !R(e), tt = (e) => gt(e, bt, Ze), L = (e) => Le.test(e), nt = (e) => gt(e, xt, Xe), rt = (e) => gt(e, St, I), it = (e) => gt(e, wt, Ye), at = (e) => gt(e, Ct, Ze), ot = (e) => gt(e, vt, Ze), st = (e) => gt(e, yt, $e), ct = (e) => gt(e, Tt, Qe), R = (e) => Re.test(e), lt = (e) => _t(e, xt), ut = (e) => _t(e, Ct), dt = (e) => _t(e, vt), ft = (e) => _t(e, bt), pt = (e) => _t(e, yt), mt = (e) => _t(e, Tt, !0), ht = (e) => _t(e, wt, !0), gt = (e, t, n) => {
	let r = Le.exec(e);
	return r ? r[1] ? t(r[1]) : n(r[2]) : !1;
}, _t = (e, t, n = !1) => {
	let r = Re.exec(e);
	return r ? r[1] ? t(r[1]) : n : !1;
}, vt = (e) => e === "position" || e === "percentage", yt = (e) => e === "image" || e === "url", bt = (e) => e === "length" || e === "size" || e === "bg-size", xt = (e) => e === "length", St = (e) => e === "number", Ct = (e) => e === "family-name", wt = (e) => e === "number" || e === "weight", Tt = (e) => e === "shadow", Et = /* @__PURE__ */ Pe(() => {
	let e = Ie("color"), t = Ie("font"), n = Ie("text"), r = Ie("font-weight"), i = Ie("tracking"), a = Ie("leading"), o = Ie("breakpoint"), s = Ie("container"), c = Ie("spacing"), l = Ie("radius"), u = Ie("shadow"), d = Ie("inset-shadow"), f = Ie("text-shadow"), p = Ie("drop-shadow"), m = Ie("blur"), h = Ie("perspective"), g = Ie("aspect"), _ = Ie("ease"), v = Ie("animate"), y = () => [
		"auto",
		"avoid",
		"all",
		"avoid-page",
		"page",
		"left",
		"right",
		"column"
	], b = () => [
		"center",
		"top",
		"bottom",
		"left",
		"right",
		"top-left",
		"left-top",
		"top-right",
		"right-top",
		"bottom-right",
		"right-bottom",
		"bottom-left",
		"left-bottom"
	], x = () => [
		...b(),
		R,
		L
	], S = () => [
		"auto",
		"hidden",
		"clip",
		"visible",
		"scroll"
	], C = () => [
		"auto",
		"contain",
		"none"
	], w = () => [
		R,
		L,
		c
	], T = () => [
		Ge,
		"full",
		"auto",
		...w()
	], E = () => [
		Ke,
		"none",
		"subgrid",
		R,
		L
	], D = () => [
		"auto",
		{ span: [
			"full",
			Ke,
			R,
			L
		] },
		Ke,
		R,
		L
	], O = () => [
		Ke,
		"auto",
		R,
		L
	], k = () => [
		"auto",
		"min",
		"max",
		"fr",
		R,
		L
	], ee = () => [
		"start",
		"end",
		"center",
		"between",
		"around",
		"evenly",
		"stretch",
		"baseline",
		"center-safe",
		"end-safe"
	], A = () => [
		"start",
		"end",
		"center",
		"stretch",
		"center-safe",
		"end-safe"
	], j = () => ["auto", ...w()], M = () => [
		Ge,
		"auto",
		"full",
		"dvw",
		"dvh",
		"lvw",
		"lvh",
		"svw",
		"svh",
		"min",
		"max",
		"fit",
		...w()
	], te = () => [
		Ge,
		"screen",
		"full",
		"dvw",
		"lvw",
		"svw",
		"min",
		"max",
		"fit",
		...w()
	], ne = () => [
		Ge,
		"screen",
		"full",
		"lh",
		"dvh",
		"lvh",
		"svh",
		"min",
		"max",
		"fit",
		...w()
	], N = () => [
		e,
		R,
		L
	], re = () => [
		...b(),
		dt,
		ot,
		{ position: [R, L] }
	], ie = () => ["no-repeat", { repeat: [
		"",
		"x",
		"y",
		"space",
		"round"
	] }], P = () => [
		"auto",
		"cover",
		"contain",
		ft,
		tt,
		{ size: [R, L] }
	], ae = () => [
		qe,
		lt,
		nt
	], F = () => [
		"",
		"none",
		"full",
		l,
		R,
		L
	], oe = () => [
		"",
		I,
		lt,
		nt
	], se = () => [
		"solid",
		"dashed",
		"dotted",
		"double"
	], ce = () => [
		"normal",
		"multiply",
		"screen",
		"overlay",
		"darken",
		"lighten",
		"color-dodge",
		"color-burn",
		"hard-light",
		"soft-light",
		"difference",
		"exclusion",
		"hue",
		"saturation",
		"color",
		"luminosity"
	], le = () => [
		I,
		qe,
		dt,
		ot
	], ue = () => [
		"",
		"none",
		m,
		R,
		L
	], de = () => [
		"none",
		I,
		R,
		L
	], fe = () => [
		"none",
		I,
		R,
		L
	], pe = () => [
		I,
		R,
		L
	], me = () => [
		Ge,
		"full",
		...w()
	];
	return {
		cacheSize: 500,
		theme: {
			animate: [
				"spin",
				"ping",
				"pulse",
				"bounce"
			],
			aspect: ["video"],
			blur: [Je],
			breakpoint: [Je],
			color: [Ye],
			container: [Je],
			"drop-shadow": [Je],
			ease: [
				"in",
				"out",
				"in-out"
			],
			font: [et],
			"font-weight": [
				"thin",
				"extralight",
				"light",
				"normal",
				"medium",
				"semibold",
				"bold",
				"extrabold",
				"black"
			],
			"inset-shadow": [Je],
			leading: [
				"none",
				"tight",
				"snug",
				"normal",
				"relaxed",
				"loose"
			],
			perspective: [
				"dramatic",
				"near",
				"normal",
				"midrange",
				"distant",
				"none"
			],
			radius: [Je],
			shadow: [Je],
			spacing: ["px", I],
			text: [Je],
			"text-shadow": [Je],
			tracking: [
				"tighter",
				"tight",
				"normal",
				"wide",
				"wider",
				"widest"
			]
		},
		classGroups: {
			aspect: [{ aspect: [
				"auto",
				"square",
				Ge,
				L,
				R,
				g
			] }],
			container: ["container"],
			columns: [{ columns: [
				I,
				L,
				R,
				s
			] }],
			"break-after": [{ "break-after": y() }],
			"break-before": [{ "break-before": y() }],
			"break-inside": [{ "break-inside": [
				"auto",
				"avoid",
				"avoid-page",
				"avoid-column"
			] }],
			"box-decoration": [{ "box-decoration": ["slice", "clone"] }],
			box: [{ box: ["border", "content"] }],
			display: [
				"block",
				"inline-block",
				"inline",
				"flex",
				"inline-flex",
				"table",
				"inline-table",
				"table-caption",
				"table-cell",
				"table-column",
				"table-column-group",
				"table-footer-group",
				"table-header-group",
				"table-row-group",
				"table-row",
				"flow-root",
				"grid",
				"inline-grid",
				"contents",
				"list-item",
				"hidden"
			],
			sr: ["sr-only", "not-sr-only"],
			float: [{ float: [
				"right",
				"left",
				"none",
				"start",
				"end"
			] }],
			clear: [{ clear: [
				"left",
				"right",
				"both",
				"none",
				"start",
				"end"
			] }],
			isolation: ["isolate", "isolation-auto"],
			"object-fit": [{ object: [
				"contain",
				"cover",
				"fill",
				"none",
				"scale-down"
			] }],
			"object-position": [{ object: x() }],
			overflow: [{ overflow: S() }],
			"overflow-x": [{ "overflow-x": S() }],
			"overflow-y": [{ "overflow-y": S() }],
			overscroll: [{ overscroll: C() }],
			"overscroll-x": [{ "overscroll-x": C() }],
			"overscroll-y": [{ "overscroll-y": C() }],
			position: [
				"static",
				"fixed",
				"absolute",
				"relative",
				"sticky"
			],
			inset: [{ inset: T() }],
			"inset-x": [{ "inset-x": T() }],
			"inset-y": [{ "inset-y": T() }],
			start: [{
				"inset-s": T(),
				start: T()
			}],
			end: [{
				"inset-e": T(),
				end: T()
			}],
			"inset-bs": [{ "inset-bs": T() }],
			"inset-be": [{ "inset-be": T() }],
			top: [{ top: T() }],
			right: [{ right: T() }],
			bottom: [{ bottom: T() }],
			left: [{ left: T() }],
			visibility: [
				"visible",
				"invisible",
				"collapse"
			],
			z: [{ z: [
				Ke,
				"auto",
				R,
				L
			] }],
			basis: [{ basis: [
				Ge,
				"full",
				"auto",
				s,
				...w()
			] }],
			"flex-direction": [{ flex: [
				"row",
				"row-reverse",
				"col",
				"col-reverse"
			] }],
			"flex-wrap": [{ flex: [
				"nowrap",
				"wrap",
				"wrap-reverse"
			] }],
			flex: [{ flex: [
				I,
				Ge,
				"auto",
				"initial",
				"none",
				L
			] }],
			grow: [{ grow: [
				"",
				I,
				R,
				L
			] }],
			shrink: [{ shrink: [
				"",
				I,
				R,
				L
			] }],
			order: [{ order: [
				Ke,
				"first",
				"last",
				"none",
				R,
				L
			] }],
			"grid-cols": [{ "grid-cols": E() }],
			"col-start-end": [{ col: D() }],
			"col-start": [{ "col-start": O() }],
			"col-end": [{ "col-end": O() }],
			"grid-rows": [{ "grid-rows": E() }],
			"row-start-end": [{ row: D() }],
			"row-start": [{ "row-start": O() }],
			"row-end": [{ "row-end": O() }],
			"grid-flow": [{ "grid-flow": [
				"row",
				"col",
				"dense",
				"row-dense",
				"col-dense"
			] }],
			"auto-cols": [{ "auto-cols": k() }],
			"auto-rows": [{ "auto-rows": k() }],
			gap: [{ gap: w() }],
			"gap-x": [{ "gap-x": w() }],
			"gap-y": [{ "gap-y": w() }],
			"justify-content": [{ justify: [...ee(), "normal"] }],
			"justify-items": [{ "justify-items": [...A(), "normal"] }],
			"justify-self": [{ "justify-self": ["auto", ...A()] }],
			"align-content": [{ content: ["normal", ...ee()] }],
			"align-items": [{ items: [...A(), { baseline: ["", "last"] }] }],
			"align-self": [{ self: [
				"auto",
				...A(),
				{ baseline: ["", "last"] }
			] }],
			"place-content": [{ "place-content": ee() }],
			"place-items": [{ "place-items": [...A(), "baseline"] }],
			"place-self": [{ "place-self": ["auto", ...A()] }],
			p: [{ p: w() }],
			px: [{ px: w() }],
			py: [{ py: w() }],
			ps: [{ ps: w() }],
			pe: [{ pe: w() }],
			pbs: [{ pbs: w() }],
			pbe: [{ pbe: w() }],
			pt: [{ pt: w() }],
			pr: [{ pr: w() }],
			pb: [{ pb: w() }],
			pl: [{ pl: w() }],
			m: [{ m: j() }],
			mx: [{ mx: j() }],
			my: [{ my: j() }],
			ms: [{ ms: j() }],
			me: [{ me: j() }],
			mbs: [{ mbs: j() }],
			mbe: [{ mbe: j() }],
			mt: [{ mt: j() }],
			mr: [{ mr: j() }],
			mb: [{ mb: j() }],
			ml: [{ ml: j() }],
			"space-x": [{ "space-x": w() }],
			"space-x-reverse": ["space-x-reverse"],
			"space-y": [{ "space-y": w() }],
			"space-y-reverse": ["space-y-reverse"],
			size: [{ size: M() }],
			"inline-size": [{ inline: ["auto", ...te()] }],
			"min-inline-size": [{ "min-inline": ["auto", ...te()] }],
			"max-inline-size": [{ "max-inline": ["none", ...te()] }],
			"block-size": [{ block: ["auto", ...ne()] }],
			"min-block-size": [{ "min-block": ["auto", ...ne()] }],
			"max-block-size": [{ "max-block": ["none", ...ne()] }],
			w: [{ w: [
				s,
				"screen",
				...M()
			] }],
			"min-w": [{ "min-w": [
				s,
				"screen",
				"none",
				...M()
			] }],
			"max-w": [{ "max-w": [
				s,
				"screen",
				"none",
				"prose",
				{ screen: [o] },
				...M()
			] }],
			h: [{ h: [
				"screen",
				"lh",
				...M()
			] }],
			"min-h": [{ "min-h": [
				"screen",
				"lh",
				"none",
				...M()
			] }],
			"max-h": [{ "max-h": [
				"screen",
				"lh",
				...M()
			] }],
			"font-size": [{ text: [
				"base",
				n,
				lt,
				nt
			] }],
			"font-smoothing": ["antialiased", "subpixel-antialiased"],
			"font-style": ["italic", "not-italic"],
			"font-weight": [{ font: [
				r,
				ht,
				it
			] }],
			"font-stretch": [{ "font-stretch": [
				"ultra-condensed",
				"extra-condensed",
				"condensed",
				"semi-condensed",
				"normal",
				"semi-expanded",
				"expanded",
				"extra-expanded",
				"ultra-expanded",
				qe,
				L
			] }],
			"font-family": [{ font: [
				ut,
				at,
				t
			] }],
			"font-features": [{ "font-features": [L] }],
			"fvn-normal": ["normal-nums"],
			"fvn-ordinal": ["ordinal"],
			"fvn-slashed-zero": ["slashed-zero"],
			"fvn-figure": ["lining-nums", "oldstyle-nums"],
			"fvn-spacing": ["proportional-nums", "tabular-nums"],
			"fvn-fraction": ["diagonal-fractions", "stacked-fractions"],
			tracking: [{ tracking: [
				i,
				R,
				L
			] }],
			"line-clamp": [{ "line-clamp": [
				I,
				"none",
				R,
				rt
			] }],
			leading: [{ leading: [a, ...w()] }],
			"list-image": [{ "list-image": [
				"none",
				R,
				L
			] }],
			"list-style-position": [{ list: ["inside", "outside"] }],
			"list-style-type": [{ list: [
				"disc",
				"decimal",
				"none",
				R,
				L
			] }],
			"text-alignment": [{ text: [
				"left",
				"center",
				"right",
				"justify",
				"start",
				"end"
			] }],
			"placeholder-color": [{ placeholder: N() }],
			"text-color": [{ text: N() }],
			"text-decoration": [
				"underline",
				"overline",
				"line-through",
				"no-underline"
			],
			"text-decoration-style": [{ decoration: [...se(), "wavy"] }],
			"text-decoration-thickness": [{ decoration: [
				I,
				"from-font",
				"auto",
				R,
				nt
			] }],
			"text-decoration-color": [{ decoration: N() }],
			"underline-offset": [{ "underline-offset": [
				I,
				"auto",
				R,
				L
			] }],
			"text-transform": [
				"uppercase",
				"lowercase",
				"capitalize",
				"normal-case"
			],
			"text-overflow": [
				"truncate",
				"text-ellipsis",
				"text-clip"
			],
			"text-wrap": [{ text: [
				"wrap",
				"nowrap",
				"balance",
				"pretty"
			] }],
			indent: [{ indent: w() }],
			"vertical-align": [{ align: [
				"baseline",
				"top",
				"middle",
				"bottom",
				"text-top",
				"text-bottom",
				"sub",
				"super",
				R,
				L
			] }],
			whitespace: [{ whitespace: [
				"normal",
				"nowrap",
				"pre",
				"pre-line",
				"pre-wrap",
				"break-spaces"
			] }],
			break: [{ break: [
				"normal",
				"words",
				"all",
				"keep"
			] }],
			wrap: [{ wrap: [
				"break-word",
				"anywhere",
				"normal"
			] }],
			hyphens: [{ hyphens: [
				"none",
				"manual",
				"auto"
			] }],
			content: [{ content: [
				"none",
				R,
				L
			] }],
			"bg-attachment": [{ bg: [
				"fixed",
				"local",
				"scroll"
			] }],
			"bg-clip": [{ "bg-clip": [
				"border",
				"padding",
				"content",
				"text"
			] }],
			"bg-origin": [{ "bg-origin": [
				"border",
				"padding",
				"content"
			] }],
			"bg-position": [{ bg: re() }],
			"bg-repeat": [{ bg: ie() }],
			"bg-size": [{ bg: P() }],
			"bg-image": [{ bg: [
				"none",
				{
					linear: [
						{ to: [
							"t",
							"tr",
							"r",
							"br",
							"b",
							"bl",
							"l",
							"tl"
						] },
						Ke,
						R,
						L
					],
					radial: [
						"",
						R,
						L
					],
					conic: [
						Ke,
						R,
						L
					]
				},
				pt,
				st
			] }],
			"bg-color": [{ bg: N() }],
			"gradient-from-pos": [{ from: ae() }],
			"gradient-via-pos": [{ via: ae() }],
			"gradient-to-pos": [{ to: ae() }],
			"gradient-from": [{ from: N() }],
			"gradient-via": [{ via: N() }],
			"gradient-to": [{ to: N() }],
			rounded: [{ rounded: F() }],
			"rounded-s": [{ "rounded-s": F() }],
			"rounded-e": [{ "rounded-e": F() }],
			"rounded-t": [{ "rounded-t": F() }],
			"rounded-r": [{ "rounded-r": F() }],
			"rounded-b": [{ "rounded-b": F() }],
			"rounded-l": [{ "rounded-l": F() }],
			"rounded-ss": [{ "rounded-ss": F() }],
			"rounded-se": [{ "rounded-se": F() }],
			"rounded-ee": [{ "rounded-ee": F() }],
			"rounded-es": [{ "rounded-es": F() }],
			"rounded-tl": [{ "rounded-tl": F() }],
			"rounded-tr": [{ "rounded-tr": F() }],
			"rounded-br": [{ "rounded-br": F() }],
			"rounded-bl": [{ "rounded-bl": F() }],
			"border-w": [{ border: oe() }],
			"border-w-x": [{ "border-x": oe() }],
			"border-w-y": [{ "border-y": oe() }],
			"border-w-s": [{ "border-s": oe() }],
			"border-w-e": [{ "border-e": oe() }],
			"border-w-bs": [{ "border-bs": oe() }],
			"border-w-be": [{ "border-be": oe() }],
			"border-w-t": [{ "border-t": oe() }],
			"border-w-r": [{ "border-r": oe() }],
			"border-w-b": [{ "border-b": oe() }],
			"border-w-l": [{ "border-l": oe() }],
			"divide-x": [{ "divide-x": oe() }],
			"divide-x-reverse": ["divide-x-reverse"],
			"divide-y": [{ "divide-y": oe() }],
			"divide-y-reverse": ["divide-y-reverse"],
			"border-style": [{ border: [
				...se(),
				"hidden",
				"none"
			] }],
			"divide-style": [{ divide: [
				...se(),
				"hidden",
				"none"
			] }],
			"border-color": [{ border: N() }],
			"border-color-x": [{ "border-x": N() }],
			"border-color-y": [{ "border-y": N() }],
			"border-color-s": [{ "border-s": N() }],
			"border-color-e": [{ "border-e": N() }],
			"border-color-bs": [{ "border-bs": N() }],
			"border-color-be": [{ "border-be": N() }],
			"border-color-t": [{ "border-t": N() }],
			"border-color-r": [{ "border-r": N() }],
			"border-color-b": [{ "border-b": N() }],
			"border-color-l": [{ "border-l": N() }],
			"divide-color": [{ divide: N() }],
			"outline-style": [{ outline: [
				...se(),
				"none",
				"hidden"
			] }],
			"outline-offset": [{ "outline-offset": [
				I,
				R,
				L
			] }],
			"outline-w": [{ outline: [
				"",
				I,
				lt,
				nt
			] }],
			"outline-color": [{ outline: N() }],
			shadow: [{ shadow: [
				"",
				"none",
				u,
				mt,
				ct
			] }],
			"shadow-color": [{ shadow: N() }],
			"inset-shadow": [{ "inset-shadow": [
				"none",
				d,
				mt,
				ct
			] }],
			"inset-shadow-color": [{ "inset-shadow": N() }],
			"ring-w": [{ ring: oe() }],
			"ring-w-inset": ["ring-inset"],
			"ring-color": [{ ring: N() }],
			"ring-offset-w": [{ "ring-offset": [I, nt] }],
			"ring-offset-color": [{ "ring-offset": N() }],
			"inset-ring-w": [{ "inset-ring": oe() }],
			"inset-ring-color": [{ "inset-ring": N() }],
			"text-shadow": [{ "text-shadow": [
				"none",
				f,
				mt,
				ct
			] }],
			"text-shadow-color": [{ "text-shadow": N() }],
			opacity: [{ opacity: [
				I,
				R,
				L
			] }],
			"mix-blend": [{ "mix-blend": [
				...ce(),
				"plus-darker",
				"plus-lighter"
			] }],
			"bg-blend": [{ "bg-blend": ce() }],
			"mask-clip": [{ "mask-clip": [
				"border",
				"padding",
				"content",
				"fill",
				"stroke",
				"view"
			] }, "mask-no-clip"],
			"mask-composite": [{ mask: [
				"add",
				"subtract",
				"intersect",
				"exclude"
			] }],
			"mask-image-linear-pos": [{ "mask-linear": [I] }],
			"mask-image-linear-from-pos": [{ "mask-linear-from": le() }],
			"mask-image-linear-to-pos": [{ "mask-linear-to": le() }],
			"mask-image-linear-from-color": [{ "mask-linear-from": N() }],
			"mask-image-linear-to-color": [{ "mask-linear-to": N() }],
			"mask-image-t-from-pos": [{ "mask-t-from": le() }],
			"mask-image-t-to-pos": [{ "mask-t-to": le() }],
			"mask-image-t-from-color": [{ "mask-t-from": N() }],
			"mask-image-t-to-color": [{ "mask-t-to": N() }],
			"mask-image-r-from-pos": [{ "mask-r-from": le() }],
			"mask-image-r-to-pos": [{ "mask-r-to": le() }],
			"mask-image-r-from-color": [{ "mask-r-from": N() }],
			"mask-image-r-to-color": [{ "mask-r-to": N() }],
			"mask-image-b-from-pos": [{ "mask-b-from": le() }],
			"mask-image-b-to-pos": [{ "mask-b-to": le() }],
			"mask-image-b-from-color": [{ "mask-b-from": N() }],
			"mask-image-b-to-color": [{ "mask-b-to": N() }],
			"mask-image-l-from-pos": [{ "mask-l-from": le() }],
			"mask-image-l-to-pos": [{ "mask-l-to": le() }],
			"mask-image-l-from-color": [{ "mask-l-from": N() }],
			"mask-image-l-to-color": [{ "mask-l-to": N() }],
			"mask-image-x-from-pos": [{ "mask-x-from": le() }],
			"mask-image-x-to-pos": [{ "mask-x-to": le() }],
			"mask-image-x-from-color": [{ "mask-x-from": N() }],
			"mask-image-x-to-color": [{ "mask-x-to": N() }],
			"mask-image-y-from-pos": [{ "mask-y-from": le() }],
			"mask-image-y-to-pos": [{ "mask-y-to": le() }],
			"mask-image-y-from-color": [{ "mask-y-from": N() }],
			"mask-image-y-to-color": [{ "mask-y-to": N() }],
			"mask-image-radial": [{ "mask-radial": [R, L] }],
			"mask-image-radial-from-pos": [{ "mask-radial-from": le() }],
			"mask-image-radial-to-pos": [{ "mask-radial-to": le() }],
			"mask-image-radial-from-color": [{ "mask-radial-from": N() }],
			"mask-image-radial-to-color": [{ "mask-radial-to": N() }],
			"mask-image-radial-shape": [{ "mask-radial": ["circle", "ellipse"] }],
			"mask-image-radial-size": [{ "mask-radial": [{
				closest: ["side", "corner"],
				farthest: ["side", "corner"]
			}] }],
			"mask-image-radial-pos": [{ "mask-radial-at": b() }],
			"mask-image-conic-pos": [{ "mask-conic": [I] }],
			"mask-image-conic-from-pos": [{ "mask-conic-from": le() }],
			"mask-image-conic-to-pos": [{ "mask-conic-to": le() }],
			"mask-image-conic-from-color": [{ "mask-conic-from": N() }],
			"mask-image-conic-to-color": [{ "mask-conic-to": N() }],
			"mask-mode": [{ mask: [
				"alpha",
				"luminance",
				"match"
			] }],
			"mask-origin": [{ "mask-origin": [
				"border",
				"padding",
				"content",
				"fill",
				"stroke",
				"view"
			] }],
			"mask-position": [{ mask: re() }],
			"mask-repeat": [{ mask: ie() }],
			"mask-size": [{ mask: P() }],
			"mask-type": [{ "mask-type": ["alpha", "luminance"] }],
			"mask-image": [{ mask: [
				"none",
				R,
				L
			] }],
			filter: [{ filter: [
				"",
				"none",
				R,
				L
			] }],
			blur: [{ blur: ue() }],
			brightness: [{ brightness: [
				I,
				R,
				L
			] }],
			contrast: [{ contrast: [
				I,
				R,
				L
			] }],
			"drop-shadow": [{ "drop-shadow": [
				"",
				"none",
				p,
				mt,
				ct
			] }],
			"drop-shadow-color": [{ "drop-shadow": N() }],
			grayscale: [{ grayscale: [
				"",
				I,
				R,
				L
			] }],
			"hue-rotate": [{ "hue-rotate": [
				I,
				R,
				L
			] }],
			invert: [{ invert: [
				"",
				I,
				R,
				L
			] }],
			saturate: [{ saturate: [
				I,
				R,
				L
			] }],
			sepia: [{ sepia: [
				"",
				I,
				R,
				L
			] }],
			"backdrop-filter": [{ "backdrop-filter": [
				"",
				"none",
				R,
				L
			] }],
			"backdrop-blur": [{ "backdrop-blur": ue() }],
			"backdrop-brightness": [{ "backdrop-brightness": [
				I,
				R,
				L
			] }],
			"backdrop-contrast": [{ "backdrop-contrast": [
				I,
				R,
				L
			] }],
			"backdrop-grayscale": [{ "backdrop-grayscale": [
				"",
				I,
				R,
				L
			] }],
			"backdrop-hue-rotate": [{ "backdrop-hue-rotate": [
				I,
				R,
				L
			] }],
			"backdrop-invert": [{ "backdrop-invert": [
				"",
				I,
				R,
				L
			] }],
			"backdrop-opacity": [{ "backdrop-opacity": [
				I,
				R,
				L
			] }],
			"backdrop-saturate": [{ "backdrop-saturate": [
				I,
				R,
				L
			] }],
			"backdrop-sepia": [{ "backdrop-sepia": [
				"",
				I,
				R,
				L
			] }],
			"border-collapse": [{ border: ["collapse", "separate"] }],
			"border-spacing": [{ "border-spacing": w() }],
			"border-spacing-x": [{ "border-spacing-x": w() }],
			"border-spacing-y": [{ "border-spacing-y": w() }],
			"table-layout": [{ table: ["auto", "fixed"] }],
			caption: [{ caption: ["top", "bottom"] }],
			transition: [{ transition: [
				"",
				"all",
				"colors",
				"opacity",
				"shadow",
				"transform",
				"none",
				R,
				L
			] }],
			"transition-behavior": [{ transition: ["normal", "discrete"] }],
			duration: [{ duration: [
				I,
				"initial",
				R,
				L
			] }],
			ease: [{ ease: [
				"linear",
				"initial",
				_,
				R,
				L
			] }],
			delay: [{ delay: [
				I,
				R,
				L
			] }],
			animate: [{ animate: [
				"none",
				v,
				R,
				L
			] }],
			backface: [{ backface: ["hidden", "visible"] }],
			perspective: [{ perspective: [
				h,
				R,
				L
			] }],
			"perspective-origin": [{ "perspective-origin": x() }],
			rotate: [{ rotate: de() }],
			"rotate-x": [{ "rotate-x": de() }],
			"rotate-y": [{ "rotate-y": de() }],
			"rotate-z": [{ "rotate-z": de() }],
			scale: [{ scale: fe() }],
			"scale-x": [{ "scale-x": fe() }],
			"scale-y": [{ "scale-y": fe() }],
			"scale-z": [{ "scale-z": fe() }],
			"scale-3d": ["scale-3d"],
			skew: [{ skew: pe() }],
			"skew-x": [{ "skew-x": pe() }],
			"skew-y": [{ "skew-y": pe() }],
			transform: [{ transform: [
				R,
				L,
				"",
				"none",
				"gpu",
				"cpu"
			] }],
			"transform-origin": [{ origin: x() }],
			"transform-style": [{ transform: ["3d", "flat"] }],
			translate: [{ translate: me() }],
			"translate-x": [{ "translate-x": me() }],
			"translate-y": [{ "translate-y": me() }],
			"translate-z": [{ "translate-z": me() }],
			"translate-none": ["translate-none"],
			accent: [{ accent: N() }],
			appearance: [{ appearance: ["none", "auto"] }],
			"caret-color": [{ caret: N() }],
			"color-scheme": [{ scheme: [
				"normal",
				"dark",
				"light",
				"light-dark",
				"only-dark",
				"only-light"
			] }],
			cursor: [{ cursor: [
				"auto",
				"default",
				"pointer",
				"wait",
				"text",
				"move",
				"help",
				"not-allowed",
				"none",
				"context-menu",
				"progress",
				"cell",
				"crosshair",
				"vertical-text",
				"alias",
				"copy",
				"no-drop",
				"grab",
				"grabbing",
				"all-scroll",
				"col-resize",
				"row-resize",
				"n-resize",
				"e-resize",
				"s-resize",
				"w-resize",
				"ne-resize",
				"nw-resize",
				"se-resize",
				"sw-resize",
				"ew-resize",
				"ns-resize",
				"nesw-resize",
				"nwse-resize",
				"zoom-in",
				"zoom-out",
				R,
				L
			] }],
			"field-sizing": [{ "field-sizing": ["fixed", "content"] }],
			"pointer-events": [{ "pointer-events": ["auto", "none"] }],
			resize: [{ resize: [
				"none",
				"",
				"y",
				"x"
			] }],
			"scroll-behavior": [{ scroll: ["auto", "smooth"] }],
			"scroll-m": [{ "scroll-m": w() }],
			"scroll-mx": [{ "scroll-mx": w() }],
			"scroll-my": [{ "scroll-my": w() }],
			"scroll-ms": [{ "scroll-ms": w() }],
			"scroll-me": [{ "scroll-me": w() }],
			"scroll-mbs": [{ "scroll-mbs": w() }],
			"scroll-mbe": [{ "scroll-mbe": w() }],
			"scroll-mt": [{ "scroll-mt": w() }],
			"scroll-mr": [{ "scroll-mr": w() }],
			"scroll-mb": [{ "scroll-mb": w() }],
			"scroll-ml": [{ "scroll-ml": w() }],
			"scroll-p": [{ "scroll-p": w() }],
			"scroll-px": [{ "scroll-px": w() }],
			"scroll-py": [{ "scroll-py": w() }],
			"scroll-ps": [{ "scroll-ps": w() }],
			"scroll-pe": [{ "scroll-pe": w() }],
			"scroll-pbs": [{ "scroll-pbs": w() }],
			"scroll-pbe": [{ "scroll-pbe": w() }],
			"scroll-pt": [{ "scroll-pt": w() }],
			"scroll-pr": [{ "scroll-pr": w() }],
			"scroll-pb": [{ "scroll-pb": w() }],
			"scroll-pl": [{ "scroll-pl": w() }],
			"snap-align": [{ snap: [
				"start",
				"end",
				"center",
				"align-none"
			] }],
			"snap-stop": [{ snap: ["normal", "always"] }],
			"snap-type": [{ snap: [
				"none",
				"x",
				"y",
				"both"
			] }],
			"snap-strictness": [{ snap: ["mandatory", "proximity"] }],
			touch: [{ touch: [
				"auto",
				"none",
				"manipulation"
			] }],
			"touch-x": [{ "touch-pan": [
				"x",
				"left",
				"right"
			] }],
			"touch-y": [{ "touch-pan": [
				"y",
				"up",
				"down"
			] }],
			"touch-pz": ["touch-pinch-zoom"],
			select: [{ select: [
				"none",
				"text",
				"all",
				"auto"
			] }],
			"will-change": [{ "will-change": [
				"auto",
				"scroll",
				"contents",
				"transform",
				R,
				L
			] }],
			fill: [{ fill: ["none", ...N()] }],
			"stroke-w": [{ stroke: [
				I,
				lt,
				nt,
				rt
			] }],
			stroke: [{ stroke: ["none", ...N()] }],
			"forced-color-adjust": [{ "forced-color-adjust": ["auto", "none"] }]
		},
		conflictingClassGroups: {
			overflow: ["overflow-x", "overflow-y"],
			overscroll: ["overscroll-x", "overscroll-y"],
			inset: [
				"inset-x",
				"inset-y",
				"inset-bs",
				"inset-be",
				"start",
				"end",
				"top",
				"right",
				"bottom",
				"left"
			],
			"inset-x": ["right", "left"],
			"inset-y": ["top", "bottom"],
			flex: [
				"basis",
				"grow",
				"shrink"
			],
			gap: ["gap-x", "gap-y"],
			p: [
				"px",
				"py",
				"ps",
				"pe",
				"pbs",
				"pbe",
				"pt",
				"pr",
				"pb",
				"pl"
			],
			px: ["pr", "pl"],
			py: ["pt", "pb"],
			m: [
				"mx",
				"my",
				"ms",
				"me",
				"mbs",
				"mbe",
				"mt",
				"mr",
				"mb",
				"ml"
			],
			mx: ["mr", "ml"],
			my: ["mt", "mb"],
			size: ["w", "h"],
			"font-size": ["leading"],
			"fvn-normal": [
				"fvn-ordinal",
				"fvn-slashed-zero",
				"fvn-figure",
				"fvn-spacing",
				"fvn-fraction"
			],
			"fvn-ordinal": ["fvn-normal"],
			"fvn-slashed-zero": ["fvn-normal"],
			"fvn-figure": ["fvn-normal"],
			"fvn-spacing": ["fvn-normal"],
			"fvn-fraction": ["fvn-normal"],
			"line-clamp": ["display", "overflow"],
			rounded: [
				"rounded-s",
				"rounded-e",
				"rounded-t",
				"rounded-r",
				"rounded-b",
				"rounded-l",
				"rounded-ss",
				"rounded-se",
				"rounded-ee",
				"rounded-es",
				"rounded-tl",
				"rounded-tr",
				"rounded-br",
				"rounded-bl"
			],
			"rounded-s": ["rounded-ss", "rounded-es"],
			"rounded-e": ["rounded-se", "rounded-ee"],
			"rounded-t": ["rounded-tl", "rounded-tr"],
			"rounded-r": ["rounded-tr", "rounded-br"],
			"rounded-b": ["rounded-br", "rounded-bl"],
			"rounded-l": ["rounded-tl", "rounded-bl"],
			"border-spacing": ["border-spacing-x", "border-spacing-y"],
			"border-w": [
				"border-w-x",
				"border-w-y",
				"border-w-s",
				"border-w-e",
				"border-w-bs",
				"border-w-be",
				"border-w-t",
				"border-w-r",
				"border-w-b",
				"border-w-l"
			],
			"border-w-x": ["border-w-r", "border-w-l"],
			"border-w-y": ["border-w-t", "border-w-b"],
			"border-color": [
				"border-color-x",
				"border-color-y",
				"border-color-s",
				"border-color-e",
				"border-color-bs",
				"border-color-be",
				"border-color-t",
				"border-color-r",
				"border-color-b",
				"border-color-l"
			],
			"border-color-x": ["border-color-r", "border-color-l"],
			"border-color-y": ["border-color-t", "border-color-b"],
			translate: [
				"translate-x",
				"translate-y",
				"translate-none"
			],
			"translate-none": [
				"translate",
				"translate-x",
				"translate-y",
				"translate-z"
			],
			"scroll-m": [
				"scroll-mx",
				"scroll-my",
				"scroll-ms",
				"scroll-me",
				"scroll-mbs",
				"scroll-mbe",
				"scroll-mt",
				"scroll-mr",
				"scroll-mb",
				"scroll-ml"
			],
			"scroll-mx": ["scroll-mr", "scroll-ml"],
			"scroll-my": ["scroll-mt", "scroll-mb"],
			"scroll-p": [
				"scroll-px",
				"scroll-py",
				"scroll-ps",
				"scroll-pe",
				"scroll-pbs",
				"scroll-pbe",
				"scroll-pt",
				"scroll-pr",
				"scroll-pb",
				"scroll-pl"
			],
			"scroll-px": ["scroll-pr", "scroll-pl"],
			"scroll-py": ["scroll-pt", "scroll-pb"],
			touch: [
				"touch-x",
				"touch-y",
				"touch-pz"
			],
			"touch-x": ["touch"],
			"touch-y": ["touch"],
			"touch-pz": ["touch"]
		},
		conflictingClassGroupModifiers: { "font-size": ["leading"] },
		orderSensitiveModifiers: [
			"*",
			"**",
			"after",
			"backdrop",
			"before",
			"details-content",
			"file",
			"first-letter",
			"first-line",
			"marker",
			"placeholder",
			"selection"
		]
	};
});
//#endregion
//#region src/lib/utils/utils.ts
function z(...e) {
	return Et(P(e));
}
//#endregion
//#region ../../node_modules/@radix-ui/react-context/dist/index.mjs
function Dt(e, t = []) {
	let n = [];
	function i(t, i) {
		let o = a.createContext(i);
		o.displayName = t + "Context";
		let s = n.length;
		n = [...n, i];
		let c = (t) => {
			let { scope: n, children: i, ...c } = t, l = n?.[e]?.[s] || o, u = a.useMemo(() => c, Object.values(c));
			return /* @__PURE__ */ r(l.Provider, {
				value: u,
				children: i
			});
		};
		c.displayName = t + "Provider";
		function l(n, r) {
			let c = r?.[e]?.[s] || o, l = a.useContext(c);
			if (l) return l;
			if (i !== void 0) return i;
			throw Error(`\`${n}\` must be used within \`${t}\``);
		}
		return [c, l];
	}
	let o = () => {
		let t = n.map((e) => a.createContext(e));
		return function(n) {
			let r = n?.[e] || t;
			return a.useMemo(() => ({ [`__scope${e}`]: {
				...n,
				[e]: r
			} }), [n, r]);
		};
	};
	return o.scopeName = e, [i, Ot(o, ...t)];
}
function Ot(...e) {
	let t = e[0];
	if (e.length === 1) return t;
	let n = () => {
		let n = e.map((e) => ({
			useScope: e(),
			scopeName: e.scopeName
		}));
		return function(e) {
			let r = n.reduce((t, { useScope: n, scopeName: r }) => {
				let i = n(e)[`__scope${r}`];
				return {
					...t,
					...i
				};
			}, {});
			return a.useMemo(() => ({ [`__scope${t.scopeName}`]: r }), [r]);
		};
	};
	return n.scopeName = t.scopeName, n;
}
//#endregion
//#region ../../node_modules/@radix-ui/react-use-callback-ref/dist/index.mjs
function kt(e) {
	let t = a.useRef(e);
	return a.useEffect(() => {
		t.current = e;
	}), a.useMemo(() => (...e) => t.current?.(...e), []);
}
//#endregion
//#region ../../node_modules/@radix-ui/react-use-layout-effect/dist/index.mjs
var At = globalThis?.document ? a.useLayoutEffect : () => {};
//#endregion
//#region ../../node_modules/@radix-ui/react-compose-refs/dist/index.mjs
function jt(e, t) {
	if (typeof e == "function") return e(t);
	e != null && (e.current = t);
}
function Mt(...e) {
	return (t) => {
		let n = !1, r = e.map((e) => {
			let r = jt(e, t);
			return !n && typeof r == "function" && (n = !0), r;
		});
		if (n) return () => {
			for (let t = 0; t < r.length; t++) {
				let n = r[t];
				typeof n == "function" ? n() : jt(e[t], null);
			}
		};
	};
}
function Nt(...e) {
	return a.useCallback(Mt(...e), e);
}
//#endregion
//#region ../../node_modules/@radix-ui/react-slot/dist/index.mjs
var Pt = Symbol.for("react.lazy"), Ft = a.use;
function It(e) {
	return typeof e == "object" && !!e && "then" in e;
}
function Lt(e) {
	return typeof e == "object" && !!e && "$$typeof" in e && e.$$typeof === Pt && "_payload" in e && It(e._payload);
}
/* @__NO_SIDE_EFFECTS__ */
function Rt(e) {
	let t = /* @__PURE__ */ Bt(e), n = a.forwardRef((e, n) => {
		let { children: i, ...o } = e;
		Lt(i) && typeof Ft == "function" && (i = Ft(i._payload));
		let s = a.Children.toArray(i), c = s.find(Ht);
		if (c) {
			let e = c.props.children, i = s.map((t) => t === c ? a.Children.count(e) > 1 ? a.Children.only(null) : a.isValidElement(e) ? e.props.children : null : t);
			return /* @__PURE__ */ r(t, {
				...o,
				ref: n,
				children: a.isValidElement(e) ? a.cloneElement(e, void 0, i) : null
			});
		}
		return /* @__PURE__ */ r(t, {
			...o,
			ref: n,
			children: i
		});
	});
	return n.displayName = `${e}.Slot`, n;
}
var zt = /* @__PURE__ */ Rt("Slot");
/* @__NO_SIDE_EFFECTS__ */
function Bt(e) {
	let t = a.forwardRef((e, t) => {
		let { children: n, ...r } = e;
		if (Lt(n) && typeof Ft == "function" && (n = Ft(n._payload)), a.isValidElement(n)) {
			let e = Wt(n), i = Ut(r, n.props);
			return n.type !== a.Fragment && (i.ref = t ? Mt(t, e) : e), a.cloneElement(n, i);
		}
		return a.Children.count(n) > 1 ? a.Children.only(null) : null;
	});
	return t.displayName = `${e}.SlotClone`, t;
}
var Vt = Symbol("radix.slottable");
function Ht(e) {
	return a.isValidElement(e) && typeof e.type == "function" && "__radixId" in e.type && e.type.__radixId === Vt;
}
function Ut(e, t) {
	let n = { ...t };
	for (let r in t) {
		let i = e[r], a = t[r];
		/^on[A-Z]/.test(r) ? i && a ? n[r] = (...e) => {
			let t = a(...e);
			return i(...e), t;
		} : i && (n[r] = i) : r === "style" ? n[r] = {
			...i,
			...a
		} : r === "className" && (n[r] = [i, a].filter(Boolean).join(" "));
	}
	return {
		...e,
		...n
	};
}
function Wt(e) {
	let t = Object.getOwnPropertyDescriptor(e.props, "ref")?.get, n = t && "isReactWarning" in t && t.isReactWarning;
	return n ? e.ref : (t = Object.getOwnPropertyDescriptor(e, "ref")?.get, n = t && "isReactWarning" in t && t.isReactWarning, n ? e.props.ref : e.props.ref || e.ref);
}
//#endregion
//#region ../../node_modules/@radix-ui/react-primitive/dist/index.mjs
var Gt = [
	"a",
	"button",
	"div",
	"form",
	"h2",
	"h3",
	"img",
	"input",
	"label",
	"li",
	"nav",
	"ol",
	"p",
	"select",
	"span",
	"svg",
	"ul"
].reduce((e, t) => {
	let n = /* @__PURE__ */ Rt(`Primitive.${t}`), i = a.forwardRef((e, i) => {
		let { asChild: a, ...o } = e, s = a ? n : t;
		return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ r(s, {
			...o,
			ref: i
		});
	});
	return i.displayName = `Primitive.${t}`, {
		...e,
		[t]: i
	};
}, {}), Kt = /* @__PURE__ */ M(((e) => {
	var t = re("react");
	function n(e, t) {
		return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t;
	}
	var r = typeof Object.is == "function" ? Object.is : n, i = t.useState, a = t.useEffect, o = t.useLayoutEffect, s = t.useDebugValue;
	function c(e, t) {
		var n = t(), r = i({ inst: {
			value: n,
			getSnapshot: t
		} }), c = r[0].inst, u = r[1];
		return o(function() {
			c.value = n, c.getSnapshot = t, l(c) && u({ inst: c });
		}, [
			e,
			n,
			t
		]), a(function() {
			return l(c) && u({ inst: c }), e(function() {
				l(c) && u({ inst: c });
			});
		}, [e]), s(n), n;
	}
	function l(e) {
		var t = e.getSnapshot;
		e = e.value;
		try {
			var n = t();
			return !r(e, n);
		} catch {
			return !0;
		}
	}
	function u(e, t) {
		return t();
	}
	var d = typeof window > "u" || window.document === void 0 || window.document.createElement === void 0 ? u : c;
	e.useSyncExternalStore = t.useSyncExternalStore === void 0 ? d : t.useSyncExternalStore;
})), qt = /* @__PURE__ */ M(((e) => {
	process.env.NODE_ENV !== "production" && (function() {
		function t(e, t) {
			return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t;
		}
		function n(e, t) {
			d || a.startTransition === void 0 || (d = !0, console.error("You are using an outdated, pre-release alpha of React 18 that does not support useSyncExternalStore. The use-sync-external-store shim will not work correctly. Upgrade to a newer pre-release."));
			var n = t();
			if (!f) {
				var i = t();
				o(n, i) || (console.error("The result of getSnapshot should be cached to avoid an infinite loop"), f = !0);
			}
			i = s({ inst: {
				value: n,
				getSnapshot: t
			} });
			var p = i[0].inst, m = i[1];
			return l(function() {
				p.value = n, p.getSnapshot = t, r(p) && m({ inst: p });
			}, [
				e,
				n,
				t
			]), c(function() {
				return r(p) && m({ inst: p }), e(function() {
					r(p) && m({ inst: p });
				});
			}, [e]), u(n), n;
		}
		function r(e) {
			var t = e.getSnapshot;
			e = e.value;
			try {
				var n = t();
				return !o(e, n);
			} catch {
				return !0;
			}
		}
		function i(e, t) {
			return t();
		}
		typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart == "function" && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart(Error());
		var a = re("react"), o = typeof Object.is == "function" ? Object.is : t, s = a.useState, c = a.useEffect, l = a.useLayoutEffect, u = a.useDebugValue, d = !1, f = !1, p = typeof window > "u" || window.document === void 0 || window.document.createElement === void 0 ? i : n;
		e.useSyncExternalStore = a.useSyncExternalStore === void 0 ? p : a.useSyncExternalStore, typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop == "function" && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop(Error());
	})();
})), Jt = /* @__PURE__ */ M(((e, t) => {
	process.env.NODE_ENV === "production" ? t.exports = Kt() : t.exports = qt();
})), Yt = Jt();
function Xt() {
	return (0, Yt.useSyncExternalStore)(Zt, () => !0, () => !1);
}
function Zt() {
	return () => {};
}
//#endregion
//#region ../../node_modules/@radix-ui/react-avatar/dist/index.mjs
var Qt = "Avatar", [$t, en] = Dt(Qt), [tn, nn] = $t(Qt), rn = a.forwardRef((e, t) => {
	let { __scopeAvatar: n, ...i } = e, [o, s] = a.useState("idle");
	return /* @__PURE__ */ r(tn, {
		scope: n,
		imageLoadingStatus: o,
		onImageLoadingStatusChange: s,
		children: /* @__PURE__ */ r(Gt.span, {
			...i,
			ref: t
		})
	});
});
rn.displayName = Qt;
var an = "AvatarImage", on = a.forwardRef((e, t) => {
	let { __scopeAvatar: n, src: i, onLoadingStatusChange: a = () => {}, ...o } = e, s = nn(an, n), c = un(i, o), l = kt((e) => {
		a(e), s.onImageLoadingStatusChange(e);
	});
	return At(() => {
		c !== "idle" && l(c);
	}, [c, l]), c === "loaded" ? /* @__PURE__ */ r(Gt.img, {
		...o,
		ref: t,
		src: i
	}) : null;
});
on.displayName = an;
var sn = "AvatarFallback", cn = a.forwardRef((e, t) => {
	let { __scopeAvatar: n, delayMs: i, ...o } = e, s = nn(sn, n), [c, l] = a.useState(i === void 0);
	return a.useEffect(() => {
		if (i !== void 0) {
			let e = window.setTimeout(() => l(!0), i);
			return () => window.clearTimeout(e);
		}
	}, [i]), c && s.imageLoadingStatus !== "loaded" ? /* @__PURE__ */ r(Gt.span, {
		...o,
		ref: t
	}) : null;
});
cn.displayName = sn;
function ln(e, t) {
	return e ? t ? (e.src !== t && (e.src = t), e.complete && e.naturalWidth > 0 ? "loaded" : "loading") : "error" : "idle";
}
function un(e, { referrerPolicy: t, crossOrigin: n }) {
	let r = Xt(), i = a.useRef(null), o = r ? (i.current ||= new window.Image(), i.current) : null, [s, c] = a.useState(() => ln(o, e));
	return At(() => {
		c(ln(o, e));
	}, [o, e]), At(() => {
		let e = (e) => () => {
			c(e);
		};
		if (!o) return;
		let r = e("loaded"), i = e("error");
		return o.addEventListener("load", r), o.addEventListener("error", i), t && (o.referrerPolicy = t), typeof n == "string" && (o.crossOrigin = n), () => {
			o.removeEventListener("load", r), o.removeEventListener("error", i);
		};
	}, [
		o,
		n,
		t
	]), s;
}
var dn = rn, fn = on, pn = cn, mn = a.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ r(dn, {
	ref: n,
	className: z("relative flex h-10 w-10 shrink-0 overflow-hidden rounded-full", e),
	...t
}));
mn.displayName = dn.displayName;
var hn = a.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ r(fn, {
	ref: n,
	className: z("aspect-square h-full w-full", e),
	...t
}));
hn.displayName = fn.displayName;
var gn = a.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ r(pn, {
	ref: n,
	className: z("flex h-full w-full items-center justify-center rounded-full bg-primary/10 text-primary font-semibold font-body", e),
	...t
}));
gn.displayName = pn.displayName;
//#endregion
//#region ../../node_modules/class-variance-authority/dist/index.mjs
var _n = (e) => typeof e == "boolean" ? `${e}` : e === 0 ? "0" : e, vn = P, yn = (e, t) => (n) => {
	if (t?.variants == null) return vn(e, n?.class, n?.className);
	let { variants: r, defaultVariants: i } = t, a = Object.keys(r).map((e) => {
		let t = n?.[e], a = i?.[e];
		if (t === null) return null;
		let o = _n(t) || _n(a);
		return r[e][o];
	}), o = n && Object.entries(n).reduce((e, t) => {
		let [n, r] = t;
		return r === void 0 || (e[n] = r), e;
	}, {});
	return vn(e, a, t?.compoundVariants?.reduce((e, t) => {
		let { class: n, className: r, ...a } = t;
		return Object.entries(a).every((e) => {
			let [t, n] = e;
			return Array.isArray(n) ? n.includes({
				...i,
				...o
			}[t]) : {
				...i,
				...o
			}[t] === n;
		}) ? [
			...e,
			n,
			r
		] : e;
	}, []), n?.class, n?.className);
}, bn = yn("inline-flex items-center gap-1.5 rounded-pill px-3 py-1.5 font-body font-bold text-[11px] uppercase tracking-wider transition-colors", {
	variants: { variant: {
		teal: "bg-[rgba(0,107,95,0.15)] text-[#00423b] dark:bg-[rgba(90,218,206,0.15)] dark:text-[#5adace]",
		"teal-solid": "bg-primary text-primary-foreground",
		lime: "bg-[rgba(172,248,71,0.3)] text-[#457000] dark:text-[#acf847]",
		gold: "bg-[rgba(233,195,73,0.2)] text-[#7a5a00] dark:text-[#e9c349]",
		stone: "bg-muted text-muted-foreground",
		success: "bg-[#dcfce7] text-[#15803d] dark:bg-[rgba(34,197,94,0.15)] dark:text-[#4ade80]",
		warning: "bg-[#ffedd5] text-[#9a3412] dark:bg-[rgba(249,115,22,0.15)] dark:text-[#fb923c]",
		error: "bg-[#fee2e2] text-[#991b1b] dark:bg-[rgba(220,38,38,0.15)] dark:text-[#f87171]"
	} },
	defaultVariants: { variant: "stone" }
});
function xn({ className: e, variant: t, ...n }) {
	return /* @__PURE__ */ r("div", {
		className: z(bn({ variant: t }), e),
		...n
	});
}
//#endregion
//#region src/lib/button.tsx
var Sn = yn("inline-flex items-center justify-center gap-2 whitespace-nowrap font-body font-bold transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0", {
	variants: {
		variant: {
			primary: "bg-gradient-to-r from-[#006b5f] to-[#14b8a6] text-white shadow-cta-glow hover:shadow-lg hover:scale-[1.02] active:scale-[0.98]",
			secondary: "bg-secondary text-primary hover:bg-secondary/80",
			outline: "border border-border bg-background hover:bg-muted hover:text-foreground",
			ghost: "text-primary hover:bg-primary/10",
			destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
			link: "text-primary underline-offset-4 hover:underline"
		},
		size: {
			sm: "h-9 rounded-pill px-4 text-[13px]",
			md: "h-11 rounded-pill px-[22px] text-[15px]",
			lg: "h-14 rounded-pill px-7 text-[17px]",
			hero: "h-16 w-full rounded-pill px-8 text-lg",
			icon: "h-10 w-10 rounded-pill"
		}
	},
	defaultVariants: {
		variant: "primary",
		size: "md"
	}
}), Cn = a.forwardRef(({ className: e, variant: t, size: n, asChild: i = !1, ...a }, o) => /* @__PURE__ */ r(i ? zt : "button", {
	className: z(Sn({
		variant: t,
		size: n,
		className: e
	})),
	ref: o,
	...a
}));
Cn.displayName = "Button";
//#endregion
//#region src/lib/card.tsx
var wn = yn("rounded-card transition-all duration-150", {
	variants: { variant: {
		default: "bg-card border border-[var(--glass-border)] shadow-soft",
		glass: "bg-[var(--gradient-glass)] backdrop-blur-xl border border-[var(--glass-border)] rounded-card-lg",
		muted: "bg-muted border-none",
		hero: "bg-[var(--gradient-glass)] backdrop-blur-xl border border-[var(--glass-border)] rounded-card-lg"
	} },
	defaultVariants: { variant: "default" }
}), Tn = a.forwardRef(({ className: e, variant: t, ...n }, i) => /* @__PURE__ */ r("div", {
	ref: i,
	className: z(wn({ variant: t }), e),
	...n
}));
Tn.displayName = "Card";
var En = a.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ r("div", {
	ref: n,
	className: z("flex flex-col space-y-1.5 p-6", e),
	...t
}));
En.displayName = "CardHeader";
var Dn = a.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ r("h3", {
	ref: n,
	className: z("font-heading text-xl font-semibold leading-none tracking-tight text-card-foreground", e),
	...t
}));
Dn.displayName = "CardTitle";
var On = a.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ r("p", {
	ref: n,
	className: z("text-sm text-muted-foreground font-body", e),
	...t
}));
On.displayName = "CardDescription";
var kn = a.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ r("div", {
	ref: n,
	className: z("p-6 pt-0", e),
	...t
}));
kn.displayName = "CardContent";
var An = a.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ r("div", {
	ref: n,
	className: z("flex items-center p-6 pt-0", e),
	...t
}));
An.displayName = "CardFooter";
//#endregion
//#region ../../node_modules/recharts/es6/util/excludeEventProps.js
var jn = /* @__PURE__ */ "dangerouslySetInnerHTML.onCopy.onCopyCapture.onCut.onCutCapture.onPaste.onPasteCapture.onCompositionEnd.onCompositionEndCapture.onCompositionStart.onCompositionStartCapture.onCompositionUpdate.onCompositionUpdateCapture.onFocus.onFocusCapture.onBlur.onBlurCapture.onChange.onChangeCapture.onBeforeInput.onBeforeInputCapture.onInput.onInputCapture.onReset.onResetCapture.onSubmit.onSubmitCapture.onInvalid.onInvalidCapture.onLoad.onLoadCapture.onError.onErrorCapture.onKeyDown.onKeyDownCapture.onKeyPress.onKeyPressCapture.onKeyUp.onKeyUpCapture.onAbort.onAbortCapture.onCanPlay.onCanPlayCapture.onCanPlayThrough.onCanPlayThroughCapture.onDurationChange.onDurationChangeCapture.onEmptied.onEmptiedCapture.onEncrypted.onEncryptedCapture.onEnded.onEndedCapture.onLoadedData.onLoadedDataCapture.onLoadedMetadata.onLoadedMetadataCapture.onLoadStart.onLoadStartCapture.onPause.onPauseCapture.onPlay.onPlayCapture.onPlaying.onPlayingCapture.onProgress.onProgressCapture.onRateChange.onRateChangeCapture.onSeeked.onSeekedCapture.onSeeking.onSeekingCapture.onStalled.onStalledCapture.onSuspend.onSuspendCapture.onTimeUpdate.onTimeUpdateCapture.onVolumeChange.onVolumeChangeCapture.onWaiting.onWaitingCapture.onAuxClick.onAuxClickCapture.onClick.onClickCapture.onContextMenu.onContextMenuCapture.onDoubleClick.onDoubleClickCapture.onDrag.onDragCapture.onDragEnd.onDragEndCapture.onDragEnter.onDragEnterCapture.onDragExit.onDragExitCapture.onDragLeave.onDragLeaveCapture.onDragOver.onDragOverCapture.onDragStart.onDragStartCapture.onDrop.onDropCapture.onMouseDown.onMouseDownCapture.onMouseEnter.onMouseLeave.onMouseMove.onMouseMoveCapture.onMouseOut.onMouseOutCapture.onMouseOver.onMouseOverCapture.onMouseUp.onMouseUpCapture.onSelect.onSelectCapture.onTouchCancel.onTouchCancelCapture.onTouchEnd.onTouchEndCapture.onTouchMove.onTouchMoveCapture.onTouchStart.onTouchStartCapture.onPointerDown.onPointerDownCapture.onPointerMove.onPointerMoveCapture.onPointerUp.onPointerUpCapture.onPointerCancel.onPointerCancelCapture.onPointerEnter.onPointerEnterCapture.onPointerLeave.onPointerLeaveCapture.onPointerOver.onPointerOverCapture.onPointerOut.onPointerOutCapture.onGotPointerCapture.onGotPointerCaptureCapture.onLostPointerCapture.onLostPointerCaptureCapture.onScroll.onScrollCapture.onWheel.onWheelCapture.onAnimationStart.onAnimationStartCapture.onAnimationEnd.onAnimationEndCapture.onAnimationIteration.onAnimationIterationCapture.onTransitionEnd.onTransitionEndCapture".split(".");
function Mn(e) {
	return typeof e == "string" ? jn.includes(e) : !1;
}
//#endregion
//#region ../../node_modules/recharts/es6/util/svgPropertiesNoEvents.js
var Nn = new Set(/* @__PURE__ */ "aria-activedescendant.aria-atomic.aria-autocomplete.aria-busy.aria-checked.aria-colcount.aria-colindex.aria-colspan.aria-controls.aria-current.aria-describedby.aria-details.aria-disabled.aria-errormessage.aria-expanded.aria-flowto.aria-haspopup.aria-hidden.aria-invalid.aria-keyshortcuts.aria-label.aria-labelledby.aria-level.aria-live.aria-modal.aria-multiline.aria-multiselectable.aria-orientation.aria-owns.aria-placeholder.aria-posinset.aria-pressed.aria-readonly.aria-relevant.aria-required.aria-roledescription.aria-rowcount.aria-rowindex.aria-rowspan.aria-selected.aria-setsize.aria-sort.aria-valuemax.aria-valuemin.aria-valuenow.aria-valuetext.className.color.height.id.lang.max.media.method.min.name.style.target.width.role.tabIndex.accentHeight.accumulate.additive.alignmentBaseline.allowReorder.alphabetic.amplitude.arabicForm.ascent.attributeName.attributeType.autoReverse.azimuth.baseFrequency.baselineShift.baseProfile.bbox.begin.bias.by.calcMode.capHeight.clip.clipPath.clipPathUnits.clipRule.colorInterpolation.colorInterpolationFilters.colorProfile.colorRendering.contentScriptType.contentStyleType.cursor.cx.cy.d.decelerate.descent.diffuseConstant.direction.display.divisor.dominantBaseline.dur.dx.dy.edgeMode.elevation.enableBackground.end.exponent.externalResourcesRequired.fill.fillOpacity.fillRule.filter.filterRes.filterUnits.floodColor.floodOpacity.focusable.fontFamily.fontSize.fontSizeAdjust.fontStretch.fontStyle.fontVariant.fontWeight.format.from.fx.fy.g1.g2.glyphName.glyphOrientationHorizontal.glyphOrientationVertical.glyphRef.gradientTransform.gradientUnits.hanging.horizAdvX.horizOriginX.href.ideographic.imageRendering.in2.in.intercept.k1.k2.k3.k4.k.kernelMatrix.kernelUnitLength.kerning.keyPoints.keySplines.keyTimes.lengthAdjust.letterSpacing.lightingColor.limitingConeAngle.local.markerEnd.markerHeight.markerMid.markerStart.markerUnits.markerWidth.mask.maskContentUnits.maskUnits.mathematical.mode.numOctaves.offset.opacity.operator.order.orient.orientation.origin.overflow.overlinePosition.overlineThickness.paintOrder.panose1.pathLength.patternContentUnits.patternTransform.patternUnits.pointerEvents.pointsAtX.pointsAtY.pointsAtZ.preserveAlpha.preserveAspectRatio.primitiveUnits.r.radius.refX.refY.renderingIntent.repeatCount.repeatDur.requiredExtensions.requiredFeatures.restart.result.rotate.rx.ry.seed.shapeRendering.slope.spacing.specularConstant.specularExponent.speed.spreadMethod.startOffset.stdDeviation.stemh.stemv.stitchTiles.stopColor.stopOpacity.strikethroughPosition.strikethroughThickness.string.stroke.strokeDasharray.strokeDashoffset.strokeLinecap.strokeLinejoin.strokeMiterlimit.strokeOpacity.strokeWidth.surfaceScale.systemLanguage.tableValues.targetX.targetY.textAnchor.textDecoration.textLength.textRendering.to.transform.u1.u2.underlinePosition.underlineThickness.unicode.unicodeBidi.unicodeRange.unitsPerEm.vAlphabetic.values.vectorEffect.version.vertAdvY.vertOriginX.vertOriginY.vHanging.vIdeographic.viewTarget.visibility.vMathematical.widths.wordSpacing.writingMode.x1.x2.x.xChannelSelector.xHeight.xlinkActuate.xlinkArcrole.xlinkHref.xlinkRole.xlinkShow.xlinkTitle.xlinkType.xmlBase.xmlLang.xmlns.xmlnsXlink.xmlSpace.y1.y2.y.yChannelSelector.z.zoomAndPan.ref.key.angle".split("."));
function Pn(e) {
	return typeof e == "string" ? Nn.has(e) : !1;
}
function Fn(e) {
	return typeof e == "string" && e.startsWith("data-");
}
function In(e) {
	if (typeof e != "object" || !e) return {};
	var t = {};
	for (var n in e) Object.prototype.hasOwnProperty.call(e, n) && (Pn(n) || Fn(n)) && (t[n] = e[n]);
	return t;
}
function Ln(e) {
	if (e == null) return null;
	if (/* @__PURE__ */ m(e) && typeof e.props == "object" && e.props !== null) {
		var t = e.props;
		return In(t);
	}
	return typeof e == "object" && !Array.isArray(e) ? In(e) : null;
}
//#endregion
//#region ../../node_modules/recharts/es6/util/svgPropertiesAndEvents.js
function Rn(e) {
	var t = {};
	for (var n in e) Object.prototype.hasOwnProperty.call(e, n) && (Pn(n) || Fn(n) || Mn(n)) && (t[n] = e[n]);
	return t;
}
function zn(e) {
	return e == null ? null : /* @__PURE__ */ m(e) ? Rn(e.props) : typeof e == "object" && !Array.isArray(e) ? Rn(e) : null;
}
//#endregion
//#region ../../node_modules/recharts/es6/container/Surface.js
var Bn = [
	"children",
	"width",
	"height",
	"viewBox",
	"className",
	"style",
	"title",
	"desc"
];
function Vn() {
	return Vn = Object.assign ? Object.assign.bind() : function(e) {
		for (var t = 1; t < arguments.length; t++) {
			var n = arguments[t];
			for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
		}
		return e;
	}, Vn.apply(null, arguments);
}
function Hn(e, t) {
	if (e == null) return {};
	var n, r, i = Un(e, t);
	if (Object.getOwnPropertySymbols) {
		var a = Object.getOwnPropertySymbols(e);
		for (r = 0; r < a.length; r++) n = a[r], t.indexOf(n) === -1 && {}.propertyIsEnumerable.call(e, n) && (i[n] = e[n]);
	}
	return i;
}
function Un(e, t) {
	if (e == null) return {};
	var n = {};
	for (var r in e) if ({}.hasOwnProperty.call(e, r)) {
		if (t.indexOf(r) !== -1) continue;
		n[r] = e[r];
	}
	return n;
}
var Wn = /* @__PURE__ */ p((e, t) => {
	var { children: n, width: r, height: i, viewBox: o, className: s, style: c, title: l, desc: u } = e, d = Hn(e, Bn), f = o || {
		width: r,
		height: i,
		x: 0,
		y: 0
	}, p = P("recharts-surface", s);
	return /* @__PURE__ */ a.createElement("svg", Vn({}, Rn(d), {
		className: p,
		width: r,
		height: i,
		style: c,
		viewBox: `${f.x} ${f.y} ${f.width} ${f.height}`,
		ref: t
	}), /* @__PURE__ */ a.createElement("title", null, l), /* @__PURE__ */ a.createElement("desc", null, u), n);
}), Gn = ["children", "className"];
function Kn() {
	return Kn = Object.assign ? Object.assign.bind() : function(e) {
		for (var t = 1; t < arguments.length; t++) {
			var n = arguments[t];
			for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
		}
		return e;
	}, Kn.apply(null, arguments);
}
function qn(e, t) {
	if (e == null) return {};
	var n, r, i = Jn(e, t);
	if (Object.getOwnPropertySymbols) {
		var a = Object.getOwnPropertySymbols(e);
		for (r = 0; r < a.length; r++) n = a[r], t.indexOf(n) === -1 && {}.propertyIsEnumerable.call(e, n) && (i[n] = e[n]);
	}
	return i;
}
function Jn(e, t) {
	if (e == null) return {};
	var n = {};
	for (var r in e) if ({}.hasOwnProperty.call(e, r)) {
		if (t.indexOf(r) !== -1) continue;
		n[r] = e[r];
	}
	return n;
}
var Yn = /* @__PURE__ */ a.forwardRef((e, t) => {
	var { children: n, className: r } = e, i = qn(e, Gn), o = P("recharts-layer", r);
	return /* @__PURE__ */ a.createElement("g", Kn({ className: o }, Rn(i), { ref: t }), n);
}), Xn = /* @__PURE__ */ d(null);
//#endregion
//#region ../../node_modules/d3-shape/src/constant.js
function B(e) {
	return function() {
		return e;
	};
}
//#endregion
//#region ../../node_modules/d3-shape/src/math.js
var Zn = Math.cos, Qn = Math.sin, $n = Math.sqrt, er = Math.PI;
er / 2;
var tr = 2 * er, nr = Math.PI, rr = 2 * nr, ir = 1e-6, ar = rr - ir;
function or(e) {
	this._ += e[0];
	for (let t = 1, n = e.length; t < n; ++t) this._ += arguments[t] + e[t];
}
function sr(e) {
	let t = Math.floor(e);
	if (!(t >= 0)) throw Error(`invalid digits: ${e}`);
	if (t > 15) return or;
	let n = 10 ** t;
	return function(e) {
		this._ += e[0];
		for (let t = 1, r = e.length; t < r; ++t) this._ += Math.round(arguments[t] * n) / n + e[t];
	};
}
var cr = class {
	constructor(e) {
		this._x0 = this._y0 = this._x1 = this._y1 = null, this._ = "", this._append = e == null ? or : sr(e);
	}
	moveTo(e, t) {
		this._append`M${this._x0 = this._x1 = +e},${this._y0 = this._y1 = +t}`;
	}
	closePath() {
		this._x1 !== null && (this._x1 = this._x0, this._y1 = this._y0, this._append`Z`);
	}
	lineTo(e, t) {
		this._append`L${this._x1 = +e},${this._y1 = +t}`;
	}
	quadraticCurveTo(e, t, n, r) {
		this._append`Q${+e},${+t},${this._x1 = +n},${this._y1 = +r}`;
	}
	bezierCurveTo(e, t, n, r, i, a) {
		this._append`C${+e},${+t},${+n},${+r},${this._x1 = +i},${this._y1 = +a}`;
	}
	arcTo(e, t, n, r, i) {
		if (e = +e, t = +t, n = +n, r = +r, i = +i, i < 0) throw Error(`negative radius: ${i}`);
		let a = this._x1, o = this._y1, s = n - e, c = r - t, l = a - e, u = o - t, d = l * l + u * u;
		if (this._x1 === null) this._append`M${this._x1 = e},${this._y1 = t}`;
		else if (d > ir) if (!(Math.abs(u * s - c * l) > ir) || !i) this._append`L${this._x1 = e},${this._y1 = t}`;
		else {
			let f = n - a, p = r - o, m = s * s + c * c, h = f * f + p * p, g = Math.sqrt(m), _ = Math.sqrt(d), v = i * Math.tan((nr - Math.acos((m + d - h) / (2 * g * _))) / 2), y = v / _, b = v / g;
			Math.abs(y - 1) > ir && this._append`L${e + y * l},${t + y * u}`, this._append`A${i},${i},0,0,${+(u * f > l * p)},${this._x1 = e + b * s},${this._y1 = t + b * c}`;
		}
	}
	arc(e, t, n, r, i, a) {
		if (e = +e, t = +t, n = +n, a = !!a, n < 0) throw Error(`negative radius: ${n}`);
		let o = n * Math.cos(r), s = n * Math.sin(r), c = e + o, l = t + s, u = 1 ^ a, d = a ? r - i : i - r;
		this._x1 === null ? this._append`M${c},${l}` : (Math.abs(this._x1 - c) > ir || Math.abs(this._y1 - l) > ir) && this._append`L${c},${l}`, n && (d < 0 && (d = d % rr + rr), d > ar ? this._append`A${n},${n},0,1,${u},${e - o},${t - s}A${n},${n},0,1,${u},${this._x1 = c},${this._y1 = l}` : d > ir && this._append`A${n},${n},0,${+(d >= nr)},${u},${this._x1 = e + n * Math.cos(i)},${this._y1 = t + n * Math.sin(i)}`);
	}
	rect(e, t, n, r) {
		this._append`M${this._x0 = this._x1 = +e},${this._y0 = this._y1 = +t}h${n = +n}v${+r}h${-n}Z`;
	}
	toString() {
		return this._;
	}
};
function lr() {
	return new cr();
}
lr.prototype = cr.prototype;
//#endregion
//#region ../../node_modules/d3-shape/src/path.js
function ur(e) {
	let t = 3;
	return e.digits = function(n) {
		if (!arguments.length) return t;
		if (n == null) t = null;
		else {
			let e = Math.floor(n);
			if (!(e >= 0)) throw RangeError(`invalid digits: ${n}`);
			t = e;
		}
		return e;
	}, () => new cr(t);
}
Array.prototype.slice;
function dr(e) {
	return typeof e == "object" && "length" in e ? e : Array.from(e);
}
//#endregion
//#region ../../node_modules/d3-shape/src/curve/linear.js
function fr(e) {
	this._context = e;
}
fr.prototype = {
	areaStart: function() {
		this._line = 0;
	},
	areaEnd: function() {
		this._line = NaN;
	},
	lineStart: function() {
		this._point = 0;
	},
	lineEnd: function() {
		(this._line || this._line !== 0 && this._point === 1) && this._context.closePath(), this._line = 1 - this._line;
	},
	point: function(e, t) {
		switch (e = +e, t = +t, this._point) {
			case 0:
				this._point = 1, this._line ? this._context.lineTo(e, t) : this._context.moveTo(e, t);
				break;
			case 1: this._point = 2;
			default:
				this._context.lineTo(e, t);
				break;
		}
	}
};
function pr(e) {
	return new fr(e);
}
//#endregion
//#region ../../node_modules/d3-shape/src/point.js
function mr(e) {
	return e[0];
}
function hr(e) {
	return e[1];
}
//#endregion
//#region ../../node_modules/d3-shape/src/line.js
function gr(e, t) {
	var n = B(!0), r = null, i = pr, a = null, o = ur(s);
	e = typeof e == "function" ? e : e === void 0 ? mr : B(e), t = typeof t == "function" ? t : t === void 0 ? hr : B(t);
	function s(s) {
		var c, l = (s = dr(s)).length, u, d = !1, f;
		for (r ?? (a = i(f = o())), c = 0; c <= l; ++c) !(c < l && n(u = s[c], c, s)) === d && ((d = !d) ? a.lineStart() : a.lineEnd()), d && a.point(+e(u, c, s), +t(u, c, s));
		if (f) return a = null, f + "" || null;
	}
	return s.x = function(t) {
		return arguments.length ? (e = typeof t == "function" ? t : B(+t), s) : e;
	}, s.y = function(e) {
		return arguments.length ? (t = typeof e == "function" ? e : B(+e), s) : t;
	}, s.defined = function(e) {
		return arguments.length ? (n = typeof e == "function" ? e : B(!!e), s) : n;
	}, s.curve = function(e) {
		return arguments.length ? (i = e, r != null && (a = i(r)), s) : i;
	}, s.context = function(e) {
		return arguments.length ? (e == null ? r = a = null : a = i(r = e), s) : r;
	}, s;
}
//#endregion
//#region ../../node_modules/d3-shape/src/area.js
function _r(e, t, n) {
	var r = null, i = B(!0), a = null, o = pr, s = null, c = ur(l);
	e = typeof e == "function" ? e : e === void 0 ? mr : B(+e), t = typeof t == "function" ? t : B(t === void 0 ? 0 : +t), n = typeof n == "function" ? n : n === void 0 ? hr : B(+n);
	function l(l) {
		var u, d, f, p = (l = dr(l)).length, m, h = !1, g, _ = Array(p), v = Array(p);
		for (a ?? (s = o(g = c())), u = 0; u <= p; ++u) {
			if (!(u < p && i(m = l[u], u, l)) === h) if (h = !h) d = u, s.areaStart(), s.lineStart();
			else {
				for (s.lineEnd(), s.lineStart(), f = u - 1; f >= d; --f) s.point(_[f], v[f]);
				s.lineEnd(), s.areaEnd();
			}
			h && (_[u] = +e(m, u, l), v[u] = +t(m, u, l), s.point(r ? +r(m, u, l) : _[u], n ? +n(m, u, l) : v[u]));
		}
		if (g) return s = null, g + "" || null;
	}
	function u() {
		return gr().defined(i).curve(o).context(a);
	}
	return l.x = function(t) {
		return arguments.length ? (e = typeof t == "function" ? t : B(+t), r = null, l) : e;
	}, l.x0 = function(t) {
		return arguments.length ? (e = typeof t == "function" ? t : B(+t), l) : e;
	}, l.x1 = function(e) {
		return arguments.length ? (r = e == null ? null : typeof e == "function" ? e : B(+e), l) : r;
	}, l.y = function(e) {
		return arguments.length ? (t = typeof e == "function" ? e : B(+e), n = null, l) : t;
	}, l.y0 = function(e) {
		return arguments.length ? (t = typeof e == "function" ? e : B(+e), l) : t;
	}, l.y1 = function(e) {
		return arguments.length ? (n = e == null ? null : typeof e == "function" ? e : B(+e), l) : n;
	}, l.lineX0 = l.lineY0 = function() {
		return u().x(e).y(t);
	}, l.lineY1 = function() {
		return u().x(e).y(n);
	}, l.lineX1 = function() {
		return u().x(r).y(t);
	}, l.defined = function(e) {
		return arguments.length ? (i = typeof e == "function" ? e : B(!!e), l) : i;
	}, l.curve = function(e) {
		return arguments.length ? (o = e, a != null && (s = o(a)), l) : o;
	}, l.context = function(e) {
		return arguments.length ? (e == null ? a = s = null : s = o(a = e), l) : a;
	}, l;
}
//#endregion
//#region ../../node_modules/d3-shape/src/curve/bump.js
var vr = class {
	constructor(e, t) {
		this._context = e, this._x = t;
	}
	areaStart() {
		this._line = 0;
	}
	areaEnd() {
		this._line = NaN;
	}
	lineStart() {
		this._point = 0;
	}
	lineEnd() {
		(this._line || this._line !== 0 && this._point === 1) && this._context.closePath(), this._line = 1 - this._line;
	}
	point(e, t) {
		switch (e = +e, t = +t, this._point) {
			case 0:
				this._point = 1, this._line ? this._context.lineTo(e, t) : this._context.moveTo(e, t);
				break;
			case 1: this._point = 2;
			default:
				this._x ? this._context.bezierCurveTo(this._x0 = (this._x0 + e) / 2, this._y0, this._x0, t, e, t) : this._context.bezierCurveTo(this._x0, this._y0 = (this._y0 + t) / 2, e, this._y0, e, t);
				break;
		}
		this._x0 = e, this._y0 = t;
	}
};
function yr(e) {
	return new vr(e, !0);
}
function br(e) {
	return new vr(e, !1);
}
//#endregion
//#region ../../node_modules/d3-shape/src/symbol/circle.js
var xr = { draw(e, t) {
	let n = $n(t / er);
	e.moveTo(n, 0), e.arc(0, 0, n, 0, tr);
} }, Sr = { draw(e, t) {
	let n = $n(t / 5) / 2;
	e.moveTo(-3 * n, -n), e.lineTo(-n, -n), e.lineTo(-n, -3 * n), e.lineTo(n, -3 * n), e.lineTo(n, -n), e.lineTo(3 * n, -n), e.lineTo(3 * n, n), e.lineTo(n, n), e.lineTo(n, 3 * n), e.lineTo(-n, 3 * n), e.lineTo(-n, n), e.lineTo(-3 * n, n), e.closePath();
} }, Cr = $n(1 / 3), wr = Cr * 2, Tr = { draw(e, t) {
	let n = $n(t / wr), r = n * Cr;
	e.moveTo(0, -n), e.lineTo(r, 0), e.lineTo(0, n), e.lineTo(-r, 0), e.closePath();
} }, Er = { draw(e, t) {
	let n = $n(t), r = -n / 2;
	e.rect(r, r, n, n);
} }, Dr = .8908130915292852, Or = Qn(er / 10) / Qn(7 * er / 10), kr = Qn(tr / 10) * Or, Ar = -Zn(tr / 10) * Or, jr = { draw(e, t) {
	let n = $n(t * Dr), r = kr * n, i = Ar * n;
	e.moveTo(0, -n), e.lineTo(r, i);
	for (let t = 1; t < 5; ++t) {
		let a = tr * t / 5, o = Zn(a), s = Qn(a);
		e.lineTo(s * n, -o * n), e.lineTo(o * r - s * i, s * r + o * i);
	}
	e.closePath();
} }, Mr = $n(3), Nr = { draw(e, t) {
	let n = -$n(t / (Mr * 3));
	e.moveTo(0, n * 2), e.lineTo(-Mr * n, -n), e.lineTo(Mr * n, -n), e.closePath();
} }, Pr = -.5, Fr = $n(3) / 2, Ir = 1 / $n(12), Lr = (Ir / 2 + 1) * 3, Rr = { draw(e, t) {
	let n = $n(t / Lr), r = n / 2, i = n * Ir, a = r, o = n * Ir + n, s = -a, c = o;
	e.moveTo(r, i), e.lineTo(a, o), e.lineTo(s, c), e.lineTo(Pr * r - Fr * i, Fr * r + Pr * i), e.lineTo(Pr * a - Fr * o, Fr * a + Pr * o), e.lineTo(Pr * s - Fr * c, Fr * s + Pr * c), e.lineTo(Pr * r + Fr * i, Pr * i - Fr * r), e.lineTo(Pr * a + Fr * o, Pr * o - Fr * a), e.lineTo(Pr * s + Fr * c, Pr * c - Fr * s), e.closePath();
} };
//#endregion
//#region ../../node_modules/d3-shape/src/symbol.js
function zr(e, t) {
	let n = null, r = ur(i);
	e = typeof e == "function" ? e : B(e || xr), t = typeof t == "function" ? t : B(t === void 0 ? 64 : +t);
	function i() {
		let i;
		if (n ||= i = r(), e.apply(this, arguments).draw(n, +t.apply(this, arguments)), i) return n = null, i + "" || null;
	}
	return i.type = function(t) {
		return arguments.length ? (e = typeof t == "function" ? t : B(t), i) : e;
	}, i.size = function(e) {
		return arguments.length ? (t = typeof e == "function" ? e : B(+e), i) : t;
	}, i.context = function(e) {
		return arguments.length ? (n = e ?? null, i) : n;
	}, i;
}
//#endregion
//#region ../../node_modules/d3-shape/src/noop.js
function Br() {}
//#endregion
//#region ../../node_modules/d3-shape/src/curve/basis.js
function Vr(e, t, n) {
	e._context.bezierCurveTo((2 * e._x0 + e._x1) / 3, (2 * e._y0 + e._y1) / 3, (e._x0 + 2 * e._x1) / 3, (e._y0 + 2 * e._y1) / 3, (e._x0 + 4 * e._x1 + t) / 6, (e._y0 + 4 * e._y1 + n) / 6);
}
function Hr(e) {
	this._context = e;
}
Hr.prototype = {
	areaStart: function() {
		this._line = 0;
	},
	areaEnd: function() {
		this._line = NaN;
	},
	lineStart: function() {
		this._x0 = this._x1 = this._y0 = this._y1 = NaN, this._point = 0;
	},
	lineEnd: function() {
		switch (this._point) {
			case 3: Vr(this, this._x1, this._y1);
			case 2:
				this._context.lineTo(this._x1, this._y1);
				break;
		}
		(this._line || this._line !== 0 && this._point === 1) && this._context.closePath(), this._line = 1 - this._line;
	},
	point: function(e, t) {
		switch (e = +e, t = +t, this._point) {
			case 0:
				this._point = 1, this._line ? this._context.lineTo(e, t) : this._context.moveTo(e, t);
				break;
			case 1:
				this._point = 2;
				break;
			case 2: this._point = 3, this._context.lineTo((5 * this._x0 + this._x1) / 6, (5 * this._y0 + this._y1) / 6);
			default:
				Vr(this, e, t);
				break;
		}
		this._x0 = this._x1, this._x1 = e, this._y0 = this._y1, this._y1 = t;
	}
};
function Ur(e) {
	return new Hr(e);
}
//#endregion
//#region ../../node_modules/d3-shape/src/curve/basisClosed.js
function Wr(e) {
	this._context = e;
}
Wr.prototype = {
	areaStart: Br,
	areaEnd: Br,
	lineStart: function() {
		this._x0 = this._x1 = this._x2 = this._x3 = this._x4 = this._y0 = this._y1 = this._y2 = this._y3 = this._y4 = NaN, this._point = 0;
	},
	lineEnd: function() {
		switch (this._point) {
			case 1:
				this._context.moveTo(this._x2, this._y2), this._context.closePath();
				break;
			case 2:
				this._context.moveTo((this._x2 + 2 * this._x3) / 3, (this._y2 + 2 * this._y3) / 3), this._context.lineTo((this._x3 + 2 * this._x2) / 3, (this._y3 + 2 * this._y2) / 3), this._context.closePath();
				break;
			case 3:
				this.point(this._x2, this._y2), this.point(this._x3, this._y3), this.point(this._x4, this._y4);
				break;
		}
	},
	point: function(e, t) {
		switch (e = +e, t = +t, this._point) {
			case 0:
				this._point = 1, this._x2 = e, this._y2 = t;
				break;
			case 1:
				this._point = 2, this._x3 = e, this._y3 = t;
				break;
			case 2:
				this._point = 3, this._x4 = e, this._y4 = t, this._context.moveTo((this._x0 + 4 * this._x1 + e) / 6, (this._y0 + 4 * this._y1 + t) / 6);
				break;
			default:
				Vr(this, e, t);
				break;
		}
		this._x0 = this._x1, this._x1 = e, this._y0 = this._y1, this._y1 = t;
	}
};
function Gr(e) {
	return new Wr(e);
}
//#endregion
//#region ../../node_modules/d3-shape/src/curve/basisOpen.js
function Kr(e) {
	this._context = e;
}
Kr.prototype = {
	areaStart: function() {
		this._line = 0;
	},
	areaEnd: function() {
		this._line = NaN;
	},
	lineStart: function() {
		this._x0 = this._x1 = this._y0 = this._y1 = NaN, this._point = 0;
	},
	lineEnd: function() {
		(this._line || this._line !== 0 && this._point === 3) && this._context.closePath(), this._line = 1 - this._line;
	},
	point: function(e, t) {
		switch (e = +e, t = +t, this._point) {
			case 0:
				this._point = 1;
				break;
			case 1:
				this._point = 2;
				break;
			case 2:
				this._point = 3;
				var n = (this._x0 + 4 * this._x1 + e) / 6, r = (this._y0 + 4 * this._y1 + t) / 6;
				this._line ? this._context.lineTo(n, r) : this._context.moveTo(n, r);
				break;
			case 3: this._point = 4;
			default:
				Vr(this, e, t);
				break;
		}
		this._x0 = this._x1, this._x1 = e, this._y0 = this._y1, this._y1 = t;
	}
};
function qr(e) {
	return new Kr(e);
}
//#endregion
//#region ../../node_modules/d3-shape/src/curve/linearClosed.js
function Jr(e) {
	this._context = e;
}
Jr.prototype = {
	areaStart: Br,
	areaEnd: Br,
	lineStart: function() {
		this._point = 0;
	},
	lineEnd: function() {
		this._point && this._context.closePath();
	},
	point: function(e, t) {
		e = +e, t = +t, this._point ? this._context.lineTo(e, t) : (this._point = 1, this._context.moveTo(e, t));
	}
};
function Yr(e) {
	return new Jr(e);
}
//#endregion
//#region ../../node_modules/d3-shape/src/curve/monotone.js
function Xr(e) {
	return e < 0 ? -1 : 1;
}
function Zr(e, t, n) {
	var r = e._x1 - e._x0, i = t - e._x1, a = (e._y1 - e._y0) / (r || i < 0 && -0), o = (n - e._y1) / (i || r < 0 && -0), s = (a * i + o * r) / (r + i);
	return (Xr(a) + Xr(o)) * Math.min(Math.abs(a), Math.abs(o), .5 * Math.abs(s)) || 0;
}
function Qr(e, t) {
	var n = e._x1 - e._x0;
	return n ? (3 * (e._y1 - e._y0) / n - t) / 2 : t;
}
function $r(e, t, n) {
	var r = e._x0, i = e._y0, a = e._x1, o = e._y1, s = (a - r) / 3;
	e._context.bezierCurveTo(r + s, i + s * t, a - s, o - s * n, a, o);
}
function ei(e) {
	this._context = e;
}
ei.prototype = {
	areaStart: function() {
		this._line = 0;
	},
	areaEnd: function() {
		this._line = NaN;
	},
	lineStart: function() {
		this._x0 = this._x1 = this._y0 = this._y1 = this._t0 = NaN, this._point = 0;
	},
	lineEnd: function() {
		switch (this._point) {
			case 2:
				this._context.lineTo(this._x1, this._y1);
				break;
			case 3:
				$r(this, this._t0, Qr(this, this._t0));
				break;
		}
		(this._line || this._line !== 0 && this._point === 1) && this._context.closePath(), this._line = 1 - this._line;
	},
	point: function(e, t) {
		var n = NaN;
		if (e = +e, t = +t, !(e === this._x1 && t === this._y1)) {
			switch (this._point) {
				case 0:
					this._point = 1, this._line ? this._context.lineTo(e, t) : this._context.moveTo(e, t);
					break;
				case 1:
					this._point = 2;
					break;
				case 2:
					this._point = 3, $r(this, Qr(this, n = Zr(this, e, t)), n);
					break;
				default:
					$r(this, this._t0, n = Zr(this, e, t));
					break;
			}
			this._x0 = this._x1, this._x1 = e, this._y0 = this._y1, this._y1 = t, this._t0 = n;
		}
	}
};
function ti(e) {
	this._context = new ni(e);
}
(ti.prototype = Object.create(ei.prototype)).point = function(e, t) {
	ei.prototype.point.call(this, t, e);
};
function ni(e) {
	this._context = e;
}
ni.prototype = {
	moveTo: function(e, t) {
		this._context.moveTo(t, e);
	},
	closePath: function() {
		this._context.closePath();
	},
	lineTo: function(e, t) {
		this._context.lineTo(t, e);
	},
	bezierCurveTo: function(e, t, n, r, i, a) {
		this._context.bezierCurveTo(t, e, r, n, a, i);
	}
};
function ri(e) {
	return new ei(e);
}
function ii(e) {
	return new ti(e);
}
//#endregion
//#region ../../node_modules/d3-shape/src/curve/natural.js
function ai(e) {
	this._context = e;
}
ai.prototype = {
	areaStart: function() {
		this._line = 0;
	},
	areaEnd: function() {
		this._line = NaN;
	},
	lineStart: function() {
		this._x = [], this._y = [];
	},
	lineEnd: function() {
		var e = this._x, t = this._y, n = e.length;
		if (n) if (this._line ? this._context.lineTo(e[0], t[0]) : this._context.moveTo(e[0], t[0]), n === 2) this._context.lineTo(e[1], t[1]);
		else for (var r = oi(e), i = oi(t), a = 0, o = 1; o < n; ++a, ++o) this._context.bezierCurveTo(r[0][a], i[0][a], r[1][a], i[1][a], e[o], t[o]);
		(this._line || this._line !== 0 && n === 1) && this._context.closePath(), this._line = 1 - this._line, this._x = this._y = null;
	},
	point: function(e, t) {
		this._x.push(+e), this._y.push(+t);
	}
};
function oi(e) {
	var t, n = e.length - 1, r, i = Array(n), a = Array(n), o = Array(n);
	for (i[0] = 0, a[0] = 2, o[0] = e[0] + 2 * e[1], t = 1; t < n - 1; ++t) i[t] = 1, a[t] = 4, o[t] = 4 * e[t] + 2 * e[t + 1];
	for (i[n - 1] = 2, a[n - 1] = 7, o[n - 1] = 8 * e[n - 1] + e[n], t = 1; t < n; ++t) r = i[t] / a[t - 1], a[t] -= r, o[t] -= r * o[t - 1];
	for (i[n - 1] = o[n - 1] / a[n - 1], t = n - 2; t >= 0; --t) i[t] = (o[t] - i[t + 1]) / a[t];
	for (a[n - 1] = (e[n] + i[n - 1]) / 2, t = 0; t < n - 1; ++t) a[t] = 2 * e[t + 1] - i[t + 1];
	return [i, a];
}
function si(e) {
	return new ai(e);
}
//#endregion
//#region ../../node_modules/d3-shape/src/curve/step.js
function ci(e, t) {
	this._context = e, this._t = t;
}
ci.prototype = {
	areaStart: function() {
		this._line = 0;
	},
	areaEnd: function() {
		this._line = NaN;
	},
	lineStart: function() {
		this._x = this._y = NaN, this._point = 0;
	},
	lineEnd: function() {
		0 < this._t && this._t < 1 && this._point === 2 && this._context.lineTo(this._x, this._y), (this._line || this._line !== 0 && this._point === 1) && this._context.closePath(), this._line >= 0 && (this._t = 1 - this._t, this._line = 1 - this._line);
	},
	point: function(e, t) {
		switch (e = +e, t = +t, this._point) {
			case 0:
				this._point = 1, this._line ? this._context.lineTo(e, t) : this._context.moveTo(e, t);
				break;
			case 1: this._point = 2;
			default:
				if (this._t <= 0) this._context.lineTo(this._x, t), this._context.lineTo(e, t);
				else {
					var n = this._x * (1 - this._t) + e * this._t;
					this._context.lineTo(n, this._y), this._context.lineTo(n, t);
				}
				break;
		}
		this._x = e, this._y = t;
	}
};
function li(e) {
	return new ci(e, .5);
}
function ui(e) {
	return new ci(e, 0);
}
function di(e) {
	return new ci(e, 1);
}
//#endregion
//#region ../../node_modules/d3-shape/src/offset/none.js
function fi(e, t) {
	if ((o = e.length) > 1) for (var n = 1, r, i, a = e[t[0]], o, s = a.length; n < o; ++n) for (i = a, a = e[t[n]], r = 0; r < s; ++r) a[r][1] += a[r][0] = isNaN(i[r][1]) ? i[r][0] : i[r][1];
}
//#endregion
//#region ../../node_modules/d3-shape/src/order/none.js
function pi(e) {
	for (var t = e.length, n = Array(t); --t >= 0;) n[t] = t;
	return n;
}
//#endregion
//#region ../../node_modules/d3-shape/src/stack.js
function mi(e, t) {
	return e[t];
}
function hi(e) {
	let t = [];
	return t.key = e, t;
}
function gi() {
	var e = B([]), t = pi, n = fi, r = mi;
	function i(i) {
		var a = Array.from(e.apply(this, arguments), hi), o, s = a.length, c = -1, l;
		for (let e of i) for (o = 0, ++c; o < s; ++o) (a[o][c] = [0, +r(e, a[o].key, c, i)]).data = e;
		for (o = 0, l = dr(t(a)); o < s; ++o) a[l[o]].index = o;
		return n(a, l), a;
	}
	return i.keys = function(t) {
		return arguments.length ? (e = typeof t == "function" ? t : B(Array.from(t)), i) : e;
	}, i.value = function(e) {
		return arguments.length ? (r = typeof e == "function" ? e : B(+e), i) : r;
	}, i.order = function(e) {
		return arguments.length ? (t = e == null ? pi : typeof e == "function" ? e : B(Array.from(e)), i) : t;
	}, i.offset = function(e) {
		return arguments.length ? (n = e ?? fi, i) : n;
	}, i;
}
//#endregion
//#region ../../node_modules/d3-shape/src/offset/expand.js
function _i(e, t) {
	if ((r = e.length) > 0) {
		for (var n, r, i = 0, a = e[0].length, o; i < a; ++i) {
			for (o = n = 0; n < r; ++n) o += e[n][i][1] || 0;
			if (o) for (n = 0; n < r; ++n) e[n][i][1] /= o;
		}
		fi(e, t);
	}
}
//#endregion
//#region ../../node_modules/d3-shape/src/offset/silhouette.js
function vi(e, t) {
	if ((i = e.length) > 0) {
		for (var n = 0, r = e[t[0]], i, a = r.length; n < a; ++n) {
			for (var o = 0, s = 0; o < i; ++o) s += e[o][n][1] || 0;
			r[n][1] += r[n][0] = -s / 2;
		}
		fi(e, t);
	}
}
//#endregion
//#region ../../node_modules/d3-shape/src/offset/wiggle.js
function yi(e, t) {
	if (!(!((o = e.length) > 0) || !((a = (i = e[t[0]]).length) > 0))) {
		for (var n = 0, r = 1, i, a, o; r < a; ++r) {
			for (var s = 0, c = 0, l = 0; s < o; ++s) {
				for (var u = e[t[s]], d = u[r][1] || 0, f = (d - (u[r - 1][1] || 0)) / 2, p = 0; p < s; ++p) {
					var m = e[t[p]], h = m[r][1] || 0, g = m[r - 1][1] || 0;
					f += h - g;
				}
				c += d, l += f * d;
			}
			i[r - 1][1] += i[r - 1][0] = n, c && (n -= l / c);
		}
		i[r - 1][1] += i[r - 1][0] = n, fi(e, t);
	}
}
//#endregion
//#region ../../node_modules/es-toolkit/dist/_internal/isUnsafeProperty.js
var bi = /* @__PURE__ */ M(((e) => {
	Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
	function t(e) {
		return e === "__proto__";
	}
	e.isUnsafeProperty = t;
})), xi = /* @__PURE__ */ M(((e) => {
	Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
	function t(e) {
		switch (typeof e) {
			case "number":
			case "symbol": return !1;
			case "string": return e.includes(".") || e.includes("[") || e.includes("]");
		}
	}
	e.isDeepKey = t;
})), Si = /* @__PURE__ */ M(((e) => {
	Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
	function t(e) {
		return typeof e == "string" || typeof e == "symbol" ? e : Object.is(e?.valueOf?.(), -0) ? "-0" : String(e);
	}
	e.toKey = t;
})), Ci = /* @__PURE__ */ M(((e) => {
	Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
	function t(e) {
		if (e == null) return "";
		if (typeof e == "string") return e;
		if (Array.isArray(e)) return e.map(t).join(",");
		let n = String(e);
		return n === "0" && Object.is(Number(e), -0) ? "-0" : n;
	}
	e.toString = t;
})), wi = /* @__PURE__ */ M(((e) => {
	Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
	var t = Ci(), n = Si();
	function r(e) {
		if (Array.isArray(e)) return e.map(n.toKey);
		if (typeof e == "symbol") return [e];
		e = t.toString(e);
		let r = [], i = e.length;
		if (i === 0) return r;
		let a = 0, o = "", s = "", c = !1;
		for (e.charCodeAt(0) === 46 && (r.push(""), a++); a < i;) {
			let t = e[a];
			s ? t === "\\" && a + 1 < i ? (a++, o += e[a]) : t === s ? s = "" : o += t : c ? t === "\"" || t === "'" ? s = t : t === "]" ? (c = !1, r.push(o), o = "") : o += t : t === "[" ? (c = !0, o &&= (r.push(o), "")) : t === "." ? o &&= (r.push(o), "") : o += t, a++;
		}
		return o && r.push(o), r;
	}
	e.toPath = r;
})), Ti = /* @__PURE__ */ M(((e) => {
	Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
	var t = bi(), n = xi(), r = Si(), i = wi();
	function a(e, s, c) {
		if (e == null) return c;
		switch (typeof s) {
			case "string": {
				if (t.isUnsafeProperty(s)) return c;
				let r = e[s];
				return r === void 0 ? n.isDeepKey(s) ? a(e, i.toPath(s), c) : c : r;
			}
			case "number":
			case "symbol": {
				typeof s == "number" && (s = r.toKey(s));
				let t = e[s];
				return t === void 0 ? c : t;
			}
			default: {
				if (Array.isArray(s)) return o(e, s, c);
				if (s = Object.is(s?.valueOf(), -0) ? "-0" : String(s), t.isUnsafeProperty(s)) return c;
				let n = e[s];
				return n === void 0 ? c : n;
			}
		}
	}
	function o(e, n, r) {
		if (n.length === 0) return r;
		let i = e;
		for (let e = 0; e < n.length; e++) {
			if (i == null || t.isUnsafeProperty(n[e])) return r;
			i = i[n[e]];
		}
		return i === void 0 ? r : i;
	}
	e.get = a;
})), Ei = /* @__PURE__ */ M(((e, t) => {
	t.exports = Ti().get;
})), Di = 4;
function Oi(e) {
	var t = 10 ** (arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : Di), n = Math.round(e * t) / t;
	return Object.is(n, -0) ? 0 : n;
}
function ki(e) {
	var t = [...arguments].slice(1);
	return e.reduce((e, n, r) => {
		var i = t[r - 1];
		return typeof i == "string" ? e + i + n : i === void 0 ? e + n : e + Oi(i) + n;
	}, "");
}
//#endregion
//#region ../../node_modules/recharts/es6/util/DataUtils.js
var Ai = /* @__PURE__ */ N(Ei()), ji = (e) => e === 0 ? 0 : e > 0 ? 1 : -1, Mi = (e) => typeof e == "number" && e != +e, Ni = (e) => typeof e == "string" && e.indexOf("%") === e.length - 1, V = (e) => (typeof e == "number" || e instanceof Number) && !Mi(e), Pi = (e) => V(e) || typeof e == "string", Fi = 0, Ii = (e) => {
	var t = ++Fi;
	return `${e || ""}${t}`;
}, Li = function(e, t) {
	var n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : 0, r = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : !1;
	if (!V(e) && typeof e != "string") return n;
	var i;
	if (Ni(e)) {
		if (t == null) return n;
		var a = e.indexOf("%");
		i = t * parseFloat(e.slice(0, a)) / 100;
	} else i = +e;
	return Mi(i) && (i = n), r && t != null && i > t && (i = t), i;
}, Ri = (e) => {
	if (!Array.isArray(e)) return !1;
	for (var t = e.length, n = {}, r = 0; r < t; r++) if (!n[String(e[r])]) n[String(e[r])] = !0;
	else return !0;
	return !1;
};
function H(e, t, n) {
	return V(e) && V(t) ? Oi(e + n * (t - e)) : t;
}
function zi(e, t, n) {
	if (!(!e || !e.length)) return e.find((e) => e && (typeof t == "function" ? t(e) : (0, Ai.default)(e, t)) === n);
}
var U = (e) => e == null, Bi = (e) => U(e) ? e : `${e.charAt(0).toUpperCase()}${e.slice(1)}`;
function Vi(e) {
	return e != null;
}
function Hi() {}
//#endregion
//#region ../../node_modules/recharts/es6/shape/Symbols.js
var Ui = [
	"type",
	"size",
	"sizeType"
];
function Wi() {
	return Wi = Object.assign ? Object.assign.bind() : function(e) {
		for (var t = 1; t < arguments.length; t++) {
			var n = arguments[t];
			for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
		}
		return e;
	}, Wi.apply(null, arguments);
}
function Gi(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function Ki(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? Gi(Object(n), !0).forEach(function(t) {
			qi(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Gi(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function qi(e, t, n) {
	return (t = Ji(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function Ji(e) {
	var t = Yi(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function Yi(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
function Xi(e, t) {
	if (e == null) return {};
	var n, r, i = Zi(e, t);
	if (Object.getOwnPropertySymbols) {
		var a = Object.getOwnPropertySymbols(e);
		for (r = 0; r < a.length; r++) n = a[r], t.indexOf(n) === -1 && {}.propertyIsEnumerable.call(e, n) && (i[n] = e[n]);
	}
	return i;
}
function Zi(e, t) {
	if (e == null) return {};
	var n = {};
	for (var r in e) if ({}.hasOwnProperty.call(e, r)) {
		if (t.indexOf(r) !== -1) continue;
		n[r] = e[r];
	}
	return n;
}
var Qi = {
	symbolCircle: xr,
	symbolCross: Sr,
	symbolDiamond: Tr,
	symbolSquare: Er,
	symbolStar: jr,
	symbolTriangle: Nr,
	symbolWye: Rr
}, $i = Math.PI / 180, ea = (e) => Qi[`symbol${Bi(e)}`] || xr, ta = (e, t, n) => {
	if (t === "area") return e;
	switch (n) {
		case "cross": return 5 * e * e / 9;
		case "diamond": return .5 * e * e / Math.sqrt(3);
		case "square": return e * e;
		case "star":
			var r = 18 * $i;
			return 1.25 * e * e * (Math.tan(r) - Math.tan(r * 2) * Math.tan(r) ** 2);
		case "triangle": return Math.sqrt(3) * e * e / 4;
		case "wye": return (21 - 10 * Math.sqrt(3)) * e * e / 8;
		default: return Math.PI * e * e / 4;
	}
}, na = (e, t) => {
	Qi[`symbol${Bi(e)}`] = t;
}, ra = (e) => {
	var { type: t = "circle", size: n = 64, sizeType: r = "area" } = e, i = Ki(Ki({}, Xi(e, Ui)), {}, {
		type: t,
		size: n,
		sizeType: r
	}), o = "circle";
	typeof t == "string" && (o = t);
	var s = () => {
		var e = ea(o), t = zr().type(e).size(ta(n, r, o))();
		if (t !== null) return t;
	}, { className: c, cx: l, cy: u } = i, d = Rn(i);
	return V(l) && V(u) && V(n) ? /* @__PURE__ */ a.createElement("path", Wi({}, d, {
		className: P("recharts-symbols", c),
		transform: `translate(${l}, ${u})`,
		d: s()
	})) : null;
};
ra.registerSymbol = na;
//#endregion
//#region ../../node_modules/recharts/es6/util/types.js
var ia = (e) => "radius" in e && "startAngle" in e && "endAngle" in e, aa = (e, t) => {
	if (!e || typeof e == "function" || typeof e == "boolean") return null;
	var n = e;
	if (/* @__PURE__ */ m(e) && (n = e.props), typeof n != "object" && typeof n != "function") return null;
	var r = {};
	return Object.keys(n).forEach((e) => {
		Mn(e) && typeof n[e] == "function" && (r[e] = t || ((t) => n[e](n, t)));
	}), r;
}, oa = (e, t, n) => (r) => (e(t, n, r), null), sa = (e, t, n) => {
	if (e === null || typeof e != "object" && typeof e != "function") return null;
	var r = null;
	return Object.keys(e).forEach((i) => {
		var a = e[i];
		Mn(i) && typeof a == "function" && (r ||= {}, r[i] = oa(a, t, n));
	}), r;
};
//#endregion
//#region ../../node_modules/recharts/es6/util/resolveDefaultProps.js
function ca(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function la(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? ca(Object(n), !0).forEach(function(t) {
			ua(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : ca(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function ua(e, t, n) {
	return (t = da(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function da(e) {
	var t = fa(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function fa(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
function pa(e, t) {
	var n = la({}, e), r = t;
	return Object.keys(t).reduce((e, t) => (e[t] === void 0 && r[t] !== void 0 && (e[t] = r[t]), e), n);
}
//#endregion
//#region ../../node_modules/es-toolkit/dist/array/uniqBy.js
var ma = /* @__PURE__ */ M(((e) => {
	Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
	function t(e, t) {
		let n = /* @__PURE__ */ new Map();
		for (let r = 0; r < e.length; r++) {
			let i = e[r], a = t(i, r, e);
			n.has(a) || n.set(a, i);
		}
		return Array.from(n.values());
	}
	e.uniqBy = t;
})), ha = /* @__PURE__ */ M(((e) => {
	Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
	function t(e, t) {
		return function(...n) {
			return e.apply(this, n.slice(0, t));
		};
	}
	e.ary = t;
})), ga = /* @__PURE__ */ M(((e) => {
	Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
	function t(e) {
		return e;
	}
	e.identity = t;
})), _a = /* @__PURE__ */ M(((e) => {
	Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
	function t(e) {
		return Number.isSafeInteger(e) && e >= 0;
	}
	e.isLength = t;
})), va = /* @__PURE__ */ M(((e) => {
	Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
	var t = _a();
	function n(e) {
		return e != null && typeof e != "function" && t.isLength(e.length);
	}
	e.isArrayLike = n;
})), ya = /* @__PURE__ */ M(((e) => {
	Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
	function t(e) {
		return typeof e == "object" && !!e;
	}
	e.isObjectLike = t;
})), ba = /* @__PURE__ */ M(((e) => {
	Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
	var t = va(), n = ya();
	function r(e) {
		return n.isObjectLike(e) && t.isArrayLike(e);
	}
	e.isArrayLikeObject = r;
})), xa = /* @__PURE__ */ M(((e) => {
	Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
	var t = Ti();
	function n(e) {
		return function(n) {
			return t.get(n, e);
		};
	}
	e.property = n;
})), Sa = /* @__PURE__ */ M(((e) => {
	Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
	function t(e) {
		return e !== null && (typeof e == "object" || typeof e == "function");
	}
	e.isObject = t;
})), Ca = /* @__PURE__ */ M(((e) => {
	Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
	function t(e) {
		return e == null || typeof e != "object" && typeof e != "function";
	}
	e.isPrimitive = t;
})), wa = /* @__PURE__ */ M(((e) => {
	Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
	function t(e, t) {
		return e === t || Number.isNaN(e) && Number.isNaN(t);
	}
	e.isEqualsSameValueZero = t;
})), Ta = /* @__PURE__ */ M(((e) => {
	Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
	var t = Sa(), n = Ca(), r = wa();
	function i(e, t, n) {
		return typeof n == "function" ? a(e, t, function e(t, r, i, o, s, c) {
			let l = n(t, r, i, o, s, c);
			return l === void 0 ? a(t, r, e, c) : !!l;
		}, /* @__PURE__ */ new Map()) : i(e, t, () => void 0);
	}
	function a(e, n, i, s) {
		if (n === e) return !0;
		switch (typeof n) {
			case "object": return o(e, n, i, s);
			case "function": return Object.keys(n).length > 0 ? a(e, { ...n }, i, s) : r.isEqualsSameValueZero(e, n);
			default: return t.isObject(e) ? typeof n == "string" ? n === "" : !0 : r.isEqualsSameValueZero(e, n);
		}
	}
	function o(e, t, r, i) {
		if (t == null) return !0;
		if (Array.isArray(t)) return c(e, t, r, i);
		if (t instanceof Map) return s(e, t, r, i);
		if (t instanceof Set) return l(e, t, r, i);
		let a = Object.keys(t);
		if (e == null || n.isPrimitive(e)) return a.length === 0;
		if (a.length === 0) return !0;
		if (i?.has(t)) return i.get(t) === e;
		i?.set(t, e);
		try {
			for (let o = 0; o < a.length; o++) {
				let s = a[o];
				if (!n.isPrimitive(e) && !(s in e) || t[s] === void 0 && e[s] !== void 0 || t[s] === null && e[s] !== null || !r(e[s], t[s], s, e, t, i)) return !1;
			}
			return !0;
		} finally {
			i?.delete(t);
		}
	}
	function s(e, t, n, r) {
		if (t.size === 0) return !0;
		if (!(e instanceof Map)) return !1;
		for (let [i, a] of t.entries()) if (n(e.get(i), a, i, e, t, r) === !1) return !1;
		return !0;
	}
	function c(e, t, n, r) {
		if (t.length === 0) return !0;
		if (!Array.isArray(e)) return !1;
		let i = /* @__PURE__ */ new Set();
		for (let a = 0; a < t.length; a++) {
			let o = t[a], s = !1;
			for (let c = 0; c < e.length; c++) {
				if (i.has(c)) continue;
				let l = e[c], u = !1;
				if (n(l, o, a, e, t, r) && (u = !0), u) {
					i.add(c), s = !0;
					break;
				}
			}
			if (!s) return !1;
		}
		return !0;
	}
	function l(e, t, n, r) {
		return t.size === 0 ? !0 : e instanceof Set ? c([...e], [...t], n, r) : !1;
	}
	e.isMatchWith = i, e.isSetMatch = l;
})), Ea = /* @__PURE__ */ M(((e) => {
	Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
	var t = Ta();
	function n(e, n) {
		return t.isMatchWith(e, n, () => void 0);
	}
	e.isMatch = n;
})), Da = /* @__PURE__ */ M(((e) => {
	Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
	function t(e) {
		return Object.getOwnPropertySymbols(e).filter((t) => Object.prototype.propertyIsEnumerable.call(e, t));
	}
	e.getSymbols = t;
})), Oa = /* @__PURE__ */ M(((e) => {
	Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
	function t(e) {
		return e == null ? e === void 0 ? "[object Undefined]" : "[object Null]" : Object.prototype.toString.call(e);
	}
	e.getTag = t;
})), ka = /* @__PURE__ */ M(((e) => {
	Object.defineProperty(e, Symbol.toStringTag, { value: "Module" }), e.argumentsTag = "[object Arguments]", e.arrayBufferTag = "[object ArrayBuffer]", e.arrayTag = "[object Array]", e.bigInt64ArrayTag = "[object BigInt64Array]", e.bigUint64ArrayTag = "[object BigUint64Array]", e.booleanTag = "[object Boolean]", e.dataViewTag = "[object DataView]", e.dateTag = "[object Date]", e.errorTag = "[object Error]", e.float32ArrayTag = "[object Float32Array]", e.float64ArrayTag = "[object Float64Array]", e.functionTag = "[object Function]", e.int16ArrayTag = "[object Int16Array]", e.int32ArrayTag = "[object Int32Array]", e.int8ArrayTag = "[object Int8Array]", e.mapTag = "[object Map]", e.numberTag = "[object Number]", e.objectTag = "[object Object]", e.regexpTag = "[object RegExp]", e.setTag = "[object Set]", e.stringTag = "[object String]", e.symbolTag = "[object Symbol]", e.uint16ArrayTag = "[object Uint16Array]", e.uint32ArrayTag = "[object Uint32Array]", e.uint8ArrayTag = "[object Uint8Array]", e.uint8ClampedArrayTag = "[object Uint8ClampedArray]";
})), Aa = /* @__PURE__ */ M(((e) => {
	Object.defineProperty(e, Symbol.toStringTag, { value: "Module" }), e.globalThis = typeof globalThis == "object" && globalThis || typeof window == "object" && window || typeof self == "object" && self || typeof global == "object" && global || (function() {
		return this;
	})() || Function("return this")();
})), ja = /* @__PURE__ */ M(((e) => {
	Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
	var t = Aa();
	function n(e) {
		return t.globalThis.Buffer !== void 0 && t.globalThis.Buffer.isBuffer(e);
	}
	e.isBuffer = n;
})), Ma = /* @__PURE__ */ M(((e) => {
	Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
	function t(e) {
		return ArrayBuffer.isView(e) && !(e instanceof DataView);
	}
	e.isTypedArray = t;
})), Na = /* @__PURE__ */ M(((e) => {
	Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
	var t = Da(), n = Oa(), r = ka(), i = ja(), a = Ca(), o = Ma();
	function s(e, t) {
		return c(e, void 0, e, /* @__PURE__ */ new Map(), t);
	}
	function c(e, t, n, r = /* @__PURE__ */ new Map(), s = void 0) {
		let d = s?.(e, t, n, r);
		if (d !== void 0) return d;
		if (a.isPrimitive(e)) return e;
		if (r.has(e)) return r.get(e);
		if (Array.isArray(e)) {
			let t = Array(e.length);
			r.set(e, t);
			for (let i = 0; i < e.length; i++) t[i] = c(e[i], i, n, r, s);
			return Object.hasOwn(e, "index") && (t.index = e.index), Object.hasOwn(e, "input") && (t.input = e.input), t;
		}
		if (e instanceof Date) return new Date(e.getTime());
		if (e instanceof RegExp) {
			let t = new RegExp(e.source, e.flags);
			return t.lastIndex = e.lastIndex, t;
		}
		if (e instanceof Map) {
			let t = /* @__PURE__ */ new Map();
			r.set(e, t);
			for (let [i, a] of e) t.set(i, c(a, i, n, r, s));
			return t;
		}
		if (e instanceof Set) {
			let t = /* @__PURE__ */ new Set();
			r.set(e, t);
			for (let i of e) t.add(c(i, void 0, n, r, s));
			return t;
		}
		if (i.isBuffer(e)) return e.subarray();
		if (o.isTypedArray(e)) {
			let t = new (Object.getPrototypeOf(e)).constructor(e.length);
			r.set(e, t);
			for (let i = 0; i < e.length; i++) t[i] = c(e[i], i, n, r, s);
			return t;
		}
		if (e instanceof ArrayBuffer || typeof SharedArrayBuffer < "u" && e instanceof SharedArrayBuffer) return e.slice(0);
		if (e instanceof DataView) {
			let t = new DataView(e.buffer.slice(0), e.byteOffset, e.byteLength);
			return r.set(e, t), l(t, e, n, r, s), t;
		}
		if (typeof File < "u" && e instanceof File) {
			let t = new File([e], e.name, { type: e.type });
			return r.set(e, t), l(t, e, n, r, s), t;
		}
		if (typeof Blob < "u" && e instanceof Blob) {
			let t = new Blob([e], { type: e.type });
			return r.set(e, t), l(t, e, n, r, s), t;
		}
		if (e instanceof Error) {
			let t = structuredClone(e);
			return r.set(e, t), t.message = e.message, t.name = e.name, t.stack = e.stack, t.cause = e.cause, t.constructor = e.constructor, l(t, e, n, r, s), t;
		}
		if (e instanceof Boolean) {
			let t = new Boolean(e.valueOf());
			return r.set(e, t), l(t, e, n, r, s), t;
		}
		if (e instanceof Number) {
			let t = new Number(e.valueOf());
			return r.set(e, t), l(t, e, n, r, s), t;
		}
		if (e instanceof String) {
			let t = new String(e.valueOf());
			return r.set(e, t), l(t, e, n, r, s), t;
		}
		if (typeof e == "object" && u(e)) {
			let t = Object.create(Object.getPrototypeOf(e));
			return r.set(e, t), l(t, e, n, r, s), t;
		}
		return e;
	}
	function l(e, n, r = e, i, a) {
		let o = [...Object.keys(n), ...t.getSymbols(n)];
		for (let t = 0; t < o.length; t++) {
			let s = o[t], l = Object.getOwnPropertyDescriptor(e, s);
			(l == null || l.writable) && (e[s] = c(n[s], s, r, i, a));
		}
	}
	function u(e) {
		switch (n.getTag(e)) {
			case r.argumentsTag:
			case r.arrayTag:
			case r.arrayBufferTag:
			case r.dataViewTag:
			case r.booleanTag:
			case r.dateTag:
			case r.float32ArrayTag:
			case r.float64ArrayTag:
			case r.int8ArrayTag:
			case r.int16ArrayTag:
			case r.int32ArrayTag:
			case r.mapTag:
			case r.numberTag:
			case r.objectTag:
			case r.regexpTag:
			case r.setTag:
			case r.stringTag:
			case r.symbolTag:
			case r.uint8ArrayTag:
			case r.uint8ClampedArrayTag:
			case r.uint16ArrayTag:
			case r.uint32ArrayTag: return !0;
			default: return !1;
		}
	}
	e.cloneDeepWith = s, e.cloneDeepWithImpl = c, e.copyProperties = l;
})), Pa = /* @__PURE__ */ M(((e) => {
	Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
	var t = Na();
	function n(e) {
		return t.cloneDeepWithImpl(e, void 0, e, /* @__PURE__ */ new Map(), void 0);
	}
	e.cloneDeep = n;
})), Fa = /* @__PURE__ */ M(((e) => {
	Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
	var t = Ea(), n = Pa();
	function r(e) {
		return e = n.cloneDeep(e), (n) => t.isMatch(n, e);
	}
	e.matches = r;
})), Ia = /* @__PURE__ */ M(((e) => {
	Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
	var t = Na(), n = Oa(), r = ka();
	function i(e, i) {
		return t.cloneDeepWith(e, (a, o, s, c) => {
			let l = i?.(a, o, s, c);
			if (l !== void 0) return l;
			if (typeof e == "object") {
				if (n.getTag(e) === r.objectTag && typeof e.constructor != "function") {
					let n = {};
					return c.set(e, n), t.copyProperties(n, e, s, c), n;
				}
				switch (Object.prototype.toString.call(e)) {
					case r.numberTag:
					case r.stringTag:
					case r.booleanTag: {
						let n = new e.constructor(e?.valueOf());
						return t.copyProperties(n, e), n;
					}
					case r.argumentsTag: {
						let n = {};
						return t.copyProperties(n, e), n.length = e.length, n[Symbol.iterator] = e[Symbol.iterator], n;
					}
					default: return;
				}
			}
		});
	}
	e.cloneDeepWith = i;
})), La = /* @__PURE__ */ M(((e) => {
	Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
	var t = Ia();
	function n(e) {
		return t.cloneDeepWith(e);
	}
	e.cloneDeep = n;
})), Ra = /* @__PURE__ */ M(((e) => {
	Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
	var t = /^(?:0|[1-9]\d*)$/;
	function n(e, n = 2 ** 53 - 1) {
		switch (typeof e) {
			case "number": return Number.isInteger(e) && e >= 0 && e < n;
			case "symbol": return !1;
			case "string": return t.test(e);
		}
	}
	e.isIndex = n;
})), za = /* @__PURE__ */ M(((e) => {
	Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
	var t = Oa();
	function n(e) {
		return typeof e == "object" && !!e && t.getTag(e) === "[object Arguments]";
	}
	e.isArguments = n;
})), Ba = /* @__PURE__ */ M(((e) => {
	Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
	var t = xi(), n = Ra(), r = za(), i = wi();
	function a(e, a) {
		let o;
		if (o = Array.isArray(a) ? a : typeof a == "string" && t.isDeepKey(a) && e?.[a] == null ? i.toPath(a) : [a], o.length === 0) return !1;
		let s = e;
		for (let e = 0; e < o.length; e++) {
			let t = o[e];
			if ((s == null || !Object.hasOwn(s, t)) && !((Array.isArray(s) || r.isArguments(s)) && n.isIndex(t) && t < s.length)) return !1;
			s = s[t];
		}
		return !0;
	}
	e.has = a;
})), Va = /* @__PURE__ */ M(((e) => {
	Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
	var t = Ea(), n = Si(), r = La(), i = Ti(), a = Ba();
	function o(e, o) {
		switch (typeof e) {
			case "object":
				Object.is(e?.valueOf(), -0) && (e = "-0");
				break;
			case "number":
				e = n.toKey(e);
				break;
		}
		return o = r.cloneDeep(o), function(n) {
			let r = i.get(n, e);
			return r === void 0 ? a.has(n, e) : o === void 0 ? r === void 0 : t.isMatch(r, o);
		};
	}
	e.matchesProperty = o;
})), Ha = /* @__PURE__ */ M(((e) => {
	Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
	var t = ga(), n = xa(), r = Fa(), i = Va();
	function a(e) {
		if (e == null) return t.identity;
		switch (typeof e) {
			case "function": return e;
			case "object": return Array.isArray(e) && e.length === 2 ? i.matchesProperty(e[0], e[1]) : r.matches(e);
			case "string":
			case "symbol":
			case "number": return n.property(e);
		}
	}
	e.iteratee = a;
})), Ua = /* @__PURE__ */ M(((e) => {
	Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
	var t = ma(), n = ha(), r = ga(), i = ba(), a = Ha();
	function o(e, o = r.identity) {
		return i.isArrayLikeObject(e) ? t.uniqBy(Array.from(e), n.ary(a.iteratee(o), 1)) : [];
	}
	e.uniqBy = o;
})), Wa = /* @__PURE__ */ N((/* @__PURE__ */ M(((e, t) => {
	t.exports = Ua().uniqBy;
})))());
function Ga(e, t, n) {
	return t === !0 ? (0, Wa.default)(e, n) : typeof t == "function" ? (0, Wa.default)(e, t) : e;
}
//#endregion
//#region ../../node_modules/use-sync-external-store/cjs/use-sync-external-store-shim/with-selector.production.js
var Ka = /* @__PURE__ */ M(((e) => {
	var t = re("react"), n = Jt();
	function r(e, t) {
		return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t;
	}
	var i = typeof Object.is == "function" ? Object.is : r, a = n.useSyncExternalStore, o = t.useRef, s = t.useEffect, c = t.useMemo, l = t.useDebugValue;
	e.useSyncExternalStoreWithSelector = function(e, t, n, r, u) {
		var d = o(null);
		if (d.current === null) {
			var f = {
				hasValue: !1,
				value: null
			};
			d.current = f;
		} else f = d.current;
		d = c(function() {
			function e(e) {
				if (!a) {
					if (a = !0, o = e, e = r(e), u !== void 0 && f.hasValue) {
						var t = f.value;
						if (u(t, e)) return s = t;
					}
					return s = e;
				}
				if (t = s, i(o, e)) return t;
				var n = r(e);
				return u !== void 0 && u(t, n) ? (o = e, t) : (o = e, s = n);
			}
			var a = !1, o, s, c = n === void 0 ? null : n;
			return [function() {
				return e(t());
			}, c === null ? void 0 : function() {
				return e(c());
			}];
		}, [
			t,
			n,
			r,
			u
		]);
		var p = a(e, d[0], d[1]);
		return s(function() {
			f.hasValue = !0, f.value = p;
		}, [p]), l(p), p;
	};
})), qa = /* @__PURE__ */ M(((e) => {
	process.env.NODE_ENV !== "production" && (function() {
		function t(e, t) {
			return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t;
		}
		typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart == "function" && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart(Error());
		var n = re("react"), r = Jt(), i = typeof Object.is == "function" ? Object.is : t, a = r.useSyncExternalStore, o = n.useRef, s = n.useEffect, c = n.useMemo, l = n.useDebugValue;
		e.useSyncExternalStoreWithSelector = function(e, t, n, r, u) {
			var d = o(null);
			if (d.current === null) {
				var f = {
					hasValue: !1,
					value: null
				};
				d.current = f;
			} else f = d.current;
			d = c(function() {
				function e(e) {
					if (!a) {
						if (a = !0, o = e, e = r(e), u !== void 0 && f.hasValue) {
							var t = f.value;
							if (u(t, e)) return s = t;
						}
						return s = e;
					}
					if (t = s, i(o, e)) return t;
					var n = r(e);
					return u !== void 0 && u(t, n) ? (o = e, t) : (o = e, s = n);
				}
				var a = !1, o, s, c = n === void 0 ? null : n;
				return [function() {
					return e(t());
				}, c === null ? void 0 : function() {
					return e(c());
				}];
			}, [
				t,
				n,
				r,
				u
			]);
			var p = a(e, d[0], d[1]);
			return s(function() {
				f.hasValue = !0, f.value = p;
			}, [p]), l(p), p;
		}, typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop == "function" && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop(Error());
	})();
})), Ja = /* @__PURE__ */ M(((e, t) => {
	process.env.NODE_ENV === "production" ? t.exports = Ka() : t.exports = qa();
})), Ya = /* @__PURE__ */ d(null), Xa = Ja(), Za = (e) => e, Qa = () => {
	var e = _(Ya);
	return e ? e.store.dispatch : Za;
}, $a = () => {}, eo = () => $a, to = (e, t) => e === t;
function W(e) {
	var t = _(Ya), n = x(() => t ? (t) => {
		if (t != null) return e(t);
	} : $a, [t, e]);
	return (0, Xa.useSyncExternalStoreWithSelector)(t ? t.subscription.addNestedSub : eo, t ? t.store.getState : $a, t ? t.store.getState : $a, n, to);
}
//#endregion
//#region ../../node_modules/reselect/dist/reselect.mjs
var no = (e, t, n) => {
	if (t.length === 1 && t[0] === n) {
		let t = !1;
		try {
			let n = {};
			e(n) === n && (t = !0);
		} catch {}
		if (t) {
			let e;
			try {
				throw Error();
			} catch (t) {
				({stack: e} = t);
			}
			console.warn("The result function returned its own inputs without modification. e.g\n`createSelector([state => state.todos], todos => todos)`\nThis could lead to inefficient memoization and unnecessary re-renders.\nEnsure transformation logic is in the result function, and extraction logic is in the input selectors.", { stack: e });
		}
	}
}, ro = (e, t, n) => {
	let { memoize: r, memoizeOptions: i } = t, { inputSelectorResults: a, inputSelectorResultsCopy: o } = e, s = r(() => ({}), ...i);
	if (s.apply(null, a) !== s.apply(null, o)) {
		let e;
		try {
			throw Error();
		} catch (t) {
			({stack: e} = t);
		}
		console.warn("An input selector returned a different result when passed same arguments.\nThis means your output selector will likely run more frequently than intended.\nAvoid returning a new reference inside your input selector, e.g.\n`createSelector([state => state.todos.map(todo => todo.id)], todoIds => todoIds.length)`", {
			arguments: n,
			firstInputs: a,
			secondInputs: o,
			stack: e
		});
	}
}, io = {
	inputStabilityCheck: "once",
	identityFunctionCheck: "once"
};
function ao(e, t = `expected a function, instead received ${typeof e}`) {
	if (typeof e != "function") throw TypeError(t);
}
function oo(e, t = `expected an object, instead received ${typeof e}`) {
	if (typeof e != "object") throw TypeError(t);
}
function so(e, t = "expected all items to be functions, instead received the following types: ") {
	if (!e.every((e) => typeof e == "function")) {
		let n = e.map((e) => typeof e == "function" ? `function ${e.name || "unnamed"}()` : typeof e).join(", ");
		throw TypeError(`${t}[${n}]`);
	}
}
var co = (e) => Array.isArray(e) ? e : [e];
function lo(e) {
	let t = Array.isArray(e[0]) ? e[0] : e;
	return so(t, "createSelector expects all input-selectors to be functions, but received the following types: "), t;
}
function uo(e, t) {
	let n = [], { length: r } = e;
	for (let i = 0; i < r; i++) n.push(e[i].apply(null, t));
	return n;
}
var fo = (e, t) => {
	let { identityFunctionCheck: n, inputStabilityCheck: r } = {
		...io,
		...t
	};
	return {
		identityFunctionCheck: {
			shouldRun: n === "always" || n === "once" && e,
			run: no
		},
		inputStabilityCheck: {
			shouldRun: r === "always" || r === "once" && e,
			run: ro
		}
	};
}, po = class {
	constructor(e) {
		this.value = e;
	}
	deref() {
		return this.value;
	}
}, mo = typeof WeakRef < "u" ? WeakRef : po, ho = 0, go = 1;
function _o() {
	return {
		s: ho,
		v: void 0,
		o: null,
		p: null
	};
}
function vo(e, t = {}) {
	let n = _o(), { resultEqualityCheck: r } = t, i, a = 0;
	function o() {
		let t = n, { length: o } = arguments;
		for (let e = 0, n = o; e < n; e++) {
			let n = arguments[e];
			if (typeof n == "function" || typeof n == "object" && n) {
				let e = t.o;
				e === null && (t.o = e = /* @__PURE__ */ new WeakMap());
				let r = e.get(n);
				r === void 0 ? (t = _o(), e.set(n, t)) : t = r;
			} else {
				let e = t.p;
				e === null && (t.p = e = /* @__PURE__ */ new Map());
				let r = e.get(n);
				r === void 0 ? (t = _o(), e.set(n, t)) : t = r;
			}
		}
		let s = t, c;
		if (t.s === go) c = t.v;
		else if (c = e.apply(null, arguments), a++, r) {
			let e = i?.deref?.() ?? i;
			e != null && r(e, c) && (c = e, a !== 0 && a--), i = typeof c == "object" && c || typeof c == "function" ? new mo(c) : c;
		}
		return s.s = go, s.v = c, c;
	}
	return o.clearCache = () => {
		n = _o(), o.resetResultsCount();
	}, o.resultsCount = () => a, o.resetResultsCount = () => {
		a = 0;
	}, o;
}
function yo(e, ...t) {
	let n = typeof e == "function" ? {
		memoize: e,
		memoizeOptions: t
	} : e, r = (...e) => {
		let t = 0, r = 0, i, a = {}, o = e.pop();
		typeof o == "object" && (a = o, o = e.pop()), ao(o, `createSelector expects an output function after the inputs, but received: [${typeof o}]`);
		let { memoize: s, memoizeOptions: c = [], argsMemoize: l = vo, argsMemoizeOptions: u = [], devModeChecks: d = {} } = {
			...n,
			...a
		}, f = co(c), p = co(u), m = lo(e), h = s(function() {
			return t++, o.apply(null, arguments);
		}, ...f), g = !0, _ = l(function() {
			r++;
			let e = uo(m, arguments);
			if (i = h.apply(null, e), process.env.NODE_ENV !== "production") {
				let { identityFunctionCheck: t, inputStabilityCheck: n } = fo(g, d);
				if (t.shouldRun && t.run(o, e, i), n.shouldRun) {
					let t = uo(m, arguments);
					n.run({
						inputSelectorResults: e,
						inputSelectorResultsCopy: t
					}, {
						memoize: s,
						memoizeOptions: f
					}, arguments);
				}
				g &&= !1;
			}
			return i;
		}, ...p);
		return Object.assign(_, {
			resultFunc: o,
			memoizedResultFunc: h,
			dependencies: m,
			dependencyRecomputations: () => r,
			resetDependencyRecomputations: () => {
				r = 0;
			},
			lastResult: () => i,
			recomputations: () => t,
			resetRecomputations: () => {
				t = 0;
			},
			memoize: s,
			argsMemoize: l
		});
	};
	return Object.assign(r, { withTypes: () => r }), r;
}
var G = /* @__PURE__ */ yo(vo), bo = Object.assign((e, t = G) => {
	oo(e, `createStructuredSelector expects first argument to be an object where each property is a selector, instead received a ${typeof e}`);
	let n = Object.keys(e);
	return t(n.map((t) => e[t]), (...e) => e.reduce((e, t, r) => (e[n[r]] = t, e), {}));
}, { withTypes: () => bo }), xo = /* @__PURE__ */ M(((e) => {
	Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
	function t(e) {
		return typeof e == "symbol" ? 1 : e === null ? 2 : e === void 0 ? 3 : e === e ? 0 : 4;
	}
	e.compareValues = (e, n, r) => {
		if (e !== n) {
			let i = t(e), a = t(n);
			if (i === a && i === 0) {
				if (e < n) return r === "desc" ? 1 : -1;
				if (e > n) return r === "desc" ? -1 : 1;
			}
			return r === "desc" ? a - i : i - a;
		}
		return 0;
	};
})), So = /* @__PURE__ */ M(((e) => {
	Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
	function t(e) {
		return typeof e == "symbol" || e instanceof Symbol;
	}
	e.isSymbol = t;
})), Co = /* @__PURE__ */ M(((e) => {
	Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
	var t = So(), n = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/, r = /^\w*$/;
	function i(e, i) {
		return Array.isArray(e) ? !1 : typeof e == "number" || typeof e == "boolean" || e == null || t.isSymbol(e) ? !0 : typeof e == "string" && (r.test(e) || !n.test(e)) || i != null && Object.hasOwn(i, e);
	}
	e.isKey = i;
})), wo = /* @__PURE__ */ M(((e) => {
	Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
	var t = xo(), n = Co(), r = wi();
	function i(e, i, a, o) {
		if (e == null) return [];
		a = o ? void 0 : a, Array.isArray(e) || (e = Object.values(e)), Array.isArray(i) || (i = i == null ? [null] : [i]), i.length === 0 && (i = [null]), Array.isArray(a) || (a = a == null ? [] : [a]), a = a.map((e) => String(e));
		let s = (e, t) => {
			let n = e;
			for (let e = 0; e < t.length && n != null; ++e) n = n[t[e]];
			return n;
		}, c = (e, t) => t == null || e == null ? t : typeof e == "object" && "key" in e ? Object.hasOwn(t, e.key) ? t[e.key] : s(t, e.path) : typeof e == "function" ? e(t) : Array.isArray(e) ? s(t, e) : typeof t == "object" ? t[e] : t, l = i.map((e) => (Array.isArray(e) && e.length === 1 && (e = e[0]), e == null || typeof e == "function" || Array.isArray(e) || n.isKey(e) ? e : {
			key: e,
			path: r.toPath(e)
		}));
		return e.map((e) => ({
			original: e,
			criteria: l.map((t) => c(t, e))
		})).slice().sort((e, n) => {
			for (let r = 0; r < l.length; r++) {
				let i = t.compareValues(e.criteria[r], n.criteria[r], a[r]);
				if (i !== 0) return i;
			}
			return 0;
		}).map((e) => e.original);
	}
	e.orderBy = i;
})), To = /* @__PURE__ */ M(((e) => {
	Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
	function t(e, t = 1) {
		let n = [], r = Math.floor(t), i = (e, t) => {
			for (let a = 0; a < e.length; a++) {
				let o = e[a];
				Array.isArray(o) && t < r ? i(o, t + 1) : n.push(o);
			}
		};
		return i(e, 0), n;
	}
	e.flatten = t;
})), Eo = /* @__PURE__ */ M(((e) => {
	Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
	var t = Ra(), n = va(), r = Sa(), i = wa();
	function a(e, a, o) {
		return r.isObject(o) && (typeof a == "number" && n.isArrayLike(o) && t.isIndex(a) && a < o.length || typeof a == "string" && a in o) ? i.isEqualsSameValueZero(o[a], e) : !1;
	}
	e.isIterateeCall = a;
})), Do = /* @__PURE__ */ M(((e) => {
	Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
	var t = wo(), n = To(), r = Eo();
	function i(e, ...i) {
		let a = i.length;
		return a > 1 && r.isIterateeCall(e, i[0], i[1]) ? i = [] : a > 2 && r.isIterateeCall(i[0], i[1], i[2]) && (i = [i[0]]), t.orderBy(e, n.flatten(i), ["asc"]);
	}
	e.sortBy = i;
})), Oo = /* @__PURE__ */ N((/* @__PURE__ */ M(((e, t) => {
	t.exports = Do().sortBy;
})))()), ko = (e) => e.legend.settings, Ao = (e) => e.legend.size;
G([(e) => e.legend.payload, ko], (e, t) => {
	var { itemSorter: n } = t, r = e.flat(1);
	return n ? (0, Oo.default)(r, n) : r;
});
//#endregion
//#region ../../node_modules/recharts/es6/util/useElementOffset.js
var jo = 1;
function Mo() {
	var e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : [], [t, n] = C({
		height: 0,
		left: 0,
		top: 0,
		width: 0
	});
	return [t, g((e) => {
		if (e != null) {
			var r = e.getBoundingClientRect(), i = {
				height: r.height,
				left: r.left,
				top: r.top,
				width: r.width
			};
			(Math.abs(i.height - t.height) > jo || Math.abs(i.left - t.left) > jo || Math.abs(i.top - t.top) > jo || Math.abs(i.width - t.width) > jo) && n({
				height: i.height,
				left: i.left,
				top: i.top,
				width: i.width
			});
		}
	}, [
		t.width,
		t.height,
		t.top,
		t.left,
		...e
	])];
}
//#endregion
//#region ../../node_modules/redux/dist/redux.mjs
function No(e) {
	return `Minified Redux error #${e}; visit https://redux.js.org/Errors?code=${e} for the full message or use the non-minified dev environment for full errors. `;
}
var Po = typeof Symbol == "function" && Symbol.observable || "@@observable", Fo = () => Math.random().toString(36).substring(7).split("").join("."), Io = {
	INIT: `@@redux/INIT${/* @__PURE__ */ Fo()}`,
	REPLACE: `@@redux/REPLACE${/* @__PURE__ */ Fo()}`,
	PROBE_UNKNOWN_ACTION: () => `@@redux/PROBE_UNKNOWN_ACTION${Fo()}`
};
function Lo(e) {
	if (typeof e != "object" || !e) return !1;
	let t = e;
	for (; Object.getPrototypeOf(t) !== null;) t = Object.getPrototypeOf(t);
	return Object.getPrototypeOf(e) === t || Object.getPrototypeOf(e) === null;
}
function Ro(e) {
	if (e === void 0) return "undefined";
	if (e === null) return "null";
	let t = typeof e;
	switch (t) {
		case "boolean":
		case "string":
		case "number":
		case "symbol":
		case "function": return t;
	}
	if (Array.isArray(e)) return "array";
	if (Vo(e)) return "date";
	if (Bo(e)) return "error";
	let n = zo(e);
	switch (n) {
		case "Symbol":
		case "Promise":
		case "WeakMap":
		case "WeakSet":
		case "Map":
		case "Set": return n;
	}
	return Object.prototype.toString.call(e).slice(8, -1).toLowerCase().replace(/\s/g, "");
}
function zo(e) {
	return typeof e.constructor == "function" ? e.constructor.name : null;
}
function Bo(e) {
	return e instanceof Error || typeof e.message == "string" && e.constructor && typeof e.constructor.stackTraceLimit == "number";
}
function Vo(e) {
	return e instanceof Date ? !0 : typeof e.toDateString == "function" && typeof e.getDate == "function" && typeof e.setDate == "function";
}
function Ho(e) {
	let t = typeof e;
	return process.env.NODE_ENV !== "production" && (t = Ro(e)), t;
}
function Uo(e, t, n) {
	if (typeof e != "function") throw Error(process.env.NODE_ENV === "production" ? No(2) : `Expected the root reducer to be a function. Instead, received: '${Ho(e)}'`);
	if (typeof t == "function" && typeof n == "function" || typeof n == "function" && typeof arguments[3] == "function") throw Error(process.env.NODE_ENV === "production" ? No(0) : "It looks like you are passing several store enhancers to createStore(). This is not supported. Instead, compose them together to a single function. See https://redux.js.org/tutorials/fundamentals/part-4-store#creating-a-store-with-enhancers for an example.");
	if (typeof t == "function" && n === void 0 && (n = t, t = void 0), n !== void 0) {
		if (typeof n != "function") throw Error(process.env.NODE_ENV === "production" ? No(1) : `Expected the enhancer to be a function. Instead, received: '${Ho(n)}'`);
		return n(Uo)(e, t);
	}
	let r = e, i = t, a = /* @__PURE__ */ new Map(), o = a, s = 0, c = !1;
	function l() {
		o === a && (o = /* @__PURE__ */ new Map(), a.forEach((e, t) => {
			o.set(t, e);
		}));
	}
	function u() {
		if (c) throw Error(process.env.NODE_ENV === "production" ? No(3) : "You may not call store.getState() while the reducer is executing. The reducer has already received the state as an argument. Pass it down from the top reducer instead of reading it from the store.");
		return i;
	}
	function d(e) {
		if (typeof e != "function") throw Error(process.env.NODE_ENV === "production" ? No(4) : `Expected the listener to be a function. Instead, received: '${Ho(e)}'`);
		if (c) throw Error(process.env.NODE_ENV === "production" ? No(5) : "You may not call store.subscribe() while the reducer is executing. If you would like to be notified after the store has been updated, subscribe from a component and invoke store.getState() in the callback to access the latest state. See https://redux.js.org/api/store#subscribelistener for more details.");
		let t = !0;
		l();
		let n = s++;
		return o.set(n, e), function() {
			if (t) {
				if (c) throw Error(process.env.NODE_ENV === "production" ? No(6) : "You may not unsubscribe from a store listener while the reducer is executing. See https://redux.js.org/api/store#subscribelistener for more details.");
				t = !1, l(), o.delete(n), a = null;
			}
		};
	}
	function f(e) {
		if (!Lo(e)) throw Error(process.env.NODE_ENV === "production" ? No(7) : `Actions must be plain objects. Instead, the actual type was: '${Ho(e)}'. You may need to add middleware to your store setup to handle dispatching other values, such as 'redux-thunk' to handle dispatching functions. See https://redux.js.org/tutorials/fundamentals/part-4-store#middleware and https://redux.js.org/tutorials/fundamentals/part-6-async-logic#using-the-redux-thunk-middleware for examples.`);
		if (e.type === void 0) throw Error(process.env.NODE_ENV === "production" ? No(8) : "Actions may not have an undefined \"type\" property. You may have misspelled an action type string constant.");
		if (typeof e.type != "string") throw Error(process.env.NODE_ENV === "production" ? No(17) : `Action "type" property must be a string. Instead, the actual type was: '${Ho(e.type)}'. Value was: '${e.type}' (stringified)`);
		if (c) throw Error(process.env.NODE_ENV === "production" ? No(9) : "Reducers may not dispatch actions.");
		try {
			c = !0, i = r(i, e);
		} finally {
			c = !1;
		}
		return (a = o).forEach((e) => {
			e();
		}), e;
	}
	function p(e) {
		if (typeof e != "function") throw Error(process.env.NODE_ENV === "production" ? No(10) : `Expected the nextReducer to be a function. Instead, received: '${Ho(e)}`);
		r = e, f({ type: Io.REPLACE });
	}
	function m() {
		let e = d;
		return {
			subscribe(t) {
				if (typeof t != "object" || !t) throw Error(process.env.NODE_ENV === "production" ? No(11) : `Expected the observer to be an object. Instead, received: '${Ho(t)}'`);
				function n() {
					let e = t;
					e.next && e.next(u());
				}
				return n(), { unsubscribe: e(n) };
			},
			[Po]() {
				return this;
			}
		};
	}
	return f({ type: Io.INIT }), {
		dispatch: f,
		subscribe: d,
		getState: u,
		replaceReducer: p,
		[Po]: m
	};
}
function Wo(e) {
	typeof console < "u" && typeof console.error == "function" && console.error(e);
	try {
		throw Error(e);
	} catch {}
}
function Go(e, t, n, r) {
	let i = Object.keys(t), a = n && n.type === Io.INIT ? "preloadedState argument passed to createStore" : "previous state received by the reducer";
	if (i.length === 0) return "Store does not have a valid reducer. Make sure the argument passed to combineReducers is an object whose values are reducers.";
	if (!Lo(e)) return `The ${a} has unexpected type of "${Ho(e)}". Expected argument to be an object with the following keys: "${i.join("\", \"")}"`;
	let o = Object.keys(e).filter((e) => !t.hasOwnProperty(e) && !r[e]);
	if (o.forEach((e) => {
		r[e] = !0;
	}), !(n && n.type === Io.REPLACE) && o.length > 0) return `Unexpected ${o.length > 1 ? "keys" : "key"} "${o.join("\", \"")}" found in ${a}. Expected to find one of the known reducer keys instead: "${i.join("\", \"")}". Unexpected keys will be ignored.`;
}
function Ko(e) {
	Object.keys(e).forEach((t) => {
		let n = e[t];
		if (n(void 0, { type: Io.INIT }) === void 0) throw Error(process.env.NODE_ENV === "production" ? No(12) : `The slice reducer for key "${t}" returned undefined during initialization. If the state passed to the reducer is undefined, you must explicitly return the initial state. The initial state may not be undefined. If you don't want to set a value for this reducer, you can use null instead of undefined.`);
		if (n(void 0, { type: Io.PROBE_UNKNOWN_ACTION() }) === void 0) throw Error(process.env.NODE_ENV === "production" ? No(13) : `The slice reducer for key "${t}" returned undefined when probed with a random type. Don't try to handle '${Io.INIT}' or other actions in "redux/*" namespace. They are considered private. Instead, you must return the current state for any unknown actions, unless it is undefined, in which case you must return the initial state, regardless of the action type. The initial state may not be undefined, but can be null.`);
	});
}
function qo(e) {
	let t = Object.keys(e), n = {};
	for (let r = 0; r < t.length; r++) {
		let i = t[r];
		process.env.NODE_ENV !== "production" && e[i] === void 0 && Wo(`No reducer provided for key "${i}"`), typeof e[i] == "function" && (n[i] = e[i]);
	}
	let r = Object.keys(n), i;
	process.env.NODE_ENV !== "production" && (i = {});
	let a;
	try {
		Ko(n);
	} catch (e) {
		a = e;
	}
	return function(e = {}, t) {
		if (a) throw a;
		if (process.env.NODE_ENV !== "production") {
			let r = Go(e, n, t, i);
			r && Wo(r);
		}
		let o = !1, s = {};
		for (let i = 0; i < r.length; i++) {
			let a = r[i], c = n[a], l = e[a], u = c(l, t);
			if (u === void 0) {
				let e = t && t.type;
				throw Error(process.env.NODE_ENV === "production" ? No(14) : `When called with an action of type ${e ? `"${String(e)}"` : "(unknown type)"}, the slice reducer for key "${a}" returned undefined. To ignore an action, you must explicitly return the previous state. If you want this reducer to hold no value, you can return null instead of undefined.`);
			}
			s[a] = u, o ||= u !== l;
		}
		return o ||= r.length !== Object.keys(e).length, o ? s : e;
	};
}
function Jo(...e) {
	return e.length === 0 ? (e) => e : e.length === 1 ? e[0] : e.reduce((e, t) => (...n) => e(t(...n)));
}
function Yo(...e) {
	return (t) => (n, r) => {
		let i = t(n, r), a = () => {
			throw Error(process.env.NODE_ENV === "production" ? No(15) : "Dispatching while constructing your middleware is not allowed. Other middleware would not be applied to this dispatch.");
		}, o = {
			getState: i.getState,
			dispatch: (e, ...t) => a(e, ...t)
		};
		return a = Jo(...e.map((e) => e(o)))(i.dispatch), {
			...i,
			dispatch: a
		};
	};
}
function Xo(e) {
	return Lo(e) && "type" in e && typeof e.type == "string";
}
//#endregion
//#region ../../node_modules/@reduxjs/toolkit/node_modules/immer/dist/immer.mjs
var Zo = Symbol.for("immer-nothing"), Qo = Symbol.for("immer-draftable"), $o = Symbol.for("immer-state"), es = process.env.NODE_ENV === "production" ? [] : [
	function(e) {
		return `The plugin for '${e}' has not been loaded into Immer. To enable the plugin, import and call \`enable${e}()\` when initializing your application.`;
	},
	function(e) {
		return `produce can only be called on things that are draftable: plain objects, arrays, Map, Set or classes that are marked with '[immerable]: true'. Got '${e}'`;
	},
	"This object has been frozen and should not be mutated",
	function(e) {
		return "Cannot use a proxy that has been revoked. Did you pass an object from inside an immer function to an async process? " + e;
	},
	"An immer producer returned a new value *and* modified its draft. Either return a new value *or* modify the draft.",
	"Immer forbids circular references",
	"The first or second argument to `produce` must be a function",
	"The third argument to `produce` must be a function or undefined",
	"First argument to `createDraft` must be a plain object, an array, or an immerable object",
	"First argument to `finishDraft` must be a draft returned by `createDraft`",
	function(e) {
		return `'current' expects a draft, got: ${e}`;
	},
	"Object.defineProperty() cannot be used on an Immer draft",
	"Object.setPrototypeOf() cannot be used on an Immer draft",
	"Immer only supports deleting array indices",
	"Immer only supports setting array indices and the 'length' property",
	function(e) {
		return `'original' expects a draft, got: ${e}`;
	}
];
function ts(e, ...t) {
	if (process.env.NODE_ENV !== "production") {
		let n = es[e], r = Ts(n) ? n.apply(null, t) : n;
		throw Error(`[Immer] ${r}`);
	}
	throw Error(`[Immer] minified error nr: ${e}. Full error at: https://bit.ly/3cXEKWf`);
}
var ns = Object, rs = ns.getPrototypeOf, is = "constructor", as = "prototype", os = "configurable", ss = "enumerable", cs = "writable", ls = "value", us = (e) => !!e && !!e[$o];
function ds(e) {
	return e ? ms(e) || xs(e) || !!e[Qo] || !!e[is]?.[Qo] || Ss(e) || Cs(e) : !1;
}
var fs = ns[as][is].toString(), ps = /* @__PURE__ */ new WeakMap();
function ms(e) {
	if (!e || !ws(e)) return !1;
	let t = rs(e);
	if (t === null || t === ns[as]) return !0;
	let n = ns.hasOwnProperty.call(t, is) && t[is];
	if (n === Object) return !0;
	if (!Ts(n)) return !1;
	let r = ps.get(n);
	return r === void 0 && (r = Function.toString.call(n), ps.set(n, r)), r === fs;
}
function hs(e, t, n = !0) {
	gs(e) === 0 ? (n ? Reflect.ownKeys(e) : ns.keys(e)).forEach((n) => {
		t(n, e[n], e);
	}) : e.forEach((n, r) => t(r, n, e));
}
function gs(e) {
	let t = e[$o];
	return t ? t.type_ : xs(e) ? 1 : Ss(e) ? 2 : Cs(e) ? 3 : 0;
}
var _s = (e, t, n = gs(e)) => n === 2 ? e.has(t) : ns[as].hasOwnProperty.call(e, t), vs = (e, t, n = gs(e)) => n === 2 ? e.get(t) : e[t], ys = (e, t, n, r = gs(e)) => {
	r === 2 ? e.set(t, n) : r === 3 ? e.add(n) : e[t] = n;
};
function bs(e, t) {
	return e === t ? e !== 0 || 1 / e == 1 / t : e !== e && t !== t;
}
var xs = Array.isArray, Ss = (e) => e instanceof Map, Cs = (e) => e instanceof Set, ws = (e) => typeof e == "object", Ts = (e) => typeof e == "function", Es = (e) => typeof e == "boolean";
function Ds(e) {
	let t = +e;
	return Number.isInteger(t) && String(t) === e;
}
var Os = (e) => e.copy_ || e.base_, ks = (e) => e.modified_ ? e.copy_ : e.base_;
function As(e, t) {
	if (Ss(e)) return new Map(e);
	if (Cs(e)) return new Set(e);
	if (xs(e)) return Array[as].slice.call(e);
	let n = ms(e);
	if (t === !0 || t === "class_only" && !n) {
		let t = ns.getOwnPropertyDescriptors(e);
		delete t[$o];
		let n = Reflect.ownKeys(t);
		for (let r = 0; r < n.length; r++) {
			let i = n[r], a = t[i];
			a[cs] === !1 && (a[cs] = !0, a[os] = !0), (a.get || a.set) && (t[i] = {
				[os]: !0,
				[cs]: !0,
				[ss]: a[ss],
				[ls]: e[i]
			});
		}
		return ns.create(rs(e), t);
	} else {
		let t = rs(e);
		if (t !== null && n) return { ...e };
		let r = ns.create(t);
		return ns.assign(r, e);
	}
}
function js(e, t = !1) {
	return Ps(e) || us(e) || !ds(e) ? e : (gs(e) > 1 && ns.defineProperties(e, {
		set: Ns,
		add: Ns,
		clear: Ns,
		delete: Ns
	}), ns.freeze(e), t && hs(e, (e, t) => {
		js(t, !0);
	}, !1), e);
}
function Ms() {
	ts(2);
}
var Ns = { [ls]: Ms };
function Ps(e) {
	return e === null || !ws(e) ? !0 : ns.isFrozen(e);
}
var Fs = "MapSet", Is = "Patches", Ls = "ArrayMethods", Rs = {};
function zs(e) {
	let t = Rs[e];
	return t || ts(0, e), t;
}
var Bs = (e) => !!Rs[e], Vs, Hs = () => Vs, Us = (e, t) => ({
	drafts_: [],
	parent_: e,
	immer_: t,
	canAutoFreeze_: !0,
	unfinalizedDrafts_: 0,
	handledSet_: /* @__PURE__ */ new Set(),
	processedForPatches_: /* @__PURE__ */ new Set(),
	mapSetPlugin_: Bs(Fs) ? zs(Fs) : void 0,
	arrayMethodsPlugin_: Bs(Ls) ? zs(Ls) : void 0
});
function Ws(e, t) {
	t && (e.patchPlugin_ = zs(Is), e.patches_ = [], e.inversePatches_ = [], e.patchListener_ = t);
}
function Gs(e) {
	Ks(e), e.drafts_.forEach(Js), e.drafts_ = null;
}
function Ks(e) {
	e === Vs && (Vs = e.parent_);
}
var qs = (e) => Vs = Us(Vs, e);
function Js(e) {
	let t = e[$o];
	t.type_ === 0 || t.type_ === 1 ? t.revoke_() : t.revoked_ = !0;
}
function Ys(e, t) {
	t.unfinalizedDrafts_ = t.drafts_.length;
	let n = t.drafts_[0];
	if (e !== void 0 && e !== n) {
		n[$o].modified_ && (Gs(t), ts(4)), ds(e) && (e = Xs(t, e));
		let { patchPlugin_: r } = t;
		r && r.generateReplacementPatches_(n[$o].base_, e, t);
	} else e = Xs(t, n);
	return Zs(t, e, !0), Gs(t), t.patches_ && t.patchListener_(t.patches_, t.inversePatches_), e === Zo ? void 0 : e;
}
function Xs(e, t) {
	if (Ps(t)) return t;
	let n = t[$o];
	if (!n) return ac(t, e.handledSet_, e);
	if (!$s(n, e)) return t;
	if (!n.modified_) return n.base_;
	if (!n.finalized_) {
		let { callbacks_: t } = n;
		if (t) for (; t.length > 0;) t.pop()(e);
		rc(n, e);
	}
	return n.copy_;
}
function Zs(e, t, n = !1) {
	!e.parent_ && e.immer_.autoFreeze_ && e.canAutoFreeze_ && js(t, n);
}
function Qs(e) {
	e.finalized_ = !0, e.scope_.unfinalizedDrafts_--;
}
var $s = (e, t) => e.scope_ === t, ec = [];
function tc(e, t, n, r) {
	let i = Os(e), a = e.type_;
	if (r !== void 0 && vs(i, r, a) === t) {
		ys(i, r, n, a);
		return;
	}
	if (!e.draftLocations_) {
		let t = e.draftLocations_ = /* @__PURE__ */ new Map();
		hs(i, (e, n) => {
			if (us(n)) {
				let r = t.get(n) || [];
				r.push(e), t.set(n, r);
			}
		});
	}
	let o = e.draftLocations_.get(t) ?? ec;
	for (let e of o) ys(i, e, n, a);
}
function nc(e, t, n) {
	e.callbacks_.push(function(r) {
		let i = t;
		if (!i || !$s(i, r)) return;
		r.mapSetPlugin_?.fixSetContents(i);
		let a = ks(i);
		tc(e, i.draft_ ?? i, a, n), rc(i, r);
	});
}
function rc(e, t) {
	if (e.modified_ && !e.finalized_ && (e.type_ === 3 || e.type_ === 1 && e.allIndicesReassigned_ || (e.assigned_?.size ?? 0) > 0)) {
		let { patchPlugin_: n } = t;
		if (n) {
			let r = n.getPath(e);
			r && n.generatePatches_(e, r, t);
		}
		Qs(e);
	}
}
function ic(e, t, n) {
	let { scope_: r } = e;
	if (us(n)) {
		let i = n[$o];
		$s(i, r) && i.callbacks_.push(function() {
			pc(e), tc(e, n, ks(i), t);
		});
	} else ds(n) && e.callbacks_.push(function() {
		let i = Os(e);
		e.type_ === 3 ? i.has(n) && ac(n, r.handledSet_, r) : vs(i, t, e.type_) === n && r.drafts_.length > 1 && (e.assigned_.get(t) ?? !1) === !0 && e.copy_ && ac(vs(e.copy_, t, e.type_), r.handledSet_, r);
	});
}
function ac(e, t, n) {
	return !n.immer_.autoFreeze_ && n.unfinalizedDrafts_ < 1 || us(e) || t.has(e) || !ds(e) || Ps(e) ? e : (t.add(e), hs(e, (r, i) => {
		if (us(i)) {
			let t = i[$o];
			$s(t, n) && (ys(e, r, ks(t), e.type_), Qs(t));
		} else ds(i) && ac(i, t, n);
	}), e);
}
function oc(e, t) {
	let n = xs(e), r = {
		type_: +!!n,
		scope_: t ? t.scope_ : Hs(),
		modified_: !1,
		finalized_: !1,
		assigned_: void 0,
		parent_: t,
		base_: e,
		draft_: null,
		copy_: null,
		revoke_: null,
		isManual_: !1,
		callbacks_: void 0
	}, i = r, a = sc;
	n && (i = [r], a = cc);
	let { revoke: o, proxy: s } = Proxy.revocable(i, a);
	return r.draft_ = s, r.revoke_ = o, [s, r];
}
var sc = {
	get(e, t) {
		if (t === $o) return e;
		let n = e.scope_.arrayMethodsPlugin_, r = e.type_ === 1 && typeof t == "string";
		if (r && n?.isArrayOperationMethod(t)) return n.createMethodInterceptor(e, t);
		let i = Os(e);
		if (!_s(i, t, e.type_)) return uc(e, i, t);
		let a = i[t];
		if (e.finalized_ || !ds(a) || r && e.operationMethod && n?.isMutatingArrayMethod(e.operationMethod) && Ds(t)) return a;
		if (a === lc(e.base_, t)) {
			pc(e);
			let n = e.type_ === 1 ? +t : t, r = hc(e.scope_, a, e, n);
			return e.copy_[n] = r;
		}
		return a;
	},
	has(e, t) {
		return t in Os(e);
	},
	ownKeys(e) {
		return Reflect.ownKeys(Os(e));
	},
	set(e, t, n) {
		let r = dc(Os(e), t);
		if (r?.set) return r.set.call(e.draft_, n), !0;
		if (!e.modified_) {
			let r = lc(Os(e), t), i = r?.[$o];
			if (i && i.base_ === n) return e.copy_[t] = n, e.assigned_.set(t, !1), !0;
			if (bs(n, r) && (n !== void 0 || _s(e.base_, t, e.type_))) return !0;
			pc(e), fc(e);
		}
		return e.copy_[t] === n && (n !== void 0 || t in e.copy_) || Number.isNaN(n) && Number.isNaN(e.copy_[t]) ? !0 : (e.copy_[t] = n, e.assigned_.set(t, !0), ic(e, t, n), !0);
	},
	deleteProperty(e, t) {
		return pc(e), lc(e.base_, t) !== void 0 || t in e.base_ ? (e.assigned_.set(t, !1), fc(e)) : e.assigned_.delete(t), e.copy_ && delete e.copy_[t], !0;
	},
	getOwnPropertyDescriptor(e, t) {
		let n = Os(e), r = Reflect.getOwnPropertyDescriptor(n, t);
		return r && {
			[cs]: !0,
			[os]: e.type_ !== 1 || t !== "length",
			[ss]: r[ss],
			[ls]: n[t]
		};
	},
	defineProperty() {
		ts(11);
	},
	getPrototypeOf(e) {
		return rs(e.base_);
	},
	setPrototypeOf() {
		ts(12);
	}
}, cc = {};
for (let e in sc) {
	let t = sc[e];
	cc[e] = function() {
		let e = arguments;
		return e[0] = e[0][0], t.apply(this, e);
	};
}
cc.deleteProperty = function(e, t) {
	return process.env.NODE_ENV !== "production" && isNaN(parseInt(t)) && ts(13), cc.set.call(this, e, t, void 0);
}, cc.set = function(e, t, n) {
	return process.env.NODE_ENV !== "production" && t !== "length" && isNaN(parseInt(t)) && ts(14), sc.set.call(this, e[0], t, n, e[0]);
};
function lc(e, t) {
	let n = e[$o];
	return (n ? Os(n) : e)[t];
}
function uc(e, t, n) {
	let r = dc(t, n);
	return r ? ls in r ? r[ls] : r.get?.call(e.draft_) : void 0;
}
function dc(e, t) {
	if (!(t in e)) return;
	let n = rs(e);
	for (; n;) {
		let e = Object.getOwnPropertyDescriptor(n, t);
		if (e) return e;
		n = rs(n);
	}
}
function fc(e) {
	e.modified_ || (e.modified_ = !0, e.parent_ && fc(e.parent_));
}
function pc(e) {
	e.copy_ ||= (e.assigned_ = /* @__PURE__ */ new Map(), As(e.base_, e.scope_.immer_.useStrictShallowCopy_));
}
var mc = class {
	constructor(e) {
		this.autoFreeze_ = !0, this.useStrictShallowCopy_ = !1, this.useStrictIteration_ = !1, this.produce = (e, t, n) => {
			if (Ts(e) && !Ts(t)) {
				let n = t;
				t = e;
				let r = this;
				return function(e = n, ...i) {
					return r.produce(e, (e) => t.call(this, e, ...i));
				};
			}
			Ts(t) || ts(6), n !== void 0 && !Ts(n) && ts(7);
			let r;
			if (ds(e)) {
				let i = qs(this), a = hc(i, e, void 0), o = !0;
				try {
					r = t(a), o = !1;
				} finally {
					o ? Gs(i) : Ks(i);
				}
				return Ws(i, n), Ys(r, i);
			} else if (!e || !ws(e)) {
				if (r = t(e), r === void 0 && (r = e), r === Zo && (r = void 0), this.autoFreeze_ && js(r, !0), n) {
					let t = [], i = [];
					zs(Is).generateReplacementPatches_(e, r, {
						patches_: t,
						inversePatches_: i
					}), n(t, i);
				}
				return r;
			} else ts(1, e);
		}, this.produceWithPatches = (e, t) => {
			if (Ts(e)) return (t, ...n) => this.produceWithPatches(t, (t) => e(t, ...n));
			let n, r;
			return [
				this.produce(e, t, (e, t) => {
					n = e, r = t;
				}),
				n,
				r
			];
		}, Es(e?.autoFreeze) && this.setAutoFreeze(e.autoFreeze), Es(e?.useStrictShallowCopy) && this.setUseStrictShallowCopy(e.useStrictShallowCopy), Es(e?.useStrictIteration) && this.setUseStrictIteration(e.useStrictIteration);
	}
	createDraft(e) {
		ds(e) || ts(8), us(e) && (e = gc(e));
		let t = qs(this), n = hc(t, e, void 0);
		return n[$o].isManual_ = !0, Ks(t), n;
	}
	finishDraft(e, t) {
		let n = e && e[$o];
		(!n || !n.isManual_) && ts(9);
		let { scope_: r } = n;
		return Ws(r, t), Ys(void 0, r);
	}
	setAutoFreeze(e) {
		this.autoFreeze_ = e;
	}
	setUseStrictShallowCopy(e) {
		this.useStrictShallowCopy_ = e;
	}
	setUseStrictIteration(e) {
		this.useStrictIteration_ = e;
	}
	shouldUseStrictIteration() {
		return this.useStrictIteration_;
	}
	applyPatches(e, t) {
		let n;
		for (n = t.length - 1; n >= 0; n--) {
			let r = t[n];
			if (r.path.length === 0 && r.op === "replace") {
				e = r.value;
				break;
			}
		}
		n > -1 && (t = t.slice(n + 1));
		let r = zs(Is).applyPatches_;
		return us(e) ? r(e, t) : this.produce(e, (e) => r(e, t));
	}
};
function hc(e, t, n, r) {
	let [i, a] = Ss(t) ? zs(Fs).proxyMap_(t, n) : Cs(t) ? zs(Fs).proxySet_(t, n) : oc(t, n);
	return (n?.scope_ ?? Hs()).drafts_.push(i), a.callbacks_ = n?.callbacks_ ?? [], a.key_ = r, n && r !== void 0 ? nc(n, a, r) : a.callbacks_.push(function(e) {
		e.mapSetPlugin_?.fixSetContents(a);
		let { patchPlugin_: t } = e;
		a.modified_ && t && t.generatePatches_(a, [], e);
	}), i;
}
function gc(e) {
	return us(e) || ts(10, e), _c(e);
}
function _c(e) {
	if (!ds(e) || Ps(e)) return e;
	let t = e[$o], n, r = !0;
	if (t) {
		if (!t.modified_) return t.base_;
		t.finalized_ = !0, n = As(e, t.scope_.immer_.useStrictShallowCopy_), r = t.scope_.immer_.shouldUseStrictIteration();
	} else n = As(e, !0);
	return hs(n, (e, t) => {
		ys(n, e, _c(t));
	}, r), t && (t.finalized_ = !1), n;
}
var vc = new mc().produce;
//#endregion
//#region ../../node_modules/redux-thunk/dist/redux-thunk.mjs
function yc(e) {
	return ({ dispatch: t, getState: n }) => (r) => (i) => typeof i == "function" ? i(t, n, e) : r(i);
}
var bc = yc(), xc = yc, Sc = typeof window < "u" && window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ ? window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ : function() {
	if (arguments.length !== 0) return typeof arguments[0] == "object" ? Jo : Jo.apply(null, arguments);
};
typeof window < "u" && window.__REDUX_DEVTOOLS_EXTENSION__ && window.__REDUX_DEVTOOLS_EXTENSION__;
var Cc = (e) => e && typeof e.match == "function";
function wc(e, t) {
	function n(...n) {
		if (t) {
			let r = t(...n);
			if (!r) throw Error(process.env.NODE_ENV === "production" ? q(0) : "prepareAction did not return an object");
			return {
				type: e,
				payload: r.payload,
				..."meta" in r && { meta: r.meta },
				..."error" in r && { error: r.error }
			};
		}
		return {
			type: e,
			payload: n[0]
		};
	}
	return n.toString = () => `${e}`, n.type = e, n.match = (t) => Xo(t) && t.type === e, n;
}
function Tc(e) {
	return typeof e == "function" && "type" in e && Cc(e);
}
function Ec(e) {
	let t = e ? `${e}`.split("/") : [], n = t[t.length - 1] || "actionCreator";
	return `Detected an action creator with type "${e || "unknown"}" being dispatched. 
Make sure you're calling the action creator before dispatching, i.e. \`dispatch(${n}())\` instead of \`dispatch(${n})\`. This is necessary even if the action has no payload.`;
}
function Dc(e = {}) {
	if (process.env.NODE_ENV === "production") return () => (e) => (t) => e(t);
	let { isActionCreator: t = Tc } = e;
	return () => (e) => (n) => (t(n) && console.warn(Ec(n.type)), e(n));
}
function Oc(e, t) {
	let n = 0;
	return {
		measureTime(e) {
			let t = Date.now();
			try {
				return e();
			} finally {
				n += Date.now() - t;
			}
		},
		warnIfExceeded() {
			n > e && console.warn(`${t} took ${n}ms, which is more than the warning threshold of ${e}ms. 
If your state or actions are very large, you may want to disable the middleware as it might cause too much of a slowdown in development mode. See https://redux-toolkit.js.org/api/getDefaultMiddleware for instructions.
It is disabled in production builds, so you don't need to worry about that.`);
		}
	};
}
var kc = class e extends Array {
	constructor(...t) {
		super(...t), Object.setPrototypeOf(this, e.prototype);
	}
	static get [Symbol.species]() {
		return e;
	}
	concat(...e) {
		return super.concat.apply(this, e);
	}
	prepend(...t) {
		return t.length === 1 && Array.isArray(t[0]) ? new e(...t[0].concat(this)) : new e(...t.concat(this));
	}
};
function Ac(e) {
	return ds(e) ? vc(e, () => {}) : e;
}
function jc(e, t, n) {
	return e.has(t) ? e.get(t) : e.set(t, n(t)).get(t);
}
function Mc(e) {
	return typeof e != "object" || !e || Object.isFrozen(e);
}
function Nc(e, t, n) {
	let r = Pc(e, t, n);
	return { detectMutations() {
		return Fc(e, t, r, n);
	} };
}
function Pc(e, t = [], n, r = "", i = /* @__PURE__ */ new Set()) {
	let a = { value: n };
	if (!e(n) && !i.has(n)) {
		i.add(n), a.children = {};
		let o = t.length > 0;
		for (let i in n) {
			let s = r ? r + "." + i : i;
			o && t.some((e) => e instanceof RegExp ? e.test(s) : s === e) || (a.children[i] = Pc(e, t, n[i], s));
		}
	}
	return a;
}
function Fc(e, t = [], n, r, i = !1, a = "") {
	let o = n ? n.value : void 0, s = o === r;
	if (i && !s && !Number.isNaN(r)) return {
		wasMutated: !0,
		path: a
	};
	if (e(o) || e(r)) return { wasMutated: !1 };
	let c = {};
	for (let e in n.children) c[e] = !0;
	for (let e in r) c[e] = !0;
	let l = t.length > 0;
	for (let i in c) {
		let o = a ? a + "." + i : i;
		if (l && t.some((e) => e instanceof RegExp ? e.test(o) : o === e)) continue;
		let c = Fc(e, t, n.children[i], r[i], s, o);
		if (c.wasMutated) return c;
	}
	return { wasMutated: !1 };
}
function Ic(e = {}) {
	if (process.env.NODE_ENV === "production") return () => (e) => (t) => e(t);
	{
		let t = function(e, t, r, i) {
			return JSON.stringify(e, n(t, i), r);
		}, n = function(e, t) {
			let n = [], r = [];
			return t ||= function(e, t) {
				return n[0] === t ? "[Circular ~]" : "[Circular ~." + r.slice(0, n.indexOf(t)).join(".") + "]";
			}, function(i, a) {
				if (n.length > 0) {
					var o = n.indexOf(this);
					~o ? n.splice(o + 1) : n.push(this), ~o ? r.splice(o, Infinity, i) : r.push(i), ~n.indexOf(a) && (a = t.call(this, i, a));
				} else n.push(a);
				return e == null ? a : e.call(this, i, a);
			};
		}, { isImmutable: r = Mc, ignoredPaths: i, warnAfter: a = 32 } = e, o = Nc.bind(null, r, i);
		return ({ getState: e }) => {
			let n = e(), r = o(n), i;
			return (s) => (c) => {
				let l = Oc(a, "ImmutableStateInvariantMiddleware");
				l.measureTime(() => {
					if (n = e(), i = r.detectMutations(), r = o(n), i.wasMutated) throw Error(process.env.NODE_ENV === "production" ? q(19) : `A state mutation was detected between dispatches, in the path '${i.path || ""}'.  This may cause incorrect behavior. (https://redux.js.org/style-guide/style-guide#do-not-mutate-state)`);
				});
				let u = s(c);
				return l.measureTime(() => {
					if (n = e(), i = r.detectMutations(), r = o(n), i.wasMutated) throw Error(process.env.NODE_ENV === "production" ? q(20) : `A state mutation was detected inside a dispatch, in the path: ${i.path || ""}. Take a look at the reducer(s) handling the action ${t(c)}. (https://redux.js.org/style-guide/style-guide#do-not-mutate-state)`);
				}), l.warnIfExceeded(), u;
			};
		};
	}
}
function Lc(e) {
	let t = typeof e;
	return e == null || t === "string" || t === "boolean" || t === "number" || Array.isArray(e) || Lo(e);
}
function Rc(e, t = "", n = Lc, r, i = [], a) {
	let o;
	if (!n(e)) return {
		keyPath: t || "<root>",
		value: e
	};
	if (typeof e != "object" || !e || a?.has(e)) return !1;
	let s = r == null ? Object.entries(e) : r(e), c = i.length > 0;
	for (let [e, l] of s) {
		let s = t ? t + "." + e : e;
		if (!(c && i.some((e) => e instanceof RegExp ? e.test(s) : s === e))) {
			if (!n(l)) return {
				keyPath: s,
				value: l
			};
			if (typeof l == "object" && (o = Rc(l, s, n, r, i, a), o)) return o;
		}
	}
	return a && zc(e) && a.add(e), !1;
}
function zc(e) {
	if (!Object.isFrozen(e)) return !1;
	for (let t of Object.values(e)) if (!(typeof t != "object" || !t) && !zc(t)) return !1;
	return !0;
}
function Bc(e = {}) {
	if (process.env.NODE_ENV === "production") return () => (e) => (t) => e(t);
	{
		let { isSerializable: t = Lc, getEntries: n, ignoredActions: r = [], ignoredActionPaths: i = ["meta.arg", "meta.baseQueryMeta"], ignoredPaths: a = [], warnAfter: o = 32, ignoreState: s = !1, ignoreActions: c = !1, disableCache: l = !1 } = e, u = !l && WeakSet ? /* @__PURE__ */ new WeakSet() : void 0;
		return (e) => (l) => (d) => {
			if (!Xo(d)) return l(d);
			let f = l(d), p = Oc(o, "SerializableStateInvariantMiddleware");
			return !c && !(r.length && r.indexOf(d.type) !== -1) && p.measureTime(() => {
				let e = Rc(d, "", t, n, i, u);
				if (e) {
					let { keyPath: t, value: n } = e;
					console.error(`A non-serializable value was detected in an action, in the path: \`${t}\`. Value:`, n, "\nTake a look at the logic that dispatched this action: ", d, "\n(See https://redux.js.org/faq/actions#why-should-type-be-a-string-or-at-least-serializable-why-should-my-action-types-be-constants)", "\n(To allow non-serializable values see: https://redux-toolkit.js.org/usage/usage-guide#working-with-non-serializable-data)");
				}
			}), s || (p.measureTime(() => {
				let r = Rc(e.getState(), "", t, n, a, u);
				if (r) {
					let { keyPath: e, value: t } = r;
					console.error(`A non-serializable value was detected in the state, in the path: \`${e}\`. Value:`, t, `
Take a look at the reducer(s) handling this action type: ${d.type}.
(See https://redux.js.org/faq/organizing-state#can-i-put-functions-promises-or-other-non-serializable-items-in-my-store-state)`);
				}
			}), p.warnIfExceeded()), f;
		};
	}
}
function Vc(e) {
	return typeof e == "boolean";
}
var Hc = () => function(e) {
	let { thunk: t = !0, immutableCheck: n = !0, serializableCheck: r = !0, actionCreatorCheck: i = !0 } = e ?? {}, a = new kc();
	if (t && (Vc(t) ? a.push(bc) : a.push(xc(t.extraArgument))), process.env.NODE_ENV !== "production") {
		if (n) {
			let e = {};
			Vc(n) || (e = n), a.unshift(Ic(e));
		}
		if (r) {
			let e = {};
			Vc(r) || (e = r), a.push(Bc(e));
		}
		if (i) {
			let e = {};
			Vc(i) || (e = i), a.unshift(Dc(e));
		}
	}
	return a;
}, Uc = "RTK_autoBatch", K = () => (e) => ({
	payload: e,
	meta: { [Uc]: !0 }
}), Wc = (e) => (t) => {
	setTimeout(t, e);
}, Gc = (e = { type: "raf" }) => (t) => (...n) => {
	let r = t(...n), i = !0, a = !1, o = !1, s = /* @__PURE__ */ new Set(), c = e.type === "tick" ? queueMicrotask : e.type === "raf" ? typeof window < "u" && window.requestAnimationFrame ? window.requestAnimationFrame : Wc(10) : e.type === "callback" ? e.queueNotification : Wc(e.timeout), l = () => {
		o = !1, a && (a = !1, s.forEach((e) => e()));
	};
	return Object.assign({}, r, {
		subscribe(e) {
			let t = r.subscribe(() => i && e());
			return s.add(e), () => {
				t(), s.delete(e);
			};
		},
		dispatch(e) {
			try {
				return i = !e?.meta?.[Uc], a = !i, a && (o || (o = !0, c(l))), r.dispatch(e);
			} finally {
				i = !0;
			}
		}
	});
}, Kc = (e) => function(t) {
	let { autoBatch: n = !0 } = t ?? {}, r = new kc(e);
	return n && r.push(Gc(typeof n == "object" ? n : void 0)), r;
};
function qc(e) {
	let t = Hc(), { reducer: n = void 0, middleware: r, devTools: i = !0, duplicateMiddlewareCheck: a = !0, preloadedState: o = void 0, enhancers: s = void 0 } = e || {}, c;
	if (typeof n == "function") c = n;
	else if (Lo(n)) c = qo(n);
	else throw Error(process.env.NODE_ENV === "production" ? q(1) : "`reducer` is a required argument, and must be a function or an object of functions that can be passed to combineReducers");
	if (process.env.NODE_ENV !== "production" && r && typeof r != "function") throw Error(process.env.NODE_ENV === "production" ? q(2) : "`middleware` field must be a callback");
	let l;
	if (typeof r == "function") {
		if (l = r(t), process.env.NODE_ENV !== "production" && !Array.isArray(l)) throw Error(process.env.NODE_ENV === "production" ? q(3) : "when using a middleware builder function, an array of middleware must be returned");
	} else l = t();
	if (process.env.NODE_ENV !== "production" && l.some((e) => typeof e != "function")) throw Error(process.env.NODE_ENV === "production" ? q(4) : "each middleware provided to configureStore must be a function");
	if (process.env.NODE_ENV !== "production" && a) {
		let e = /* @__PURE__ */ new Set();
		l.forEach((t) => {
			if (e.has(t)) throw Error(process.env.NODE_ENV === "production" ? q(42) : "Duplicate middleware references found when creating the store. Ensure that each middleware is only included once.");
			e.add(t);
		});
	}
	let u = Jo;
	i && (u = Sc({
		trace: process.env.NODE_ENV !== "production",
		...typeof i == "object" && i
	}));
	let d = Yo(...l), f = Kc(d);
	if (process.env.NODE_ENV !== "production" && s && typeof s != "function") throw Error(process.env.NODE_ENV === "production" ? q(5) : "`enhancers` field must be a callback");
	let p = typeof s == "function" ? s(f) : f();
	if (process.env.NODE_ENV !== "production" && !Array.isArray(p)) throw Error(process.env.NODE_ENV === "production" ? q(6) : "`enhancers` callback must return an array");
	if (process.env.NODE_ENV !== "production" && p.some((e) => typeof e != "function")) throw Error(process.env.NODE_ENV === "production" ? q(7) : "each enhancer provided to configureStore must be a function");
	process.env.NODE_ENV !== "production" && l.length && !p.includes(d) && console.error("middlewares were provided, but middleware enhancer was not included in final enhancers - make sure to call `getDefaultEnhancers`");
	let m = u(...p);
	return Uo(c, o, m);
}
function Jc(e) {
	let t = {}, n = [], r, i = {
		addCase(e, a) {
			if (process.env.NODE_ENV !== "production") {
				if (n.length > 0) throw Error(process.env.NODE_ENV === "production" ? q(26) : "`builder.addCase` should only be called before calling `builder.addMatcher`");
				if (r) throw Error(process.env.NODE_ENV === "production" ? q(27) : "`builder.addCase` should only be called before calling `builder.addDefaultCase`");
			}
			let o = typeof e == "string" ? e : e.type;
			if (!o) throw Error(process.env.NODE_ENV === "production" ? q(28) : "`builder.addCase` cannot be called with an empty action type");
			if (o in t) throw Error(process.env.NODE_ENV === "production" ? q(29) : `\`builder.addCase\` cannot be called with two reducers for the same action type '${o}'`);
			return t[o] = a, i;
		},
		addAsyncThunk(e, a) {
			if (process.env.NODE_ENV !== "production" && r) throw Error(process.env.NODE_ENV === "production" ? q(43) : "`builder.addAsyncThunk` should only be called before calling `builder.addDefaultCase`");
			return a.pending && (t[e.pending.type] = a.pending), a.rejected && (t[e.rejected.type] = a.rejected), a.fulfilled && (t[e.fulfilled.type] = a.fulfilled), a.settled && n.push({
				matcher: e.settled,
				reducer: a.settled
			}), i;
		},
		addMatcher(e, t) {
			if (process.env.NODE_ENV !== "production" && r) throw Error(process.env.NODE_ENV === "production" ? q(30) : "`builder.addMatcher` should only be called before calling `builder.addDefaultCase`");
			return n.push({
				matcher: e,
				reducer: t
			}), i;
		},
		addDefaultCase(e) {
			if (process.env.NODE_ENV !== "production" && r) throw Error(process.env.NODE_ENV === "production" ? q(31) : "`builder.addDefaultCase` can only be called once");
			return r = e, i;
		}
	};
	return e(i), [
		t,
		n,
		r
	];
}
function Yc(e) {
	return typeof e == "function";
}
function Xc(e, t) {
	if (process.env.NODE_ENV !== "production" && typeof t == "object") throw Error(process.env.NODE_ENV === "production" ? q(8) : "The object notation for `createReducer` has been removed. Please use the 'builder callback' notation instead: https://redux-toolkit.js.org/api/createReducer");
	let [n, r, i] = Jc(t), a;
	if (Yc(e)) a = () => Ac(e());
	else {
		let t = Ac(e);
		a = () => t;
	}
	function o(e = a(), t) {
		let o = [n[t.type], ...r.filter(({ matcher: e }) => e(t)).map(({ reducer: e }) => e)];
		return o.filter((e) => !!e).length === 0 && (o = [i]), o.reduce((e, n) => {
			if (n) if (us(e)) {
				let r = n(e, t);
				return r === void 0 ? e : r;
			} else if (ds(e)) return vc(e, (e) => n(e, t));
			else {
				let r = n(e, t);
				if (r === void 0) {
					if (e === null) return e;
					throw Error("A case reducer on a non-draftable value must not return undefined");
				}
				return r;
			}
			return e;
		}, e);
	}
	return o.getInitialState = a, o;
}
var Zc = "ModuleSymbhasOwnPr-0123456789ABCDEFGHNRVfgctiUvz_KqYTJkLxpZXIjQW", Qc = (e = 21) => {
	let t = "", n = e;
	for (; n--;) t += Zc[Math.random() * 64 | 0];
	return t;
}, $c = /* @__PURE__ */ Symbol.for("rtk-slice-createasyncthunk");
function el(e, t) {
	return `${e}/${t}`;
}
function tl({ creators: e } = {}) {
	let t = e?.asyncThunk?.[$c];
	return function(e) {
		let { name: n, reducerPath: r = n } = e;
		if (!n) throw Error(process.env.NODE_ENV === "production" ? q(11) : "`name` is a required option for createSlice");
		typeof process < "u" && process.env.NODE_ENV === "development" && e.initialState === void 0 && console.error("You must provide an `initialState` value that is not `undefined`. You may have misspelled `initialState`");
		let i = (typeof e.reducers == "function" ? e.reducers(il()) : e.reducers) || {}, a = Object.keys(i), o = {
			sliceCaseReducersByName: {},
			sliceCaseReducersByType: {},
			actionCreators: {},
			sliceMatchers: []
		}, s = {
			addCase(e, t) {
				let n = typeof e == "string" ? e : e.type;
				if (!n) throw Error(process.env.NODE_ENV === "production" ? q(12) : "`context.addCase` cannot be called with an empty action type");
				if (n in o.sliceCaseReducersByType) throw Error(process.env.NODE_ENV === "production" ? q(13) : "`context.addCase` cannot be called with two reducers for the same action type: " + n);
				return o.sliceCaseReducersByType[n] = t, s;
			},
			addMatcher(e, t) {
				return o.sliceMatchers.push({
					matcher: e,
					reducer: t
				}), s;
			},
			exposeAction(e, t) {
				return o.actionCreators[e] = t, s;
			},
			exposeCaseReducer(e, t) {
				return o.sliceCaseReducersByName[e] = t, s;
			}
		};
		a.forEach((r) => {
			let a = i[r], o = {
				reducerName: r,
				type: el(n, r),
				createNotation: typeof e.reducers == "function"
			};
			ol(a) ? cl(o, a, s, t) : al(o, a, s);
		});
		function c() {
			if (process.env.NODE_ENV !== "production" && typeof e.extraReducers == "object") throw Error(process.env.NODE_ENV === "production" ? q(14) : "The object notation for `createSlice.extraReducers` has been removed. Please use the 'builder callback' notation instead: https://redux-toolkit.js.org/api/createSlice");
			let [t = {}, n = [], r = void 0] = typeof e.extraReducers == "function" ? Jc(e.extraReducers) : [e.extraReducers], i = {
				...t,
				...o.sliceCaseReducersByType
			};
			return Xc(e.initialState, (e) => {
				for (let t in i) e.addCase(t, i[t]);
				for (let t of o.sliceMatchers) e.addMatcher(t.matcher, t.reducer);
				for (let t of n) e.addMatcher(t.matcher, t.reducer);
				r && e.addDefaultCase(r);
			});
		}
		let l = (e) => e, u = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new WeakMap(), f;
		function p(e, t) {
			return f ||= c(), f(e, t);
		}
		function m() {
			return f ||= c(), f.getInitialState();
		}
		function h(t, n = !1) {
			function r(e) {
				let i = e[t];
				if (i === void 0) {
					if (n) i = jc(d, r, m);
					else if (process.env.NODE_ENV !== "production") throw Error(process.env.NODE_ENV === "production" ? q(15) : "selectSlice returned undefined for an uninjected slice reducer");
				}
				return i;
			}
			function i(t = l) {
				return jc(jc(u, n, () => /* @__PURE__ */ new WeakMap()), t, () => {
					let r = {};
					for (let [i, a] of Object.entries(e.selectors ?? {})) r[i] = nl(a, t, () => jc(d, t, m), n);
					return r;
				});
			}
			return {
				reducerPath: t,
				getSelectors: i,
				get selectors() {
					return i(r);
				},
				selectSlice: r
			};
		}
		let g = {
			name: n,
			reducer: p,
			actions: o.actionCreators,
			caseReducers: o.sliceCaseReducersByName,
			getInitialState: m,
			...h(r),
			injectInto(e, { reducerPath: t, ...n } = {}) {
				let i = t ?? r;
				return e.inject({
					reducerPath: i,
					reducer: p
				}, n), {
					...g,
					...h(i, !0)
				};
			}
		};
		return g;
	};
}
function nl(e, t, n, r) {
	function i(i, ...a) {
		let o = t(i);
		if (o === void 0) {
			if (r) o = n();
			else if (process.env.NODE_ENV !== "production") throw Error(process.env.NODE_ENV === "production" ? q(16) : "selectState returned undefined for an uninjected slice reducer");
		}
		return e(o, ...a);
	}
	return i.unwrapped = e, i;
}
var rl = /* @__PURE__ */ tl();
function il() {
	function e(e, t) {
		return {
			_reducerDefinitionType: "asyncThunk",
			payloadCreator: e,
			...t
		};
	}
	return e.withTypes = () => e, {
		reducer(e) {
			return Object.assign({ [e.name](...t) {
				return e(...t);
			} }[e.name], { _reducerDefinitionType: "reducer" });
		},
		preparedReducer(e, t) {
			return {
				_reducerDefinitionType: "reducerWithPrepare",
				prepare: e,
				reducer: t
			};
		},
		asyncThunk: e
	};
}
function al({ type: e, reducerName: t, createNotation: n }, r, i) {
	let a, o;
	if ("reducer" in r) {
		if (n && !sl(r)) throw Error(process.env.NODE_ENV === "production" ? q(17) : "Please use the `create.preparedReducer` notation for prepared action creators with the `create` notation.");
		a = r.reducer, o = r.prepare;
	} else a = r;
	i.addCase(e, a).exposeCaseReducer(t, a).exposeAction(t, o ? wc(e, o) : wc(e));
}
function ol(e) {
	return e._reducerDefinitionType === "asyncThunk";
}
function sl(e) {
	return e._reducerDefinitionType === "reducerWithPrepare";
}
function cl({ type: e, reducerName: t }, n, r, i) {
	if (!i) throw Error(process.env.NODE_ENV === "production" ? q(18) : "Cannot use `create.asyncThunk` in the built-in `createSlice`. Use `buildCreateSlice({ creators: { asyncThunk: asyncThunkCreator } })` to create a customised version of `createSlice`.");
	let { payloadCreator: a, fulfilled: o, pending: s, rejected: c, settled: l, options: u } = n, d = i(e, a, u);
	r.exposeAction(t, d), o && r.addCase(d.fulfilled, o), s && r.addCase(d.pending, s), c && r.addCase(d.rejected, c), l && r.addMatcher(d.settled, l), r.exposeCaseReducer(t, {
		fulfilled: o || ll,
		pending: s || ll,
		rejected: c || ll,
		settled: l || ll
	});
}
function ll() {}
var ul = "task", dl = "listener", fl = "completed", pl = "cancelled", ml = `task-${pl}`, hl = `task-${fl}`, gl = `${dl}-${pl}`, _l = `${dl}-${fl}`, vl = class {
	constructor(e) {
		this.code = e, this.message = `${ul} ${pl} (reason: ${e})`;
	}
	name = "TaskAbortError";
	message;
}, yl = (e, t) => {
	if (typeof e != "function") throw TypeError(process.env.NODE_ENV === "production" ? q(32) : `${t} is not a function`);
}, bl = () => {}, xl = (e, t = bl) => (e.catch(t), e), Sl = (e, t) => (e.addEventListener("abort", t, { once: !0 }), () => e.removeEventListener("abort", t)), Cl = (e) => {
	if (e.aborted) throw new vl(e.reason);
};
function wl(e, t) {
	let n = bl;
	return new Promise((r, i) => {
		let a = () => i(new vl(e.reason));
		if (e.aborted) {
			a();
			return;
		}
		n = Sl(e, a), t.finally(() => n()).then(r, i);
	}).finally(() => {
		n = bl;
	});
}
var Tl = async (e, t) => {
	try {
		return await Promise.resolve(), {
			status: "ok",
			value: await e()
		};
	} catch (e) {
		return {
			status: e instanceof vl ? "cancelled" : "rejected",
			error: e
		};
	} finally {
		t?.();
	}
}, El = (e) => (t) => xl(wl(e, t).then((t) => (Cl(e), t))), Dl = (e) => {
	let t = El(e);
	return (e) => t(new Promise((t) => setTimeout(t, e)));
}, { assign: Ol } = Object, kl = {}, Al = "listenerMiddleware", jl = (e, t) => {
	let n = (t) => Sl(e, () => t.abort(e.reason));
	return (r, i) => {
		yl(r, "taskExecutor");
		let a = new AbortController();
		n(a);
		let o = Tl(async () => {
			Cl(e), Cl(a.signal);
			let t = await r({
				pause: El(a.signal),
				delay: Dl(a.signal),
				signal: a.signal
			});
			return Cl(a.signal), t;
		}, () => a.abort(hl));
		return i?.autoJoin && t.push(o.catch(bl)), {
			result: El(e)(o),
			cancel() {
				a.abort(ml);
			}
		};
	};
}, Ml = (e, t) => {
	let n = async (n, r) => {
		Cl(t);
		let i = () => {}, a = [new Promise((t, r) => {
			let a = e({
				predicate: n,
				effect: (e, n) => {
					n.unsubscribe(), t([
						e,
						n.getState(),
						n.getOriginalState()
					]);
				}
			});
			i = () => {
				a(), r();
			};
		})];
		r != null && a.push(new Promise((e) => setTimeout(e, r, null)));
		try {
			let e = await wl(t, Promise.race(a));
			return Cl(t), e;
		} finally {
			i();
		}
	};
	return (e, t) => xl(n(e, t));
}, Nl = (e) => {
	let { type: t, actionCreator: n, matcher: r, predicate: i, effect: a } = e;
	if (t) i = wc(t).match;
	else if (n) t = n.type, i = n.match;
	else if (r) i = r;
	else if (!i) throw Error(process.env.NODE_ENV === "production" ? q(21) : "Creating or removing a listener requires one of the known fields for matching an action");
	return yl(a, "options.listener"), {
		predicate: i,
		type: t,
		effect: a
	};
}, Pl = /* @__PURE__ */ Ol((e) => {
	let { type: t, predicate: n, effect: r } = Nl(e);
	return {
		id: Qc(),
		effect: r,
		type: t,
		predicate: n,
		pending: /* @__PURE__ */ new Set(),
		unsubscribe: () => {
			throw Error(process.env.NODE_ENV === "production" ? q(22) : "Unsubscribe not initialized");
		}
	};
}, { withTypes: () => Pl }), Fl = (e, t) => {
	let { type: n, effect: r, predicate: i } = Nl(t);
	return Array.from(e.values()).find((e) => (typeof n == "string" ? e.type === n : e.predicate === i) && e.effect === r);
}, Il = (e) => {
	e.pending.forEach((e) => {
		e.abort(gl);
	});
}, Ll = (e, t) => () => {
	for (let e of t.keys()) Il(e);
	e.clear();
}, Rl = (e, t, n) => {
	try {
		e(t, n);
	} catch (e) {
		setTimeout(() => {
			throw e;
		}, 0);
	}
}, zl = /* @__PURE__ */ Ol(/* @__PURE__ */ wc(`${Al}/add`), { withTypes: () => zl }), Bl = /* @__PURE__ */ wc(`${Al}/removeAll`), Vl = /* @__PURE__ */ Ol(/* @__PURE__ */ wc(`${Al}/remove`), { withTypes: () => Vl }), Hl = (...e) => {
	console.error(`${Al}/error`, ...e);
}, Ul = (e = {}) => {
	let t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map(), r = (e) => {
		let t = n.get(e) ?? 0;
		n.set(e, t + 1);
	}, i = (e) => {
		let t = n.get(e) ?? 1;
		t === 1 ? n.delete(e) : n.set(e, t - 1);
	}, { extra: a, onError: o = Hl } = e;
	yl(o, "onError");
	let s = (e) => (e.unsubscribe = () => t.delete(e.id), t.set(e.id, e), (t) => {
		e.unsubscribe(), t?.cancelActive && Il(e);
	}), c = (e) => s(Fl(t, e) ?? Pl(e));
	Ol(c, { withTypes: () => c });
	let l = (e) => {
		let n = Fl(t, e);
		return n && (n.unsubscribe(), e.cancelActive && Il(n)), !!n;
	};
	Ol(l, { withTypes: () => l });
	let u = async (e, n, s, l) => {
		let u = new AbortController(), d = Ml(c, u.signal), f = [];
		try {
			e.pending.add(u), r(e), await Promise.resolve(e.effect(n, Ol({}, s, {
				getOriginalState: l,
				condition: (e, t) => d(e, t).then(Boolean),
				take: d,
				delay: Dl(u.signal),
				pause: El(u.signal),
				extra: a,
				signal: u.signal,
				fork: jl(u.signal, f),
				unsubscribe: e.unsubscribe,
				subscribe: () => {
					t.set(e.id, e);
				},
				cancelActiveListeners: () => {
					e.pending.forEach((e, t, n) => {
						e !== u && (e.abort(gl), n.delete(e));
					});
				},
				cancel: () => {
					u.abort(gl), e.pending.delete(u);
				},
				throwIfCancelled: () => {
					Cl(u.signal);
				}
			})));
		} catch (e) {
			e instanceof vl || Rl(o, e, { raisedBy: "effect" });
		} finally {
			await Promise.all(f), u.abort(_l), i(e), e.pending.delete(u);
		}
	}, d = Ll(t, n);
	return {
		middleware: (e) => (n) => (r) => {
			if (!Xo(r)) return n(r);
			if (zl.match(r)) return c(r.payload);
			if (Bl.match(r)) {
				d();
				return;
			}
			if (Vl.match(r)) return l(r.payload);
			let i = e.getState(), a = () => {
				if (i === kl) throw Error(process.env.NODE_ENV === "production" ? q(23) : `${Al}: getOriginalState can only be called synchronously`);
				return i;
			}, s;
			try {
				if (s = n(r), t.size > 0) {
					let n = e.getState(), s = Array.from(t.values());
					for (let t of s) {
						let s = !1;
						try {
							s = t.predicate(r, n, i);
						} catch (e) {
							s = !1, Rl(o, e, { raisedBy: "predicate" });
						}
						s && u(t, r, e, a);
					}
				}
			} finally {
				i = kl;
			}
			return s;
		},
		startListening: c,
		stopListening: l,
		clearListeners: d
	};
};
function q(e) {
	return `Minified Redux Toolkit error #${e}; visit https://redux-toolkit.js.org/Errors?code=${e} for the full message or use the non-minified dev environment for full errors. `;
}
//#endregion
//#region ../../node_modules/recharts/es6/state/layoutSlice.js
var Wl = rl({
	name: "chartLayout",
	initialState: {
		layoutType: "horizontal",
		width: 0,
		height: 0,
		margin: {
			top: 5,
			right: 5,
			bottom: 5,
			left: 5
		},
		scale: 1
	},
	reducers: {
		setLayout(e, t) {
			e.layoutType = t.payload;
		},
		setChartSize(e, t) {
			e.width = t.payload.width, e.height = t.payload.height;
		},
		setMargin(e, t) {
			e.margin.top = t.payload.top ?? 0, e.margin.right = t.payload.right ?? 0, e.margin.bottom = t.payload.bottom ?? 0, e.margin.left = t.payload.left ?? 0;
		},
		setScale(e, t) {
			e.scale = t.payload;
		}
	}
}), { setMargin: Gl, setLayout: Kl, setChartSize: ql, setScale: Jl } = Wl.actions, Yl = Wl.reducer;
//#endregion
//#region ../../node_modules/recharts/es6/util/getSliced.js
function Xl(e, t, n) {
	return Array.isArray(e) && e && t + n !== 0 ? e.slice(t, n + 1) : e;
}
//#endregion
//#region ../../node_modules/recharts/es6/util/isWellBehavedNumber.js
function J(e) {
	return Number.isFinite(e);
}
function Zl(e) {
	return typeof e == "number" && e > 0 && Number.isFinite(e);
}
//#endregion
//#region ../../node_modules/recharts/es6/util/ChartUtils.js
function Ql(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function $l(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? Ql(Object(n), !0).forEach(function(t) {
			eu(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Ql(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function eu(e, t, n) {
	return (t = tu(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function tu(e) {
	var t = nu(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function nu(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
function Y(e, t, n) {
	return U(e) || U(t) ? n : Pi(t) ? (0, Ai.default)(e, t, n) : typeof t == "function" ? t(e) : n;
}
var ru = (e, t, n) => {
	if (t && n) {
		var { width: r, height: i } = n, { align: a, verticalAlign: o, layout: s } = t;
		if ((s === "vertical" || s === "horizontal" && o === "middle") && a !== "center" && V(e[a])) return $l($l({}, e), {}, { [a]: e[a] + (r || 0) });
		if ((s === "horizontal" || s === "vertical" && a === "center") && o !== "middle" && V(e[o])) return $l($l({}, e), {}, { [o]: e[o] + (i || 0) });
	}
	return e;
}, iu = (e, t) => e === "horizontal" && t === "xAxis" || e === "vertical" && t === "yAxis" || e === "centric" && t === "angleAxis" || e === "radial" && t === "radiusAxis", au = (e, t, n, r) => {
	if (r) return e.map((e) => e.coordinate);
	var i, a, o = e.map((e) => (e.coordinate === t && (i = !0), e.coordinate === n && (a = !0), e.coordinate));
	return i || o.push(t), a || o.push(n), o;
}, ou = (e, t, n) => {
	if (!e) return null;
	var { duplicateDomain: r, type: i, range: a, scale: o, realScaleType: s, isCategorical: c, categoricalDomain: l, tickCount: u, ticks: d, niceTicks: f, axisType: p } = e;
	if (!o) return null;
	var m = s === "scaleBand" && o.bandwidth ? o.bandwidth() / 2 : 2, h = (t || n) && i === "category" && o.bandwidth ? o.bandwidth() / m : 0;
	return h = p === "angleAxis" && a && a.length >= 2 ? ji(a[0] - a[1]) * 2 * h : h, t && (d || f) ? (d || f || []).map((e, t) => {
		var n = r ? r.indexOf(e) : e, i = o.map(n);
		return J(i) ? {
			coordinate: i + h,
			value: e,
			offset: h,
			index: t
		} : null;
	}).filter(Vi) : c && l ? l.map((e, t) => {
		var n = o.map(e);
		return J(n) ? {
			coordinate: n + h,
			value: e,
			index: t,
			offset: h
		} : null;
	}).filter(Vi) : o.ticks && !n && u != null ? o.ticks(u).map((e, t) => {
		var n = o.map(e);
		return J(n) ? {
			coordinate: n + h,
			value: e,
			index: t,
			offset: h
		} : null;
	}).filter(Vi) : o.domain().map((e, t) => {
		var n = o.map(e);
		return J(n) ? {
			coordinate: n + h,
			value: r ? r[e] : e,
			index: t,
			offset: h
		} : null;
	}).filter(Vi);
}, su = (e, t) => {
	if (!t || t.length !== 2 || !V(t[0]) || !V(t[1])) return e;
	var n = Math.min(t[0], t[1]), r = Math.max(t[0], t[1]), i = [e[0], e[1]];
	return (!V(e[0]) || e[0] < n) && (i[0] = n), (!V(e[1]) || e[1] > r) && (i[1] = r), i[0] > r && (i[0] = r), i[1] < n && (i[1] = n), i;
}, cu = {
	sign: (e) => {
		var t = e.length;
		if (!(t <= 0)) {
			var n = e[0]?.length;
			if (!(n == null || n <= 0)) for (var r = 0; r < n; ++r) for (var i = 0, a = 0, o = 0; o < t; ++o) {
				var s = e[o]?.[r];
				if (s != null) {
					var c = s[1], l = s[0], u = Mi(c) ? l : c;
					u >= 0 ? (s[0] = i, i += u, s[1] = i) : (s[0] = a, a += u, s[1] = a);
				}
			}
		}
	},
	expand: _i,
	none: fi,
	silhouette: vi,
	wiggle: yi,
	positive: (e) => {
		var t = e.length;
		if (!(t <= 0)) {
			var n = e[0]?.length;
			if (!(n == null || n <= 0)) for (var r = 0; r < n; ++r) for (var i = 0, a = 0; a < t; ++a) {
				var o = e[a]?.[r];
				if (o != null) {
					var s = Mi(o[1]) ? o[0] : o[1];
					s >= 0 ? (o[0] = i, i += s, o[1] = i) : (o[0] = 0, o[1] = 0);
				}
			}
		}
	}
}, lu = (e, t, n) => {
	var r = cu[n] ?? fi, i = gi().keys(t).value((e, t) => Number(Y(e, t, 0))).order(pi).offset(r)(e);
	return i.forEach((n, r) => {
		n.forEach((n, i) => {
			var a = Y(e[i], t[r], 0);
			Array.isArray(a) && a.length === 2 && V(a[0]) && V(a[1]) && (n[0] = a[0], n[1] = a[1]);
		});
	}), i;
};
function uu(e) {
	return e == null ? void 0 : String(e);
}
function du(e) {
	var { axis: t, ticks: n, bandSize: r, entry: i, index: a, dataKey: o } = e;
	if (t.type === "category") {
		if (!t.allowDuplicatedCategory && t.dataKey && !U(i[t.dataKey])) {
			var s = zi(n, "value", i[t.dataKey]);
			if (s) return s.coordinate + r / 2;
		}
		return n != null && n[a] ? n[a].coordinate + r / 2 : null;
	}
	var c = Y(i, U(o) ? t.dataKey : o), l = t.scale.map(c);
	return V(l) ? l : null;
}
var fu = (e) => {
	var { axis: t, ticks: n, offset: r, bandSize: i, entry: a, index: o } = e;
	if (t.type === "category") return n[o] ? n[o].coordinate + r : null;
	var s = Y(a, t.dataKey, t.scale.domain()[o]);
	if (U(s)) return null;
	var c = t.scale.map(s);
	return V(c) ? c - i / 2 + r : null;
}, pu = (e) => {
	var { numericAxis: t } = e, n = t.scale.domain();
	if (t.type === "number") {
		var r = Math.min(n[0], n[1]), i = Math.max(n[0], n[1]);
		return r <= 0 && i >= 0 ? 0 : i < 0 ? i : r;
	}
	return n[0];
}, mu = (e) => {
	var t = e.flat(2).filter(V);
	return [Math.min(...t), Math.max(...t)];
}, hu = (e) => [e[0] === Infinity ? 0 : e[0], e[1] === -Infinity ? 0 : e[1]], gu = (e, t, n) => {
	if (e != null) return hu(Object.keys(e).reduce((r, i) => {
		var a = e[i];
		if (!a) return r;
		var { stackedData: o } = a, s = o.reduce((e, r) => {
			var i = mu(Xl(r, t, n));
			return !J(i[0]) || !J(i[1]) ? e : [Math.min(e[0], i[0]), Math.max(e[1], i[1])];
		}, [Infinity, -Infinity]);
		return [Math.min(s[0], r[0]), Math.max(s[1], r[1])];
	}, [Infinity, -Infinity]));
}, _u = /^dataMin[\s]*-[\s]*([0-9]+([.]{1}[0-9]+){0,1})$/, vu = /^dataMax[\s]*\+[\s]*([0-9]+([.]{1}[0-9]+){0,1})$/, yu = (e, t, n) => {
	if (e && e.scale && e.scale.bandwidth) {
		var r = e.scale.bandwidth();
		if (!n || r > 0) return r;
	}
	if (e && t && t.length >= 2) {
		for (var i = (0, Oo.default)(t, (e) => e.coordinate), a = Infinity, o = 1, s = i.length; o < s; o++) {
			var c = i[o], l = i[o - 1];
			a = Math.min((c?.coordinate || 0) - (l?.coordinate || 0), a);
		}
		return a === Infinity ? 0 : a;
	}
	return n ? void 0 : 0;
};
function bu(e) {
	var { tooltipEntrySettings: t, dataKey: n, payload: r, value: i, name: a } = e;
	return $l($l({}, t), {}, {
		dataKey: n,
		payload: r,
		value: i,
		name: a
	});
}
function xu(e, t) {
	if (e) return String(e);
	if (typeof t == "string") return t;
}
var Su = (e, t) => {
	if (t === "horizontal") return e.relativeX;
	if (t === "vertical") return e.relativeY;
}, Cu = (e, t) => t === "centric" ? e.angle : e.radius, wu = (e) => e.layout.width, Tu = (e) => e.layout.height, Eu = (e) => e.layout.scale, Du = (e) => e.layout.margin, Ou = G((e) => e.cartesianAxis.xAxis, (e) => Object.values(e)), ku = G((e) => e.cartesianAxis.yAxis, (e) => Object.values(e)), Au = "data-recharts-item-index";
//#endregion
//#region ../../node_modules/recharts/es6/state/selectors/selectChartOffsetInternal.js
function ju(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function Mu(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? ju(Object(n), !0).forEach(function(t) {
			Nu(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : ju(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function Nu(e, t, n) {
	return (t = Pu(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function Pu(e) {
	var t = Fu(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function Fu(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
var Iu = (e) => e.brush.height;
function Lu(e) {
	return ku(e).reduce((e, t) => t.orientation === "left" && !t.mirror && !t.hide ? e + (typeof t.width == "number" ? t.width : 60) : e, 0);
}
function Ru(e) {
	return ku(e).reduce((e, t) => t.orientation === "right" && !t.mirror && !t.hide ? e + (typeof t.width == "number" ? t.width : 60) : e, 0);
}
function zu(e) {
	return Ou(e).reduce((e, t) => t.orientation === "top" && !t.mirror && !t.hide ? e + t.height : e, 0);
}
function Bu(e) {
	return Ou(e).reduce((e, t) => t.orientation === "bottom" && !t.mirror && !t.hide ? e + t.height : e, 0);
}
var Vu = G([
	wu,
	Tu,
	Du,
	Iu,
	Lu,
	Ru,
	zu,
	Bu,
	ko,
	Ao
], (e, t, n, r, i, a, o, s, c, l) => {
	var u = {
		left: (n.left || 0) + i,
		right: (n.right || 0) + a
	}, d = Mu(Mu({}, {
		top: (n.top || 0) + o,
		bottom: (n.bottom || 0) + s
	}), u), f = d.bottom;
	d.bottom += r, d = ru(d, c, l);
	var p = e - d.left - d.right, m = t - d.top - d.bottom;
	return Mu(Mu({ brushBottom: f }, d), {}, {
		width: Math.max(p, 0),
		height: Math.max(m, 0)
	});
}), Hu = G(Vu, (e) => ({
	x: e.left,
	y: e.top,
	width: e.width,
	height: e.height
})), Uu = G(wu, Tu, (e, t) => ({
	x: 0,
	y: 0,
	width: e,
	height: t
})), Wu = /* @__PURE__ */ d(null), Gu = () => _(Wu) != null, Ku = (e) => e.brush, qu = G([
	Ku,
	Vu,
	Du
], (e, t, n) => ({
	height: e.height,
	x: V(e.x) ? e.x : t.left,
	y: V(e.y) ? e.y : t.top + t.height + t.brushBottom - (n?.bottom || 0),
	width: V(e.width) ? e.width : t.width
})), Ju = /* @__PURE__ */ M(((e) => {
	Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
	function t(e, t, { signal: n, edges: r } = {}) {
		let i, a = null, o = r != null && r.includes("leading"), s = r == null || r.includes("trailing"), c = () => {
			a !== null && (e.apply(i, a), i = void 0, a = null);
		}, l = () => {
			s && c(), p();
		}, u = null, d = () => {
			u != null && clearTimeout(u), u = setTimeout(() => {
				u = null, l();
			}, t);
		}, f = () => {
			u !== null && (clearTimeout(u), u = null);
		}, p = () => {
			f(), i = void 0, a = null;
		}, m = () => {
			c();
		}, h = function(...e) {
			if (n?.aborted) return;
			i = this, a = e;
			let t = u == null;
			d(), o && t && c();
		};
		return h.schedule = d, h.cancel = p, h.flush = m, n?.addEventListener("abort", p, { once: !0 }), h;
	}
	e.debounce = t;
})), Yu = /* @__PURE__ */ M(((e) => {
	Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
	var t = Ju();
	function n(e, n = 0, r = {}) {
		typeof r != "object" && (r = {});
		let { leading: i = !1, trailing: a = !0, maxWait: o } = r, s = [, ,];
		i && (s[0] = "leading"), a && (s[1] = "trailing");
		let c, l = null, u = t.debounce(function(...t) {
			c = e.apply(this, t), l = null;
		}, n, { edges: s }), d = function(...t) {
			return o != null && (l === null && (l = Date.now()), Date.now() - l >= o) ? (c = e.apply(this, t), l = Date.now(), u.cancel(), u.schedule(), c) : (u.apply(this, t), c);
		};
		return d.cancel = u.cancel, d.flush = () => (u.flush(), c), d;
	}
	e.debounce = n;
})), Xu = /* @__PURE__ */ M(((e) => {
	Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
	var t = Yu();
	function n(e, n = 0, r = {}) {
		let { leading: i = !0, trailing: a = !0 } = r;
		return t.debounce(e, n, {
			leading: i,
			maxWait: n,
			trailing: a
		});
	}
	e.throttle = n;
})), Zu = /* @__PURE__ */ M(((e, t) => {
	t.exports = Xu().throttle;
})), Qu = !0, $u = function(e, t) {
	var n = [...arguments].slice(2);
	if (Qu && typeof console < "u" && console.warn && (t === void 0 && console.warn("LogUtils requires an error message argument"), !e)) if (t === void 0) console.warn("Minified exception occurred; use the non-minified dev environment for the full error message and additional helpful warnings.");
	else {
		var r = 0;
		console.warn(t.replace(/%s/g, () => n[r++]));
	}
}, ed = {
	width: "100%",
	height: "100%",
	debounce: 0,
	minWidth: 0,
	initialDimension: {
		width: -1,
		height: -1
	}
}, td = (e, t, n) => {
	var { width: r = ed.width, height: i = ed.height, aspect: a, maxHeight: o } = n, s = Ni(r) ? e : Number(r), c = Ni(i) ? t : Number(i);
	return a && a > 0 && (s ? c = s / a : c && (s = c * a), o && c != null && c > o && (c = o)), {
		calculatedWidth: s,
		calculatedHeight: c
	};
}, nd = {
	width: 0,
	height: 0,
	overflow: "visible"
}, rd = {
	width: 0,
	overflowX: "visible"
}, id = {
	height: 0,
	overflowY: "visible"
}, ad = {}, od = (e) => {
	var { width: t, height: n } = e, r = Ni(t), i = Ni(n);
	return r && i ? nd : r ? rd : i ? id : ad;
};
function sd(e) {
	var { width: t, height: n, aspect: r } = e, i = t, a = n;
	return i === void 0 && a === void 0 ? (i = ed.width, a = ed.height) : i === void 0 ? i = r && r > 0 ? void 0 : ed.width : a === void 0 && (a = r && r > 0 ? void 0 : ed.height), {
		width: i,
		height: a
	};
}
//#endregion
//#region ../../node_modules/recharts/es6/component/ResponsiveContainer.js
var cd = /* @__PURE__ */ N(Zu());
function ld() {
	return ld = Object.assign ? Object.assign.bind() : function(e) {
		for (var t = 1; t < arguments.length; t++) {
			var n = arguments[t];
			for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
		}
		return e;
	}, ld.apply(null, arguments);
}
function ud(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function dd(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? ud(Object(n), !0).forEach(function(t) {
			fd(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : ud(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function fd(e, t, n) {
	return (t = pd(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function pd(e) {
	var t = md(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function md(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
var hd = /* @__PURE__ */ d(ed.initialDimension);
function gd(e) {
	return Zl(e.width) && Zl(e.height);
}
function _d(e) {
	var { children: t, width: n, height: r } = e, i = x(() => ({
		width: n,
		height: r
	}), [n, r]);
	return gd(i) ? /* @__PURE__ */ a.createElement(hd.Provider, { value: i }, t) : null;
}
var vd = () => _(hd), yd = /* @__PURE__ */ p((e, t) => {
	var { aspect: n, initialDimension: r = ed.initialDimension, width: i, height: o, minWidth: s = ed.minWidth, minHeight: c, maxHeight: l, children: u, debounce: d = ed.debounce, id: f, className: p, onResize: m, style: h = {} } = e, _ = S(null), b = S();
	b.current = m, y(t, () => _.current);
	var [x, w] = C({
		containerWidth: r.width,
		containerHeight: r.height
	}), T = g((e, t) => {
		w((n) => {
			var r = Math.round(e), i = Math.round(t);
			return n.containerWidth === r && n.containerHeight === i ? n : {
				containerWidth: r,
				containerHeight: i
			};
		});
	}, []);
	v(() => {
		if (_.current == null || typeof ResizeObserver > "u") return Hi;
		var e = (e) => {
			var t, n = e[0];
			if (n != null) {
				var { width: r, height: i } = n.contentRect;
				T(r, i), (t = b.current) == null || t.call(b, r, i);
			}
		};
		d > 0 && (e = (0, cd.default)(e, d, {
			trailing: !0,
			leading: !1
		}));
		var t = new ResizeObserver(e), { width: n, height: r } = _.current.getBoundingClientRect();
		return T(n, r), t.observe(_.current), () => {
			t.disconnect();
		};
	}, [T, d]);
	var { containerWidth: E, containerHeight: D } = x;
	$u(!n || n > 0, "The aspect(%s) must be greater than zero.", n);
	var { calculatedWidth: O, calculatedHeight: k } = td(E, D, {
		width: i,
		height: o,
		aspect: n,
		maxHeight: l
	});
	return $u(O != null && O > 0 || k != null && k > 0, "The width(%s) and height(%s) of chart should be greater than 0,\n       please check the style of container, or the props width(%s) and height(%s),\n       or add a minWidth(%s) or minHeight(%s) or use aspect(%s) to control the\n       height and width.", O, k, i, o, s, c, n), /* @__PURE__ */ a.createElement("div", {
		id: f ? `${f}` : void 0,
		className: P("recharts-responsive-container", p),
		style: dd(dd({}, h), {}, {
			width: i,
			height: o,
			minWidth: s,
			minHeight: c,
			maxHeight: l
		}),
		ref: _
	}, /* @__PURE__ */ a.createElement("div", { style: od({
		width: i,
		height: o
	}) }, /* @__PURE__ */ a.createElement(_d, {
		width: O,
		height: k
	}, u)));
}), bd = /* @__PURE__ */ p((e, t) => {
	var n = vd();
	if (Zl(n.width) && Zl(n.height)) return e.children;
	var { width: r, height: i } = sd({
		width: e.width,
		height: e.height,
		aspect: e.aspect
	}), { calculatedWidth: o, calculatedHeight: s } = td(void 0, void 0, {
		width: r,
		height: i,
		aspect: e.aspect,
		maxHeight: e.maxHeight
	});
	return V(o) && V(s) ? /* @__PURE__ */ a.createElement(_d, {
		width: o,
		height: s
	}, e.children) : /* @__PURE__ */ a.createElement(yd, ld({}, e, {
		width: r,
		height: i,
		ref: t
	}));
});
//#endregion
//#region ../../node_modules/recharts/es6/context/chartLayoutContext.js
function xd(e) {
	if (e) return {
		x: e.x,
		y: e.y,
		upperWidth: "upperWidth" in e ? e.upperWidth : e.width,
		lowerWidth: "lowerWidth" in e ? e.lowerWidth : e.width,
		width: e.width,
		height: e.height
	};
}
var Sd = () => {
	var e = Gu(), t = W(Hu), n = W(qu), r = W(Ku)?.padding;
	return !e || !n || !r ? t : {
		width: n.width - r.left - r.right,
		height: n.height - r.top - r.bottom,
		x: r.left,
		y: r.top
	};
}, Cd = {
	top: 0,
	bottom: 0,
	left: 0,
	right: 0,
	width: 0,
	height: 0,
	brushBottom: 0
}, wd = () => W(Vu) ?? Cd, Td = () => W(wu), Ed = () => W(Tu), X = (e) => e.layout.layoutType, Dd = () => W(X), Od = () => {
	var e = Dd();
	if (e === "horizontal" || e === "vertical") return e;
}, kd = (e) => {
	var t = e.layout.layoutType;
	if (t === "centric" || t === "radial") return t;
}, Ad = () => Dd() !== void 0, jd = (e) => {
	var t = Qa(), n = Gu(), { width: r, height: i } = e, a = vd(), o = r, s = i;
	return a && (o = a.width > 0 ? a.width : r, s = a.height > 0 ? a.height : i), v(() => {
		!n && Zl(o) && Zl(s) && t(ql({
			width: o,
			height: s
		}));
	}, [
		t,
		n,
		o,
		s
	]), null;
}, Md = Symbol.for("immer-nothing"), Nd = Symbol.for("immer-draftable"), Pd = Symbol.for("immer-state"), Fd = process.env.NODE_ENV === "production" ? [] : [
	function(e) {
		return `The plugin for '${e}' has not been loaded into Immer. To enable the plugin, import and call \`enable${e}()\` when initializing your application.`;
	},
	function(e) {
		return `produce can only be called on things that are draftable: plain objects, arrays, Map, Set or classes that are marked with '[immerable]: true'. Got '${e}'`;
	},
	"This object has been frozen and should not be mutated",
	function(e) {
		return "Cannot use a proxy that has been revoked. Did you pass an object from inside an immer function to an async process? " + e;
	},
	"An immer producer returned a new value *and* modified its draft. Either return a new value *or* modify the draft.",
	"Immer forbids circular references",
	"The first or second argument to `produce` must be a function",
	"The third argument to `produce` must be a function or undefined",
	"First argument to `createDraft` must be a plain object, an array, or an immerable object",
	"First argument to `finishDraft` must be a draft returned by `createDraft`",
	function(e) {
		return `'current' expects a draft, got: ${e}`;
	},
	"Object.defineProperty() cannot be used on an Immer draft",
	"Object.setPrototypeOf() cannot be used on an Immer draft",
	"Immer only supports deleting array indices",
	"Immer only supports setting array indices and the 'length' property",
	function(e) {
		return `'original' expects a draft, got: ${e}`;
	}
];
function Id(e, ...t) {
	if (process.env.NODE_ENV !== "production") {
		let n = Fd[e], r = typeof n == "function" ? n.apply(null, t) : n;
		throw Error(`[Immer] ${r}`);
	}
	throw Error(`[Immer] minified error nr: ${e}. Full error at: https://bit.ly/3cXEKWf`);
}
var Ld = Object.getPrototypeOf;
function Rd(e) {
	return !!e && !!e[Pd];
}
function zd(e) {
	return e ? Hd(e) || Array.isArray(e) || !!e[Nd] || !!e.constructor?.[Nd] || Jd(e) || Yd(e) : !1;
}
var Bd = Object.prototype.constructor.toString(), Vd = /* @__PURE__ */ new WeakMap();
function Hd(e) {
	if (!e || typeof e != "object") return !1;
	let t = Object.getPrototypeOf(e);
	if (t === null || t === Object.prototype) return !0;
	let n = Object.hasOwnProperty.call(t, "constructor") && t.constructor;
	if (n === Object) return !0;
	if (typeof n != "function") return !1;
	let r = Vd.get(n);
	return r === void 0 && (r = Function.toString.call(n), Vd.set(n, r)), r === Bd;
}
function Ud(e, t, n = !0) {
	Wd(e) === 0 ? (n ? Reflect.ownKeys(e) : Object.keys(e)).forEach((n) => {
		t(n, e[n], e);
	}) : e.forEach((n, r) => t(r, n, e));
}
function Wd(e) {
	let t = e[Pd];
	return t ? t.type_ : Array.isArray(e) ? 1 : Jd(e) ? 2 : Yd(e) ? 3 : 0;
}
function Gd(e, t) {
	return Wd(e) === 2 ? e.has(t) : Object.prototype.hasOwnProperty.call(e, t);
}
function Kd(e, t, n) {
	let r = Wd(e);
	r === 2 ? e.set(t, n) : r === 3 ? e.add(n) : e[t] = n;
}
function qd(e, t) {
	return e === t ? e !== 0 || 1 / e == 1 / t : e !== e && t !== t;
}
function Jd(e) {
	return e instanceof Map;
}
function Yd(e) {
	return e instanceof Set;
}
function Xd(e) {
	return e.copy_ || e.base_;
}
function Zd(e, t) {
	if (Jd(e)) return new Map(e);
	if (Yd(e)) return new Set(e);
	if (Array.isArray(e)) return Array.prototype.slice.call(e);
	let n = Hd(e);
	if (t === !0 || t === "class_only" && !n) {
		let t = Object.getOwnPropertyDescriptors(e);
		delete t[Pd];
		let n = Reflect.ownKeys(t);
		for (let r = 0; r < n.length; r++) {
			let i = n[r], a = t[i];
			a.writable === !1 && (a.writable = !0, a.configurable = !0), (a.get || a.set) && (t[i] = {
				configurable: !0,
				writable: !0,
				enumerable: a.enumerable,
				value: e[i]
			});
		}
		return Object.create(Ld(e), t);
	} else {
		let t = Ld(e);
		return t !== null && n ? { ...e } : Object.assign(Object.create(t), e);
	}
}
function Qd(e, t = !1) {
	return tf(e) || Rd(e) || !zd(e) ? e : (Wd(e) > 1 && Object.defineProperties(e, {
		set: ef,
		add: ef,
		clear: ef,
		delete: ef
	}), Object.freeze(e), t && Object.values(e).forEach((e) => Qd(e, !0)), e);
}
function $d() {
	Id(2);
}
var ef = { value: $d };
function tf(e) {
	return typeof e != "object" || !e ? !0 : Object.isFrozen(e);
}
var nf = {};
function rf(e) {
	let t = nf[e];
	return t || Id(0, e), t;
}
var af;
function of() {
	return af;
}
function sf(e, t) {
	return {
		drafts_: [],
		parent_: e,
		immer_: t,
		canAutoFreeze_: !0,
		unfinalizedDrafts_: 0
	};
}
function cf(e, t) {
	t && (rf("Patches"), e.patches_ = [], e.inversePatches_ = [], e.patchListener_ = t);
}
function lf(e) {
	uf(e), e.drafts_.forEach(ff), e.drafts_ = null;
}
function uf(e) {
	e === af && (af = e.parent_);
}
function df(e) {
	return af = sf(af, e);
}
function ff(e) {
	let t = e[Pd];
	t.type_ === 0 || t.type_ === 1 ? t.revoke_() : t.revoked_ = !0;
}
function pf(e, t) {
	t.unfinalizedDrafts_ = t.drafts_.length;
	let n = t.drafts_[0];
	return e !== void 0 && e !== n ? (n[Pd].modified_ && (lf(t), Id(4)), zd(e) && (e = mf(t, e), t.parent_ || gf(t, e)), t.patches_ && rf("Patches").generateReplacementPatches_(n[Pd].base_, e, t.patches_, t.inversePatches_)) : e = mf(t, n, []), lf(t), t.patches_ && t.patchListener_(t.patches_, t.inversePatches_), e === Md ? void 0 : e;
}
function mf(e, t, n) {
	if (tf(t)) return t;
	let r = e.immer_.shouldUseStrictIteration(), i = t[Pd];
	if (!i) return Ud(t, (r, a) => hf(e, i, t, r, a, n), r), t;
	if (i.scope_ !== e) return t;
	if (!i.modified_) return gf(e, i.base_, !0), i.base_;
	if (!i.finalized_) {
		i.finalized_ = !0, i.scope_.unfinalizedDrafts_--;
		let t = i.copy_, a = t, o = !1;
		i.type_ === 3 && (a = new Set(t), t.clear(), o = !0), Ud(a, (r, a) => hf(e, i, t, r, a, n, o), r), gf(e, t, !1), n && e.patches_ && rf("Patches").generatePatches_(i, n, e.patches_, e.inversePatches_);
	}
	return i.copy_;
}
function hf(e, t, n, r, i, a, o) {
	if (i == null || typeof i != "object" && !o) return;
	let s = tf(i);
	if (!(s && !o)) {
		if (process.env.NODE_ENV !== "production" && i === n && Id(5), Rd(i)) {
			let o = mf(e, i, a && t && t.type_ !== 3 && !Gd(t.assigned_, r) ? a.concat(r) : void 0);
			if (Kd(n, r, o), Rd(o)) e.canAutoFreeze_ = !1;
			else return;
		} else o && n.add(i);
		if (zd(i) && !s) {
			if (!e.immer_.autoFreeze_ && e.unfinalizedDrafts_ < 1 || t && t.base_ && t.base_[r] === i && s) return;
			mf(e, i), (!t || !t.scope_.parent_) && typeof r != "symbol" && (Jd(n) ? n.has(r) : Object.prototype.propertyIsEnumerable.call(n, r)) && gf(e, i);
		}
	}
}
function gf(e, t, n = !1) {
	!e.parent_ && e.immer_.autoFreeze_ && e.canAutoFreeze_ && Qd(t, n);
}
function _f(e, t) {
	let n = Array.isArray(e), r = {
		type_: +!!n,
		scope_: t ? t.scope_ : of(),
		modified_: !1,
		finalized_: !1,
		assigned_: {},
		parent_: t,
		base_: e,
		draft_: null,
		copy_: null,
		revoke_: null,
		isManual_: !1
	}, i = r, a = vf;
	n && (i = [r], a = yf);
	let { revoke: o, proxy: s } = Proxy.revocable(i, a);
	return r.draft_ = s, r.revoke_ = o, s;
}
var vf = {
	get(e, t) {
		if (t === Pd) return e;
		let n = Xd(e);
		if (!Gd(n, t)) return xf(e, n, t);
		let r = n[t];
		return e.finalized_ || !zd(r) ? r : r === bf(e.base_, t) ? (wf(e), e.copy_[t] = Ef(r, e)) : r;
	},
	has(e, t) {
		return t in Xd(e);
	},
	ownKeys(e) {
		return Reflect.ownKeys(Xd(e));
	},
	set(e, t, n) {
		let r = Sf(Xd(e), t);
		if (r?.set) return r.set.call(e.draft_, n), !0;
		if (!e.modified_) {
			let r = bf(Xd(e), t), i = r?.[Pd];
			if (i && i.base_ === n) return e.copy_[t] = n, e.assigned_[t] = !1, !0;
			if (qd(n, r) && (n !== void 0 || Gd(e.base_, t))) return !0;
			wf(e), Cf(e);
		}
		return e.copy_[t] === n && (n !== void 0 || t in e.copy_) || Number.isNaN(n) && Number.isNaN(e.copy_[t]) ? !0 : (e.copy_[t] = n, e.assigned_[t] = !0, !0);
	},
	deleteProperty(e, t) {
		return bf(e.base_, t) !== void 0 || t in e.base_ ? (e.assigned_[t] = !1, wf(e), Cf(e)) : delete e.assigned_[t], e.copy_ && delete e.copy_[t], !0;
	},
	getOwnPropertyDescriptor(e, t) {
		let n = Xd(e), r = Reflect.getOwnPropertyDescriptor(n, t);
		return r && {
			writable: !0,
			configurable: e.type_ !== 1 || t !== "length",
			enumerable: r.enumerable,
			value: n[t]
		};
	},
	defineProperty() {
		Id(11);
	},
	getPrototypeOf(e) {
		return Ld(e.base_);
	},
	setPrototypeOf() {
		Id(12);
	}
}, yf = {};
Ud(vf, (e, t) => {
	yf[e] = function() {
		return arguments[0] = arguments[0][0], t.apply(this, arguments);
	};
}), yf.deleteProperty = function(e, t) {
	return process.env.NODE_ENV !== "production" && isNaN(parseInt(t)) && Id(13), yf.set.call(this, e, t, void 0);
}, yf.set = function(e, t, n) {
	return process.env.NODE_ENV !== "production" && t !== "length" && isNaN(parseInt(t)) && Id(14), vf.set.call(this, e[0], t, n, e[0]);
};
function bf(e, t) {
	let n = e[Pd];
	return (n ? Xd(n) : e)[t];
}
function xf(e, t, n) {
	let r = Sf(t, n);
	return r ? "value" in r ? r.value : r.get?.call(e.draft_) : void 0;
}
function Sf(e, t) {
	if (!(t in e)) return;
	let n = Ld(e);
	for (; n;) {
		let e = Object.getOwnPropertyDescriptor(n, t);
		if (e) return e;
		n = Ld(n);
	}
}
function Cf(e) {
	e.modified_ || (e.modified_ = !0, e.parent_ && Cf(e.parent_));
}
function wf(e) {
	e.copy_ ||= Zd(e.base_, e.scope_.immer_.useStrictShallowCopy_);
}
var Tf = class {
	constructor(e) {
		this.autoFreeze_ = !0, this.useStrictShallowCopy_ = !1, this.useStrictIteration_ = !0, this.produce = (e, t, n) => {
			if (typeof e == "function" && typeof t != "function") {
				let n = t;
				t = e;
				let r = this;
				return function(e = n, ...i) {
					return r.produce(e, (e) => t.call(this, e, ...i));
				};
			}
			typeof t != "function" && Id(6), n !== void 0 && typeof n != "function" && Id(7);
			let r;
			if (zd(e)) {
				let i = df(this), a = Ef(e, void 0), o = !0;
				try {
					r = t(a), o = !1;
				} finally {
					o ? lf(i) : uf(i);
				}
				return cf(i, n), pf(r, i);
			} else if (!e || typeof e != "object") {
				if (r = t(e), r === void 0 && (r = e), r === Md && (r = void 0), this.autoFreeze_ && Qd(r, !0), n) {
					let t = [], i = [];
					rf("Patches").generateReplacementPatches_(e, r, t, i), n(t, i);
				}
				return r;
			} else Id(1, e);
		}, this.produceWithPatches = (e, t) => {
			if (typeof e == "function") return (t, ...n) => this.produceWithPatches(t, (t) => e(t, ...n));
			let n, r;
			return [
				this.produce(e, t, (e, t) => {
					n = e, r = t;
				}),
				n,
				r
			];
		}, typeof e?.autoFreeze == "boolean" && this.setAutoFreeze(e.autoFreeze), typeof e?.useStrictShallowCopy == "boolean" && this.setUseStrictShallowCopy(e.useStrictShallowCopy), typeof e?.useStrictIteration == "boolean" && this.setUseStrictIteration(e.useStrictIteration);
	}
	createDraft(e) {
		zd(e) || Id(8), Rd(e) && (e = Df(e));
		let t = df(this), n = Ef(e, void 0);
		return n[Pd].isManual_ = !0, uf(t), n;
	}
	finishDraft(e, t) {
		let n = e && e[Pd];
		(!n || !n.isManual_) && Id(9);
		let { scope_: r } = n;
		return cf(r, t), pf(void 0, r);
	}
	setAutoFreeze(e) {
		this.autoFreeze_ = e;
	}
	setUseStrictShallowCopy(e) {
		this.useStrictShallowCopy_ = e;
	}
	setUseStrictIteration(e) {
		this.useStrictIteration_ = e;
	}
	shouldUseStrictIteration() {
		return this.useStrictIteration_;
	}
	applyPatches(e, t) {
		let n;
		for (n = t.length - 1; n >= 0; n--) {
			let r = t[n];
			if (r.path.length === 0 && r.op === "replace") {
				e = r.value;
				break;
			}
		}
		n > -1 && (t = t.slice(n + 1));
		let r = rf("Patches").applyPatches_;
		return Rd(e) ? r(e, t) : this.produce(e, (e) => r(e, t));
	}
};
function Ef(e, t) {
	let n = Jd(e) ? rf("MapSet").proxyMap_(e, t) : Yd(e) ? rf("MapSet").proxySet_(e, t) : _f(e, t);
	return (t ? t.scope_ : of()).drafts_.push(n), n;
}
function Df(e) {
	return Rd(e) || Id(10, e), Of(e);
}
function Of(e) {
	if (!zd(e) || tf(e)) return e;
	let t = e[Pd], n, r = !0;
	if (t) {
		if (!t.modified_) return t.base_;
		t.finalized_ = !0, n = Zd(e, t.scope_.immer_.useStrictShallowCopy_), r = t.scope_.immer_.shouldUseStrictIteration();
	} else n = Zd(e, !0);
	return Ud(n, (e, t) => {
		Kd(n, e, Of(t));
	}, r), t && (t.finalized_ = !1), n;
}
new Tf().produce;
function Z(e) {
	return e;
}
//#endregion
//#region ../../node_modules/recharts/es6/state/legendSlice.js
var kf = rl({
	name: "legend",
	initialState: {
		settings: {
			layout: "horizontal",
			align: "center",
			verticalAlign: "middle",
			itemSorter: "value"
		},
		size: {
			width: 0,
			height: 0
		},
		payload: []
	},
	reducers: {
		setLegendSize(e, t) {
			e.size.width = t.payload.width, e.size.height = t.payload.height;
		},
		setLegendSettings(e, t) {
			e.settings.align = t.payload.align, e.settings.layout = t.payload.layout, e.settings.verticalAlign = t.payload.verticalAlign, e.settings.itemSorter = t.payload.itemSorter;
		},
		addLegendPayload: {
			reducer(e, t) {
				e.payload.push(Z(t.payload));
			},
			prepare: K()
		},
		replaceLegendPayload: {
			reducer(e, t) {
				var { prev: n, next: r } = t.payload, i = gc(e).payload.indexOf(Z(n));
				i > -1 && (e.payload[i] = Z(r));
			},
			prepare: K()
		},
		removeLegendPayload: {
			reducer(e, t) {
				var n = gc(e).payload.indexOf(Z(t.payload));
				n > -1 && e.payload.splice(n, 1);
			},
			prepare: K()
		}
	}
}), { setLegendSize: Af, setLegendSettings: jf, addLegendPayload: Mf, replaceLegendPayload: Nf, removeLegendPayload: Pf } = kf.actions, Ff = kf.reducer, If = /* @__PURE__ */ M(((e) => {
	var t = re("react");
	function n(e, t) {
		return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t;
	}
	var r = typeof Object.is == "function" ? Object.is : n, i = t.useSyncExternalStore, a = t.useRef, o = t.useEffect, s = t.useMemo, c = t.useDebugValue;
	e.useSyncExternalStoreWithSelector = function(e, t, n, l, u) {
		var d = a(null);
		if (d.current === null) {
			var f = {
				hasValue: !1,
				value: null
			};
			d.current = f;
		} else f = d.current;
		d = s(function() {
			function e(e) {
				if (!i) {
					if (i = !0, a = e, e = l(e), u !== void 0 && f.hasValue) {
						var t = f.value;
						if (u(t, e)) return o = t;
					}
					return o = e;
				}
				if (t = o, r(a, e)) return t;
				var n = l(e);
				return u !== void 0 && u(t, n) ? (a = e, t) : (a = e, o = n);
			}
			var i = !1, a, o, s = n === void 0 ? null : n;
			return [function() {
				return e(t());
			}, s === null ? void 0 : function() {
				return e(s());
			}];
		}, [
			t,
			n,
			l,
			u
		]);
		var p = i(e, d[0], d[1]);
		return o(function() {
			f.hasValue = !0, f.value = p;
		}, [p]), c(p), p;
	};
})), Lf = /* @__PURE__ */ M(((e) => {
	process.env.NODE_ENV !== "production" && (function() {
		function t(e, t) {
			return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t;
		}
		typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart == "function" && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart(Error());
		var n = re("react"), r = typeof Object.is == "function" ? Object.is : t, i = n.useSyncExternalStore, a = n.useRef, o = n.useEffect, s = n.useMemo, c = n.useDebugValue;
		e.useSyncExternalStoreWithSelector = function(e, t, n, l, u) {
			var d = a(null);
			if (d.current === null) {
				var f = {
					hasValue: !1,
					value: null
				};
				d.current = f;
			} else f = d.current;
			d = s(function() {
				function e(e) {
					if (!i) {
						if (i = !0, a = e, e = l(e), u !== void 0 && f.hasValue) {
							var t = f.value;
							if (u(t, e)) return o = t;
						}
						return o = e;
					}
					if (t = o, r(a, e)) return t;
					var n = l(e);
					return u !== void 0 && u(t, n) ? (a = e, t) : (a = e, o = n);
				}
				var i = !1, a, o, s = n === void 0 ? null : n;
				return [function() {
					return e(t());
				}, s === null ? void 0 : function() {
					return e(s());
				}];
			}, [
				t,
				n,
				l,
				u
			]);
			var p = i(e, d[0], d[1]);
			return o(function() {
				f.hasValue = !0, f.value = p;
			}, [p]), c(p), p;
		}, typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop == "function" && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop(Error());
	})();
}));
(/* @__PURE__ */ M(((e, t) => {
	process.env.NODE_ENV === "production" ? t.exports = If() : t.exports = Lf();
})))();
function Rf(e) {
	e();
}
function zf() {
	let e = null, t = null;
	return {
		clear() {
			e = null, t = null;
		},
		notify() {
			Rf(() => {
				let t = e;
				for (; t;) t.callback(), t = t.next;
			});
		},
		get() {
			let t = [], n = e;
			for (; n;) t.push(n), n = n.next;
			return t;
		},
		subscribe(n) {
			let r = !0, i = t = {
				callback: n,
				next: null,
				prev: t
			};
			return i.prev ? i.prev.next = i : e = i, function() {
				!r || e === null || (r = !1, i.next ? i.next.prev = i.prev : t = i.prev, i.prev ? i.prev.next = i.next : e = i.next);
			};
		}
	};
}
var Bf = {
	notify() {},
	get: () => []
};
function Vf(e, t) {
	let n, r = Bf, i = 0, a = !1;
	function o(e) {
		u();
		let t = r.subscribe(e), n = !1;
		return () => {
			n || (n = !0, t(), d());
		};
	}
	function s() {
		r.notify();
	}
	function c() {
		m.onStateChange && m.onStateChange();
	}
	function l() {
		return a;
	}
	function u() {
		i++, n || (n = t ? t.addNestedSub(c) : e.subscribe(c), r = zf());
	}
	function d() {
		i--, n && i === 0 && (n(), n = void 0, r.clear(), r = Bf);
	}
	function f() {
		a || (a = !0, u());
	}
	function p() {
		a && (a = !1, d());
	}
	let m = {
		addNestedSub: o,
		notifyNestedSubs: s,
		handleChangeWrapper: c,
		isSubscribed: l,
		trySubscribe: f,
		tryUnsubscribe: p,
		getListeners: () => r
	};
	return m;
}
var Hf = typeof window < "u" && window.document !== void 0 && window.document.createElement !== void 0, Uf = typeof navigator < "u" && navigator.product === "ReactNative", Wf = Hf || Uf ? a.useLayoutEffect : a.useEffect;
function Gf(e, t) {
	return e === t ? e !== 0 || t !== 0 || 1 / e == 1 / t : e !== e && t !== t;
}
function Kf(e, t) {
	if (Gf(e, t)) return !0;
	if (typeof e != "object" || !e || typeof t != "object" || !t) return !1;
	let n = Object.keys(e), r = Object.keys(t);
	if (n.length !== r.length) return !1;
	for (let r = 0; r < n.length; r++) if (!Object.prototype.hasOwnProperty.call(t, n[r]) || !Gf(e[n[r]], t[n[r]])) return !1;
	return !0;
}
var qf = /* @__PURE__ */ Symbol.for("react-redux-context"), Jf = typeof globalThis < "u" ? globalThis : {};
function Yf() {
	if (!a.createContext) return {};
	let e = Jf[qf] ??= /* @__PURE__ */ new Map(), t = e.get(a.createContext);
	return t || (t = a.createContext(null), process.env.NODE_ENV !== "production" && (t.displayName = "ReactRedux"), e.set(a.createContext, t)), t;
}
var Xf = /* @__PURE__ */ Yf();
function Zf(e) {
	let { children: t, context: n, serverState: r, store: i } = e, o = a.useMemo(() => {
		let t = {
			store: i,
			subscription: Vf(i),
			getServerState: r ? () => r : void 0
		};
		if (process.env.NODE_ENV === "production") return t;
		{
			let { identityFunctionCheck: n = "once", stabilityCheck: r = "once" } = e;
			return /* @__PURE__ */ Object.assign(t, {
				stabilityCheck: r,
				identityFunctionCheck: n
			});
		}
	}, [i, r]), s = a.useMemo(() => i.getState(), [i]);
	Wf(() => {
		let { subscription: e } = o;
		return e.onStateChange = e.notifyNestedSubs, e.trySubscribe(), s !== i.getState() && e.notifyNestedSubs(), () => {
			e.tryUnsubscribe(), e.onStateChange = void 0;
		};
	}, [o, s]);
	let c = n || Xf;
	return /* @__PURE__ */ a.createElement(c.Provider, { value: o }, t);
}
var Qf = Zf, $f = new Set([
	"axisLine",
	"tickLine",
	"activeBar",
	"activeDot",
	"activeLabel",
	"activeShape",
	"allowEscapeViewBox",
	"background",
	"cursor",
	"dot",
	"label",
	"line",
	"margin",
	"padding",
	"position",
	"shape",
	"style",
	"tick",
	"wrapperStyle",
	"radius",
	"throttledEvents"
]);
function ep(e, t) {
	return e == null && t == null ? !0 : typeof e == "number" && typeof t == "number" ? e === t || e !== e && t !== t : e === t;
}
function tp(e, t) {
	for (var n of new Set([...Object.keys(e), ...Object.keys(t)])) if ($f.has(n)) {
		if (e[n] == null && t[n] == null) continue;
		if (!Kf(e[n], t[n])) return !1;
	} else if (!ep(e[n], t[n])) return !1;
	return !0;
}
//#endregion
//#region ../../node_modules/recharts/es6/component/DefaultTooltipContent.js
function np() {
	return np = Object.assign ? Object.assign.bind() : function(e) {
		for (var t = 1; t < arguments.length; t++) {
			var n = arguments[t];
			for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
		}
		return e;
	}, np.apply(null, arguments);
}
function rp(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function ip(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? rp(Object(n), !0).forEach(function(t) {
			ap(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : rp(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function ap(e, t, n) {
	return (t = op(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function op(e) {
	var t = sp(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function sp(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
function cp(e) {
	return Array.isArray(e) && Pi(e[0]) && Pi(e[1]) ? e.join(" ~ ") : e;
}
var lp = {
	separator: " : ",
	contentStyle: {
		margin: 0,
		padding: 10,
		backgroundColor: "#fff",
		border: "1px solid #ccc",
		whiteSpace: "nowrap"
	},
	itemStyle: {
		display: "block",
		paddingTop: 4,
		paddingBottom: 4,
		color: "#000"
	},
	labelStyle: {},
	accessibilityLayer: !1
};
function up(e, t) {
	return t == null ? e : (0, Oo.default)(e, t);
}
var dp = (e) => {
	var { separator: t = lp.separator, contentStyle: n, itemStyle: r, labelStyle: i = lp.labelStyle, payload: o, formatter: s, itemSorter: c, wrapperClassName: l, labelClassName: u, label: d, labelFormatter: f, accessibilityLayer: p = lp.accessibilityLayer } = e, m = () => {
		if (o && o.length) {
			var e = {
				padding: 0,
				margin: 0
			}, n = up(o, c).map((e, n) => {
				if (!e || e.type === "none") return null;
				var i = e.formatter || s || cp, { value: c, name: l } = e, u = c, d = l;
				if (i) {
					var f = i(c, l, e, n, o);
					if (Array.isArray(f)) [u, d] = f;
					else if (f != null) u = f;
					else return null;
				}
				var p = ip(ip({}, lp.itemStyle), {}, { color: e.color || lp.itemStyle.color }, r);
				return /* @__PURE__ */ a.createElement("li", {
					className: "recharts-tooltip-item",
					key: `tooltip-item-${n}`,
					style: p
				}, Pi(d) ? /* @__PURE__ */ a.createElement("span", { className: "recharts-tooltip-item-name" }, d) : null, Pi(d) ? /* @__PURE__ */ a.createElement("span", { className: "recharts-tooltip-item-separator" }, t) : null, /* @__PURE__ */ a.createElement("span", { className: "recharts-tooltip-item-value" }, u), /* @__PURE__ */ a.createElement("span", { className: "recharts-tooltip-item-unit" }, e.unit || ""));
			});
			return /* @__PURE__ */ a.createElement("ul", {
				className: "recharts-tooltip-item-list",
				style: e
			}, n);
		}
		return null;
	}, h = ip(ip({}, lp.contentStyle), n), g = ip({ margin: 0 }, i), _ = !U(d), v = _ ? d : "", y = P("recharts-default-tooltip", l), b = P("recharts-tooltip-label", u);
	_ && f && o != null && (v = f(d, o));
	var x = p ? {
		role: "status",
		"aria-live": "assertive"
	} : {};
	return /* @__PURE__ */ a.createElement("div", np({
		className: y,
		style: h
	}, x), /* @__PURE__ */ a.createElement("p", {
		className: b,
		style: g
	}, /* @__PURE__ */ a.isValidElement(v) ? v : `${v}`), m());
}, fp = "recharts-tooltip-wrapper", pp = { visibility: "hidden" };
function mp(e) {
	var { coordinate: t, translateX: n, translateY: r } = e;
	return P(fp, {
		[`${fp}-right`]: V(n) && t && V(t.x) && n >= t.x,
		[`${fp}-left`]: V(n) && t && V(t.x) && n < t.x,
		[`${fp}-bottom`]: V(r) && t && V(t.y) && r >= t.y,
		[`${fp}-top`]: V(r) && t && V(t.y) && r < t.y
	});
}
function hp(e) {
	var { allowEscapeViewBox: t, coordinate: n, key: r, offset: i, position: a, reverseDirection: o, tooltipDimension: s, viewBox: c, viewBoxDimension: l } = e;
	if (a && V(a[r])) return a[r];
	var u = n[r] - s - (i > 0 ? i : 0), d = n[r] + i;
	if (t[r]) return o[r] ? u : d;
	var f = c[r];
	return f == null ? 0 : o[r] ? Math.max(u < f ? d : u, f) : l == null ? 0 : d + s > f + l ? Math.max(u, f) : Math.max(d, f);
}
function gp(e) {
	var { translateX: t, translateY: n, useTranslate3d: r } = e;
	return { transform: r ? `translate3d(${t}px, ${n}px, 0)` : `translate(${t}px, ${n}px)` };
}
function _p(e) {
	var { allowEscapeViewBox: t, coordinate: n, offsetTop: r, offsetLeft: i, position: a, reverseDirection: o, tooltipBox: s, useTranslate3d: c, viewBox: l } = e, u, d, f;
	return s.height > 0 && s.width > 0 && n ? (d = hp({
		allowEscapeViewBox: t,
		coordinate: n,
		key: "x",
		offset: i,
		position: a,
		reverseDirection: o,
		tooltipDimension: s.width,
		viewBox: l,
		viewBoxDimension: l.width
	}), f = hp({
		allowEscapeViewBox: t,
		coordinate: n,
		key: "y",
		offset: r,
		position: a,
		reverseDirection: o,
		tooltipDimension: s.height,
		viewBox: l,
		viewBoxDimension: l.height
	}), u = gp({
		translateX: d,
		translateY: f,
		useTranslate3d: c
	})) : u = pp, {
		cssProperties: u,
		cssClasses: mp({
			translateX: d,
			translateY: f,
			coordinate: n
		})
	};
}
var vp = {
	devToolsEnabled: !0,
	isSsr: !(typeof window < "u" && window.document && window.document.createElement && window.setTimeout)
};
//#endregion
//#region ../../node_modules/recharts/es6/util/usePrefersReducedMotion.js
function yp() {
	var [e, t] = C(() => vp.isSsr || !window.matchMedia ? !1 : window.matchMedia("(prefers-reduced-motion: reduce)").matches);
	return v(() => {
		if (window.matchMedia) {
			var e = window.matchMedia("(prefers-reduced-motion: reduce)"), n = () => {
				t(e.matches);
			};
			return e.addEventListener("change", n), () => {
				e.removeEventListener("change", n);
			};
		}
	}, []), e;
}
//#endregion
//#region ../../node_modules/recharts/es6/component/TooltipBoundingBox.js
function bp(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function xp(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? bp(Object(n), !0).forEach(function(t) {
			Sp(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : bp(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function Sp(e, t, n) {
	return (t = Cp(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function Cp(e) {
	var t = wp(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function wp(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
function Tp(e) {
	if (!(e.prefersReducedMotion && e.isAnimationActive === "auto") && e.isAnimationActive && e.active) return `transform ${e.animationDuration}ms ${e.animationEasing}`;
}
function Ep(e) {
	var t = yp(), [n, r] = a.useState(() => ({
		dismissed: !1,
		dismissedAtCoordinate: {
			x: 0,
			y: 0
		}
	}));
	a.useEffect(() => {
		var t = (t) => {
			t.key === "Escape" && r({
				dismissed: !0,
				dismissedAtCoordinate: {
					x: e.coordinate?.x ?? 0,
					y: e.coordinate?.y ?? 0
				}
			});
		};
		return document.addEventListener("keydown", t), () => {
			document.removeEventListener("keydown", t);
		};
	}, [e.coordinate?.x, e.coordinate?.y]), n.dismissed && ((e.coordinate?.x ?? 0) !== n.dismissedAtCoordinate.x || (e.coordinate?.y ?? 0) !== n.dismissedAtCoordinate.y) && r(xp(xp({}, n), {}, { dismissed: !1 }));
	var { cssClasses: i, cssProperties: o } = _p({
		allowEscapeViewBox: e.allowEscapeViewBox,
		coordinate: e.coordinate,
		offsetLeft: typeof e.offset == "number" ? e.offset : e.offset.x,
		offsetTop: typeof e.offset == "number" ? e.offset : e.offset.y,
		position: e.position,
		reverseDirection: e.reverseDirection,
		tooltipBox: {
			height: e.lastBoundingBox.height,
			width: e.lastBoundingBox.width
		},
		useTranslate3d: e.useTranslate3d,
		viewBox: e.viewBox
	}), s = xp(xp({}, e.hasPortalFromProps ? {} : xp(xp({ transition: Tp({
		prefersReducedMotion: t,
		isAnimationActive: e.isAnimationActive,
		active: e.active,
		animationDuration: e.animationDuration,
		animationEasing: e.animationEasing
	}) }, o), {}, {
		pointerEvents: "none",
		position: "absolute",
		top: 0,
		left: 0
	})), {}, { visibility: !n.dismissed && e.active && e.hasPayload ? "visible" : "hidden" }, e.wrapperStyle);
	return /* @__PURE__ */ a.createElement("div", {
		xmlns: "http://www.w3.org/1999/xhtml",
		tabIndex: -1,
		className: i,
		style: s,
		ref: e.innerRef
	}, e.children);
}
var Dp = /* @__PURE__ */ a.memo(Ep), Op = () => W((e) => e.rootProps.accessibilityLayer) ?? !0;
//#endregion
//#region ../../node_modules/recharts/es6/shape/Curve.js
function kp() {
	return kp = Object.assign ? Object.assign.bind() : function(e) {
		for (var t = 1; t < arguments.length; t++) {
			var n = arguments[t];
			for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
		}
		return e;
	}, kp.apply(null, arguments);
}
function Ap(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function jp(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? Ap(Object(n), !0).forEach(function(t) {
			Mp(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Ap(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function Mp(e, t, n) {
	return (t = Np(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function Np(e) {
	var t = Pp(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function Pp(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
var Fp = {
	curveBasisClosed: Gr,
	curveBasisOpen: qr,
	curveBasis: Ur,
	curveBumpX: yr,
	curveBumpY: br,
	curveLinearClosed: Yr,
	curveLinear: pr,
	curveMonotoneX: ri,
	curveMonotoneY: ii,
	curveNatural: si,
	curveStep: li,
	curveStepAfter: di,
	curveStepBefore: ui
}, Ip = (e) => J(e.x) && J(e.y), Lp = (e) => e.base != null && Ip(e.base) && Ip(e), Rp = (e) => e.x, zp = (e) => e.y, Bp = (e, t) => {
	if (typeof e == "function") return e;
	var n = `curve${Bi(e)}`;
	if ((n === "curveMonotone" || n === "curveBump") && t) {
		var r = Fp[`${n}${t === "vertical" ? "Y" : "X"}`];
		if (r) return r;
	}
	return Fp[n] || pr;
}, Vp = {
	connectNulls: !1,
	type: "linear"
}, Hp = (e) => {
	var { type: t = Vp.type, points: n = [], baseLine: r, layout: i, connectNulls: a = Vp.connectNulls } = e, o = Bp(t, i), s = a ? n.filter(Ip) : n;
	if (Array.isArray(r)) {
		var c, l = n.map((e, t) => jp(jp({}, e), {}, { base: r[t] }));
		return c = i === "vertical" ? _r().y(zp).x1(Rp).x0((e) => e.base.x) : _r().x(Rp).y1(zp).y0((e) => e.base.y), c.defined(Lp).curve(o)(a ? l.filter(Lp) : l);
	}
	return (i === "vertical" && V(r) ? _r().y(zp).x1(Rp).x0(r) : V(r) ? _r().x(Rp).y1(zp).y0(r) : gr().x(Rp).y(zp)).defined(Ip).curve(o)(s);
}, Up = (e) => {
	var { className: t, points: n, path: r, pathRef: i } = e, o = Dd();
	if ((!n || !n.length) && !r) return null;
	var s = {
		type: e.type,
		points: e.points,
		baseLine: e.baseLine,
		layout: e.layout || o,
		connectNulls: e.connectNulls
	}, c = n && n.length ? Hp(s) : r;
	return /* @__PURE__ */ a.createElement("path", kp({}, In(e), aa(e), {
		className: P("recharts-curve", t),
		d: c === null ? void 0 : c,
		ref: i
	}));
}, Wp = [
	"x",
	"y",
	"top",
	"left",
	"width",
	"height",
	"className"
];
function Gp() {
	return Gp = Object.assign ? Object.assign.bind() : function(e) {
		for (var t = 1; t < arguments.length; t++) {
			var n = arguments[t];
			for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
		}
		return e;
	}, Gp.apply(null, arguments);
}
function Kp(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function qp(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? Kp(Object(n), !0).forEach(function(t) {
			Jp(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Kp(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function Jp(e, t, n) {
	return (t = Yp(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function Yp(e) {
	var t = Xp(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function Xp(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
function Zp(e, t) {
	if (e == null) return {};
	var n, r, i = Qp(e, t);
	if (Object.getOwnPropertySymbols) {
		var a = Object.getOwnPropertySymbols(e);
		for (r = 0; r < a.length; r++) n = a[r], t.indexOf(n) === -1 && {}.propertyIsEnumerable.call(e, n) && (i[n] = e[n]);
	}
	return i;
}
function Qp(e, t) {
	if (e == null) return {};
	var n = {};
	for (var r in e) if ({}.hasOwnProperty.call(e, r)) {
		if (t.indexOf(r) !== -1) continue;
		n[r] = e[r];
	}
	return n;
}
var $p = (e, t, n, r, i, a) => `M${e},${i}v${r}M${a},${t}h${n}`, em = (e) => {
	var { x: t = 0, y: n = 0, top: r = 0, left: i = 0, width: o = 0, height: s = 0, className: c } = e, l = Zp(e, Wp), u = qp({
		x: t,
		y: n,
		top: r,
		left: i,
		width: o,
		height: s
	}, l);
	return !V(t) || !V(n) || !V(o) || !V(s) || !V(r) || !V(i) ? null : /* @__PURE__ */ a.createElement("path", Gp({}, Rn(u), {
		className: P("recharts-cross", c),
		d: $p(t, n, o, s, r, i)
	}));
};
//#endregion
//#region ../../node_modules/recharts/es6/util/cursor/getCursorRectangle.js
function tm(e, t, n, r) {
	var i = r / 2;
	return {
		stroke: "none",
		fill: "#ccc",
		x: e === "horizontal" ? t.x - i : n.left + .5,
		y: e === "horizontal" ? n.top + .5 : t.y - i,
		width: e === "horizontal" ? r : n.width - 1,
		height: e === "horizontal" ? n.height - 1 : r
	};
}
//#endregion
//#region ../../node_modules/recharts/es6/animation/util.js
function nm(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function rm(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? nm(Object(n), !0).forEach(function(t) {
			im(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : nm(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function im(e, t, n) {
	return (t = am(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function am(e) {
	var t = om(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function om(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
var sm = (e) => e.replace(/([A-Z])/g, (e) => `-${e.toLowerCase()}`), cm = (e, t, n) => e.map((e) => `${sm(e)} ${t}ms ${n}`).join(","), lm = (e, t) => [Object.keys(e), Object.keys(t)].reduce((e, t) => e.filter((e) => t.includes(e))), um = (e, t) => Object.keys(t).reduce((n, r) => rm(rm({}, n), {}, { [r]: e(r, t[r]) }), {});
//#endregion
//#region ../../node_modules/recharts/es6/animation/configUpdate.js
function dm(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function fm(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? dm(Object(n), !0).forEach(function(t) {
			pm(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : dm(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function pm(e, t, n) {
	return (t = mm(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function mm(e) {
	var t = hm(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function hm(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
var gm = (e, t, n) => e + (t - e) * n, _m = (e) => {
	var { from: t, to: n } = e;
	return t !== n;
}, vm = (e, t, n) => {
	var r = um((t, n) => {
		if (_m(n)) {
			var [r, i] = e(n.from, n.to, n.velocity);
			return fm(fm({}, n), {}, {
				from: r,
				velocity: i
			});
		}
		return n;
	}, t);
	return n < 1 ? um((e, t) => _m(t) && r[e] != null ? fm(fm({}, t), {}, {
		velocity: gm(t.velocity, r[e].velocity, n),
		from: gm(t.from, r[e].from, n)
	}) : t, t) : vm(e, r, n - 1);
};
function ym(e, t, n, r, i, a) {
	var o, s = r.reduce((n, r) => fm(fm({}, n), {}, { [r]: {
		from: e[r],
		velocity: 0,
		to: t[r]
	} }), {}), c = () => um((e, t) => t.from, s), l = () => !Object.values(s).filter(_m).length, u = null, d = (r) => {
		o ||= r;
		var f = (r - o) / n.dt;
		s = vm(n, s, f), i(fm(fm(fm({}, e), t), c())), o = r, l() || (u = a.setTimeout(d));
	};
	return () => (u = a.setTimeout(d), () => {
		var e;
		(e = u) == null || e();
	});
}
function bm(e, t, n, r, i, a, o) {
	var s = null, c = i.reduce((n, r) => {
		var i = e[r], a = t[r];
		return i == null || a == null ? n : fm(fm({}, n), {}, { [r]: [i, a] });
	}, {}), l, u = (i) => {
		l ||= i;
		var d = (i - l) / r, f = um((e, t) => gm(...t, n(d)), c);
		if (a(fm(fm(fm({}, e), t), f)), d < 1) s = o.setTimeout(u);
		else {
			var p = um((e, t) => gm(...t, n(1)), c);
			a(fm(fm(fm({}, e), t), p));
		}
	};
	return () => (s = o.setTimeout(u), () => {
		var e;
		(e = s) == null || e();
	});
}
var xm = (e, t, n, r, i, a) => {
	var o = lm(e, t);
	return n == null ? () => (i(fm(fm({}, e), t)), () => {}) : n.isStepper === !0 ? ym(e, t, n, o, i, a) : bm(e, t, n, r, o, i, a);
}, Sm = (e, t) => [
	0,
	3 * e,
	3 * t - 6 * e,
	3 * e - 3 * t + 1
], Cm = (e, t) => e.map((e, n) => e * t ** n).reduce((e, t) => e + t), wm = (e, t) => (n) => Cm(Sm(e, t), n), Tm = (e, t) => (n) => Cm([...Sm(e, t).map((e, t) => e * t).slice(1), 0], n), Em = (e) => {
	var t, n = e.split("(");
	if (n.length !== 2 || n[0] !== "cubic-bezier") return null;
	var r = (t = n[1]) == null || (t = t.split(")")[0]) == null ? void 0 : t.split(",");
	if (r == null || r.length !== 4) return null;
	var i = r.map((e) => parseFloat(e));
	return [
		i[0],
		i[1],
		i[2],
		i[3]
	];
}, Dm = function() {
	var e = [...arguments];
	if (e.length === 1) switch (e[0]) {
		case "linear": return [
			0,
			0,
			1,
			1
		];
		case "ease": return [
			.25,
			.1,
			.25,
			1
		];
		case "ease-in": return [
			.42,
			0,
			1,
			1
		];
		case "ease-out": return [
			.42,
			0,
			.58,
			1
		];
		case "ease-in-out": return [
			0,
			0,
			.58,
			1
		];
		default:
			var t = Em(e[0]);
			if (t) return t;
	}
	return e.length === 4 ? e : [
		0,
		0,
		1,
		1
	];
}, Om = (e, t, n, r) => {
	var i = wm(e, n), a = wm(t, r), o = Tm(e, n), s = (e) => e > 1 ? 1 : e < 0 ? 0 : e, c = (e) => {
		for (var t = e > 1 ? 1 : e, n = t, r = 0; r < 8; ++r) {
			var c = i(n) - t, l = o(n);
			if (Math.abs(c - t) < 1e-4 || l < 1e-4) return a(n);
			n = s(n - c / l);
		}
		return a(n);
	};
	return c.isStepper = !1, c;
}, km = function() {
	return Om(...Dm(...arguments));
}, Am = function() {
	var { stiff: e = 100, damping: t = 8, dt: n = 17 } = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {}, r = (r, i, a) => {
		var o = a + (-(r - i) * e - a * t) * n / 1e3, s = a * n / 1e3 + r;
		return Math.abs(s - i) < 1e-4 && Math.abs(o) < 1e-4 ? [i, 0] : [s, o];
	};
	return r.isStepper = !0, r.dt = n, r;
}, jm = (e) => {
	if (typeof e == "string") switch (e) {
		case "ease":
		case "ease-in-out":
		case "ease-out":
		case "ease-in":
		case "linear": return km(e);
		case "spring": return Am();
		default: if (e.split("(")[0] === "cubic-bezier") return km(e);
	}
	return typeof e == "function" ? e : null;
};
//#endregion
//#region ../../node_modules/recharts/es6/animation/AnimationManager.js
function Mm(e) {
	var t, n = () => null, r = !1, i = null, a = (o) => {
		if (!r) {
			if (Array.isArray(o)) {
				if (!o.length) return;
				var [s, ...c] = o;
				if (typeof s == "number") {
					i = e.setTimeout(a.bind(null, c), s);
					return;
				}
				a(s), i = e.setTimeout(a.bind(null, c));
				return;
			}
			typeof o == "string" && (t = o, n(t)), typeof o == "object" && (t = o, n(t)), typeof o == "function" && o();
		}
	};
	return {
		stop: () => {
			r = !0;
		},
		start: (e) => {
			r = !1, i &&= (i(), null), a(e);
		},
		subscribe: (e) => (n = e, () => {
			n = () => null;
		}),
		getTimeoutController: () => e
	};
}
//#endregion
//#region ../../node_modules/recharts/es6/animation/timeoutController.js
var Nm = class {
	setTimeout(e) {
		var t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0, n = performance.now(), r = null, i = (a) => {
			a - n >= t ? e(a) : typeof requestAnimationFrame == "function" && (r = requestAnimationFrame(i));
		};
		return r = requestAnimationFrame(i), () => {
			r != null && cancelAnimationFrame(r);
		};
	}
};
//#endregion
//#region ../../node_modules/recharts/es6/animation/createDefaultAnimationManager.js
function Pm() {
	return Mm(new Nm());
}
//#endregion
//#region ../../node_modules/recharts/es6/animation/useAnimationManager.js
var Fm = /* @__PURE__ */ d(Pm);
function Im(e, t) {
	var n = _(Fm);
	return x(() => t ?? n(e), [
		e,
		t,
		n
	]);
}
//#endregion
//#region ../../node_modules/recharts/es6/animation/JavascriptAnimate.js
var Lm = {
	begin: 0,
	duration: 1e3,
	easing: "ease",
	isActive: !0,
	canBegin: !0,
	onAnimationEnd: () => {},
	onAnimationStart: () => {}
}, Rm = { t: 0 }, zm = { t: 1 };
function Bm(e) {
	var t = pa(e, Lm), { isActive: n, canBegin: r, duration: i, easing: a, begin: o, onAnimationEnd: s, onAnimationStart: c, children: l } = t, u = yp(), d = n === "auto" ? !vp.isSsr && !u : n, f = Im(t.animationId, t.animationManager), [p, m] = C(d ? Rm : zm), h = S(null);
	return v(() => {
		d || m(zm);
	}, [d]), v(() => {
		if (!d || !r) return Hi;
		var e = xm(Rm, zm, jm(a), i, m, f.getTimeoutController());
		return f.start([
			c,
			o,
			() => {
				h.current = e();
			},
			i,
			s
		]), () => {
			f.stop(), h.current && h.current(), s();
		};
	}, [
		d,
		r,
		i,
		a,
		o,
		c,
		s,
		f
	]), l(p.t);
}
//#endregion
//#region ../../node_modules/recharts/es6/util/useAnimationId.js
function Vm(e) {
	var t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "animation-", n = S(Ii(t)), r = S(e);
	return r.current !== e && (n.current = Ii(t), r.current = e), n.current;
}
//#endregion
//#region ../../node_modules/recharts/es6/shape/Rectangle.js
var Hm = ["radius"], Um = ["radius"], Wm, Gm, Km, qm, Jm, Ym, Xm, Zm, Qm, $m;
function eh(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function th(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? eh(Object(n), !0).forEach(function(t) {
			nh(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : eh(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function nh(e, t, n) {
	return (t = rh(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function rh(e) {
	var t = ih(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function ih(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
function ah() {
	return ah = Object.assign ? Object.assign.bind() : function(e) {
		for (var t = 1; t < arguments.length; t++) {
			var n = arguments[t];
			for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
		}
		return e;
	}, ah.apply(null, arguments);
}
function oh(e, t) {
	if (e == null) return {};
	var n, r, i = sh(e, t);
	if (Object.getOwnPropertySymbols) {
		var a = Object.getOwnPropertySymbols(e);
		for (r = 0; r < a.length; r++) n = a[r], t.indexOf(n) === -1 && {}.propertyIsEnumerable.call(e, n) && (i[n] = e[n]);
	}
	return i;
}
function sh(e, t) {
	if (e == null) return {};
	var n = {};
	for (var r in e) if ({}.hasOwnProperty.call(e, r)) {
		if (t.indexOf(r) !== -1) continue;
		n[r] = e[r];
	}
	return n;
}
function ch(e, t) {
	return t ||= e.slice(0), Object.freeze(Object.defineProperties(e, { raw: { value: Object.freeze(t) } }));
}
var lh = (e, t, n, r, i) => {
	var a = Oi(n), o = Oi(r), s = Math.min(Math.abs(a) / 2, Math.abs(o) / 2), c = o >= 0 ? 1 : -1, l = a >= 0 ? 1 : -1, u = +(o >= 0 && a >= 0 || o < 0 && a < 0), d;
	if (s > 0 && Array.isArray(i)) {
		for (var f = [
			0,
			0,
			0,
			0
		], p = 0, m = 4; p < m; p++) {
			var h = i[p] ?? 0;
			f[p] = h > s ? s : h;
		}
		d = ki(Wm ||= ch([
			"M",
			",",
			""
		]), e, t + c * f[0]), f[0] > 0 && (d += ki(Gm ||= ch([
			"A ",
			",",
			",0,0,",
			",",
			",",
			""
		]), f[0], f[0], u, e + l * f[0], t)), d += ki(Km ||= ch([
			"L ",
			",",
			""
		]), e + n - l * f[1], t), f[1] > 0 && (d += ki(qm ||= ch([
			"A ",
			",",
			",0,0,",
			",\n        ",
			",",
			""
		]), f[1], f[1], u, e + n, t + c * f[1])), d += ki(Jm ||= ch([
			"L ",
			",",
			""
		]), e + n, t + r - c * f[2]), f[2] > 0 && (d += ki(Ym ||= ch([
			"A ",
			",",
			",0,0,",
			",\n        ",
			",",
			""
		]), f[2], f[2], u, e + n - l * f[2], t + r)), d += ki(Xm ||= ch([
			"L ",
			",",
			""
		]), e + l * f[3], t + r), f[3] > 0 && (d += ki(Zm ||= ch([
			"A ",
			",",
			",0,0,",
			",\n        ",
			",",
			""
		]), f[3], f[3], u, e, t + r - c * f[3])), d += "Z";
	} else if (s > 0 && i === +i && i > 0) {
		var g = Math.min(s, i);
		d = ki(Qm ||= ch(/* @__PURE__ */ "M .,.\n            A .,.,0,0,.,.,.\n            L .,.\n            A .,.,0,0,.,.,.\n            L .,.\n            A .,.,0,0,.,.,.\n            L .,.\n            A .,.,0,0,.,.,. Z".split(".")), e, t + c * g, g, g, u, e + l * g, t, e + n - l * g, t, g, g, u, e + n, t + c * g, e + n, t + r - c * g, g, g, u, e + n - l * g, t + r, e + l * g, t + r, g, g, u, e, t + r - c * g);
	} else d = ki($m ||= ch([
		"M ",
		",",
		" h ",
		" v ",
		" h ",
		" Z"
	]), e, t, n, r, -n);
	return d;
}, uh = {
	x: 0,
	y: 0,
	width: 0,
	height: 0,
	radius: 0,
	isAnimationActive: !1,
	isUpdateAnimationActive: !1,
	animationBegin: 0,
	animationDuration: 1500,
	animationEasing: "ease"
}, dh = (e) => {
	var t = pa(e, uh), n = S(null), [r, i] = C(-1);
	v(() => {
		if (n.current && n.current.getTotalLength) try {
			var e = n.current.getTotalLength();
			e && i(e);
		} catch {}
	}, []);
	var { x: o, y: s, width: c, height: l, radius: u, className: d } = t, { animationEasing: f, animationDuration: p, animationBegin: m, isAnimationActive: h, isUpdateAnimationActive: g } = t, _ = S(c), y = S(l), b = S(o), w = S(s), T = Vm(x(() => ({
		x: o,
		y: s,
		width: c,
		height: l,
		radius: u
	}), [
		o,
		s,
		c,
		l,
		u
	]), "rectangle-");
	if (o !== +o || s !== +s || c !== +c || l !== +l || c === 0 || l === 0) return null;
	var E = P("recharts-rectangle", d);
	if (!g) {
		var D = Rn(t), { radius: O } = D, k = oh(D, Hm);
		return /* @__PURE__ */ a.createElement("path", ah({}, k, {
			x: Oi(o),
			y: Oi(s),
			width: Oi(c),
			height: Oi(l),
			radius: typeof u == "number" ? u : void 0,
			className: E,
			d: lh(o, s, c, l, u)
		}));
	}
	var ee = _.current, A = y.current, j = b.current, M = w.current, te = `0px ${r === -1 ? 1 : r}px`, ne = `${r}px ${r}px`, N = cm(["strokeDasharray"], p, typeof f == "string" ? f : uh.animationEasing);
	return /* @__PURE__ */ a.createElement(Bm, {
		animationId: T,
		key: T,
		canBegin: r > 0,
		duration: p,
		easing: f,
		isActive: g,
		begin: m
	}, (e) => {
		var r = H(ee, c, e), i = H(A, l, e), d = H(j, o, e), f = H(M, s, e);
		n.current && (_.current = r, y.current = i, b.current = d, w.current = f);
		var p = h ? e > 0 ? {
			transition: N,
			strokeDasharray: ne
		} : { strokeDasharray: te } : { strokeDasharray: ne }, m = Rn(t), { radius: g } = m, v = oh(m, Um);
		return /* @__PURE__ */ a.createElement("path", ah({}, v, {
			radius: typeof u == "number" ? u : void 0,
			className: E,
			d: lh(d, f, r, i, u),
			ref: n,
			style: th(th({}, p), t.style)
		}));
	});
};
//#endregion
//#region ../../node_modules/recharts/es6/util/PolarUtils.js
function fh(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function ph(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? fh(Object(n), !0).forEach(function(t) {
			mh(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : fh(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function mh(e, t, n) {
	return (t = hh(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function hh(e) {
	var t = gh(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function gh(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
var _h = Math.PI / 180, vh = (e) => e * 180 / Math.PI, yh = (e, t, n, r) => ({
	x: e + Math.cos(-_h * r) * n,
	y: t + Math.sin(-_h * r) * n
}), bh = function(e, t) {
	var n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {
		top: 0,
		right: 0,
		bottom: 0,
		left: 0,
		width: 0,
		height: 0,
		brushBottom: 0
	};
	return Math.min(Math.abs(e - (n.left || 0) - (n.right || 0)), Math.abs(t - (n.top || 0) - (n.bottom || 0))) / 2;
}, xh = (e, t) => {
	var { x: n, y: r } = e, { x: i, y: a } = t;
	return Math.sqrt((n - i) ** 2 + (r - a) ** 2);
}, Sh = (e, t) => {
	var { x: n, y: r } = e, { cx: i, cy: a } = t, o = xh({
		x: n,
		y: r
	}, {
		x: i,
		y: a
	});
	if (o <= 0) return {
		radius: o,
		angle: 0
	};
	var s = (n - i) / o, c = Math.acos(s);
	return r > a && (c = 2 * Math.PI - c), {
		radius: o,
		angle: vh(c),
		angleInRadian: c
	};
}, Ch = (e) => {
	var { startAngle: t, endAngle: n } = e, r = Math.floor(t / 360), i = Math.floor(n / 360), a = Math.min(r, i);
	return {
		startAngle: t - a * 360,
		endAngle: n - a * 360
	};
}, wh = (e, t) => {
	var { startAngle: n, endAngle: r } = t, i = Math.floor(n / 360), a = Math.floor(r / 360);
	return e + Math.min(i, a) * 360;
}, Th = (e, t) => {
	var { relativeX: n, relativeY: r } = e, { radius: i, angle: a } = Sh({
		x: n,
		y: r
	}, t), { innerRadius: o, outerRadius: s } = t;
	if (i < o || i > s || i === 0) return null;
	var { startAngle: c, endAngle: l } = Ch(t), u = a, d;
	if (c <= l) {
		for (; u > l;) u -= 360;
		for (; u < c;) u += 360;
		d = u >= c && u <= l;
	} else {
		for (; u > c;) u -= 360;
		for (; u < l;) u += 360;
		d = u >= l && u <= c;
	}
	return d ? ph(ph({}, t), {}, {
		radius: i,
		angle: wh(u, t)
	}) : null;
};
//#endregion
//#region ../../node_modules/recharts/es6/util/cursor/getRadialCursorPoints.js
function Eh(e) {
	var { cx: t, cy: n, radius: r, startAngle: i, endAngle: a } = e;
	return {
		points: [yh(t, n, r, i), yh(t, n, r, a)],
		cx: t,
		cy: n,
		radius: r,
		startAngle: i,
		endAngle: a
	};
}
//#endregion
//#region ../../node_modules/recharts/es6/shape/Sector.js
var Dh, Oh, kh, Ah, jh, Mh, Nh;
function Ph() {
	return Ph = Object.assign ? Object.assign.bind() : function(e) {
		for (var t = 1; t < arguments.length; t++) {
			var n = arguments[t];
			for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
		}
		return e;
	}, Ph.apply(null, arguments);
}
function Fh(e, t) {
	return t ||= e.slice(0), Object.freeze(Object.defineProperties(e, { raw: { value: Object.freeze(t) } }));
}
var Ih = (e, t) => ji(t - e) * Math.min(Math.abs(t - e), 359.999), Lh = (e) => {
	var { cx: t, cy: n, radius: r, angle: i, sign: a, isExternal: o, cornerRadius: s, cornerIsExternal: c } = e, l = s * (o ? 1 : -1) + r, u = Math.asin(s / l) / _h, d = c ? i : i + a * u, f = yh(t, n, l, d), p = yh(t, n, r, d), m = c ? i - a * u : i;
	return {
		center: f,
		circleTangency: p,
		lineTangency: yh(t, n, l * Math.cos(u * _h), m),
		theta: u
	};
}, Rh = (e) => {
	var { cx: t, cy: n, innerRadius: r, outerRadius: i, startAngle: a, endAngle: o } = e, s = Ih(a, o), c = a + s, l = yh(t, n, i, a), u = yh(t, n, i, c), d = ki(Dh ||= Fh([
		"M ",
		",",
		"\n    A ",
		",",
		",0,\n    ",
		",",
		",\n    ",
		",",
		"\n  "
	]), l.x, l.y, i, i, +(Math.abs(s) > 180), +(a > c), u.x, u.y);
	if (r > 0) {
		var f = yh(t, n, r, a), p = yh(t, n, r, c);
		d += ki(Oh ||= Fh([
			"L ",
			",",
			"\n            A ",
			",",
			",0,\n            ",
			",",
			",\n            ",
			",",
			" Z"
		]), p.x, p.y, r, r, +(Math.abs(s) > 180), +(a <= c), f.x, f.y);
	} else d += ki(kh ||= Fh([
		"L ",
		",",
		" Z"
	]), t, n);
	return d;
}, zh = (e) => {
	var { cx: t, cy: n, innerRadius: r, outerRadius: i, cornerRadius: a, forceCornerRadius: o, cornerIsExternal: s, startAngle: c, endAngle: l } = e, u = ji(l - c), { circleTangency: d, lineTangency: f, theta: p } = Lh({
		cx: t,
		cy: n,
		radius: i,
		angle: c,
		sign: u,
		cornerRadius: a,
		cornerIsExternal: s
	}), { circleTangency: m, lineTangency: h, theta: g } = Lh({
		cx: t,
		cy: n,
		radius: i,
		angle: l,
		sign: -u,
		cornerRadius: a,
		cornerIsExternal: s
	}), _ = s ? Math.abs(c - l) : Math.abs(c - l) - p - g;
	if (_ < 0) return o ? ki(Ah ||= Fh([
		"M ",
		",",
		"\n        a",
		",",
		",0,0,1,",
		",0\n        a",
		",",
		",0,0,1,",
		",0\n      "
	]), f.x, f.y, a, a, a * 2, a, a, -a * 2) : Rh({
		cx: t,
		cy: n,
		innerRadius: r,
		outerRadius: i,
		startAngle: c,
		endAngle: l
	});
	var v = ki(jh ||= Fh([
		"M ",
		",",
		"\n    A",
		",",
		",0,0,",
		",",
		",",
		"\n    A",
		",",
		",0,",
		",",
		",",
		",",
		"\n    A",
		",",
		",0,0,",
		",",
		",",
		"\n  "
	]), f.x, f.y, a, a, +(u < 0), d.x, d.y, i, i, +(_ > 180), +(u < 0), m.x, m.y, a, a, +(u < 0), h.x, h.y);
	if (r > 0) {
		var { circleTangency: y, lineTangency: b, theta: x } = Lh({
			cx: t,
			cy: n,
			radius: r,
			angle: c,
			sign: u,
			isExternal: !0,
			cornerRadius: a,
			cornerIsExternal: s
		}), { circleTangency: S, lineTangency: C, theta: w } = Lh({
			cx: t,
			cy: n,
			radius: r,
			angle: l,
			sign: -u,
			isExternal: !0,
			cornerRadius: a,
			cornerIsExternal: s
		}), T = s ? Math.abs(c - l) : Math.abs(c - l) - x - w;
		if (T < 0 && a === 0) return `${v}L${t},${n}Z`;
		v += ki(Mh ||= Fh([
			"L",
			",",
			"\n      A",
			",",
			",0,0,",
			",",
			",",
			"\n      A",
			",",
			",0,",
			",",
			",",
			",",
			"\n      A",
			",",
			",0,0,",
			",",
			",",
			"Z"
		]), C.x, C.y, a, a, +(u < 0), S.x, S.y, r, r, +(T > 180), +(u > 0), y.x, y.y, a, a, +(u < 0), b.x, b.y);
	} else v += ki(Nh ||= Fh([
		"L",
		",",
		"Z"
	]), t, n);
	return v;
}, Bh = {
	cx: 0,
	cy: 0,
	innerRadius: 0,
	outerRadius: 0,
	startAngle: 0,
	endAngle: 0,
	cornerRadius: 0,
	forceCornerRadius: !1,
	cornerIsExternal: !1
}, Vh = (e) => {
	var t = pa(e, Bh), { cx: n, cy: r, innerRadius: i, outerRadius: o, cornerRadius: s, forceCornerRadius: c, cornerIsExternal: l, startAngle: u, endAngle: d, className: f } = t;
	if (o < i || u === d) return null;
	var p = P("recharts-sector", f), m = o - i, h = Li(s, m, 0, !0), g = h > 0 && Math.abs(u - d) < 360 ? zh({
		cx: n,
		cy: r,
		innerRadius: i,
		outerRadius: o,
		cornerRadius: Math.min(h, m / 2),
		forceCornerRadius: c,
		cornerIsExternal: l,
		startAngle: u,
		endAngle: d
	}) : Rh({
		cx: n,
		cy: r,
		innerRadius: i,
		outerRadius: o,
		startAngle: u,
		endAngle: d
	});
	return /* @__PURE__ */ a.createElement("path", Ph({}, Rn(t), {
		className: p,
		d: g
	}));
};
//#endregion
//#region ../../node_modules/recharts/es6/util/cursor/getCursorPoints.js
function Hh(e, t, n) {
	if (e === "horizontal") return [{
		x: t.x,
		y: n.top
	}, {
		x: t.x,
		y: n.top + n.height
	}];
	if (e === "vertical") return [{
		x: n.left,
		y: t.y
	}, {
		x: n.left + n.width,
		y: t.y
	}];
	if (ia(t)) {
		if (e === "centric") {
			var { cx: r, cy: i, innerRadius: a, outerRadius: o, angle: s } = t, c = yh(r, i, a, s), l = yh(r, i, o, s);
			return [{
				x: c.x,
				y: c.y
			}, {
				x: l.x,
				y: l.y
			}];
		}
		return Eh(t);
	}
}
//#endregion
//#region ../../node_modules/es-toolkit/dist/compat/util/toNumber.js
var Uh = /* @__PURE__ */ M(((e) => {
	Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
	var t = So();
	function n(e) {
		return t.isSymbol(e) ? NaN : Number(e);
	}
	e.toNumber = n;
})), Wh = /* @__PURE__ */ M(((e) => {
	Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
	var t = Uh();
	function n(e) {
		return e ? (e = t.toNumber(e), e === Infinity || e === -Infinity ? (e < 0 ? -1 : 1) * Number.MAX_VALUE : e === e ? e : 0) : e === 0 ? e : 0;
	}
	e.toFinite = n;
})), Gh = /* @__PURE__ */ M(((e) => {
	Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
	var t = Eo(), n = Wh();
	function r(e, r, i) {
		i && typeof i != "number" && t.isIterateeCall(e, r, i) && (r = i = void 0), e = n.toFinite(e), r === void 0 ? (r = e, e = 0) : r = n.toFinite(r), i = i === void 0 ? e < r ? 1 : -1 : n.toFinite(i);
		let a = Math.max(Math.ceil((r - e) / (i || 1)), 0), o = Array(a);
		for (let t = 0; t < a; t++) o[t] = e, e += i;
		return o;
	}
	e.range = r;
})), Kh = /* @__PURE__ */ M(((e, t) => {
	t.exports = Gh().range;
})), qh = (e) => e.chartData, Jh = G([qh], (e) => {
	var t = e.chartData == null ? 0 : e.chartData.length - 1;
	return {
		chartData: e.chartData,
		computedData: e.computedData,
		dataEndIndex: t,
		dataStartIndex: 0
	};
}), Yh = (e, t, n, r) => r ? Jh(e) : qh(e), Xh = (e, t, n) => n ? Jh(e) : qh(e), Zh = G([Yh], (e) => {
	var { chartData: t, dataStartIndex: n, dataEndIndex: r } = e;
	return t == null ? [] : t.slice(n, r + 1);
});
G([Jh], (e) => {
	var { chartData: t, dataStartIndex: n, dataEndIndex: r } = e;
	return t == null ? [] : t.slice(n, r + 1);
});
var Qh = G([qh], (e) => {
	var { chartData: t, dataStartIndex: n, dataEndIndex: r } = e;
	return t == null ? [] : t.slice(n, r + 1);
});
//#endregion
//#region ../../node_modules/recharts/es6/util/isDomainSpecifiedByUser.js
function $h(e) {
	if (Array.isArray(e) && e.length === 2) {
		var [t, n] = e;
		if (J(t) && J(n)) return !0;
	}
	return !1;
}
function eg(e, t, n) {
	return n ? e : [Math.min(e[0], t[0]), Math.max(e[1], t[1])];
}
function tg(e, t) {
	if (t && typeof e != "function" && Array.isArray(e) && e.length === 2) {
		var [n, r] = e, i, a;
		if (J(n)) i = n;
		else if (typeof n == "function") return;
		if (J(r)) a = r;
		else if (typeof r == "function") return;
		var o = [i, a];
		if ($h(o)) return o;
	}
}
function ng(e, t, n) {
	if (!(!n && t == null)) {
		if (typeof e == "function" && t != null) try {
			var r = e(t, n);
			if ($h(r)) return eg(r, t, n);
		} catch {}
		if (Array.isArray(e) && e.length === 2) {
			var [i, a] = e, o, s;
			if (i === "auto") t != null && (o = Math.min(...t));
			else if (V(i)) o = i;
			else if (typeof i == "function") try {
				t != null && (o = i(t?.[0]));
			} catch {}
			else if (typeof i == "string" && _u.test(i)) {
				var c = _u.exec(i);
				if (c == null || c[1] == null || t == null) o = void 0;
				else {
					var l = +c[1];
					o = t[0] - l;
				}
			} else o = t?.[0];
			if (a === "auto") t != null && (s = Math.max(...t));
			else if (V(a)) s = a;
			else if (typeof a == "function") try {
				t != null && (s = a(t?.[1]));
			} catch {}
			else if (typeof a == "string" && vu.test(a)) {
				var u = vu.exec(a);
				if (u == null || u[1] == null || t == null) s = void 0;
				else {
					var d = +u[1];
					s = t[1] + d;
				}
			} else s = t?.[1];
			var f = [o, s];
			if ($h(f)) return t == null ? f : eg(f, t, n);
		}
	}
}
//#endregion
//#region ../../node_modules/recharts/es6/util/scale/util/arithmetic.js
var Q = /* @__PURE__ */ N((/* @__PURE__ */ M(((e, t) => {
	(function(e) {
		var n = 1e9, r = {
			precision: 20,
			rounding: 4,
			toExpNeg: -7,
			toExpPos: 21,
			LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
		}, i = !0, a = "[DecimalError] ", o = a + "Invalid argument: ", s = a + "Exponent out of range: ", c = Math.floor, l = Math.pow, u = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i, d, f = 1e7, p = 7, m = 9007199254740991, h = c(m / p), g = {};
		g.absoluteValue = g.abs = function() {
			var e = new this.constructor(this);
			return e.s &&= 1, e;
		}, g.comparedTo = g.cmp = function(e) {
			var t, n, r, i, a = this;
			if (e = new a.constructor(e), a.s !== e.s) return a.s || -e.s;
			if (a.e !== e.e) return a.e > e.e ^ a.s < 0 ? 1 : -1;
			for (r = a.d.length, i = e.d.length, t = 0, n = r < i ? r : i; t < n; ++t) if (a.d[t] !== e.d[t]) return a.d[t] > e.d[t] ^ a.s < 0 ? 1 : -1;
			return r === i ? 0 : r > i ^ a.s < 0 ? 1 : -1;
		}, g.decimalPlaces = g.dp = function() {
			var e = this, t = e.d.length - 1, n = (t - e.e) * p;
			if (t = e.d[t], t) for (; t % 10 == 0; t /= 10) n--;
			return n < 0 ? 0 : n;
		}, g.dividedBy = g.div = function(e) {
			return b(this, new this.constructor(e));
		}, g.dividedToIntegerBy = g.idiv = function(e) {
			var t = this, n = t.constructor;
			return D(b(t, new n(e), 0, 1), n.precision);
		}, g.equals = g.eq = function(e) {
			return !this.cmp(e);
		}, g.exponent = function() {
			return S(this);
		}, g.greaterThan = g.gt = function(e) {
			return this.cmp(e) > 0;
		}, g.greaterThanOrEqualTo = g.gte = function(e) {
			return this.cmp(e) >= 0;
		}, g.isInteger = g.isint = function() {
			return this.e > this.d.length - 2;
		}, g.isNegative = g.isneg = function() {
			return this.s < 0;
		}, g.isPositive = g.ispos = function() {
			return this.s > 0;
		}, g.isZero = function() {
			return this.s === 0;
		}, g.lessThan = g.lt = function(e) {
			return this.cmp(e) < 0;
		}, g.lessThanOrEqualTo = g.lte = function(e) {
			return this.cmp(e) < 1;
		}, g.logarithm = g.log = function(e) {
			var t, n = this, r = n.constructor, o = r.precision, s = o + 5;
			if (e === void 0) e = new r(10);
			else if (e = new r(e), e.s < 1 || e.eq(d)) throw Error(a + "NaN");
			if (n.s < 1) throw Error(a + (n.s ? "NaN" : "-Infinity"));
			return n.eq(d) ? new r(0) : (i = !1, t = b(T(n, s), T(e, s), s), i = !0, D(t, o));
		}, g.minus = g.sub = function(e) {
			var t = this;
			return e = new t.constructor(e), t.s == e.s ? O(t, e) : _(t, (e.s = -e.s, e));
		}, g.modulo = g.mod = function(e) {
			var t, n = this, r = n.constructor, o = r.precision;
			if (e = new r(e), !e.s) throw Error(a + "NaN");
			return n.s ? (i = !1, t = b(n, e, 0, 1).times(e), i = !0, n.minus(t)) : D(new r(n), o);
		}, g.naturalExponential = g.exp = function() {
			return x(this);
		}, g.naturalLogarithm = g.ln = function() {
			return T(this);
		}, g.negated = g.neg = function() {
			var e = new this.constructor(this);
			return e.s = -e.s || 0, e;
		}, g.plus = g.add = function(e) {
			var t = this;
			return e = new t.constructor(e), t.s == e.s ? _(t, e) : O(t, (e.s = -e.s, e));
		}, g.precision = g.sd = function(e) {
			var t, n, r, i = this;
			if (e !== void 0 && e !== !!e && e !== 1 && e !== 0) throw Error(o + e);
			if (t = S(i) + 1, r = i.d.length - 1, n = r * p + 1, r = i.d[r], r) {
				for (; r % 10 == 0; r /= 10) n--;
				for (r = i.d[0]; r >= 10; r /= 10) n++;
			}
			return e && t > n ? t : n;
		}, g.squareRoot = g.sqrt = function() {
			var e, t, n, r, o, s, l, u = this, d = u.constructor;
			if (u.s < 1) {
				if (!u.s) return new d(0);
				throw Error(a + "NaN");
			}
			for (e = S(u), i = !1, o = Math.sqrt(+u), o == 0 || o == Infinity ? (t = y(u.d), (t.length + e) % 2 == 0 && (t += "0"), o = Math.sqrt(t), e = c((e + 1) / 2) - (e < 0 || e % 2), o == Infinity ? t = "5e" + e : (t = o.toExponential(), t = t.slice(0, t.indexOf("e") + 1) + e), r = new d(t)) : r = new d(o.toString()), n = d.precision, o = l = n + 3;;) if (s = r, r = s.plus(b(u, s, l + 2)).times(.5), y(s.d).slice(0, l) === (t = y(r.d)).slice(0, l)) {
				if (t = t.slice(l - 3, l + 1), o == l && t == "4999") {
					if (D(s, n + 1, 0), s.times(s).eq(u)) {
						r = s;
						break;
					}
				} else if (t != "9999") break;
				l += 4;
			}
			return i = !0, D(r, n);
		}, g.times = g.mul = function(e) {
			var t, n, r, a, o, s, c, l, u, d = this, p = d.constructor, m = d.d, h = (e = new p(e)).d;
			if (!d.s || !e.s) return new p(0);
			for (e.s *= d.s, n = d.e + e.e, l = m.length, u = h.length, l < u && (o = m, m = h, h = o, s = l, l = u, u = s), o = [], s = l + u, r = s; r--;) o.push(0);
			for (r = u; --r >= 0;) {
				for (t = 0, a = l + r; a > r;) c = o[a] + h[r] * m[a - r - 1] + t, o[a--] = c % f | 0, t = c / f | 0;
				o[a] = (o[a] + t) % f | 0;
			}
			for (; !o[--s];) o.pop();
			return t ? ++n : o.shift(), e.d = o, e.e = n, i ? D(e, p.precision) : e;
		}, g.toDecimalPlaces = g.todp = function(e, t) {
			var r = this, i = r.constructor;
			return r = new i(r), e === void 0 ? r : (v(e, 0, n), t === void 0 ? t = i.rounding : v(t, 0, 8), D(r, e + S(r) + 1, t));
		}, g.toExponential = function(e, t) {
			var r, i = this, a = i.constructor;
			return e === void 0 ? r = k(i, !0) : (v(e, 0, n), t === void 0 ? t = a.rounding : v(t, 0, 8), i = D(new a(i), e + 1, t), r = k(i, !0, e + 1)), r;
		}, g.toFixed = function(e, t) {
			var r, i, a = this, o = a.constructor;
			return e === void 0 ? k(a) : (v(e, 0, n), t === void 0 ? t = o.rounding : v(t, 0, 8), i = D(new o(a), e + S(a) + 1, t), r = k(i.abs(), !1, e + S(i) + 1), a.isneg() && !a.isZero() ? "-" + r : r);
		}, g.toInteger = g.toint = function() {
			var e = this, t = e.constructor;
			return D(new t(e), S(e) + 1, t.rounding);
		}, g.toNumber = function() {
			return +this;
		}, g.toPower = g.pow = function(e) {
			var t, n, r, o, s, l, u = this, f = u.constructor, h = 12, g = +(e = new f(e));
			if (!e.s) return new f(d);
			if (u = new f(u), !u.s) {
				if (e.s < 1) throw Error(a + "Infinity");
				return u;
			}
			if (u.eq(d)) return u;
			if (r = f.precision, e.eq(d)) return D(u, r);
			if (t = e.e, n = e.d.length - 1, l = t >= n, s = u.s, !l) {
				if (s < 0) throw Error(a + "NaN");
			} else if ((n = g < 0 ? -g : g) <= m) {
				for (o = new f(d), t = Math.ceil(r / p + 4), i = !1; n % 2 && (o = o.times(u), ee(o.d, t)), n = c(n / 2), n !== 0;) u = u.times(u), ee(u.d, t);
				return i = !0, e.s < 0 ? new f(d).div(o) : D(o, r);
			}
			return s = s < 0 && e.d[Math.max(t, n)] & 1 ? -1 : 1, u.s = 1, i = !1, o = e.times(T(u, r + h)), i = !0, o = x(o), o.s = s, o;
		}, g.toPrecision = function(e, t) {
			var r, i, a = this, o = a.constructor;
			return e === void 0 ? (r = S(a), i = k(a, r <= o.toExpNeg || r >= o.toExpPos)) : (v(e, 1, n), t === void 0 ? t = o.rounding : v(t, 0, 8), a = D(new o(a), e, t), r = S(a), i = k(a, e <= r || r <= o.toExpNeg, e)), i;
		}, g.toSignificantDigits = g.tosd = function(e, t) {
			var r = this, i = r.constructor;
			return e === void 0 ? (e = i.precision, t = i.rounding) : (v(e, 1, n), t === void 0 ? t = i.rounding : v(t, 0, 8)), D(new i(r), e, t);
		}, g.toString = g.valueOf = g.val = g.toJSON = function() {
			var e = this, t = S(e), n = e.constructor;
			return k(e, t <= n.toExpNeg || t >= n.toExpPos);
		};
		function _(e, t) {
			var n, r, a, o, s, c, l, u, d = e.constructor, m = d.precision;
			if (!e.s || !t.s) return t.s || (t = new d(e)), i ? D(t, m) : t;
			if (l = e.d, u = t.d, s = e.e, a = t.e, l = l.slice(), o = s - a, o) {
				for (o < 0 ? (r = l, o = -o, c = u.length) : (r = u, a = s, c = l.length), s = Math.ceil(m / p), c = s > c ? s + 1 : c + 1, o > c && (o = c, r.length = 1), r.reverse(); o--;) r.push(0);
				r.reverse();
			}
			for (c = l.length, o = u.length, c - o < 0 && (o = c, r = u, u = l, l = r), n = 0; o;) n = (l[--o] = l[o] + u[o] + n) / f | 0, l[o] %= f;
			for (n && (l.unshift(n), ++a), c = l.length; l[--c] == 0;) l.pop();
			return t.d = l, t.e = a, i ? D(t, m) : t;
		}
		function v(e, t, n) {
			if (e !== ~~e || e < t || e > n) throw Error(o + e);
		}
		function y(e) {
			var t, n, r, i = e.length - 1, a = "", o = e[0];
			if (i > 0) {
				for (a += o, t = 1; t < i; t++) r = e[t] + "", n = p - r.length, n && (a += w(n)), a += r;
				o = e[t], r = o + "", n = p - r.length, n && (a += w(n));
			} else if (o === 0) return "0";
			for (; o % 10 == 0;) o /= 10;
			return a + o;
		}
		var b = (function() {
			function e(e, t) {
				var n, r = 0, i = e.length;
				for (e = e.slice(); i--;) n = e[i] * t + r, e[i] = n % f | 0, r = n / f | 0;
				return r && e.unshift(r), e;
			}
			function t(e, t, n, r) {
				var i, a;
				if (n != r) a = n > r ? 1 : -1;
				else for (i = a = 0; i < n; i++) if (e[i] != t[i]) {
					a = e[i] > t[i] ? 1 : -1;
					break;
				}
				return a;
			}
			function n(e, t, n) {
				for (var r = 0; n--;) e[n] -= r, r = +(e[n] < t[n]), e[n] = r * f + e[n] - t[n];
				for (; !e[0] && e.length > 1;) e.shift();
			}
			return function(r, i, o, s) {
				var c, l, u, d, m, h, g, _, v, y, b, x, C, w, T, E, O, k, ee = r.constructor, A = r.s == i.s ? 1 : -1, j = r.d, M = i.d;
				if (!r.s) return new ee(r);
				if (!i.s) throw Error(a + "Division by zero");
				for (l = r.e - i.e, O = M.length, T = j.length, g = new ee(A), _ = g.d = [], u = 0; M[u] == (j[u] || 0);) ++u;
				if (M[u] > (j[u] || 0) && --l, x = o == null ? o = ee.precision : s ? o + (S(r) - S(i)) + 1 : o, x < 0) return new ee(0);
				if (x = x / p + 2 | 0, u = 0, O == 1) for (d = 0, M = M[0], x++; (u < T || d) && x--; u++) C = d * f + (j[u] || 0), _[u] = C / M | 0, d = C % M | 0;
				else {
					for (d = f / (M[0] + 1) | 0, d > 1 && (M = e(M, d), j = e(j, d), O = M.length, T = j.length), w = O, v = j.slice(0, O), y = v.length; y < O;) v[y++] = 0;
					k = M.slice(), k.unshift(0), E = M[0], M[1] >= f / 2 && ++E;
					do
						d = 0, c = t(M, v, O, y), c < 0 ? (b = v[0], O != y && (b = b * f + (v[1] || 0)), d = b / E | 0, d > 1 ? (d >= f && (d = f - 1), m = e(M, d), h = m.length, y = v.length, c = t(m, v, h, y), c == 1 && (d--, n(m, O < h ? k : M, h))) : (d == 0 && (c = d = 1), m = M.slice()), h = m.length, h < y && m.unshift(0), n(v, m, y), c == -1 && (y = v.length, c = t(M, v, O, y), c < 1 && (d++, n(v, O < y ? k : M, y))), y = v.length) : c === 0 && (d++, v = [0]), _[u++] = d, c && v[0] ? v[y++] = j[w] || 0 : (v = [j[w]], y = 1);
					while ((w++ < T || v[0] !== void 0) && x--);
				}
				return _[0] || _.shift(), g.e = l, D(g, s ? o + S(g) + 1 : o);
			};
		})();
		function x(e, t) {
			var n, r, a, o, c, u, f = 0, p = 0, m = e.constructor, h = m.precision;
			if (S(e) > 16) throw Error(s + S(e));
			if (!e.s) return new m(d);
			for (t == null ? (i = !1, u = h) : u = t, c = new m(.03125); e.abs().gte(.1);) e = e.times(c), p += 5;
			for (r = Math.log(l(2, p)) / Math.LN10 * 2 + 5 | 0, u += r, n = a = o = new m(d), m.precision = u;;) {
				if (a = D(a.times(e), u), n = n.times(++f), c = o.plus(b(a, n, u)), y(c.d).slice(0, u) === y(o.d).slice(0, u)) {
					for (; p--;) o = D(o.times(o), u);
					return m.precision = h, t == null ? (i = !0, D(o, h)) : o;
				}
				o = c;
			}
		}
		function S(e) {
			for (var t = e.e * p, n = e.d[0]; n >= 10; n /= 10) t++;
			return t;
		}
		function C(e, t, n) {
			if (t > e.LN10.sd()) throw i = !0, n && (e.precision = n), Error(a + "LN10 precision limit exceeded");
			return D(new e(e.LN10), t);
		}
		function w(e) {
			for (var t = ""; e--;) t += "0";
			return t;
		}
		function T(e, t) {
			var n, r, o, s, c, l, u, f, p, m = 1, h = 10, g = e, _ = g.d, v = g.constructor, x = v.precision;
			if (g.s < 1) throw Error(a + (g.s ? "NaN" : "-Infinity"));
			if (g.eq(d)) return new v(0);
			if (t == null ? (i = !1, f = x) : f = t, g.eq(10)) return t ?? (i = !0), C(v, f);
			if (f += h, v.precision = f, n = y(_), r = n.charAt(0), s = S(g), Math.abs(s) < 0x5543df729c000) {
				for (; r < 7 && r != 1 || r == 1 && n.charAt(1) > 3;) g = g.times(e), n = y(g.d), r = n.charAt(0), m++;
				s = S(g), r > 1 ? (g = new v("0." + n), s++) : g = new v(r + "." + n.slice(1));
			} else return u = C(v, f + 2, x).times(s + ""), g = T(new v(r + "." + n.slice(1)), f - h).plus(u), v.precision = x, t == null ? (i = !0, D(g, x)) : g;
			for (l = c = g = b(g.minus(d), g.plus(d), f), p = D(g.times(g), f), o = 3;;) {
				if (c = D(c.times(p), f), u = l.plus(b(c, new v(o), f)), y(u.d).slice(0, f) === y(l.d).slice(0, f)) return l = l.times(2), s !== 0 && (l = l.plus(C(v, f + 2, x).times(s + ""))), l = b(l, new v(m), f), v.precision = x, t == null ? (i = !0, D(l, x)) : l;
				l = u, o += 2;
			}
		}
		function E(e, t) {
			var n, r, a;
			for ((n = t.indexOf(".")) > -1 && (t = t.replace(".", "")), (r = t.search(/e/i)) > 0 ? (n < 0 && (n = r), n += +t.slice(r + 1), t = t.substring(0, r)) : n < 0 && (n = t.length), r = 0; t.charCodeAt(r) === 48;) ++r;
			for (a = t.length; t.charCodeAt(a - 1) === 48;) --a;
			if (t = t.slice(r, a), t) {
				if (a -= r, n = n - r - 1, e.e = c(n / p), e.d = [], r = (n + 1) % p, n < 0 && (r += p), r < a) {
					for (r && e.d.push(+t.slice(0, r)), a -= p; r < a;) e.d.push(+t.slice(r, r += p));
					t = t.slice(r), r = p - t.length;
				} else r -= a;
				for (; r--;) t += "0";
				if (e.d.push(+t), i && (e.e > h || e.e < -h)) throw Error(s + n);
			} else e.s = 0, e.e = 0, e.d = [0];
			return e;
		}
		function D(e, t, n) {
			var r, a, o, u, d, m, g, _, v = e.d;
			for (u = 1, o = v[0]; o >= 10; o /= 10) u++;
			if (r = t - u, r < 0) r += p, a = t, g = v[_ = 0];
			else {
				if (_ = Math.ceil((r + 1) / p), o = v.length, _ >= o) return e;
				for (g = o = v[_], u = 1; o >= 10; o /= 10) u++;
				r %= p, a = r - p + u;
			}
			if (n !== void 0 && (o = l(10, u - a - 1), d = g / o % 10 | 0, m = t < 0 || v[_ + 1] !== void 0 || g % o, m = n < 4 ? (d || m) && (n == 0 || n == (e.s < 0 ? 3 : 2)) : d > 5 || d == 5 && (n == 4 || m || n == 6 && (r > 0 ? a > 0 ? g / l(10, u - a) : 0 : v[_ - 1]) % 10 & 1 || n == (e.s < 0 ? 8 : 7))), t < 1 || !v[0]) return m ? (o = S(e), v.length = 1, t = t - o - 1, v[0] = l(10, (p - t % p) % p), e.e = c(-t / p) || 0) : (v.length = 1, v[0] = e.e = e.s = 0), e;
			if (r == 0 ? (v.length = _, o = 1, _--) : (v.length = _ + 1, o = l(10, p - r), v[_] = a > 0 ? (g / l(10, u - a) % l(10, a) | 0) * o : 0), m) for (;;) if (_ == 0) {
				(v[0] += o) == f && (v[0] = 1, ++e.e);
				break;
			} else {
				if (v[_] += o, v[_] != f) break;
				v[_--] = 0, o = 1;
			}
			for (r = v.length; v[--r] === 0;) v.pop();
			if (i && (e.e > h || e.e < -h)) throw Error(s + S(e));
			return e;
		}
		function O(e, t) {
			var n, r, a, o, s, c, l, u, d, m, h = e.constructor, g = h.precision;
			if (!e.s || !t.s) return t.s ? t.s = -t.s : t = new h(e), i ? D(t, g) : t;
			if (l = e.d, m = t.d, r = t.e, u = e.e, l = l.slice(), s = u - r, s) {
				for (d = s < 0, d ? (n = l, s = -s, c = m.length) : (n = m, r = u, c = l.length), a = Math.max(Math.ceil(g / p), c) + 2, s > a && (s = a, n.length = 1), n.reverse(), a = s; a--;) n.push(0);
				n.reverse();
			} else {
				for (a = l.length, c = m.length, d = a < c, d && (c = a), a = 0; a < c; a++) if (l[a] != m[a]) {
					d = l[a] < m[a];
					break;
				}
				s = 0;
			}
			for (d && (n = l, l = m, m = n, t.s = -t.s), c = l.length, a = m.length - c; a > 0; --a) l[c++] = 0;
			for (a = m.length; a > s;) {
				if (l[--a] < m[a]) {
					for (o = a; o && l[--o] === 0;) l[o] = f - 1;
					--l[o], l[a] += f;
				}
				l[a] -= m[a];
			}
			for (; l[--c] === 0;) l.pop();
			for (; l[0] === 0; l.shift()) --r;
			return l[0] ? (t.d = l, t.e = r, i ? D(t, g) : t) : new h(0);
		}
		function k(e, t, n) {
			var r, i = S(e), a = y(e.d), o = a.length;
			return t ? (n && (r = n - o) > 0 ? a = a.charAt(0) + "." + a.slice(1) + w(r) : o > 1 && (a = a.charAt(0) + "." + a.slice(1)), a = a + (i < 0 ? "e" : "e+") + i) : i < 0 ? (a = "0." + w(-i - 1) + a, n && (r = n - o) > 0 && (a += w(r))) : i >= o ? (a += w(i + 1 - o), n && (r = n - i - 1) > 0 && (a = a + "." + w(r))) : ((r = i + 1) < o && (a = a.slice(0, r) + "." + a.slice(r)), n && (r = n - o) > 0 && (i + 1 === o && (a += "."), a += w(r))), e.s < 0 ? "-" + a : a;
		}
		function ee(e, t) {
			if (e.length > t) return e.length = t, !0;
		}
		function A(e) {
			var t, n, r;
			function i(e) {
				var t = this;
				if (!(t instanceof i)) return new i(e);
				if (t.constructor = i, e instanceof i) {
					t.s = e.s, t.e = e.e, t.d = (e = e.d) ? e.slice() : e;
					return;
				}
				if (typeof e == "number") {
					if (e * 0 != 0) throw Error(o + e);
					if (e > 0) t.s = 1;
					else if (e < 0) e = -e, t.s = -1;
					else {
						t.s = 0, t.e = 0, t.d = [0];
						return;
					}
					if (e === ~~e && e < 1e7) {
						t.e = 0, t.d = [e];
						return;
					}
					return E(t, e.toString());
				} else if (typeof e != "string") throw Error(o + e);
				if (e.charCodeAt(0) === 45 ? (e = e.slice(1), t.s = -1) : t.s = 1, u.test(e)) E(t, e);
				else throw Error(o + e);
			}
			if (i.prototype = g, i.ROUND_UP = 0, i.ROUND_DOWN = 1, i.ROUND_CEIL = 2, i.ROUND_FLOOR = 3, i.ROUND_HALF_UP = 4, i.ROUND_HALF_DOWN = 5, i.ROUND_HALF_EVEN = 6, i.ROUND_HALF_CEIL = 7, i.ROUND_HALF_FLOOR = 8, i.clone = A, i.config = i.set = j, e === void 0 && (e = {}), e) for (r = [
				"precision",
				"rounding",
				"toExpNeg",
				"toExpPos",
				"LN10"
			], t = 0; t < r.length;) e.hasOwnProperty(n = r[t++]) || (e[n] = this[n]);
			return i.config(e), i;
		}
		function j(e) {
			if (!e || typeof e != "object") throw Error(a + "Object expected");
			var t, r, i, s = [
				"precision",
				1,
				n,
				"rounding",
				0,
				8,
				"toExpNeg",
				-Infinity,
				0,
				"toExpPos",
				0,
				Infinity
			];
			for (t = 0; t < s.length; t += 3) if ((i = e[r = s[t]]) !== void 0) if (c(i) === i && i >= s[t + 1] && i <= s[t + 2]) this[r] = i;
			else throw Error(o + r + ": " + i);
			if ((i = e[r = "LN10"]) !== void 0) if (i == Math.LN10) this[r] = new this(i);
			else throw Error(o + r + ": " + i);
			return this;
		}
		r = A(r), r.default = r.Decimal = r, d = new r(1), typeof define == "function" && define.amd ? define(function() {
			return r;
		}) : t !== void 0 && t.exports ? t.exports = r : (e ||= typeof self < "u" && self && self.self == self ? self : Function("return this")(), e.Decimal = r);
	})(e);
})))());
function rg(e) {
	return e === 0 ? 1 : Math.floor(new Q.default(e).abs().log(10).toNumber()) + 1;
}
function ig(e, t, n) {
	for (var r = new Q.default(e), i = 0, a = []; r.lt(t) && i < 1e5;) a.push(r.toNumber()), r = r.add(n), i++;
	return a;
}
//#endregion
//#region ../../node_modules/recharts/es6/util/scale/getNiceTickValues.js
var ag = (e) => {
	var [t, n] = e, [r, i] = [t, n];
	return t > n && ([r, i] = [n, t]), [r, i];
}, og = (e, t, n) => {
	if (e.lte(0)) return new Q.default(0);
	var r = rg(e.toNumber()), i = new Q.default(10).pow(r), a = e.div(i), o = r === 1 ? .1 : .05, s = new Q.default(Math.ceil(a.div(o).toNumber())).add(n).mul(o).mul(i);
	return t ? new Q.default(s.toNumber()) : new Q.default(Math.ceil(s.toNumber()));
}, sg = (e, t, n) => {
	if (e.lte(0)) return new Q.default(0);
	var r = [
		1,
		2,
		2.5,
		5
	], i = e.toNumber(), a = Math.floor(new Q.default(i).abs().log(10).toNumber()), o = new Q.default(10).pow(a), s = e.div(o).toNumber(), c = r.findIndex((e) => e >= s - 1e-10);
	if (c === -1 && (o = o.mul(10), c = 0), c += n, c >= r.length) {
		var l = Math.floor(c / r.length);
		c %= r.length, o = o.mul(new Q.default(10).pow(l));
	}
	var u = new Q.default(r[c] ?? 1).mul(o);
	return t ? u : new Q.default(Math.ceil(u.toNumber()));
}, cg = (e, t, n) => {
	var r = new Q.default(1), i = new Q.default(e);
	if (!i.isint() && n) {
		var a = Math.abs(e);
		a < 1 ? (r = new Q.default(10).pow(rg(e) - 1), i = new Q.default(Math.floor(i.div(r).toNumber())).mul(r)) : a > 1 && (i = new Q.default(Math.floor(e)));
	} else e === 0 ? i = new Q.default(Math.floor((t - 1) / 2)) : n || (i = new Q.default(Math.floor(e)));
	for (var o = Math.floor((t - 1) / 2), s = [], c = 0; c < t; c++) s.push(i.add(new Q.default(c - o).mul(r)).toNumber());
	return s;
}, lg = function(e, t, n, r) {
	var i = arguments.length > 4 && arguments[4] !== void 0 ? arguments[4] : 0, a = arguments.length > 5 && arguments[5] !== void 0 ? arguments[5] : og;
	if (!Number.isFinite((t - e) / (n - 1))) return {
		step: new Q.default(0),
		tickMin: new Q.default(0),
		tickMax: new Q.default(0)
	};
	var o = a(new Q.default(t).sub(e).div(n - 1), r, i), s;
	e <= 0 && t >= 0 ? s = new Q.default(0) : (s = new Q.default(e).add(t).div(2), s = s.sub(new Q.default(s).mod(o)));
	var c = Math.ceil(s.sub(e).div(o).toNumber()), l = Math.ceil(new Q.default(t).sub(s).div(o).toNumber()), u = c + l + 1;
	return u > n ? lg(e, t, n, r, i + 1, a) : (u < n && (l = t > 0 ? l + (n - u) : l, c = t > 0 ? c : c + (n - u)), {
		step: o,
		tickMin: s.sub(new Q.default(c).mul(o)),
		tickMax: s.add(new Q.default(l).mul(o))
	});
}, ug = function(e) {
	var [t, n] = e, r = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 6, i = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : !0, a = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : "auto", o = Math.max(r, 2), [s, c] = ag([t, n]);
	if (s === -Infinity || c === Infinity) {
		var l = c === Infinity ? [s, ...Array(r - 1).fill(Infinity)] : [...Array(r - 1).fill(-Infinity), c];
		return t > n ? l.reverse() : l;
	}
	if (s === c) return cg(s, r, i);
	var { step: u, tickMin: d, tickMax: f } = lg(s, c, o, i, 0, a === "snap125" ? sg : og), p = ig(d, f.add(new Q.default(.1).mul(u)), u);
	return t > n ? p.reverse() : p;
}, dg = function(e, t) {
	var [n, r] = e, i = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : !0, a = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : "auto", [o, s] = ag([n, r]);
	if (o === -Infinity || s === Infinity) return [n, r];
	if (o === s) return [o];
	var c = a === "snap125" ? sg : og, l = Math.max(t, 2), u = c(new Q.default(s).sub(o).div(l - 1), i, 0), d = [...ig(new Q.default(o), new Q.default(s), u), s];
	return i === !1 && (d = d.map((e) => Math.round(e))), n > r ? d.reverse() : d;
}, fg = (e) => e.rootProps.maxBarSize, pg = (e) => e.rootProps.barGap, mg = (e) => e.rootProps.barCategoryGap, hg = (e) => e.rootProps.barSize, gg = (e) => e.rootProps.stackOffset, _g = (e) => e.rootProps.reverseStackOrder, vg = (e) => e.options.chartName, yg = (e) => e.rootProps.syncId, bg = (e) => e.rootProps.syncMethod, xg = (e) => e.options.eventEmitter, Sg = (e) => e.rootProps.baseValue, Cg = {
	grid: -100,
	barBackground: -50,
	area: 100,
	cursorRectangle: 200,
	bar: 300,
	line: 400,
	axis: 500,
	scatter: 600,
	activeBar: 1e3,
	cursorLine: 1100,
	activeDot: 1200,
	label: 2e3
}, wg = {
	allowDecimals: !1,
	allowDuplicatedCategory: !0,
	allowDataOverflow: !1,
	angle: 0,
	angleAxisId: 0,
	axisLine: !0,
	axisLineType: "polygon",
	cx: 0,
	cy: 0,
	hide: !1,
	includeHidden: !1,
	label: !1,
	niceTicks: "auto",
	orientation: "outer",
	reversed: !1,
	scale: "auto",
	tick: !0,
	tickLine: !0,
	tickSize: 8,
	type: "auto",
	zIndex: Cg.axis
}, Tg = {
	allowDataOverflow: !1,
	allowDecimals: !1,
	allowDuplicatedCategory: !0,
	angle: 0,
	axisLine: !0,
	includeHidden: !1,
	hide: !1,
	niceTicks: "auto",
	label: !1,
	orientation: "right",
	radiusAxisId: 0,
	reversed: !1,
	scale: "auto",
	stroke: "#ccc",
	tick: !0,
	tickCount: 5,
	tickLine: !0,
	type: "auto",
	zIndex: Cg.axis
}, Eg = (e, t) => {
	if (!(!e || !t)) return e != null && e.reversed ? [t[1], t[0]] : t;
};
//#endregion
//#region ../../node_modules/recharts/es6/util/getAxisTypeBasedOnLayout.js
function Dg(e, t, n) {
	if (n !== "auto") return n;
	if (e != null) return iu(e, t) ? "category" : "number";
}
//#endregion
//#region ../../node_modules/recharts/es6/state/selectors/polarAxisSelectors.js
function Og(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function kg(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? Og(Object(n), !0).forEach(function(t) {
			Ag(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Og(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function Ag(e, t, n) {
	return (t = jg(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function jg(e) {
	var t = Mg(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function Mg(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
var Ng = {
	allowDataOverflow: wg.allowDataOverflow,
	allowDecimals: wg.allowDecimals,
	allowDuplicatedCategory: !1,
	dataKey: void 0,
	domain: void 0,
	id: wg.angleAxisId,
	includeHidden: !1,
	name: void 0,
	reversed: wg.reversed,
	scale: wg.scale,
	tick: wg.tick,
	tickCount: void 0,
	ticks: void 0,
	type: wg.type,
	unit: void 0,
	niceTicks: "auto"
}, Pg = {
	allowDataOverflow: Tg.allowDataOverflow,
	allowDecimals: Tg.allowDecimals,
	allowDuplicatedCategory: Tg.allowDuplicatedCategory,
	dataKey: void 0,
	domain: void 0,
	id: Tg.radiusAxisId,
	includeHidden: Tg.includeHidden,
	name: void 0,
	reversed: Tg.reversed,
	scale: Tg.scale,
	tick: Tg.tick,
	tickCount: Tg.tickCount,
	ticks: void 0,
	type: Tg.type,
	unit: void 0,
	niceTicks: "auto"
}, Fg = G([(e, t) => {
	if (t != null) return e.polarAxis.angleAxis[t];
}, kd], (e, t) => {
	if (e != null) return e;
	var n = Dg(t, "angleAxis", Ng.type) ?? "category";
	return kg(kg({}, Ng), {}, { type: n });
}), Ig = G([(e, t) => e.polarAxis.radiusAxis[t], kd], (e, t) => {
	if (e != null) return e;
	var n = Dg(t, "radiusAxis", Pg.type) ?? "category";
	return kg(kg({}, Pg), {}, { type: n });
}), Lg = (e) => e.polarOptions, Rg = G([
	wu,
	Tu,
	Vu
], bh), zg = G([Lg, Rg], (e, t) => {
	if (e != null) return Li(e.innerRadius, t, 0);
}), Bg = G([Lg, Rg], (e, t) => {
	if (e != null) return Li(e.outerRadius, t, t * .8);
}), Vg = G([Lg], (e) => {
	if (e == null) return [0, 0];
	var { startAngle: t, endAngle: n } = e;
	return [t, n];
});
G([Fg, Vg], Eg);
var Hg = G([
	Rg,
	zg,
	Bg
], (e, t, n) => {
	if (!(e == null || t == null || n == null)) return [t, n];
});
G([Ig, Hg], Eg);
var Ug = G([
	X,
	Lg,
	zg,
	Bg,
	wu,
	Tu
], (e, t, n, r, i, a) => {
	if (!(e !== "centric" && e !== "radial" || t == null || n == null || r == null)) {
		var { cx: o, cy: s, startAngle: c, endAngle: l } = t;
		return {
			cx: Li(o, i, i / 2),
			cy: Li(s, a, a / 2),
			innerRadius: n,
			outerRadius: r,
			startAngle: c,
			endAngle: l,
			clockWise: !1
		};
	}
}), Wg = (e, t) => t, Gg = (e, t, n) => n;
//#endregion
//#region ../../node_modules/recharts/es6/util/stacks/getStackSeriesIdentifier.js
function Kg(e) {
	return e?.id;
}
//#endregion
//#region ../../node_modules/recharts/es6/state/selectors/combiners/combineDisplayedStackedData.js
function qg(e, t, n) {
	var { chartData: r = [] } = t, { allowDuplicatedCategory: i, dataKey: a } = n, o = /* @__PURE__ */ new Map();
	return e.forEach((e) => {
		var t = e.data ?? r;
		if (!(t == null || t.length === 0)) {
			var n = Kg(e);
			t.forEach((t, r) => {
				var s = a == null || i ? r : String(Y(t, a, null)), c = Y(t, e.dataKey, 0), l = o.has(s) ? o.get(s) : {};
				Object.assign(l, { [n]: c }), o.set(s, l);
			});
		}
	}), Array.from(o.values());
}
//#endregion
//#region ../../node_modules/recharts/es6/state/types/StackedGraphicalItem.js
function Jg(e) {
	return "stackId" in e && e.stackId != null && e.dataKey != null;
}
//#endregion
//#region ../../node_modules/recharts/es6/state/selectors/numberDomainEqualityCheck.js
var Yg = (e, t) => e === t ? !0 : e == null || t == null ? !1 : e[0] === t[0] && e[1] === t[1];
//#endregion
//#region ../../node_modules/recharts/es6/state/selectors/arrayEqualityCheck.js
function Xg(e, t) {
	return Array.isArray(e) && Array.isArray(t) && e.length === 0 && t.length === 0 ? !0 : e === t;
}
function Zg(e, t) {
	if (e.length === t.length) {
		for (var n = 0; n < e.length; n++) if (e[n] !== t[n]) return !1;
		return !0;
	}
	return !1;
}
//#endregion
//#region ../../node_modules/recharts/es6/state/selectors/selectTooltipAxisType.js
var Qg = (e) => {
	var t = X(e);
	return t === "horizontal" ? "xAxis" : t === "vertical" ? "yAxis" : t === "centric" ? "angleAxis" : "radiusAxis";
}, $g = (e) => e.tooltip.settings.axisId;
//#endregion
//#region ../../node_modules/recharts/es6/util/scale/RechartsScale.js
function e_(e) {
	if (e != null) {
		var t = e.ticks, n = e.bandwidth, r = e.range(), i = [Math.min(...r), Math.max(...r)];
		return {
			domain: () => e.domain(),
			range: function(e) {
				function t() {
					return e.apply(this, arguments);
				}
				return t.toString = function() {
					return e.toString();
				}, t;
			}(() => i),
			rangeMin: () => i[0],
			rangeMax: () => i[1],
			isInRange(e) {
				var t = i[0], n = i[1];
				return t <= n ? e >= t && e <= n : e >= n && e <= t;
			},
			bandwidth: n ? () => n.call(e) : void 0,
			ticks: t ? (n) => t.call(e, n) : void 0,
			map: (t, n) => {
				var r = e(t);
				if (r != null) {
					if (e.bandwidth && n != null && n.position) {
						var i = e.bandwidth();
						switch (n.position) {
							case "middle":
								r += i / 2;
								break;
							case "end":
								r += i;
								break;
							default: break;
						}
					}
					return r;
				}
			}
		};
	}
}
//#endregion
//#region ../../node_modules/recharts/es6/state/selectors/combiners/combineCheckedDomain.js
var t_ = (e, t) => {
	if (t != null) switch (e) {
		case "linear":
			if (!$h(t)) {
				for (var n, r, i = 0; i < t.length; i++) {
					var a = t[i];
					J(a) && ((n === void 0 || a < n) && (n = a), (r === void 0 || a > r) && (r = a));
				}
				return n !== void 0 && r !== void 0 ? [n, r] : void 0;
			}
			return t;
		default: return t;
	}
};
//#endregion
//#region ../../node_modules/d3-array/src/ascending.js
function n_(e, t) {
	return e == null || t == null ? NaN : e < t ? -1 : e > t ? 1 : e >= t ? 0 : NaN;
}
//#endregion
//#region ../../node_modules/d3-array/src/descending.js
function r_(e, t) {
	return e == null || t == null ? NaN : t < e ? -1 : t > e ? 1 : t >= e ? 0 : NaN;
}
//#endregion
//#region ../../node_modules/d3-array/src/bisector.js
function i_(e) {
	let t, n, r;
	e.length === 2 ? (t = e === n_ || e === r_ ? e : a_, n = e, r = e) : (t = n_, n = (t, n) => n_(e(t), n), r = (t, n) => e(t) - n);
	function i(e, r, i = 0, a = e.length) {
		if (i < a) {
			if (t(r, r) !== 0) return a;
			do {
				let t = i + a >>> 1;
				n(e[t], r) < 0 ? i = t + 1 : a = t;
			} while (i < a);
		}
		return i;
	}
	function a(e, r, i = 0, a = e.length) {
		if (i < a) {
			if (t(r, r) !== 0) return a;
			do {
				let t = i + a >>> 1;
				n(e[t], r) <= 0 ? i = t + 1 : a = t;
			} while (i < a);
		}
		return i;
	}
	function o(e, t, n = 0, a = e.length) {
		let o = i(e, t, n, a - 1);
		return o > n && r(e[o - 1], t) > -r(e[o], t) ? o - 1 : o;
	}
	return {
		left: i,
		center: o,
		right: a
	};
}
function a_() {
	return 0;
}
//#endregion
//#region ../../node_modules/d3-array/src/number.js
function o_(e) {
	return e === null ? NaN : +e;
}
function* s_(e, t) {
	if (t === void 0) for (let t of e) t != null && (t = +t) >= t && (yield t);
	else {
		let n = -1;
		for (let r of e) (r = t(r, ++n, e)) != null && (r = +r) >= r && (yield r);
	}
}
//#endregion
//#region ../../node_modules/d3-array/src/bisect.js
var c_ = i_(n_), l_ = c_.right;
c_.left, i_(o_).center;
//#endregion
//#region ../../node_modules/internmap/src/index.js
var u_ = class extends Map {
	constructor(e, t = m_) {
		if (super(), Object.defineProperties(this, {
			_intern: { value: /* @__PURE__ */ new Map() },
			_key: { value: t }
		}), e != null) for (let [t, n] of e) this.set(t, n);
	}
	get(e) {
		return super.get(d_(this, e));
	}
	has(e) {
		return super.has(d_(this, e));
	}
	set(e, t) {
		return super.set(f_(this, e), t);
	}
	delete(e) {
		return super.delete(p_(this, e));
	}
};
function d_({ _intern: e, _key: t }, n) {
	let r = t(n);
	return e.has(r) ? e.get(r) : n;
}
function f_({ _intern: e, _key: t }, n) {
	let r = t(n);
	return e.has(r) ? e.get(r) : (e.set(r, n), n);
}
function p_({ _intern: e, _key: t }, n) {
	let r = t(n);
	return e.has(r) && (n = e.get(r), e.delete(r)), n;
}
function m_(e) {
	return typeof e == "object" && e ? e.valueOf() : e;
}
//#endregion
//#region ../../node_modules/d3-array/src/sort.js
function h_(e = n_) {
	if (e === n_) return g_;
	if (typeof e != "function") throw TypeError("compare is not a function");
	return (t, n) => {
		let r = e(t, n);
		return r || r === 0 ? r : (e(n, n) === 0) - (e(t, t) === 0);
	};
}
function g_(e, t) {
	return (e == null || !(e >= e)) - (t == null || !(t >= t)) || (e < t ? -1 : +(e > t));
}
//#endregion
//#region ../../node_modules/d3-array/src/ticks.js
var __ = Math.sqrt(50), v_ = Math.sqrt(10), y_ = Math.sqrt(2);
function b_(e, t, n) {
	let r = (t - e) / Math.max(0, n), i = Math.floor(Math.log10(r)), a = r / 10 ** i, o = a >= __ ? 10 : a >= v_ ? 5 : a >= y_ ? 2 : 1, s, c, l;
	return i < 0 ? (l = 10 ** -i / o, s = Math.round(e * l), c = Math.round(t * l), s / l < e && ++s, c / l > t && --c, l = -l) : (l = 10 ** i * o, s = Math.round(e / l), c = Math.round(t / l), s * l < e && ++s, c * l > t && --c), c < s && .5 <= n && n < 2 ? b_(e, t, n * 2) : [
		s,
		c,
		l
	];
}
function x_(e, t, n) {
	if (t = +t, e = +e, n = +n, !(n > 0)) return [];
	if (e === t) return [e];
	let r = t < e, [i, a, o] = r ? b_(t, e, n) : b_(e, t, n);
	if (!(a >= i)) return [];
	let s = a - i + 1, c = Array(s);
	if (r) if (o < 0) for (let e = 0; e < s; ++e) c[e] = (a - e) / -o;
	else for (let e = 0; e < s; ++e) c[e] = (a - e) * o;
	else if (o < 0) for (let e = 0; e < s; ++e) c[e] = (i + e) / -o;
	else for (let e = 0; e < s; ++e) c[e] = (i + e) * o;
	return c;
}
function S_(e, t, n) {
	return t = +t, e = +e, n = +n, b_(e, t, n)[2];
}
function C_(e, t, n) {
	t = +t, e = +e, n = +n;
	let r = t < e, i = r ? S_(t, e, n) : S_(e, t, n);
	return (r ? -1 : 1) * (i < 0 ? 1 / -i : i);
}
//#endregion
//#region ../../node_modules/d3-array/src/max.js
function w_(e, t) {
	let n;
	if (t === void 0) for (let t of e) t != null && (n < t || n === void 0 && t >= t) && (n = t);
	else {
		let r = -1;
		for (let i of e) (i = t(i, ++r, e)) != null && (n < i || n === void 0 && i >= i) && (n = i);
	}
	return n;
}
//#endregion
//#region ../../node_modules/d3-array/src/min.js
function T_(e, t) {
	let n;
	if (t === void 0) for (let t of e) t != null && (n > t || n === void 0 && t >= t) && (n = t);
	else {
		let r = -1;
		for (let i of e) (i = t(i, ++r, e)) != null && (n > i || n === void 0 && i >= i) && (n = i);
	}
	return n;
}
//#endregion
//#region ../../node_modules/d3-array/src/quickselect.js
function E_(e, t, n = 0, r = Infinity, i) {
	if (t = Math.floor(t), n = Math.floor(Math.max(0, n)), r = Math.floor(Math.min(e.length - 1, r)), !(n <= t && t <= r)) return e;
	for (i = i === void 0 ? g_ : h_(i); r > n;) {
		if (r - n > 600) {
			let a = r - n + 1, o = t - n + 1, s = Math.log(a), c = .5 * Math.exp(2 * s / 3), l = .5 * Math.sqrt(s * c * (a - c) / a) * (o - a / 2 < 0 ? -1 : 1), u = Math.max(n, Math.floor(t - o * c / a + l)), d = Math.min(r, Math.floor(t + (a - o) * c / a + l));
			E_(e, t, u, d, i);
		}
		let a = e[t], o = n, s = r;
		for (D_(e, n, t), i(e[r], a) > 0 && D_(e, n, r); o < s;) {
			for (D_(e, o, s), ++o, --s; i(e[o], a) < 0;) ++o;
			for (; i(e[s], a) > 0;) --s;
		}
		i(e[n], a) === 0 ? D_(e, n, s) : (++s, D_(e, s, r)), s <= t && (n = s + 1), t <= s && (r = s - 1);
	}
	return e;
}
function D_(e, t, n) {
	let r = e[t];
	e[t] = e[n], e[n] = r;
}
//#endregion
//#region ../../node_modules/d3-array/src/quantile.js
function O_(e, t, n) {
	if (e = Float64Array.from(s_(e, n)), !(!(r = e.length) || isNaN(t = +t))) {
		if (t <= 0 || r < 2) return T_(e);
		if (t >= 1) return w_(e);
		var r, i = (r - 1) * t, a = Math.floor(i), o = w_(E_(e, a).subarray(0, a + 1));
		return o + (T_(e.subarray(a + 1)) - o) * (i - a);
	}
}
function k_(e, t, n = o_) {
	if (!(!(r = e.length) || isNaN(t = +t))) {
		if (t <= 0 || r < 2) return +n(e[0], 0, e);
		if (t >= 1) return +n(e[r - 1], r - 1, e);
		var r, i = (r - 1) * t, a = Math.floor(i), o = +n(e[a], a, e);
		return o + (+n(e[a + 1], a + 1, e) - o) * (i - a);
	}
}
//#endregion
//#region ../../node_modules/d3-array/src/range.js
function A_(e, t, n) {
	e = +e, t = +t, n = (i = arguments.length) < 2 ? (t = e, e = 0, 1) : i < 3 ? 1 : +n;
	for (var r = -1, i = Math.max(0, Math.ceil((t - e) / n)) | 0, a = Array(i); ++r < i;) a[r] = e + r * n;
	return a;
}
//#endregion
//#region ../../node_modules/d3-scale/src/init.js
function j_(e, t) {
	switch (arguments.length) {
		case 0: break;
		case 1:
			this.range(e);
			break;
		default:
			this.range(t).domain(e);
			break;
	}
	return this;
}
function M_(e, t) {
	switch (arguments.length) {
		case 0: break;
		case 1:
			typeof e == "function" ? this.interpolator(e) : this.range(e);
			break;
		default:
			this.domain(e), typeof t == "function" ? this.interpolator(t) : this.range(t);
			break;
	}
	return this;
}
//#endregion
//#region ../../node_modules/d3-scale/src/ordinal.js
var N_ = Symbol("implicit");
function P_() {
	var e = new u_(), t = [], n = [], r = N_;
	function i(i) {
		let a = e.get(i);
		if (a === void 0) {
			if (r !== N_) return r;
			e.set(i, a = t.push(i) - 1);
		}
		return n[a % n.length];
	}
	return i.domain = function(n) {
		if (!arguments.length) return t.slice();
		t = [], e = new u_();
		for (let r of n) e.has(r) || e.set(r, t.push(r) - 1);
		return i;
	}, i.range = function(e) {
		return arguments.length ? (n = Array.from(e), i) : n.slice();
	}, i.unknown = function(e) {
		return arguments.length ? (r = e, i) : r;
	}, i.copy = function() {
		return P_(t, n).unknown(r);
	}, j_.apply(i, arguments), i;
}
//#endregion
//#region ../../node_modules/d3-scale/src/band.js
function F_() {
	var e = P_().unknown(void 0), t = e.domain, n = e.range, r = 0, i = 1, a, o, s = !1, c = 0, l = 0, u = .5;
	delete e.unknown;
	function d() {
		var e = t().length, d = i < r, f = d ? i : r, p = d ? r : i;
		a = (p - f) / Math.max(1, e - c + l * 2), s && (a = Math.floor(a)), f += (p - f - a * (e - c)) * u, o = a * (1 - c), s && (f = Math.round(f), o = Math.round(o));
		var m = A_(e).map(function(e) {
			return f + a * e;
		});
		return n(d ? m.reverse() : m);
	}
	return e.domain = function(e) {
		return arguments.length ? (t(e), d()) : t();
	}, e.range = function(e) {
		return arguments.length ? ([r, i] = e, r = +r, i = +i, d()) : [r, i];
	}, e.rangeRound = function(e) {
		return [r, i] = e, r = +r, i = +i, s = !0, d();
	}, e.bandwidth = function() {
		return o;
	}, e.step = function() {
		return a;
	}, e.round = function(e) {
		return arguments.length ? (s = !!e, d()) : s;
	}, e.padding = function(e) {
		return arguments.length ? (c = Math.min(1, l = +e), d()) : c;
	}, e.paddingInner = function(e) {
		return arguments.length ? (c = Math.min(1, e), d()) : c;
	}, e.paddingOuter = function(e) {
		return arguments.length ? (l = +e, d()) : l;
	}, e.align = function(e) {
		return arguments.length ? (u = Math.max(0, Math.min(1, e)), d()) : u;
	}, e.copy = function() {
		return F_(t(), [r, i]).round(s).paddingInner(c).paddingOuter(l).align(u);
	}, j_.apply(d(), arguments);
}
function I_(e) {
	var t = e.copy;
	return e.padding = e.paddingOuter, delete e.paddingInner, delete e.paddingOuter, e.copy = function() {
		return I_(t());
	}, e;
}
function L_() {
	return I_(F_.apply(null, arguments).paddingInner(1));
}
//#endregion
//#region ../../node_modules/d3-color/src/define.js
function R_(e, t, n) {
	e.prototype = t.prototype = n, n.constructor = e;
}
function z_(e, t) {
	var n = Object.create(e.prototype);
	for (var r in t) n[r] = t[r];
	return n;
}
//#endregion
//#region ../../node_modules/d3-color/src/color.js
function B_() {}
var V_ = .7, H_ = 1 / V_, U_ = "\\s*([+-]?\\d+)\\s*", W_ = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*", G_ = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*", K_ = /^#([0-9a-f]{3,8})$/, q_ = RegExp(`^rgb\\(${U_},${U_},${U_}\\)$`), J_ = RegExp(`^rgb\\(${G_},${G_},${G_}\\)$`), Y_ = RegExp(`^rgba\\(${U_},${U_},${U_},${W_}\\)$`), X_ = RegExp(`^rgba\\(${G_},${G_},${G_},${W_}\\)$`), Z_ = RegExp(`^hsl\\(${W_},${G_},${G_}\\)$`), Q_ = RegExp(`^hsla\\(${W_},${G_},${G_},${W_}\\)$`), $_ = {
	aliceblue: 15792383,
	antiquewhite: 16444375,
	aqua: 65535,
	aquamarine: 8388564,
	azure: 15794175,
	beige: 16119260,
	bisque: 16770244,
	black: 0,
	blanchedalmond: 16772045,
	blue: 255,
	blueviolet: 9055202,
	brown: 10824234,
	burlywood: 14596231,
	cadetblue: 6266528,
	chartreuse: 8388352,
	chocolate: 13789470,
	coral: 16744272,
	cornflowerblue: 6591981,
	cornsilk: 16775388,
	crimson: 14423100,
	cyan: 65535,
	darkblue: 139,
	darkcyan: 35723,
	darkgoldenrod: 12092939,
	darkgray: 11119017,
	darkgreen: 25600,
	darkgrey: 11119017,
	darkkhaki: 12433259,
	darkmagenta: 9109643,
	darkolivegreen: 5597999,
	darkorange: 16747520,
	darkorchid: 10040012,
	darkred: 9109504,
	darksalmon: 15308410,
	darkseagreen: 9419919,
	darkslateblue: 4734347,
	darkslategray: 3100495,
	darkslategrey: 3100495,
	darkturquoise: 52945,
	darkviolet: 9699539,
	deeppink: 16716947,
	deepskyblue: 49151,
	dimgray: 6908265,
	dimgrey: 6908265,
	dodgerblue: 2003199,
	firebrick: 11674146,
	floralwhite: 16775920,
	forestgreen: 2263842,
	fuchsia: 16711935,
	gainsboro: 14474460,
	ghostwhite: 16316671,
	gold: 16766720,
	goldenrod: 14329120,
	gray: 8421504,
	green: 32768,
	greenyellow: 11403055,
	grey: 8421504,
	honeydew: 15794160,
	hotpink: 16738740,
	indianred: 13458524,
	indigo: 4915330,
	ivory: 16777200,
	khaki: 15787660,
	lavender: 15132410,
	lavenderblush: 16773365,
	lawngreen: 8190976,
	lemonchiffon: 16775885,
	lightblue: 11393254,
	lightcoral: 15761536,
	lightcyan: 14745599,
	lightgoldenrodyellow: 16448210,
	lightgray: 13882323,
	lightgreen: 9498256,
	lightgrey: 13882323,
	lightpink: 16758465,
	lightsalmon: 16752762,
	lightseagreen: 2142890,
	lightskyblue: 8900346,
	lightslategray: 7833753,
	lightslategrey: 7833753,
	lightsteelblue: 11584734,
	lightyellow: 16777184,
	lime: 65280,
	limegreen: 3329330,
	linen: 16445670,
	magenta: 16711935,
	maroon: 8388608,
	mediumaquamarine: 6737322,
	mediumblue: 205,
	mediumorchid: 12211667,
	mediumpurple: 9662683,
	mediumseagreen: 3978097,
	mediumslateblue: 8087790,
	mediumspringgreen: 64154,
	mediumturquoise: 4772300,
	mediumvioletred: 13047173,
	midnightblue: 1644912,
	mintcream: 16121850,
	mistyrose: 16770273,
	moccasin: 16770229,
	navajowhite: 16768685,
	navy: 128,
	oldlace: 16643558,
	olive: 8421376,
	olivedrab: 7048739,
	orange: 16753920,
	orangered: 16729344,
	orchid: 14315734,
	palegoldenrod: 15657130,
	palegreen: 10025880,
	paleturquoise: 11529966,
	palevioletred: 14381203,
	papayawhip: 16773077,
	peachpuff: 16767673,
	peru: 13468991,
	pink: 16761035,
	plum: 14524637,
	powderblue: 11591910,
	purple: 8388736,
	rebeccapurple: 6697881,
	red: 16711680,
	rosybrown: 12357519,
	royalblue: 4286945,
	saddlebrown: 9127187,
	salmon: 16416882,
	sandybrown: 16032864,
	seagreen: 3050327,
	seashell: 16774638,
	sienna: 10506797,
	silver: 12632256,
	skyblue: 8900331,
	slateblue: 6970061,
	slategray: 7372944,
	slategrey: 7372944,
	snow: 16775930,
	springgreen: 65407,
	steelblue: 4620980,
	tan: 13808780,
	teal: 32896,
	thistle: 14204888,
	tomato: 16737095,
	turquoise: 4251856,
	violet: 15631086,
	wheat: 16113331,
	white: 16777215,
	whitesmoke: 16119285,
	yellow: 16776960,
	yellowgreen: 10145074
};
R_(B_, iv, {
	copy(e) {
		return Object.assign(new this.constructor(), this, e);
	},
	displayable() {
		return this.rgb().displayable();
	},
	hex: ev,
	formatHex: ev,
	formatHex8: tv,
	formatHsl: nv,
	formatRgb: rv,
	toString: rv
});
function ev() {
	return this.rgb().formatHex();
}
function tv() {
	return this.rgb().formatHex8();
}
function nv() {
	return _v(this).formatHsl();
}
function rv() {
	return this.rgb().formatRgb();
}
function iv(e) {
	var t, n;
	return e = (e + "").trim().toLowerCase(), (t = K_.exec(e)) ? (n = t[1].length, t = parseInt(t[1], 16), n === 6 ? av(t) : n === 3 ? new lv(t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, (t & 15) << 4 | t & 15, 1) : n === 8 ? ov(t >> 24 & 255, t >> 16 & 255, t >> 8 & 255, (t & 255) / 255) : n === 4 ? ov(t >> 12 & 15 | t >> 8 & 240, t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, ((t & 15) << 4 | t & 15) / 255) : null) : (t = q_.exec(e)) ? new lv(t[1], t[2], t[3], 1) : (t = J_.exec(e)) ? new lv(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, 1) : (t = Y_.exec(e)) ? ov(t[1], t[2], t[3], t[4]) : (t = X_.exec(e)) ? ov(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, t[4]) : (t = Z_.exec(e)) ? gv(t[1], t[2] / 100, t[3] / 100, 1) : (t = Q_.exec(e)) ? gv(t[1], t[2] / 100, t[3] / 100, t[4]) : $_.hasOwnProperty(e) ? av($_[e]) : e === "transparent" ? new lv(NaN, NaN, NaN, 0) : null;
}
function av(e) {
	return new lv(e >> 16 & 255, e >> 8 & 255, e & 255, 1);
}
function ov(e, t, n, r) {
	return r <= 0 && (e = t = n = NaN), new lv(e, t, n, r);
}
function sv(e) {
	return e instanceof B_ || (e = iv(e)), e ? (e = e.rgb(), new lv(e.r, e.g, e.b, e.opacity)) : new lv();
}
function cv(e, t, n, r) {
	return arguments.length === 1 ? sv(e) : new lv(e, t, n, r ?? 1);
}
function lv(e, t, n, r) {
	this.r = +e, this.g = +t, this.b = +n, this.opacity = +r;
}
R_(lv, cv, z_(B_, {
	brighter(e) {
		return e = e == null ? H_ : H_ ** +e, new lv(this.r * e, this.g * e, this.b * e, this.opacity);
	},
	darker(e) {
		return e = e == null ? V_ : V_ ** +e, new lv(this.r * e, this.g * e, this.b * e, this.opacity);
	},
	rgb() {
		return this;
	},
	clamp() {
		return new lv(mv(this.r), mv(this.g), mv(this.b), pv(this.opacity));
	},
	displayable() {
		return -.5 <= this.r && this.r < 255.5 && -.5 <= this.g && this.g < 255.5 && -.5 <= this.b && this.b < 255.5 && 0 <= this.opacity && this.opacity <= 1;
	},
	hex: uv,
	formatHex: uv,
	formatHex8: dv,
	formatRgb: fv,
	toString: fv
}));
function uv() {
	return `#${hv(this.r)}${hv(this.g)}${hv(this.b)}`;
}
function dv() {
	return `#${hv(this.r)}${hv(this.g)}${hv(this.b)}${hv((isNaN(this.opacity) ? 1 : this.opacity) * 255)}`;
}
function fv() {
	let e = pv(this.opacity);
	return `${e === 1 ? "rgb(" : "rgba("}${mv(this.r)}, ${mv(this.g)}, ${mv(this.b)}${e === 1 ? ")" : `, ${e})`}`;
}
function pv(e) {
	return isNaN(e) ? 1 : Math.max(0, Math.min(1, e));
}
function mv(e) {
	return Math.max(0, Math.min(255, Math.round(e) || 0));
}
function hv(e) {
	return e = mv(e), (e < 16 ? "0" : "") + e.toString(16);
}
function gv(e, t, n, r) {
	return r <= 0 ? e = t = n = NaN : n <= 0 || n >= 1 ? e = t = NaN : t <= 0 && (e = NaN), new yv(e, t, n, r);
}
function _v(e) {
	if (e instanceof yv) return new yv(e.h, e.s, e.l, e.opacity);
	if (e instanceof B_ || (e = iv(e)), !e) return new yv();
	if (e instanceof yv) return e;
	e = e.rgb();
	var t = e.r / 255, n = e.g / 255, r = e.b / 255, i = Math.min(t, n, r), a = Math.max(t, n, r), o = NaN, s = a - i, c = (a + i) / 2;
	return s ? (o = t === a ? (n - r) / s + (n < r) * 6 : n === a ? (r - t) / s + 2 : (t - n) / s + 4, s /= c < .5 ? a + i : 2 - a - i, o *= 60) : s = c > 0 && c < 1 ? 0 : o, new yv(o, s, c, e.opacity);
}
function vv(e, t, n, r) {
	return arguments.length === 1 ? _v(e) : new yv(e, t, n, r ?? 1);
}
function yv(e, t, n, r) {
	this.h = +e, this.s = +t, this.l = +n, this.opacity = +r;
}
R_(yv, vv, z_(B_, {
	brighter(e) {
		return e = e == null ? H_ : H_ ** +e, new yv(this.h, this.s, this.l * e, this.opacity);
	},
	darker(e) {
		return e = e == null ? V_ : V_ ** +e, new yv(this.h, this.s, this.l * e, this.opacity);
	},
	rgb() {
		var e = this.h % 360 + (this.h < 0) * 360, t = isNaN(e) || isNaN(this.s) ? 0 : this.s, n = this.l, r = n + (n < .5 ? n : 1 - n) * t, i = 2 * n - r;
		return new lv(Sv(e >= 240 ? e - 240 : e + 120, i, r), Sv(e, i, r), Sv(e < 120 ? e + 240 : e - 120, i, r), this.opacity);
	},
	clamp() {
		return new yv(bv(this.h), xv(this.s), xv(this.l), pv(this.opacity));
	},
	displayable() {
		return (0 <= this.s && this.s <= 1 || isNaN(this.s)) && 0 <= this.l && this.l <= 1 && 0 <= this.opacity && this.opacity <= 1;
	},
	formatHsl() {
		let e = pv(this.opacity);
		return `${e === 1 ? "hsl(" : "hsla("}${bv(this.h)}, ${xv(this.s) * 100}%, ${xv(this.l) * 100}%${e === 1 ? ")" : `, ${e})`}`;
	}
}));
function bv(e) {
	return e = (e || 0) % 360, e < 0 ? e + 360 : e;
}
function xv(e) {
	return Math.max(0, Math.min(1, e || 0));
}
function Sv(e, t, n) {
	return (e < 60 ? t + (n - t) * e / 60 : e < 180 ? n : e < 240 ? t + (n - t) * (240 - e) / 60 : t) * 255;
}
//#endregion
//#region ../../node_modules/d3-interpolate/src/constant.js
var Cv = (e) => () => e;
//#endregion
//#region ../../node_modules/d3-interpolate/src/color.js
function wv(e, t) {
	return function(n) {
		return e + n * t;
	};
}
function Tv(e, t, n) {
	return e **= +n, t = t ** +n - e, n = 1 / n, function(r) {
		return (e + r * t) ** +n;
	};
}
function Ev(e) {
	return (e = +e) == 1 ? Dv : function(t, n) {
		return n - t ? Tv(t, n, e) : Cv(isNaN(t) ? n : t);
	};
}
function Dv(e, t) {
	var n = t - e;
	return n ? wv(e, n) : Cv(isNaN(e) ? t : e);
}
//#endregion
//#region ../../node_modules/d3-interpolate/src/rgb.js
var Ov = (function e(t) {
	var n = Ev(t);
	function r(e, t) {
		var r = n((e = cv(e)).r, (t = cv(t)).r), i = n(e.g, t.g), a = n(e.b, t.b), o = Dv(e.opacity, t.opacity);
		return function(t) {
			return e.r = r(t), e.g = i(t), e.b = a(t), e.opacity = o(t), e + "";
		};
	}
	return r.gamma = e, r;
})(1);
//#endregion
//#region ../../node_modules/d3-interpolate/src/numberArray.js
function kv(e, t) {
	t ||= [];
	var n = e ? Math.min(t.length, e.length) : 0, r = t.slice(), i;
	return function(a) {
		for (i = 0; i < n; ++i) r[i] = e[i] * (1 - a) + t[i] * a;
		return r;
	};
}
function Av(e) {
	return ArrayBuffer.isView(e) && !(e instanceof DataView);
}
//#endregion
//#region ../../node_modules/d3-interpolate/src/array.js
function jv(e, t) {
	var n = t ? t.length : 0, r = e ? Math.min(n, e.length) : 0, i = Array(r), a = Array(n), o;
	for (o = 0; o < r; ++o) i[o] = Bv(e[o], t[o]);
	for (; o < n; ++o) a[o] = t[o];
	return function(e) {
		for (o = 0; o < r; ++o) a[o] = i[o](e);
		return a;
	};
}
//#endregion
//#region ../../node_modules/d3-interpolate/src/date.js
function Mv(e, t) {
	var n = /* @__PURE__ */ new Date();
	return e = +e, t = +t, function(r) {
		return n.setTime(e * (1 - r) + t * r), n;
	};
}
//#endregion
//#region ../../node_modules/d3-interpolate/src/number.js
function Nv(e, t) {
	return e = +e, t = +t, function(n) {
		return e * (1 - n) + t * n;
	};
}
//#endregion
//#region ../../node_modules/d3-interpolate/src/object.js
function Pv(e, t) {
	var n = {}, r = {}, i;
	for (i in (typeof e != "object" || !e) && (e = {}), (typeof t != "object" || !t) && (t = {}), t) i in e ? n[i] = Bv(e[i], t[i]) : r[i] = t[i];
	return function(e) {
		for (i in n) r[i] = n[i](e);
		return r;
	};
}
//#endregion
//#region ../../node_modules/d3-interpolate/src/string.js
var Fv = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g, Iv = new RegExp(Fv.source, "g");
function Lv(e) {
	return function() {
		return e;
	};
}
function Rv(e) {
	return function(t) {
		return e(t) + "";
	};
}
function zv(e, t) {
	var n = Fv.lastIndex = Iv.lastIndex = 0, r, i, a, o = -1, s = [], c = [];
	for (e += "", t += ""; (r = Fv.exec(e)) && (i = Iv.exec(t));) (a = i.index) > n && (a = t.slice(n, a), s[o] ? s[o] += a : s[++o] = a), (r = r[0]) === (i = i[0]) ? s[o] ? s[o] += i : s[++o] = i : (s[++o] = null, c.push({
		i: o,
		x: Nv(r, i)
	})), n = Iv.lastIndex;
	return n < t.length && (a = t.slice(n), s[o] ? s[o] += a : s[++o] = a), s.length < 2 ? c[0] ? Rv(c[0].x) : Lv(t) : (t = c.length, function(e) {
		for (var n = 0, r; n < t; ++n) s[(r = c[n]).i] = r.x(e);
		return s.join("");
	});
}
//#endregion
//#region ../../node_modules/d3-interpolate/src/value.js
function Bv(e, t) {
	var n = typeof t, r;
	return t == null || n === "boolean" ? Cv(t) : (n === "number" ? Nv : n === "string" ? (r = iv(t)) ? (t = r, Ov) : zv : t instanceof iv ? Ov : t instanceof Date ? Mv : Av(t) ? kv : Array.isArray(t) ? jv : typeof t.valueOf != "function" && typeof t.toString != "function" || isNaN(t) ? Pv : Nv)(e, t);
}
//#endregion
//#region ../../node_modules/d3-interpolate/src/round.js
function Vv(e, t) {
	return e = +e, t = +t, function(n) {
		return Math.round(e * (1 - n) + t * n);
	};
}
//#endregion
//#region ../../node_modules/d3-interpolate/src/piecewise.js
function Hv(e, t) {
	t === void 0 && (t = e, e = Bv);
	for (var n = 0, r = t.length - 1, i = t[0], a = Array(r < 0 ? 0 : r); n < r;) a[n] = e(i, i = t[++n]);
	return function(e) {
		var t = Math.max(0, Math.min(r - 1, Math.floor(e *= r)));
		return a[t](e - t);
	};
}
//#endregion
//#region ../../node_modules/d3-scale/src/constant.js
function Uv(e) {
	return function() {
		return e;
	};
}
//#endregion
//#region ../../node_modules/d3-scale/src/number.js
function Wv(e) {
	return +e;
}
//#endregion
//#region ../../node_modules/d3-scale/src/continuous.js
var Gv = [0, 1];
function Kv(e) {
	return e;
}
function qv(e, t) {
	return (t -= e = +e) ? function(n) {
		return (n - e) / t;
	} : Uv(isNaN(t) ? NaN : .5);
}
function Jv(e, t) {
	var n;
	return e > t && (n = e, e = t, t = n), function(n) {
		return Math.max(e, Math.min(t, n));
	};
}
function Yv(e, t, n) {
	var r = e[0], i = e[1], a = t[0], o = t[1];
	return i < r ? (r = qv(i, r), a = n(o, a)) : (r = qv(r, i), a = n(a, o)), function(e) {
		return a(r(e));
	};
}
function Xv(e, t, n) {
	var r = Math.min(e.length, t.length) - 1, i = Array(r), a = Array(r), o = -1;
	for (e[r] < e[0] && (e = e.slice().reverse(), t = t.slice().reverse()); ++o < r;) i[o] = qv(e[o], e[o + 1]), a[o] = n(t[o], t[o + 1]);
	return function(t) {
		var n = l_(e, t, 1, r) - 1;
		return a[n](i[n](t));
	};
}
function Zv(e, t) {
	return t.domain(e.domain()).range(e.range()).interpolate(e.interpolate()).clamp(e.clamp()).unknown(e.unknown());
}
function Qv() {
	var e = Gv, t = Gv, n = Bv, r, i, a, o = Kv, s, c, l;
	function u() {
		var n = Math.min(e.length, t.length);
		return o !== Kv && (o = Jv(e[0], e[n - 1])), s = n > 2 ? Xv : Yv, c = l = null, d;
	}
	function d(i) {
		return i == null || isNaN(i = +i) ? a : (c ||= s(e.map(r), t, n))(r(o(i)));
	}
	return d.invert = function(n) {
		return o(i((l ||= s(t, e.map(r), Nv))(n)));
	}, d.domain = function(t) {
		return arguments.length ? (e = Array.from(t, Wv), u()) : e.slice();
	}, d.range = function(e) {
		return arguments.length ? (t = Array.from(e), u()) : t.slice();
	}, d.rangeRound = function(e) {
		return t = Array.from(e), n = Vv, u();
	}, d.clamp = function(e) {
		return arguments.length ? (o = e ? !0 : Kv, u()) : o !== Kv;
	}, d.interpolate = function(e) {
		return arguments.length ? (n = e, u()) : n;
	}, d.unknown = function(e) {
		return arguments.length ? (a = e, d) : a;
	}, function(e, t) {
		return r = e, i = t, u();
	};
}
function $v() {
	return Qv()(Kv, Kv);
}
//#endregion
//#region ../../node_modules/d3-format/src/formatDecimal.js
function ey(e) {
	return Math.abs(e = Math.round(e)) >= 1e21 ? e.toLocaleString("en").replace(/,/g, "") : e.toString(10);
}
function ty(e, t) {
	if (!isFinite(e) || e === 0) return null;
	var n = (e = t ? e.toExponential(t - 1) : e.toExponential()).indexOf("e"), r = e.slice(0, n);
	return [r.length > 1 ? r[0] + r.slice(2) : r, +e.slice(n + 1)];
}
//#endregion
//#region ../../node_modules/d3-format/src/exponent.js
function ny(e) {
	return e = ty(Math.abs(e)), e ? e[1] : NaN;
}
//#endregion
//#region ../../node_modules/d3-format/src/formatGroup.js
function ry(e, t) {
	return function(n, r) {
		for (var i = n.length, a = [], o = 0, s = e[0], c = 0; i > 0 && s > 0 && (c + s + 1 > r && (s = Math.max(1, r - c)), a.push(n.substring(i -= s, i + s)), !((c += s + 1) > r));) s = e[o = (o + 1) % e.length];
		return a.reverse().join(t);
	};
}
//#endregion
//#region ../../node_modules/d3-format/src/formatNumerals.js
function iy(e) {
	return function(t) {
		return t.replace(/[0-9]/g, function(t) {
			return e[+t];
		});
	};
}
//#endregion
//#region ../../node_modules/d3-format/src/formatSpecifier.js
var ay = /^(?:(.)?([<>=^]))?([+\-( ])?([$#])?(0)?(\d+)?(,)?(\.\d+)?(~)?([a-z%])?$/i;
function oy(e) {
	if (!(t = ay.exec(e))) throw Error("invalid format: " + e);
	var t;
	return new sy({
		fill: t[1],
		align: t[2],
		sign: t[3],
		symbol: t[4],
		zero: t[5],
		width: t[6],
		comma: t[7],
		precision: t[8] && t[8].slice(1),
		trim: t[9],
		type: t[10]
	});
}
oy.prototype = sy.prototype;
function sy(e) {
	this.fill = e.fill === void 0 ? " " : e.fill + "", this.align = e.align === void 0 ? ">" : e.align + "", this.sign = e.sign === void 0 ? "-" : e.sign + "", this.symbol = e.symbol === void 0 ? "" : e.symbol + "", this.zero = !!e.zero, this.width = e.width === void 0 ? void 0 : +e.width, this.comma = !!e.comma, this.precision = e.precision === void 0 ? void 0 : +e.precision, this.trim = !!e.trim, this.type = e.type === void 0 ? "" : e.type + "";
}
sy.prototype.toString = function() {
	return this.fill + this.align + this.sign + this.symbol + (this.zero ? "0" : "") + (this.width === void 0 ? "" : Math.max(1, this.width | 0)) + (this.comma ? "," : "") + (this.precision === void 0 ? "" : "." + Math.max(0, this.precision | 0)) + (this.trim ? "~" : "") + this.type;
};
//#endregion
//#region ../../node_modules/d3-format/src/formatTrim.js
function cy(e) {
	out: for (var t = e.length, n = 1, r = -1, i; n < t; ++n) switch (e[n]) {
		case ".":
			r = i = n;
			break;
		case "0":
			r === 0 && (r = n), i = n;
			break;
		default:
			if (!+e[n]) break out;
			r > 0 && (r = 0);
			break;
	}
	return r > 0 ? e.slice(0, r) + e.slice(i + 1) : e;
}
//#endregion
//#region ../../node_modules/d3-format/src/formatPrefixAuto.js
var ly;
function uy(e, t) {
	var n = ty(e, t);
	if (!n) return ly = void 0, e.toPrecision(t);
	var r = n[0], i = n[1], a = i - (ly = Math.max(-8, Math.min(8, Math.floor(i / 3))) * 3) + 1, o = r.length;
	return a === o ? r : a > o ? r + Array(a - o + 1).join("0") : a > 0 ? r.slice(0, a) + "." + r.slice(a) : "0." + Array(1 - a).join("0") + ty(e, Math.max(0, t + a - 1))[0];
}
//#endregion
//#region ../../node_modules/d3-format/src/formatRounded.js
function dy(e, t) {
	var n = ty(e, t);
	if (!n) return e + "";
	var r = n[0], i = n[1];
	return i < 0 ? "0." + Array(-i).join("0") + r : r.length > i + 1 ? r.slice(0, i + 1) + "." + r.slice(i + 1) : r + Array(i - r.length + 2).join("0");
}
//#endregion
//#region ../../node_modules/d3-format/src/formatTypes.js
var fy = {
	"%": (e, t) => (e * 100).toFixed(t),
	b: (e) => Math.round(e).toString(2),
	c: (e) => e + "",
	d: ey,
	e: (e, t) => e.toExponential(t),
	f: (e, t) => e.toFixed(t),
	g: (e, t) => e.toPrecision(t),
	o: (e) => Math.round(e).toString(8),
	p: (e, t) => dy(e * 100, t),
	r: dy,
	s: uy,
	X: (e) => Math.round(e).toString(16).toUpperCase(),
	x: (e) => Math.round(e).toString(16)
};
//#endregion
//#region ../../node_modules/d3-format/src/identity.js
function py(e) {
	return e;
}
//#endregion
//#region ../../node_modules/d3-format/src/locale.js
var my = Array.prototype.map, hy = [
	"y",
	"z",
	"a",
	"f",
	"p",
	"n",
	"µ",
	"m",
	"",
	"k",
	"M",
	"G",
	"T",
	"P",
	"E",
	"Z",
	"Y"
];
function gy(e) {
	var t = e.grouping === void 0 || e.thousands === void 0 ? py : ry(my.call(e.grouping, Number), e.thousands + ""), n = e.currency === void 0 ? "" : e.currency[0] + "", r = e.currency === void 0 ? "" : e.currency[1] + "", i = e.decimal === void 0 ? "." : e.decimal + "", a = e.numerals === void 0 ? py : iy(my.call(e.numerals, String)), o = e.percent === void 0 ? "%" : e.percent + "", s = e.minus === void 0 ? "−" : e.minus + "", c = e.nan === void 0 ? "NaN" : e.nan + "";
	function l(e, l) {
		e = oy(e);
		var u = e.fill, d = e.align, f = e.sign, p = e.symbol, m = e.zero, h = e.width, g = e.comma, _ = e.precision, v = e.trim, y = e.type;
		y === "n" ? (g = !0, y = "g") : fy[y] || (_ === void 0 && (_ = 12), v = !0, y = "g"), (m || u === "0" && d === "=") && (m = !0, u = "0", d = "=");
		var b = (l && l.prefix !== void 0 ? l.prefix : "") + (p === "$" ? n : p === "#" && /[boxX]/.test(y) ? "0" + y.toLowerCase() : ""), x = (p === "$" ? r : /[%p]/.test(y) ? o : "") + (l && l.suffix !== void 0 ? l.suffix : ""), S = fy[y], C = /[defgprs%]/.test(y);
		_ = _ === void 0 ? 6 : /[gprs]/.test(y) ? Math.max(1, Math.min(21, _)) : Math.max(0, Math.min(20, _));
		function w(e) {
			var n = b, r = x, o, l, p;
			if (y === "c") r = S(e) + r, e = "";
			else {
				e = +e;
				var w = e < 0 || 1 / e < 0;
				if (e = isNaN(e) ? c : S(Math.abs(e), _), v && (e = cy(e)), w && +e == 0 && f !== "+" && (w = !1), n = (w ? f === "(" ? f : s : f === "-" || f === "(" ? "" : f) + n, r = (y === "s" && !isNaN(e) && ly !== void 0 ? hy[8 + ly / 3] : "") + r + (w && f === "(" ? ")" : ""), C) {
					for (o = -1, l = e.length; ++o < l;) if (p = e.charCodeAt(o), 48 > p || p > 57) {
						r = (p === 46 ? i + e.slice(o + 1) : e.slice(o)) + r, e = e.slice(0, o);
						break;
					}
				}
			}
			g && !m && (e = t(e, Infinity));
			var T = n.length + e.length + r.length, E = T < h ? Array(h - T + 1).join(u) : "";
			switch (g && m && (e = t(E + e, E.length ? h - r.length : Infinity), E = ""), d) {
				case "<":
					e = n + e + r + E;
					break;
				case "=":
					e = n + E + e + r;
					break;
				case "^":
					e = E.slice(0, T = E.length >> 1) + n + e + r + E.slice(T);
					break;
				default:
					e = E + n + e + r;
					break;
			}
			return a(e);
		}
		return w.toString = function() {
			return e + "";
		}, w;
	}
	function u(e, t) {
		var n = Math.max(-8, Math.min(8, Math.floor(ny(t) / 3))) * 3, r = 10 ** -n, i = l((e = oy(e), e.type = "f", e), { suffix: hy[8 + n / 3] });
		return function(e) {
			return i(r * e);
		};
	}
	return {
		format: l,
		formatPrefix: u
	};
}
//#endregion
//#region ../../node_modules/d3-format/src/defaultLocale.js
var _y, vy, yy;
by({
	thousands: ",",
	grouping: [3],
	currency: ["$", ""]
});
function by(e) {
	return _y = gy(e), vy = _y.format, yy = _y.formatPrefix, _y;
}
//#endregion
//#region ../../node_modules/d3-format/src/precisionFixed.js
function xy(e) {
	return Math.max(0, -ny(Math.abs(e)));
}
//#endregion
//#region ../../node_modules/d3-format/src/precisionPrefix.js
function Sy(e, t) {
	return Math.max(0, Math.max(-8, Math.min(8, Math.floor(ny(t) / 3))) * 3 - ny(Math.abs(e)));
}
//#endregion
//#region ../../node_modules/d3-format/src/precisionRound.js
function Cy(e, t) {
	return e = Math.abs(e), t = Math.abs(t) - e, Math.max(0, ny(t) - ny(e)) + 1;
}
//#endregion
//#region ../../node_modules/d3-scale/src/tickFormat.js
function wy(e, t, n, r) {
	var i = C_(e, t, n), a;
	switch (r = oy(r ?? ",f"), r.type) {
		case "s":
			var o = Math.max(Math.abs(e), Math.abs(t));
			return r.precision == null && !isNaN(a = Sy(i, o)) && (r.precision = a), yy(r, o);
		case "":
		case "e":
		case "g":
		case "p":
		case "r":
			r.precision == null && !isNaN(a = Cy(i, Math.max(Math.abs(e), Math.abs(t)))) && (r.precision = a - (r.type === "e"));
			break;
		case "f":
		case "%":
			r.precision == null && !isNaN(a = xy(i)) && (r.precision = a - (r.type === "%") * 2);
			break;
	}
	return vy(r);
}
//#endregion
//#region ../../node_modules/d3-scale/src/linear.js
function Ty(e) {
	var t = e.domain;
	return e.ticks = function(e) {
		var n = t();
		return x_(n[0], n[n.length - 1], e ?? 10);
	}, e.tickFormat = function(e, n) {
		var r = t();
		return wy(r[0], r[r.length - 1], e ?? 10, n);
	}, e.nice = function(n) {
		n ??= 10;
		var r = t(), i = 0, a = r.length - 1, o = r[i], s = r[a], c, l, u = 10;
		for (s < o && (l = o, o = s, s = l, l = i, i = a, a = l); u-- > 0;) {
			if (l = S_(o, s, n), l === c) return r[i] = o, r[a] = s, t(r);
			if (l > 0) o = Math.floor(o / l) * l, s = Math.ceil(s / l) * l;
			else if (l < 0) o = Math.ceil(o * l) / l, s = Math.floor(s * l) / l;
			else break;
			c = l;
		}
		return e;
	}, e;
}
function Ey() {
	var e = $v();
	return e.copy = function() {
		return Zv(e, Ey());
	}, j_.apply(e, arguments), Ty(e);
}
//#endregion
//#region ../../node_modules/d3-scale/src/identity.js
function Dy(e) {
	var t;
	function n(e) {
		return e == null || isNaN(e = +e) ? t : e;
	}
	return n.invert = n, n.domain = n.range = function(t) {
		return arguments.length ? (e = Array.from(t, Wv), n) : e.slice();
	}, n.unknown = function(e) {
		return arguments.length ? (t = e, n) : t;
	}, n.copy = function() {
		return Dy(e).unknown(t);
	}, e = arguments.length ? Array.from(e, Wv) : [0, 1], Ty(n);
}
//#endregion
//#region ../../node_modules/d3-scale/src/nice.js
function Oy(e, t) {
	e = e.slice();
	var n = 0, r = e.length - 1, i = e[n], a = e[r], o;
	return a < i && (o = n, n = r, r = o, o = i, i = a, a = o), e[n] = t.floor(i), e[r] = t.ceil(a), e;
}
//#endregion
//#region ../../node_modules/d3-scale/src/log.js
function ky(e) {
	return Math.log(e);
}
function Ay(e) {
	return Math.exp(e);
}
function jy(e) {
	return -Math.log(-e);
}
function My(e) {
	return -Math.exp(-e);
}
function Ny(e) {
	return isFinite(e) ? +("1e" + e) : e < 0 ? 0 : e;
}
function Py(e) {
	return e === 10 ? Ny : e === Math.E ? Math.exp : (t) => e ** +t;
}
function Fy(e) {
	return e === Math.E ? Math.log : e === 10 && Math.log10 || e === 2 && Math.log2 || (e = Math.log(e), (t) => Math.log(t) / e);
}
function Iy(e) {
	return (t, n) => -e(-t, n);
}
function Ly(e) {
	let t = e(ky, Ay), n = t.domain, r = 10, i, a;
	function o() {
		return i = Fy(r), a = Py(r), n()[0] < 0 ? (i = Iy(i), a = Iy(a), e(jy, My)) : e(ky, Ay), t;
	}
	return t.base = function(e) {
		return arguments.length ? (r = +e, o()) : r;
	}, t.domain = function(e) {
		return arguments.length ? (n(e), o()) : n();
	}, t.ticks = (e) => {
		let t = n(), o = t[0], s = t[t.length - 1], c = s < o;
		c && ([o, s] = [s, o]);
		let l = i(o), u = i(s), d, f, p = e == null ? 10 : +e, m = [];
		if (!(r % 1) && u - l < p) {
			if (l = Math.floor(l), u = Math.ceil(u), o > 0) {
				for (; l <= u; ++l) for (d = 1; d < r; ++d) if (f = l < 0 ? d / a(-l) : d * a(l), !(f < o)) {
					if (f > s) break;
					m.push(f);
				}
			} else for (; l <= u; ++l) for (d = r - 1; d >= 1; --d) if (f = l > 0 ? d / a(-l) : d * a(l), !(f < o)) {
				if (f > s) break;
				m.push(f);
			}
			m.length * 2 < p && (m = x_(o, s, p));
		} else m = x_(l, u, Math.min(u - l, p)).map(a);
		return c ? m.reverse() : m;
	}, t.tickFormat = (e, n) => {
		if (e ??= 10, n ??= r === 10 ? "s" : ",", typeof n != "function" && (!(r % 1) && (n = oy(n)).precision == null && (n.trim = !0), n = vy(n)), e === Infinity) return n;
		let o = Math.max(1, r * e / t.ticks().length);
		return (e) => {
			let t = e / a(Math.round(i(e)));
			return t * r < r - .5 && (t *= r), t <= o ? n(e) : "";
		};
	}, t.nice = () => n(Oy(n(), {
		floor: (e) => a(Math.floor(i(e))),
		ceil: (e) => a(Math.ceil(i(e)))
	})), t;
}
function Ry() {
	let e = Ly(Qv()).domain([1, 10]);
	return e.copy = () => Zv(e, Ry()).base(e.base()), j_.apply(e, arguments), e;
}
//#endregion
//#region ../../node_modules/d3-scale/src/symlog.js
function zy(e) {
	return function(t) {
		return Math.sign(t) * Math.log1p(Math.abs(t / e));
	};
}
function By(e) {
	return function(t) {
		return Math.sign(t) * Math.expm1(Math.abs(t)) * e;
	};
}
function Vy(e) {
	var t = 1, n = e(zy(t), By(t));
	return n.constant = function(n) {
		return arguments.length ? e(zy(t = +n), By(t)) : t;
	}, Ty(n);
}
function Hy() {
	var e = Vy(Qv());
	return e.copy = function() {
		return Zv(e, Hy()).constant(e.constant());
	}, j_.apply(e, arguments);
}
//#endregion
//#region ../../node_modules/d3-scale/src/pow.js
function Uy(e) {
	return function(t) {
		return t < 0 ? -((-t) ** +e) : t ** +e;
	};
}
function Wy(e) {
	return e < 0 ? -Math.sqrt(-e) : Math.sqrt(e);
}
function Gy(e) {
	return e < 0 ? -e * e : e * e;
}
function Ky(e) {
	var t = e(Kv, Kv), n = 1;
	function r() {
		return n === 1 ? e(Kv, Kv) : n === .5 ? e(Wy, Gy) : e(Uy(n), Uy(1 / n));
	}
	return t.exponent = function(e) {
		return arguments.length ? (n = +e, r()) : n;
	}, Ty(t);
}
function qy() {
	var e = Ky(Qv());
	return e.copy = function() {
		return Zv(e, qy()).exponent(e.exponent());
	}, j_.apply(e, arguments), e;
}
function Jy() {
	return qy.apply(null, arguments).exponent(.5);
}
//#endregion
//#region ../../node_modules/d3-scale/src/radial.js
function Yy(e) {
	return Math.sign(e) * e * e;
}
function Xy(e) {
	return Math.sign(e) * Math.sqrt(Math.abs(e));
}
function Zy() {
	var e = $v(), t = [0, 1], n = !1, r;
	function i(t) {
		var i = Xy(e(t));
		return isNaN(i) ? r : n ? Math.round(i) : i;
	}
	return i.invert = function(t) {
		return e.invert(Yy(t));
	}, i.domain = function(t) {
		return arguments.length ? (e.domain(t), i) : e.domain();
	}, i.range = function(n) {
		return arguments.length ? (e.range((t = Array.from(n, Wv)).map(Yy)), i) : t.slice();
	}, i.rangeRound = function(e) {
		return i.range(e).round(!0);
	}, i.round = function(e) {
		return arguments.length ? (n = !!e, i) : n;
	}, i.clamp = function(t) {
		return arguments.length ? (e.clamp(t), i) : e.clamp();
	}, i.unknown = function(e) {
		return arguments.length ? (r = e, i) : r;
	}, i.copy = function() {
		return Zy(e.domain(), t).round(n).clamp(e.clamp()).unknown(r);
	}, j_.apply(i, arguments), Ty(i);
}
//#endregion
//#region ../../node_modules/d3-scale/src/quantile.js
function Qy() {
	var e = [], t = [], n = [], r;
	function i() {
		var r = 0, i = Math.max(1, t.length);
		for (n = Array(i - 1); ++r < i;) n[r - 1] = k_(e, r / i);
		return a;
	}
	function a(e) {
		return e == null || isNaN(e = +e) ? r : t[l_(n, e)];
	}
	return a.invertExtent = function(r) {
		var i = t.indexOf(r);
		return i < 0 ? [NaN, NaN] : [i > 0 ? n[i - 1] : e[0], i < n.length ? n[i] : e[e.length - 1]];
	}, a.domain = function(t) {
		if (!arguments.length) return e.slice();
		e = [];
		for (let n of t) n != null && !isNaN(n = +n) && e.push(n);
		return e.sort(n_), i();
	}, a.range = function(e) {
		return arguments.length ? (t = Array.from(e), i()) : t.slice();
	}, a.unknown = function(e) {
		return arguments.length ? (r = e, a) : r;
	}, a.quantiles = function() {
		return n.slice();
	}, a.copy = function() {
		return Qy().domain(e).range(t).unknown(r);
	}, j_.apply(a, arguments);
}
//#endregion
//#region ../../node_modules/d3-scale/src/quantize.js
function $y() {
	var e = 0, t = 1, n = 1, r = [.5], i = [0, 1], a;
	function o(e) {
		return e != null && e <= e ? i[l_(r, e, 0, n)] : a;
	}
	function s() {
		var i = -1;
		for (r = Array(n); ++i < n;) r[i] = ((i + 1) * t - (i - n) * e) / (n + 1);
		return o;
	}
	return o.domain = function(n) {
		return arguments.length ? ([e, t] = n, e = +e, t = +t, s()) : [e, t];
	}, o.range = function(e) {
		return arguments.length ? (n = (i = Array.from(e)).length - 1, s()) : i.slice();
	}, o.invertExtent = function(a) {
		var o = i.indexOf(a);
		return o < 0 ? [NaN, NaN] : o < 1 ? [e, r[0]] : o >= n ? [r[n - 1], t] : [r[o - 1], r[o]];
	}, o.unknown = function(e) {
		return arguments.length && (a = e), o;
	}, o.thresholds = function() {
		return r.slice();
	}, o.copy = function() {
		return $y().domain([e, t]).range(i).unknown(a);
	}, j_.apply(Ty(o), arguments);
}
//#endregion
//#region ../../node_modules/d3-scale/src/threshold.js
function eb() {
	var e = [.5], t = [0, 1], n, r = 1;
	function i(i) {
		return i != null && i <= i ? t[l_(e, i, 0, r)] : n;
	}
	return i.domain = function(n) {
		return arguments.length ? (e = Array.from(n), r = Math.min(e.length, t.length - 1), i) : e.slice();
	}, i.range = function(n) {
		return arguments.length ? (t = Array.from(n), r = Math.min(e.length, t.length - 1), i) : t.slice();
	}, i.invertExtent = function(n) {
		var r = t.indexOf(n);
		return [e[r - 1], e[r]];
	}, i.unknown = function(e) {
		return arguments.length ? (n = e, i) : n;
	}, i.copy = function() {
		return eb().domain(e).range(t).unknown(n);
	}, j_.apply(i, arguments);
}
//#endregion
//#region ../../node_modules/d3-time/src/interval.js
var tb = /* @__PURE__ */ new Date(), nb = /* @__PURE__ */ new Date();
function rb(e, t, n, r) {
	function i(t) {
		return e(t = arguments.length === 0 ? /* @__PURE__ */ new Date() : /* @__PURE__ */ new Date(+t)), t;
	}
	return i.floor = (t) => (e(t = /* @__PURE__ */ new Date(+t)), t), i.ceil = (n) => (e(n = /* @__PURE__ */ new Date(n - 1)), t(n, 1), e(n), n), i.round = (e) => {
		let t = i(e), n = i.ceil(e);
		return e - t < n - e ? t : n;
	}, i.offset = (e, n) => (t(e = /* @__PURE__ */ new Date(+e), n == null ? 1 : Math.floor(n)), e), i.range = (n, r, a) => {
		let o = [];
		if (n = i.ceil(n), a = a == null ? 1 : Math.floor(a), !(n < r) || !(a > 0)) return o;
		let s;
		do
			o.push(s = /* @__PURE__ */ new Date(+n)), t(n, a), e(n);
		while (s < n && n < r);
		return o;
	}, i.filter = (n) => rb((t) => {
		if (t >= t) for (; e(t), !n(t);) t.setTime(t - 1);
	}, (e, r) => {
		if (e >= e) if (r < 0) for (; ++r <= 0;) for (; t(e, -1), !n(e););
		else for (; --r >= 0;) for (; t(e, 1), !n(e););
	}), n && (i.count = (t, r) => (tb.setTime(+t), nb.setTime(+r), e(tb), e(nb), Math.floor(n(tb, nb))), i.every = (e) => (e = Math.floor(e), !isFinite(e) || !(e > 0) ? null : e > 1 ? i.filter(r ? (t) => r(t) % e === 0 : (t) => i.count(0, t) % e === 0) : i)), i;
}
//#endregion
//#region ../../node_modules/d3-time/src/millisecond.js
var ib = rb(() => {}, (e, t) => {
	e.setTime(+e + t);
}, (e, t) => t - e);
ib.every = (e) => (e = Math.floor(e), !isFinite(e) || !(e > 0) ? null : e > 1 ? rb((t) => {
	t.setTime(Math.floor(t / e) * e);
}, (t, n) => {
	t.setTime(+t + n * e);
}, (t, n) => (n - t) / e) : ib), ib.range;
//#endregion
//#region ../../node_modules/d3-time/src/duration.js
var ab = 1e3, ob = ab * 60, sb = ob * 60, cb = sb * 24, lb = cb * 7, ub = cb * 30, db = cb * 365, fb = rb((e) => {
	e.setTime(e - e.getMilliseconds());
}, (e, t) => {
	e.setTime(+e + t * ab);
}, (e, t) => (t - e) / ab, (e) => e.getUTCSeconds());
fb.range;
//#endregion
//#region ../../node_modules/d3-time/src/minute.js
var pb = rb((e) => {
	e.setTime(e - e.getMilliseconds() - e.getSeconds() * ab);
}, (e, t) => {
	e.setTime(+e + t * ob);
}, (e, t) => (t - e) / ob, (e) => e.getMinutes());
pb.range;
var mb = rb((e) => {
	e.setUTCSeconds(0, 0);
}, (e, t) => {
	e.setTime(+e + t * ob);
}, (e, t) => (t - e) / ob, (e) => e.getUTCMinutes());
mb.range;
//#endregion
//#region ../../node_modules/d3-time/src/hour.js
var hb = rb((e) => {
	e.setTime(e - e.getMilliseconds() - e.getSeconds() * ab - e.getMinutes() * ob);
}, (e, t) => {
	e.setTime(+e + t * sb);
}, (e, t) => (t - e) / sb, (e) => e.getHours());
hb.range;
var gb = rb((e) => {
	e.setUTCMinutes(0, 0, 0);
}, (e, t) => {
	e.setTime(+e + t * sb);
}, (e, t) => (t - e) / sb, (e) => e.getUTCHours());
gb.range;
//#endregion
//#region ../../node_modules/d3-time/src/day.js
var _b = rb((e) => e.setHours(0, 0, 0, 0), (e, t) => e.setDate(e.getDate() + t), (e, t) => (t - e - (t.getTimezoneOffset() - e.getTimezoneOffset()) * ob) / cb, (e) => e.getDate() - 1);
_b.range;
var vb = rb((e) => {
	e.setUTCHours(0, 0, 0, 0);
}, (e, t) => {
	e.setUTCDate(e.getUTCDate() + t);
}, (e, t) => (t - e) / cb, (e) => e.getUTCDate() - 1);
vb.range;
var yb = rb((e) => {
	e.setUTCHours(0, 0, 0, 0);
}, (e, t) => {
	e.setUTCDate(e.getUTCDate() + t);
}, (e, t) => (t - e) / cb, (e) => Math.floor(e / cb));
yb.range;
//#endregion
//#region ../../node_modules/d3-time/src/week.js
function bb(e) {
	return rb((t) => {
		t.setDate(t.getDate() - (t.getDay() + 7 - e) % 7), t.setHours(0, 0, 0, 0);
	}, (e, t) => {
		e.setDate(e.getDate() + t * 7);
	}, (e, t) => (t - e - (t.getTimezoneOffset() - e.getTimezoneOffset()) * ob) / lb);
}
var xb = bb(0), Sb = bb(1), Cb = bb(2), wb = bb(3), Tb = bb(4), Eb = bb(5), Db = bb(6);
xb.range, Sb.range, Cb.range, wb.range, Tb.range, Eb.range, Db.range;
function Ob(e) {
	return rb((t) => {
		t.setUTCDate(t.getUTCDate() - (t.getUTCDay() + 7 - e) % 7), t.setUTCHours(0, 0, 0, 0);
	}, (e, t) => {
		e.setUTCDate(e.getUTCDate() + t * 7);
	}, (e, t) => (t - e) / lb);
}
var kb = Ob(0), Ab = Ob(1), jb = Ob(2), Mb = Ob(3), Nb = Ob(4), Pb = Ob(5), Fb = Ob(6);
kb.range, Ab.range, jb.range, Mb.range, Nb.range, Pb.range, Fb.range;
//#endregion
//#region ../../node_modules/d3-time/src/month.js
var Ib = rb((e) => {
	e.setDate(1), e.setHours(0, 0, 0, 0);
}, (e, t) => {
	e.setMonth(e.getMonth() + t);
}, (e, t) => t.getMonth() - e.getMonth() + (t.getFullYear() - e.getFullYear()) * 12, (e) => e.getMonth());
Ib.range;
var Lb = rb((e) => {
	e.setUTCDate(1), e.setUTCHours(0, 0, 0, 0);
}, (e, t) => {
	e.setUTCMonth(e.getUTCMonth() + t);
}, (e, t) => t.getUTCMonth() - e.getUTCMonth() + (t.getUTCFullYear() - e.getUTCFullYear()) * 12, (e) => e.getUTCMonth());
Lb.range;
//#endregion
//#region ../../node_modules/d3-time/src/year.js
var Rb = rb((e) => {
	e.setMonth(0, 1), e.setHours(0, 0, 0, 0);
}, (e, t) => {
	e.setFullYear(e.getFullYear() + t);
}, (e, t) => t.getFullYear() - e.getFullYear(), (e) => e.getFullYear());
Rb.every = (e) => !isFinite(e = Math.floor(e)) || !(e > 0) ? null : rb((t) => {
	t.setFullYear(Math.floor(t.getFullYear() / e) * e), t.setMonth(0, 1), t.setHours(0, 0, 0, 0);
}, (t, n) => {
	t.setFullYear(t.getFullYear() + n * e);
}), Rb.range;
var zb = rb((e) => {
	e.setUTCMonth(0, 1), e.setUTCHours(0, 0, 0, 0);
}, (e, t) => {
	e.setUTCFullYear(e.getUTCFullYear() + t);
}, (e, t) => t.getUTCFullYear() - e.getUTCFullYear(), (e) => e.getUTCFullYear());
zb.every = (e) => !isFinite(e = Math.floor(e)) || !(e > 0) ? null : rb((t) => {
	t.setUTCFullYear(Math.floor(t.getUTCFullYear() / e) * e), t.setUTCMonth(0, 1), t.setUTCHours(0, 0, 0, 0);
}, (t, n) => {
	t.setUTCFullYear(t.getUTCFullYear() + n * e);
}), zb.range;
//#endregion
//#region ../../node_modules/d3-time/src/ticks.js
function Bb(e, t, n, r, i, a) {
	let o = [
		[
			fb,
			1,
			ab
		],
		[
			fb,
			5,
			5 * ab
		],
		[
			fb,
			15,
			15 * ab
		],
		[
			fb,
			30,
			30 * ab
		],
		[
			a,
			1,
			ob
		],
		[
			a,
			5,
			5 * ob
		],
		[
			a,
			15,
			15 * ob
		],
		[
			a,
			30,
			30 * ob
		],
		[
			i,
			1,
			sb
		],
		[
			i,
			3,
			3 * sb
		],
		[
			i,
			6,
			6 * sb
		],
		[
			i,
			12,
			12 * sb
		],
		[
			r,
			1,
			cb
		],
		[
			r,
			2,
			2 * cb
		],
		[
			n,
			1,
			lb
		],
		[
			t,
			1,
			ub
		],
		[
			t,
			3,
			3 * ub
		],
		[
			e,
			1,
			db
		]
	];
	function s(e, t, n) {
		let r = t < e;
		r && ([e, t] = [t, e]);
		let i = n && typeof n.range == "function" ? n : c(e, t, n), a = i ? i.range(e, +t + 1) : [];
		return r ? a.reverse() : a;
	}
	function c(t, n, r) {
		let i = Math.abs(n - t) / r, a = i_(([, , e]) => e).right(o, i);
		if (a === o.length) return e.every(C_(t / db, n / db, r));
		if (a === 0) return ib.every(Math.max(C_(t, n, r), 1));
		let [s, c] = o[i / o[a - 1][2] < o[a][2] / i ? a - 1 : a];
		return s.every(c);
	}
	return [s, c];
}
var [Vb, Hb] = Bb(zb, Lb, kb, yb, gb, mb), [Ub, Wb] = Bb(Rb, Ib, xb, _b, hb, pb);
//#endregion
//#region ../../node_modules/d3-time-format/src/locale.js
function Gb(e) {
	if (0 <= e.y && e.y < 100) {
		var t = new Date(-1, e.m, e.d, e.H, e.M, e.S, e.L);
		return t.setFullYear(e.y), t;
	}
	return new Date(e.y, e.m, e.d, e.H, e.M, e.S, e.L);
}
function Kb(e) {
	if (0 <= e.y && e.y < 100) {
		var t = new Date(Date.UTC(-1, e.m, e.d, e.H, e.M, e.S, e.L));
		return t.setUTCFullYear(e.y), t;
	}
	return new Date(Date.UTC(e.y, e.m, e.d, e.H, e.M, e.S, e.L));
}
function qb(e, t, n) {
	return {
		y: e,
		m: t,
		d: n,
		H: 0,
		M: 0,
		S: 0,
		L: 0
	};
}
function Jb(e) {
	var t = e.dateTime, n = e.date, r = e.time, i = e.periods, a = e.days, o = e.shortDays, s = e.months, c = e.shortMonths, l = ex(i), u = tx(i), d = ex(a), f = tx(a), p = ex(o), m = tx(o), h = ex(s), g = tx(s), _ = ex(c), v = tx(c), y = {
		a: M,
		A: te,
		b: ne,
		B: N,
		c: null,
		d: Sx,
		e: Sx,
		f: Dx,
		g: Rx,
		G: Bx,
		H: Cx,
		I: wx,
		j: Tx,
		L: Ex,
		m: Ox,
		M: kx,
		p: re,
		q: ie,
		Q: lS,
		s: uS,
		S: Ax,
		u: jx,
		U: Mx,
		V: Px,
		w: Fx,
		W: Ix,
		x: null,
		X: null,
		y: Lx,
		Y: zx,
		Z: Vx,
		"%": cS
	}, b = {
		a: P,
		A: ae,
		b: F,
		B: oe,
		c: null,
		d: Hx,
		e: Hx,
		f: qx,
		g: iS,
		G: oS,
		H: Ux,
		I: Wx,
		j: Gx,
		L: Kx,
		m: Jx,
		M: Yx,
		p: se,
		q: ce,
		Q: lS,
		s: uS,
		S: Xx,
		u: Zx,
		U: Qx,
		V: eS,
		w: tS,
		W: nS,
		x: null,
		X: null,
		y: rS,
		Y: aS,
		Z: sS,
		"%": cS
	}, x = {
		a: E,
		A: D,
		b: O,
		B: k,
		c: ee,
		d: fx,
		e: fx,
		f: vx,
		g: cx,
		G: sx,
		H: mx,
		I: mx,
		j: px,
		L: _x,
		m: dx,
		M: hx,
		p: T,
		q: ux,
		Q: bx,
		s: xx,
		S: gx,
		u: rx,
		U: ix,
		V: ax,
		w: nx,
		W: ox,
		x: A,
		X: j,
		y: cx,
		Y: sx,
		Z: lx,
		"%": yx
	};
	y.x = S(n, y), y.X = S(r, y), y.c = S(t, y), b.x = S(n, b), b.X = S(r, b), b.c = S(t, b);
	function S(e, t) {
		return function(n) {
			var r = [], i = -1, a = 0, o = e.length, s, c, l;
			for (n instanceof Date || (n = /* @__PURE__ */ new Date(+n)); ++i < o;) e.charCodeAt(i) === 37 && (r.push(e.slice(a, i)), (c = Yb[s = e.charAt(++i)]) == null ? c = s === "e" ? " " : "0" : s = e.charAt(++i), (l = t[s]) && (s = l(n, c)), r.push(s), a = i + 1);
			return r.push(e.slice(a, i)), r.join("");
		};
	}
	function C(e, t) {
		return function(n) {
			var r = qb(1900, void 0, 1), i = w(r, e, n += "", 0), a, o;
			if (i != n.length) return null;
			if ("Q" in r) return new Date(r.Q);
			if ("s" in r) return new Date(r.s * 1e3 + ("L" in r ? r.L : 0));
			if (t && !("Z" in r) && (r.Z = 0), "p" in r && (r.H = r.H % 12 + r.p * 12), r.m === void 0 && (r.m = "q" in r ? r.q : 0), "V" in r) {
				if (r.V < 1 || r.V > 53) return null;
				"w" in r || (r.w = 1), "Z" in r ? (a = Kb(qb(r.y, 0, 1)), o = a.getUTCDay(), a = o > 4 || o === 0 ? Ab.ceil(a) : Ab(a), a = vb.offset(a, (r.V - 1) * 7), r.y = a.getUTCFullYear(), r.m = a.getUTCMonth(), r.d = a.getUTCDate() + (r.w + 6) % 7) : (a = Gb(qb(r.y, 0, 1)), o = a.getDay(), a = o > 4 || o === 0 ? Sb.ceil(a) : Sb(a), a = _b.offset(a, (r.V - 1) * 7), r.y = a.getFullYear(), r.m = a.getMonth(), r.d = a.getDate() + (r.w + 6) % 7);
			} else ("W" in r || "U" in r) && ("w" in r || (r.w = "u" in r ? r.u % 7 : +("W" in r)), o = "Z" in r ? Kb(qb(r.y, 0, 1)).getUTCDay() : Gb(qb(r.y, 0, 1)).getDay(), r.m = 0, r.d = "W" in r ? (r.w + 6) % 7 + r.W * 7 - (o + 5) % 7 : r.w + r.U * 7 - (o + 6) % 7);
			return "Z" in r ? (r.H += r.Z / 100 | 0, r.M += r.Z % 100, Kb(r)) : Gb(r);
		};
	}
	function w(e, t, n, r) {
		for (var i = 0, a = t.length, o = n.length, s, c; i < a;) {
			if (r >= o) return -1;
			if (s = t.charCodeAt(i++), s === 37) {
				if (s = t.charAt(i++), c = x[s in Yb ? t.charAt(i++) : s], !c || (r = c(e, n, r)) < 0) return -1;
			} else if (s != n.charCodeAt(r++)) return -1;
		}
		return r;
	}
	function T(e, t, n) {
		var r = l.exec(t.slice(n));
		return r ? (e.p = u.get(r[0].toLowerCase()), n + r[0].length) : -1;
	}
	function E(e, t, n) {
		var r = p.exec(t.slice(n));
		return r ? (e.w = m.get(r[0].toLowerCase()), n + r[0].length) : -1;
	}
	function D(e, t, n) {
		var r = d.exec(t.slice(n));
		return r ? (e.w = f.get(r[0].toLowerCase()), n + r[0].length) : -1;
	}
	function O(e, t, n) {
		var r = _.exec(t.slice(n));
		return r ? (e.m = v.get(r[0].toLowerCase()), n + r[0].length) : -1;
	}
	function k(e, t, n) {
		var r = h.exec(t.slice(n));
		return r ? (e.m = g.get(r[0].toLowerCase()), n + r[0].length) : -1;
	}
	function ee(e, n, r) {
		return w(e, t, n, r);
	}
	function A(e, t, r) {
		return w(e, n, t, r);
	}
	function j(e, t, n) {
		return w(e, r, t, n);
	}
	function M(e) {
		return o[e.getDay()];
	}
	function te(e) {
		return a[e.getDay()];
	}
	function ne(e) {
		return c[e.getMonth()];
	}
	function N(e) {
		return s[e.getMonth()];
	}
	function re(e) {
		return i[+(e.getHours() >= 12)];
	}
	function ie(e) {
		return 1 + ~~(e.getMonth() / 3);
	}
	function P(e) {
		return o[e.getUTCDay()];
	}
	function ae(e) {
		return a[e.getUTCDay()];
	}
	function F(e) {
		return c[e.getUTCMonth()];
	}
	function oe(e) {
		return s[e.getUTCMonth()];
	}
	function se(e) {
		return i[+(e.getUTCHours() >= 12)];
	}
	function ce(e) {
		return 1 + ~~(e.getUTCMonth() / 3);
	}
	return {
		format: function(e) {
			var t = S(e += "", y);
			return t.toString = function() {
				return e;
			}, t;
		},
		parse: function(e) {
			var t = C(e += "", !1);
			return t.toString = function() {
				return e;
			}, t;
		},
		utcFormat: function(e) {
			var t = S(e += "", b);
			return t.toString = function() {
				return e;
			}, t;
		},
		utcParse: function(e) {
			var t = C(e += "", !0);
			return t.toString = function() {
				return e;
			}, t;
		}
	};
}
var Yb = {
	"-": "",
	_: " ",
	0: "0"
}, Xb = /^\s*\d+/, Zb = /^%/, Qb = /[\\^$*+?|[\]().{}]/g;
function $(e, t, n) {
	var r = e < 0 ? "-" : "", i = (r ? -e : e) + "", a = i.length;
	return r + (a < n ? Array(n - a + 1).join(t) + i : i);
}
function $b(e) {
	return e.replace(Qb, "\\$&");
}
function ex(e) {
	return RegExp("^(?:" + e.map($b).join("|") + ")", "i");
}
function tx(e) {
	return new Map(e.map((e, t) => [e.toLowerCase(), t]));
}
function nx(e, t, n) {
	var r = Xb.exec(t.slice(n, n + 1));
	return r ? (e.w = +r[0], n + r[0].length) : -1;
}
function rx(e, t, n) {
	var r = Xb.exec(t.slice(n, n + 1));
	return r ? (e.u = +r[0], n + r[0].length) : -1;
}
function ix(e, t, n) {
	var r = Xb.exec(t.slice(n, n + 2));
	return r ? (e.U = +r[0], n + r[0].length) : -1;
}
function ax(e, t, n) {
	var r = Xb.exec(t.slice(n, n + 2));
	return r ? (e.V = +r[0], n + r[0].length) : -1;
}
function ox(e, t, n) {
	var r = Xb.exec(t.slice(n, n + 2));
	return r ? (e.W = +r[0], n + r[0].length) : -1;
}
function sx(e, t, n) {
	var r = Xb.exec(t.slice(n, n + 4));
	return r ? (e.y = +r[0], n + r[0].length) : -1;
}
function cx(e, t, n) {
	var r = Xb.exec(t.slice(n, n + 2));
	return r ? (e.y = +r[0] + (+r[0] > 68 ? 1900 : 2e3), n + r[0].length) : -1;
}
function lx(e, t, n) {
	var r = /^(Z)|([+-]\d\d)(?::?(\d\d))?/.exec(t.slice(n, n + 6));
	return r ? (e.Z = r[1] ? 0 : -(r[2] + (r[3] || "00")), n + r[0].length) : -1;
}
function ux(e, t, n) {
	var r = Xb.exec(t.slice(n, n + 1));
	return r ? (e.q = r[0] * 3 - 3, n + r[0].length) : -1;
}
function dx(e, t, n) {
	var r = Xb.exec(t.slice(n, n + 2));
	return r ? (e.m = r[0] - 1, n + r[0].length) : -1;
}
function fx(e, t, n) {
	var r = Xb.exec(t.slice(n, n + 2));
	return r ? (e.d = +r[0], n + r[0].length) : -1;
}
function px(e, t, n) {
	var r = Xb.exec(t.slice(n, n + 3));
	return r ? (e.m = 0, e.d = +r[0], n + r[0].length) : -1;
}
function mx(e, t, n) {
	var r = Xb.exec(t.slice(n, n + 2));
	return r ? (e.H = +r[0], n + r[0].length) : -1;
}
function hx(e, t, n) {
	var r = Xb.exec(t.slice(n, n + 2));
	return r ? (e.M = +r[0], n + r[0].length) : -1;
}
function gx(e, t, n) {
	var r = Xb.exec(t.slice(n, n + 2));
	return r ? (e.S = +r[0], n + r[0].length) : -1;
}
function _x(e, t, n) {
	var r = Xb.exec(t.slice(n, n + 3));
	return r ? (e.L = +r[0], n + r[0].length) : -1;
}
function vx(e, t, n) {
	var r = Xb.exec(t.slice(n, n + 6));
	return r ? (e.L = Math.floor(r[0] / 1e3), n + r[0].length) : -1;
}
function yx(e, t, n) {
	var r = Zb.exec(t.slice(n, n + 1));
	return r ? n + r[0].length : -1;
}
function bx(e, t, n) {
	var r = Xb.exec(t.slice(n));
	return r ? (e.Q = +r[0], n + r[0].length) : -1;
}
function xx(e, t, n) {
	var r = Xb.exec(t.slice(n));
	return r ? (e.s = +r[0], n + r[0].length) : -1;
}
function Sx(e, t) {
	return $(e.getDate(), t, 2);
}
function Cx(e, t) {
	return $(e.getHours(), t, 2);
}
function wx(e, t) {
	return $(e.getHours() % 12 || 12, t, 2);
}
function Tx(e, t) {
	return $(1 + _b.count(Rb(e), e), t, 3);
}
function Ex(e, t) {
	return $(e.getMilliseconds(), t, 3);
}
function Dx(e, t) {
	return Ex(e, t) + "000";
}
function Ox(e, t) {
	return $(e.getMonth() + 1, t, 2);
}
function kx(e, t) {
	return $(e.getMinutes(), t, 2);
}
function Ax(e, t) {
	return $(e.getSeconds(), t, 2);
}
function jx(e) {
	var t = e.getDay();
	return t === 0 ? 7 : t;
}
function Mx(e, t) {
	return $(xb.count(Rb(e) - 1, e), t, 2);
}
function Nx(e) {
	var t = e.getDay();
	return t >= 4 || t === 0 ? Tb(e) : Tb.ceil(e);
}
function Px(e, t) {
	return e = Nx(e), $(Tb.count(Rb(e), e) + (Rb(e).getDay() === 4), t, 2);
}
function Fx(e) {
	return e.getDay();
}
function Ix(e, t) {
	return $(Sb.count(Rb(e) - 1, e), t, 2);
}
function Lx(e, t) {
	return $(e.getFullYear() % 100, t, 2);
}
function Rx(e, t) {
	return e = Nx(e), $(e.getFullYear() % 100, t, 2);
}
function zx(e, t) {
	return $(e.getFullYear() % 1e4, t, 4);
}
function Bx(e, t) {
	var n = e.getDay();
	return e = n >= 4 || n === 0 ? Tb(e) : Tb.ceil(e), $(e.getFullYear() % 1e4, t, 4);
}
function Vx(e) {
	var t = e.getTimezoneOffset();
	return (t > 0 ? "-" : (t *= -1, "+")) + $(t / 60 | 0, "0", 2) + $(t % 60, "0", 2);
}
function Hx(e, t) {
	return $(e.getUTCDate(), t, 2);
}
function Ux(e, t) {
	return $(e.getUTCHours(), t, 2);
}
function Wx(e, t) {
	return $(e.getUTCHours() % 12 || 12, t, 2);
}
function Gx(e, t) {
	return $(1 + vb.count(zb(e), e), t, 3);
}
function Kx(e, t) {
	return $(e.getUTCMilliseconds(), t, 3);
}
function qx(e, t) {
	return Kx(e, t) + "000";
}
function Jx(e, t) {
	return $(e.getUTCMonth() + 1, t, 2);
}
function Yx(e, t) {
	return $(e.getUTCMinutes(), t, 2);
}
function Xx(e, t) {
	return $(e.getUTCSeconds(), t, 2);
}
function Zx(e) {
	var t = e.getUTCDay();
	return t === 0 ? 7 : t;
}
function Qx(e, t) {
	return $(kb.count(zb(e) - 1, e), t, 2);
}
function $x(e) {
	var t = e.getUTCDay();
	return t >= 4 || t === 0 ? Nb(e) : Nb.ceil(e);
}
function eS(e, t) {
	return e = $x(e), $(Nb.count(zb(e), e) + (zb(e).getUTCDay() === 4), t, 2);
}
function tS(e) {
	return e.getUTCDay();
}
function nS(e, t) {
	return $(Ab.count(zb(e) - 1, e), t, 2);
}
function rS(e, t) {
	return $(e.getUTCFullYear() % 100, t, 2);
}
function iS(e, t) {
	return e = $x(e), $(e.getUTCFullYear() % 100, t, 2);
}
function aS(e, t) {
	return $(e.getUTCFullYear() % 1e4, t, 4);
}
function oS(e, t) {
	var n = e.getUTCDay();
	return e = n >= 4 || n === 0 ? Nb(e) : Nb.ceil(e), $(e.getUTCFullYear() % 1e4, t, 4);
}
function sS() {
	return "+0000";
}
function cS() {
	return "%";
}
function lS(e) {
	return +e;
}
function uS(e) {
	return Math.floor(e / 1e3);
}
//#endregion
//#region ../../node_modules/d3-time-format/src/defaultLocale.js
var dS, fS, pS;
mS({
	dateTime: "%x, %X",
	date: "%-m/%-d/%Y",
	time: "%-I:%M:%S %p",
	periods: ["AM", "PM"],
	days: [
		"Sunday",
		"Monday",
		"Tuesday",
		"Wednesday",
		"Thursday",
		"Friday",
		"Saturday"
	],
	shortDays: [
		"Sun",
		"Mon",
		"Tue",
		"Wed",
		"Thu",
		"Fri",
		"Sat"
	],
	months: [
		"January",
		"February",
		"March",
		"April",
		"May",
		"June",
		"July",
		"August",
		"September",
		"October",
		"November",
		"December"
	],
	shortMonths: [
		"Jan",
		"Feb",
		"Mar",
		"Apr",
		"May",
		"Jun",
		"Jul",
		"Aug",
		"Sep",
		"Oct",
		"Nov",
		"Dec"
	]
});
function mS(e) {
	return dS = Jb(e), fS = dS.format, dS.parse, pS = dS.utcFormat, dS.utcParse, dS;
}
//#endregion
//#region ../../node_modules/d3-scale/src/time.js
function hS(e) {
	return new Date(e);
}
function gS(e) {
	return e instanceof Date ? +e : +/* @__PURE__ */ new Date(+e);
}
function _S(e, t, n, r, i, a, o, s, c, l) {
	var u = $v(), d = u.invert, f = u.domain, p = l(".%L"), m = l(":%S"), h = l("%I:%M"), g = l("%I %p"), _ = l("%a %d"), v = l("%b %d"), y = l("%B"), b = l("%Y");
	function x(e) {
		return (c(e) < e ? p : s(e) < e ? m : o(e) < e ? h : a(e) < e ? g : r(e) < e ? i(e) < e ? _ : v : n(e) < e ? y : b)(e);
	}
	return u.invert = function(e) {
		return new Date(d(e));
	}, u.domain = function(e) {
		return arguments.length ? f(Array.from(e, gS)) : f().map(hS);
	}, u.ticks = function(t) {
		var n = f();
		return e(n[0], n[n.length - 1], t ?? 10);
	}, u.tickFormat = function(e, t) {
		return t == null ? x : l(t);
	}, u.nice = function(e) {
		var n = f();
		return (!e || typeof e.range != "function") && (e = t(n[0], n[n.length - 1], e ?? 10)), e ? f(Oy(n, e)) : u;
	}, u.copy = function() {
		return Zv(u, _S(e, t, n, r, i, a, o, s, c, l));
	}, u;
}
function vS() {
	return j_.apply(_S(Ub, Wb, Rb, Ib, xb, _b, hb, pb, fb, fS).domain([new Date(2e3, 0, 1), new Date(2e3, 0, 2)]), arguments);
}
//#endregion
//#region ../../node_modules/d3-scale/src/utcTime.js
function yS() {
	return j_.apply(_S(Vb, Hb, zb, Lb, kb, vb, gb, mb, fb, pS).domain([Date.UTC(2e3, 0, 1), Date.UTC(2e3, 0, 2)]), arguments);
}
//#endregion
//#region ../../node_modules/d3-scale/src/sequential.js
function bS() {
	var e = 0, t = 1, n, r, i, a, o = Kv, s = !1, c;
	function l(e) {
		return e == null || isNaN(e = +e) ? c : o(i === 0 ? .5 : (e = (a(e) - n) * i, s ? Math.max(0, Math.min(1, e)) : e));
	}
	l.domain = function(o) {
		return arguments.length ? ([e, t] = o, n = a(e = +e), r = a(t = +t), i = n === r ? 0 : 1 / (r - n), l) : [e, t];
	}, l.clamp = function(e) {
		return arguments.length ? (s = !!e, l) : s;
	}, l.interpolator = function(e) {
		return arguments.length ? (o = e, l) : o;
	};
	function u(e) {
		return function(t) {
			var n, r;
			return arguments.length ? ([n, r] = t, o = e(n, r), l) : [o(0), o(1)];
		};
	}
	return l.range = u(Bv), l.rangeRound = u(Vv), l.unknown = function(e) {
		return arguments.length ? (c = e, l) : c;
	}, function(o) {
		return a = o, n = o(e), r = o(t), i = n === r ? 0 : 1 / (r - n), l;
	};
}
function xS(e, t) {
	return t.domain(e.domain()).interpolator(e.interpolator()).clamp(e.clamp()).unknown(e.unknown());
}
function SS() {
	var e = Ty(bS()(Kv));
	return e.copy = function() {
		return xS(e, SS());
	}, M_.apply(e, arguments);
}
function CS() {
	var e = Ly(bS()).domain([1, 10]);
	return e.copy = function() {
		return xS(e, CS()).base(e.base());
	}, M_.apply(e, arguments);
}
function wS() {
	var e = Vy(bS());
	return e.copy = function() {
		return xS(e, wS()).constant(e.constant());
	}, M_.apply(e, arguments);
}
function TS() {
	var e = Ky(bS());
	return e.copy = function() {
		return xS(e, TS()).exponent(e.exponent());
	}, M_.apply(e, arguments);
}
function ES() {
	return TS.apply(null, arguments).exponent(.5);
}
//#endregion
//#region ../../node_modules/d3-scale/src/sequentialQuantile.js
function DS() {
	var e = [], t = Kv;
	function n(n) {
		if (n != null && !isNaN(n = +n)) return t((l_(e, n, 1) - 1) / (e.length - 1));
	}
	return n.domain = function(t) {
		if (!arguments.length) return e.slice();
		e = [];
		for (let n of t) n != null && !isNaN(n = +n) && e.push(n);
		return e.sort(n_), n;
	}, n.interpolator = function(e) {
		return arguments.length ? (t = e, n) : t;
	}, n.range = function() {
		return e.map((n, r) => t(r / (e.length - 1)));
	}, n.quantiles = function(t) {
		return Array.from({ length: t + 1 }, (n, r) => O_(e, r / t));
	}, n.copy = function() {
		return DS(t).domain(e);
	}, M_.apply(n, arguments);
}
//#endregion
//#region ../../node_modules/d3-scale/src/diverging.js
function OS() {
	var e = 0, t = .5, n = 1, r = 1, i, a, o, s, c, l = Kv, u, d = !1, f;
	function p(e) {
		return isNaN(e = +e) ? f : (e = .5 + ((e = +u(e)) - a) * (r * e < r * a ? s : c), l(d ? Math.max(0, Math.min(1, e)) : e));
	}
	p.domain = function(l) {
		return arguments.length ? ([e, t, n] = l, i = u(e = +e), a = u(t = +t), o = u(n = +n), s = i === a ? 0 : .5 / (a - i), c = a === o ? 0 : .5 / (o - a), r = a < i ? -1 : 1, p) : [
			e,
			t,
			n
		];
	}, p.clamp = function(e) {
		return arguments.length ? (d = !!e, p) : d;
	}, p.interpolator = function(e) {
		return arguments.length ? (l = e, p) : l;
	};
	function m(e) {
		return function(t) {
			var n, r, i;
			return arguments.length ? ([n, r, i] = t, l = Hv(e, [
				n,
				r,
				i
			]), p) : [
				l(0),
				l(.5),
				l(1)
			];
		};
	}
	return p.range = m(Bv), p.rangeRound = m(Vv), p.unknown = function(e) {
		return arguments.length ? (f = e, p) : f;
	}, function(l) {
		return u = l, i = l(e), a = l(t), o = l(n), s = i === a ? 0 : .5 / (a - i), c = a === o ? 0 : .5 / (o - a), r = a < i ? -1 : 1, p;
	};
}
function kS() {
	var e = Ty(OS()(Kv));
	return e.copy = function() {
		return xS(e, kS());
	}, M_.apply(e, arguments);
}
function AS() {
	var e = Ly(OS()).domain([
		.1,
		1,
		10
	]);
	return e.copy = function() {
		return xS(e, AS()).base(e.base());
	}, M_.apply(e, arguments);
}
function jS() {
	var e = Vy(OS());
	return e.copy = function() {
		return xS(e, jS()).constant(e.constant());
	}, M_.apply(e, arguments);
}
function MS() {
	var e = Ky(OS());
	return e.copy = function() {
		return xS(e, MS()).exponent(e.exponent());
	}, M_.apply(e, arguments);
}
function NS() {
	return MS.apply(null, arguments).exponent(.5);
}
//#endregion
//#region ../../node_modules/victory-vendor/es/d3-scale.js
var PS = /* @__PURE__ */ te({
	scaleBand: () => F_,
	scaleDiverging: () => kS,
	scaleDivergingLog: () => AS,
	scaleDivergingPow: () => MS,
	scaleDivergingSqrt: () => NS,
	scaleDivergingSymlog: () => jS,
	scaleIdentity: () => Dy,
	scaleImplicit: () => N_,
	scaleLinear: () => Ey,
	scaleLog: () => Ry,
	scaleOrdinal: () => P_,
	scalePoint: () => L_,
	scalePow: () => qy,
	scaleQuantile: () => Qy,
	scaleQuantize: () => $y,
	scaleRadial: () => Zy,
	scaleSequential: () => SS,
	scaleSequentialLog: () => CS,
	scaleSequentialPow: () => TS,
	scaleSequentialQuantile: () => DS,
	scaleSequentialSqrt: () => ES,
	scaleSequentialSymlog: () => wS,
	scaleSqrt: () => Jy,
	scaleSymlog: () => Hy,
	scaleThreshold: () => eb,
	scaleTime: () => vS,
	scaleUtc: () => yS,
	tickFormat: () => wy
});
//#endregion
//#region ../../node_modules/recharts/es6/state/selectors/combiners/combineConfiguredScale.js
function FS(e) {
	var t = PS;
	if (e in t && typeof t[e] == "function") return t[e]();
	var n = `scale${Bi(e)}`;
	if (n in t && typeof t[n] == "function") return t[n]();
}
function IS(e, t, n) {
	if (typeof e == "function") return e.copy().domain(t).range(n);
	if (e != null) {
		var r = FS(e);
		if (r != null) return r.domain(t).range(n), r;
	}
}
function LS(e, t, n, r) {
	if (!(n == null || r == null)) return typeof e.scale == "function" ? IS(e.scale, n, r) : IS(t, n, r);
}
//#endregion
//#region ../../node_modules/recharts/es6/state/selectors/combiners/combineRealScaleType.js
function RS(e) {
	return `scale${Bi(e)}`;
}
function zS(e) {
	return RS(e) in PS;
}
var BS = (e, t, n) => {
	if (e != null) {
		var { scale: r, type: i } = e;
		if (r === "auto") return i === "category" && n && (n.indexOf("LineChart") >= 0 || n.indexOf("AreaChart") >= 0 || n.indexOf("ComposedChart") >= 0 && !t) ? "point" : i === "category" ? "band" : "linear";
		if (typeof r == "string") return zS(r) ? r : "point";
	}
};
//#endregion
//#region ../../node_modules/recharts/es6/util/scale/createCategoricalInverse.js
function VS(e, t) {
	for (var n = 0, r = e.length, i = e[0] < e[e.length - 1]; n < r;) {
		var a = Math.floor((n + r) / 2);
		(i ? e[a] < t : e[a] > t) ? n = a + 1 : r = a;
	}
	return n;
}
function HS(e, t) {
	if (e) {
		var n = t ?? e.domain(), r = n.map((t) => e(t) ?? 0), i = e.range();
		if (!(n.length === 0 || i.length < 2)) return (e) => {
			var t = VS(r, e);
			if (t <= 0) return n[0];
			if (t >= n.length) return n[n.length - 1];
			var i = r[t - 1] ?? 0, a = r[t] ?? 0;
			return Math.abs(e - i) <= Math.abs(e - a) ? n[t - 1] : n[t];
		};
	}
}
//#endregion
//#region ../../node_modules/recharts/es6/state/selectors/combiners/combineInverseScaleFunction.js
function US(e) {
	if (e != null) return "invert" in e && typeof e.invert == "function" ? e.invert.bind(e) : HS(e, void 0);
}
//#endregion
//#region ../../node_modules/recharts/es6/state/selectors/axisSelectors.js
var WS = /* @__PURE__ */ N(Kh());
function GS(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function KS(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? GS(Object(n), !0).forEach(function(t) {
			qS(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : GS(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function qS(e, t, n) {
	return (t = JS(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function JS(e) {
	var t = YS(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function YS(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
var XS = [0, "auto"], ZS = {
	allowDataOverflow: !1,
	allowDecimals: !0,
	allowDuplicatedCategory: !0,
	angle: 0,
	dataKey: void 0,
	domain: void 0,
	height: 30,
	hide: !0,
	id: 0,
	includeHidden: !1,
	interval: "preserveEnd",
	minTickGap: 5,
	mirror: !1,
	name: void 0,
	orientation: "bottom",
	padding: {
		left: 0,
		right: 0
	},
	reversed: !1,
	scale: "auto",
	tick: !0,
	tickCount: 5,
	tickFormatter: void 0,
	ticks: void 0,
	type: "category",
	unit: void 0,
	niceTicks: "auto"
}, QS = (e, t) => e.cartesianAxis.xAxis[t], $S = (e, t) => QS(e, t) ?? ZS, eC = {
	allowDataOverflow: !1,
	allowDecimals: !0,
	allowDuplicatedCategory: !0,
	angle: 0,
	dataKey: void 0,
	domain: XS,
	hide: !0,
	id: 0,
	includeHidden: !1,
	interval: "preserveEnd",
	minTickGap: 5,
	mirror: !1,
	name: void 0,
	orientation: "left",
	padding: {
		top: 0,
		bottom: 0
	},
	reversed: !1,
	scale: "auto",
	tick: !0,
	tickCount: 5,
	tickFormatter: void 0,
	ticks: void 0,
	type: "number",
	unit: void 0,
	niceTicks: "auto",
	width: 60
}, tC = (e, t) => e.cartesianAxis.yAxis[t], nC = (e, t) => tC(e, t) ?? eC, rC = {
	domain: [0, "auto"],
	includeHidden: !1,
	reversed: !1,
	allowDataOverflow: !1,
	allowDuplicatedCategory: !1,
	dataKey: void 0,
	id: 0,
	name: "",
	range: [64, 64],
	scale: "auto",
	type: "number",
	unit: ""
}, iC = (e, t) => e.cartesianAxis.zAxis[t] ?? rC, aC = (e, t, n) => {
	switch (t) {
		case "xAxis": return $S(e, n);
		case "yAxis": return nC(e, n);
		case "zAxis": return iC(e, n);
		case "angleAxis": return Fg(e, n);
		case "radiusAxis": return Ig(e, n);
		default: throw Error(`Unexpected axis type: ${t}`);
	}
}, oC = (e, t, n) => {
	switch (t) {
		case "xAxis": return $S(e, n);
		case "yAxis": return nC(e, n);
		default: throw Error(`Unexpected axis type: ${t}`);
	}
}, sC = (e, t, n) => {
	switch (t) {
		case "xAxis": return $S(e, n);
		case "yAxis": return nC(e, n);
		case "angleAxis": return Fg(e, n);
		case "radiusAxis": return Ig(e, n);
		default: throw Error(`Unexpected axis type: ${t}`);
	}
}, cC = (e) => e.graphicalItems.cartesianItems.some((e) => e.type === "bar") || e.graphicalItems.polarItems.some((e) => e.type === "radialBar");
function lC(e, t) {
	return (n) => {
		switch (e) {
			case "xAxis": return "xAxisId" in n && n.xAxisId === t;
			case "yAxis": return "yAxisId" in n && n.yAxisId === t;
			case "zAxis": return "zAxisId" in n && n.zAxisId === t;
			case "angleAxis": return "angleAxisId" in n && n.angleAxisId === t;
			case "radiusAxis": return "radiusAxisId" in n && n.radiusAxisId === t;
			default: return !1;
		}
	};
}
var uC = (e) => e.graphicalItems.cartesianItems, dC = G([Wg, Gg], lC), fC = (e, t, n) => e.filter(n).filter((e) => t?.includeHidden === !0 ? !0 : !e.hide), pC = G([
	uC,
	aC,
	dC
], fC, { memoizeOptions: { resultEqualityCheck: Xg } }), mC = G([pC], (e) => e.filter((e) => e.type === "area" || e.type === "bar").filter(Jg)), hC = (e) => e.filter((e) => !("stackId" in e) || e.stackId === void 0), gC = G([pC], hC), _C = (e) => e.map((e) => e.data).filter(Boolean).flat(1), vC = G([pC], (e) => e.some((e) => !e.data)), yC = G([pC], _C, { memoizeOptions: { resultEqualityCheck: Xg } }), bC = (e, t) => {
	var { chartData: n = [], dataStartIndex: r, dataEndIndex: i } = t;
	return e.length > 0 ? e : n.slice(r, i + 1);
}, xC = G([yC, Yh], bC), SC = (e, t, n) => t?.dataKey == null ? n.length > 0 ? n.map((e) => e.dataKey).flatMap((t) => e.map((e) => ({ value: Y(e, t) }))) : e.map((e) => ({ value: e })) : e.map((e) => ({ value: Y(e, t.dataKey) })), CC = (e, t, n, r, i, a) => {
	var { chartData: o = [], dataStartIndex: s, dataEndIndex: c } = r, l = SC(e, t, n);
	return i && t?.dataKey != null && a.length > 0 ? [...o.slice(s, c + 1).map((e) => ({ value: Y(e, t.dataKey) })).filter((e) => e.value != null), ...l] : l;
}, wC = G([
	xC,
	aC,
	pC,
	Yh,
	vC,
	yC
], CC);
function TC(e) {
	if (Pi(e) || e instanceof Date) {
		var t = Number(e);
		if (J(t)) return t;
	}
}
function EC(e) {
	if (Array.isArray(e)) {
		var t = [TC(e[0]), TC(e[1])];
		return $h(t) ? t : void 0;
	}
	var n = TC(e);
	if (n != null) return [n, n];
}
function DC(e) {
	return e.map(TC).filter(Vi);
}
function OC(e, t) {
	var n = TC(e), r = TC(t);
	return n == null && r == null ? 0 : n == null ? -1 : r == null ? 1 : n - r;
}
var kC = G([wC], (e) => e?.map((e) => e.value).sort(OC));
function AC(e, t) {
	switch (e) {
		case "xAxis": return t.direction === "x";
		case "yAxis": return t.direction === "y";
		default: return !1;
	}
}
function jC(e, t, n) {
	if (!n || !n.length) return [];
	var r;
	if (typeof t == "number" && !Mi(t)) r = t;
	else if (Array.isArray(t)) {
		var i = DC(t);
		i.length > 0 && (r = Math.max(...i));
	}
	return r == null ? [] : DC(n.flatMap((t) => {
		var n = Y(e, t.dataKey), i, a;
		if (Array.isArray(n) ? [i, a] = n : i = a = n, !(!J(i) || !J(a))) return [r - i, r + a];
	}));
}
var MC = (e) => sC(e, Qg(e), $g(e)), NC = G([MC], (e) => e?.dataKey), PC = G([
	mC,
	Yh,
	MC
], qg), FC = (e, t, n, r) => {
	var i = t.reduce((e, t) => {
		if (t.stackId == null) return e;
		var n = e[t.stackId];
		return n ??= [], n.push(t), e[t.stackId] = n, e;
	}, {});
	return Object.fromEntries(Object.entries(i).map((t) => {
		var [i, a] = t, o = r ? [...a].reverse() : a;
		return [i, {
			stackedData: lu(e, o.map(Kg), n),
			graphicalItems: o
		}];
	}));
}, IC = G([
	PC,
	mC,
	gg,
	_g
], FC), LC = (e, t, n, r) => {
	var { dataStartIndex: i, dataEndIndex: a } = t;
	if (r == null && n !== "zAxis") {
		var o = gu(e, i, a);
		if (!(o != null && o[0] === 0 && o[1] === 0)) return o;
	}
}, RC = G([aC], (e) => e.allowDataOverflow), zC = (e) => {
	if (e == null || !("domain" in e)) return XS;
	if (e.domain != null) return e.domain;
	if ("ticks" in e && e.ticks != null) {
		if (e.type === "number") {
			var t = DC(e.ticks);
			return [Math.min(...t), Math.max(...t)];
		}
		if (e.type === "category") return e.ticks.map(String);
	}
	return e?.domain ?? XS;
}, BC = G([aC], zC), VC = G([BC, RC], tg), HC = G([
	IC,
	qh,
	Wg,
	VC
], LC, { memoizeOptions: { resultEqualityCheck: Yg } }), UC = (e) => e.errorBars, WC = (e, t, n) => e.flatMap((e) => t[e.id]).filter(Boolean).filter((e) => AC(n, e)), GC = function() {
	var e = [...arguments].filter(Boolean);
	if (e.length !== 0) {
		var t = e.flat();
		return [Math.min(...t), Math.max(...t)];
	}
}, KC = function(e, t, n, r, i) {
	var a = arguments.length > 5 && arguments[5] !== void 0 ? arguments[5] : [], o, s;
	if (n.length > 0 && n.forEach((e) => {
		var n = e.data == null ? a : [...e.data], c = r[e.id]?.filter((e) => AC(i, e));
		n.forEach((n) => {
			var r = Y(n, t.dataKey ?? e.dataKey), i = jC(n, r, c);
			if (i.length >= 2) {
				var a = Math.min(...i), l = Math.max(...i);
				(o == null || a < o) && (o = a), (s == null || l > s) && (s = l);
			}
			var u = EC(r);
			u != null && (o = o == null ? u[0] : Math.min(o, u[0]), s = s == null ? u[1] : Math.max(s, u[1]));
		});
	}), t?.dataKey != null && n.length === 0 && e.forEach((e) => {
		var n = EC(Y(e, t.dataKey));
		n != null && (o = o == null ? n[0] : Math.min(o, n[0]), s = s == null ? n[1] : Math.max(s, n[1]));
	}), J(o) && J(s)) return [o, s];
}, qC = G([
	xC,
	aC,
	gC,
	UC,
	Wg,
	Zh
], KC, { memoizeOptions: { resultEqualityCheck: Yg } });
function JC(e) {
	var { value: t } = e;
	if (Pi(t) || t instanceof Date) return t;
}
var YC = (e, t, n) => {
	var r = e.map(JC).filter((e) => e != null);
	return n && (t.dataKey == null || t.allowDuplicatedCategory && Ri(r)) ? (0, WS.default)(0, e.length) : t.allowDuplicatedCategory ? r : Array.from(new Set(r));
}, XC = (e) => e.referenceElements.dots, ZC = (e, t, n) => e.filter((e) => e.ifOverflow === "extendDomain").filter((e) => t === "xAxis" ? e.xAxisId === n : e.yAxisId === n), QC = G([
	XC,
	Wg,
	Gg
], ZC), $C = (e) => e.referenceElements.areas, ew = G([
	$C,
	Wg,
	Gg
], ZC), tw = (e) => e.referenceElements.lines, nw = G([
	tw,
	Wg,
	Gg
], ZC), rw = (e, t) => {
	if (e != null) {
		var n = DC(e.map((e) => t === "xAxis" ? e.x : e.y));
		if (n.length !== 0) return [Math.min(...n), Math.max(...n)];
	}
}, iw = G(QC, Wg, rw), aw = (e, t) => {
	if (e != null) {
		var n = DC(e.flatMap((e) => [t === "xAxis" ? e.x1 : e.y1, t === "xAxis" ? e.x2 : e.y2]));
		if (n.length !== 0) return [Math.min(...n), Math.max(...n)];
	}
}, ow = G([ew, Wg], aw);
function sw(e) {
	if (e.x != null) return DC([e.x]);
	var t = e.segment?.map((e) => e.x);
	return t == null || t.length === 0 ? [] : DC(t);
}
function cw(e) {
	if (e.y != null) return DC([e.y]);
	var t = e.segment?.map((e) => e.y);
	return t == null || t.length === 0 ? [] : DC(t);
}
var lw = (e, t) => {
	if (e != null) {
		var n = e.flatMap((e) => t === "xAxis" ? sw(e) : cw(e));
		if (n.length !== 0) return [Math.min(...n), Math.max(...n)];
	}
}, uw = G(iw, G([nw, Wg], lw), ow, (e, t, n) => GC(e, n, t)), dw = (e, t, n, r, i, a, o, s) => n ?? ng(t, o === "vertical" && s === "xAxis" || o === "horizontal" && s === "yAxis" ? GC(r, a, i) : GC(a, i), e.allowDataOverflow), fw = G([
	aC,
	BC,
	VC,
	HC,
	qC,
	uw,
	X,
	Wg
], dw, { memoizeOptions: { resultEqualityCheck: Yg } }), pw = [0, 1], mw = (e, t, n, r, i, a, o) => {
	if (!((e == null || n == null || n.length === 0) && o === void 0)) {
		var { dataKey: s, type: c } = e, l = iu(t, a);
		return l && s == null ? (0, WS.default)(0, n?.length ?? 0) : c === "category" ? YC(r, e, l) : i === "expand" && !l ? pw : o;
	}
}, hw = G([
	aC,
	X,
	xC,
	wC,
	gg,
	Wg,
	fw
], mw), gw = G([
	aC,
	cC,
	vg
], BS), _w = (e, t, n) => {
	var { niceTicks: r } = t;
	if (r !== "none") {
		var i = zC(t), a = Array.isArray(i) && (i[0] === "auto" || i[1] === "auto");
		if ((r === "snap125" || r === "adaptive") && t != null && t.tickCount && $h(e)) {
			if (a) return ug(e, t.tickCount, t.allowDecimals, r);
			if (t.type === "number") return dg(e, t.tickCount, t.allowDecimals, r);
		}
		if (r === "auto" && n === "linear" && t != null && t.tickCount) {
			if (a && $h(e)) return ug(e, t.tickCount, t.allowDecimals, "adaptive");
			if (t.type === "number" && $h(e)) return dg(e, t.tickCount, t.allowDecimals, "adaptive");
		}
	}
}, vw = G([
	hw,
	sC,
	gw
], _w), yw = (e, t, n, r) => {
	if (r !== "angleAxis" && e?.type === "number" && $h(t) && Array.isArray(n) && n.length > 0) {
		var i = t[0], a = n[0] ?? 0, o = t[1], s = n[n.length - 1] ?? 0;
		return [Math.min(i, a), Math.max(o, s)];
	}
	return t;
}, bw = G([
	aC,
	hw,
	vw,
	Wg
], yw), xw = G(G(wC, aC, (e, t) => {
	if (!(!t || t.type !== "number")) {
		var n = Infinity, r = Array.from(DC(e.map((e) => e.value))).sort((e, t) => e - t), i = r[0], a = r[r.length - 1];
		if (i == null || a == null) return Infinity;
		var o = a - i;
		if (o === 0) return Infinity;
		for (var s = 0; s < r.length - 1; s++) {
			var c = r[s], l = r[s + 1];
			if (!(c == null || l == null)) {
				var u = l - c;
				n = Math.min(n, u);
			}
		}
		return n / o;
	}
}), X, mg, Vu, (e, t, n, r, i) => i, (e, t, n, r, i) => {
	if (!J(e)) return 0;
	var a = t === "vertical" ? r.height : r.width;
	if (i === "gap") return e * a / 2;
	if (i === "no-gap") {
		var o = Li(n, e * a), s = e * a / 2;
		return s - o - (s - o) / a * o;
	}
	return 0;
}), Sw = (e, t, n) => {
	var r = $S(e, t);
	return r == null || typeof r.padding != "string" ? 0 : xw(e, "xAxis", t, n, r.padding);
}, Cw = (e, t, n) => {
	var r = nC(e, t);
	return r == null || typeof r.padding != "string" ? 0 : xw(e, "yAxis", t, n, r.padding);
}, ww = G($S, Sw, (e, t) => {
	if (e == null) return {
		left: 0,
		right: 0
	};
	var { padding: n } = e;
	return typeof n == "string" ? {
		left: t,
		right: t
	} : {
		left: (n.left ?? 0) + t,
		right: (n.right ?? 0) + t
	};
}), Tw = G(nC, Cw, (e, t) => {
	if (e == null) return {
		top: 0,
		bottom: 0
	};
	var { padding: n } = e;
	return typeof n == "string" ? {
		top: t,
		bottom: t
	} : {
		top: (n.top ?? 0) + t,
		bottom: (n.bottom ?? 0) + t
	};
}), Ew = G([
	Vu,
	ww,
	qu,
	Ku,
	(e, t, n) => n
], (e, t, n, r, i) => {
	var { padding: a } = r;
	return i ? [a.left, n.width - a.right] : [e.left + t.left, e.left + e.width - t.right];
}), Dw = G([
	Vu,
	X,
	Tw,
	qu,
	Ku,
	(e, t, n) => n
], (e, t, n, r, i, a) => {
	var { padding: o } = i;
	return a ? [r.height - o.bottom, o.top] : t === "horizontal" ? [e.top + e.height - n.bottom, e.top + n.top] : [e.top + n.top, e.top + e.height - n.bottom];
}), Ow = (e, t, n, r) => {
	switch (t) {
		case "xAxis": return Ew(e, n, r);
		case "yAxis": return Dw(e, n, r);
		case "zAxis": return iC(e, n)?.range;
		case "angleAxis": return Vg(e);
		case "radiusAxis": return Hg(e, n);
		default: return;
	}
}, kw = G([aC, Ow], Eg), Aw = G([
	aC,
	gw,
	G([gw, bw], t_),
	kw
], LS), jw = (e, t, n, r) => {
	if (!(n == null || n.dataKey == null)) {
		var { type: i, scale: a } = n;
		if (iu(e, r) && (i === "number" || a !== "auto")) return t.map((e) => e.value);
	}
}, Mw = G([
	X,
	wC,
	sC,
	Wg
], jw), Nw = G([Aw], e_);
G([Aw], US), G([Aw, kC], HS), G([
	pC,
	UC,
	Wg
], WC);
function Pw(e, t) {
	return e.id < t.id ? -1 : +(e.id > t.id);
}
var Fw = (e, t) => t, Iw = (e, t, n) => n, Lw = G(Ou, Fw, Iw, (e, t, n) => e.filter((e) => e.orientation === t).filter((e) => e.mirror === n).sort(Pw)), Rw = G(ku, Fw, Iw, (e, t, n) => e.filter((e) => e.orientation === t).filter((e) => e.mirror === n).sort(Pw)), zw = (e, t) => ({
	width: e.width,
	height: t.height
}), Bw = (e, t) => ({
	width: typeof t.width == "number" ? t.width : 60,
	height: e.height
}), Vw = G(Vu, $S, zw), Hw = (e, t, n) => {
	switch (t) {
		case "top": return e.top;
		case "bottom": return n - e.bottom;
		default: return 0;
	}
}, Uw = (e, t, n) => {
	switch (t) {
		case "left": return e.left;
		case "right": return n - e.right;
		default: return 0;
	}
}, Ww = G(Tu, Vu, Lw, Fw, Iw, (e, t, n, r, i) => {
	var a = {}, o;
	return n.forEach((n) => {
		var s = zw(t, n);
		o ??= Hw(t, r, e);
		var c = r === "top" && !i || r === "bottom" && i;
		a[n.id] = o - Number(c) * s.height, o += (c ? -1 : 1) * s.height;
	}), a;
}), Gw = G(wu, Vu, Rw, Fw, Iw, (e, t, n, r, i) => {
	var a = {}, o;
	return n.forEach((n) => {
		var s = Bw(t, n);
		o ??= Uw(t, r, e);
		var c = r === "left" && !i || r === "right" && i;
		a[n.id] = o - Number(c) * s.width, o += (c ? -1 : 1) * s.width;
	}), a;
}), Kw = G([
	Vu,
	$S,
	(e, t) => {
		var n = $S(e, t);
		if (n != null) return Ww(e, n.orientation, n.mirror);
	},
	(e, t) => t
], (e, t, n, r) => {
	if (t != null) {
		var i = n?.[r];
		return i == null ? {
			x: e.left,
			y: 0
		} : {
			x: e.left,
			y: i
		};
	}
}), qw = G([
	Vu,
	nC,
	(e, t) => {
		var n = nC(e, t);
		if (n != null) return Gw(e, n.orientation, n.mirror);
	},
	(e, t) => t
], (e, t, n, r) => {
	if (t != null) {
		var i = n?.[r];
		return i == null ? {
			x: 0,
			y: e.top
		} : {
			x: i,
			y: e.top
		};
	}
}), Jw = G(Vu, nC, (e, t) => ({
	width: typeof t.width == "number" ? t.width : 60,
	height: e.height
})), Yw = (e, t, n) => {
	switch (t) {
		case "xAxis": return Vw(e, n).width;
		case "yAxis": return Jw(e, n).height;
		default: return;
	}
}, Xw = (e, t, n, r) => {
	if (n != null) {
		var { allowDuplicatedCategory: i, type: a, dataKey: o } = n, s = iu(e, r), c = t.map((e) => e.value), l = c.filter((e) => e != null);
		if (o && s && a === "category" && i && Ri(l)) return c;
	}
}, Zw = G([
	X,
	wC,
	aC,
	Wg
], Xw), Qw = G([
	X,
	oC,
	gw,
	Nw,
	Zw,
	Mw,
	Ow,
	vw,
	Wg
], (e, t, n, r, i, a, o, s, c) => {
	if (t != null) {
		var l = iu(e, c);
		return {
			angle: t.angle,
			interval: t.interval,
			minTickGap: t.minTickGap,
			orientation: t.orientation,
			tick: t.tick,
			tickCount: t.tickCount,
			tickFormatter: t.tickFormatter,
			ticks: t.ticks,
			type: t.type,
			unit: t.unit,
			axisType: c,
			categoricalDomain: a,
			duplicateDomain: i,
			isCategorical: l,
			niceTicks: s,
			range: o,
			realScaleType: n,
			scale: r
		};
	}
}), $w = G([
	X,
	sC,
	gw,
	Nw,
	vw,
	Ow,
	Zw,
	Mw,
	Wg
], (e, t, n, r, i, a, o, s, c) => {
	if (!(t == null || r == null)) {
		var l = iu(e, c), { type: u, ticks: d, tickCount: f } = t, p = n === "scaleBand" && typeof r.bandwidth == "function" ? r.bandwidth() / 2 : 2, m = u === "category" && r.bandwidth ? r.bandwidth() / p : 0;
		m = c === "angleAxis" && a != null && a.length >= 2 ? ji(a[0] - a[1]) * 2 * m : m;
		var h = d || i;
		return h ? h.map((e, t) => {
			var n = o ? o.indexOf(e) : e, i = r.map(n);
			return J(i) ? {
				index: t,
				coordinate: i + m,
				value: e,
				offset: m
			} : null;
		}).filter(Vi) : l && s ? s.map((e, t) => {
			var n = r.map(e);
			return J(n) ? {
				coordinate: n + m,
				value: e,
				index: t,
				offset: m
			} : null;
		}).filter(Vi) : r.ticks ? r.ticks(f).map((e, t) => {
			var n = r.map(e);
			return J(n) ? {
				coordinate: n + m,
				value: e,
				index: t,
				offset: m
			} : null;
		}).filter(Vi) : r.domain().map((e, t) => {
			var n = r.map(e);
			return J(n) ? {
				coordinate: n + m,
				value: o ? o[e] : e,
				index: t,
				offset: m
			} : null;
		}).filter(Vi);
	}
}), eT = G([
	X,
	sC,
	Nw,
	Ow,
	Zw,
	Mw,
	Wg
], (e, t, n, r, i, a, o) => {
	if (!(t == null || n == null || r == null || r[0] === r[1])) {
		var s = iu(e, o), { tickCount: c } = t, l = 0;
		return l = o === "angleAxis" && r?.length >= 2 ? ji(r[0] - r[1]) * 2 * l : l, s && a ? a.map((e, t) => {
			var r = n.map(e);
			return J(r) ? {
				coordinate: r + l,
				value: e,
				index: t,
				offset: l
			} : null;
		}).filter(Vi) : n.ticks ? n.ticks(c).map((e, t) => {
			var r = n.map(e);
			return J(r) ? {
				coordinate: r + l,
				value: e,
				index: t,
				offset: l
			} : null;
		}).filter(Vi) : n.domain().map((e, t) => {
			var r = n.map(e);
			return J(r) ? {
				coordinate: r + l,
				value: i ? i[e] : e,
				index: t,
				offset: l
			} : null;
		}).filter(Vi);
	}
}), tT = G(aC, Nw, (e, t) => {
	if (!(e == null || t == null)) return KS(KS({}, e), {}, { scale: t });
});
G((e, t, n) => iC(e, n), G([G([
	aC,
	gw,
	hw,
	kw
], LS)], e_), (e, t) => {
	if (!(e == null || t == null)) return KS(KS({}, e), {}, { scale: t });
});
var nT = G([
	X,
	Ou,
	ku
], (e, t, n) => {
	switch (e) {
		case "horizontal": return t.some((e) => e.reversed) ? "right-to-left" : "left-to-right";
		case "vertical": return n.some((e) => e.reversed) ? "bottom-to-top" : "top-to-bottom";
		case "centric":
		case "radial": return "left-to-right";
		default: return;
	}
});
G([(e, t, n) => e.renderedTicks[t]?.[n]], (e) => {
	if (!(!e || e.length === 0)) return (t) => {
		var n = Infinity, r = e[0];
		for (var i of e) {
			var a = Math.abs(i.coordinate - t);
			a < n && (n = a, r = i);
		}
		return r?.value;
	};
});
//#endregion
//#region ../../node_modules/recharts/es6/state/selectors/selectTooltipEventType.js
var rT = (e) => e.options.defaultTooltipEventType, iT = (e) => e.options.validateTooltipEventTypes;
function aT(e, t, n) {
	if (e == null) return t;
	var r = e ? "axis" : "item";
	return n == null ? t : n.includes(r) ? r : t;
}
function oT(e, t) {
	return aT(t, rT(e), iT(e));
}
function sT(e) {
	return W((t) => oT(t, e));
}
//#endregion
//#region ../../node_modules/recharts/es6/state/selectors/combiners/combineActiveLabel.js
var cT = (e, t) => {
	var n, r = Number(t);
	if (!(Mi(r) || t == null)) return r >= 0 ? e == null || (n = e[r]) == null ? void 0 : n.value : void 0;
}, lT = (e) => e.tooltip.settings, uT = {
	active: !1,
	index: null,
	dataKey: void 0,
	graphicalItemId: void 0,
	coordinate: void 0
}, dT = rl({
	name: "tooltip",
	initialState: {
		itemInteraction: {
			click: uT,
			hover: uT
		},
		axisInteraction: {
			click: uT,
			hover: uT
		},
		keyboardInteraction: uT,
		syncInteraction: {
			active: !1,
			index: null,
			dataKey: void 0,
			label: void 0,
			coordinate: void 0,
			sourceViewBox: void 0,
			graphicalItemId: void 0
		},
		tooltipItemPayloads: [],
		settings: {
			shared: void 0,
			trigger: "hover",
			axisId: 0,
			active: !1,
			defaultIndex: void 0
		}
	},
	reducers: {
		addTooltipEntrySettings: {
			reducer(e, t) {
				e.tooltipItemPayloads.push(Z(t.payload));
			},
			prepare: K()
		},
		replaceTooltipEntrySettings: {
			reducer(e, t) {
				var { prev: n, next: r } = t.payload, i = gc(e).tooltipItemPayloads.indexOf(Z(n));
				i > -1 && (e.tooltipItemPayloads[i] = Z(r));
			},
			prepare: K()
		},
		removeTooltipEntrySettings: {
			reducer(e, t) {
				var n = gc(e).tooltipItemPayloads.indexOf(Z(t.payload));
				n > -1 && e.tooltipItemPayloads.splice(n, 1);
			},
			prepare: K()
		},
		setTooltipSettingsState(e, t) {
			e.settings = t.payload;
		},
		setActiveMouseOverItemIndex(e, t) {
			e.syncInteraction.active = !1, e.syncInteraction.sourceViewBox = void 0, e.keyboardInteraction.active = !1, e.itemInteraction.hover.active = !0, e.itemInteraction.hover.index = t.payload.activeIndex, e.itemInteraction.hover.dataKey = t.payload.activeDataKey, e.itemInteraction.hover.graphicalItemId = t.payload.activeGraphicalItemId, e.itemInteraction.hover.coordinate = t.payload.activeCoordinate;
		},
		mouseLeaveChart(e) {
			e.itemInteraction.hover.active = !1, e.axisInteraction.hover.active = !1;
		},
		mouseLeaveItem(e) {
			e.itemInteraction.hover.active = !1;
		},
		setActiveClickItemIndex(e, t) {
			e.syncInteraction.active = !1, e.syncInteraction.sourceViewBox = void 0, e.itemInteraction.click.active = !0, e.keyboardInteraction.active = !1, e.itemInteraction.click.index = t.payload.activeIndex, e.itemInteraction.click.dataKey = t.payload.activeDataKey, e.itemInteraction.click.graphicalItemId = t.payload.activeGraphicalItemId, e.itemInteraction.click.coordinate = t.payload.activeCoordinate;
		},
		setMouseOverAxisIndex(e, t) {
			e.syncInteraction.active = !1, e.syncInteraction.sourceViewBox = void 0, e.axisInteraction.hover.active = !0, e.keyboardInteraction.active = !1, e.axisInteraction.hover.index = t.payload.activeIndex, e.axisInteraction.hover.dataKey = t.payload.activeDataKey, e.axisInteraction.hover.coordinate = t.payload.activeCoordinate;
		},
		setMouseClickAxisIndex(e, t) {
			e.syncInteraction.active = !1, e.syncInteraction.sourceViewBox = void 0, e.keyboardInteraction.active = !1, e.axisInteraction.click.active = !0, e.axisInteraction.click.index = t.payload.activeIndex, e.axisInteraction.click.dataKey = t.payload.activeDataKey, e.axisInteraction.click.coordinate = t.payload.activeCoordinate;
		},
		setSyncInteraction(e, t) {
			e.syncInteraction = t.payload;
		},
		setKeyboardInteraction(e, t) {
			e.keyboardInteraction.active = t.payload.active, e.keyboardInteraction.index = t.payload.activeIndex, e.keyboardInteraction.coordinate = t.payload.activeCoordinate;
		}
	}
}), { addTooltipEntrySettings: fT, replaceTooltipEntrySettings: pT, removeTooltipEntrySettings: mT, setTooltipSettingsState: hT, setActiveMouseOverItemIndex: gT, mouseLeaveItem: _T, mouseLeaveChart: vT, setActiveClickItemIndex: yT, setMouseOverAxisIndex: bT, setMouseClickAxisIndex: xT, setSyncInteraction: ST, setKeyboardInteraction: CT } = dT.actions, wT = dT.reducer;
//#endregion
//#region ../../node_modules/recharts/es6/state/selectors/combiners/combineTooltipInteractionState.js
function TT(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function ET(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? TT(Object(n), !0).forEach(function(t) {
			DT(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : TT(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function DT(e, t, n) {
	return (t = OT(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function OT(e) {
	var t = kT(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function kT(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
function AT(e, t, n) {
	return t === "axis" ? n === "click" ? e.axisInteraction.click : e.axisInteraction.hover : n === "click" ? e.itemInteraction.click : e.itemInteraction.hover;
}
function jT(e) {
	return e.index != null;
}
var MT = (e, t, n, r) => {
	if (t == null) return uT;
	var i = AT(e, t, n);
	if (i == null) return uT;
	if (i.active) return i;
	if (e.keyboardInteraction.active) return e.keyboardInteraction;
	if (e.syncInteraction.active && e.syncInteraction.index != null) return e.syncInteraction;
	var a = e.settings.active === !0;
	if (jT(i)) {
		if (a) return ET(ET({}, i), {}, { active: !0 });
	} else if (r != null) return {
		active: !0,
		coordinate: void 0,
		dataKey: void 0,
		index: r,
		graphicalItemId: void 0
	};
	return ET(ET({}, uT), {}, { coordinate: i.coordinate });
};
//#endregion
//#region ../../node_modules/recharts/es6/state/selectors/combiners/combineActiveTooltipIndex.js
function NT(e) {
	if (typeof e == "number") return Number.isFinite(e) ? e : void 0;
	if (e instanceof Date) {
		var t = e.valueOf();
		return Number.isFinite(t) ? t : void 0;
	}
	var n = Number(e);
	return Number.isFinite(n) ? n : void 0;
}
function PT(e, t) {
	var n = NT(e), r = t[0], i = t[1];
	return n === void 0 ? !1 : n >= Math.min(r, i) && n <= Math.max(r, i);
}
function FT(e, t, n) {
	if (n == null || t == null) return !0;
	var r = Y(e, t);
	return r == null || !$h(n) ? !0 : PT(r, n);
}
var IT = (e, t, n, r) => {
	var i = e?.index;
	if (i == null) return null;
	var a = Number(i);
	if (!J(a)) return i;
	var o = 0, s = Infinity;
	t.length > 0 && (s = t.length - 1);
	var c = Math.max(o, Math.min(a, s)), l = t[c];
	return l == null || FT(l, n, r) ? String(c) : null;
}, LT = (e, t, n, r, i, a, o) => {
	if (a != null) {
		var s = o[0]?.getPosition(a);
		if (s != null) return s;
		var c = i?.[Number(a)];
		if (c) switch (n) {
			case "horizontal": return {
				x: c.coordinate,
				y: (r.top + t) / 2
			};
			default: return {
				x: (r.left + e) / 2,
				y: c.coordinate
			};
		}
	}
}, RT = (e, t, n, r) => {
	if (t === "axis") return e.tooltipItemPayloads;
	if (e.tooltipItemPayloads.length === 0) return [];
	var i = n === "hover" ? e.itemInteraction.hover.graphicalItemId : e.itemInteraction.click.graphicalItemId;
	if (e.syncInteraction.active && i == null) return e.tooltipItemPayloads;
	if (i == null && (r != null || e.keyboardInteraction.active)) {
		var a = e.tooltipItemPayloads[0];
		return a == null ? [] : [a];
	}
	return e.tooltipItemPayloads.filter((e) => e.settings?.graphicalItemId === i);
}, zT = (e) => e.options.tooltipPayloadSearcher, BT = (e) => e.tooltip;
//#endregion
//#region ../../node_modules/recharts/es6/state/selectors/combiners/combineTooltipPayload.js
function VT(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function HT(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? VT(Object(n), !0).forEach(function(t) {
			UT(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : VT(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function UT(e, t, n) {
	return (t = WT(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function WT(e) {
	var t = GT(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function GT(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
function KT(e) {
	if (typeof e == "string" || typeof e == "number") return e;
}
function qT(e) {
	if (typeof e == "string" || typeof e == "number" || typeof e == "boolean") return e;
}
function JT(e) {
	if (typeof e == "string" || typeof e == "number") return e;
	if (typeof e == "function") return (t) => e(t);
}
function YT(e) {
	if (typeof e == "string") return e;
}
function XT(e) {
	if (!(typeof e != "object" || !e)) return {
		name: "name" in e ? KT(e.name) : void 0,
		unit: "unit" in e ? qT(e.unit) : void 0,
		dataKey: "dataKey" in e ? JT(e.dataKey) : void 0,
		payload: "payload" in e ? e.payload : void 0,
		color: "color" in e ? YT(e.color) : void 0,
		fill: "fill" in e ? YT(e.fill) : void 0
	};
}
function ZT(e, t) {
	return e ?? t;
}
var QT = (e, t, n, r, i, a, o) => {
	if (!(t == null || a == null)) {
		var { chartData: s, computedData: c, dataStartIndex: l, dataEndIndex: u } = n;
		return e.reduce((e, n) => {
			var { dataDefinedOnItem: d, settings: f } = n, p = ZT(d, s), m = Array.isArray(p) ? Xl(p, l, u) : p, h = f?.dataKey ?? r, g = f?.nameKey, _ = r && Array.isArray(m) && !Array.isArray(m[0]) && o === "axis" ? zi(m, r, i) : a(m, t, c, g);
			return Array.isArray(_) ? _.forEach((t) => {
				var n = XT(t), r = n?.name, i = n?.dataKey, a = n?.payload, o = HT(HT({}, f), {}, {
					name: r,
					unit: n?.unit,
					color: n?.color ?? f?.color,
					fill: n?.fill ?? f?.fill
				});
				e.push(bu({
					tooltipEntrySettings: o,
					dataKey: i,
					payload: a,
					value: Y(a, i),
					name: r == null ? void 0 : String(r)
				}));
			}) : e.push(bu({
				tooltipEntrySettings: f,
				dataKey: h,
				payload: _,
				value: Y(_, h),
				name: Y(_, g) ?? f?.name
			})), e;
		}, []);
	}
}, $T = G([
	MC,
	cC,
	vg
], BS), eE = G([
	G([(e) => e.graphicalItems.cartesianItems, (e) => e.graphicalItems.polarItems], (e, t) => [...e, ...t]),
	MC,
	G([Qg, $g], lC)
], fC, { memoizeOptions: { resultEqualityCheck: Xg } }), tE = G([eE], (e) => e.filter(Jg)), nE = G([eE], _C, { memoizeOptions: { resultEqualityCheck: Xg } }), rE = G([eE], (e) => e.some((e) => !e.data)), iE = G([nE, qh], bC), aE = G([
	tE,
	qh,
	MC
], qg), oE = G([
	iE,
	MC,
	eE,
	qh,
	rE,
	nE
], CC), sE = G([MC], zC), cE = G([sE, G([MC], (e) => e.allowDataOverflow)], tg), lE = G([
	G([
		aE,
		G([eE], (e) => e.filter(Jg)),
		gg,
		_g
	], FC),
	qh,
	Qg,
	cE
], LC), uE = G([
	iE,
	MC,
	G([eE], hC),
	UC,
	Qg,
	Qh
], KC, { memoizeOptions: { resultEqualityCheck: Yg } }), dE = G([G([
	XC,
	Qg,
	$g
], ZC), Qg], rw), fE = G([G([
	$C,
	Qg,
	$g
], ZC), Qg], aw), pE = G([
	MC,
	X,
	iE,
	oE,
	gg,
	Qg,
	G([
		MC,
		sE,
		cE,
		lE,
		uE,
		G([
			dE,
			G([G([
				tw,
				Qg,
				$g
			], ZC), Qg], lw),
			fE
		], GC),
		X,
		Qg
	], dw)
], mw), mE = G([
	MC,
	pE,
	G([
		pE,
		MC,
		$T
	], _w),
	Qg
], yw), hE = (e) => Ow(e, Qg(e), $g(e), !1), gE = G([MC, hE], Eg), _E = G([G([
	MC,
	$T,
	mE,
	gE
], LS)], e_), vE = G([
	X,
	MC,
	$T,
	_E,
	hE,
	G([
		X,
		oE,
		MC,
		Qg
	], Xw),
	G([
		X,
		oE,
		MC,
		Qg
	], jw),
	Qg
], (e, t, n, r, i, a, o, s) => {
	if (t) {
		var { type: c } = t, l = iu(e, s);
		if (r) {
			var u = n === "scaleBand" && r.bandwidth ? r.bandwidth() / 2 : 2, d = c === "category" && r.bandwidth ? r.bandwidth() / u : 0;
			return d = s === "angleAxis" && i != null && i?.length >= 2 ? ji(i[0] - i[1]) * 2 * d : d, l && o ? o.map((e, t) => {
				var n = r.map(e);
				return J(n) ? {
					coordinate: n + d,
					value: e,
					index: t,
					offset: d
				} : null;
			}).filter(Vi) : r.domain().map((e, t) => {
				var n = r.map(e);
				return J(n) ? {
					coordinate: n + d,
					value: a ? a[e] : e,
					index: t,
					offset: d
				} : null;
			}).filter(Vi);
		}
	}
}), yE = G([
	rT,
	iT,
	lT
], (e, t, n) => aT(n.shared, e, t)), bE = (e) => e.tooltip.settings.trigger, xE = (e) => e.tooltip.settings.defaultIndex, SE = G([
	BT,
	yE,
	bE,
	xE
], MT), CE = G([
	SE,
	iE,
	NC,
	pE
], IT), wE = G([vE, CE], cT), TE = G([SE], (e) => {
	if (e) return e.dataKey;
}), EE = G([SE], (e) => {
	if (e) return e.graphicalItemId;
}), DE = G([
	BT,
	yE,
	bE,
	xE
], RT), OE = G([SE, G([
	wu,
	Tu,
	X,
	Vu,
	vE,
	xE,
	DE
], LT)], (e, t) => e != null && e.coordinate ? e.coordinate : t), kE = G([SE], (e) => e?.active ?? !1), AE = G([G([
	DE,
	CE,
	qh,
	NC,
	wE,
	zT,
	yE
], QT)], (e) => {
	if (e != null) {
		var t = e.map((e) => e.payload).filter((e) => e != null);
		return Array.from(new Set(t));
	}
});
//#endregion
//#region ../../node_modules/recharts/es6/context/useTooltipAxis.js
function jE(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function ME(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? jE(Object(n), !0).forEach(function(t) {
			NE(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : jE(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function NE(e, t, n) {
	return (t = PE(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function PE(e) {
	var t = FE(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function FE(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
var IE = () => W(MC), LE = () => {
	var e = IE(), t = W(vE), n = W(_E);
	return yu(!e || !n ? void 0 : ME(ME({}, e), {}, { scale: n }), t);
};
//#endregion
//#region ../../node_modules/recharts/es6/util/getActiveCoordinate.js
function RE(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function zE(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? RE(Object(n), !0).forEach(function(t) {
			BE(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : RE(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function BE(e, t, n) {
	return (t = VE(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function VE(e) {
	var t = HE(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function HE(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
var UE = (e, t, n, r) => {
	var i = t.find((e) => e && e.index === n);
	if (i) {
		if (e === "horizontal") return {
			x: i.coordinate,
			y: r.relativeY
		};
		if (e === "vertical") return {
			x: r.relativeX,
			y: i.coordinate
		};
	}
	return {
		x: 0,
		y: 0
	};
}, WE = (e, t, n, r) => {
	var i = t.find((e) => e && e.index === n);
	if (i) {
		if (e === "centric") {
			var a = i.coordinate, { radius: o } = r;
			return zE(zE(zE({}, r), yh(r.cx, r.cy, o, a)), {}, {
				angle: a,
				radius: o
			});
		}
		var s = i.coordinate, { angle: c } = r;
		return zE(zE(zE({}, r), yh(r.cx, r.cy, s, c)), {}, {
			angle: c,
			radius: s
		});
	}
	return {
		angle: 0,
		clockWise: !1,
		cx: 0,
		cy: 0,
		endAngle: 0,
		innerRadius: 0,
		outerRadius: 0,
		radius: 0,
		startAngle: 0,
		x: 0,
		y: 0
	};
};
function GE(e, t) {
	var { relativeX: n, relativeY: r } = e;
	return n >= t.left && n <= t.left + t.width && r >= t.top && r <= t.top + t.height;
}
var KE = (e, t, n, r, i) => {
	var a = t?.length ?? 0;
	if (a <= 1 || e == null) return 0;
	if (r === "angleAxis" && i != null && Math.abs(Math.abs(i[1] - i[0]) - 360) <= 1e-6) for (var o = 0; o < a; o++) {
		var s = o > 0 ? n[o - 1]?.coordinate : n[a - 1]?.coordinate, c = n[o]?.coordinate, l = o >= a - 1 ? n[0]?.coordinate : n[o + 1]?.coordinate, u = void 0;
		if (!(s == null || c == null || l == null)) if (ji(c - s) !== ji(l - c)) {
			var d = [];
			if (ji(l - c) === ji(i[1] - i[0])) {
				u = l;
				var f = c + i[1] - i[0];
				d[0] = Math.min(f, (f + s) / 2), d[1] = Math.max(f, (f + s) / 2);
			} else {
				u = s;
				var p = l + i[1] - i[0];
				d[0] = Math.min(c, (p + c) / 2), d[1] = Math.max(c, (p + c) / 2);
			}
			var m = [Math.min(c, (u + c) / 2), Math.max(c, (u + c) / 2)];
			if (e > m[0] && e <= m[1] || e >= d[0] && e <= d[1]) return n[o]?.index;
		} else {
			var h = Math.min(s, l), g = Math.max(s, l);
			if (e > (h + c) / 2 && e <= (g + c) / 2) return n[o]?.index;
		}
	}
	else if (t) for (var _ = 0; _ < a; _++) {
		var v = t[_];
		if (v != null) {
			var y = t[_ + 1], b = t[_ - 1];
			if (_ === 0 && y != null && e <= (v.coordinate + y.coordinate) / 2 || _ === a - 1 && b != null && e > (v.coordinate + b.coordinate) / 2 || _ > 0 && _ < a - 1 && b != null && y != null && e > (v.coordinate + b.coordinate) / 2 && e <= (v.coordinate + y.coordinate) / 2) return v.index;
		}
	}
	return -1;
}, qE = () => W(vg), JE = (e, t) => t, YE = (e, t, n) => n, XE = (e, t, n, r) => r, ZE = G(vE, (e) => (0, Oo.default)(e, (e) => e.coordinate)), QE = G([
	BT,
	JE,
	YE,
	XE
], MT), $E = G([
	QE,
	iE,
	NC,
	pE
], IT), eD = (e, t, n) => {
	if (t != null) {
		var r = BT(e);
		return t === "axis" ? n === "hover" ? r.axisInteraction.hover.dataKey : r.axisInteraction.click.dataKey : n === "hover" ? r.itemInteraction.hover.dataKey : r.itemInteraction.click.dataKey;
	}
}, tD = G([
	BT,
	JE,
	YE,
	XE
], RT), nD = G([
	wu,
	Tu,
	X,
	Vu,
	vE,
	XE,
	tD
], LT), rD = G([QE, nD], (e, t) => e.coordinate ?? t), iD = G([vE, $E], cT), aD = G([
	tD,
	$E,
	qh,
	NC,
	iD,
	zT,
	JE
], QT), oD = G([QE, $E], (e, t) => ({
	isActive: e.active && t != null,
	activeIndex: t
})), sD = (e, t, n, r, i, a, o) => {
	if (!(!e || !n || !r || !i) && GE(e, o)) {
		var s = KE(Su(e, t), a, i, n, r), c = UE(t, i, s, e);
		return {
			activeIndex: String(s),
			activeCoordinate: c
		};
	}
}, cD = (e, t, n, r, i, a, o) => {
	if (!(!e || !r || !i || !a || !n)) {
		var s = Th(e, n);
		if (s) {
			var c = KE(Cu(s, t), o, a, r, i), l = WE(t, a, c, s);
			return {
				activeIndex: String(c),
				activeCoordinate: l
			};
		}
	}
}, lD = (e, t, n, r, i, a, o, s) => {
	if (!(!e || !t || !r || !i || !a)) return t === "horizontal" || t === "vertical" ? sD(e, t, r, i, a, o, s) : cD(e, t, n, r, i, a, o);
}, uD = G((e) => e.zIndex.zIndexMap, (e, t) => t, (e, t, n) => n, (e, t, n) => {
	if (t != null) {
		var r = e[t];
		if (r != null) return n ? r.panoramaElement : r.element;
	}
}), dD = G((e) => e.zIndex.zIndexMap, (e) => {
	var t = Object.keys(e).map((e) => parseInt(e, 10)).concat(Object.values(Cg));
	return Array.from(new Set(t)).sort((e, t) => e - t);
}, { memoizeOptions: { resultEqualityCheck: Zg } });
//#endregion
//#region ../../node_modules/recharts/es6/state/zIndexSlice.js
function fD(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function pD(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? fD(Object(n), !0).forEach(function(t) {
			mD(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : fD(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function mD(e, t, n) {
	return (t = hD(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function hD(e) {
	var t = gD(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function gD(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
var _D = { zIndexMap: Object.values(Cg).reduce((e, t) => pD(pD({}, e), {}, { [t]: {
	element: void 0,
	panoramaElement: void 0,
	consumers: 0
} }), {}) }, vD = new Set(Object.values(Cg));
function yD(e) {
	return vD.has(e);
}
var bD = rl({
	name: "zIndex",
	initialState: _D,
	reducers: {
		registerZIndexPortal: {
			reducer: (e, t) => {
				var { zIndex: n } = t.payload;
				e.zIndexMap[n] ? e.zIndexMap[n].consumers += 1 : e.zIndexMap[n] = {
					consumers: 1,
					element: void 0,
					panoramaElement: void 0
				};
			},
			prepare: K()
		},
		unregisterZIndexPortal: {
			reducer: (e, t) => {
				var { zIndex: n } = t.payload;
				e.zIndexMap[n] && (--e.zIndexMap[n].consumers, e.zIndexMap[n].consumers <= 0 && !yD(n) && delete e.zIndexMap[n]);
			},
			prepare: K()
		},
		registerZIndexPortalElement: {
			reducer: (e, t) => {
				var { zIndex: n, element: r, isPanorama: i } = t.payload;
				e.zIndexMap[n] ? i ? e.zIndexMap[n].panoramaElement = Z(r) : e.zIndexMap[n].element = Z(r) : e.zIndexMap[n] = {
					consumers: 0,
					element: i ? void 0 : Z(r),
					panoramaElement: i ? Z(r) : void 0
				};
			},
			prepare: K()
		},
		unregisterZIndexPortalElement: {
			reducer: (e, t) => {
				var { zIndex: n } = t.payload;
				e.zIndexMap[n] && (t.payload.isPanorama ? e.zIndexMap[n].panoramaElement = void 0 : e.zIndexMap[n].element = void 0);
			},
			prepare: K()
		}
	}
}), { registerZIndexPortal: xD, unregisterZIndexPortal: SD, registerZIndexPortalElement: CD, unregisterZIndexPortalElement: wD } = bD.actions, TD = bD.reducer;
//#endregion
//#region ../../node_modules/recharts/es6/zIndex/ZIndexLayer.js
function ED(e) {
	var { zIndex: t, children: n } = e, r = Ad() && t !== void 0 && t !== 0, i = Gu(), a = S(void 0), o = S(/* @__PURE__ */ new Set()), s = Qa(), c = W((e) => uD(e, t, i));
	if (b(() => {
		if (!r) {
			var e = o.current;
			e.forEach((e) => {
				s(SD({ zIndex: e }));
			}), e.clear(), a.current = void 0;
			return;
		}
		if (o.current.has(t) || (s(xD({ zIndex: t })), o.current.add(t)), c) {
			a.current = c;
			var n = o.current;
			n.forEach((e) => {
				e !== t && (s(SD({ zIndex: e })), n.delete(e));
			});
		}
	}, [
		s,
		t,
		r,
		c
	]), b(() => {
		var e = o.current;
		return () => {
			e.forEach((e) => {
				s(SD({ zIndex: e }));
			}), e.clear();
		};
	}, [s]), !r) return n;
	var l = c ?? a.current;
	return l ? /* @__PURE__ */ E(n, l) : null;
}
//#endregion
//#region ../../node_modules/recharts/es6/component/Cursor.js
function DD() {
	return DD = Object.assign ? Object.assign.bind() : function(e) {
		for (var t = 1; t < arguments.length; t++) {
			var n = arguments[t];
			for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
		}
		return e;
	}, DD.apply(null, arguments);
}
function OD(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function kD(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? OD(Object(n), !0).forEach(function(t) {
			AD(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : OD(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function AD(e, t, n) {
	return (t = jD(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function jD(e) {
	var t = MD(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function MD(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
function ND(e) {
	var { cursor: t, cursorComp: n, cursorProps: r } = e;
	return /* @__PURE__ */ m(t) ? /* @__PURE__ */ u(t, r) : /* @__PURE__ */ f(n, r);
}
function PD(e) {
	var { coordinate: t, payload: n, index: r, offset: i, tooltipAxisBandSize: o, layout: s, cursor: c, tooltipEventType: l, chartName: u } = e, d = t, f = n, p = r;
	if (!c || !d || u !== "ScatterChart" && l !== "axis") return null;
	var m, h, g;
	if (u === "ScatterChart") m = d, h = em, g = Cg.cursorLine;
	else if (u === "BarChart") m = tm(s, d, i, o), h = dh, g = Cg.cursorRectangle;
	else if (s === "radial" && ia(d)) {
		var { cx: _, cy: v, radius: y, startAngle: b, endAngle: x } = Eh(d);
		m = {
			cx: _,
			cy: v,
			startAngle: b,
			endAngle: x,
			innerRadius: y,
			outerRadius: y
		}, h = Vh, g = Cg.cursorLine;
	} else m = { points: Hh(s, d, i) }, h = Up, g = Cg.cursorLine;
	var S = typeof c == "object" && "className" in c ? c.className : void 0, C = kD(kD(kD(kD({
		stroke: "#ccc",
		pointerEvents: "none"
	}, i), m), Ln(c)), {}, {
		payload: f,
		payloadIndex: p,
		className: P("recharts-tooltip-cursor", S)
	});
	return /* @__PURE__ */ a.createElement(ED, { zIndex: e.zIndex ?? g }, /* @__PURE__ */ a.createElement(ND, {
		cursor: c,
		cursorComp: h,
		cursorProps: C
	}));
}
function FD(e) {
	var t = LE(), n = wd(), r = Dd(), i = qE();
	return t == null || n == null || r == null || i == null ? null : /* @__PURE__ */ a.createElement(PD, DD({}, e, {
		offset: n,
		layout: r,
		tooltipAxisBandSize: t,
		chartName: i
	}));
}
//#endregion
//#region ../../node_modules/recharts/es6/context/tooltipPortalContext.js
var ID = /* @__PURE__ */ d(null), LD = () => _(ID), RD = (/* @__PURE__ */ N((/* @__PURE__ */ M(((e, t) => {
	var n = Object.prototype.hasOwnProperty, r = "~";
	function i() {}
	Object.create && (i.prototype = Object.create(null), new i().__proto__ || (r = !1));
	function a(e, t, n) {
		this.fn = e, this.context = t, this.once = n || !1;
	}
	function o(e, t, n, i, o) {
		if (typeof n != "function") throw TypeError("The listener must be a function");
		var s = new a(n, i || e, o), c = r ? r + t : t;
		return e._events[c] ? e._events[c].fn ? e._events[c] = [e._events[c], s] : e._events[c].push(s) : (e._events[c] = s, e._eventsCount++), e;
	}
	function s(e, t) {
		--e._eventsCount === 0 ? e._events = new i() : delete e._events[t];
	}
	function c() {
		this._events = new i(), this._eventsCount = 0;
	}
	c.prototype.eventNames = function() {
		var e = [], t, i;
		if (this._eventsCount === 0) return e;
		for (i in t = this._events) n.call(t, i) && e.push(r ? i.slice(1) : i);
		return Object.getOwnPropertySymbols ? e.concat(Object.getOwnPropertySymbols(t)) : e;
	}, c.prototype.listeners = function(e) {
		var t = r ? r + e : e, n = this._events[t];
		if (!n) return [];
		if (n.fn) return [n.fn];
		for (var i = 0, a = n.length, o = Array(a); i < a; i++) o[i] = n[i].fn;
		return o;
	}, c.prototype.listenerCount = function(e) {
		var t = r ? r + e : e, n = this._events[t];
		return n ? n.fn ? 1 : n.length : 0;
	}, c.prototype.emit = function(e, t, n, i, a, o) {
		var s = r ? r + e : e;
		if (!this._events[s]) return !1;
		var c = this._events[s], l = arguments.length, u, d;
		if (c.fn) {
			switch (c.once && this.removeListener(e, c.fn, void 0, !0), l) {
				case 1: return c.fn.call(c.context), !0;
				case 2: return c.fn.call(c.context, t), !0;
				case 3: return c.fn.call(c.context, t, n), !0;
				case 4: return c.fn.call(c.context, t, n, i), !0;
				case 5: return c.fn.call(c.context, t, n, i, a), !0;
				case 6: return c.fn.call(c.context, t, n, i, a, o), !0;
			}
			for (d = 1, u = Array(l - 1); d < l; d++) u[d - 1] = arguments[d];
			c.fn.apply(c.context, u);
		} else {
			var f = c.length, p;
			for (d = 0; d < f; d++) switch (c[d].once && this.removeListener(e, c[d].fn, void 0, !0), l) {
				case 1:
					c[d].fn.call(c[d].context);
					break;
				case 2:
					c[d].fn.call(c[d].context, t);
					break;
				case 3:
					c[d].fn.call(c[d].context, t, n);
					break;
				case 4:
					c[d].fn.call(c[d].context, t, n, i);
					break;
				default:
					if (!u) for (p = 1, u = Array(l - 1); p < l; p++) u[p - 1] = arguments[p];
					c[d].fn.apply(c[d].context, u);
			}
		}
		return !0;
	}, c.prototype.on = function(e, t, n) {
		return o(this, e, t, n, !1);
	}, c.prototype.once = function(e, t, n) {
		return o(this, e, t, n, !0);
	}, c.prototype.removeListener = function(e, t, n, i) {
		var a = r ? r + e : e;
		if (!this._events[a]) return this;
		if (!t) return s(this, a), this;
		var o = this._events[a];
		if (o.fn) o.fn === t && (!i || o.once) && (!n || o.context === n) && s(this, a);
		else {
			for (var c = 0, l = [], u = o.length; c < u; c++) (o[c].fn !== t || i && !o[c].once || n && o[c].context !== n) && l.push(o[c]);
			l.length ? this._events[a] = l.length === 1 ? l[0] : l : s(this, a);
		}
		return this;
	}, c.prototype.removeAllListeners = function(e) {
		var t;
		return e ? (t = r ? r + e : e, this._events[t] && s(this, t)) : (this._events = new i(), this._eventsCount = 0), this;
	}, c.prototype.off = c.prototype.removeListener, c.prototype.addListener = c.prototype.on, c.prefixed = r, c.EventEmitter = c, t !== void 0 && (t.exports = c);
})))(), 1)).default, zD = new RD(), BD = "recharts.syncEvent.tooltip", VD = "recharts.syncEvent.brush", HD = (e, t) => {
	if (t && Array.isArray(e)) {
		var n = Number.parseInt(t, 10);
		if (!Mi(n)) return e[n];
	}
}, UD = rl({
	name: "options",
	initialState: {
		chartName: "",
		tooltipPayloadSearcher: () => void 0,
		eventEmitter: void 0,
		defaultTooltipEventType: "axis"
	},
	reducers: { createEventEmitter: (e) => {
		e.eventEmitter ??= Symbol("rechartsEventEmitter");
	} }
}), WD = UD.reducer, { createEventEmitter: GD } = UD.actions;
//#endregion
//#region ../../node_modules/recharts/es6/synchronisation/syncSelectors.js
function KD(e) {
	return e.tooltip.syncInteraction;
}
var qD = rl({
	name: "chartData",
	initialState: {
		chartData: void 0,
		computedData: void 0,
		dataStartIndex: 0,
		dataEndIndex: 0
	},
	reducers: {
		setChartData(e, t) {
			if (e.chartData = Z(t.payload), t.payload == null) {
				e.dataStartIndex = 0, e.dataEndIndex = 0;
				return;
			}
			t.payload.length > 0 && e.dataEndIndex !== t.payload.length - 1 && (e.dataEndIndex = t.payload.length - 1);
		},
		setComputedData(e, t) {
			e.computedData = t.payload;
		},
		setDataStartEndIndexes(e, t) {
			var { startIndex: n, endIndex: r } = t.payload;
			n != null && (e.dataStartIndex = n), r != null && (e.dataEndIndex = r);
		}
	}
}), { setChartData: JD, setDataStartEndIndexes: YD, setComputedData: XD } = qD.actions, ZD = qD.reducer, QD = ["x", "y"];
function $D(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function eO(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? $D(Object(n), !0).forEach(function(t) {
			tO(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : $D(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function tO(e, t, n) {
	return (t = nO(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function nO(e) {
	var t = rO(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function rO(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
function iO(e, t) {
	if (e == null) return {};
	var n, r, i = aO(e, t);
	if (Object.getOwnPropertySymbols) {
		var a = Object.getOwnPropertySymbols(e);
		for (r = 0; r < a.length; r++) n = a[r], t.indexOf(n) === -1 && {}.propertyIsEnumerable.call(e, n) && (i[n] = e[n]);
	}
	return i;
}
function aO(e, t) {
	if (e == null) return {};
	var n = {};
	for (var r in e) if ({}.hasOwnProperty.call(e, r)) {
		if (t.indexOf(r) !== -1) continue;
		n[r] = e[r];
	}
	return n;
}
function oO() {
	var e = W(yg), t = W(xg), n = Qa(), r = W(bg), i = W(vE), a = Dd(), o = Sd();
	v(() => {
		if (e == null) return Hi;
		var s = (s, c, l) => {
			if (t !== l && e === s) {
				if (c.payload.active === !1) {
					n(ST({
						active: !1,
						coordinate: void 0,
						dataKey: void 0,
						index: null,
						label: void 0,
						sourceViewBox: void 0,
						graphicalItemId: void 0
					}));
					return;
				}
				if (r === "index") {
					var u;
					if (o && c != null && (u = c.payload) != null && u.coordinate && c.payload.sourceViewBox) {
						var d = c.payload.coordinate, { x: f, y: p } = d, m = iO(d, QD), { x: h, y: g, width: _, height: v } = c.payload.sourceViewBox, y = eO(eO({}, m), {}, {
							x: o.x + (_ ? (f - h) / _ : 0) * o.width,
							y: o.y + (v ? (p - g) / v : 0) * o.height
						});
						n(eO(eO({}, c), {}, { payload: eO(eO({}, c.payload), {}, { coordinate: y }) }));
					} else n(c);
					return;
				}
				if (i != null) {
					var b;
					typeof r == "function" ? b = i[r(i, {
						activeTooltipIndex: c.payload.index == null ? void 0 : Number(c.payload.index),
						isTooltipActive: c.payload.active,
						activeIndex: c.payload.index == null ? void 0 : Number(c.payload.index),
						activeLabel: c.payload.label,
						activeDataKey: c.payload.dataKey,
						activeCoordinate: c.payload.coordinate
					})] : r === "value" && (b = i.find((e) => String(e.value) === c.payload.label));
					var { coordinate: x } = c.payload;
					if (x == null || o == null) {
						n(ST({
							active: !1,
							coordinate: void 0,
							dataKey: void 0,
							index: null,
							label: void 0,
							sourceViewBox: void 0,
							graphicalItemId: void 0
						}));
						return;
					}
					if (b == null) {
						n(ST({
							active: !1,
							coordinate: void 0,
							dataKey: void 0,
							index: null,
							label: void 0,
							sourceViewBox: c.payload.sourceViewBox,
							graphicalItemId: void 0
						}));
						return;
					}
					var { x: S, y: C } = x, w = Math.min(S, o.x + o.width), T = Math.min(C, o.y + o.height), E = {
						x: a === "horizontal" ? b.coordinate : w,
						y: a === "horizontal" ? T : b.coordinate
					};
					n(ST({
						active: c.payload.active,
						coordinate: E,
						dataKey: c.payload.dataKey,
						index: String(b.index),
						label: c.payload.label,
						sourceViewBox: c.payload.sourceViewBox,
						graphicalItemId: c.payload.graphicalItemId
					}));
				}
			}
		};
		return zD.on(BD, s), () => {
			zD.off(BD, s);
		};
	}, [
		W((e) => e.rootProps.className),
		n,
		t,
		e,
		r,
		i,
		a,
		o
	]);
}
function sO() {
	var e = W(yg), t = W(xg), n = Qa();
	v(() => {
		if (e == null) return Hi;
		var r = (r, i, a) => {
			t !== a && e === r && n(YD(i));
		};
		return zD.on(VD, r), () => {
			zD.off(VD, r);
		};
	}, [
		n,
		t,
		e
	]);
}
function cO() {
	var e = Qa();
	v(() => {
		e(GD());
	}, [e]), oO(), sO();
}
function lO(e, t, n, r, i, a) {
	var o = W((n) => eD(n, e, t)), s = W(EE), c = W(xg), l = W(yg), u = W(bg), d = W(KD)?.sourceViewBox != null, f = Sd();
	v(() => {
		if (!d && l != null && c != null) {
			var e = ST({
				active: a,
				coordinate: n,
				dataKey: o,
				index: i,
				label: typeof r == "number" ? String(r) : r,
				sourceViewBox: f,
				graphicalItemId: s
			});
			zD.emit(BD, l, e, c);
		}
	}, [
		d,
		n,
		o,
		s,
		i,
		r,
		c,
		l,
		u,
		a,
		f
	]);
}
//#endregion
//#region ../../node_modules/recharts/es6/component/Tooltip.js
function uO(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function dO(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? uO(Object(n), !0).forEach(function(t) {
			fO(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : uO(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function fO(e, t, n) {
	return (t = pO(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function pO(e) {
	var t = mO(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function mO(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
function hO(e) {
	return e.dataKey;
}
function gO(e, t) {
	return /* @__PURE__ */ a.isValidElement(e) ? /* @__PURE__ */ a.cloneElement(e, t) : typeof e == "function" ? /* @__PURE__ */ a.createElement(e, t) : /* @__PURE__ */ a.createElement(dp, t);
}
var _O = [], vO = {
	allowEscapeViewBox: {
		x: !1,
		y: !1
	},
	animationDuration: 400,
	animationEasing: "ease",
	axisId: 0,
	contentStyle: {},
	cursor: !0,
	filterNull: !0,
	includeHidden: !1,
	isAnimationActive: "auto",
	itemSorter: "name",
	itemStyle: {},
	labelStyle: {},
	offset: 10,
	reverseDirection: {
		x: !1,
		y: !1
	},
	separator: " : ",
	trigger: "hover",
	useTranslate3d: !1,
	wrapperStyle: {}
};
function yO(e) {
	var t = pa(e, vO), { active: n, allowEscapeViewBox: r, animationDuration: i, animationEasing: o, content: s, filterNull: c, isAnimationActive: l, offset: u, payloadUniqBy: d, position: f, reverseDirection: p, useTranslate3d: m, wrapperStyle: h, cursor: g, shared: _, trigger: y, defaultIndex: b, portal: x, axisId: S } = t, C = Qa(), w = typeof b == "number" ? String(b) : b;
	v(() => {
		C(hT({
			shared: _,
			trigger: y,
			axisId: S,
			active: n,
			defaultIndex: w
		}));
	}, [
		C,
		_,
		y,
		S,
		n,
		w
	]);
	var T = Sd(), D = Op(), O = sT(_), { activeIndex: k, isActive: ee } = W((e) => oD(e, O, y, w)) ?? {}, A = W((e) => aD(e, O, y, w)), j = W((e) => iD(e, O, y, w)), M = W((e) => rD(e, O, y, w)), te = A, ne = LD(), N = n ?? ee ?? !1, [re, ie] = Mo([te, N]), P = O === "axis" ? j : void 0;
	lO(O, y, M, P, k, N);
	var ae = x ?? ne;
	if (ae == null || T == null || O == null) return null;
	var F = te ?? _O;
	N || (F = _O), c && F.length && (F = Ga(F.filter((e) => e.value != null && (e.hide !== !0 || t.includeHidden)), d, hO));
	var oe = F.length > 0, se = dO(dO({}, t), {}, {
		payload: F,
		label: P,
		active: N,
		activeIndex: k,
		coordinate: M,
		accessibilityLayer: D
	}), ce = /* @__PURE__ */ a.createElement(Dp, {
		allowEscapeViewBox: r,
		animationDuration: i,
		animationEasing: o,
		isAnimationActive: l,
		active: N,
		coordinate: M,
		hasPayload: oe,
		offset: u,
		position: f,
		reverseDirection: p,
		useTranslate3d: m,
		viewBox: T,
		wrapperStyle: h,
		lastBoundingBox: re,
		innerRef: ie,
		hasPortalFromProps: !!x
	}, gO(s, se));
	return /* @__PURE__ */ a.createElement(a.Fragment, null, /* @__PURE__ */ E(ce, ae), N && /* @__PURE__ */ a.createElement(FD, {
		cursor: g,
		tooltipEventType: O,
		coordinate: M,
		payload: F,
		index: k
	}));
}
//#endregion
//#region ../../node_modules/recharts/es6/component/Cell.js
var bO = (e) => null;
bO.displayName = "Cell";
//#endregion
//#region ../../node_modules/recharts/es6/util/LRUCache.js
function xO(e, t, n) {
	return (t = SO(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function SO(e) {
	var t = CO(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function CO(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
var wO = class {
	constructor(e) {
		xO(this, "cache", /* @__PURE__ */ new Map()), this.maxSize = e;
	}
	get(e) {
		var t = this.cache.get(e);
		return t !== void 0 && (this.cache.delete(e), this.cache.set(e, t)), t;
	}
	set(e, t) {
		if (this.cache.has(e)) this.cache.delete(e);
		else if (this.cache.size >= this.maxSize) {
			var n = this.cache.keys().next().value;
			n != null && this.cache.delete(n);
		}
		this.cache.set(e, t);
	}
	clear() {
		this.cache.clear();
	}
	size() {
		return this.cache.size;
	}
};
//#endregion
//#region ../../node_modules/recharts/es6/util/DOMUtils.js
function TO(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function EO(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? TO(Object(n), !0).forEach(function(t) {
			DO(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : TO(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function DO(e, t, n) {
	return (t = OO(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function OO(e) {
	var t = kO(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function kO(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
var AO = EO({}, {
	cacheSize: 2e3,
	enableCache: !0
}), jO = new wO(AO.cacheSize), MO = {
	position: "absolute",
	top: "-20000px",
	left: 0,
	padding: 0,
	margin: 0,
	border: "none",
	whiteSpace: "pre"
}, NO = "recharts_measurement_span";
function PO(e, t) {
	return `${e}|${t.fontSize || ""}|${t.fontFamily || ""}|${t.fontWeight || ""}|${t.fontStyle || ""}|${t.letterSpacing || ""}|${t.textTransform || ""}`;
}
var FO = (e, t) => {
	try {
		var n = document.getElementById(NO);
		n || (n = document.createElement("span"), n.setAttribute("id", NO), n.setAttribute("aria-hidden", "true"), document.body.appendChild(n)), Object.assign(n.style, MO, t), n.textContent = `${e}`;
		var r = n.getBoundingClientRect();
		return {
			width: r.width,
			height: r.height
		};
	} catch {
		return {
			width: 0,
			height: 0
		};
	}
}, IO = function(e) {
	var t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
	if (e == null || vp.isSsr) return {
		width: 0,
		height: 0
	};
	if (!AO.enableCache) return FO(e, t);
	var n = PO(e, t), r = jO.get(n);
	if (r) return r;
	var i = FO(e, t);
	return jO.set(n, i), i;
}, LO;
function RO(e, t, n) {
	return (t = zO(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function zO(e) {
	var t = BO(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function BO(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
var VO = /(-?\d+(?:\.\d+)?[a-zA-Z%]*)([*/])(-?\d+(?:\.\d+)?[a-zA-Z%]*)/, HO = /(-?\d+(?:\.\d+)?[a-zA-Z%]*)([+-])(-?\d+(?:\.\d+)?[a-zA-Z%]*)/, UO = /^(px|cm|vh|vw|em|rem|%|mm|in|pt|pc|ex|ch|vmin|vmax|Q)$/, WO = /(-?\d+(?:\.\d+)?)([a-zA-Z%]+)?/, GO = {
	cm: 96 / 2.54,
	mm: 96 / 25.4,
	pt: 96 / 72,
	pc: 96 / 6,
	in: 96,
	Q: 96 / (2.54 * 40),
	px: 1
}, KO = [
	"cm",
	"mm",
	"pt",
	"pc",
	"in",
	"Q",
	"px"
];
function qO(e) {
	return KO.includes(e);
}
var JO = "NaN";
function YO(e, t) {
	return e * GO[t];
}
var XO = class e {
	static parse(t) {
		var [, n, r] = WO.exec(t) ?? [];
		return n == null ? e.NaN : new e(parseFloat(n), r ?? "");
	}
	constructor(e, t) {
		this.num = e, this.unit = t, this.num = e, this.unit = t, Mi(e) && (this.unit = ""), t !== "" && !UO.test(t) && (this.num = NaN, this.unit = ""), qO(t) && (this.num = YO(e, t), this.unit = "px");
	}
	add(t) {
		return this.unit === t.unit ? new e(this.num + t.num, this.unit) : new e(NaN, "");
	}
	subtract(t) {
		return this.unit === t.unit ? new e(this.num - t.num, this.unit) : new e(NaN, "");
	}
	multiply(t) {
		return this.unit !== "" && t.unit !== "" && this.unit !== t.unit ? new e(NaN, "") : new e(this.num * t.num, this.unit || t.unit);
	}
	divide(t) {
		return this.unit !== "" && t.unit !== "" && this.unit !== t.unit ? new e(NaN, "") : new e(this.num / t.num, this.unit || t.unit);
	}
	toString() {
		return `${this.num}${this.unit}`;
	}
	isNaN() {
		return Mi(this.num);
	}
};
LO = XO, RO(XO, "NaN", new LO(NaN, ""));
function ZO(e) {
	if (e == null || e.includes(JO)) return JO;
	for (var t = e; t.includes("*") || t.includes("/");) {
		var [, n, r, i] = VO.exec(t) ?? [], a = XO.parse(n ?? ""), o = XO.parse(i ?? ""), s = r === "*" ? a.multiply(o) : a.divide(o);
		if (s.isNaN()) return JO;
		t = t.replace(VO, s.toString());
	}
	for (; t.includes("+") || /.-\d+(?:\.\d+)?/.test(t);) {
		var [, c, l, u] = HO.exec(t) ?? [], d = XO.parse(c ?? ""), f = XO.parse(u ?? ""), p = l === "+" ? d.add(f) : d.subtract(f);
		if (p.isNaN()) return JO;
		t = t.replace(HO, p.toString());
	}
	return t;
}
var QO = /\(([^()]*)\)/;
function $O(e) {
	for (var t = e, n; (n = QO.exec(t)) != null;) {
		var [, r] = n;
		t = t.replace(QO, ZO(r));
	}
	return t;
}
function ek(e) {
	var t = e.replace(/\s+/g, "");
	return t = $O(t), t = ZO(t), t;
}
function tk(e) {
	try {
		return ek(e);
	} catch {
		return JO;
	}
}
function nk(e) {
	var t = tk(e.slice(5, -1));
	return t === JO ? "" : t;
}
//#endregion
//#region ../../node_modules/recharts/es6/component/Text.js
var rk = [
	"x",
	"y",
	"lineHeight",
	"capHeight",
	"fill",
	"scaleToFit",
	"textAnchor",
	"verticalAnchor"
], ik = [
	"dx",
	"dy",
	"angle",
	"className",
	"breakAll"
];
function ak() {
	return ak = Object.assign ? Object.assign.bind() : function(e) {
		for (var t = 1; t < arguments.length; t++) {
			var n = arguments[t];
			for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
		}
		return e;
	}, ak.apply(null, arguments);
}
function ok(e, t) {
	if (e == null) return {};
	var n, r, i = sk(e, t);
	if (Object.getOwnPropertySymbols) {
		var a = Object.getOwnPropertySymbols(e);
		for (r = 0; r < a.length; r++) n = a[r], t.indexOf(n) === -1 && {}.propertyIsEnumerable.call(e, n) && (i[n] = e[n]);
	}
	return i;
}
function sk(e, t) {
	if (e == null) return {};
	var n = {};
	for (var r in e) if ({}.hasOwnProperty.call(e, r)) {
		if (t.indexOf(r) !== -1) continue;
		n[r] = e[r];
	}
	return n;
}
var ck = /[ \f\n\r\t\v\u2028\u2029]+/, lk = (e) => {
	var { children: t, breakAll: n, style: r } = e;
	try {
		var i = [];
		return U(t) || (i = n ? t.toString().split("") : t.toString().split(ck)), {
			wordsWithComputedWidth: i.map((e) => ({
				word: e,
				width: IO(e, r).width
			})),
			spaceWidth: n ? 0 : IO("\xA0", r).width
		};
	} catch {
		return null;
	}
};
function uk(e) {
	return e === "start" || e === "middle" || e === "end" || e === "inherit";
}
function dk(e) {
	return U(e) || typeof e == "string" || typeof e == "number" || typeof e == "boolean";
}
var fk = (e, t, n, r) => e.reduce((e, i) => {
	var { word: a, width: o } = i, s = e[e.length - 1];
	if (s && o != null && (t == null || r || s.width + o + n < Number(t))) s.words.push(a), s.width += o + n;
	else {
		var c = {
			words: [a],
			width: o
		};
		e.push(c);
	}
	return e;
}, []), pk = (e) => e.reduce((e, t) => e.width > t.width ? e : t), mk = "…", hk = (e, t, n, r, i, a, o, s) => {
	var c = lk({
		breakAll: n,
		style: r,
		children: e.slice(0, t) + mk
	});
	if (!c) return [!1, []];
	var l = fk(c.wordsWithComputedWidth, a, o, s);
	return [l.length > i || pk(l).width > Number(a), l];
}, gk = (e, t, n, r, i) => {
	var { maxLines: a, children: o, style: s, breakAll: c } = e, l = V(a), u = String(o), d = fk(t, r, n, i);
	if (!l || i || !(d.length > a || pk(d).width > Number(r))) return d;
	for (var f = 0, p = u.length - 1, m = 0, h; f <= p && m <= u.length - 1;) {
		var g = Math.floor((f + p) / 2), [_, v] = hk(u, g - 1, c, s, a, r, n, i), [y] = hk(u, g, c, s, a, r, n, i);
		if (!_ && !y && (f = g + 1), _ && y && (p = g - 1), !_ && y) {
			h = v;
			break;
		}
		m++;
	}
	return h || d;
}, _k = (e) => [{
	words: U(e) ? [] : e.toString().split(ck),
	width: void 0
}], vk = (e) => {
	var { width: t, scaleToFit: n, children: r, style: i, breakAll: a, maxLines: o } = e;
	if ((t || n) && !vp.isSsr) {
		var s, c, l = lk({
			breakAll: a,
			children: r,
			style: i
		});
		if (l) {
			var { wordsWithComputedWidth: u, spaceWidth: d } = l;
			s = u, c = d;
		} else return _k(r);
		return gk({
			breakAll: a,
			children: r,
			maxLines: o,
			style: i
		}, s, c, t, !!n);
	}
	return _k(r);
}, yk = "#808080", bk = {
	angle: 0,
	breakAll: !1,
	capHeight: "0.71em",
	fill: yk,
	lineHeight: "1em",
	scaleToFit: !1,
	textAnchor: "start",
	verticalAnchor: "end",
	x: 0,
	y: 0
}, xk = /* @__PURE__ */ p((e, t) => {
	var n = pa(e, bk), { x: r, y: i, lineHeight: o, capHeight: s, fill: c, scaleToFit: l, textAnchor: u, verticalAnchor: d } = n, f = ok(n, rk), p = x(() => vk({
		breakAll: f.breakAll,
		children: f.children,
		maxLines: f.maxLines,
		scaleToFit: l,
		style: f.style,
		width: f.width
	}), [
		f.breakAll,
		f.children,
		f.maxLines,
		l,
		f.style,
		f.width
	]), { dx: m, dy: h, angle: g, className: _, breakAll: v } = f, y = ok(f, ik);
	if (!Pi(r) || !Pi(i) || p.length === 0) return null;
	var b = Number(r) + (V(m) ? m : 0), S = Number(i) + (V(h) ? h : 0);
	if (!J(b) || !J(S)) return null;
	var C;
	switch (d) {
		case "start":
			C = nk(`calc(${s})`);
			break;
		case "middle":
			C = nk(`calc(${(p.length - 1) / 2} * -${o} + (${s} / 2))`);
			break;
		default:
			C = nk(`calc(${p.length - 1} * -${o})`);
			break;
	}
	var w = [], T = p[0];
	if (l && T != null) {
		var E = T.width, { width: D } = f;
		w.push(`scale(${V(D) && V(E) ? D / E : 1})`);
	}
	return g && w.push(`rotate(${g}, ${b}, ${S})`), w.length && (y.transform = w.join(" ")), /* @__PURE__ */ a.createElement("text", ak({}, Rn(y), {
		ref: t,
		x: b,
		y: S,
		className: P("recharts-text", _),
		textAnchor: u,
		fill: c.includes("url") ? yk : c
	}), p.map((e, t) => {
		var n = e.words.join(v ? "" : " ");
		return /* @__PURE__ */ a.createElement("tspan", {
			x: b,
			dy: t === 0 ? C : o,
			key: `${n}-${t}`
		}, n);
	}));
});
xk.displayName = "Text";
//#endregion
//#region ../../node_modules/recharts/es6/cartesian/getCartesianPosition.js
function Sk(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function Ck(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? Sk(Object(n), !0).forEach(function(t) {
			wk(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Sk(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function wk(e, t, n) {
	return (t = Tk(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function Tk(e) {
	var t = Ek(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function Ek(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
var Dk = (e) => {
	var { viewBox: t, position: n, offset: r = 0, parentViewBox: i, clamp: a } = e, { x: o, y: s, height: c, upperWidth: l, lowerWidth: u } = xd(t), d = o, f = o + (l - u) / 2, p = (d + f) / 2, m = (l + u) / 2, h = d + l / 2, g = c >= 0 ? 1 : -1, _ = g * r, v = g > 0 ? "end" : "start", y = g > 0 ? "start" : "end", b = l >= 0 ? 1 : -1, x = b * r, S = b > 0 ? "end" : "start", C = b > 0 ? "start" : "end", w = i;
	if (n === "top") {
		var T = {
			x: d + l / 2,
			y: s - _,
			horizontalAnchor: "middle",
			verticalAnchor: v
		};
		return a && w && (T.height = Math.max(s - w.y, 0), T.width = l), T;
	}
	if (n === "bottom") {
		var E = {
			x: f + u / 2,
			y: s + c + _,
			horizontalAnchor: "middle",
			verticalAnchor: y
		};
		return a && w && (E.height = Math.max(w.y + w.height - (s + c), 0), E.width = u), E;
	}
	if (n === "left") {
		var D = {
			x: p - x,
			y: s + c / 2,
			horizontalAnchor: S,
			verticalAnchor: "middle"
		};
		return a && w && (D.width = Math.max(D.x - w.x, 0), D.height = c), D;
	}
	if (n === "right") {
		var O = {
			x: p + m + x,
			y: s + c / 2,
			horizontalAnchor: C,
			verticalAnchor: "middle"
		};
		return a && w && (O.width = Math.max(w.x + w.width - O.x, 0), O.height = c), O;
	}
	var k = a && w ? {
		width: m,
		height: c
	} : {};
	return n === "insideLeft" ? Ck({
		x: p + x,
		y: s + c / 2,
		horizontalAnchor: C,
		verticalAnchor: "middle"
	}, k) : n === "insideRight" ? Ck({
		x: p + m - x,
		y: s + c / 2,
		horizontalAnchor: S,
		verticalAnchor: "middle"
	}, k) : n === "insideTop" ? Ck({
		x: d + l / 2,
		y: s + _,
		horizontalAnchor: "middle",
		verticalAnchor: y
	}, k) : n === "insideBottom" ? Ck({
		x: f + u / 2,
		y: s + c - _,
		horizontalAnchor: "middle",
		verticalAnchor: v
	}, k) : n === "insideTopLeft" ? Ck({
		x: d + x,
		y: s + _,
		horizontalAnchor: C,
		verticalAnchor: y
	}, k) : n === "insideTopRight" ? Ck({
		x: d + l - x,
		y: s + _,
		horizontalAnchor: S,
		verticalAnchor: y
	}, k) : n === "insideBottomLeft" ? Ck({
		x: f + x,
		y: s + c - _,
		horizontalAnchor: C,
		verticalAnchor: v
	}, k) : n === "insideBottomRight" ? Ck({
		x: f + u - x,
		y: s + c - _,
		horizontalAnchor: S,
		verticalAnchor: v
	}, k) : n && typeof n == "object" && (V(n.x) || Ni(n.x)) && (V(n.y) || Ni(n.y)) ? Ck({
		x: o + Li(n.x, m),
		y: s + Li(n.y, c),
		horizontalAnchor: "end",
		verticalAnchor: "end"
	}, k) : Ck({
		x: h,
		y: s + c / 2,
		horizontalAnchor: "middle",
		verticalAnchor: "middle"
	}, k);
}, Ok = ["labelRef"], kk = ["content"];
function Ak(e, t) {
	if (e == null) return {};
	var n, r, i = jk(e, t);
	if (Object.getOwnPropertySymbols) {
		var a = Object.getOwnPropertySymbols(e);
		for (r = 0; r < a.length; r++) n = a[r], t.indexOf(n) === -1 && {}.propertyIsEnumerable.call(e, n) && (i[n] = e[n]);
	}
	return i;
}
function jk(e, t) {
	if (e == null) return {};
	var n = {};
	for (var r in e) if ({}.hasOwnProperty.call(e, r)) {
		if (t.indexOf(r) !== -1) continue;
		n[r] = e[r];
	}
	return n;
}
function Mk(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function Nk(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? Mk(Object(n), !0).forEach(function(t) {
			Pk(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Mk(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function Pk(e, t, n) {
	return (t = Fk(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function Fk(e) {
	var t = Ik(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function Ik(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
function Lk() {
	return Lk = Object.assign ? Object.assign.bind() : function(e) {
		for (var t = 1; t < arguments.length; t++) {
			var n = arguments[t];
			for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
		}
		return e;
	}, Lk.apply(null, arguments);
}
var Rk = /* @__PURE__ */ d(null), zk = (e) => {
	var { x: t, y: n, upperWidth: r, lowerWidth: i, width: o, height: s, children: c } = e, l = x(() => ({
		x: t,
		y: n,
		upperWidth: r,
		lowerWidth: i,
		width: o,
		height: s
	}), [
		t,
		n,
		r,
		i,
		o,
		s
	]);
	return /* @__PURE__ */ a.createElement(Rk.Provider, { value: l }, c);
}, Bk = () => {
	var e = _(Rk), t = Sd();
	return e || (t ? xd(t) : void 0);
}, Vk = /* @__PURE__ */ d(null), Hk = () => {
	var e = _(Vk), t = W(Ug);
	return e || t;
}, Uk = (e) => {
	var { value: t, formatter: n } = e, r = U(e.children) ? t : e.children;
	return typeof n == "function" ? n(r) : r;
}, Wk = (e) => e != null && typeof e == "function", Gk = (e, t) => ji(t - e) * Math.min(Math.abs(t - e), 360), Kk = (e, t, n, r, i) => {
	var { offset: o, className: s } = e, { cx: c, cy: l, innerRadius: u, outerRadius: d, startAngle: f, endAngle: p, clockWise: m } = i, h = (u + d) / 2, g = Gk(f, p), _ = g >= 0 ? 1 : -1, v, y;
	switch (t) {
		case "insideStart":
			v = f + _ * o, y = m;
			break;
		case "insideEnd":
			v = p - _ * o, y = !m;
			break;
		case "end":
			v = p + _ * o, y = m;
			break;
		default: throw Error(`Unsupported position ${t}`);
	}
	y = g <= 0 ? y : !y;
	var b = yh(c, l, h, v), x = yh(c, l, h, v + (y ? 1 : -1) * 359), S = `M${b.x},${b.y}
    A${h},${h},0,1,${+!y},
    ${x.x},${x.y}`, C = U(e.id) ? Ii("recharts-radial-line-") : e.id;
	return /* @__PURE__ */ a.createElement("text", Lk({}, r, {
		dominantBaseline: "central",
		className: P("recharts-radial-bar-label", s)
	}), /* @__PURE__ */ a.createElement("defs", null, /* @__PURE__ */ a.createElement("path", {
		id: C,
		d: S
	})), /* @__PURE__ */ a.createElement("textPath", { xlinkHref: `#${C}` }, n));
}, qk = (e, t, n) => {
	var { cx: r, cy: i, innerRadius: a, outerRadius: o, startAngle: s, endAngle: c } = e, l = (s + c) / 2;
	if (n === "outside") {
		var { x: u, y: d } = yh(r, i, o + t, l);
		return {
			x: u,
			y: d,
			textAnchor: u >= r ? "start" : "end",
			verticalAnchor: "middle"
		};
	}
	if (n === "center") return {
		x: r,
		y: i,
		textAnchor: "middle",
		verticalAnchor: "middle"
	};
	if (n === "centerTop") return {
		x: r,
		y: i,
		textAnchor: "middle",
		verticalAnchor: "start"
	};
	if (n === "centerBottom") return {
		x: r,
		y: i,
		textAnchor: "middle",
		verticalAnchor: "end"
	};
	var { x: f, y: p } = yh(r, i, (a + o) / 2, l);
	return {
		x: f,
		y: p,
		textAnchor: "middle",
		verticalAnchor: "middle"
	};
}, Jk = (e) => e != null && "cx" in e && V(e.cx), Yk = {
	angle: 0,
	offset: 5,
	zIndex: Cg.label,
	position: "middle",
	textBreakAll: !1
};
function Xk(e) {
	if (!Jk(e)) return e;
	var { cx: t, cy: n, outerRadius: r } = e, i = r * 2;
	return {
		x: t - r,
		y: n - r,
		width: i,
		upperWidth: i,
		lowerWidth: i,
		height: i
	};
}
function Zk(e) {
	var t = pa(e, Yk), { viewBox: n, parentViewBox: r, position: i, value: o, children: s, content: c, className: l = "", textBreakAll: d, labelRef: p } = t, h = Hk(), g = Bk(), _ = n == null ? i === "center" ? g : h ?? g : Jk(n) ? n : xd(n), v, y, b = Xk(_);
	if (!_ || U(o) && U(s) && !/* @__PURE__ */ m(c) && typeof c != "function") return null;
	var x = Nk(Nk({}, t), {}, { viewBox: _ });
	if (/* @__PURE__ */ m(c)) {
		var { labelRef: S } = x;
		return /* @__PURE__ */ u(c, Ak(x, Ok));
	}
	if (typeof c == "function") {
		var { content: C } = x;
		if (v = /* @__PURE__ */ f(c, Ak(x, kk)), /* @__PURE__ */ m(v)) return v;
	} else v = Uk(t);
	var w = Rn(t);
	if (Jk(_)) {
		if (i === "insideStart" || i === "insideEnd" || i === "end") return Kk(t, i, v, w, _);
		y = qk(_, t.offset, t.position);
	} else {
		if (!b) return null;
		var T = Dk({
			viewBox: b,
			position: i,
			offset: t.offset,
			parentViewBox: Jk(r) ? void 0 : r,
			clamp: !0
		});
		y = Nk(Nk({
			x: T.x,
			y: T.y,
			textAnchor: T.horizontalAnchor,
			verticalAnchor: T.verticalAnchor
		}, T.width === void 0 ? {} : { width: T.width }), T.height === void 0 ? {} : { height: T.height });
	}
	return /* @__PURE__ */ a.createElement(ED, { zIndex: t.zIndex }, /* @__PURE__ */ a.createElement(xk, Lk({
		ref: p,
		className: P("recharts-label", l)
	}, w, y, {
		textAnchor: uk(w.textAnchor) ? w.textAnchor : y.textAnchor,
		breakAll: d
	}), v));
}
Zk.displayName = "Label";
var Qk = (e, t, n) => {
	if (!e) return null;
	var r = {
		viewBox: t,
		labelRef: n
	};
	return e === !0 ? /* @__PURE__ */ a.createElement(Zk, Lk({ key: "label-implicit" }, r)) : Pi(e) ? /* @__PURE__ */ a.createElement(Zk, Lk({
		key: "label-implicit",
		value: e
	}, r)) : /* @__PURE__ */ m(e) ? e.type === Zk ? /* @__PURE__ */ u(e, Nk({ key: "label-implicit" }, r)) : /* @__PURE__ */ a.createElement(Zk, Lk({
		key: "label-implicit",
		content: e
	}, r)) : Wk(e) ? /* @__PURE__ */ a.createElement(Zk, Lk({
		key: "label-implicit",
		content: e
	}, r)) : e && typeof e == "object" ? /* @__PURE__ */ a.createElement(Zk, Lk({}, e, { key: "label-implicit" }, r)) : null;
};
function $k(e) {
	var { label: t, labelRef: n } = e;
	return Qk(t, Bk(), n) || null;
}
//#endregion
//#region ../../node_modules/recharts/es6/component/LabelList.js
var eA = ["valueAccessor"], tA = [
	"dataKey",
	"clockWise",
	"id",
	"textBreakAll",
	"zIndex"
];
function nA() {
	return nA = Object.assign ? Object.assign.bind() : function(e) {
		for (var t = 1; t < arguments.length; t++) {
			var n = arguments[t];
			for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
		}
		return e;
	}, nA.apply(null, arguments);
}
function rA(e, t) {
	if (e == null) return {};
	var n, r, i = iA(e, t);
	if (Object.getOwnPropertySymbols) {
		var a = Object.getOwnPropertySymbols(e);
		for (r = 0; r < a.length; r++) n = a[r], t.indexOf(n) === -1 && {}.propertyIsEnumerable.call(e, n) && (i[n] = e[n]);
	}
	return i;
}
function iA(e, t) {
	if (e == null) return {};
	var n = {};
	for (var r in e) if ({}.hasOwnProperty.call(e, r)) {
		if (t.indexOf(r) !== -1) continue;
		n[r] = e[r];
	}
	return n;
}
var aA = (e) => {
	var t = Array.isArray(e.value) ? e.value[e.value.length - 1] : e.value;
	if (dk(t)) return t;
}, oA = /* @__PURE__ */ d(void 0), sA = oA.Provider, cA = /* @__PURE__ */ d(void 0);
cA.Provider;
function lA() {
	return _(oA);
}
function uA() {
	return _(cA);
}
function dA(e) {
	var { valueAccessor: t = aA } = e, n = rA(e, eA), { dataKey: r, clockWise: i, id: o, textBreakAll: s, zIndex: c } = n, l = rA(n, tA), u = lA(), d = uA(), f = u || d;
	return !f || !f.length ? null : /* @__PURE__ */ a.createElement(ED, { zIndex: c ?? Cg.label }, /* @__PURE__ */ a.createElement(Yn, { className: "recharts-label-list" }, f.map((e, i) => {
		var c = U(r) ? t(e, i) : Y(e.payload, r), u = U(o) ? {} : { id: `${o}-${i}` };
		return /* @__PURE__ */ a.createElement(Zk, nA({ key: `label-${i}` }, Rn(e), l, u, {
			fill: n.fill ?? e.fill,
			parentViewBox: e.parentViewBox,
			value: c,
			textBreakAll: s,
			viewBox: e.viewBox,
			index: i,
			zIndex: 0
		}));
	})));
}
dA.displayName = "LabelList";
function fA(e) {
	var { label: t } = e;
	return t ? t === !0 ? /* @__PURE__ */ a.createElement(dA, { key: "labelList-implicit" }) : /* @__PURE__ */ a.isValidElement(t) || Wk(t) ? /* @__PURE__ */ a.createElement(dA, {
		key: "labelList-implicit",
		content: t
	}) : typeof t == "object" ? /* @__PURE__ */ a.createElement(dA, nA({ key: "labelList-implicit" }, t, { type: String(t.type) })) : null : null;
}
//#endregion
//#region ../../node_modules/recharts/es6/shape/Dot.js
function pA() {
	return pA = Object.assign ? Object.assign.bind() : function(e) {
		for (var t = 1; t < arguments.length; t++) {
			var n = arguments[t];
			for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
		}
		return e;
	}, pA.apply(null, arguments);
}
var mA = (e) => {
	var { cx: t, cy: n, r, className: i } = e, o = P("recharts-dot", i);
	return V(t) && V(n) && V(r) ? /* @__PURE__ */ a.createElement("circle", pA({}, In(e), aa(e), {
		className: o,
		cx: t,
		cy: n,
		r
	})) : null;
}, hA = rl({
	name: "polarAxis",
	initialState: {
		radiusAxis: {},
		angleAxis: {}
	},
	reducers: {
		addRadiusAxis(e, t) {
			e.radiusAxis[t.payload.id] = Z(t.payload);
		},
		removeRadiusAxis(e, t) {
			delete e.radiusAxis[t.payload.id];
		},
		addAngleAxis(e, t) {
			e.angleAxis[t.payload.id] = Z(t.payload);
		},
		removeAngleAxis(e, t) {
			delete e.angleAxis[t.payload.id];
		}
	}
}), { addRadiusAxis: gA, removeRadiusAxis: _A, addAngleAxis: vA, removeAngleAxis: yA } = hA.actions, bA = hA.reducer;
//#endregion
//#region ../../node_modules/recharts/es6/util/getClassNameFromUnknown.js
function xA(e) {
	return e && typeof e == "object" && "className" in e && typeof e.className == "string" ? e.className : "";
}
//#endregion
//#region ../../node_modules/react-is/cjs/react-is.production.min.js
var SA = /* @__PURE__ */ M(((e) => {
	var t = 60103, n = 60106, r = 60107, i = 60108, a = 60114, o = 60109, s = 60110, c = 60112, l = 60113, u = 60120, d = 60115, f = 60116, p = 60121, m = 60122, h = 60117, g = 60129, _ = 60131;
	if (typeof Symbol == "function" && Symbol.for) {
		var v = Symbol.for;
		t = v("react.element"), n = v("react.portal"), r = v("react.fragment"), i = v("react.strict_mode"), a = v("react.profiler"), o = v("react.provider"), s = v("react.context"), c = v("react.forward_ref"), l = v("react.suspense"), u = v("react.suspense_list"), d = v("react.memo"), f = v("react.lazy"), p = v("react.block"), m = v("react.server.block"), h = v("react.fundamental"), g = v("react.debug_trace_mode"), _ = v("react.legacy_hidden");
	}
	function y(e) {
		if (typeof e == "object" && e) {
			var p = e.$$typeof;
			switch (p) {
				case t: switch (e = e.type, e) {
					case r:
					case a:
					case i:
					case l:
					case u: return e;
					default: switch (e &&= e.$$typeof, e) {
						case s:
						case c:
						case f:
						case d:
						case o: return e;
						default: return p;
					}
				}
				case n: return p;
			}
		}
	}
	var b = o, x = t, S = c, C = r, w = f, T = d, E = n, D = a, O = i, k = l;
	e.ContextConsumer = s, e.ContextProvider = b, e.Element = x, e.ForwardRef = S, e.Fragment = C, e.Lazy = w, e.Memo = T, e.Portal = E, e.Profiler = D, e.StrictMode = O, e.Suspense = k, e.isAsyncMode = function() {
		return !1;
	}, e.isConcurrentMode = function() {
		return !1;
	}, e.isContextConsumer = function(e) {
		return y(e) === s;
	}, e.isContextProvider = function(e) {
		return y(e) === o;
	}, e.isElement = function(e) {
		return typeof e == "object" && !!e && e.$$typeof === t;
	}, e.isForwardRef = function(e) {
		return y(e) === c;
	}, e.isFragment = function(e) {
		return y(e) === r;
	}, e.isLazy = function(e) {
		return y(e) === f;
	}, e.isMemo = function(e) {
		return y(e) === d;
	}, e.isPortal = function(e) {
		return y(e) === n;
	}, e.isProfiler = function(e) {
		return y(e) === a;
	}, e.isStrictMode = function(e) {
		return y(e) === i;
	}, e.isSuspense = function(e) {
		return y(e) === l;
	}, e.isValidElementType = function(e) {
		return !!(typeof e == "string" || typeof e == "function" || e === r || e === a || e === g || e === i || e === l || e === u || e === _ || typeof e == "object" && e && (e.$$typeof === f || e.$$typeof === d || e.$$typeof === o || e.$$typeof === s || e.$$typeof === c || e.$$typeof === h || e.$$typeof === p || e[0] === m));
	}, e.typeOf = y;
})), CA = /* @__PURE__ */ M(((e) => {
	process.env.NODE_ENV !== "production" && (function() {
		var t = 60103, n = 60106, r = 60107, i = 60108, a = 60114, o = 60109, s = 60110, c = 60112, l = 60113, u = 60120, d = 60115, f = 60116, p = 60121, m = 60122, h = 60117, g = 60129, _ = 60131;
		if (typeof Symbol == "function" && Symbol.for) {
			var v = Symbol.for;
			t = v("react.element"), n = v("react.portal"), r = v("react.fragment"), i = v("react.strict_mode"), a = v("react.profiler"), o = v("react.provider"), s = v("react.context"), c = v("react.forward_ref"), l = v("react.suspense"), u = v("react.suspense_list"), d = v("react.memo"), f = v("react.lazy"), p = v("react.block"), m = v("react.server.block"), h = v("react.fundamental"), v("react.scope"), v("react.opaque.id"), g = v("react.debug_trace_mode"), v("react.offscreen"), _ = v("react.legacy_hidden");
		}
		var y = !1;
		function b(e) {
			return !!(typeof e == "string" || typeof e == "function" || e === r || e === a || e === g || e === i || e === l || e === u || e === _ || y || typeof e == "object" && e && (e.$$typeof === f || e.$$typeof === d || e.$$typeof === o || e.$$typeof === s || e.$$typeof === c || e.$$typeof === h || e.$$typeof === p || e[0] === m));
		}
		function x(e) {
			if (typeof e == "object" && e) {
				var p = e.$$typeof;
				switch (p) {
					case t:
						var m = e.type;
						switch (m) {
							case r:
							case a:
							case i:
							case l:
							case u: return m;
							default:
								var h = m && m.$$typeof;
								switch (h) {
									case s:
									case c:
									case f:
									case d:
									case o: return h;
									default: return p;
								}
						}
					case n: return p;
				}
			}
		}
		var S = s, C = o, w = t, T = c, E = r, D = f, O = d, k = n, ee = a, A = i, j = l, M = !1, te = !1;
		function ne(e) {
			return M || (M = !0, console.warn("The ReactIs.isAsyncMode() alias has been deprecated, and will be removed in React 18+.")), !1;
		}
		function N(e) {
			return te || (te = !0, console.warn("The ReactIs.isConcurrentMode() alias has been deprecated, and will be removed in React 18+.")), !1;
		}
		function re(e) {
			return x(e) === s;
		}
		function ie(e) {
			return x(e) === o;
		}
		function P(e) {
			return typeof e == "object" && !!e && e.$$typeof === t;
		}
		function ae(e) {
			return x(e) === c;
		}
		function F(e) {
			return x(e) === r;
		}
		function oe(e) {
			return x(e) === f;
		}
		function se(e) {
			return x(e) === d;
		}
		function ce(e) {
			return x(e) === n;
		}
		function le(e) {
			return x(e) === a;
		}
		function ue(e) {
			return x(e) === i;
		}
		function de(e) {
			return x(e) === l;
		}
		e.ContextConsumer = S, e.ContextProvider = C, e.Element = w, e.ForwardRef = T, e.Fragment = E, e.Lazy = D, e.Memo = O, e.Portal = k, e.Profiler = ee, e.StrictMode = A, e.Suspense = j, e.isAsyncMode = ne, e.isConcurrentMode = N, e.isContextConsumer = re, e.isContextProvider = ie, e.isElement = P, e.isForwardRef = ae, e.isFragment = F, e.isLazy = oe, e.isMemo = se, e.isPortal = ce, e.isProfiler = le, e.isStrictMode = ue, e.isSuspense = de, e.isValidElementType = b, e.typeOf = x;
	})();
})), wA = (/* @__PURE__ */ M(((e, t) => {
	process.env.NODE_ENV === "production" ? t.exports = SA() : t.exports = CA();
})))(), TA = (e) => typeof e == "string" ? e : e ? e.displayName || e.name || "Component" : "", EA = null, DA = null, OA = (e) => {
	if (e === EA && Array.isArray(DA)) return DA;
	var t = [];
	return s.forEach(e, (e) => {
		U(e) || ((0, wA.isFragment)(e) ? t = t.concat(OA(e.props.children)) : t.push(e));
	}), DA = t, EA = e, t;
};
function kA(e, t) {
	var n = [], r = [];
	return r = Array.isArray(t) ? t.map((e) => TA(e)) : [TA(t)], OA(e).forEach((e) => {
		var t = (0, Ai.default)(e, "type.displayName") || (0, Ai.default)(e, "type.name");
		t && r.indexOf(t) !== -1 && n.push(e);
	}), n;
}
var AA = (e) => e && typeof e == "object" && "clipDot" in e ? !!e.clipDot : !0, jA = /* @__PURE__ */ M(((e) => {
	Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
	function t(e) {
		if (typeof e != "object" || !e) return !1;
		if (Object.getPrototypeOf(e) === null) return !0;
		if (Object.prototype.toString.call(e) !== "[object Object]") {
			let t = e[Symbol.toStringTag];
			return t == null || !Object.getOwnPropertyDescriptor(e, Symbol.toStringTag)?.writable ? !1 : e.toString() === `[object ${t}]`;
		}
		let t = e;
		for (; Object.getPrototypeOf(t) !== null;) t = Object.getPrototypeOf(t);
		return Object.getPrototypeOf(e) === t;
	}
	e.isPlainObject = t;
})), MA = /* @__PURE__ */ M(((e, t) => {
	t.exports = jA().isPlainObject;
})), NA, PA, FA, IA, LA;
function RA(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function zA(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? RA(Object(n), !0).forEach(function(t) {
			BA(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : RA(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function BA(e, t, n) {
	return (t = VA(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function VA(e) {
	var t = HA(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function HA(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
function UA() {
	return UA = Object.assign ? Object.assign.bind() : function(e) {
		for (var t = 1; t < arguments.length; t++) {
			var n = arguments[t];
			for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
		}
		return e;
	}, UA.apply(null, arguments);
}
function WA(e, t) {
	return t ||= e.slice(0), Object.freeze(Object.defineProperties(e, { raw: { value: Object.freeze(t) } }));
}
var GA = (e, t, n, r, i) => {
	var a = n - r, o = ki(NA ||= WA([
		"M ",
		",",
		""
	]), e, t);
	return o += ki(PA ||= WA([
		"L ",
		",",
		""
	]), e + n, t), o += ki(FA ||= WA([
		"L ",
		",",
		""
	]), e + n - a / 2, t + i), o += ki(IA ||= WA([
		"L ",
		",",
		""
	]), e + n - a / 2 - r, t + i), o += ki(LA ||= WA([
		"L ",
		",",
		" Z"
	]), e, t), o;
}, KA = {
	x: 0,
	y: 0,
	upperWidth: 0,
	lowerWidth: 0,
	height: 0,
	isUpdateAnimationActive: !1,
	animationBegin: 0,
	animationDuration: 1500,
	animationEasing: "ease"
}, qA = (e) => {
	var t = pa(e, KA), { x: n, y: r, upperWidth: i, lowerWidth: o, height: s, className: c } = t, { animationEasing: l, animationDuration: u, animationBegin: d, isUpdateAnimationActive: f } = t, p = S(null), [m, h] = C(-1), g = S(i), _ = S(o), y = S(s), b = S(n), x = S(r), w = Vm(e, "trapezoid-");
	if (v(() => {
		if (p.current && p.current.getTotalLength) try {
			var e = p.current.getTotalLength();
			e && h(e);
		} catch {}
	}, []), n !== +n || r !== +r || i !== +i || o !== +o || s !== +s || i === 0 && o === 0 || s === 0) return null;
	var T = P("recharts-trapezoid", c);
	if (!f) return /* @__PURE__ */ a.createElement("g", null, /* @__PURE__ */ a.createElement("path", UA({}, Rn(t), {
		className: T,
		d: GA(n, r, i, o, s)
	})));
	var E = g.current, D = _.current, O = y.current, k = b.current, ee = x.current, A = `0px ${m === -1 ? 1 : m}px`, j = `${m}px ${m}px`, M = cm(["strokeDasharray"], u, l);
	return /* @__PURE__ */ a.createElement(Bm, {
		animationId: w,
		key: w,
		canBegin: m > 0,
		duration: u,
		easing: l,
		isActive: f,
		begin: d
	}, (e) => {
		var c = H(E, i, e), l = H(D, o, e), u = H(O, s, e), d = H(k, n, e), f = H(ee, r, e);
		p.current && (g.current = c, _.current = l, y.current = u, b.current = d, x.current = f);
		var m = e > 0 ? {
			transition: M,
			strokeDasharray: j
		} : { strokeDasharray: A };
		return /* @__PURE__ */ a.createElement("path", UA({}, Rn(t), {
			className: T,
			d: GA(d, f, c, l, u),
			ref: p,
			style: zA(zA({}, m), t.style)
		}));
	});
}, JA = /* @__PURE__ */ N(MA()), YA = [
	"option",
	"shapeType",
	"activeClassName",
	"inActiveClassName"
];
function XA(e, t) {
	if (e == null) return {};
	var n, r, i = ZA(e, t);
	if (Object.getOwnPropertySymbols) {
		var a = Object.getOwnPropertySymbols(e);
		for (r = 0; r < a.length; r++) n = a[r], t.indexOf(n) === -1 && {}.propertyIsEnumerable.call(e, n) && (i[n] = e[n]);
	}
	return i;
}
function ZA(e, t) {
	if (e == null) return {};
	var n = {};
	for (var r in e) if ({}.hasOwnProperty.call(e, r)) {
		if (t.indexOf(r) !== -1) continue;
		n[r] = e[r];
	}
	return n;
}
function QA(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function $A(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? QA(Object(n), !0).forEach(function(t) {
			ej(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : QA(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function ej(e, t, n) {
	return (t = tj(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function tj(e) {
	var t = nj(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function nj(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
function rj(e, t) {
	return $A($A({}, t), e);
}
function ij(e, t) {
	return e === "symbols";
}
function aj(e) {
	var { shapeType: t, elementProps: n } = e;
	switch (t) {
		case "rectangle": return /* @__PURE__ */ a.createElement(dh, n);
		case "trapezoid": return /* @__PURE__ */ a.createElement(qA, n);
		case "sector": return /* @__PURE__ */ a.createElement(Vh, n);
		case "symbols":
			if (ij(t, n)) return /* @__PURE__ */ a.createElement(ra, n);
			break;
		case "curve": return /* @__PURE__ */ a.createElement(Up, n);
		default: return null;
	}
}
function oj(e) {
	return /* @__PURE__ */ m(e) ? e.props : e;
}
function sj(e) {
	var { option: t, shapeType: n, activeClassName: r = "recharts-active-shape", inActiveClassName: i = "recharts-shape" } = e, o = XA(e, YA), s;
	if (/* @__PURE__ */ m(t)) s = /* @__PURE__ */ u(t, $A($A({}, o), oj(t)));
	else if (typeof t == "function") s = t(o, o.index);
	else if ((0, JA.default)(t) && typeof t != "boolean") {
		var c = rj(t, o);
		s = /* @__PURE__ */ a.createElement(aj, {
			shapeType: n,
			elementProps: c
		});
	} else {
		var l = o;
		s = /* @__PURE__ */ a.createElement(aj, {
			shapeType: n,
			elementProps: l
		});
	}
	return o.isActive ? /* @__PURE__ */ a.createElement(Yn, { className: r }, s) : /* @__PURE__ */ a.createElement(Yn, { className: i }, s);
}
//#endregion
//#region ../../node_modules/recharts/es6/context/tooltipContext.js
var cj = (e, t, n) => {
	var r = Qa();
	return (i, a) => (o) => {
		e?.(i, a, o), r(gT({
			activeIndex: String(a),
			activeDataKey: t,
			activeCoordinate: i.tooltipPosition,
			activeGraphicalItemId: n
		}));
	};
}, lj = (e) => {
	var t = Qa();
	return (n, r) => (i) => {
		e?.(n, r, i), t(_T());
	};
}, uj = (e, t, n) => {
	var r = Qa();
	return (i, a) => (o) => {
		e?.(i, a, o), r(yT({
			activeIndex: String(a),
			activeDataKey: t,
			activeCoordinate: i.tooltipPosition,
			activeGraphicalItemId: n
		}));
	};
};
//#endregion
//#region ../../node_modules/recharts/es6/state/SetTooltipEntrySettings.js
function dj(e) {
	var { tooltipEntrySettings: t } = e, n = Qa(), r = Gu(), i = S(null);
	return b(() => {
		r || (i.current === null ? n(fT(t)) : i.current !== t && n(pT({
			prev: i.current,
			next: t
		})), i.current = t);
	}, [
		t,
		n,
		r
	]), b(() => () => {
		i.current &&= (n(mT(i.current)), null);
	}, [n]), null;
}
//#endregion
//#region ../../node_modules/recharts/es6/state/SetLegendPayload.js
function fj(e) {
	var { legendPayload: t } = e, n = Qa(), r = Gu(), i = S(null);
	return b(() => {
		r || (i.current === null ? n(Mf(t)) : i.current !== t && n(Nf({
			prev: i.current,
			next: t
		})), i.current = t);
	}, [
		n,
		r,
		t
	]), b(() => () => {
		i.current &&= (n(Pf(i.current)), null);
	}, [n]), null;
}
//#endregion
//#region ../../node_modules/recharts/es6/util/useId.js
var pj = a.useId ?? (() => {
	var [e] = a.useState(() => Ii("uid-"));
	return e;
});
//#endregion
//#region ../../node_modules/recharts/es6/util/useUniqueId.js
function mj(e, t) {
	var n = pj();
	return t || (e ? `${e}-${n}` : n);
}
//#endregion
//#region ../../node_modules/recharts/es6/context/RegisterGraphicalItemId.js
var hj = /* @__PURE__ */ d(void 0), gj = (e) => {
	var { id: t, type: n, children: r } = e, i = mj(`recharts-${n}`, t);
	return /* @__PURE__ */ a.createElement(hj.Provider, { value: i }, r(i));
}, _j = rl({
	name: "graphicalItems",
	initialState: {
		cartesianItems: [],
		polarItems: []
	},
	reducers: {
		addCartesianGraphicalItem: {
			reducer(e, t) {
				e.cartesianItems.push(Z(t.payload));
			},
			prepare: K()
		},
		replaceCartesianGraphicalItem: {
			reducer(e, t) {
				var { prev: n, next: r } = t.payload, i = gc(e).cartesianItems.indexOf(Z(n));
				i > -1 && (e.cartesianItems[i] = Z(r));
			},
			prepare: K()
		},
		removeCartesianGraphicalItem: {
			reducer(e, t) {
				var n = gc(e).cartesianItems.indexOf(Z(t.payload));
				n > -1 && e.cartesianItems.splice(n, 1);
			},
			prepare: K()
		},
		addPolarGraphicalItem: {
			reducer(e, t) {
				e.polarItems.push(Z(t.payload));
			},
			prepare: K()
		},
		removePolarGraphicalItem: {
			reducer(e, t) {
				var n = gc(e).polarItems.indexOf(Z(t.payload));
				n > -1 && e.polarItems.splice(n, 1);
			},
			prepare: K()
		},
		replacePolarGraphicalItem: {
			reducer(e, t) {
				var { prev: n, next: r } = t.payload, i = gc(e).polarItems.indexOf(Z(n));
				i > -1 && (e.polarItems[i] = Z(r));
			},
			prepare: K()
		}
	}
}), { addCartesianGraphicalItem: vj, replaceCartesianGraphicalItem: yj, removeCartesianGraphicalItem: bj, addPolarGraphicalItem: xj, removePolarGraphicalItem: Sj, replacePolarGraphicalItem: Cj } = _j.actions, wj = _j.reducer, Tj = /* @__PURE__ */ h((e) => {
	var t = Qa(), n = S(null);
	return b(() => {
		n.current === null ? t(vj(e)) : n.current !== e && t(yj({
			prev: n.current,
			next: e
		})), n.current = e;
	}, [t, e]), b(() => () => {
		n.current &&= (t(bj(n.current)), null);
	}, [t]), null;
}), Ej = ["points"];
function Dj(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function Oj(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? Dj(Object(n), !0).forEach(function(t) {
			kj(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Dj(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function kj(e, t, n) {
	return (t = Aj(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function Aj(e) {
	var t = jj(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function jj(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
function Mj() {
	return Mj = Object.assign ? Object.assign.bind() : function(e) {
		for (var t = 1; t < arguments.length; t++) {
			var n = arguments[t];
			for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
		}
		return e;
	}, Mj.apply(null, arguments);
}
function Nj(e, t) {
	if (e == null) return {};
	var n, r, i = Pj(e, t);
	if (Object.getOwnPropertySymbols) {
		var a = Object.getOwnPropertySymbols(e);
		for (r = 0; r < a.length; r++) n = a[r], t.indexOf(n) === -1 && {}.propertyIsEnumerable.call(e, n) && (i[n] = e[n]);
	}
	return i;
}
function Pj(e, t) {
	if (e == null) return {};
	var n = {};
	for (var r in e) if ({}.hasOwnProperty.call(e, r)) {
		if (t.indexOf(r) !== -1) continue;
		n[r] = e[r];
	}
	return n;
}
function Fj(e) {
	var { option: t, dotProps: n, className: r } = e;
	if (/* @__PURE__ */ m(t)) return /* @__PURE__ */ u(t, n);
	if (typeof t == "function") return t(n);
	var i = P(r, typeof t == "boolean" ? "" : t.className), o = n ?? {}, { points: s } = o, c = Nj(o, Ej);
	return /* @__PURE__ */ a.createElement(mA, Mj({}, c, { className: i }));
}
function Ij(e, t) {
	return e == null ? !1 : t ? !0 : e.length === 1;
}
function Lj(e) {
	var { points: t, dot: n, className: r, dotClassName: i, dataKey: o, baseProps: s, needClip: c, clipPathId: l, zIndex: u = Cg.scatter } = e;
	if (!Ij(t, n)) return null;
	var d = AA(n), f = zn(n), p = t.map((e, r) => {
		var c = Oj(Oj(Oj({ r: 3 }, s), f), {}, {
			index: r,
			cx: e.x ?? void 0,
			cy: e.y ?? void 0,
			dataKey: o,
			value: e.value,
			payload: e.payload,
			points: t
		});
		return /* @__PURE__ */ a.createElement(Fj, {
			key: `dot-${r}`,
			option: n,
			dotProps: c,
			className: i
		});
	}), m = {};
	return c && l != null && (m.clipPath = `url(#clipPath-${d ? "" : "dots-"}${l})`), /* @__PURE__ */ a.createElement(ED, { zIndex: u }, /* @__PURE__ */ a.createElement(Yn, Mj({ className: r }, m), p));
}
//#endregion
//#region ../../node_modules/recharts/es6/state/cartesianAxisSlice.js
function Rj(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function zj(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? Rj(Object(n), !0).forEach(function(t) {
			Bj(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Rj(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function Bj(e, t, n) {
	return (t = Vj(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function Vj(e) {
	var t = Hj(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function Hj(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
var Uj = rl({
	name: "cartesianAxis",
	initialState: {
		xAxis: {},
		yAxis: {},
		zAxis: {}
	},
	reducers: {
		addXAxis: {
			reducer(e, t) {
				e.xAxis[t.payload.id] = Z(t.payload);
			},
			prepare: K()
		},
		replaceXAxis: {
			reducer(e, t) {
				var { prev: n, next: r } = t.payload;
				e.xAxis[n.id] !== void 0 && (n.id !== r.id && delete e.xAxis[n.id], e.xAxis[r.id] = Z(r));
			},
			prepare: K()
		},
		removeXAxis: {
			reducer(e, t) {
				delete e.xAxis[t.payload.id];
			},
			prepare: K()
		},
		addYAxis: {
			reducer(e, t) {
				e.yAxis[t.payload.id] = Z(t.payload);
			},
			prepare: K()
		},
		replaceYAxis: {
			reducer(e, t) {
				var { prev: n, next: r } = t.payload;
				e.yAxis[n.id] !== void 0 && (n.id !== r.id && delete e.yAxis[n.id], e.yAxis[r.id] = Z(r));
			},
			prepare: K()
		},
		removeYAxis: {
			reducer(e, t) {
				delete e.yAxis[t.payload.id];
			},
			prepare: K()
		},
		addZAxis: {
			reducer(e, t) {
				e.zAxis[t.payload.id] = Z(t.payload);
			},
			prepare: K()
		},
		replaceZAxis: {
			reducer(e, t) {
				var { prev: n, next: r } = t.payload;
				e.zAxis[n.id] !== void 0 && (n.id !== r.id && delete e.zAxis[n.id], e.zAxis[r.id] = Z(r));
			},
			prepare: K()
		},
		removeZAxis: {
			reducer(e, t) {
				delete e.zAxis[t.payload.id];
			},
			prepare: K()
		},
		updateYAxisWidth(e, t) {
			var { id: n, width: r } = t.payload, i = e.yAxis[n];
			if (i) {
				var a = i.widthHistory || [];
				if (a.length === 3 && a[0] === a[2] && r === a[1] && r !== i.width && Math.abs(r - (a[0] ?? 0)) <= 1) return;
				var o = [...a, r].slice(-3);
				e.yAxis[n] = zj(zj({}, i), {}, {
					width: r,
					widthHistory: o
				});
			}
		}
	}
}), { addXAxis: Wj, replaceXAxis: Gj, removeXAxis: Kj, addYAxis: qj, replaceYAxis: Jj, removeYAxis: Yj, addZAxis: Xj, replaceZAxis: Zj, removeZAxis: Qj, updateYAxisWidth: $j } = Uj.actions, eM = Uj.reducer, tM = G([
	G([Vu], (e) => ({
		top: e.top,
		bottom: e.bottom,
		left: e.left,
		right: e.right
	})),
	wu,
	Tu
], (e, t, n) => {
	if (!(!e || t == null || n == null)) return {
		x: e.left,
		y: e.top,
		width: Math.max(0, t - e.left - e.right),
		height: Math.max(0, n - e.top - e.bottom)
	};
}), nM = () => W(tM), rM = () => W(AE);
//#endregion
//#region ../../node_modules/recharts/es6/component/ActivePoints.js
function iM(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function aM(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? iM(Object(n), !0).forEach(function(t) {
			oM(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : iM(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function oM(e, t, n) {
	return (t = sM(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function sM(e) {
	var t = cM(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function cM(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
var lM = (e) => {
	var { point: t, childIndex: n, mainColor: r, activeDot: i, dataKey: o, clipPath: s } = e;
	if (i === !1 || t.x == null || t.y == null) return null;
	var c = aM(aM(aM({}, {
		index: n,
		dataKey: o,
		cx: t.x,
		cy: t.y,
		r: 4,
		fill: r ?? "none",
		strokeWidth: 2,
		stroke: "#fff",
		payload: t.payload,
		value: t.value
	}), Ln(i)), aa(i)), l = /* @__PURE__ */ m(i) ? /* @__PURE__ */ u(i, c) : typeof i == "function" ? i(c) : /* @__PURE__ */ a.createElement(mA, c);
	return /* @__PURE__ */ a.createElement(Yn, {
		className: "recharts-active-dot",
		clipPath: s
	}, l);
};
function uM(e) {
	var { points: t, mainColor: n, activeDot: r, itemDataKey: i, clipPath: o, zIndex: s = Cg.activeDot } = e, c = W(CE), l = rM();
	if (t == null || l == null) return null;
	var u = t.find((e) => l.includes(e.payload));
	return U(u) ? null : /* @__PURE__ */ a.createElement(ED, { zIndex: s }, /* @__PURE__ */ a.createElement(lM, {
		point: u,
		childIndex: Number(c),
		mainColor: n,
		dataKey: i,
		activeDot: r,
		clipPath: o
	}));
}
//#endregion
//#region ../../node_modules/recharts/es6/state/selectors/combiners/combineBarSizeList.js
var dM = (e, t, n) => {
	var r = n ?? e;
	if (!U(r)) return Li(r, t, 0);
}, fM = (e, t, n) => {
	var r = {}, i = e.filter(Jg), a = e.filter((e) => e.stackId == null), o = i.reduce((e, t) => {
		var n = e[t.stackId];
		return n ??= [], n.push(t), e[t.stackId] = n, e;
	}, r), s = Object.entries(o).map((e) => {
		var [r, i] = e;
		return {
			stackId: r,
			dataKeys: i.map((e) => e.dataKey),
			barSize: dM(t, n, i[0]?.barSize)
		};
	}), c = a.map((e) => ({
		stackId: void 0,
		dataKeys: [e.dataKey].filter((e) => e != null),
		barSize: dM(t, n, e.barSize)
	}));
	return [...s, ...c];
};
//#endregion
//#region ../../node_modules/recharts/es6/state/selectors/combiners/combineAllBarPositions.js
function pM(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function mM(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? pM(Object(n), !0).forEach(function(t) {
			hM(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : pM(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function hM(e, t, n) {
	return (t = gM(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function gM(e) {
	var t = _M(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function _M(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
function vM(e, t, n, r, i) {
	var a = r.length;
	if (!(a < 1)) {
		var o = Li(e, n, 0, !0), s, c = [];
		if (J(r[0]?.barSize)) {
			var l = !1, u = n / a, d = r.reduce((e, t) => e + (t.barSize || 0), 0);
			d += (a - 1) * o, d >= n && (d -= (a - 1) * o, o = 0), d >= n && u > 0 && (l = !0, u *= .9, d = a * u);
			var f = {
				offset: ((n - d) / 2 >> 0) - o,
				size: 0
			};
			s = r.reduce((e, t) => {
				var n = {
					stackId: t.stackId,
					dataKeys: t.dataKeys,
					position: {
						offset: f.offset + f.size + o,
						size: l ? u : t.barSize ?? 0
					}
				}, r = [...e, n];
				return f = n.position, r;
			}, c);
		} else {
			var p = Li(t, n, 0, !0);
			n - 2 * p - (a - 1) * o <= 0 && (o = 0);
			var m = (n - 2 * p - (a - 1) * o) / a;
			m > 1 && (m >>= 0);
			var h = J(i) ? Math.min(m, i) : m;
			s = r.reduce((e, t, n) => [...e, {
				stackId: t.stackId,
				dataKeys: t.dataKeys,
				position: {
					offset: p + (m + o) * n + (m - h) / 2,
					size: h
				}
			}], c);
		}
		return s;
	}
}
var yM = (e, t, n, r, i, a, o) => {
	var s = U(o) ? t : o, c = vM(n, r, i === a ? a : i, e, s);
	return i !== a && c != null && (c = c.map((e) => mM(mM({}, e), {}, { position: mM(mM({}, e.position), {}, { offset: e.position.offset - i / 2 }) }))), c;
}, bM = (e, t) => {
	var n = Kg(t);
	if (!(!e || n == null || t == null)) {
		var { stackId: r } = t;
		if (r != null) {
			var i = e[r];
			if (i) {
				var { stackedData: a } = i;
				if (a) return a.find((e) => e.key === n);
			}
		}
	}
}, xM = (e, t) => {
	if (!(e == null || t == null)) {
		var n = e.find((e) => e.stackId === t.stackId && t.dataKey != null && e.dataKeys.includes(t.dataKey));
		if (n != null) return n.position;
	}
};
//#endregion
//#region ../../node_modules/recharts/es6/zIndex/getZIndexFromUnknown.js
function SM(e, t) {
	return e && typeof e == "object" && "zIndex" in e && typeof e.zIndex == "number" && J(e.zIndex) ? e.zIndex : t;
}
//#endregion
//#region ../../node_modules/recharts/es6/context/chartDataContext.js
var CM = (e) => {
	var { chartData: t } = e, n = Qa(), r = Gu();
	return v(() => r ? () => {} : (n(JD(t)), () => {
		n(JD(void 0));
	}), [
		t,
		n,
		r
	]), null;
}, wM = {
	x: 0,
	y: 0,
	width: 0,
	height: 0,
	padding: {
		top: 0,
		right: 0,
		bottom: 0,
		left: 0
	}
}, TM = rl({
	name: "brush",
	initialState: wM,
	reducers: { setBrushSettings(e, t) {
		return t.payload == null ? wM : t.payload;
	} }
}), { setBrushSettings: EM } = TM.actions, DM = TM.reducer;
//#endregion
//#region ../../node_modules/recharts/es6/util/CartesianUtils.js
function OM(e) {
	return (e % 180 + 180) % 180;
}
var kM = function(e) {
	var { width: t, height: n } = e, r = OM(arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0) * Math.PI / 180, i = Math.atan(n / t), a = r > i && r < Math.PI - i ? n / Math.sin(r) : t / Math.cos(r);
	return Math.abs(a);
}, AM = rl({
	name: "referenceElements",
	initialState: {
		dots: [],
		areas: [],
		lines: []
	},
	reducers: {
		addDot: (e, t) => {
			e.dots.push(t.payload);
		},
		removeDot: (e, t) => {
			var n = gc(e).dots.findIndex((e) => e === t.payload);
			n !== -1 && e.dots.splice(n, 1);
		},
		addArea: (e, t) => {
			e.areas.push(t.payload);
		},
		removeArea: (e, t) => {
			var n = gc(e).areas.findIndex((e) => e === t.payload);
			n !== -1 && e.areas.splice(n, 1);
		},
		addLine: (e, t) => {
			e.lines.push(Z(t.payload));
		},
		removeLine: (e, t) => {
			var n = gc(e).lines.findIndex((e) => e === t.payload);
			n !== -1 && e.lines.splice(n, 1);
		}
	}
}), { addDot: jM, removeDot: MM, addArea: NM, removeArea: PM, addLine: FM, removeLine: IM } = AM.actions, LM = AM.reducer, RM = /* @__PURE__ */ d(void 0), zM = (e) => {
	var { children: t } = e, [n] = C(`${Ii("recharts")}-clip`), r = nM();
	if (r == null) return null;
	var { x: i, y: o, width: s, height: c } = r;
	return /* @__PURE__ */ a.createElement(RM.Provider, { value: n }, /* @__PURE__ */ a.createElement("defs", null, /* @__PURE__ */ a.createElement("clipPath", { id: n }, /* @__PURE__ */ a.createElement("rect", {
		x: i,
		y: o,
		height: c,
		width: s
	}))), t);
};
//#endregion
//#region ../../node_modules/recharts/es6/util/getEveryNth.js
function BM(e, t) {
	if (t < 1) return [];
	if (t === 1) return e;
	for (var n = [], r = 0; r < e.length; r += t) {
		var i = e[r];
		i !== void 0 && n.push(i);
	}
	return n;
}
//#endregion
//#region ../../node_modules/recharts/es6/util/TickUtils.js
function VM(e, t, n) {
	return kM({
		width: e.width + t.width,
		height: e.height + t.height
	}, n);
}
function HM(e, t, n) {
	var r = n === "width", { x: i, y: a, width: o, height: s } = e;
	return t === 1 ? {
		start: r ? i : a,
		end: r ? i + o : a + s
	} : {
		start: r ? i + o : a + s,
		end: r ? i : a
	};
}
function UM(e, t, n, r, i) {
	if (e * t < e * r || e * t > e * i) return !1;
	var a = n();
	return e * (t - e * a / 2 - r) >= 0 && e * (t + e * a / 2 - i) <= 0;
}
function WM(e, t) {
	return BM(e, t + 1);
}
//#endregion
//#region ../../node_modules/recharts/es6/cartesian/getEquidistantTicks.js
function GM(e, t, n, r, i) {
	for (var a = (r || []).slice(), { start: o, end: s } = t, c = 0, l = 1, u = o, d = function() {
		var t = r?.[c];
		if (t === void 0) return { v: BM(r, l) };
		var a = c, d, f = () => (d === void 0 && (d = n(t, a)), d), p = t.coordinate, m = c === 0 || UM(e, p, f, u, s);
		m || (c = 0, u = o, l += 1), m && (u = p + e * (f() / 2 + i), c += l);
	}, f; l <= a.length;) if (f = d(), f) return f.v;
	return [];
}
function KM(e, t, n, r, i) {
	var a = (r || []).slice().length;
	if (a === 0) return [];
	for (var { start: o, end: s } = t, c = 1; c <= a; c++) {
		for (var l = (a - 1) % c, u = o, d = !0, f = function() {
			var t = r[m];
			if (t == null) return 0;
			var a = m, o, c = () => (o === void 0 && (o = n(t, a)), o), f = t.coordinate, p = m === l || UM(e, f, c, u, s);
			if (!p) return d = !1, 1;
			p && (u = f + e * (c() / 2 + i));
		}, p, m = l; m < a && (p = f(), !(p !== 0 && p === 1)); m += c);
		if (d) {
			for (var h = [], g = l; g < a; g += c) {
				var _ = r[g];
				_ != null && h.push(_);
			}
			return h;
		}
	}
	return [];
}
//#endregion
//#region ../../node_modules/recharts/es6/cartesian/getTicks.js
function qM(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function JM(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? qM(Object(n), !0).forEach(function(t) {
			YM(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : qM(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function YM(e, t, n) {
	return (t = XM(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function XM(e) {
	var t = ZM(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function ZM(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
function QM(e, t, n, r, i) {
	for (var a = (r || []).slice(), o = a.length, { start: s } = t, { end: c } = t, l = function(t) {
		var r = a[t];
		if (r == null) return 1;
		var l = r, u, d = () => (u === void 0 && (u = n(r, t)), u);
		if (t === o - 1) {
			var f = e * (l.coordinate + e * d() / 2 - c);
			a[t] = l = JM(JM({}, l), {}, { tickCoord: f > 0 ? l.coordinate - f * e : l.coordinate });
		} else a[t] = l = JM(JM({}, l), {}, { tickCoord: l.coordinate });
		l.tickCoord != null && UM(e, l.tickCoord, d, s, c) && (c = l.tickCoord - e * (d() / 2 + i), a[t] = JM(JM({}, l), {}, { isShow: !0 }));
	}, u = o - 1; u >= 0; u--) if (l(u)) continue;
	return a;
}
function $M(e, t, n, r, i, a) {
	var o = (r || []).slice(), s = o.length, { start: c, end: l } = t;
	if (a) {
		var u = r[s - 1];
		if (u != null) {
			var d = n(u, s - 1), f = e * (u.coordinate + e * d / 2 - l);
			o[s - 1] = u = JM(JM({}, u), {}, { tickCoord: f > 0 ? u.coordinate - f * e : u.coordinate }), u.tickCoord != null && UM(e, u.tickCoord, () => d, c, l) && (l = u.tickCoord - e * (d / 2 + i), o[s - 1] = JM(JM({}, u), {}, { isShow: !0 }));
		}
	}
	for (var p = a ? s - 1 : s, m = function(t) {
		var r = o[t];
		if (r == null) return 1;
		var a = r, s, u = () => (s === void 0 && (s = n(r, t)), s);
		if (t === 0) {
			var d = e * (a.coordinate - e * u() / 2 - c);
			o[t] = a = JM(JM({}, a), {}, { tickCoord: d < 0 ? a.coordinate - d * e : a.coordinate });
		} else o[t] = a = JM(JM({}, a), {}, { tickCoord: a.coordinate });
		a.tickCoord != null && UM(e, a.tickCoord, u, c, l) && (c = a.tickCoord + e * (u() / 2 + i), o[t] = JM(JM({}, a), {}, { isShow: !0 }));
	}, h = 0; h < p; h++) if (m(h)) continue;
	return o;
}
function eN(e, t, n) {
	var { tick: r, ticks: i, viewBox: a, minTickGap: o, orientation: s, interval: c, tickFormatter: l, unit: u, angle: d } = e;
	if (!i || !i.length || !r) return [];
	if (V(c) || vp.isSsr) return WM(i, V(c) ? c : 0) ?? [];
	var f = [], p = s === "top" || s === "bottom" ? "width" : "height", m = u && p === "width" ? IO(u, {
		fontSize: t,
		letterSpacing: n
	}) : {
		width: 0,
		height: 0
	}, h = (e, r) => {
		var i = typeof l == "function" ? l(e.value, r) : e.value;
		return p === "width" ? VM(IO(i, {
			fontSize: t,
			letterSpacing: n
		}), m, d) : IO(i, {
			fontSize: t,
			letterSpacing: n
		})[p];
	}, g = i[0], _ = i[1], v = i.length >= 2 && g != null && _ != null ? ji(_.coordinate - g.coordinate) : 1, y = HM(a, v, p);
	return c === "equidistantPreserveStart" ? GM(v, y, h, i, o) : c === "equidistantPreserveEnd" ? KM(v, y, h, i, o) : (f = c === "preserveStart" || c === "preserveStartEnd" ? $M(v, y, h, i, o, c === "preserveStartEnd") : QM(v, y, h, i, o), f.filter((e) => e.isShow));
}
//#endregion
//#region ../../node_modules/recharts/es6/util/YAxisUtils.js
var tN = (e) => {
	var { ticks: t, label: n, labelGapWithTick: r = 5, tickSize: i = 0, tickMargin: a = 0 } = e, o = 0;
	if (t) {
		Array.from(t).forEach((e) => {
			if (e) {
				var t = e.getBoundingClientRect();
				t.width > o && (o = t.width);
			}
		});
		var s = n ? n.getBoundingClientRect().width : 0, c = i + a, l = o + c + s + (n ? r : 0);
		return Math.round(l);
	}
	return 0;
}, nN = rl({
	name: "renderedTicks",
	initialState: {
		xAxis: {},
		yAxis: {}
	},
	reducers: {
		setRenderedTicks: (e, t) => {
			var { axisType: n, axisId: r, ticks: i } = t.payload;
			e[n][r] = Z(i);
		},
		removeRenderedTicks: (e, t) => {
			var { axisType: n, axisId: r } = t.payload;
			delete e[n][r];
		}
	}
}), { setRenderedTicks: rN, removeRenderedTicks: iN } = nN.actions, aN = nN.reducer, oN = [
	"axisLine",
	"width",
	"height",
	"className",
	"hide",
	"ticks",
	"axisType",
	"axisId"
];
function sN(e, t) {
	if (e == null) return {};
	var n, r, i = cN(e, t);
	if (Object.getOwnPropertySymbols) {
		var a = Object.getOwnPropertySymbols(e);
		for (r = 0; r < a.length; r++) n = a[r], t.indexOf(n) === -1 && {}.propertyIsEnumerable.call(e, n) && (i[n] = e[n]);
	}
	return i;
}
function cN(e, t) {
	if (e == null) return {};
	var n = {};
	for (var r in e) if ({}.hasOwnProperty.call(e, r)) {
		if (t.indexOf(r) !== -1) continue;
		n[r] = e[r];
	}
	return n;
}
function lN() {
	return lN = Object.assign ? Object.assign.bind() : function(e) {
		for (var t = 1; t < arguments.length; t++) {
			var n = arguments[t];
			for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
		}
		return e;
	}, lN.apply(null, arguments);
}
function uN(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function dN(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? uN(Object(n), !0).forEach(function(t) {
			fN(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : uN(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function fN(e, t, n) {
	return (t = pN(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function pN(e) {
	var t = mN(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function mN(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
var hN = {
	x: 0,
	y: 0,
	width: 0,
	height: 0,
	viewBox: {
		x: 0,
		y: 0,
		width: 0,
		height: 0
	},
	orientation: "bottom",
	ticks: [],
	stroke: "#666",
	tickLine: !0,
	axisLine: !0,
	tick: !0,
	mirror: !1,
	minTickGap: 5,
	tickSize: 6,
	tickMargin: 2,
	interval: "preserveEnd",
	zIndex: Cg.axis
};
function gN(e) {
	var { x: t, y: n, width: r, height: i, orientation: o, mirror: s, axisLine: c, otherSvgProps: l } = e;
	if (!c) return null;
	var u = dN(dN(dN({}, l), In(c)), {}, { fill: "none" });
	if (o === "top" || o === "bottom") {
		var d = +(o === "top" && !s || o === "bottom" && s);
		u = dN(dN({}, u), {}, {
			x1: t,
			y1: n + d * i,
			x2: t + r,
			y2: n + d * i
		});
	} else {
		var f = +(o === "left" && !s || o === "right" && s);
		u = dN(dN({}, u), {}, {
			x1: t + f * r,
			y1: n,
			x2: t + f * r,
			y2: n + i
		});
	}
	return /* @__PURE__ */ a.createElement("line", lN({}, u, { className: P("recharts-cartesian-axis-line", (0, Ai.default)(c, "className")) }));
}
function _N(e, t, n, r, i, a, o, s, c) {
	var l, u, d, f, p, m, h = s ? -1 : 1, g = e.tickSize || o, _ = V(e.tickCoord) ? e.tickCoord : e.coordinate;
	switch (a) {
		case "top":
			l = u = e.coordinate, f = n + +!s * i, d = f - h * g, m = d - h * c, p = _;
			break;
		case "left":
			d = f = e.coordinate, u = t + +!s * r, l = u - h * g, p = l - h * c, m = _;
			break;
		case "right":
			d = f = e.coordinate, u = t + +s * r, l = u + h * g, p = l + h * c, m = _;
			break;
		default:
			l = u = e.coordinate, f = n + +s * i, d = f + h * g, m = d + h * c, p = _;
			break;
	}
	return {
		line: {
			x1: l,
			y1: d,
			x2: u,
			y2: f
		},
		tick: {
			x: p,
			y: m
		}
	};
}
function vN(e, t) {
	switch (e) {
		case "left": return t ? "start" : "end";
		case "right": return t ? "end" : "start";
		default: return "middle";
	}
}
function yN(e, t) {
	switch (e) {
		case "left":
		case "right": return "middle";
		case "top": return t ? "start" : "end";
		default: return t ? "end" : "start";
	}
}
function bN(e) {
	var { option: t, tickProps: n, value: r } = e, i, o = P(n.className, "recharts-cartesian-axis-tick-value");
	if (/* @__PURE__ */ a.isValidElement(t)) i = /* @__PURE__ */ a.cloneElement(t, dN(dN({}, n), {}, { className: o }));
	else if (typeof t == "function") i = t(dN(dN({}, n), {}, { className: o }));
	else {
		var s = "recharts-cartesian-axis-tick-value";
		typeof t != "boolean" && (s = P(s, xA(t))), i = /* @__PURE__ */ a.createElement(xk, lN({}, n, { className: s }), r);
	}
	return i;
}
function xN(e) {
	var { ticks: t, axisType: n, axisId: r } = e, i = Qa();
	return v(() => r == null || n == null ? Hi : (i(rN({
		ticks: t.map((e) => ({
			value: e.value,
			coordinate: e.coordinate,
			offset: e.offset,
			index: e.index
		})),
		axisId: r,
		axisType: n
	})), () => {
		i(iN({
			axisId: r,
			axisType: n
		}));
	}), [
		i,
		t,
		r,
		n
	]), null;
}
var SN = /* @__PURE__ */ p((e, t) => {
	var { ticks: n = [], tick: r, tickLine: i, stroke: o, tickFormatter: s, unit: c, padding: l, tickTextProps: u, orientation: d, mirror: f, x: p, y: m, width: h, height: g, tickSize: _, tickMargin: v, fontSize: y, letterSpacing: b, getTicksConfig: x, events: S, axisType: C, axisId: w } = e, T = eN(dN(dN({}, x), {}, { ticks: n }), y, b), E = In(x), D = Ln(r), O = uk(E.textAnchor) ? E.textAnchor : vN(d, f), k = yN(d, f), ee = {};
	typeof i == "object" && (ee = i);
	var A = dN(dN({}, E), {}, { fill: "none" }, ee), j = T.map((e) => dN({ entry: e }, _N(e, p, m, h, g, d, _, f, v))), M = j.map((e) => {
		var { entry: t, line: n } = e;
		return /* @__PURE__ */ a.createElement(Yn, {
			className: "recharts-cartesian-axis-tick",
			key: `tick-${t.value}-${t.coordinate}-${t.tickCoord}`
		}, i && /* @__PURE__ */ a.createElement("line", lN({}, A, n, { className: P("recharts-cartesian-axis-tick-line", (0, Ai.default)(i, "className")) })));
	}), te = j.map((e, t) => {
		var { entry: n, tick: i } = e, d = dN(dN({}, dN(dN(dN(dN({ verticalAnchor: k }, E), {}, {
			textAnchor: O,
			stroke: "none",
			fill: o
		}, i), {}, {
			index: t,
			payload: n,
			visibleTicksCount: T.length,
			tickFormatter: s,
			padding: l
		}, u), {}, { angle: u?.angle ?? E.angle ?? 0 })), D);
		return /* @__PURE__ */ a.createElement(Yn, lN({
			className: "recharts-cartesian-axis-tick-label",
			key: `tick-label-${n.value}-${n.coordinate}-${n.tickCoord}`
		}, sa(S, n, t)), r && /* @__PURE__ */ a.createElement(bN, {
			option: r,
			tickProps: d,
			value: `${typeof s == "function" ? s(n.value, t) : n.value}${c || ""}`
		}));
	});
	return /* @__PURE__ */ a.createElement("g", { className: `recharts-cartesian-axis-ticks recharts-${C}-ticks` }, /* @__PURE__ */ a.createElement(xN, {
		ticks: T,
		axisId: w,
		axisType: C
	}), te.length > 0 && /* @__PURE__ */ a.createElement(ED, { zIndex: Cg.label }, /* @__PURE__ */ a.createElement("g", {
		className: `recharts-cartesian-axis-tick-labels recharts-${C}-tick-labels`,
		ref: t
	}, te)), M.length > 0 && /* @__PURE__ */ a.createElement("g", { className: `recharts-cartesian-axis-tick-lines recharts-${C}-tick-lines` }, M));
}), CN = /* @__PURE__ */ p((e, t) => {
	var { axisLine: n, width: r, height: i, className: o, hide: s, ticks: c, axisType: l, axisId: u } = e, d = sN(e, oN), [f, p] = C(""), [m, h] = C(""), _ = S(null);
	y(t, () => ({ getCalculatedWidth: () => tN({
		ticks: _.current,
		label: e.labelRef?.current,
		labelGapWithTick: 5,
		tickSize: e.tickSize,
		tickMargin: e.tickMargin
	}) }));
	var v = g((e) => {
		if (e) {
			var t = e.getElementsByClassName("recharts-cartesian-axis-tick-value");
			_.current = t;
			var n = t[0];
			if (n) {
				var r = window.getComputedStyle(n), i = r.fontSize, a = r.letterSpacing;
				(i !== f || a !== m) && (p(i), h(a));
			}
		}
	}, [f, m]);
	return s || r != null && r <= 0 || i != null && i <= 0 ? null : /* @__PURE__ */ a.createElement(ED, { zIndex: e.zIndex }, /* @__PURE__ */ a.createElement(Yn, { className: P("recharts-cartesian-axis", o) }, /* @__PURE__ */ a.createElement(gN, {
		x: e.x,
		y: e.y,
		width: r,
		height: i,
		orientation: e.orientation,
		mirror: e.mirror,
		axisLine: n,
		otherSvgProps: In(e)
	}), /* @__PURE__ */ a.createElement(SN, {
		ref: v,
		axisType: l,
		events: d,
		fontSize: f,
		getTicksConfig: e,
		height: e.height,
		letterSpacing: m,
		mirror: e.mirror,
		orientation: e.orientation,
		padding: e.padding,
		stroke: e.stroke,
		tick: e.tick,
		tickFormatter: e.tickFormatter,
		tickLine: e.tickLine,
		tickMargin: e.tickMargin,
		tickSize: e.tickSize,
		tickTextProps: e.tickTextProps,
		ticks: c,
		unit: e.unit,
		width: e.width,
		x: e.x,
		y: e.y,
		axisId: u
	}), /* @__PURE__ */ a.createElement(zk, {
		x: e.x,
		y: e.y,
		width: e.width,
		height: e.height,
		lowerWidth: e.width,
		upperWidth: e.width
	}, /* @__PURE__ */ a.createElement($k, {
		label: e.label,
		labelRef: e.labelRef
	}), e.children)));
}), wN = /* @__PURE__ */ a.forwardRef((e, t) => {
	var n = pa(e, hN);
	return /* @__PURE__ */ a.createElement(CN, lN({}, n, { ref: t }));
});
wN.displayName = "CartesianAxis";
//#endregion
//#region ../../node_modules/recharts/es6/cartesian/CartesianGrid.js
var TN = [
	"x1",
	"y1",
	"x2",
	"y2",
	"key"
], EN = ["offset"], DN = ["xAxisId", "yAxisId"], ON = ["xAxisId", "yAxisId"];
function kN(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function AN(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? kN(Object(n), !0).forEach(function(t) {
			jN(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : kN(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function jN(e, t, n) {
	return (t = MN(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function MN(e) {
	var t = NN(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function NN(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
function PN() {
	return PN = Object.assign ? Object.assign.bind() : function(e) {
		for (var t = 1; t < arguments.length; t++) {
			var n = arguments[t];
			for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
		}
		return e;
	}, PN.apply(null, arguments);
}
function FN(e, t) {
	if (e == null) return {};
	var n, r, i = IN(e, t);
	if (Object.getOwnPropertySymbols) {
		var a = Object.getOwnPropertySymbols(e);
		for (r = 0; r < a.length; r++) n = a[r], t.indexOf(n) === -1 && {}.propertyIsEnumerable.call(e, n) && (i[n] = e[n]);
	}
	return i;
}
function IN(e, t) {
	if (e == null) return {};
	var n = {};
	for (var r in e) if ({}.hasOwnProperty.call(e, r)) {
		if (t.indexOf(r) !== -1) continue;
		n[r] = e[r];
	}
	return n;
}
var LN = (e) => {
	var { fill: t } = e;
	if (!t || t === "none") return null;
	var { fillOpacity: n, x: r, y: i, width: o, height: s, ry: c } = e;
	return /* @__PURE__ */ a.createElement("rect", {
		x: r,
		y: i,
		ry: c,
		width: o,
		height: s,
		stroke: "none",
		fill: t,
		fillOpacity: n,
		className: "recharts-cartesian-grid-bg"
	});
};
function RN(e) {
	var { option: t, lineItemProps: n } = e, r;
	if (/* @__PURE__ */ a.isValidElement(t)) r = /* @__PURE__ */ a.cloneElement(t, n);
	else if (typeof t == "function") r = t(n);
	else {
		var { x1: i, y1: o, x2: s, y2: c, key: l } = n, u = In(FN(n, TN)) ?? {}, { offset: d } = u, f = FN(u, EN);
		r = /* @__PURE__ */ a.createElement("line", PN({}, f, {
			x1: i,
			y1: o,
			x2: s,
			y2: c,
			fill: "none",
			key: l
		}));
	}
	return r;
}
function zN(e) {
	var { x: t, width: n, horizontal: r = !0, horizontalPoints: i } = e;
	if (!r || !i || !i.length) return null;
	var { xAxisId: o, yAxisId: s } = e, c = FN(e, DN), l = i.map((e, i) => {
		var o = AN(AN({}, c), {}, {
			x1: t,
			y1: e,
			x2: t + n,
			y2: e,
			key: `line-${i}`,
			index: i
		});
		return /* @__PURE__ */ a.createElement(RN, {
			key: `line-${i}`,
			option: r,
			lineItemProps: o
		});
	});
	return /* @__PURE__ */ a.createElement("g", { className: "recharts-cartesian-grid-horizontal" }, l);
}
function BN(e) {
	var { y: t, height: n, vertical: r = !0, verticalPoints: i } = e;
	if (!r || !i || !i.length) return null;
	var { xAxisId: o, yAxisId: s } = e, c = FN(e, ON), l = i.map((e, i) => {
		var o = AN(AN({}, c), {}, {
			x1: e,
			y1: t,
			x2: e,
			y2: t + n,
			key: `line-${i}`,
			index: i
		});
		return /* @__PURE__ */ a.createElement(RN, {
			option: r,
			lineItemProps: o,
			key: `line-${i}`
		});
	});
	return /* @__PURE__ */ a.createElement("g", { className: "recharts-cartesian-grid-vertical" }, l);
}
function VN(e) {
	var { horizontalFill: t, fillOpacity: n, x: r, y: i, width: o, height: s, horizontalPoints: c, horizontal: l = !0 } = e;
	if (!l || !t || !t.length || c == null) return null;
	var u = c.map((e) => Math.round(e + i - i)).sort((e, t) => e - t);
	i !== u[0] && u.unshift(0);
	var d = u.map((e, c) => {
		var l = u[c + 1], d = l == null ? i + s - e : l - e;
		if (d <= 0) return null;
		var f = c % t.length;
		return /* @__PURE__ */ a.createElement("rect", {
			key: `react-${c}`,
			y: e,
			x: r,
			height: d,
			width: o,
			stroke: "none",
			fill: t[f],
			fillOpacity: n,
			className: "recharts-cartesian-grid-bg"
		});
	});
	return /* @__PURE__ */ a.createElement("g", { className: "recharts-cartesian-gridstripes-horizontal" }, d);
}
function HN(e) {
	var { vertical: t = !0, verticalFill: n, fillOpacity: r, x: i, y: o, width: s, height: c, verticalPoints: l } = e;
	if (!t || !n || !n.length) return null;
	var u = l.map((e) => Math.round(e + i - i)).sort((e, t) => e - t);
	i !== u[0] && u.unshift(0);
	var d = u.map((e, t) => {
		var l = u[t + 1], d = l == null ? i + s - e : l - e;
		if (d <= 0) return null;
		var f = t % n.length;
		return /* @__PURE__ */ a.createElement("rect", {
			key: `react-${t}`,
			x: e,
			y: o,
			width: d,
			height: c,
			stroke: "none",
			fill: n[f],
			fillOpacity: r,
			className: "recharts-cartesian-grid-bg"
		});
	});
	return /* @__PURE__ */ a.createElement("g", { className: "recharts-cartesian-gridstripes-vertical" }, d);
}
var UN = (e, t) => {
	var { xAxis: n, width: r, height: i, offset: a } = e;
	return au(eN(AN(AN(AN({}, hN), n), {}, {
		ticks: ou(n, !0),
		viewBox: {
			x: 0,
			y: 0,
			width: r,
			height: i
		}
	})), a.left, a.left + a.width, t);
}, WN = (e, t) => {
	var { yAxis: n, width: r, height: i, offset: a } = e;
	return au(eN(AN(AN(AN({}, hN), n), {}, {
		ticks: ou(n, !0),
		viewBox: {
			x: 0,
			y: 0,
			width: r,
			height: i
		}
	})), a.top, a.top + a.height, t);
}, GN = {
	horizontal: !0,
	vertical: !0,
	horizontalPoints: [],
	verticalPoints: [],
	stroke: "#ccc",
	fill: "none",
	verticalFill: [],
	horizontalFill: [],
	xAxisId: 0,
	yAxisId: 0,
	syncWithTicks: !1,
	zIndex: Cg.grid
};
function KN(e) {
	var t = Td(), n = Ed(), r = wd(), i = AN(AN({}, pa(e, GN)), {}, {
		x: V(e.x) ? e.x : r.left,
		y: V(e.y) ? e.y : r.top,
		width: V(e.width) ? e.width : r.width,
		height: V(e.height) ? e.height : r.height
	}), { xAxisId: o, yAxisId: s, x: c, y: l, width: u, height: d, syncWithTicks: f, horizontalValues: p, verticalValues: m } = i, h = Gu(), g = W((e) => Qw(e, "xAxis", o, h)), _ = W((e) => Qw(e, "yAxis", s, h));
	if (!Zl(u) || !Zl(d) || !V(c) || !V(l)) return null;
	var v = i.verticalCoordinatesGenerator || UN, y = i.horizontalCoordinatesGenerator || WN, { horizontalPoints: b, verticalPoints: x } = i;
	if ((!b || !b.length) && typeof y == "function") {
		var S = p && p.length, C = y({
			yAxis: _ ? AN(AN({}, _), {}, { ticks: S ? p : _.ticks }) : void 0,
			width: t ?? u,
			height: n ?? d,
			offset: r
		}, S ? !0 : f);
		$u(Array.isArray(C), `horizontalCoordinatesGenerator should return Array but instead it returned [${typeof C}]`), Array.isArray(C) && (b = C);
	}
	if ((!x || !x.length) && typeof v == "function") {
		var w = m && m.length, T = v({
			xAxis: g ? AN(AN({}, g), {}, { ticks: w ? m : g.ticks }) : void 0,
			width: t ?? u,
			height: n ?? d,
			offset: r
		}, w ? !0 : f);
		$u(Array.isArray(T), `verticalCoordinatesGenerator should return Array but instead it returned [${typeof T}]`), Array.isArray(T) && (x = T);
	}
	return /* @__PURE__ */ a.createElement(ED, { zIndex: i.zIndex }, /* @__PURE__ */ a.createElement("g", { className: "recharts-cartesian-grid" }, /* @__PURE__ */ a.createElement(LN, {
		fill: i.fill,
		fillOpacity: i.fillOpacity,
		x: i.x,
		y: i.y,
		width: i.width,
		height: i.height,
		ry: i.ry
	}), /* @__PURE__ */ a.createElement(VN, PN({}, i, { horizontalPoints: b })), /* @__PURE__ */ a.createElement(HN, PN({}, i, { verticalPoints: x })), /* @__PURE__ */ a.createElement(zN, PN({}, i, {
		offset: r,
		horizontalPoints: b,
		xAxis: g,
		yAxis: _
	})), /* @__PURE__ */ a.createElement(BN, PN({}, i, {
		offset: r,
		verticalPoints: x,
		xAxis: g,
		yAxis: _
	}))));
}
KN.displayName = "CartesianGrid";
//#endregion
//#region ../../node_modules/recharts/es6/state/errorBarSlice.js
var qN = rl({
	name: "errorBars",
	initialState: {},
	reducers: {
		addErrorBar: (e, t) => {
			var { itemId: n, errorBar: r } = t.payload;
			e[n] || (e[n] = []), e[n].push(r);
		},
		replaceErrorBar: (e, t) => {
			var { itemId: n, prev: r, next: i } = t.payload;
			e[n] && (e[n] = e[n].map((e) => e.dataKey === r.dataKey && e.direction === r.direction ? i : e));
		},
		removeErrorBar: (e, t) => {
			var { itemId: n, errorBar: r } = t.payload;
			e[n] && (e[n] = e[n].filter((e) => e.dataKey !== r.dataKey || e.direction !== r.direction));
		}
	}
}), { addErrorBar: JN, replaceErrorBar: YN, removeErrorBar: XN } = qN.actions, ZN = qN.reducer, QN = ["children"];
function $N(e, t) {
	if (e == null) return {};
	var n, r, i = eP(e, t);
	if (Object.getOwnPropertySymbols) {
		var a = Object.getOwnPropertySymbols(e);
		for (r = 0; r < a.length; r++) n = a[r], t.indexOf(n) === -1 && {}.propertyIsEnumerable.call(e, n) && (i[n] = e[n]);
	}
	return i;
}
function eP(e, t) {
	if (e == null) return {};
	var n = {};
	for (var r in e) if ({}.hasOwnProperty.call(e, r)) {
		if (t.indexOf(r) !== -1) continue;
		n[r] = e[r];
	}
	return n;
}
var tP = /* @__PURE__ */ d({
	data: [],
	xAxisId: "xAxis-0",
	yAxisId: "yAxis-0",
	dataPointFormatter: () => ({
		x: 0,
		y: 0,
		value: 0
	}),
	errorBarOffset: 0
});
function nP(e) {
	var { children: t } = e, n = $N(e, QN);
	return /* @__PURE__ */ a.createElement(tP.Provider, { value: n }, t);
}
//#endregion
//#region ../../node_modules/recharts/es6/cartesian/GraphicalItemClipPath.js
function rP(e, t) {
	var n = W((t) => $S(t, e)), r = W((e) => nC(e, t)), i = n?.allowDataOverflow ?? ZS.allowDataOverflow, a = r?.allowDataOverflow ?? eC.allowDataOverflow;
	return {
		needClip: i || a,
		needClipX: i,
		needClipY: a
	};
}
function iP(e) {
	var { xAxisId: t, yAxisId: n, clipPathId: r } = e, i = nM(), { needClipX: o, needClipY: s, needClip: c } = rP(t, n);
	if (!c || !i) return null;
	var { x: l, y: u, width: d, height: f } = i;
	return /* @__PURE__ */ a.createElement("clipPath", { id: `clipPath-${r}` }, /* @__PURE__ */ a.createElement("rect", {
		x: o ? l : l - d / 2,
		y: s ? u : u - f / 2,
		width: o ? d : d * 2,
		height: s ? f : f * 2
	}));
}
//#endregion
//#region ../../node_modules/recharts/es6/state/selectors/lineSelectors.js
var aP = (e, t, n, r) => tT(e, "xAxis", t, r), oP = (e, t, n, r) => eT(e, "xAxis", t, r), sP = (e, t, n, r) => tT(e, "yAxis", n, r), cP = (e, t, n, r) => eT(e, "yAxis", n, r), lP = G([
	X,
	aP,
	sP,
	oP,
	cP
], (e, t, n, r, i) => iu(e, "xAxis") ? yu(t, r, !1) : yu(n, i, !1)), uP = (e, t, n, r, i) => i;
function dP(e) {
	return e.type === "line";
}
var fP = G([
	X,
	aP,
	sP,
	oP,
	cP,
	G([uC, uP], (e, t) => e.filter(dP).find((e) => e.id === t)),
	lP,
	Yh
], (e, t, n, r, i, a, o, s) => {
	var { chartData: c, dataStartIndex: l, dataEndIndex: u } = s;
	if (!(a == null || t == null || n == null || r == null || i == null || r.length === 0 || i.length === 0 || o == null || e !== "horizontal" && e !== "vertical")) {
		var { dataKey: d, data: f } = a, p = f != null && f.length > 0 ? f : c?.slice(l, u + 1);
		if (p != null) return BP({
			layout: e,
			xAxis: t,
			yAxis: n,
			xAxisTicks: r,
			yAxisTicks: i,
			dataKey: d,
			bandSize: o,
			displayedData: p
		});
	}
});
//#endregion
//#region ../../node_modules/recharts/es6/util/getRadiusAndStrokeWidthFromDot.js
function pP(e) {
	var t = Ln(e), n = 3, r = 2;
	if (t != null) {
		var { r: i, strokeWidth: a } = t, o = Number(i), s = Number(a);
		return (Number.isNaN(o) || o < 0) && (o = n), (Number.isNaN(s) || s < 0) && (s = r), {
			r: o,
			strokeWidth: s
		};
	}
	return {
		r: n,
		strokeWidth: r
	};
}
//#endregion
//#region ../../node_modules/recharts/es6/cartesian/Line.js
var mP = ["id"], hP = [
	"type",
	"layout",
	"connectNulls",
	"needClip",
	"shape"
], gP = [
	"activeDot",
	"animateNewValues",
	"animationBegin",
	"animationDuration",
	"animationEasing",
	"connectNulls",
	"dot",
	"hide",
	"isAnimationActive",
	"label",
	"legendType",
	"xAxisId",
	"yAxisId",
	"id"
];
function _P() {
	return _P = Object.assign ? Object.assign.bind() : function(e) {
		for (var t = 1; t < arguments.length; t++) {
			var n = arguments[t];
			for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
		}
		return e;
	}, _P.apply(null, arguments);
}
function vP(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function yP(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? vP(Object(n), !0).forEach(function(t) {
			bP(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : vP(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function bP(e, t, n) {
	return (t = xP(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function xP(e) {
	var t = SP(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function SP(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
function CP(e, t) {
	if (e == null) return {};
	var n, r, i = wP(e, t);
	if (Object.getOwnPropertySymbols) {
		var a = Object.getOwnPropertySymbols(e);
		for (r = 0; r < a.length; r++) n = a[r], t.indexOf(n) === -1 && {}.propertyIsEnumerable.call(e, n) && (i[n] = e[n]);
	}
	return i;
}
function wP(e, t) {
	if (e == null) return {};
	var n = {};
	for (var r in e) if ({}.hasOwnProperty.call(e, r)) {
		if (t.indexOf(r) !== -1) continue;
		n[r] = e[r];
	}
	return n;
}
var TP = (e) => {
	var { dataKey: t, name: n, stroke: r, legendType: i, hide: a } = e;
	return [{
		inactive: a,
		dataKey: t,
		type: i,
		color: r,
		value: xu(n, t),
		payload: e
	}];
}, EP = /* @__PURE__ */ a.memo((e) => {
	var { dataKey: t, data: n, stroke: r, strokeWidth: i, fill: o, name: s, hide: c, unit: l, tooltipType: u, id: d } = e, f = {
		dataDefinedOnItem: n,
		getPosition: Hi,
		settings: {
			stroke: r,
			strokeWidth: i,
			fill: o,
			dataKey: t,
			nameKey: void 0,
			name: xu(s, t),
			hide: c,
			type: u,
			color: r,
			unit: l,
			graphicalItemId: d
		}
	};
	return /* @__PURE__ */ a.createElement(dj, { tooltipEntrySettings: f });
}), DP = (e, t) => `${t}px ${e}px`;
function OP(e, t) {
	for (var n = e.length % 2 == 0 ? e : [...e, 0], r = [], i = 0; i < t; ++i) r.push(...n);
	return r;
}
var kP = (e, t, n) => {
	var r = n.reduce((e, t) => e + t, 0);
	if (!r) return DP(t, e);
	for (var i = Math.floor(e / r), a = e % r, o = [], s = 0, c = 0; s < n.length; c += (l = n[s]) ?? 0, ++s) {
		var l, u = n[s];
		if (u != null && c + u > a) {
			o = [...n.slice(0, s), a - c];
			break;
		}
	}
	var d = o.length % 2 == 0 ? [0, t] : [t];
	return [
		...OP(n, i),
		...o,
		...d
	].map((e) => `${e}px`).join(", ");
};
function AP(e) {
	var { clipPathId: t, points: n, props: r } = e, { dot: i, dataKey: o, needClip: s } = r, { id: c } = r, l = In(CP(r, mP));
	return /* @__PURE__ */ a.createElement(Lj, {
		points: n,
		dot: i,
		className: "recharts-line-dots",
		dotClassName: "recharts-line-dot",
		dataKey: o,
		baseProps: l,
		needClip: s,
		clipPathId: t
	});
}
function jP(e) {
	var { showLabels: t, children: n, points: r } = e, i = x(() => r?.map((e) => {
		var t = {
			x: e.x ?? 0,
			y: e.y ?? 0,
			width: 0,
			lowerWidth: 0,
			upperWidth: 0,
			height: 0
		};
		return yP(yP({}, t), {}, {
			value: e.value,
			payload: e.payload,
			viewBox: t,
			parentViewBox: void 0,
			fill: void 0
		});
	}), [r]);
	return /* @__PURE__ */ a.createElement(sA, { value: t ? i : void 0 }, n);
}
function MP(e) {
	var { clipPathId: t, pathRef: n, points: r, strokeDasharray: i, props: o } = e, { type: s, layout: c, connectNulls: l, needClip: u, shape: d } = o, f = yP(yP({}, Rn(CP(o, hP))), {}, {
		fill: "none",
		className: "recharts-line-curve",
		clipPath: u ? `url(#clipPath-${t})` : void 0,
		points: r,
		type: s,
		layout: c,
		connectNulls: l,
		strokeDasharray: i ?? o.strokeDasharray
	});
	return /* @__PURE__ */ a.createElement(a.Fragment, null, r?.length > 1 && /* @__PURE__ */ a.createElement(sj, _P({
		shapeType: "curve",
		option: d
	}, f, { pathRef: n })), /* @__PURE__ */ a.createElement(AP, {
		points: r,
		clipPathId: t,
		props: o
	}));
}
function NP(e) {
	try {
		return e && e.getTotalLength && e.getTotalLength() || 0;
	} catch {
		return 0;
	}
}
function PP(e) {
	var { clipPathId: t, props: n, pathRef: r, previousPointsRef: i, longestAnimatedLengthRef: o } = e, { points: s, strokeDasharray: c, isAnimationActive: l, animationBegin: u, animationDuration: d, animationEasing: f, animateNewValues: p, width: m, height: h, onAnimationEnd: _, onAnimationStart: v } = n, y = i.current, b = Vm(s, "recharts-line-"), x = S(b), [w, T] = C(!1), E = !w, D = g(() => {
		typeof _ == "function" && _(), T(!1);
	}, [_]), O = g(() => {
		typeof v == "function" && v(), T(!0);
	}, [v]), k = NP(r.current), ee = S(0);
	x.current !== b && (ee.current = o.current, x.current = b);
	var A = ee.current;
	return /* @__PURE__ */ a.createElement(jP, {
		points: s,
		showLabels: E
	}, n.children, /* @__PURE__ */ a.createElement(Bm, {
		animationId: b,
		begin: u,
		duration: d,
		isActive: l,
		easing: f,
		onAnimationEnd: D,
		onAnimationStart: O,
		key: b
	}, (e) => {
		var u = H(A, k + A, e), d = Math.min(u, k), f = l ? c ? kP(d, k, `${c}`.split(/[,\s]+/gim).map((e) => parseFloat(e))) : DP(k, d) : c == null ? void 0 : String(c);
		if (e > 0 && k > 0 && (i.current = s, o.current = Math.max(o.current, d)), y) {
			var g = y.length / s.length, _ = e === 1 ? s : s.map((t, n) => {
				var r = Math.floor(n * g);
				if (y[r]) {
					var i = y[r];
					return yP(yP({}, t), {}, {
						x: H(i.x, t.x, e),
						y: H(i.y, t.y, e)
					});
				}
				return p ? yP(yP({}, t), {}, {
					x: H(m * 2, t.x, e),
					y: H(h / 2, t.y, e)
				}) : yP(yP({}, t), {}, {
					x: t.x,
					y: t.y
				});
			});
			return i.current = _, /* @__PURE__ */ a.createElement(MP, {
				props: n,
				points: _,
				clipPathId: t,
				pathRef: r,
				strokeDasharray: f
			});
		}
		return /* @__PURE__ */ a.createElement(MP, {
			props: n,
			points: s,
			clipPathId: t,
			pathRef: r,
			strokeDasharray: f
		});
	}), /* @__PURE__ */ a.createElement(fA, { label: n.label }));
}
function FP(e) {
	var { clipPathId: t, props: n } = e, r = S(null), i = S(0), o = S(null);
	return /* @__PURE__ */ a.createElement(PP, {
		props: n,
		clipPathId: t,
		previousPointsRef: r,
		longestAnimatedLengthRef: i,
		pathRef: o
	});
}
var IP = (e, t) => ({
	x: e.x ?? void 0,
	y: e.y ?? void 0,
	value: e.value,
	errorVal: Y(e.payload, t)
}), LP = class extends c {
	render() {
		var { hide: e, dot: t, points: n, className: r, xAxisId: i, yAxisId: o, top: s, left: c, width: l, height: u, id: d, needClip: f, zIndex: p } = this.props;
		if (e) return null;
		var m = P("recharts-line", r), h = d, { r: g, strokeWidth: _ } = pP(t), v = AA(t), y = g * 2 + _, b = f ? `url(#clipPath-${v ? "" : "dots-"}${h})` : void 0;
		return /* @__PURE__ */ a.createElement(ED, { zIndex: p }, /* @__PURE__ */ a.createElement(Yn, { className: m }, f && /* @__PURE__ */ a.createElement("defs", null, /* @__PURE__ */ a.createElement(iP, {
			clipPathId: h,
			xAxisId: i,
			yAxisId: o
		}), !v && /* @__PURE__ */ a.createElement("clipPath", { id: `clipPath-dots-${h}` }, /* @__PURE__ */ a.createElement("rect", {
			x: c - y / 2,
			y: s - y / 2,
			width: l + y,
			height: u + y
		}))), /* @__PURE__ */ a.createElement(nP, {
			xAxisId: i,
			yAxisId: o,
			data: n,
			dataPointFormatter: IP,
			errorBarOffset: 0
		}, /* @__PURE__ */ a.createElement(FP, {
			props: this.props,
			clipPathId: h
		}))), /* @__PURE__ */ a.createElement(uM, {
			activeDot: this.props.activeDot,
			points: n,
			mainColor: this.props.stroke,
			itemDataKey: this.props.dataKey,
			clipPath: b
		}));
	}
}, RP = {
	activeDot: !0,
	animateNewValues: !0,
	animationBegin: 0,
	animationDuration: 1500,
	animationEasing: "ease",
	connectNulls: !1,
	dot: !0,
	fill: "#fff",
	hide: !1,
	isAnimationActive: "auto",
	label: !1,
	legendType: "line",
	stroke: "#3182bd",
	strokeWidth: 1,
	xAxisId: 0,
	yAxisId: 0,
	zIndex: Cg.line,
	type: "linear"
};
function zP(e) {
	var t = pa(e, RP), { activeDot: n, animateNewValues: r, animationBegin: i, animationDuration: o, animationEasing: s, connectNulls: c, dot: l, hide: u, isAnimationActive: d, label: f, legendType: p, xAxisId: m, yAxisId: h, id: g } = t, _ = CP(t, gP), { needClip: v } = rP(m, h), y = nM(), b = Dd(), x = Gu(), S = W((e) => fP(e, m, h, x, g));
	if (b !== "horizontal" && b !== "vertical" || S == null || y == null) return null;
	var { height: C, width: w, x: T, y: E } = y;
	return /* @__PURE__ */ a.createElement(LP, _P({}, _, {
		id: g,
		connectNulls: c,
		dot: l,
		activeDot: n,
		animateNewValues: r,
		animationBegin: i,
		animationDuration: o,
		animationEasing: s,
		isAnimationActive: d,
		hide: u,
		label: f,
		legendType: p,
		xAxisId: m,
		yAxisId: h,
		points: S,
		layout: b,
		height: C,
		width: w,
		left: T,
		top: E,
		needClip: v
	}));
}
function BP(e) {
	var { layout: t, xAxis: n, yAxis: r, xAxisTicks: i, yAxisTicks: a, dataKey: o, bandSize: s, displayedData: c } = e;
	return c.map((e, c) => {
		var l = Y(e, o);
		if (t === "horizontal") return {
			x: du({
				axis: n,
				ticks: i,
				bandSize: s,
				entry: e,
				index: c
			}),
			y: (U(l) ? null : r.scale.map(l)) ?? null,
			value: l,
			payload: e
		};
		var u = U(l) ? null : n.scale.map(l), d = du({
			axis: r,
			ticks: a,
			bandSize: s,
			entry: e,
			index: c
		});
		return u == null || d == null ? null : {
			x: u,
			y: d,
			value: l,
			payload: e
		};
	}).filter(Boolean);
}
function VP(e) {
	var t = pa(e, RP), n = Gu();
	return /* @__PURE__ */ a.createElement(gj, {
		id: t.id,
		type: "line"
	}, (e) => /* @__PURE__ */ a.createElement(a.Fragment, null, /* @__PURE__ */ a.createElement(fj, { legendPayload: TP(t) }), /* @__PURE__ */ a.createElement(EP, {
		dataKey: t.dataKey,
		data: t.data,
		stroke: t.stroke,
		strokeWidth: t.strokeWidth,
		fill: t.fill,
		name: t.name,
		hide: t.hide,
		unit: t.unit,
		tooltipType: t.tooltipType,
		id: e
	}), /* @__PURE__ */ a.createElement(Tj, {
		type: "line",
		id: e,
		data: t.data,
		xAxisId: t.xAxisId,
		yAxisId: t.yAxisId,
		zAxisId: 0,
		dataKey: t.dataKey,
		hide: t.hide,
		isPanorama: n
	}), /* @__PURE__ */ a.createElement(zP, _P({}, t, { id: e }))));
}
var HP = /* @__PURE__ */ a.memo(VP, tp);
HP.displayName = "Line";
//#endregion
//#region ../../node_modules/recharts/es6/state/selectors/graphicalItemSelectors.js
function UP(e, t) {
	return e.graphicalItems.cartesianItems.find((e) => e.id === t)?.xAxisId ?? 0;
}
function WP(e, t) {
	return e.graphicalItems.cartesianItems.find((e) => e.id === t)?.yAxisId ?? 0;
}
//#endregion
//#region ../../node_modules/recharts/es6/state/selectors/areaSelectors.js
var GP = (e, t, n) => tT(e, "xAxis", UP(e, t), n), KP = (e, t, n) => eT(e, "xAxis", UP(e, t), n), qP = (e, t, n) => tT(e, "yAxis", WP(e, t), n), JP = (e, t, n) => eT(e, "yAxis", WP(e, t), n), YP = G([
	X,
	GP,
	qP,
	KP,
	JP
], (e, t, n, r, i) => iu(e, "xAxis") ? yu(t, r, !1) : yu(n, i, !1)), XP = G([uC, (e, t) => t], (e, t) => e.filter((e) => e.type === "area").find((e) => e.id === t)), ZP = (e) => iu(X(e), "xAxis") ? "yAxis" : "xAxis", QP = (e, t) => ZP(e) === "yAxis" ? WP(e, t) : UP(e, t), $P = G([
	X,
	GP,
	qP,
	KP,
	JP,
	G([XP, (e, t, n) => IC(e, ZP(e), QP(e, t), n)], (e, t) => {
		if (!(e == null || t == null)) {
			var { stackId: n } = e, r = Kg(e);
			if (!(n == null || r == null)) {
				var i = (t[n]?.stackedData)?.find((e) => e.key === r);
				if (i != null) return i.map((e) => [e[0], e[1]]);
			}
		}
	}),
	Xh,
	YP,
	XP,
	Sg
], (e, t, n, r, i, a, o, s, c, l) => {
	var { chartData: u, dataStartIndex: d, dataEndIndex: f } = o;
	if (!(c == null || e !== "horizontal" && e !== "vertical" || t == null || n == null || r == null || i == null || r.length === 0 || i.length === 0 || s == null)) {
		var { data: p } = c, m = p && p.length > 0 ? p : u?.slice(d, f + 1);
		if (m != null) return TF({
			layout: e,
			xAxis: t,
			yAxis: n,
			xAxisTicks: r,
			yAxisTicks: i,
			dataStartIndex: d,
			areaSettings: c,
			stackedData: a,
			displayedData: m,
			chartBaseValue: l,
			bandSize: s
		});
	}
}), eF = ["id"], tF = [
	"activeDot",
	"animationBegin",
	"animationDuration",
	"animationEasing",
	"connectNulls",
	"dot",
	"fill",
	"fillOpacity",
	"hide",
	"isAnimationActive",
	"legendType",
	"stroke",
	"xAxisId",
	"yAxisId"
];
function nF() {
	return nF = Object.assign ? Object.assign.bind() : function(e) {
		for (var t = 1; t < arguments.length; t++) {
			var n = arguments[t];
			for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
		}
		return e;
	}, nF.apply(null, arguments);
}
function rF(e, t) {
	if (e == null) return {};
	var n, r, i = iF(e, t);
	if (Object.getOwnPropertySymbols) {
		var a = Object.getOwnPropertySymbols(e);
		for (r = 0; r < a.length; r++) n = a[r], t.indexOf(n) === -1 && {}.propertyIsEnumerable.call(e, n) && (i[n] = e[n]);
	}
	return i;
}
function iF(e, t) {
	if (e == null) return {};
	var n = {};
	for (var r in e) if ({}.hasOwnProperty.call(e, r)) {
		if (t.indexOf(r) !== -1) continue;
		n[r] = e[r];
	}
	return n;
}
function aF(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function oF(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? aF(Object(n), !0).forEach(function(t) {
			sF(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : aF(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function sF(e, t, n) {
	return (t = cF(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function cF(e) {
	var t = lF(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function lF(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
function uF(e, t) {
	return e && e !== "none" ? e : t;
}
var dF = (e) => {
	var { dataKey: t, name: n, stroke: r, fill: i, legendType: a, hide: o } = e;
	return [{
		inactive: o,
		dataKey: t,
		type: a,
		color: uF(r, i),
		value: xu(n, t),
		payload: e
	}];
}, fF = /* @__PURE__ */ a.memo((e) => {
	var { dataKey: t, data: n, stroke: r, strokeWidth: i, fill: o, name: s, hide: c, unit: l, tooltipType: u, id: d } = e, f = {
		dataDefinedOnItem: n,
		getPosition: Hi,
		settings: {
			stroke: r,
			strokeWidth: i,
			fill: o,
			dataKey: t,
			nameKey: void 0,
			name: xu(s, t),
			hide: c,
			type: u,
			color: uF(r, o),
			unit: l,
			graphicalItemId: d
		}
	};
	return /* @__PURE__ */ a.createElement(dj, { tooltipEntrySettings: f });
});
function pF(e) {
	var { clipPathId: t, points: n, props: r } = e, { needClip: i, dot: o, dataKey: s } = r, c = In(r);
	return /* @__PURE__ */ a.createElement(Lj, {
		points: n,
		dot: o,
		className: "recharts-area-dots",
		dotClassName: "recharts-area-dot",
		dataKey: s,
		baseProps: c,
		needClip: i,
		clipPathId: t
	});
}
function mF(e) {
	var { showLabels: t, children: n, points: r } = e, i = r.map((e) => {
		var t = {
			x: e.x ?? 0,
			y: e.y ?? 0,
			width: 0,
			lowerWidth: 0,
			upperWidth: 0,
			height: 0
		};
		return oF(oF({}, t), {}, {
			value: e.value,
			payload: e.payload,
			parentViewBox: void 0,
			viewBox: t,
			fill: void 0
		});
	});
	return /* @__PURE__ */ a.createElement(sA, { value: t ? i : void 0 }, n);
}
function hF(e) {
	var { points: t, baseLine: n, needClip: r, clipPathId: i, props: o } = e, { layout: s, type: c, stroke: l, connectNulls: u, isRange: d } = o, { id: f } = o, p = rF(o, eF), m = In(p), h = Rn(p);
	return /* @__PURE__ */ a.createElement(a.Fragment, null, t?.length > 1 && /* @__PURE__ */ a.createElement(Yn, { clipPath: r ? `url(#clipPath-${i})` : void 0 }, /* @__PURE__ */ a.createElement(Up, nF({}, h, {
		id: f,
		points: t,
		connectNulls: u,
		type: c,
		baseLine: n,
		layout: s,
		stroke: "none",
		className: "recharts-area-area"
	})), l !== "none" && /* @__PURE__ */ a.createElement(Up, nF({}, m, {
		className: "recharts-area-curve",
		layout: s,
		type: c,
		connectNulls: u,
		fill: "none",
		points: t
	})), l !== "none" && d && Array.isArray(n) && /* @__PURE__ */ a.createElement(Up, nF({}, m, {
		className: "recharts-area-curve",
		layout: s,
		type: c,
		connectNulls: u,
		fill: "none",
		points: n
	}))), /* @__PURE__ */ a.createElement(pF, {
		points: t,
		props: p,
		clipPathId: i
	}));
}
function gF(e) {
	var { alpha: t, baseLine: n, points: r, strokeWidth: i } = e, o = r[0]?.y, s = r[r.length - 1]?.y;
	if (!J(o) || !J(s)) return null;
	var c = t * Math.abs(o - s), l = Math.max(...r.map((e) => e.x || 0));
	return V(n) ? l = Math.max(n, l) : n && Array.isArray(n) && n.length && (l = Math.max(...n.map((e) => e.x || 0), l)), V(l) ? /* @__PURE__ */ a.createElement("rect", {
		x: 0,
		y: o < s ? o : o - c,
		width: l + (i ? parseInt(`${i}`, 10) : 1),
		height: Math.floor(c)
	}) : null;
}
function _F(e) {
	var { alpha: t, baseLine: n, points: r, strokeWidth: i } = e, o = r[0]?.x, s = r[r.length - 1]?.x;
	if (!J(o) || !J(s)) return null;
	var c = t * Math.abs(o - s), l = Math.max(...r.map((e) => e.y || 0));
	return V(n) ? l = Math.max(n, l) : n && Array.isArray(n) && n.length && (l = Math.max(...n.map((e) => e.y || 0), l)), V(l) ? /* @__PURE__ */ a.createElement("rect", {
		x: o < s ? o : o - c,
		y: 0,
		width: c,
		height: Math.floor(l + (i ? parseInt(`${i}`, 10) : 1))
	}) : null;
}
function vF(e) {
	var { alpha: t, layout: n, points: r, baseLine: i, strokeWidth: o } = e;
	return n === "vertical" ? /* @__PURE__ */ a.createElement(gF, {
		alpha: t,
		points: r,
		baseLine: i,
		strokeWidth: o
	}) : /* @__PURE__ */ a.createElement(_F, {
		alpha: t,
		points: r,
		baseLine: i,
		strokeWidth: o
	});
}
function yF(e) {
	var { needClip: t, clipPathId: n, props: r, previousPointsRef: i, previousBaselineRef: o } = e, { points: s, baseLine: c, isAnimationActive: l, animationBegin: u, animationDuration: d, animationEasing: f, onAnimationStart: p, onAnimationEnd: m } = r, h = Vm(x(() => ({
		points: s,
		baseLine: c
	}), [s, c]), "recharts-area-"), _ = Od(), [v, y] = C(!1), b = !v, S = g(() => {
		typeof m == "function" && m(), y(!1);
	}, [m]), w = g(() => {
		typeof p == "function" && p(), y(!0);
	}, [p]);
	if (_ == null) return null;
	var T = i.current, E = o.current;
	return /* @__PURE__ */ a.createElement(mF, {
		showLabels: b,
		points: s
	}, r.children, /* @__PURE__ */ a.createElement(Bm, {
		animationId: h,
		begin: u,
		duration: d,
		isActive: l,
		easing: f,
		onAnimationEnd: S,
		onAnimationStart: w,
		key: h
	}, (e) => {
		if (T) {
			var u = T.length / s.length, d = e === 1 ? s : s.map((t, n) => {
				var r = Math.floor(n * u);
				if (T[r]) {
					var i = T[r];
					return oF(oF({}, t), {}, {
						x: H(i.x, t.x, e),
						y: H(i.y, t.y, e)
					});
				}
				return t;
			}), f = V(c) ? H(E, c, e) : U(c) || Mi(c) ? H(E, 0, e) : c.map((t, n) => {
				var r = Math.floor(n * u);
				if (Array.isArray(E) && E[r]) {
					var i = E[r];
					return oF(oF({}, t), {}, {
						x: H(i.x, t.x, e),
						y: H(i.y, t.y, e)
					});
				}
				return t;
			});
			return e > 0 && (i.current = d, o.current = f), /* @__PURE__ */ a.createElement(hF, {
				points: d,
				baseLine: f,
				needClip: t,
				clipPathId: n,
				props: r
			});
		}
		return e > 0 && (i.current = s, o.current = c), /* @__PURE__ */ a.createElement(Yn, null, l && /* @__PURE__ */ a.createElement("defs", null, /* @__PURE__ */ a.createElement("clipPath", { id: `animationClipPath-${n}` }, /* @__PURE__ */ a.createElement(vF, {
			alpha: e,
			points: s,
			baseLine: c,
			layout: _,
			strokeWidth: r.strokeWidth
		}))), /* @__PURE__ */ a.createElement(Yn, { clipPath: `url(#animationClipPath-${n})` }, /* @__PURE__ */ a.createElement(hF, {
			points: s,
			baseLine: c,
			needClip: t,
			clipPathId: n,
			props: r
		})));
	}), /* @__PURE__ */ a.createElement(fA, { label: r.label }));
}
function bF(e) {
	var { needClip: t, clipPathId: n, props: r } = e, i = S(null), o = S();
	return /* @__PURE__ */ a.createElement(yF, {
		needClip: t,
		clipPathId: n,
		props: r,
		previousPointsRef: i,
		previousBaselineRef: o
	});
}
var xF = class extends l {
	render() {
		var { hide: e, dot: t, points: n, className: r, top: i, left: o, needClip: s, xAxisId: c, yAxisId: l, width: u, height: d, id: f, baseLine: p, zIndex: m } = this.props;
		if (e) return null;
		var h = P("recharts-area", r), g = f, { r: _, strokeWidth: v } = pP(t), y = AA(t), b = _ * 2 + v, x = s ? `url(#clipPath-${y ? "" : "dots-"}${g})` : void 0;
		return /* @__PURE__ */ a.createElement(ED, { zIndex: m }, /* @__PURE__ */ a.createElement(Yn, { className: h }, s && /* @__PURE__ */ a.createElement("defs", null, /* @__PURE__ */ a.createElement(iP, {
			clipPathId: g,
			xAxisId: c,
			yAxisId: l
		}), !y && /* @__PURE__ */ a.createElement("clipPath", { id: `clipPath-dots-${g}` }, /* @__PURE__ */ a.createElement("rect", {
			x: o - b / 2,
			y: i - b / 2,
			width: u + b,
			height: d + b
		}))), /* @__PURE__ */ a.createElement(bF, {
			needClip: s,
			clipPathId: g,
			props: this.props
		})), /* @__PURE__ */ a.createElement(uM, {
			points: n,
			mainColor: uF(this.props.stroke, this.props.fill),
			itemDataKey: this.props.dataKey,
			activeDot: this.props.activeDot,
			clipPath: x
		}), this.props.isRange && Array.isArray(p) && /* @__PURE__ */ a.createElement(uM, {
			points: p,
			mainColor: uF(this.props.stroke, this.props.fill),
			itemDataKey: this.props.dataKey,
			activeDot: this.props.activeDot,
			clipPath: x
		}));
	}
}, SF = {
	activeDot: !0,
	animationBegin: 0,
	animationDuration: 1500,
	animationEasing: "ease",
	connectNulls: !1,
	dot: !1,
	fill: "#3182bd",
	fillOpacity: .6,
	hide: !1,
	isAnimationActive: "auto",
	legendType: "line",
	stroke: "#3182bd",
	strokeWidth: 1,
	type: "linear",
	label: !1,
	xAxisId: 0,
	yAxisId: 0,
	zIndex: Cg.area
};
function CF(e) {
	var { activeDot: t, animationBegin: n, animationDuration: r, animationEasing: i, connectNulls: o, dot: s, fill: c, fillOpacity: l, hide: u, isAnimationActive: d, legendType: f, stroke: p, xAxisId: m, yAxisId: h } = e, g = rF(e, tF), _ = Dd(), v = qE(), { needClip: y } = rP(m, h), b = Gu(), { points: x, isRange: S, baseLine: C } = W((t) => $P(t, e.id, b)) ?? {}, w = nM();
	if (_ !== "horizontal" && _ !== "vertical" || w == null || v !== "AreaChart" && v !== "ComposedChart") return null;
	var { height: T, width: E, x: D, y: O } = w;
	return !x || !x.length ? null : /* @__PURE__ */ a.createElement(xF, nF({}, g, {
		activeDot: t,
		animationBegin: n,
		animationDuration: r,
		animationEasing: i,
		baseLine: C,
		connectNulls: o,
		dot: s,
		fill: c,
		fillOpacity: l,
		height: T,
		hide: u,
		layout: _,
		isAnimationActive: d,
		isRange: S,
		legendType: f,
		needClip: y,
		points: x,
		stroke: p,
		width: E,
		left: D,
		top: O,
		xAxisId: m,
		yAxisId: h
	}));
}
var wF = (e, t, n, r, i) => {
	var a = n ?? t;
	if (V(a)) return a;
	var o = e === "horizontal" ? i : r, s = o.scale.domain();
	if (o.type === "number") {
		var c = Math.max(s[0], s[1]), l = Math.min(s[0], s[1]);
		return a === "dataMin" ? l : a === "dataMax" || c < 0 ? c : Math.max(Math.min(s[0], s[1]), 0);
	}
	return a === "dataMin" ? s[0] : a === "dataMax" ? s[1] : s[0];
};
function TF(e) {
	var { areaSettings: { connectNulls: t, baseValue: n, dataKey: r }, stackedData: i, layout: a, chartBaseValue: o, xAxis: s, yAxis: c, displayedData: l, dataStartIndex: u, xAxisTicks: d, yAxisTicks: f, bandSize: p } = e, m = i && i.length, h = wF(a, o, n, s, c), g = a === "horizontal", _ = !1, v = l.map((e, n) => {
		var a;
		if (m) a = i[u + n];
		else {
			var o = Y(e, r);
			Array.isArray(o) ? (a = o, _ = !0) : a = [h, o];
		}
		var l = a?.[1] ?? null, v = l == null || m && !t && Y(e, r) == null;
		return g ? {
			x: du({
				axis: s,
				ticks: d,
				bandSize: p,
				entry: e,
				index: n
			}),
			y: v ? null : c.scale.map(l) ?? null,
			value: a,
			payload: e
		} : {
			x: v ? null : s.scale.map(l) ?? null,
			y: du({
				axis: c,
				ticks: f,
				bandSize: p,
				entry: e,
				index: n
			}),
			value: a,
			payload: e
		};
	});
	return {
		points: v,
		baseLine: (m || _ ? v.map((e) => {
			var t = Array.isArray(e.value) ? e.value[0] : null;
			return g ? {
				x: e.x,
				y: t != null && e.y != null ? c.scale.map(t) ?? null : null,
				payload: e.payload
			} : {
				x: t == null ? null : s.scale.map(t) ?? null,
				y: e.y,
				payload: e.payload
			};
		}) : g ? c.scale.map(h) : s.scale.map(h)) ?? 0,
		isRange: _
	};
}
function EF(e) {
	var t = pa(e, SF), n = Gu();
	return /* @__PURE__ */ a.createElement(gj, {
		id: t.id,
		type: "area"
	}, (e) => /* @__PURE__ */ a.createElement(a.Fragment, null, /* @__PURE__ */ a.createElement(fj, { legendPayload: dF(t) }), /* @__PURE__ */ a.createElement(fF, {
		dataKey: t.dataKey,
		data: t.data,
		stroke: t.stroke,
		strokeWidth: t.strokeWidth,
		fill: t.fill,
		name: t.name,
		hide: t.hide,
		unit: t.unit,
		tooltipType: t.tooltipType,
		id: e
	}), /* @__PURE__ */ a.createElement(Tj, {
		type: "area",
		id: e,
		data: t.data,
		dataKey: t.dataKey,
		xAxisId: t.xAxisId,
		yAxisId: t.yAxisId,
		zAxisId: 0,
		stackId: uu(t.stackId),
		hide: t.hide,
		barSize: void 0,
		baseValue: t.baseValue,
		isPanorama: n,
		connectNulls: t.connectNulls
	}), /* @__PURE__ */ a.createElement(CF, nF({}, t, { id: e }))));
}
var DF = /* @__PURE__ */ a.memo(EF, tp);
DF.displayName = "Area";
//#endregion
//#region ../../node_modules/tiny-invariant/dist/esm/tiny-invariant.js
var OF = process.env.NODE_ENV === "production", kF = "Invariant failed";
function AF(e, t) {
	if (!e) {
		if (OF) throw Error(kF);
		var n = typeof t == "function" ? t() : t, r = n ? `${kF}: ${n}` : kF;
		throw Error(r);
	}
}
//#endregion
//#region ../../node_modules/recharts/es6/util/BarUtils.js
function jF() {
	return jF = Object.assign ? Object.assign.bind() : function(e) {
		for (var t = 1; t < arguments.length; t++) {
			var n = arguments[t];
			for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
		}
		return e;
	}, jF.apply(null, arguments);
}
function MF(e) {
	return /* @__PURE__ */ a.createElement(sj, jF({
		shapeType: "rectangle",
		activeClassName: "recharts-active-bar",
		inActiveClassName: "recharts-inactive-bar"
	}, e));
}
var NF = function(e) {
	var t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
	return (n, r) => {
		if (V(e)) return e;
		var i = V(n) || U(n);
		return i ? e(n, r) : (!i && AF(!1, `minPointSize callback function received a value with type of ${typeof n}. Currently only numbers or null/undefined are supported.`), t);
	};
}, PF = (e, t, n) => n, FF = G([uC, (e, t) => t], (e, t) => e.filter((e) => e.type === "bar").find((e) => e.id === t)), IF = G([FF], (e) => e?.maxBarSize), LF = (e, t, n, r) => r, RF = G([
	X,
	uC,
	UP,
	WP,
	PF
], (e, t, n, r, i) => t.filter((t) => e === "horizontal" ? t.xAxisId === n : t.yAxisId === r).filter((e) => e.isPanorama === i).filter((e) => e.hide === !1).filter((e) => e.type === "bar")), zF = (e, t, n) => {
	var r = X(e), i = UP(e, t), a = WP(e, t);
	if (!(i == null || a == null)) return r === "horizontal" ? IC(e, "yAxis", a, n) : IC(e, "xAxis", i, n);
}, BF = G([
	RF,
	hg,
	(e, t) => {
		var n = X(e), r = UP(e, t), i = WP(e, t);
		if (!(r == null || i == null)) return n === "horizontal" ? Yw(e, "xAxis", r) : Yw(e, "yAxis", i);
	}
], fM), VF = (e, t, n) => {
	var r = FF(e, t);
	if (r == null) return 0;
	var i = UP(e, t), a = WP(e, t);
	if (i == null || a == null) return 0;
	var o = X(e), s = fg(e), { maxBarSize: c } = r, l = U(c) ? s : c, u, d;
	return o === "horizontal" ? (u = tT(e, "xAxis", i, n), d = eT(e, "xAxis", i, n)) : (u = tT(e, "yAxis", a, n), d = eT(e, "yAxis", a, n)), yu(u, d, !0) ?? l ?? 0;
}, HF = (e, t, n) => {
	var r = X(e), i = UP(e, t), a = WP(e, t);
	if (!(i == null || a == null)) {
		var o, s;
		return r === "horizontal" ? (o = tT(e, "xAxis", i, n), s = eT(e, "xAxis", i, n)) : (o = tT(e, "yAxis", a, n), s = eT(e, "yAxis", a, n)), yu(o, s);
	}
}, UF = G([
	Vu,
	Uu,
	(e, t, n) => {
		var r = UP(e, t);
		if (r != null) return tT(e, "xAxis", r, n);
	},
	(e, t, n) => {
		var r = WP(e, t);
		if (r != null) return tT(e, "yAxis", r, n);
	},
	(e, t, n) => {
		var r = UP(e, t);
		if (r != null) return eT(e, "xAxis", r, n);
	},
	(e, t, n) => {
		var r = WP(e, t);
		if (r != null) return eT(e, "yAxis", r, n);
	},
	G([G([
		BF,
		fg,
		pg,
		mg,
		VF,
		HF,
		IF
	], yM), FF], xM),
	X,
	Xh,
	HF,
	G([zF, FF], bM),
	FF,
	LF
], (e, t, n, r, i, a, o, s, c, l, u, d, f) => {
	var { chartData: p, dataStartIndex: m, dataEndIndex: h } = c;
	if (!(d == null || o == null || t == null || s !== "horizontal" && s !== "vertical" || n == null || r == null || i == null || a == null || l == null)) {
		var { data: g } = d, _ = g != null && g.length > 0 ? g : p?.slice(m, h + 1);
		if (_ != null) return TI({
			layout: s,
			barSettings: d,
			pos: o,
			parentViewBox: t,
			bandSize: l,
			xAxis: n,
			yAxis: r,
			xAxisTicks: i,
			yAxisTicks: a,
			stackedData: u,
			displayedData: _,
			offset: e,
			cells: f,
			dataStartIndex: m
		});
	}
}), WF = ["index"];
function GF() {
	return GF = Object.assign ? Object.assign.bind() : function(e) {
		for (var t = 1; t < arguments.length; t++) {
			var n = arguments[t];
			for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
		}
		return e;
	}, GF.apply(null, arguments);
}
function KF(e, t) {
	if (e == null) return {};
	var n, r, i = qF(e, t);
	if (Object.getOwnPropertySymbols) {
		var a = Object.getOwnPropertySymbols(e);
		for (r = 0; r < a.length; r++) n = a[r], t.indexOf(n) === -1 && {}.propertyIsEnumerable.call(e, n) && (i[n] = e[n]);
	}
	return i;
}
function qF(e, t) {
	if (e == null) return {};
	var n = {};
	for (var r in e) if ({}.hasOwnProperty.call(e, r)) {
		if (t.indexOf(r) !== -1) continue;
		n[r] = e[r];
	}
	return n;
}
var JF = /* @__PURE__ */ d(void 0), YF = (e) => {
	var t = _(JF);
	if (t != null) return t.stackId;
	if (e != null) return uu(e);
}, XF = (e, t) => `recharts-bar-stack-clip-path-${e}-${t}`, ZF = (e) => {
	var t = _(JF);
	if (t != null) {
		var { stackId: n } = t;
		return `url(#${XF(n, e)})`;
	}
}, QF = (e) => {
	var { index: t } = e, n = KF(e, WF), r = ZF(t);
	return /* @__PURE__ */ a.createElement(Yn, GF({
		className: "recharts-bar-stack-layer",
		clipPath: r
	}, n));
}, $F = [
	"onMouseEnter",
	"onMouseLeave",
	"onClick"
], eI = [
	"value",
	"background",
	"tooltipPosition"
], tI = ["id"], nI = [
	"onMouseEnter",
	"onClick",
	"onMouseLeave"
];
function rI() {
	return rI = Object.assign ? Object.assign.bind() : function(e) {
		for (var t = 1; t < arguments.length; t++) {
			var n = arguments[t];
			for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
		}
		return e;
	}, rI.apply(null, arguments);
}
function iI(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function aI(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? iI(Object(n), !0).forEach(function(t) {
			oI(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : iI(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function oI(e, t, n) {
	return (t = sI(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function sI(e) {
	var t = cI(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function cI(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
function lI(e, t) {
	if (e == null) return {};
	var n, r, i = uI(e, t);
	if (Object.getOwnPropertySymbols) {
		var a = Object.getOwnPropertySymbols(e);
		for (r = 0; r < a.length; r++) n = a[r], t.indexOf(n) === -1 && {}.propertyIsEnumerable.call(e, n) && (i[n] = e[n]);
	}
	return i;
}
function uI(e, t) {
	if (e == null) return {};
	var n = {};
	for (var r in e) if ({}.hasOwnProperty.call(e, r)) {
		if (t.indexOf(r) !== -1) continue;
		n[r] = e[r];
	}
	return n;
}
var dI = (e) => {
	var { dataKey: t, name: n, fill: r, legendType: i, hide: a } = e;
	return [{
		inactive: a,
		dataKey: t,
		type: i,
		color: r,
		value: xu(n, t),
		payload: e
	}];
}, fI = /* @__PURE__ */ a.memo((e) => {
	var { dataKey: t, stroke: n, strokeWidth: r, fill: i, name: o, hide: s, unit: c, tooltipType: l, id: u } = e, d = {
		dataDefinedOnItem: void 0,
		getPosition: Hi,
		settings: {
			stroke: n,
			strokeWidth: r,
			fill: i,
			dataKey: t,
			nameKey: void 0,
			name: xu(o, t),
			hide: s,
			type: l,
			color: i,
			unit: c,
			graphicalItemId: u
		}
	};
	return /* @__PURE__ */ a.createElement(dj, { tooltipEntrySettings: d });
});
function pI(e) {
	var t = W(CE), { data: n, dataKey: r, background: i, allOtherBarProps: o } = e, { onMouseEnter: s, onMouseLeave: c, onClick: l } = o, u = lI(o, $F), d = cj(s, r, o.id), f = lj(c), p = uj(l, r, o.id);
	if (!i || n == null) return null;
	var m = Ln(i);
	return /* @__PURE__ */ a.createElement(ED, { zIndex: SM(i, Cg.barBackground) }, n.map((e, n) => {
		var { value: o, background: s, tooltipPosition: c } = e, l = lI(e, eI);
		if (!s) return null;
		var h = d(e, n), g = f(e, n), _ = p(e, n), v = aI(aI(aI(aI(aI({
			option: i,
			isActive: String(n) === t
		}, l), {}, { fill: "#eee" }, s), m), sa(u, e, n)), {}, {
			onMouseEnter: h,
			onMouseLeave: g,
			onClick: _,
			dataKey: r,
			index: n,
			className: "recharts-bar-background-rectangle"
		});
		return /* @__PURE__ */ a.createElement(MF, rI({ key: `background-bar-${n}` }, v));
	}));
}
function mI(e) {
	var { showLabels: t, children: n, rects: r } = e, i = r?.map((e) => {
		var t = {
			x: e.x,
			y: e.y,
			width: e.width,
			lowerWidth: e.width,
			upperWidth: e.width,
			height: e.height
		};
		return aI(aI({}, t), {}, {
			value: e.value,
			payload: e.payload,
			parentViewBox: e.parentViewBox,
			viewBox: t,
			fill: e.fill
		});
	});
	return /* @__PURE__ */ a.createElement(sA, { value: t ? i : void 0 }, n);
}
function hI(e) {
	var { shape: t, activeBar: n, baseProps: r, entry: i, index: o, dataKey: s } = e, c = W(CE), l = W(TE), u = n && String(i.originalDataIndex) === c && (l == null || s === l), [d, f] = C(!1), [p, m] = C(!1);
	v(() => {
		var e;
		return u ? (f(!0), e = requestAnimationFrame(() => {
			m(!0);
		})) : m(!1), () => {
			cancelAnimationFrame(e);
		};
	}, [u]);
	var h = g(() => {
		u || f(!1);
	}, [u]), _ = u && p, y = u || d, b = u ? n === !0 ? t : n : t, x = /* @__PURE__ */ a.createElement(MF, rI({}, r, { name: String(r.name) }, i, {
		isActive: _,
		option: b,
		index: o,
		dataKey: s,
		onTransitionEnd: h
	}));
	return y ? /* @__PURE__ */ a.createElement(ED, { zIndex: Cg.activeBar }, /* @__PURE__ */ a.createElement(QF, { index: i.originalDataIndex }, x)) : x;
}
function gI(e) {
	var { shape: t, baseProps: n, entry: r, index: i, dataKey: o } = e;
	return /* @__PURE__ */ a.createElement(MF, rI({}, n, { name: String(n.name) }, r, {
		isActive: !1,
		option: t,
		index: i,
		dataKey: o
	}));
}
function _I(e) {
	var { data: t, props: n } = e, r = In(n) ?? {}, { id: i } = r, o = lI(r, tI), { shape: s, dataKey: c, activeBar: l } = n, { onMouseEnter: u, onClick: d, onMouseLeave: f } = n, p = lI(n, nI), m = cj(u, c, i), h = lj(f), g = uj(d, c, i);
	return t ? /* @__PURE__ */ a.createElement(a.Fragment, null, t.map((e, t) => /* @__PURE__ */ a.createElement(QF, rI({
		index: e.originalDataIndex,
		key: `rectangle-${e?.x}-${e?.y}-${e?.value}-${t}`,
		className: "recharts-bar-rectangle"
	}, sa(p, e, t), {
		onMouseEnter: m(e, t),
		onMouseLeave: h(e, t),
		onClick: g(e, t)
	}), l ? /* @__PURE__ */ a.createElement(hI, {
		shape: s,
		activeBar: l,
		baseProps: o,
		entry: e,
		index: t,
		dataKey: c
	}) : /* @__PURE__ */ a.createElement(gI, {
		shape: s,
		baseProps: o,
		entry: e,
		index: t,
		dataKey: c
	})))) : null;
}
function vI(e) {
	var { props: t, previousRectanglesRef: n } = e, { data: r, layout: i, isAnimationActive: o, animationBegin: s, animationDuration: c, animationEasing: l, onAnimationEnd: u, onAnimationStart: d } = t, f = n.current, p = Vm(t, "recharts-bar-"), [m, h] = C(!1), _ = !m, v = g(() => {
		typeof u == "function" && u(), h(!1);
	}, [u]), y = g(() => {
		typeof d == "function" && d(), h(!0);
	}, [d]);
	return /* @__PURE__ */ a.createElement(mI, {
		showLabels: _,
		rects: r
	}, /* @__PURE__ */ a.createElement(Bm, {
		animationId: p,
		begin: s,
		duration: c,
		isActive: o,
		easing: l,
		onAnimationEnd: v,
		onAnimationStart: y,
		key: p
	}, (e) => {
		var o = e === 1 ? r : r?.map((t, n) => {
			var r = f && f[n];
			if (r) return aI(aI({}, t), {}, {
				x: H(r.x, t.x, e),
				y: H(r.y, t.y, e),
				width: H(r.width, t.width, e),
				height: H(r.height, t.height, e)
			});
			if (i === "horizontal") {
				var a = H(0, t.height, e), o = H(t.stackedBarStart, t.y, e);
				return aI(aI({}, t), {}, {
					y: o,
					height: a
				});
			}
			var s = H(0, t.width, e), c = H(t.stackedBarStart, t.x, e);
			return aI(aI({}, t), {}, {
				width: s,
				x: c
			});
		});
		return e > 0 && (n.current = o ?? null), o == null ? null : /* @__PURE__ */ a.createElement(Yn, null, /* @__PURE__ */ a.createElement(_I, {
			props: t,
			data: o
		}));
	}), /* @__PURE__ */ a.createElement(fA, { label: t.label }), t.children);
}
function yI(e) {
	var t = S(null);
	return /* @__PURE__ */ a.createElement(vI, {
		previousRectanglesRef: t,
		props: e
	});
}
var bI = 0, xI = (e, t) => {
	var n = Array.isArray(e.value) ? e.value[1] : e.value;
	return {
		x: e.x,
		y: e.y,
		value: n,
		errorVal: Y(e, t)
	};
}, SI = class extends l {
	render() {
		var { hide: e, data: t, dataKey: n, className: r, xAxisId: i, yAxisId: o, needClip: s, background: c, id: l } = this.props;
		if (e || t == null) return null;
		var u = P("recharts-bar", r), d = l;
		return /* @__PURE__ */ a.createElement(Yn, {
			className: u,
			id: l
		}, s && /* @__PURE__ */ a.createElement("defs", null, /* @__PURE__ */ a.createElement(iP, {
			clipPathId: d,
			xAxisId: i,
			yAxisId: o
		})), /* @__PURE__ */ a.createElement(Yn, {
			className: "recharts-bar-rectangles",
			clipPath: s ? `url(#clipPath-${d})` : void 0
		}, /* @__PURE__ */ a.createElement(pI, {
			data: t,
			dataKey: n,
			background: c,
			allOtherBarProps: this.props
		}), /* @__PURE__ */ a.createElement(yI, this.props)));
	}
}, CI = {
	activeBar: !1,
	animationBegin: 0,
	animationDuration: 400,
	animationEasing: "ease",
	background: !1,
	hide: !1,
	isAnimationActive: "auto",
	label: !1,
	legendType: "rect",
	minPointSize: bI,
	xAxisId: 0,
	yAxisId: 0,
	zIndex: Cg.bar
};
function wI(e) {
	var { xAxisId: t, yAxisId: n, hide: r, legendType: i, minPointSize: o, activeBar: s, animationBegin: c, animationDuration: l, animationEasing: u, isAnimationActive: d } = e, { needClip: f } = rP(t, n), p = Dd(), m = Gu(), h = kA(e.children, bO), g = W((t) => UF(t, e.id, m, h));
	if (p !== "vertical" && p !== "horizontal") return null;
	var _, v = g?.[0];
	return _ = v == null || v.height == null || v.width == null ? 0 : p === "vertical" ? v.height / 2 : v.width / 2, /* @__PURE__ */ a.createElement(nP, {
		xAxisId: t,
		yAxisId: n,
		data: g,
		dataPointFormatter: xI,
		errorBarOffset: _
	}, /* @__PURE__ */ a.createElement(SI, rI({}, e, {
		layout: p,
		needClip: f,
		data: g,
		xAxisId: t,
		yAxisId: n,
		hide: r,
		legendType: i,
		minPointSize: o,
		activeBar: s,
		animationBegin: c,
		animationDuration: l,
		animationEasing: u,
		isAnimationActive: d
	})));
}
function TI(e) {
	var { layout: t, barSettings: { dataKey: n, minPointSize: r, hasCustomShape: i }, pos: a, bandSize: o, xAxis: s, yAxis: c, xAxisTicks: l, yAxisTicks: u, stackedData: d, displayedData: f, offset: p, cells: m, parentViewBox: h, dataStartIndex: g } = e, _ = t === "horizontal" ? c : s, v = d ? _.scale.domain() : null, y = pu({ numericAxis: _ }), b = _.scale.map(y);
	return f.map((e, f) => {
		var _, x, S, C, w, T;
		if (d) {
			var E = d[f + g];
			if (E == null) return null;
			_ = su(E, v);
		} else _ = Y(e, n), Array.isArray(_) || (_ = [y, _]);
		var D = NF(r, bI)(_[1], f);
		if (t === "horizontal") {
			var O = c.scale.map(_[0]), k = c.scale.map(_[1]);
			if (O == null || k == null) return null;
			x = fu({
				axis: s,
				ticks: l,
				bandSize: o,
				offset: a.offset,
				entry: e,
				index: f
			}), S = k ?? O ?? void 0, C = a.size;
			var ee = O - k;
			if (w = Mi(ee) ? 0 : ee, T = {
				x,
				y: p.top,
				width: C,
				height: p.height
			}, Math.abs(D) > 0 && Math.abs(w) < Math.abs(D)) {
				var A = ji(w || D) * (Math.abs(D) - Math.abs(w));
				S -= A, w += A;
			}
		} else {
			var j = s.scale.map(_[0]), M = s.scale.map(_[1]);
			if (j == null || M == null) return null;
			if (x = j, S = fu({
				axis: c,
				ticks: u,
				bandSize: o,
				offset: a.offset,
				entry: e,
				index: f
			}), C = M - j, w = a.size, T = {
				x: p.left,
				y: S,
				width: p.width,
				height: w
			}, Math.abs(D) > 0 && Math.abs(C) < Math.abs(D)) {
				var te = ji(C || D) * (Math.abs(D) - Math.abs(C));
				C += te;
			}
		}
		return x == null || S == null || C == null || w == null || !i && (C === 0 || w === 0) ? null : aI(aI({}, e), {}, {
			stackedBarStart: b,
			x,
			y: S,
			width: C,
			height: w,
			value: d ? _ : _[1],
			payload: e,
			background: T,
			tooltipPosition: {
				x: x + C / 2,
				y: S + w / 2
			},
			parentViewBox: h,
			originalDataIndex: f
		}, m && m[f] && m[f].props);
	}).filter(Boolean);
}
function EI(e) {
	var t = pa(e, CI), n = YF(t.stackId), r = Gu();
	return /* @__PURE__ */ a.createElement(gj, {
		id: t.id,
		type: "bar"
	}, (e) => /* @__PURE__ */ a.createElement(a.Fragment, null, /* @__PURE__ */ a.createElement(fj, { legendPayload: dI(t) }), /* @__PURE__ */ a.createElement(fI, {
		dataKey: t.dataKey,
		stroke: t.stroke,
		strokeWidth: t.strokeWidth,
		fill: t.fill,
		name: t.name,
		hide: t.hide,
		unit: t.unit,
		tooltipType: t.tooltipType,
		id: e
	}), /* @__PURE__ */ a.createElement(Tj, {
		type: "bar",
		id: e,
		data: void 0,
		xAxisId: t.xAxisId,
		yAxisId: t.yAxisId,
		zAxisId: 0,
		dataKey: t.dataKey,
		stackId: n,
		hide: t.hide,
		barSize: t.barSize,
		minPointSize: t.minPointSize,
		maxBarSize: t.maxBarSize,
		isPanorama: r,
		hasCustomShape: t.shape != null
	}), /* @__PURE__ */ a.createElement(ED, { zIndex: t.zIndex }, /* @__PURE__ */ a.createElement(wI, rI({}, t, { id: e })))));
}
var DI = /* @__PURE__ */ a.memo(EI, tp);
DI.displayName = "Bar";
//#endregion
//#region ../../node_modules/recharts/es6/util/axisPropsAreEqual.js
var OI = ["domain", "range"], kI = ["domain", "range"];
function AI(e, t) {
	if (e == null) return {};
	var n, r, i = jI(e, t);
	if (Object.getOwnPropertySymbols) {
		var a = Object.getOwnPropertySymbols(e);
		for (r = 0; r < a.length; r++) n = a[r], t.indexOf(n) === -1 && {}.propertyIsEnumerable.call(e, n) && (i[n] = e[n]);
	}
	return i;
}
function jI(e, t) {
	if (e == null) return {};
	var n = {};
	for (var r in e) if ({}.hasOwnProperty.call(e, r)) {
		if (t.indexOf(r) !== -1) continue;
		n[r] = e[r];
	}
	return n;
}
function MI(e, t) {
	return e === t ? !0 : Array.isArray(e) && e.length === 2 && Array.isArray(t) && t.length === 2 ? e[0] === t[0] && e[1] === t[1] : !1;
}
function NI(e, t) {
	if (e === t) return !0;
	var { domain: n, range: r } = e, i = AI(e, OI), { domain: a, range: o } = t, s = AI(t, kI);
	return !MI(n, a) || !MI(r, o) ? !1 : tp(i, s);
}
//#endregion
//#region ../../node_modules/recharts/es6/cartesian/XAxis.js
var PI = ["type"], FI = [
	"dangerouslySetInnerHTML",
	"ticks",
	"scale"
], II = ["id", "scale"];
function LI() {
	return LI = Object.assign ? Object.assign.bind() : function(e) {
		for (var t = 1; t < arguments.length; t++) {
			var n = arguments[t];
			for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
		}
		return e;
	}, LI.apply(null, arguments);
}
function RI(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function zI(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? RI(Object(n), !0).forEach(function(t) {
			BI(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : RI(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function BI(e, t, n) {
	return (t = VI(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function VI(e) {
	var t = HI(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function HI(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
function UI(e, t) {
	if (e == null) return {};
	var n, r, i = WI(e, t);
	if (Object.getOwnPropertySymbols) {
		var a = Object.getOwnPropertySymbols(e);
		for (r = 0; r < a.length; r++) n = a[r], t.indexOf(n) === -1 && {}.propertyIsEnumerable.call(e, n) && (i[n] = e[n]);
	}
	return i;
}
function WI(e, t) {
	if (e == null) return {};
	var n = {};
	for (var r in e) if ({}.hasOwnProperty.call(e, r)) {
		if (t.indexOf(r) !== -1) continue;
		n[r] = e[r];
	}
	return n;
}
function GI(e) {
	var t = Qa(), n = S(null), r = Od(), { type: i } = e, a = UI(e, PI), o = Dg(r, "xAxis", i), s = x(() => {
		if (o != null) return zI(zI({}, a), {}, { type: o });
	}, [a, o]);
	return b(() => {
		s != null && (n.current === null ? t(Wj(s)) : n.current !== s && t(Gj({
			prev: n.current,
			next: s
		})), n.current = s);
	}, [s, t]), b(() => () => {
		n.current &&= (t(Kj(n.current)), null);
	}, [t]), null;
}
var KI = (e) => {
	var { xAxisId: t, className: n } = e, r = W(Uu), i = Gu(), o = "xAxis", s = W((e) => $w(e, o, t, i)), c = W((e) => Vw(e, t)), l = W((e) => Kw(e, t)), u = W((e) => QS(e, t));
	if (c == null || l == null || u == null) return null;
	var { dangerouslySetInnerHTML: d, ticks: f, scale: p } = e, m = UI(e, FI), { id: h, scale: g } = u, _ = UI(u, II);
	return /* @__PURE__ */ a.createElement(wN, LI({}, m, _, {
		x: l.x,
		y: l.y,
		width: c.width,
		height: c.height,
		className: P(`recharts-${o} ${o}`, n),
		viewBox: r,
		ticks: s,
		axisType: o,
		axisId: t
	}));
}, qI = {
	allowDataOverflow: ZS.allowDataOverflow,
	allowDecimals: ZS.allowDecimals,
	allowDuplicatedCategory: ZS.allowDuplicatedCategory,
	angle: ZS.angle,
	axisLine: hN.axisLine,
	height: ZS.height,
	hide: !1,
	includeHidden: ZS.includeHidden,
	interval: ZS.interval,
	label: !1,
	minTickGap: ZS.minTickGap,
	mirror: ZS.mirror,
	orientation: ZS.orientation,
	padding: ZS.padding,
	reversed: ZS.reversed,
	scale: ZS.scale,
	tick: ZS.tick,
	tickCount: ZS.tickCount,
	tickLine: hN.tickLine,
	tickSize: hN.tickSize,
	type: ZS.type,
	niceTicks: ZS.niceTicks,
	xAxisId: 0
}, JI = /* @__PURE__ */ a.memo((e) => {
	var t = pa(e, qI);
	return /* @__PURE__ */ a.createElement(a.Fragment, null, /* @__PURE__ */ a.createElement(GI, {
		allowDataOverflow: t.allowDataOverflow,
		allowDecimals: t.allowDecimals,
		allowDuplicatedCategory: t.allowDuplicatedCategory,
		angle: t.angle,
		dataKey: t.dataKey,
		domain: t.domain,
		height: t.height,
		hide: t.hide,
		id: t.xAxisId,
		includeHidden: t.includeHidden,
		interval: t.interval,
		minTickGap: t.minTickGap,
		mirror: t.mirror,
		name: t.name,
		orientation: t.orientation,
		padding: t.padding,
		reversed: t.reversed,
		scale: t.scale,
		tick: t.tick,
		tickCount: t.tickCount,
		tickFormatter: t.tickFormatter,
		ticks: t.ticks,
		type: t.type,
		unit: t.unit,
		niceTicks: t.niceTicks
	}), /* @__PURE__ */ a.createElement(KI, t));
}, NI);
JI.displayName = "XAxis";
//#endregion
//#region ../../node_modules/recharts/es6/cartesian/YAxis.js
var YI = ["type"], XI = [
	"dangerouslySetInnerHTML",
	"ticks",
	"scale"
], ZI = ["id", "scale"];
function QI() {
	return QI = Object.assign ? Object.assign.bind() : function(e) {
		for (var t = 1; t < arguments.length; t++) {
			var n = arguments[t];
			for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
		}
		return e;
	}, QI.apply(null, arguments);
}
function $I(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function eL(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? $I(Object(n), !0).forEach(function(t) {
			tL(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : $I(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function tL(e, t, n) {
	return (t = nL(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function nL(e) {
	var t = rL(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function rL(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
function iL(e, t) {
	if (e == null) return {};
	var n, r, i = aL(e, t);
	if (Object.getOwnPropertySymbols) {
		var a = Object.getOwnPropertySymbols(e);
		for (r = 0; r < a.length; r++) n = a[r], t.indexOf(n) === -1 && {}.propertyIsEnumerable.call(e, n) && (i[n] = e[n]);
	}
	return i;
}
function aL(e, t) {
	if (e == null) return {};
	var n = {};
	for (var r in e) if ({}.hasOwnProperty.call(e, r)) {
		if (t.indexOf(r) !== -1) continue;
		n[r] = e[r];
	}
	return n;
}
function oL(e) {
	var t = Qa(), n = S(null), r = Od(), { type: i } = e, a = iL(e, YI), o = Dg(r, "yAxis", i), s = x(() => {
		if (o != null) return eL(eL({}, a), {}, { type: o });
	}, [o, a]);
	return b(() => {
		s != null && (n.current === null ? t(qj(s)) : n.current !== s && t(Jj({
			prev: n.current,
			next: s
		})), n.current = s);
	}, [s, t]), b(() => () => {
		n.current &&= (t(Yj(n.current)), null);
	}, [t]), null;
}
function sL(e) {
	var { yAxisId: t, className: n, width: r, label: i } = e, o = S(null), s = S(null), c = W(Uu), l = Gu(), u = Qa(), d = "yAxis", f = W((e) => Jw(e, t)), p = W((e) => qw(e, t)), h = W((e) => $w(e, d, t, l)), g = W((e) => tC(e, t));
	if (b(() => {
		if (!(r !== "auto" || !f || Wk(i) || /* @__PURE__ */ m(i) || g == null)) {
			var e = o.current;
			if (e) {
				var n = e.getCalculatedWidth();
				Math.round(f.width) !== Math.round(n) && u($j({
					id: t,
					width: n
				}));
			}
		}
	}, [
		h,
		f,
		u,
		i,
		t,
		r,
		g
	]), f == null || p == null || g == null) return null;
	var { dangerouslySetInnerHTML: _, ticks: v, scale: y } = e, x = iL(e, XI), { id: C, scale: w } = g, T = iL(g, ZI);
	return /* @__PURE__ */ a.createElement(wN, QI({}, x, T, {
		ref: o,
		labelRef: s,
		x: p.x,
		y: p.y,
		tickTextProps: r === "auto" ? { width: void 0 } : { width: r },
		width: f.width,
		height: f.height,
		className: P(`recharts-${d} ${d}`, n),
		viewBox: c,
		ticks: h,
		axisType: d,
		axisId: t
	}));
}
var cL = {
	allowDataOverflow: eC.allowDataOverflow,
	allowDecimals: eC.allowDecimals,
	allowDuplicatedCategory: eC.allowDuplicatedCategory,
	angle: eC.angle,
	axisLine: hN.axisLine,
	hide: !1,
	includeHidden: eC.includeHidden,
	interval: eC.interval,
	label: !1,
	minTickGap: eC.minTickGap,
	mirror: eC.mirror,
	orientation: eC.orientation,
	padding: eC.padding,
	reversed: eC.reversed,
	scale: eC.scale,
	tick: eC.tick,
	tickCount: eC.tickCount,
	tickLine: hN.tickLine,
	tickSize: hN.tickSize,
	type: eC.type,
	niceTicks: eC.niceTicks,
	width: eC.width,
	yAxisId: 0
}, lL = /* @__PURE__ */ a.memo((e) => {
	var t = pa(e, cL);
	return /* @__PURE__ */ a.createElement(a.Fragment, null, /* @__PURE__ */ a.createElement(oL, {
		interval: t.interval,
		id: t.yAxisId,
		scale: t.scale,
		type: t.type,
		domain: t.domain,
		allowDataOverflow: t.allowDataOverflow,
		dataKey: t.dataKey,
		allowDuplicatedCategory: t.allowDuplicatedCategory,
		allowDecimals: t.allowDecimals,
		tickCount: t.tickCount,
		padding: t.padding,
		includeHidden: t.includeHidden,
		reversed: t.reversed,
		ticks: t.ticks,
		width: t.width,
		orientation: t.orientation,
		mirror: t.mirror,
		hide: t.hide,
		unit: t.unit,
		name: t.name,
		angle: t.angle,
		minTickGap: t.minTickGap,
		tick: t.tick,
		tickFormatter: t.tickFormatter,
		niceTicks: t.niceTicks
	}), /* @__PURE__ */ a.createElement(sL, t));
}, NI);
lL.displayName = "YAxis";
var uL = G([
	(e, t) => t,
	X,
	Ug,
	Qg,
	gE,
	vE,
	ZE,
	Vu
], lD);
//#endregion
//#region ../../node_modules/recharts/es6/util/getRelativeCoordinate.js
function dL(e) {
	return "getBBox" in e.currentTarget && typeof e.currentTarget.getBBox == "function";
}
function fL(e) {
	var t = e.currentTarget.getBoundingClientRect(), n, r;
	if (dL(e)) {
		var i = e.currentTarget.getBBox();
		n = i.width > 0 ? t.width / i.width : 1, r = i.height > 0 ? t.height / i.height : 1;
	} else {
		var a = e.currentTarget;
		n = a.offsetWidth > 0 ? t.width / a.offsetWidth : 1, r = a.offsetHeight > 0 ? t.height / a.offsetHeight : 1;
	}
	var o = (e, i) => ({
		relativeX: Math.round((e - t.left) / n),
		relativeY: Math.round((i - t.top) / r)
	});
	return "touches" in e ? Array.from(e.touches).map((e) => o(e.clientX, e.clientY)) : o(e.clientX, e.clientY);
}
//#endregion
//#region ../../node_modules/recharts/es6/state/mouseEventsMiddleware.js
var pL = wc("mouseClick"), mL = Ul();
mL.startListening({
	actionCreator: pL,
	effect: (e, t) => {
		var n = e.payload, r = uL(t.getState(), fL(n));
		r?.activeIndex != null && t.dispatch(xT({
			activeIndex: r.activeIndex,
			activeDataKey: void 0,
			activeCoordinate: r.activeCoordinate
		}));
	}
});
var hL = wc("mouseMove"), gL = Ul(), _L = null, vL = null, yL = null;
gL.startListening({
	actionCreator: hL,
	effect: (e, t) => {
		var n = e.payload, { throttleDelay: r, throttledEvents: i } = t.getState().eventSettings, a = i === "all" || i?.includes("mousemove");
		_L !== null && (cancelAnimationFrame(_L), _L = null), vL !== null && (typeof r != "number" || !a) && (clearTimeout(vL), vL = null), yL = fL(n);
		var o = () => {
			var e = t.getState(), n = oT(e, e.tooltip.settings.shared);
			if (!yL) {
				_L = null, vL = null;
				return;
			}
			if (n === "axis") {
				var r = uL(e, yL);
				r?.activeIndex == null ? t.dispatch(vT()) : t.dispatch(bT({
					activeIndex: r.activeIndex,
					activeDataKey: void 0,
					activeCoordinate: r.activeCoordinate
				}));
			}
			_L = null, vL = null;
		};
		if (!a) {
			o();
			return;
		}
		r === "raf" ? _L = requestAnimationFrame(o) : typeof r == "number" && vL === null && (vL = setTimeout(o, r));
	}
});
//#endregion
//#region ../../node_modules/recharts/es6/state/reduxDevtoolsJsonStringifyReplacer.js
function bL(e, t) {
	return t instanceof HTMLElement ? `HTMLElement <${t.tagName} class="${t.className}">` : t === window ? "global.window" : e === "children" && typeof t == "object" && t ? "<<CHILDREN>>" : t;
}
//#endregion
//#region ../../node_modules/recharts/es6/state/rootPropsSlice.js
var xL = {
	accessibilityLayer: !0,
	barCategoryGap: "10%",
	barGap: 4,
	barSize: void 0,
	className: void 0,
	maxBarSize: void 0,
	stackOffset: "none",
	syncId: void 0,
	syncMethod: "index",
	baseValue: void 0,
	reverseStackOrder: !1
}, SL = rl({
	name: "rootProps",
	initialState: xL,
	reducers: { updateOptions: (e, t) => {
		e.accessibilityLayer = t.payload.accessibilityLayer, e.barCategoryGap = t.payload.barCategoryGap, e.barGap = t.payload.barGap ?? xL.barGap, e.barSize = t.payload.barSize, e.maxBarSize = t.payload.maxBarSize, e.stackOffset = t.payload.stackOffset, e.syncId = t.payload.syncId, e.syncMethod = t.payload.syncMethod, e.className = t.payload.className, e.baseValue = t.payload.baseValue, e.reverseStackOrder = t.payload.reverseStackOrder;
	} }
}), CL = SL.reducer, { updateOptions: wL } = SL.actions, TL = rl({
	name: "polarOptions",
	initialState: null,
	reducers: { updatePolarOptions: (e, t) => e === null ? t.payload : (e.startAngle = t.payload.startAngle, e.endAngle = t.payload.endAngle, e.cx = t.payload.cx, e.cy = t.payload.cy, e.innerRadius = t.payload.innerRadius, e.outerRadius = t.payload.outerRadius, e) }
}), { updatePolarOptions: EL } = TL.actions, DL = TL.reducer, OL = wc("keyDown"), kL = wc("focus"), AL = wc("blur"), jL = Ul(), ML = null, NL = null, PL = null;
jL.startListening({
	actionCreator: OL,
	effect: (e, t) => {
		PL = e.payload, ML !== null && (cancelAnimationFrame(ML), ML = null);
		var { throttleDelay: n, throttledEvents: r } = t.getState().eventSettings, i = r === "all" || r.includes("keydown");
		NL !== null && (typeof n != "number" || !i) && (clearTimeout(NL), NL = null);
		var a = () => {
			try {
				var e = t.getState();
				if (e.rootProps.accessibilityLayer === !1) return;
				var { keyboardInteraction: n } = e.tooltip, r = PL;
				if (r !== "ArrowRight" && r !== "ArrowLeft" && r !== "Enter") return;
				var i = IT(n, iE(e), NC(e), pE(e)), a = i == null ? -1 : Number(i), o = !Number.isFinite(a) || a < 0, s = vE(e), c = iE(e), l = oT(e, e.tooltip.settings.shared);
				if (r === "Enter") {
					if (o) return;
					var u = nD(e, l, "hover", String(n.index));
					t.dispatch(CT({
						active: !n.active,
						activeIndex: n.index,
						activeCoordinate: u
					}));
					return;
				}
				var d = nT(e) === "left-to-right" ? 1 : -1, f = r === "ArrowRight" ? 1 : -1, p;
				if (o) {
					var m = NC(e), h = pE(e), g = f * d, _ = (e) => ({
						active: !1,
						index: String(e),
						dataKey: void 0,
						graphicalItemId: void 0,
						coordinate: void 0
					});
					if (p = -1, g > 0) {
						for (var v = 0; v < c.length; v++) if (IT(_(v), c, m, h) != null) {
							p = v;
							break;
						}
					} else for (var y = c.length - 1; y >= 0; y--) if (IT(_(y), c, m, h) != null) {
						p = y;
						break;
					}
					if (p < 0) return;
				} else {
					p = a + f * d;
					var b = s?.length || c.length;
					if (b === 0 || p >= b || p < 0) return;
				}
				var x = nD(e, l, "hover", String(p));
				t.dispatch(CT({
					active: !0,
					activeIndex: p.toString(),
					activeCoordinate: x
				}));
			} finally {
				ML = null, NL = null;
			}
		};
		if (!i) {
			a();
			return;
		}
		n === "raf" ? ML = requestAnimationFrame(a) : typeof n == "number" && NL === null && (a(), PL = null, NL = setTimeout(() => {
			PL ? a() : (NL = null, ML = null);
		}, n));
	}
}), jL.startListening({
	actionCreator: kL,
	effect: (e, t) => {
		var n = t.getState();
		if (n.rootProps.accessibilityLayer !== !1) {
			var { keyboardInteraction: r } = n.tooltip;
			if (!r.active && r.index == null) {
				var i = "0", a = nD(n, oT(n, n.tooltip.settings.shared), "hover", String(i));
				t.dispatch(CT({
					active: !0,
					activeIndex: i,
					activeCoordinate: a
				}));
			}
		}
	}
}), jL.startListening({
	actionCreator: AL,
	effect: (e, t) => {
		var n = t.getState();
		if (n.rootProps.accessibilityLayer !== !1) {
			var { keyboardInteraction: r } = n.tooltip;
			r.active && t.dispatch(CT({
				active: !1,
				activeIndex: r.index,
				activeCoordinate: r.coordinate
			}));
		}
	}
});
//#endregion
//#region ../../node_modules/recharts/es6/util/createEventProxy.js
function FL(e) {
	e.persist();
	var { currentTarget: t } = e;
	return new Proxy(e, { get: (e, n) => {
		if (n === "currentTarget") return t;
		var r = Reflect.get(e, n);
		return typeof r == "function" ? r.bind(e) : r;
	} });
}
//#endregion
//#region ../../node_modules/recharts/es6/state/externalEventsMiddleware.js
var IL = wc("externalEvent"), LL = Ul(), RL = /* @__PURE__ */ new Map(), zL = /* @__PURE__ */ new Map(), BL = /* @__PURE__ */ new Map();
LL.startListening({
	actionCreator: IL,
	effect: (e, t) => {
		var { handler: n, reactEvent: r } = e.payload;
		if (n != null) {
			var i = r.type, a = FL(r);
			BL.set(i, {
				handler: n,
				reactEvent: a
			});
			var o = RL.get(i);
			o !== void 0 && (cancelAnimationFrame(o), RL.delete(i));
			var { throttleDelay: s, throttledEvents: c } = t.getState().eventSettings, l = c, u = l === "all" || l?.includes(i), d = zL.get(i);
			d !== void 0 && (typeof s != "number" || !u) && (clearTimeout(d), zL.delete(i));
			var f = () => {
				var e = BL.get(i);
				try {
					if (!e) return;
					var { handler: n, reactEvent: r } = e, a = t.getState(), o = {
						activeCoordinate: OE(a),
						activeDataKey: TE(a),
						activeIndex: CE(a),
						activeLabel: wE(a),
						activeTooltipIndex: CE(a),
						isTooltipActive: kE(a)
					};
					n && n(o, r);
				} finally {
					RL.delete(i), zL.delete(i), BL.delete(i);
				}
			};
			if (!u) {
				f();
				return;
			}
			if (s === "raf") {
				var p = requestAnimationFrame(f);
				RL.set(i, p);
			} else if (typeof s == "number") {
				if (!zL.has(i)) {
					f();
					var m = setTimeout(f, s);
					zL.set(i, m);
				}
			} else f();
		}
	}
});
var VL = G([
	G([BT], (e) => e.tooltipItemPayloads),
	(e, t) => t,
	(e, t, n) => n
], (e, t, n) => {
	if (t != null) {
		var r = e.find((e) => e.settings.graphicalItemId === n);
		if (r != null) {
			var { getPosition: i } = r;
			if (i != null) return i(t);
		}
	}
}), HL = wc("touchMove"), UL = Ul(), WL = null, GL = null, KL = null, qL = null;
UL.startListening({
	actionCreator: HL,
	effect: (e, t) => {
		var n = e.payload;
		if (!(n.touches == null || n.touches.length === 0)) {
			qL = FL(n);
			var { throttleDelay: r, throttledEvents: i } = t.getState().eventSettings, a = i === "all" || i.includes("touchmove");
			WL !== null && (cancelAnimationFrame(WL), WL = null), GL !== null && (typeof r != "number" || !a) && (clearTimeout(GL), GL = null), KL = Array.from(n.touches).map((e) => fL({
				clientX: e.clientX,
				clientY: e.clientY,
				currentTarget: n.currentTarget
			}));
			var o = () => {
				if (qL != null) {
					var e = t.getState(), n = oT(e, e.tooltip.settings.shared);
					if (n === "axis") {
						var r = KL?.[0];
						if (r == null) {
							WL = null, GL = null;
							return;
						}
						var i = uL(e, r);
						i?.activeIndex != null && t.dispatch(bT({
							activeIndex: i.activeIndex,
							activeDataKey: void 0,
							activeCoordinate: i.activeCoordinate
						}));
					} else if (n === "item") {
						var a = qL.touches[0];
						if (document.elementFromPoint == null || a == null) return;
						var o = document.elementFromPoint(a.clientX, a.clientY);
						if (!o || !o.getAttribute) return;
						var s = o.getAttribute(Au), c = o.getAttribute("data-recharts-item-id") ?? void 0, l = eE(e).find((e) => e.id === c);
						if (s == null || l == null || c == null) return;
						var { dataKey: u } = l, d = VL(e, s, c);
						t.dispatch(gT({
							activeDataKey: u,
							activeIndex: s,
							activeCoordinate: d,
							activeGraphicalItemId: c
						}));
					}
					WL = null, GL = null;
				}
			};
			if (!a) {
				o();
				return;
			}
			r === "raf" ? WL = requestAnimationFrame(o) : typeof r == "number" && GL === null && (o(), qL = null, GL = setTimeout(() => {
				qL ? o() : (GL = null, WL = null);
			}, r));
		}
	}
});
//#endregion
//#region ../../node_modules/recharts/es6/state/eventSettingsSlice.js
var JL = {
	throttleDelay: "raf",
	throttledEvents: [
		"mousemove",
		"touchmove",
		"pointermove",
		"scroll",
		"wheel"
	]
}, YL = rl({
	name: "eventSettings",
	initialState: JL,
	reducers: { setEventSettings: (e, t) => {
		t.payload.throttleDelay != null && (e.throttleDelay = t.payload.throttleDelay), t.payload.throttledEvents != null && (e.throttledEvents = Z(t.payload.throttledEvents));
	} }
}), { setEventSettings: XL } = YL.actions, ZL = YL.reducer, QL = qo({
	brush: DM,
	cartesianAxis: eM,
	chartData: ZD,
	errorBars: ZN,
	eventSettings: ZL,
	graphicalItems: wj,
	layout: Yl,
	legend: Ff,
	options: WD,
	polarAxis: bA,
	polarOptions: DL,
	referenceElements: LM,
	renderedTicks: aN,
	rootProps: CL,
	tooltip: wT,
	zIndex: TD
}), $L = function(e) {
	var t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "Chart";
	return qc({
		reducer: QL,
		preloadedState: e,
		middleware: (e) => e({
			serializableCheck: !1,
			immutableCheck: ![
				"commonjs",
				"es6",
				"production"
			].includes("es6")
		}).concat([
			mL.middleware,
			gL.middleware,
			jL.middleware,
			LL.middleware,
			UL.middleware
		]),
		enhancers: (e) => {
			var t = e;
			return typeof e == "function" && (t = e()), t.concat(Gc({ type: "raf" }));
		},
		devTools: vp.devToolsEnabled && {
			serialize: { replacer: bL },
			name: `recharts-${t}`
		}
	});
};
//#endregion
//#region ../../node_modules/recharts/es6/state/RechartsStoreProvider.js
function eR(e) {
	var { preloadedState: t, children: n, reduxStoreName: r } = e, i = Gu(), o = S(null);
	if (i) return n;
	o.current ??= $L(t, r);
	var s = Ya;
	return /* @__PURE__ */ a.createElement(Qf, {
		context: s,
		store: o.current
	}, n);
}
//#endregion
//#region ../../node_modules/recharts/es6/state/ReportMainChartProps.js
function tR(e) {
	var { layout: t, margin: n } = e, r = Qa(), i = Gu();
	return v(() => {
		i || (r(Kl(t)), r(Gl(n)));
	}, [
		r,
		i,
		t,
		n
	]), null;
}
var nR = /* @__PURE__ */ h(tR, tp);
//#endregion
//#region ../../node_modules/recharts/es6/state/ReportChartProps.js
function rR(e) {
	var t = Qa();
	return v(() => {
		t(wL(e));
	}, [t, e]), null;
}
var iR = /* @__PURE__ */ h((e) => {
	var t = Qa();
	return v(() => {
		t(XL(e));
	}, [t, e]), null;
}, tp);
//#endregion
//#region ../../node_modules/recharts/es6/zIndex/ZIndexPortal.js
function aR(e) {
	var { zIndex: t, isPanorama: n } = e, r = S(null), i = Qa();
	return b(() => (r.current && i(CD({
		zIndex: t,
		element: r.current,
		isPanorama: n
	})), () => {
		i(wD({
			zIndex: t,
			isPanorama: n
		}));
	}), [
		i,
		t,
		n
	]), /* @__PURE__ */ a.createElement("g", {
		tabIndex: -1,
		ref: r,
		className: `recharts-zIndex-layer_${t}`
	});
}
function oR(e) {
	var { children: t, isPanorama: n } = e, r = W(dD);
	if (!r || r.length === 0) return t;
	var i = r.filter((e) => e < 0), o = r.filter((e) => e > 0);
	return /* @__PURE__ */ a.createElement(a.Fragment, null, i.map((e) => /* @__PURE__ */ a.createElement(aR, {
		key: e,
		zIndex: e,
		isPanorama: n
	})), t, o.map((e) => /* @__PURE__ */ a.createElement(aR, {
		key: e,
		zIndex: e,
		isPanorama: n
	})));
}
//#endregion
//#region ../../node_modules/recharts/es6/container/RootSurface.js
var sR = ["children"];
function cR(e, t) {
	if (e == null) return {};
	var n, r, i = lR(e, t);
	if (Object.getOwnPropertySymbols) {
		var a = Object.getOwnPropertySymbols(e);
		for (r = 0; r < a.length; r++) n = a[r], t.indexOf(n) === -1 && {}.propertyIsEnumerable.call(e, n) && (i[n] = e[n]);
	}
	return i;
}
function lR(e, t) {
	if (e == null) return {};
	var n = {};
	for (var r in e) if ({}.hasOwnProperty.call(e, r)) {
		if (t.indexOf(r) !== -1) continue;
		n[r] = e[r];
	}
	return n;
}
function uR() {
	return uR = Object.assign ? Object.assign.bind() : function(e) {
		for (var t = 1; t < arguments.length; t++) {
			var n = arguments[t];
			for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
		}
		return e;
	}, uR.apply(null, arguments);
}
var dR = {
	width: "100%",
	height: "100%",
	display: "block"
}, fR = /* @__PURE__ */ p((e, t) => {
	var n = Td(), r = Ed(), i = Op();
	if (!Zl(n) || !Zl(r)) return null;
	var { children: o, otherAttributes: s, title: c, desc: l } = e, u, d;
	return s != null && (u = typeof s.tabIndex == "number" ? s.tabIndex : i ? 0 : void 0, d = typeof s.role == "string" ? s.role : i ? "application" : void 0), /* @__PURE__ */ a.createElement(Wn, uR({}, s, {
		title: c,
		desc: l,
		role: d,
		tabIndex: u,
		width: n,
		height: r,
		style: dR,
		ref: t
	}), o);
}), pR = (e) => {
	var { children: t } = e, n = W(qu);
	if (!n) return null;
	var { width: r, height: i, y: o, x: s } = n;
	return /* @__PURE__ */ a.createElement(Wn, {
		width: r,
		height: i,
		x: s,
		y: o
	}, t);
}, mR = /* @__PURE__ */ p((e, t) => {
	var { children: n } = e, r = cR(e, sR);
	return Gu() ? /* @__PURE__ */ a.createElement(pR, null, /* @__PURE__ */ a.createElement(oR, { isPanorama: !0 }, n)) : /* @__PURE__ */ a.createElement(fR, uR({ ref: t }, r), /* @__PURE__ */ a.createElement(oR, { isPanorama: !1 }, n));
});
//#endregion
//#region ../../node_modules/recharts/es6/util/useReportScale.js
function hR() {
	var e = Qa(), [t, n] = C(null), r = W(Eu);
	return v(() => {
		if (t != null) {
			var n = t.getBoundingClientRect().width / t.offsetWidth;
			J(n) && n !== r && e(Jl(n));
		}
	}, [
		t,
		e,
		r
	]), n;
}
//#endregion
//#region ../../node_modules/recharts/es6/chart/RechartsWrapper.js
function gR(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function _R(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? gR(Object(n), !0).forEach(function(t) {
			vR(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : gR(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function vR(e, t, n) {
	return (t = yR(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function yR(e) {
	var t = bR(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function bR(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
function xR() {
	return xR = Object.assign ? Object.assign.bind() : function(e) {
		for (var t = 1; t < arguments.length; t++) {
			var n = arguments[t];
			for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
		}
		return e;
	}, xR.apply(null, arguments);
}
var SR = () => (cO(), null);
function CR(e) {
	if (typeof e == "number") return e;
	if (typeof e == "string") {
		var t = parseFloat(e);
		if (!Number.isNaN(t)) return t;
	}
	return 0;
}
var wR = /* @__PURE__ */ p((e, t) => {
	var n = S(null), [r, i] = C({
		containerWidth: CR(e.style?.width),
		containerHeight: CR(e.style?.height)
	}), o = g((e, t) => {
		i((n) => {
			var r = Math.round(e), i = Math.round(t);
			return n.containerWidth === r && n.containerHeight === i ? n : {
				containerWidth: r,
				containerHeight: i
			};
		});
	}, []), s = g((e) => {
		if (typeof t == "function" && t(e), n.current != null && (n.current.disconnect(), n.current = null), e != null && typeof ResizeObserver < "u") {
			var { width: r, height: i } = e.getBoundingClientRect();
			o(r, i);
			var a = new ResizeObserver((e) => {
				var t = e[0];
				if (t != null) {
					var { width: n, height: r } = t.contentRect;
					o(n, r);
				}
			});
			a.observe(e), n.current = a;
		}
	}, [t, o]);
	return v(() => () => {
		n.current?.disconnect();
	}, [o]), /* @__PURE__ */ a.createElement(a.Fragment, null, /* @__PURE__ */ a.createElement(jd, {
		width: r.containerWidth,
		height: r.containerHeight
	}), /* @__PURE__ */ a.createElement("div", xR({ ref: s }, e)));
}), TR = /* @__PURE__ */ p((e, t) => {
	var { width: n, height: r } = e, [i, o] = C({
		containerWidth: CR(n),
		containerHeight: CR(r)
	}), s = g((e, t) => {
		o((n) => {
			var r = Math.round(e), i = Math.round(t);
			return n.containerWidth === r && n.containerHeight === i ? n : {
				containerWidth: r,
				containerHeight: i
			};
		});
	}, []), c = g((e) => {
		if (typeof t == "function" && t(e), e != null) {
			var { width: n, height: r } = e.getBoundingClientRect();
			s(n, r);
		}
	}, [t, s]);
	return /* @__PURE__ */ a.createElement(a.Fragment, null, /* @__PURE__ */ a.createElement(jd, {
		width: i.containerWidth,
		height: i.containerHeight
	}), /* @__PURE__ */ a.createElement("div", xR({ ref: c }, e)));
}), ER = /* @__PURE__ */ p((e, t) => {
	var { width: n, height: r } = e;
	return /* @__PURE__ */ a.createElement(a.Fragment, null, /* @__PURE__ */ a.createElement(jd, {
		width: n,
		height: r
	}), /* @__PURE__ */ a.createElement("div", xR({ ref: t }, e)));
}), DR = /* @__PURE__ */ p((e, t) => {
	var { width: n, height: r } = e;
	return typeof n == "string" || typeof r == "string" ? /* @__PURE__ */ a.createElement(TR, xR({}, e, { ref: t })) : typeof n == "number" && typeof r == "number" ? /* @__PURE__ */ a.createElement(ER, xR({}, e, {
		width: n,
		height: r,
		ref: t
	})) : /* @__PURE__ */ a.createElement(a.Fragment, null, /* @__PURE__ */ a.createElement(jd, {
		width: n,
		height: r
	}), /* @__PURE__ */ a.createElement("div", xR({ ref: t }, e)));
});
function OR(e) {
	return e ? wR : DR;
}
var kR = /* @__PURE__ */ p((e, t) => {
	var { children: n, className: r, height: i, onClick: o, onContextMenu: s, onDoubleClick: c, onMouseDown: l, onMouseEnter: u, onMouseLeave: d, onMouseMove: f, onMouseUp: p, onTouchEnd: m, onTouchMove: h, onTouchStart: _, style: v, width: y, responsive: b, dispatchTouchEvents: x = !0 } = e, w = S(null), T = Qa(), [E, D] = C(null), [O, k] = C(null), ee = hR(), A = vd(), j = A?.width > 0 ? A.width : y, M = A?.height > 0 ? A.height : i, te = g((e) => {
		ee(e), typeof t == "function" && t(e), D(e), k(e), e != null && (w.current = e);
	}, [
		ee,
		t,
		D,
		k
	]), ne = g((e) => {
		T(pL(e)), T(IL({
			handler: o,
			reactEvent: e
		}));
	}, [T, o]), N = g((e) => {
		T(hL(e)), T(IL({
			handler: u,
			reactEvent: e
		}));
	}, [T, u]), re = g((e) => {
		T(vT()), T(IL({
			handler: d,
			reactEvent: e
		}));
	}, [T, d]), ie = g((e) => {
		T(hL(e)), T(IL({
			handler: f,
			reactEvent: e
		}));
	}, [T, f]), ae = g(() => {
		T(kL());
	}, [T]), F = g(() => {
		T(AL());
	}, [T]), oe = g((e) => {
		T(OL(e.key));
	}, [T]), se = g((e) => {
		T(IL({
			handler: s,
			reactEvent: e
		}));
	}, [T, s]), ce = g((e) => {
		T(IL({
			handler: c,
			reactEvent: e
		}));
	}, [T, c]), le = g((e) => {
		T(IL({
			handler: l,
			reactEvent: e
		}));
	}, [T, l]), ue = g((e) => {
		T(IL({
			handler: p,
			reactEvent: e
		}));
	}, [T, p]), de = g((e) => {
		T(IL({
			handler: _,
			reactEvent: e
		}));
	}, [T, _]), fe = g((e) => {
		x && T(HL(e)), T(IL({
			handler: h,
			reactEvent: e
		}));
	}, [
		T,
		x,
		h
	]), pe = g((e) => {
		T(IL({
			handler: m,
			reactEvent: e
		}));
	}, [T, m]), me = OR(b);
	return /* @__PURE__ */ a.createElement(ID.Provider, { value: E }, /* @__PURE__ */ a.createElement(Xn.Provider, { value: O }, /* @__PURE__ */ a.createElement(me, {
		width: j ?? v?.width,
		height: M ?? v?.height,
		className: P("recharts-wrapper", r),
		style: _R({
			position: "relative",
			cursor: "default",
			width: j,
			height: M
		}, v),
		onClick: ne,
		onContextMenu: se,
		onDoubleClick: ce,
		onFocus: ae,
		onBlur: F,
		onKeyDown: oe,
		onMouseDown: le,
		onMouseEnter: N,
		onMouseLeave: re,
		onMouseMove: ie,
		onMouseUp: ue,
		onTouchEnd: pe,
		onTouchMove: fe,
		onTouchStart: de,
		ref: te
	}, /* @__PURE__ */ a.createElement(SR, null), n)));
}), AR = [
	"width",
	"height",
	"responsive",
	"children",
	"className",
	"style",
	"compact",
	"title",
	"desc"
];
function jR(e, t) {
	if (e == null) return {};
	var n, r, i = MR(e, t);
	if (Object.getOwnPropertySymbols) {
		var a = Object.getOwnPropertySymbols(e);
		for (r = 0; r < a.length; r++) n = a[r], t.indexOf(n) === -1 && {}.propertyIsEnumerable.call(e, n) && (i[n] = e[n]);
	}
	return i;
}
function MR(e, t) {
	if (e == null) return {};
	var n = {};
	for (var r in e) if ({}.hasOwnProperty.call(e, r)) {
		if (t.indexOf(r) !== -1) continue;
		n[r] = e[r];
	}
	return n;
}
var NR = /* @__PURE__ */ p((e, t) => {
	var { width: n, height: r, responsive: i, children: o, className: s, style: c, compact: l, title: u, desc: d } = e, f = In(jR(e, AR));
	return l ? /* @__PURE__ */ a.createElement(a.Fragment, null, /* @__PURE__ */ a.createElement(jd, {
		width: n,
		height: r
	}), /* @__PURE__ */ a.createElement(mR, {
		otherAttributes: f,
		title: u,
		desc: d
	}, o)) : /* @__PURE__ */ a.createElement(kR, {
		className: s,
		style: c,
		width: n,
		height: r,
		responsive: i ?? !1,
		onClick: e.onClick,
		onMouseLeave: e.onMouseLeave,
		onMouseEnter: e.onMouseEnter,
		onMouseMove: e.onMouseMove,
		onMouseDown: e.onMouseDown,
		onMouseUp: e.onMouseUp,
		onContextMenu: e.onContextMenu,
		onDoubleClick: e.onDoubleClick,
		onTouchStart: e.onTouchStart,
		onTouchMove: e.onTouchMove,
		onTouchEnd: e.onTouchEnd
	}, /* @__PURE__ */ a.createElement(mR, {
		otherAttributes: f,
		title: u,
		desc: d,
		ref: t
	}, /* @__PURE__ */ a.createElement(zM, null, o)));
});
//#endregion
//#region ../../node_modules/recharts/es6/chart/CartesianChart.js
function PR() {
	return PR = Object.assign ? Object.assign.bind() : function(e) {
		for (var t = 1; t < arguments.length; t++) {
			var n = arguments[t];
			for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
		}
		return e;
	}, PR.apply(null, arguments);
}
function FR(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function IR(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? FR(Object(n), !0).forEach(function(t) {
			LR(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : FR(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function LR(e, t, n) {
	return (t = RR(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function RR(e) {
	var t = zR(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function zR(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
var BR = IR({
	accessibilityLayer: !0,
	barCategoryGap: "10%",
	barGap: 4,
	layout: "horizontal",
	margin: {
		top: 5,
		right: 5,
		bottom: 5,
		left: 5
	},
	responsive: !1,
	reverseStackOrder: !1,
	stackOffset: "none",
	syncMethod: "index"
}, JL), VR = /* @__PURE__ */ p(function(e, t) {
	var n = pa(e.categoricalChartProps, BR), { chartName: r, defaultTooltipEventType: i, validateTooltipEventTypes: o, tooltipPayloadSearcher: s, categoricalChartProps: c } = e, l = {
		chartName: r,
		defaultTooltipEventType: i,
		validateTooltipEventTypes: o,
		tooltipPayloadSearcher: s,
		eventEmitter: void 0
	};
	return /* @__PURE__ */ a.createElement(eR, {
		preloadedState: { options: l },
		reduxStoreName: c.id ?? r
	}, /* @__PURE__ */ a.createElement(CM, { chartData: c.data }), /* @__PURE__ */ a.createElement(nR, {
		layout: n.layout,
		margin: n.margin
	}), /* @__PURE__ */ a.createElement(iR, {
		throttleDelay: n.throttleDelay,
		throttledEvents: n.throttledEvents
	}), /* @__PURE__ */ a.createElement(rR, {
		baseValue: n.baseValue,
		accessibilityLayer: n.accessibilityLayer,
		barCategoryGap: n.barCategoryGap,
		maxBarSize: n.maxBarSize,
		stackOffset: n.stackOffset,
		barGap: n.barGap,
		barSize: n.barSize,
		syncId: n.syncId,
		syncMethod: n.syncMethod,
		className: n.className,
		reverseStackOrder: n.reverseStackOrder
	}), /* @__PURE__ */ a.createElement(NR, PR({}, n, { ref: t })));
}), HR = ["axis"], UR = /* @__PURE__ */ p((e, t) => /* @__PURE__ */ a.createElement(VR, {
	chartName: "LineChart",
	defaultTooltipEventType: "axis",
	validateTooltipEventTypes: HR,
	tooltipPayloadSearcher: HD,
	categoricalChartProps: e,
	ref: t
})), WR = ["axis", "item"], GR = /* @__PURE__ */ p((e, t) => /* @__PURE__ */ a.createElement(VR, {
	chartName: "BarChart",
	defaultTooltipEventType: "axis",
	validateTooltipEventTypes: WR,
	tooltipPayloadSearcher: HD,
	categoricalChartProps: e,
	ref: t
})), KR = ["axis"], qR = /* @__PURE__ */ p((e, t) => /* @__PURE__ */ a.createElement(VR, {
	chartName: "AreaChart",
	defaultTooltipEventType: "axis",
	validateTooltipEventTypes: KR,
	tooltipPayloadSearcher: HD,
	categoricalChartProps: e,
	ref: t
})), JR = {
	primary: "hsl(var(--chart-1))",
	secondary: "hsl(var(--chart-2))",
	tertiary: "hsl(var(--chart-3))",
	quaternary: "hsl(var(--chart-4))",
	quinary: "hsl(var(--chart-5))"
};
function YR({ active: e, payload: t, label: n, formatter: a }) {
	return !e || !t ? null : /* @__PURE__ */ i("div", {
		className: "rounded-lg border border-border bg-card p-3 shadow-soft-md",
		children: [/* @__PURE__ */ r("p", {
			className: "text-xs font-medium text-muted-foreground mb-1",
			children: n
		}), t.map((e, t) => /* @__PURE__ */ r("p", {
			className: "text-sm font-semibold",
			style: { color: e.color },
			children: a ? a(e.value) : e.value
		}, t))]
	});
}
function XR({ children: e, height: t = 350, className: n, ...i }) {
	return /* @__PURE__ */ r("div", {
		className: z("w-full", n),
		...i,
		children: /* @__PURE__ */ r(bd, {
			width: "100%",
			height: t,
			children: e
		})
	});
}
function ZR({ data: e, dataKey: t, xAxisKey: n, height: a = 350, color: o = "primary", showGrid: s = !0, formatter: c, className: l }) {
	let u = JR[o];
	return /* @__PURE__ */ r(XR, {
		height: a,
		className: l,
		children: /* @__PURE__ */ i(qR, {
			data: e,
			margin: {
				top: 10,
				right: 10,
				left: 0,
				bottom: 0
			},
			children: [
				s && /* @__PURE__ */ r(KN, {
					strokeDasharray: "3 3",
					stroke: "hsl(var(--border))",
					vertical: !1
				}),
				/* @__PURE__ */ r(JI, {
					dataKey: n,
					stroke: "hsl(var(--muted-foreground))",
					fontSize: 12,
					tickLine: !1,
					axisLine: !1
				}),
				/* @__PURE__ */ r(lL, {
					stroke: "hsl(var(--muted-foreground))",
					fontSize: 12,
					tickLine: !1,
					axisLine: !1,
					tickFormatter: c
				}),
				/* @__PURE__ */ r(yO, { content: /* @__PURE__ */ r(YR, { formatter: c }) }),
				/* @__PURE__ */ r("defs", { children: /* @__PURE__ */ i("linearGradient", {
					id: `gradient-${o}`,
					x1: "0",
					y1: "0",
					x2: "0",
					y2: "1",
					children: [/* @__PURE__ */ r("stop", {
						offset: "5%",
						stopColor: u,
						stopOpacity: .3
					}), /* @__PURE__ */ r("stop", {
						offset: "95%",
						stopColor: u,
						stopOpacity: 0
					})]
				}) }),
				/* @__PURE__ */ r(DF, {
					type: "monotone",
					dataKey: t,
					stroke: u,
					strokeWidth: 2,
					fill: `url(#gradient-${o})`
				})
			]
		})
	});
}
function QR({ data: e, dataKey: t, xAxisKey: n, height: a = 350, color: o = "primary", showGrid: s = !0, formatter: c, className: l }) {
	let u = JR[o];
	return /* @__PURE__ */ r(XR, {
		height: a,
		className: l,
		children: /* @__PURE__ */ i(GR, {
			data: e,
			margin: {
				top: 10,
				right: 10,
				left: 0,
				bottom: 0
			},
			children: [
				s && /* @__PURE__ */ r(KN, {
					strokeDasharray: "3 3",
					stroke: "hsl(var(--border))",
					vertical: !1
				}),
				/* @__PURE__ */ r(JI, {
					dataKey: n,
					stroke: "hsl(var(--muted-foreground))",
					fontSize: 12,
					tickLine: !1,
					axisLine: !1
				}),
				/* @__PURE__ */ r(lL, {
					stroke: "hsl(var(--muted-foreground))",
					fontSize: 12,
					tickLine: !1,
					axisLine: !1,
					tickFormatter: c
				}),
				/* @__PURE__ */ r(yO, { content: /* @__PURE__ */ r(YR, { formatter: c }) }),
				/* @__PURE__ */ r(DI, {
					dataKey: t,
					fill: u,
					radius: [
						4,
						4,
						0,
						0
					]
				})
			]
		})
	});
}
function $R({ data: e, dataKey: t, xAxisKey: n, height: a = 350, colors: o = ["primary", "secondary"], showGrid: s = !0, formatter: c, className: l }) {
	return /* @__PURE__ */ r(XR, {
		height: a,
		className: l,
		children: /* @__PURE__ */ i(UR, {
			data: e,
			margin: {
				top: 10,
				right: 10,
				left: 0,
				bottom: 0
			},
			children: [
				s && /* @__PURE__ */ r(KN, {
					strokeDasharray: "3 3",
					stroke: "hsl(var(--border))",
					vertical: !1
				}),
				/* @__PURE__ */ r(JI, {
					dataKey: n,
					stroke: "hsl(var(--muted-foreground))",
					fontSize: 12,
					tickLine: !1,
					axisLine: !1
				}),
				/* @__PURE__ */ r(lL, {
					stroke: "hsl(var(--muted-foreground))",
					fontSize: 12,
					tickLine: !1,
					axisLine: !1,
					tickFormatter: c
				}),
				/* @__PURE__ */ r(yO, { content: /* @__PURE__ */ r(YR, { formatter: c }) }),
				(Array.isArray(t) ? t : [t]).map((e, t) => /* @__PURE__ */ r(HP, {
					type: "monotone",
					dataKey: e,
					stroke: JR[o[t % o.length]],
					strokeWidth: 2,
					dot: !1,
					activeDot: { r: 4 }
				}, e))
			]
		})
	});
}
typeof window < "u" && window.document && window.document.createElement;
function ez(e, t, { checkForDefaultPrevented: n = !0 } = {}) {
	return function(r) {
		if (e?.(r), n === !1 || !r.defaultPrevented) return t?.(r);
	};
}
//#endregion
//#region ../../node_modules/@radix-ui/react-dialog/node_modules/@radix-ui/react-context/dist/index.mjs
function tz(e, t) {
	let n = a.createContext(t), i = (e) => {
		let { children: t, ...i } = e, o = a.useMemo(() => i, Object.values(i));
		return /* @__PURE__ */ r(n.Provider, {
			value: o,
			children: t
		});
	};
	i.displayName = e + "Provider";
	function o(r) {
		let i = a.useContext(n);
		if (i) return i;
		if (t !== void 0) return t;
		throw Error(`\`${r}\` must be used within \`${e}\``);
	}
	return [i, o];
}
function nz(e, t = []) {
	let n = [];
	function i(t, i) {
		let o = a.createContext(i), s = n.length;
		n = [...n, i];
		let c = (t) => {
			let { scope: n, children: i, ...c } = t, l = n?.[e]?.[s] || o, u = a.useMemo(() => c, Object.values(c));
			return /* @__PURE__ */ r(l.Provider, {
				value: u,
				children: i
			});
		};
		c.displayName = t + "Provider";
		function l(n, r) {
			let c = r?.[e]?.[s] || o, l = a.useContext(c);
			if (l) return l;
			if (i !== void 0) return i;
			throw Error(`\`${n}\` must be used within \`${t}\``);
		}
		return [c, l];
	}
	let o = () => {
		let t = n.map((e) => a.createContext(e));
		return function(n) {
			let r = n?.[e] || t;
			return a.useMemo(() => ({ [`__scope${e}`]: {
				...n,
				[e]: r
			} }), [n, r]);
		};
	};
	return o.scopeName = e, [i, rz(o, ...t)];
}
function rz(...e) {
	let t = e[0];
	if (e.length === 1) return t;
	let n = () => {
		let n = e.map((e) => ({
			useScope: e(),
			scopeName: e.scopeName
		}));
		return function(e) {
			let r = n.reduce((t, { useScope: n, scopeName: r }) => {
				let i = n(e)[`__scope${r}`];
				return {
					...t,
					...i
				};
			}, {});
			return a.useMemo(() => ({ [`__scope${t.scopeName}`]: r }), [r]);
		};
	};
	return n.scopeName = t.scopeName, n;
}
//#endregion
//#region ../../node_modules/@radix-ui/react-id/dist/index.mjs
var iz = a.useId || (() => void 0), az = 0;
function oz(e) {
	let [t, n] = a.useState(iz());
	return At(() => {
		e || n((e) => e ?? String(az++));
	}, [e]), e || (t ? `radix-${t}` : "");
}
//#endregion
//#region ../../node_modules/@radix-ui/react-use-controllable-state/dist/index.mjs
var sz = a.useInsertionEffect || At;
function cz({ prop: e, defaultProp: t, onChange: n = () => {}, caller: r }) {
	let [i, o, s] = lz({
		defaultProp: t,
		onChange: n
	}), c = e !== void 0, l = c ? e : i;
	{
		let t = a.useRef(e !== void 0);
		a.useEffect(() => {
			let e = t.current;
			e !== c && console.warn(`${r} is changing from ${e ? "controlled" : "uncontrolled"} to ${c ? "controlled" : "uncontrolled"}. Components should not switch from controlled to uncontrolled (or vice versa). Decide between using a controlled or uncontrolled value for the lifetime of the component.`), t.current = c;
		}, [c, r]);
	}
	return [l, a.useCallback((t) => {
		if (c) {
			let n = uz(t) ? t(e) : t;
			n !== e && s.current?.(n);
		} else o(t);
	}, [
		c,
		e,
		o,
		s
	])];
}
function lz({ defaultProp: e, onChange: t }) {
	let [n, r] = a.useState(e), i = a.useRef(n), o = a.useRef(t);
	return sz(() => {
		o.current = t;
	}, [t]), a.useEffect(() => {
		i.current !== n && (o.current?.(n), i.current = n);
	}, [n, i]), [
		n,
		r,
		o
	];
}
function uz(e) {
	return typeof e == "function";
}
//#endregion
//#region ../../node_modules/@radix-ui/react-dismissable-layer/node_modules/@radix-ui/react-slot/dist/index.mjs
/* @__NO_SIDE_EFFECTS__ */
function dz(e) {
	let t = /* @__PURE__ */ fz(e), n = a.forwardRef((e, n) => {
		let { children: i, ...o } = e, s = a.Children.toArray(i), c = s.find(mz);
		if (c) {
			let e = c.props.children, i = s.map((t) => t === c ? a.Children.count(e) > 1 ? a.Children.only(null) : a.isValidElement(e) ? e.props.children : null : t);
			return /* @__PURE__ */ r(t, {
				...o,
				ref: n,
				children: a.isValidElement(e) ? a.cloneElement(e, void 0, i) : null
			});
		}
		return /* @__PURE__ */ r(t, {
			...o,
			ref: n,
			children: i
		});
	});
	return n.displayName = `${e}.Slot`, n;
}
/* @__NO_SIDE_EFFECTS__ */
function fz(e) {
	let t = a.forwardRef((e, t) => {
		let { children: n, ...r } = e;
		if (a.isValidElement(n)) {
			let e = gz(n), i = hz(r, n.props);
			return n.type !== a.Fragment && (i.ref = t ? Mt(t, e) : e), a.cloneElement(n, i);
		}
		return a.Children.count(n) > 1 ? a.Children.only(null) : null;
	});
	return t.displayName = `${e}.SlotClone`, t;
}
var pz = Symbol("radix.slottable");
function mz(e) {
	return a.isValidElement(e) && typeof e.type == "function" && "__radixId" in e.type && e.type.__radixId === pz;
}
function hz(e, t) {
	let n = { ...t };
	for (let r in t) {
		let i = e[r], a = t[r];
		/^on[A-Z]/.test(r) ? i && a ? n[r] = (...e) => {
			let t = a(...e);
			return i(...e), t;
		} : i && (n[r] = i) : r === "style" ? n[r] = {
			...i,
			...a
		} : r === "className" && (n[r] = [i, a].filter(Boolean).join(" "));
	}
	return {
		...e,
		...n
	};
}
function gz(e) {
	let t = Object.getOwnPropertyDescriptor(e.props, "ref")?.get, n = t && "isReactWarning" in t && t.isReactWarning;
	return n ? e.ref : (t = Object.getOwnPropertyDescriptor(e, "ref")?.get, n = t && "isReactWarning" in t && t.isReactWarning, n ? e.props.ref : e.props.ref || e.ref);
}
//#endregion
//#region ../../node_modules/@radix-ui/react-dismissable-layer/node_modules/@radix-ui/react-primitive/dist/index.mjs
var _z = [
	"a",
	"button",
	"div",
	"form",
	"h2",
	"h3",
	"img",
	"input",
	"label",
	"li",
	"nav",
	"ol",
	"p",
	"select",
	"span",
	"svg",
	"ul"
].reduce((e, t) => {
	let n = /* @__PURE__ */ dz(`Primitive.${t}`), i = a.forwardRef((e, i) => {
		let { asChild: a, ...o } = e, s = a ? n : t;
		return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ r(s, {
			...o,
			ref: i
		});
	});
	return i.displayName = `Primitive.${t}`, {
		...e,
		[t]: i
	};
}, {});
function vz(e, t) {
	e && w.flushSync(() => e.dispatchEvent(t));
}
//#endregion
//#region ../../node_modules/@radix-ui/react-use-escape-keydown/dist/index.mjs
function yz(e, t = globalThis?.document) {
	let n = kt(e);
	a.useEffect(() => {
		let e = (e) => {
			e.key === "Escape" && n(e);
		};
		return t.addEventListener("keydown", e, { capture: !0 }), () => t.removeEventListener("keydown", e, { capture: !0 });
	}, [n, t]);
}
//#endregion
//#region ../../node_modules/@radix-ui/react-dismissable-layer/dist/index.mjs
var bz = "DismissableLayer", xz = "dismissableLayer.update", Sz = "dismissableLayer.pointerDownOutside", Cz = "dismissableLayer.focusOutside", wz, Tz = a.createContext({
	layers: /* @__PURE__ */ new Set(),
	layersWithOutsidePointerEventsDisabled: /* @__PURE__ */ new Set(),
	branches: /* @__PURE__ */ new Set()
}), Ez = a.forwardRef((e, t) => {
	let { disableOutsidePointerEvents: n = !1, onEscapeKeyDown: i, onPointerDownOutside: o, onFocusOutside: s, onInteractOutside: c, onDismiss: l, ...u } = e, d = a.useContext(Tz), [f, p] = a.useState(null), m = f?.ownerDocument ?? globalThis?.document, [, h] = a.useState({}), g = Nt(t, (e) => p(e)), _ = Array.from(d.layers), [v] = [...d.layersWithOutsidePointerEventsDisabled].slice(-1), y = _.indexOf(v), b = f ? _.indexOf(f) : -1, x = d.layersWithOutsidePointerEventsDisabled.size > 0, S = b >= y, C = kz((e) => {
		let t = e.target, n = [...d.branches].some((e) => e.contains(t));
		!S || n || (o?.(e), c?.(e), e.defaultPrevented || l?.());
	}, m), w = Az((e) => {
		let t = e.target;
		[...d.branches].some((e) => e.contains(t)) || (s?.(e), c?.(e), e.defaultPrevented || l?.());
	}, m);
	return yz((e) => {
		b === d.layers.size - 1 && (i?.(e), !e.defaultPrevented && l && (e.preventDefault(), l()));
	}, m), a.useEffect(() => {
		if (f) return n && (d.layersWithOutsidePointerEventsDisabled.size === 0 && (wz = m.body.style.pointerEvents, m.body.style.pointerEvents = "none"), d.layersWithOutsidePointerEventsDisabled.add(f)), d.layers.add(f), jz(), () => {
			n && d.layersWithOutsidePointerEventsDisabled.size === 1 && (m.body.style.pointerEvents = wz);
		};
	}, [
		f,
		m,
		n,
		d
	]), a.useEffect(() => () => {
		f && (d.layers.delete(f), d.layersWithOutsidePointerEventsDisabled.delete(f), jz());
	}, [f, d]), a.useEffect(() => {
		let e = () => h({});
		return document.addEventListener(xz, e), () => document.removeEventListener(xz, e);
	}, []), /* @__PURE__ */ r(_z.div, {
		...u,
		ref: g,
		style: {
			pointerEvents: x ? S ? "auto" : "none" : void 0,
			...e.style
		},
		onFocusCapture: ez(e.onFocusCapture, w.onFocusCapture),
		onBlurCapture: ez(e.onBlurCapture, w.onBlurCapture),
		onPointerDownCapture: ez(e.onPointerDownCapture, C.onPointerDownCapture)
	});
});
Ez.displayName = bz;
var Dz = "DismissableLayerBranch", Oz = a.forwardRef((e, t) => {
	let n = a.useContext(Tz), i = a.useRef(null), o = Nt(t, i);
	return a.useEffect(() => {
		let e = i.current;
		if (e) return n.branches.add(e), () => {
			n.branches.delete(e);
		};
	}, [n.branches]), /* @__PURE__ */ r(_z.div, {
		...e,
		ref: o
	});
});
Oz.displayName = Dz;
function kz(e, t = globalThis?.document) {
	let n = kt(e), r = a.useRef(!1), i = a.useRef(() => {});
	return a.useEffect(() => {
		let e = (e) => {
			if (e.target && !r.current) {
				let r = function() {
					Mz(Sz, n, a, { discrete: !0 });
				}, a = { originalEvent: e };
				e.pointerType === "touch" ? (t.removeEventListener("click", i.current), i.current = r, t.addEventListener("click", i.current, { once: !0 })) : r();
			} else t.removeEventListener("click", i.current);
			r.current = !1;
		}, a = window.setTimeout(() => {
			t.addEventListener("pointerdown", e);
		}, 0);
		return () => {
			window.clearTimeout(a), t.removeEventListener("pointerdown", e), t.removeEventListener("click", i.current);
		};
	}, [t, n]), { onPointerDownCapture: () => r.current = !0 };
}
function Az(e, t = globalThis?.document) {
	let n = kt(e), r = a.useRef(!1);
	return a.useEffect(() => {
		let e = (e) => {
			e.target && !r.current && Mz(Cz, n, { originalEvent: e }, { discrete: !1 });
		};
		return t.addEventListener("focusin", e), () => t.removeEventListener("focusin", e);
	}, [t, n]), {
		onFocusCapture: () => r.current = !0,
		onBlurCapture: () => r.current = !1
	};
}
function jz() {
	let e = new CustomEvent(xz);
	document.dispatchEvent(e);
}
function Mz(e, t, n, { discrete: r }) {
	let i = n.originalEvent.target, a = new CustomEvent(e, {
		bubbles: !1,
		cancelable: !0,
		detail: n
	});
	t && i.addEventListener(e, t, { once: !0 }), r ? vz(i, a) : i.dispatchEvent(a);
}
//#endregion
//#region ../../node_modules/@radix-ui/react-focus-scope/node_modules/@radix-ui/react-slot/dist/index.mjs
/* @__NO_SIDE_EFFECTS__ */
function Nz(e) {
	let t = /* @__PURE__ */ Pz(e), n = a.forwardRef((e, n) => {
		let { children: i, ...o } = e, s = a.Children.toArray(i), c = s.find(Iz);
		if (c) {
			let e = c.props.children, i = s.map((t) => t === c ? a.Children.count(e) > 1 ? a.Children.only(null) : a.isValidElement(e) ? e.props.children : null : t);
			return /* @__PURE__ */ r(t, {
				...o,
				ref: n,
				children: a.isValidElement(e) ? a.cloneElement(e, void 0, i) : null
			});
		}
		return /* @__PURE__ */ r(t, {
			...o,
			ref: n,
			children: i
		});
	});
	return n.displayName = `${e}.Slot`, n;
}
/* @__NO_SIDE_EFFECTS__ */
function Pz(e) {
	let t = a.forwardRef((e, t) => {
		let { children: n, ...r } = e;
		if (a.isValidElement(n)) {
			let e = Rz(n), i = Lz(r, n.props);
			return n.type !== a.Fragment && (i.ref = t ? Mt(t, e) : e), a.cloneElement(n, i);
		}
		return a.Children.count(n) > 1 ? a.Children.only(null) : null;
	});
	return t.displayName = `${e}.SlotClone`, t;
}
var Fz = Symbol("radix.slottable");
function Iz(e) {
	return a.isValidElement(e) && typeof e.type == "function" && "__radixId" in e.type && e.type.__radixId === Fz;
}
function Lz(e, t) {
	let n = { ...t };
	for (let r in t) {
		let i = e[r], a = t[r];
		/^on[A-Z]/.test(r) ? i && a ? n[r] = (...e) => {
			let t = a(...e);
			return i(...e), t;
		} : i && (n[r] = i) : r === "style" ? n[r] = {
			...i,
			...a
		} : r === "className" && (n[r] = [i, a].filter(Boolean).join(" "));
	}
	return {
		...e,
		...n
	};
}
function Rz(e) {
	let t = Object.getOwnPropertyDescriptor(e.props, "ref")?.get, n = t && "isReactWarning" in t && t.isReactWarning;
	return n ? e.ref : (t = Object.getOwnPropertyDescriptor(e, "ref")?.get, n = t && "isReactWarning" in t && t.isReactWarning, n ? e.props.ref : e.props.ref || e.ref);
}
//#endregion
//#region ../../node_modules/@radix-ui/react-focus-scope/node_modules/@radix-ui/react-primitive/dist/index.mjs
var zz = [
	"a",
	"button",
	"div",
	"form",
	"h2",
	"h3",
	"img",
	"input",
	"label",
	"li",
	"nav",
	"ol",
	"p",
	"select",
	"span",
	"svg",
	"ul"
].reduce((e, t) => {
	let n = /* @__PURE__ */ Nz(`Primitive.${t}`), i = a.forwardRef((e, i) => {
		let { asChild: a, ...o } = e, s = a ? n : t;
		return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ r(s, {
			...o,
			ref: i
		});
	});
	return i.displayName = `Primitive.${t}`, {
		...e,
		[t]: i
	};
}, {}), Bz = "focusScope.autoFocusOnMount", Vz = "focusScope.autoFocusOnUnmount", Hz = {
	bubbles: !1,
	cancelable: !0
}, Uz = "FocusScope", Wz = a.forwardRef((e, t) => {
	let { loop: n = !1, trapped: i = !1, onMountAutoFocus: o, onUnmountAutoFocus: s, ...c } = e, [l, u] = a.useState(null), d = kt(o), f = kt(s), p = a.useRef(null), m = Nt(t, (e) => u(e)), h = a.useRef({
		paused: !1,
		pause() {
			this.paused = !0;
		},
		resume() {
			this.paused = !1;
		}
	}).current;
	a.useEffect(() => {
		if (i) {
			let e = function(e) {
				if (h.paused || !l) return;
				let t = e.target;
				l.contains(t) ? p.current = t : Zz(p.current, { select: !0 });
			}, t = function(e) {
				if (h.paused || !l) return;
				let t = e.relatedTarget;
				t !== null && (l.contains(t) || Zz(p.current, { select: !0 }));
			}, n = function(e) {
				if (document.activeElement === document.body) for (let t of e) t.removedNodes.length > 0 && Zz(l);
			};
			document.addEventListener("focusin", e), document.addEventListener("focusout", t);
			let r = new MutationObserver(n);
			return l && r.observe(l, {
				childList: !0,
				subtree: !0
			}), () => {
				document.removeEventListener("focusin", e), document.removeEventListener("focusout", t), r.disconnect();
			};
		}
	}, [
		i,
		l,
		h.paused
	]), a.useEffect(() => {
		if (l) {
			Qz.add(h);
			let e = document.activeElement;
			if (!l.contains(e)) {
				let t = new CustomEvent(Bz, Hz);
				l.addEventListener(Bz, d), l.dispatchEvent(t), t.defaultPrevented || (Gz(tB(qz(l)), { select: !0 }), document.activeElement === e && Zz(l));
			}
			return () => {
				l.removeEventListener(Bz, d), setTimeout(() => {
					let t = new CustomEvent(Vz, Hz);
					l.addEventListener(Vz, f), l.dispatchEvent(t), t.defaultPrevented || Zz(e ?? document.body, { select: !0 }), l.removeEventListener(Vz, f), Qz.remove(h);
				}, 0);
			};
		}
	}, [
		l,
		d,
		f,
		h
	]);
	let g = a.useCallback((e) => {
		if (!n && !i || h.paused) return;
		let t = e.key === "Tab" && !e.altKey && !e.ctrlKey && !e.metaKey, r = document.activeElement;
		if (t && r) {
			let t = e.currentTarget, [i, a] = Kz(t);
			i && a ? !e.shiftKey && r === a ? (e.preventDefault(), n && Zz(i, { select: !0 })) : e.shiftKey && r === i && (e.preventDefault(), n && Zz(a, { select: !0 })) : r === t && e.preventDefault();
		}
	}, [
		n,
		i,
		h.paused
	]);
	return /* @__PURE__ */ r(zz.div, {
		tabIndex: -1,
		...c,
		ref: m,
		onKeyDown: g
	});
});
Wz.displayName = Uz;
function Gz(e, { select: t = !1 } = {}) {
	let n = document.activeElement;
	for (let r of e) if (Zz(r, { select: t }), document.activeElement !== n) return;
}
function Kz(e) {
	let t = qz(e);
	return [Jz(t, e), Jz(t.reverse(), e)];
}
function qz(e) {
	let t = [], n = document.createTreeWalker(e, NodeFilter.SHOW_ELEMENT, { acceptNode: (e) => {
		let t = e.tagName === "INPUT" && e.type === "hidden";
		return e.disabled || e.hidden || t ? NodeFilter.FILTER_SKIP : e.tabIndex >= 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
	} });
	for (; n.nextNode();) t.push(n.currentNode);
	return t;
}
function Jz(e, t) {
	for (let n of e) if (!Yz(n, { upTo: t })) return n;
}
function Yz(e, { upTo: t }) {
	if (getComputedStyle(e).visibility === "hidden") return !0;
	for (; e;) {
		if (t !== void 0 && e === t) return !1;
		if (getComputedStyle(e).display === "none") return !0;
		e = e.parentElement;
	}
	return !1;
}
function Xz(e) {
	return e instanceof HTMLInputElement && "select" in e;
}
function Zz(e, { select: t = !1 } = {}) {
	if (e && e.focus) {
		let n = document.activeElement;
		e.focus({ preventScroll: !0 }), e !== n && Xz(e) && t && e.select();
	}
}
var Qz = $z();
function $z() {
	let e = [];
	return {
		add(t) {
			let n = e[0];
			t !== n && n?.pause(), e = eB(e, t), e.unshift(t);
		},
		remove(t) {
			e = eB(e, t), e[0]?.resume();
		}
	};
}
function eB(e, t) {
	let n = [...e], r = n.indexOf(t);
	return r !== -1 && n.splice(r, 1), n;
}
function tB(e) {
	return e.filter((e) => e.tagName !== "A");
}
//#endregion
//#region ../../node_modules/@radix-ui/react-portal/node_modules/@radix-ui/react-slot/dist/index.mjs
/* @__NO_SIDE_EFFECTS__ */
function nB(e) {
	let t = /* @__PURE__ */ rB(e), n = a.forwardRef((e, n) => {
		let { children: i, ...o } = e, s = a.Children.toArray(i), c = s.find(aB);
		if (c) {
			let e = c.props.children, i = s.map((t) => t === c ? a.Children.count(e) > 1 ? a.Children.only(null) : a.isValidElement(e) ? e.props.children : null : t);
			return /* @__PURE__ */ r(t, {
				...o,
				ref: n,
				children: a.isValidElement(e) ? a.cloneElement(e, void 0, i) : null
			});
		}
		return /* @__PURE__ */ r(t, {
			...o,
			ref: n,
			children: i
		});
	});
	return n.displayName = `${e}.Slot`, n;
}
/* @__NO_SIDE_EFFECTS__ */
function rB(e) {
	let t = a.forwardRef((e, t) => {
		let { children: n, ...r } = e;
		if (a.isValidElement(n)) {
			let e = sB(n), i = oB(r, n.props);
			return n.type !== a.Fragment && (i.ref = t ? Mt(t, e) : e), a.cloneElement(n, i);
		}
		return a.Children.count(n) > 1 ? a.Children.only(null) : null;
	});
	return t.displayName = `${e}.SlotClone`, t;
}
var iB = Symbol("radix.slottable");
function aB(e) {
	return a.isValidElement(e) && typeof e.type == "function" && "__radixId" in e.type && e.type.__radixId === iB;
}
function oB(e, t) {
	let n = { ...t };
	for (let r in t) {
		let i = e[r], a = t[r];
		/^on[A-Z]/.test(r) ? i && a ? n[r] = (...e) => {
			let t = a(...e);
			return i(...e), t;
		} : i && (n[r] = i) : r === "style" ? n[r] = {
			...i,
			...a
		} : r === "className" && (n[r] = [i, a].filter(Boolean).join(" "));
	}
	return {
		...e,
		...n
	};
}
function sB(e) {
	let t = Object.getOwnPropertyDescriptor(e.props, "ref")?.get, n = t && "isReactWarning" in t && t.isReactWarning;
	return n ? e.ref : (t = Object.getOwnPropertyDescriptor(e, "ref")?.get, n = t && "isReactWarning" in t && t.isReactWarning, n ? e.props.ref : e.props.ref || e.ref);
}
//#endregion
//#region ../../node_modules/@radix-ui/react-portal/node_modules/@radix-ui/react-primitive/dist/index.mjs
var cB = [
	"a",
	"button",
	"div",
	"form",
	"h2",
	"h3",
	"img",
	"input",
	"label",
	"li",
	"nav",
	"ol",
	"p",
	"select",
	"span",
	"svg",
	"ul"
].reduce((e, t) => {
	let n = /* @__PURE__ */ nB(`Primitive.${t}`), i = a.forwardRef((e, i) => {
		let { asChild: a, ...o } = e, s = a ? n : t;
		return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ r(s, {
			...o,
			ref: i
		});
	});
	return i.displayName = `Primitive.${t}`, {
		...e,
		[t]: i
	};
}, {}), lB = "Portal", uB = a.forwardRef((e, t) => {
	let { container: n, ...i } = e, [o, s] = a.useState(!1);
	At(() => s(!0), []);
	let c = n || o && globalThis?.document?.body;
	return c ? T.createPortal(/* @__PURE__ */ r(cB.div, {
		...i,
		ref: t
	}), c) : null;
});
uB.displayName = lB;
//#endregion
//#region ../../node_modules/@radix-ui/react-presence/dist/index.mjs
function dB(e, t) {
	return a.useReducer((e, n) => t[e][n] ?? e, e);
}
var fB = (e) => {
	let { present: t, children: n } = e, r = pB(t), i = typeof n == "function" ? n({ present: r.isPresent }) : a.Children.only(n), o = Nt(r.ref, hB(i));
	return typeof n == "function" || r.isPresent ? a.cloneElement(i, { ref: o }) : null;
};
fB.displayName = "Presence";
function pB(e) {
	let [t, n] = a.useState(), r = a.useRef(null), i = a.useRef(e), o = a.useRef("none"), [s, c] = dB(e ? "mounted" : "unmounted", {
		mounted: {
			UNMOUNT: "unmounted",
			ANIMATION_OUT: "unmountSuspended"
		},
		unmountSuspended: {
			MOUNT: "mounted",
			ANIMATION_END: "unmounted"
		},
		unmounted: { MOUNT: "mounted" }
	});
	return a.useEffect(() => {
		let e = mB(r.current);
		o.current = s === "mounted" ? e : "none";
	}, [s]), At(() => {
		let t = r.current, n = i.current;
		if (n !== e) {
			let r = o.current, a = mB(t);
			e ? c("MOUNT") : a === "none" || t?.display === "none" ? c("UNMOUNT") : c(n && r !== a ? "ANIMATION_OUT" : "UNMOUNT"), i.current = e;
		}
	}, [e, c]), At(() => {
		if (t) {
			let e, n = t.ownerDocument.defaultView ?? window, a = (a) => {
				let o = mB(r.current).includes(CSS.escape(a.animationName));
				if (a.target === t && o && (c("ANIMATION_END"), !i.current)) {
					let r = t.style.animationFillMode;
					t.style.animationFillMode = "forwards", e = n.setTimeout(() => {
						t.style.animationFillMode === "forwards" && (t.style.animationFillMode = r);
					});
				}
			}, s = (e) => {
				e.target === t && (o.current = mB(r.current));
			};
			return t.addEventListener("animationstart", s), t.addEventListener("animationcancel", a), t.addEventListener("animationend", a), () => {
				n.clearTimeout(e), t.removeEventListener("animationstart", s), t.removeEventListener("animationcancel", a), t.removeEventListener("animationend", a);
			};
		} else c("ANIMATION_END");
	}, [t, c]), {
		isPresent: ["mounted", "unmountSuspended"].includes(s),
		ref: a.useCallback((e) => {
			r.current = e ? getComputedStyle(e) : null, n(e);
		}, [])
	};
}
function mB(e) {
	return e?.animationName || "none";
}
function hB(e) {
	let t = Object.getOwnPropertyDescriptor(e.props, "ref")?.get, n = t && "isReactWarning" in t && t.isReactWarning;
	return n ? e.ref : (t = Object.getOwnPropertyDescriptor(e, "ref")?.get, n = t && "isReactWarning" in t && t.isReactWarning, n ? e.props.ref : e.props.ref || e.ref);
}
//#endregion
//#region ../../node_modules/@radix-ui/react-dialog/node_modules/@radix-ui/react-slot/dist/index.mjs
/* @__NO_SIDE_EFFECTS__ */
function gB(e) {
	let t = /* @__PURE__ */ _B(e), n = a.forwardRef((e, n) => {
		let { children: i, ...o } = e, s = a.Children.toArray(i), c = s.find(yB);
		if (c) {
			let e = c.props.children, i = s.map((t) => t === c ? a.Children.count(e) > 1 ? a.Children.only(null) : a.isValidElement(e) ? e.props.children : null : t);
			return /* @__PURE__ */ r(t, {
				...o,
				ref: n,
				children: a.isValidElement(e) ? a.cloneElement(e, void 0, i) : null
			});
		}
		return /* @__PURE__ */ r(t, {
			...o,
			ref: n,
			children: i
		});
	});
	return n.displayName = `${e}.Slot`, n;
}
/* @__NO_SIDE_EFFECTS__ */
function _B(e) {
	let t = a.forwardRef((e, t) => {
		let { children: n, ...r } = e;
		if (a.isValidElement(n)) {
			let e = xB(n), i = bB(r, n.props);
			return n.type !== a.Fragment && (i.ref = t ? Mt(t, e) : e), a.cloneElement(n, i);
		}
		return a.Children.count(n) > 1 ? a.Children.only(null) : null;
	});
	return t.displayName = `${e}.SlotClone`, t;
}
var vB = Symbol("radix.slottable");
function yB(e) {
	return a.isValidElement(e) && typeof e.type == "function" && "__radixId" in e.type && e.type.__radixId === vB;
}
function bB(e, t) {
	let n = { ...t };
	for (let r in t) {
		let i = e[r], a = t[r];
		/^on[A-Z]/.test(r) ? i && a ? n[r] = (...e) => {
			let t = a(...e);
			return i(...e), t;
		} : i && (n[r] = i) : r === "style" ? n[r] = {
			...i,
			...a
		} : r === "className" && (n[r] = [i, a].filter(Boolean).join(" "));
	}
	return {
		...e,
		...n
	};
}
function xB(e) {
	let t = Object.getOwnPropertyDescriptor(e.props, "ref")?.get, n = t && "isReactWarning" in t && t.isReactWarning;
	return n ? e.ref : (t = Object.getOwnPropertyDescriptor(e, "ref")?.get, n = t && "isReactWarning" in t && t.isReactWarning, n ? e.props.ref : e.props.ref || e.ref);
}
//#endregion
//#region ../../node_modules/@radix-ui/react-dialog/node_modules/@radix-ui/react-primitive/dist/index.mjs
var SB = [
	"a",
	"button",
	"div",
	"form",
	"h2",
	"h3",
	"img",
	"input",
	"label",
	"li",
	"nav",
	"ol",
	"p",
	"select",
	"span",
	"svg",
	"ul"
].reduce((e, t) => {
	let n = /* @__PURE__ */ gB(`Primitive.${t}`), i = a.forwardRef((e, i) => {
		let { asChild: a, ...o } = e, s = a ? n : t;
		return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ r(s, {
			...o,
			ref: i
		});
	});
	return i.displayName = `Primitive.${t}`, {
		...e,
		[t]: i
	};
}, {}), CB = 0;
function wB() {
	a.useEffect(() => {
		let e = document.querySelectorAll("[data-radix-focus-guard]");
		return document.body.insertAdjacentElement("afterbegin", e[0] ?? TB()), document.body.insertAdjacentElement("beforeend", e[1] ?? TB()), CB++, () => {
			CB === 1 && document.querySelectorAll("[data-radix-focus-guard]").forEach((e) => e.remove()), CB--;
		};
	}, []);
}
function TB() {
	let e = document.createElement("span");
	return e.setAttribute("data-radix-focus-guard", ""), e.tabIndex = 0, e.style.outline = "none", e.style.opacity = "0", e.style.position = "fixed", e.style.pointerEvents = "none", e;
}
//#endregion
//#region ../../node_modules/tslib/tslib.es6.mjs
var EB = function() {
	return EB = Object.assign || function(e) {
		for (var t, n = 1, r = arguments.length; n < r; n++) for (var i in t = arguments[n], t) Object.prototype.hasOwnProperty.call(t, i) && (e[i] = t[i]);
		return e;
	}, EB.apply(this, arguments);
};
function DB(e, t) {
	var n = {};
	for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
	if (e != null && typeof Object.getOwnPropertySymbols == "function") for (var i = 0, r = Object.getOwnPropertySymbols(e); i < r.length; i++) t.indexOf(r[i]) < 0 && Object.prototype.propertyIsEnumerable.call(e, r[i]) && (n[r[i]] = e[r[i]]);
	return n;
}
function OB(e, t, n) {
	if (n || arguments.length === 2) for (var r = 0, i = t.length, a; r < i; r++) (a || !(r in t)) && (a ||= Array.prototype.slice.call(t, 0, r), a[r] = t[r]);
	return e.concat(a || Array.prototype.slice.call(t));
}
//#endregion
//#region ../../node_modules/react-remove-scroll-bar/dist/es2015/constants.js
var kB = "right-scroll-bar-position", AB = "width-before-scroll-bar", jB = "with-scroll-bars-hidden", MB = "--removed-body-scroll-bar-size";
//#endregion
//#region ../../node_modules/use-callback-ref/dist/es2015/assignRef.js
function NB(e, t) {
	return typeof e == "function" ? e(t) : e && (e.current = t), e;
}
//#endregion
//#region ../../node_modules/use-callback-ref/dist/es2015/useRef.js
function PB(e, t) {
	var n = C(function() {
		return {
			value: e,
			callback: t,
			facade: {
				get current() {
					return n.value;
				},
				set current(e) {
					var t = n.value;
					t !== e && (n.value = e, n.callback(e, t));
				}
			}
		};
	})[0];
	return n.callback = t, n.facade;
}
//#endregion
//#region ../../node_modules/use-callback-ref/dist/es2015/useMergeRef.js
var FB = typeof window < "u" ? a.useLayoutEffect : a.useEffect, IB = /* @__PURE__ */ new WeakMap();
function LB(e, t) {
	var n = PB(t || null, function(t) {
		return e.forEach(function(e) {
			return NB(e, t);
		});
	});
	return FB(function() {
		var t = IB.get(n);
		if (t) {
			var r = new Set(t), i = new Set(e), a = n.current;
			r.forEach(function(e) {
				i.has(e) || NB(e, null);
			}), i.forEach(function(e) {
				r.has(e) || NB(e, a);
			});
		}
		IB.set(n, e);
	}, [e]), n;
}
//#endregion
//#region ../../node_modules/use-sidecar/dist/es2015/medium.js
function RB(e) {
	return e;
}
function zB(e, t) {
	t === void 0 && (t = RB);
	var n = [], r = !1;
	return {
		read: function() {
			if (r) throw Error("Sidecar: could not `read` from an `assigned` medium. `read` could be used only with `useMedium`.");
			return n.length ? n[n.length - 1] : e;
		},
		useMedium: function(e) {
			var i = t(e, r);
			return n.push(i), function() {
				n = n.filter(function(e) {
					return e !== i;
				});
			};
		},
		assignSyncMedium: function(e) {
			for (r = !0; n.length;) {
				var t = n;
				n = [], t.forEach(e);
			}
			n = {
				push: function(t) {
					return e(t);
				},
				filter: function() {
					return n;
				}
			};
		},
		assignMedium: function(e) {
			r = !0;
			var t = [];
			if (n.length) {
				var i = n;
				n = [], i.forEach(e), t = n;
			}
			var a = function() {
				var n = t;
				t = [], n.forEach(e);
			}, o = function() {
				return Promise.resolve().then(a);
			};
			o(), n = {
				push: function(e) {
					t.push(e), o();
				},
				filter: function(e) {
					return t = t.filter(e), n;
				}
			};
		}
	};
}
function BB(e) {
	e === void 0 && (e = {});
	var t = zB(null);
	return t.options = EB({
		async: !0,
		ssr: !1
	}, e), t;
}
//#endregion
//#region ../../node_modules/use-sidecar/dist/es2015/exports.js
var VB = function(e) {
	var t = e.sideCar, n = DB(e, ["sideCar"]);
	if (!t) throw Error("Sidecar: please provide `sideCar` property to import the right car");
	var r = t.read();
	if (!r) throw Error("Sidecar medium not found");
	return a.createElement(r, EB({}, n));
};
VB.isSideCarExport = !0;
function HB(e, t) {
	return e.useMedium(t), VB;
}
//#endregion
//#region ../../node_modules/react-remove-scroll/dist/es2015/medium.js
var UB = BB(), WB = function() {}, GB = a.forwardRef(function(e, t) {
	var n = a.useRef(null), r = a.useState({
		onScrollCapture: WB,
		onWheelCapture: WB,
		onTouchMoveCapture: WB
	}), i = r[0], o = r[1], s = e.forwardProps, c = e.children, l = e.className, u = e.removeScrollBar, d = e.enabled, f = e.shards, p = e.sideCar, m = e.noRelative, h = e.noIsolation, g = e.inert, _ = e.allowPinchZoom, v = e.as, y = v === void 0 ? "div" : v, b = e.gapMode, x = DB(e, [
		"forwardProps",
		"children",
		"className",
		"removeScrollBar",
		"enabled",
		"shards",
		"sideCar",
		"noRelative",
		"noIsolation",
		"inert",
		"allowPinchZoom",
		"as",
		"gapMode"
	]), S = p, C = LB([n, t]), w = EB(EB({}, x), i);
	return a.createElement(a.Fragment, null, d && a.createElement(S, {
		sideCar: UB,
		removeScrollBar: u,
		shards: f,
		noRelative: m,
		noIsolation: h,
		inert: g,
		setCallbacks: o,
		allowPinchZoom: !!_,
		lockRef: n,
		gapMode: b
	}), s ? a.cloneElement(a.Children.only(c), EB(EB({}, w), { ref: C })) : a.createElement(y, EB({}, w, {
		className: l,
		ref: C
	}), c));
});
GB.defaultProps = {
	enabled: !0,
	removeScrollBar: !0,
	inert: !1
}, GB.classNames = {
	fullWidth: AB,
	zeroRight: kB
};
//#endregion
//#region ../../node_modules/get-nonce/dist/es2015/index.js
var KB, qB = function() {
	if (KB) return KB;
	if (typeof __webpack_nonce__ < "u") return __webpack_nonce__;
};
//#endregion
//#region ../../node_modules/react-style-singleton/dist/es2015/singleton.js
function JB() {
	if (!document) return null;
	var e = document.createElement("style");
	e.type = "text/css";
	var t = qB();
	return t && e.setAttribute("nonce", t), e;
}
function YB(e, t) {
	e.styleSheet ? e.styleSheet.cssText = t : e.appendChild(document.createTextNode(t));
}
function XB(e) {
	(document.head || document.getElementsByTagName("head")[0]).appendChild(e);
}
var ZB = function() {
	var e = 0, t = null;
	return {
		add: function(n) {
			e == 0 && (t = JB()) && (YB(t, n), XB(t)), e++;
		},
		remove: function() {
			e--, !e && t && (t.parentNode && t.parentNode.removeChild(t), t = null);
		}
	};
}, QB = function() {
	var e = ZB();
	return function(t, n) {
		a.useEffect(function() {
			return e.add(t), function() {
				e.remove();
			};
		}, [t && n]);
	};
}, $B = function() {
	var e = QB();
	return function(t) {
		var n = t.styles, r = t.dynamic;
		return e(n, r), null;
	};
}, eV = {
	left: 0,
	top: 0,
	right: 0,
	gap: 0
}, tV = function(e) {
	return parseInt(e || "", 10) || 0;
}, nV = function(e) {
	var t = window.getComputedStyle(document.body), n = t[e === "padding" ? "paddingLeft" : "marginLeft"], r = t[e === "padding" ? "paddingTop" : "marginTop"], i = t[e === "padding" ? "paddingRight" : "marginRight"];
	return [
		tV(n),
		tV(r),
		tV(i)
	];
}, rV = function(e) {
	if (e === void 0 && (e = "margin"), typeof window > "u") return eV;
	var t = nV(e), n = document.documentElement.clientWidth, r = window.innerWidth;
	return {
		left: t[0],
		top: t[1],
		right: t[2],
		gap: Math.max(0, r - n + t[2] - t[0])
	};
}, iV = $B(), aV = "data-scroll-locked", oV = function(e, t, n, r) {
	var i = e.left, a = e.top, o = e.right, s = e.gap;
	return n === void 0 && (n = "margin"), `
  .${jB} {
   overflow: hidden ${r};
   padding-right: ${s}px ${r};
  }
  body[${aV}] {
    overflow: hidden ${r};
    overscroll-behavior: contain;
    ${[
		t && `position: relative ${r};`,
		n === "margin" && `
    padding-left: ${i}px;
    padding-top: ${a}px;
    padding-right: ${o}px;
    margin-left:0;
    margin-top:0;
    margin-right: ${s}px ${r};
    `,
		n === "padding" && `padding-right: ${s}px ${r};`
	].filter(Boolean).join("")}
  }
  
  .${kB} {
    right: ${s}px ${r};
  }
  
  .${AB} {
    margin-right: ${s}px ${r};
  }
  
  .${kB} .${kB} {
    right: 0 ${r};
  }
  
  .${AB} .${AB} {
    margin-right: 0 ${r};
  }
  
  body[${aV}] {
    ${MB}: ${s}px;
  }
`;
}, sV = function() {
	var e = parseInt(document.body.getAttribute("data-scroll-locked") || "0", 10);
	return isFinite(e) ? e : 0;
}, cV = function() {
	a.useEffect(function() {
		return document.body.setAttribute(aV, (sV() + 1).toString()), function() {
			var e = sV() - 1;
			e <= 0 ? document.body.removeAttribute(aV) : document.body.setAttribute(aV, e.toString());
		};
	}, []);
}, lV = function(e) {
	var t = e.noRelative, n = e.noImportant, r = e.gapMode, i = r === void 0 ? "margin" : r;
	cV();
	var o = a.useMemo(function() {
		return rV(i);
	}, [i]);
	return a.createElement(iV, { styles: oV(o, !t, i, n ? "" : "!important") });
}, uV = !1;
if (typeof window < "u") try {
	var dV = Object.defineProperty({}, "passive", { get: function() {
		return uV = !0, !0;
	} });
	window.addEventListener("test", dV, dV), window.removeEventListener("test", dV, dV);
} catch {
	uV = !1;
}
var fV = uV ? { passive: !1 } : !1, pV = function(e) {
	return e.tagName === "TEXTAREA";
}, mV = function(e, t) {
	if (!(e instanceof Element)) return !1;
	var n = window.getComputedStyle(e);
	return n[t] !== "hidden" && !(n.overflowY === n.overflowX && !pV(e) && n[t] === "visible");
}, hV = function(e) {
	return mV(e, "overflowY");
}, gV = function(e) {
	return mV(e, "overflowX");
}, _V = function(e, t) {
	var n = t.ownerDocument, r = t;
	do {
		if (typeof ShadowRoot < "u" && r instanceof ShadowRoot && (r = r.host), bV(e, r)) {
			var i = xV(e, r);
			if (i[1] > i[2]) return !0;
		}
		r = r.parentNode;
	} while (r && r !== n.body);
	return !1;
}, vV = function(e) {
	return [
		e.scrollTop,
		e.scrollHeight,
		e.clientHeight
	];
}, yV = function(e) {
	return [
		e.scrollLeft,
		e.scrollWidth,
		e.clientWidth
	];
}, bV = function(e, t) {
	return e === "v" ? hV(t) : gV(t);
}, xV = function(e, t) {
	return e === "v" ? vV(t) : yV(t);
}, SV = function(e, t) {
	return e === "h" && t === "rtl" ? -1 : 1;
}, CV = function(e, t, n, r, i) {
	var a = SV(e, window.getComputedStyle(t).direction), o = a * r, s = n.target, c = t.contains(s), l = !1, u = o > 0, d = 0, f = 0;
	do {
		if (!s) break;
		var p = xV(e, s), m = p[0], h = p[1] - p[2] - a * m;
		(m || h) && bV(e, s) && (d += h, f += m);
		var g = s.parentNode;
		s = g && g.nodeType === Node.DOCUMENT_FRAGMENT_NODE ? g.host : g;
	} while (!c && s !== document.body || c && (t.contains(s) || t === s));
	return (u && (i && Math.abs(d) < 1 || !i && o > d) || !u && (i && Math.abs(f) < 1 || !i && -o > f)) && (l = !0), l;
}, wV = function(e) {
	return "changedTouches" in e ? [e.changedTouches[0].clientX, e.changedTouches[0].clientY] : [0, 0];
}, TV = function(e) {
	return [e.deltaX, e.deltaY];
}, EV = function(e) {
	return e && "current" in e ? e.current : e;
}, DV = function(e, t) {
	return e[0] === t[0] && e[1] === t[1];
}, OV = function(e) {
	return `
  .block-interactivity-${e} {pointer-events: none;}
  .allow-interactivity-${e} {pointer-events: all;}
`;
}, kV = 0, AV = [];
function jV(e) {
	var t = a.useRef([]), n = a.useRef([0, 0]), r = a.useRef(), i = a.useState(kV++)[0], o = a.useState($B)[0], s = a.useRef(e);
	a.useEffect(function() {
		s.current = e;
	}, [e]), a.useEffect(function() {
		if (e.inert) {
			document.body.classList.add(`block-interactivity-${i}`);
			var t = OB([e.lockRef.current], (e.shards || []).map(EV), !0).filter(Boolean);
			return t.forEach(function(e) {
				return e.classList.add(`allow-interactivity-${i}`);
			}), function() {
				document.body.classList.remove(`block-interactivity-${i}`), t.forEach(function(e) {
					return e.classList.remove(`allow-interactivity-${i}`);
				});
			};
		}
	}, [
		e.inert,
		e.lockRef.current,
		e.shards
	]);
	var c = a.useCallback(function(e, t) {
		if ("touches" in e && e.touches.length === 2 || e.type === "wheel" && e.ctrlKey) return !s.current.allowPinchZoom;
		var i = wV(e), a = n.current, o = "deltaX" in e ? e.deltaX : a[0] - i[0], c = "deltaY" in e ? e.deltaY : a[1] - i[1], l, u = e.target, d = Math.abs(o) > Math.abs(c) ? "h" : "v";
		if ("touches" in e && d === "h" && u.type === "range") return !1;
		var f = window.getSelection(), p = f && f.anchorNode;
		if (p && (p === u || p.contains(u))) return !1;
		var m = _V(d, u);
		if (!m) return !0;
		if (m ? l = d : (l = d === "v" ? "h" : "v", m = _V(d, u)), !m) return !1;
		if (!r.current && "changedTouches" in e && (o || c) && (r.current = l), !l) return !0;
		var h = r.current || l;
		return CV(h, t, e, h === "h" ? o : c, !0);
	}, []), l = a.useCallback(function(e) {
		var n = e;
		if (!(!AV.length || AV[AV.length - 1] !== o)) {
			var r = "deltaY" in n ? TV(n) : wV(n), i = t.current.filter(function(e) {
				return e.name === n.type && (e.target === n.target || n.target === e.shadowParent) && DV(e.delta, r);
			})[0];
			if (i && i.should) {
				n.cancelable && n.preventDefault();
				return;
			}
			if (!i) {
				var a = (s.current.shards || []).map(EV).filter(Boolean).filter(function(e) {
					return e.contains(n.target);
				});
				(a.length > 0 ? c(n, a[0]) : !s.current.noIsolation) && n.cancelable && n.preventDefault();
			}
		}
	}, []), u = a.useCallback(function(e, n, r, i) {
		var a = {
			name: e,
			delta: n,
			target: r,
			should: i,
			shadowParent: MV(r)
		};
		t.current.push(a), setTimeout(function() {
			t.current = t.current.filter(function(e) {
				return e !== a;
			});
		}, 1);
	}, []), d = a.useCallback(function(e) {
		n.current = wV(e), r.current = void 0;
	}, []), f = a.useCallback(function(t) {
		u(t.type, TV(t), t.target, c(t, e.lockRef.current));
	}, []), p = a.useCallback(function(t) {
		u(t.type, wV(t), t.target, c(t, e.lockRef.current));
	}, []);
	a.useEffect(function() {
		return AV.push(o), e.setCallbacks({
			onScrollCapture: f,
			onWheelCapture: f,
			onTouchMoveCapture: p
		}), document.addEventListener("wheel", l, fV), document.addEventListener("touchmove", l, fV), document.addEventListener("touchstart", d, fV), function() {
			AV = AV.filter(function(e) {
				return e !== o;
			}), document.removeEventListener("wheel", l, fV), document.removeEventListener("touchmove", l, fV), document.removeEventListener("touchstart", d, fV);
		};
	}, []);
	var m = e.removeScrollBar, h = e.inert;
	return a.createElement(a.Fragment, null, h ? a.createElement(o, { styles: OV(i) }) : null, m ? a.createElement(lV, {
		noRelative: e.noRelative,
		gapMode: e.gapMode
	}) : null);
}
function MV(e) {
	for (var t = null; e !== null;) e instanceof ShadowRoot && (t = e.host, e = e.host), e = e.parentNode;
	return t;
}
//#endregion
//#region ../../node_modules/react-remove-scroll/dist/es2015/sidecar.js
var NV = HB(UB, jV), PV = a.forwardRef(function(e, t) {
	return a.createElement(GB, EB({}, e, {
		ref: t,
		sideCar: NV
	}));
});
PV.classNames = GB.classNames;
//#endregion
//#region ../../node_modules/aria-hidden/dist/es2015/index.js
var FV = function(e) {
	return typeof document > "u" ? null : (Array.isArray(e) ? e[0] : e).ownerDocument.body;
}, IV = /* @__PURE__ */ new WeakMap(), LV = /* @__PURE__ */ new WeakMap(), RV = {}, zV = 0, BV = function(e) {
	return e && (e.host || BV(e.parentNode));
}, VV = function(e, t) {
	return t.map(function(t) {
		if (e.contains(t)) return t;
		var n = BV(t);
		return n && e.contains(n) ? n : (console.error("aria-hidden", t, "in not contained inside", e, ". Doing nothing"), null);
	}).filter(function(e) {
		return !!e;
	});
}, HV = function(e, t, n, r) {
	var i = VV(t, Array.isArray(e) ? e : [e]);
	RV[n] || (RV[n] = /* @__PURE__ */ new WeakMap());
	var a = RV[n], o = [], s = /* @__PURE__ */ new Set(), c = new Set(i), l = function(e) {
		!e || s.has(e) || (s.add(e), l(e.parentNode));
	};
	i.forEach(l);
	var u = function(e) {
		!e || c.has(e) || Array.prototype.forEach.call(e.children, function(e) {
			if (s.has(e)) u(e);
			else try {
				var t = e.getAttribute(r), i = t !== null && t !== "false", c = (IV.get(e) || 0) + 1, l = (a.get(e) || 0) + 1;
				IV.set(e, c), a.set(e, l), o.push(e), c === 1 && i && LV.set(e, !0), l === 1 && e.setAttribute(n, "true"), i || e.setAttribute(r, "true");
			} catch (t) {
				console.error("aria-hidden: cannot operate on ", e, t);
			}
		});
	};
	return u(t), s.clear(), zV++, function() {
		o.forEach(function(e) {
			var t = IV.get(e) - 1, i = a.get(e) - 1;
			IV.set(e, t), a.set(e, i), t || (LV.has(e) || e.removeAttribute(r), LV.delete(e)), i || e.removeAttribute(n);
		}), zV--, zV || (IV = /* @__PURE__ */ new WeakMap(), IV = /* @__PURE__ */ new WeakMap(), LV = /* @__PURE__ */ new WeakMap(), RV = {});
	};
}, UV = function(e, t, n) {
	n === void 0 && (n = "data-aria-hidden");
	var r = Array.from(Array.isArray(e) ? e : [e]), i = t || FV(e);
	return i ? (r.push.apply(r, Array.from(i.querySelectorAll("[aria-live], script"))), HV(r, i, n, "aria-hidden")) : function() {
		return null;
	};
}, WV = "Dialog", [GV, KV] = nz(WV), [qV, JV] = GV(WV), YV = (e) => {
	let { __scopeDialog: t, children: n, open: i, defaultOpen: o, onOpenChange: s, modal: c = !0 } = e, l = a.useRef(null), u = a.useRef(null), [d, f] = cz({
		prop: i,
		defaultProp: o ?? !1,
		onChange: s,
		caller: WV
	});
	return /* @__PURE__ */ r(qV, {
		scope: t,
		triggerRef: l,
		contentRef: u,
		contentId: oz(),
		titleId: oz(),
		descriptionId: oz(),
		open: d,
		onOpenChange: f,
		onOpenToggle: a.useCallback(() => f((e) => !e), [f]),
		modal: c,
		children: n
	});
};
YV.displayName = WV;
var XV = "DialogTrigger", ZV = a.forwardRef((e, t) => {
	let { __scopeDialog: n, ...i } = e, a = JV(XV, n), o = Nt(t, a.triggerRef);
	return /* @__PURE__ */ r(SB.button, {
		type: "button",
		"aria-haspopup": "dialog",
		"aria-expanded": a.open,
		"aria-controls": a.contentId,
		"data-state": _H(a.open),
		...i,
		ref: o,
		onClick: ez(e.onClick, a.onOpenToggle)
	});
});
ZV.displayName = XV;
var QV = "DialogPortal", [$V, eH] = GV(QV, { forceMount: void 0 }), tH = (e) => {
	let { __scopeDialog: t, forceMount: n, children: i, container: o } = e, s = JV(QV, t);
	return /* @__PURE__ */ r($V, {
		scope: t,
		forceMount: n,
		children: a.Children.map(i, (e) => /* @__PURE__ */ r(fB, {
			present: n || s.open,
			children: /* @__PURE__ */ r(uB, {
				asChild: !0,
				container: o,
				children: e
			})
		}))
	});
};
tH.displayName = QV;
var nH = "DialogOverlay", rH = a.forwardRef((e, t) => {
	let n = eH(nH, e.__scopeDialog), { forceMount: i = n.forceMount, ...a } = e, o = JV(nH, e.__scopeDialog);
	return o.modal ? /* @__PURE__ */ r(fB, {
		present: i || o.open,
		children: /* @__PURE__ */ r(aH, {
			...a,
			ref: t
		})
	}) : null;
});
rH.displayName = nH;
var iH = /* @__PURE__ */ gB("DialogOverlay.RemoveScroll"), aH = a.forwardRef((e, t) => {
	let { __scopeDialog: n, ...i } = e, a = JV(nH, n);
	return /* @__PURE__ */ r(PV, {
		as: iH,
		allowPinchZoom: !0,
		shards: [a.contentRef],
		children: /* @__PURE__ */ r(SB.div, {
			"data-state": _H(a.open),
			...i,
			ref: t,
			style: {
				pointerEvents: "auto",
				...i.style
			}
		})
	});
}), oH = "DialogContent", sH = a.forwardRef((e, t) => {
	let n = eH(oH, e.__scopeDialog), { forceMount: i = n.forceMount, ...a } = e, o = JV(oH, e.__scopeDialog);
	return /* @__PURE__ */ r(fB, {
		present: i || o.open,
		children: o.modal ? /* @__PURE__ */ r(cH, {
			...a,
			ref: t
		}) : /* @__PURE__ */ r(lH, {
			...a,
			ref: t
		})
	});
});
sH.displayName = oH;
var cH = a.forwardRef((e, t) => {
	let n = JV(oH, e.__scopeDialog), i = a.useRef(null), o = Nt(t, n.contentRef, i);
	return a.useEffect(() => {
		let e = i.current;
		if (e) return UV(e);
	}, []), /* @__PURE__ */ r(uH, {
		...e,
		ref: o,
		trapFocus: n.open,
		disableOutsidePointerEvents: !0,
		onCloseAutoFocus: ez(e.onCloseAutoFocus, (e) => {
			e.preventDefault(), n.triggerRef.current?.focus();
		}),
		onPointerDownOutside: ez(e.onPointerDownOutside, (e) => {
			let t = e.detail.originalEvent, n = t.button === 0 && t.ctrlKey === !0;
			(t.button === 2 || n) && e.preventDefault();
		}),
		onFocusOutside: ez(e.onFocusOutside, (e) => e.preventDefault())
	});
}), lH = a.forwardRef((e, t) => {
	let n = JV(oH, e.__scopeDialog), i = a.useRef(!1), o = a.useRef(!1);
	return /* @__PURE__ */ r(uH, {
		...e,
		ref: t,
		trapFocus: !1,
		disableOutsidePointerEvents: !1,
		onCloseAutoFocus: (t) => {
			e.onCloseAutoFocus?.(t), t.defaultPrevented || (i.current || n.triggerRef.current?.focus(), t.preventDefault()), i.current = !1, o.current = !1;
		},
		onInteractOutside: (t) => {
			e.onInteractOutside?.(t), t.defaultPrevented || (i.current = !0, t.detail.originalEvent.type === "pointerdown" && (o.current = !0));
			let r = t.target;
			n.triggerRef.current?.contains(r) && t.preventDefault(), t.detail.originalEvent.type === "focusin" && o.current && t.preventDefault();
		}
	});
}), uH = a.forwardRef((e, t) => {
	let { __scopeDialog: o, trapFocus: s, onOpenAutoFocus: c, onCloseAutoFocus: l, ...u } = e, d = JV(oH, o), f = a.useRef(null), p = Nt(t, f);
	return wB(), /* @__PURE__ */ i(n, { children: [/* @__PURE__ */ r(Wz, {
		asChild: !0,
		loop: !0,
		trapped: s,
		onMountAutoFocus: c,
		onUnmountAutoFocus: l,
		children: /* @__PURE__ */ r(Ez, {
			role: "dialog",
			id: d.contentId,
			"aria-describedby": d.descriptionId,
			"aria-labelledby": d.titleId,
			"data-state": _H(d.open),
			...u,
			ref: p,
			onDismiss: () => d.onOpenChange(!1)
		})
	}), /* @__PURE__ */ i(n, { children: [/* @__PURE__ */ r(xH, { titleId: d.titleId }), /* @__PURE__ */ r(CH, {
		contentRef: f,
		descriptionId: d.descriptionId
	})] })] });
}), dH = "DialogTitle", fH = a.forwardRef((e, t) => {
	let { __scopeDialog: n, ...i } = e, a = JV(dH, n);
	return /* @__PURE__ */ r(SB.h2, {
		id: a.titleId,
		...i,
		ref: t
	});
});
fH.displayName = dH;
var pH = "DialogDescription", mH = a.forwardRef((e, t) => {
	let { __scopeDialog: n, ...i } = e, a = JV(pH, n);
	return /* @__PURE__ */ r(SB.p, {
		id: a.descriptionId,
		...i,
		ref: t
	});
});
mH.displayName = pH;
var hH = "DialogClose", gH = a.forwardRef((e, t) => {
	let { __scopeDialog: n, ...i } = e, a = JV(hH, n);
	return /* @__PURE__ */ r(SB.button, {
		type: "button",
		...i,
		ref: t,
		onClick: ez(e.onClick, () => a.onOpenChange(!1))
	});
});
gH.displayName = hH;
function _H(e) {
	return e ? "open" : "closed";
}
var vH = "DialogTitleWarning", [yH, bH] = tz(vH, {
	contentName: oH,
	titleName: dH,
	docsSlug: "dialog"
}), xH = ({ titleId: e }) => {
	let t = bH(vH), n = `\`${t.contentName}\` requires a \`${t.titleName}\` for the component to be accessible for screen reader users.

If you want to hide the \`${t.titleName}\`, you can wrap it with our VisuallyHidden component.

For more information, see https://radix-ui.com/primitives/docs/components/${t.docsSlug}`;
	return a.useEffect(() => {
		e && (document.getElementById(e) || console.error(n));
	}, [n, e]), null;
}, SH = "DialogDescriptionWarning", CH = ({ contentRef: e, descriptionId: t }) => {
	let n = `Warning: Missing \`Description\` or \`aria-describedby={undefined}\` for {${bH(SH).contentName}}.`;
	return a.useEffect(() => {
		let r = e.current?.getAttribute("aria-describedby");
		t && r && (document.getElementById(t) || console.warn(n));
	}, [
		n,
		e,
		t
	]), null;
}, wH = YV, TH = ZV, EH = tH, DH = rH, OH = sH, kH = fH, AH = mH, jH = gH, MH = (...e) => e.filter((e, t, n) => !!e && e.trim() !== "" && n.indexOf(e) === t).join(" ").trim(), NH = (e) => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), PH = (e) => e.replace(/^([A-Z])|[\s-_]+(\w)/g, (e, t, n) => n ? n.toUpperCase() : t.toLowerCase()), FH = (e) => {
	let t = PH(e);
	return t.charAt(0).toUpperCase() + t.slice(1);
}, IH = {
	xmlns: "http://www.w3.org/2000/svg",
	width: 24,
	height: 24,
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	strokeWidth: 2,
	strokeLinecap: "round",
	strokeLinejoin: "round"
}, LH = (e) => {
	for (let t in e) if (t.startsWith("aria-") || t === "role" || t === "title") return !0;
	return !1;
}, RH = d({}), zH = () => _(RH), BH = p(({ color: e, size: t, strokeWidth: n, absoluteStrokeWidth: r, className: i = "", children: a, iconNode: o, ...s }, c) => {
	let { size: l = 24, strokeWidth: u = 2, absoluteStrokeWidth: d = !1, color: p = "currentColor", className: m = "" } = zH() ?? {}, h = r ?? d ? Number(n ?? u) * 24 / Number(t ?? l) : n ?? u;
	return f("svg", {
		ref: c,
		...IH,
		width: t ?? l ?? IH.width,
		height: t ?? l ?? IH.height,
		stroke: e ?? p,
		strokeWidth: h,
		className: MH("lucide", m, i),
		...!a && !LH(s) && { "aria-hidden": "true" },
		...s
	}, [...o.map(([e, t]) => f(e, t)), ...Array.isArray(a) ? a : [a]]);
}), VH = (e, t) => {
	let n = p(({ className: n, ...r }, i) => f(BH, {
		ref: i,
		iconNode: t,
		className: MH(`lucide-${NH(FH(e))}`, `lucide-${e}`, n),
		...r
	}));
	return n.displayName = FH(e), n;
}, HH = VH("minus", [["path", {
	d: "M5 12h14",
	key: "1ays0h"
}]]), UH = VH("trending-down", [["path", {
	d: "M16 17h6v-6",
	key: "t6n2it"
}], ["path", {
	d: "m22 17-8.5-8.5-5 5L2 7",
	key: "x473p"
}]]), WH = VH("trending-up", [["path", {
	d: "M16 7h6v6",
	key: "box55l"
}], ["path", {
	d: "m22 7-8.5 8.5-5-5L2 17",
	key: "1t1m79"
}]]), GH = VH("x", [["path", {
	d: "M18 6 6 18",
	key: "1bl5f8"
}], ["path", {
	d: "m6 6 12 12",
	key: "d8bk6v"
}]]), KH = wH, qH = TH, JH = EH, YH = jH, XH = a.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ r(DH, {
	ref: n,
	className: z("fixed inset-0 z-50 bg-black/50 backdrop-blur-sm data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0", e),
	...t
}));
XH.displayName = DH.displayName;
var ZH = a.forwardRef(({ className: e, children: t, ...n }, a) => /* @__PURE__ */ i(JH, { children: [/* @__PURE__ */ r(XH, {}), /* @__PURE__ */ i(OH, {
	ref: a,
	className: z("fixed left-[50%] top-[50%] z-50 grid w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 border border-border bg-card p-6 shadow-soft-lg duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[state=closed]:slide-out-to-left-1/2 data-[state=closed]:slide-out-to-top-[48%] data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-[48%] rounded-card", e),
	...n,
	children: [t, /* @__PURE__ */ i(jH, {
		className: "absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground",
		children: [/* @__PURE__ */ r(GH, { className: "h-4 w-4" }), /* @__PURE__ */ r("span", {
			className: "sr-only",
			children: "Close"
		})]
	})]
})] }));
ZH.displayName = OH.displayName;
var QH = ({ className: e, ...t }) => /* @__PURE__ */ r("div", {
	className: z("flex flex-col space-y-1.5 text-center sm:text-left", e),
	...t
});
QH.displayName = "DialogHeader";
var $H = ({ className: e, ...t }) => /* @__PURE__ */ r("div", {
	className: z("flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2", e),
	...t
});
$H.displayName = "DialogFooter";
var eU = a.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ r(kH, {
	ref: n,
	className: z("text-lg font-heading font-semibold leading-none tracking-tight", e),
	...t
}));
eU.displayName = kH.displayName;
var tU = a.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ r(AH, {
	ref: n,
	className: z("text-sm text-muted-foreground font-body", e),
	...t
}));
tU.displayName = AH.displayName;
//#endregion
//#region src/lib/input.tsx
var nU = a.forwardRef(({ className: e, type: t, error: n, ...i }, a) => /* @__PURE__ */ r("input", {
	type: t,
	className: z("flex h-11 w-full rounded-lg border bg-background px-3.5 font-body text-[15px] text-foreground ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground transition-all duration-150", "focus-visible:outline-none focus-visible:ring-0 focus-visible:border-primary focus-visible:border-2", "disabled:cursor-not-allowed disabled:opacity-50", n ? "border-destructive border-2 focus-visible:border-destructive" : "border-border hover:border-muted-foreground/30", e),
	ref: a,
	...i
}));
nU.displayName = "Input";
//#endregion
//#region ../../node_modules/@radix-ui/react-label/dist/index.mjs
var rU = "Label", iU = a.forwardRef((e, t) => /* @__PURE__ */ r(Gt.label, {
	...e,
	ref: t,
	onMouseDown: (t) => {
		t.target.closest("button, input, select, textarea") || (e.onMouseDown?.(t), !t.defaultPrevented && t.detail > 1 && t.preventDefault());
	}
}));
iU.displayName = rU;
var aU = iU, oU = yn("text-[13px] font-semibold font-body text-muted-foreground peer-disabled:cursor-not-allowed peer-disabled:opacity-70"), sU = a.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ r(aU, {
	ref: n,
	className: z(oU(), e),
	...t
}));
sU.displayName = aU.displayName;
//#endregion
//#region ../../node_modules/@radix-ui/react-separator/dist/index.mjs
var cU = "Separator", lU = "horizontal", uU = ["horizontal", "vertical"], dU = a.forwardRef((e, t) => {
	let { decorative: n, orientation: i = lU, ...a } = e, o = fU(i) ? i : lU, s = n ? { role: "none" } : {
		"aria-orientation": o === "vertical" ? o : void 0,
		role: "separator"
	};
	return /* @__PURE__ */ r(Gt.div, {
		"data-orientation": o,
		...s,
		...a,
		ref: t
	});
});
dU.displayName = cU;
function fU(e) {
	return uU.includes(e);
}
var pU = dU, mU = a.forwardRef(({ className: e, orientation: t = "horizontal", decorative: n = !0, ...i }, a) => /* @__PURE__ */ r(pU, {
	ref: a,
	decorative: n,
	orientation: t,
	className: z("shrink-0 bg-border", t === "horizontal" ? "h-px w-full" : "h-full w-px", e),
	...i
}));
mU.displayName = pU.displayName;
//#endregion
//#region src/lib/stat.tsx
var hU = yn("", {
	variants: { size: {
		sm: "",
		md: "",
		lg: ""
	} },
	defaultVariants: { size: "md" }
}), gU = a.forwardRef(({ className: e, label: t, value: n, change: a, changeLabel: o, icon: s, size: c, ...l }, u) => {
	let d = a && a > 0, f = a && a < 0, p = a === 0;
	return /* @__PURE__ */ i("div", {
		ref: u,
		className: z("space-y-2", e),
		...l,
		children: [
			/* @__PURE__ */ i("div", {
				className: "flex items-center gap-2",
				children: [s && /* @__PURE__ */ r("div", {
					className: "h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-primary",
					children: s
				}), /* @__PURE__ */ r("p", {
					className: "text-[10px] font-bold uppercase tracking-widest text-muted-foreground",
					children: t
				})]
			}),
			/* @__PURE__ */ r("p", {
				className: z("font-heading font-semibold tracking-tight", c === "sm" && "text-2xl", c === "md" && "text-4xl", c === "lg" && "text-[56px] leading-none"),
				children: n
			}),
			a !== void 0 && /* @__PURE__ */ i("div", {
				className: "flex items-center gap-1.5",
				children: [
					d && /* @__PURE__ */ r(WH, { className: "h-4 w-4 text-tidy-success" }),
					f && /* @__PURE__ */ r(UH, { className: "h-4 w-4 text-destructive" }),
					p && /* @__PURE__ */ r(HH, { className: "h-4 w-4 text-muted-foreground" }),
					/* @__PURE__ */ i("span", {
						className: z("text-sm font-medium", d && "text-tidy-success", f && "text-destructive", p && "text-muted-foreground"),
						children: [
							d && "+",
							a,
							"%"
						]
					}),
					o && /* @__PURE__ */ r("span", {
						className: "text-sm text-muted-foreground",
						children: o
					})
				]
			})
		]
	});
});
gU.displayName = "Stat";
//#endregion
//#region ../../node_modules/@radix-ui/react-switch/node_modules/@radix-ui/react-context/dist/index.mjs
function _U(e, t = []) {
	let n = [];
	function i(t, i) {
		let o = a.createContext(i), s = n.length;
		n = [...n, i];
		let c = (t) => {
			let { scope: n, children: i, ...c } = t, l = n?.[e]?.[s] || o, u = a.useMemo(() => c, Object.values(c));
			return /* @__PURE__ */ r(l.Provider, {
				value: u,
				children: i
			});
		};
		c.displayName = t + "Provider";
		function l(n, r) {
			let c = r?.[e]?.[s] || o, l = a.useContext(c);
			if (l) return l;
			if (i !== void 0) return i;
			throw Error(`\`${n}\` must be used within \`${t}\``);
		}
		return [c, l];
	}
	let o = () => {
		let t = n.map((e) => a.createContext(e));
		return function(n) {
			let r = n?.[e] || t;
			return a.useMemo(() => ({ [`__scope${e}`]: {
				...n,
				[e]: r
			} }), [n, r]);
		};
	};
	return o.scopeName = e, [i, vU(o, ...t)];
}
function vU(...e) {
	let t = e[0];
	if (e.length === 1) return t;
	let n = () => {
		let n = e.map((e) => ({
			useScope: e(),
			scopeName: e.scopeName
		}));
		return function(e) {
			let r = n.reduce((t, { useScope: n, scopeName: r }) => {
				let i = n(e)[`__scope${r}`];
				return {
					...t,
					...i
				};
			}, {});
			return a.useMemo(() => ({ [`__scope${t.scopeName}`]: r }), [r]);
		};
	};
	return n.scopeName = t.scopeName, n;
}
//#endregion
//#region ../../node_modules/@radix-ui/react-use-previous/dist/index.mjs
function yU(e) {
	let t = a.useRef({
		value: e,
		previous: e
	});
	return a.useMemo(() => (t.current.value !== e && (t.current.previous = t.current.value, t.current.value = e), t.current.previous), [e]);
}
//#endregion
//#region ../../node_modules/@radix-ui/react-use-size/dist/index.mjs
function bU(e) {
	let [t, n] = a.useState(void 0);
	return At(() => {
		if (e) {
			n({
				width: e.offsetWidth,
				height: e.offsetHeight
			});
			let t = new ResizeObserver((t) => {
				if (!Array.isArray(t) || !t.length) return;
				let r = t[0], i, a;
				if ("borderBoxSize" in r) {
					let e = r.borderBoxSize, t = Array.isArray(e) ? e[0] : e;
					i = t.inlineSize, a = t.blockSize;
				} else i = e.offsetWidth, a = e.offsetHeight;
				n({
					width: i,
					height: a
				});
			});
			return t.observe(e, { box: "border-box" }), () => t.unobserve(e);
		} else n(void 0);
	}, [e]), t;
}
//#endregion
//#region ../../node_modules/@radix-ui/react-switch/node_modules/@radix-ui/react-slot/dist/index.mjs
/* @__NO_SIDE_EFFECTS__ */
function xU(e) {
	let t = /* @__PURE__ */ SU(e), n = a.forwardRef((e, n) => {
		let { children: i, ...o } = e, s = a.Children.toArray(i), c = s.find(wU);
		if (c) {
			let e = c.props.children, i = s.map((t) => t === c ? a.Children.count(e) > 1 ? a.Children.only(null) : a.isValidElement(e) ? e.props.children : null : t);
			return /* @__PURE__ */ r(t, {
				...o,
				ref: n,
				children: a.isValidElement(e) ? a.cloneElement(e, void 0, i) : null
			});
		}
		return /* @__PURE__ */ r(t, {
			...o,
			ref: n,
			children: i
		});
	});
	return n.displayName = `${e}.Slot`, n;
}
/* @__NO_SIDE_EFFECTS__ */
function SU(e) {
	let t = a.forwardRef((e, t) => {
		let { children: n, ...r } = e;
		if (a.isValidElement(n)) {
			let e = EU(n), i = TU(r, n.props);
			return n.type !== a.Fragment && (i.ref = t ? Mt(t, e) : e), a.cloneElement(n, i);
		}
		return a.Children.count(n) > 1 ? a.Children.only(null) : null;
	});
	return t.displayName = `${e}.SlotClone`, t;
}
var CU = Symbol("radix.slottable");
function wU(e) {
	return a.isValidElement(e) && typeof e.type == "function" && "__radixId" in e.type && e.type.__radixId === CU;
}
function TU(e, t) {
	let n = { ...t };
	for (let r in t) {
		let i = e[r], a = t[r];
		/^on[A-Z]/.test(r) ? i && a ? n[r] = (...e) => {
			let t = a(...e);
			return i(...e), t;
		} : i && (n[r] = i) : r === "style" ? n[r] = {
			...i,
			...a
		} : r === "className" && (n[r] = [i, a].filter(Boolean).join(" "));
	}
	return {
		...e,
		...n
	};
}
function EU(e) {
	let t = Object.getOwnPropertyDescriptor(e.props, "ref")?.get, n = t && "isReactWarning" in t && t.isReactWarning;
	return n ? e.ref : (t = Object.getOwnPropertyDescriptor(e, "ref")?.get, n = t && "isReactWarning" in t && t.isReactWarning, n ? e.props.ref : e.props.ref || e.ref);
}
//#endregion
//#region ../../node_modules/@radix-ui/react-switch/node_modules/@radix-ui/react-primitive/dist/index.mjs
var DU = [
	"a",
	"button",
	"div",
	"form",
	"h2",
	"h3",
	"img",
	"input",
	"label",
	"li",
	"nav",
	"ol",
	"p",
	"select",
	"span",
	"svg",
	"ul"
].reduce((e, t) => {
	let n = /* @__PURE__ */ xU(`Primitive.${t}`), i = a.forwardRef((e, i) => {
		let { asChild: a, ...o } = e, s = a ? n : t;
		return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ r(s, {
			...o,
			ref: i
		});
	});
	return i.displayName = `Primitive.${t}`, {
		...e,
		[t]: i
	};
}, {}), OU = "Switch", [kU, AU] = _U(OU), [jU, MU] = kU(OU), NU = a.forwardRef((e, t) => {
	let { __scopeSwitch: n, name: o, checked: s, defaultChecked: c, required: l, disabled: u, value: d = "on", onCheckedChange: f, form: p, ...m } = e, [h, g] = a.useState(null), _ = Nt(t, (e) => g(e)), v = a.useRef(!1), y = h ? p || !!h.closest("form") : !0, [b, x] = cz({
		prop: s,
		defaultProp: c ?? !1,
		onChange: f,
		caller: OU
	});
	return /* @__PURE__ */ i(jU, {
		scope: n,
		checked: b,
		disabled: u,
		children: [/* @__PURE__ */ r(DU.button, {
			type: "button",
			role: "switch",
			"aria-checked": b,
			"aria-required": l,
			"data-state": RU(b),
			"data-disabled": u ? "" : void 0,
			disabled: u,
			value: d,
			...m,
			ref: _,
			onClick: ez(e.onClick, (e) => {
				x((e) => !e), y && (v.current = e.isPropagationStopped(), v.current || e.stopPropagation());
			})
		}), y && /* @__PURE__ */ r(LU, {
			control: h,
			bubbles: !v.current,
			name: o,
			value: d,
			checked: b,
			required: l,
			disabled: u,
			form: p,
			style: { transform: "translateX(-100%)" }
		})]
	});
});
NU.displayName = OU;
var PU = "SwitchThumb", FU = a.forwardRef((e, t) => {
	let { __scopeSwitch: n, ...i } = e, a = MU(PU, n);
	return /* @__PURE__ */ r(DU.span, {
		"data-state": RU(a.checked),
		"data-disabled": a.disabled ? "" : void 0,
		...i,
		ref: t
	});
});
FU.displayName = PU;
var IU = "SwitchBubbleInput", LU = a.forwardRef(({ __scopeSwitch: e, control: t, checked: n, bubbles: i = !0, ...o }, s) => {
	let c = a.useRef(null), l = Nt(c, s), u = yU(n), d = bU(t);
	return a.useEffect(() => {
		let e = c.current;
		if (!e) return;
		let t = window.HTMLInputElement.prototype, r = Object.getOwnPropertyDescriptor(t, "checked").set;
		if (u !== n && r) {
			let t = new Event("click", { bubbles: i });
			r.call(e, n), e.dispatchEvent(t);
		}
	}, [
		u,
		n,
		i
	]), /* @__PURE__ */ r("input", {
		type: "checkbox",
		"aria-hidden": !0,
		defaultChecked: n,
		...o,
		tabIndex: -1,
		ref: l,
		style: {
			...o.style,
			...d,
			position: "absolute",
			pointerEvents: "none",
			opacity: 0,
			margin: 0
		}
	});
});
LU.displayName = IU;
function RU(e) {
	return e ? "checked" : "unchecked";
}
var zU = NU, BU = FU, VU = a.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ r(zU, {
	className: z("peer inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors duration-150", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background", "disabled:cursor-not-allowed disabled:opacity-50", "data-[state=checked]:bg-primary data-[state=unchecked]:bg-input", e),
	...t,
	ref: n,
	children: /* @__PURE__ */ r(BU, { className: z("pointer-events-none block h-5 w-5 rounded-full bg-background shadow-lg ring-0 transition-transform duration-150", "data-[state=checked]:translate-x-5 data-[state=unchecked]:translate-x-0") })
}));
VU.displayName = zU.displayName;
//#endregion
//#region src/lib/table.tsx
var HU = a.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ r("div", {
	className: "relative w-full overflow-auto",
	children: /* @__PURE__ */ r("table", {
		ref: n,
		className: z("w-full caption-bottom text-sm font-body", e),
		...t
	})
}));
HU.displayName = "Table";
var UU = a.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ r("thead", {
	ref: n,
	className: z("[&_tr]:border-b", e),
	...t
}));
UU.displayName = "TableHeader";
var WU = a.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ r("tbody", {
	ref: n,
	className: z("[&_tr:last-child]:border-0", e),
	...t
}));
WU.displayName = "TableBody";
var GU = a.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ r("tfoot", {
	ref: n,
	className: z("border-t bg-muted/50 font-medium [&>tr]:last:border-b-0", e),
	...t
}));
GU.displayName = "TableFooter";
var KU = a.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ r("tr", {
	ref: n,
	className: z("border-b border-border/50 transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted", e),
	...t
}));
KU.displayName = "TableRow";
var qU = a.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ r("th", {
	ref: n,
	className: z("h-12 px-4 text-left align-middle font-semibold text-muted-foreground [&:has([role=checkbox])]:pr-0", e),
	...t
}));
qU.displayName = "TableHead";
var JU = a.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ r("td", {
	ref: n,
	className: z("p-4 align-middle [&:has([role=checkbox])]:pr-0", e),
	...t
}));
JU.displayName = "TableCell";
var YU = a.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ r("caption", {
	ref: n,
	className: z("mt-4 text-sm text-muted-foreground", e),
	...t
}));
YU.displayName = "TableCaption";
//#endregion
//#region ../../node_modules/@radix-ui/react-tabs/node_modules/@radix-ui/react-context/dist/index.mjs
function XU(e, t = []) {
	let n = [];
	function i(t, i) {
		let o = a.createContext(i), s = n.length;
		n = [...n, i];
		let c = (t) => {
			let { scope: n, children: i, ...c } = t, l = n?.[e]?.[s] || o, u = a.useMemo(() => c, Object.values(c));
			return /* @__PURE__ */ r(l.Provider, {
				value: u,
				children: i
			});
		};
		c.displayName = t + "Provider";
		function l(n, r) {
			let c = r?.[e]?.[s] || o, l = a.useContext(c);
			if (l) return l;
			if (i !== void 0) return i;
			throw Error(`\`${n}\` must be used within \`${t}\``);
		}
		return [c, l];
	}
	let o = () => {
		let t = n.map((e) => a.createContext(e));
		return function(n) {
			let r = n?.[e] || t;
			return a.useMemo(() => ({ [`__scope${e}`]: {
				...n,
				[e]: r
			} }), [n, r]);
		};
	};
	return o.scopeName = e, [i, ZU(o, ...t)];
}
function ZU(...e) {
	let t = e[0];
	if (e.length === 1) return t;
	let n = () => {
		let n = e.map((e) => ({
			useScope: e(),
			scopeName: e.scopeName
		}));
		return function(e) {
			let r = n.reduce((t, { useScope: n, scopeName: r }) => {
				let i = n(e)[`__scope${r}`];
				return {
					...t,
					...i
				};
			}, {});
			return a.useMemo(() => ({ [`__scope${t.scopeName}`]: r }), [r]);
		};
	};
	return n.scopeName = t.scopeName, n;
}
//#endregion
//#region ../../node_modules/@radix-ui/react-collection/node_modules/@radix-ui/react-context/dist/index.mjs
function QU(e, t = []) {
	let n = [];
	function i(t, i) {
		let o = a.createContext(i), s = n.length;
		n = [...n, i];
		let c = (t) => {
			let { scope: n, children: i, ...c } = t, l = n?.[e]?.[s] || o, u = a.useMemo(() => c, Object.values(c));
			return /* @__PURE__ */ r(l.Provider, {
				value: u,
				children: i
			});
		};
		c.displayName = t + "Provider";
		function l(n, r) {
			let c = r?.[e]?.[s] || o, l = a.useContext(c);
			if (l) return l;
			if (i !== void 0) return i;
			throw Error(`\`${n}\` must be used within \`${t}\``);
		}
		return [c, l];
	}
	let o = () => {
		let t = n.map((e) => a.createContext(e));
		return function(n) {
			let r = n?.[e] || t;
			return a.useMemo(() => ({ [`__scope${e}`]: {
				...n,
				[e]: r
			} }), [n, r]);
		};
	};
	return o.scopeName = e, [i, $U(o, ...t)];
}
function $U(...e) {
	let t = e[0];
	if (e.length === 1) return t;
	let n = () => {
		let n = e.map((e) => ({
			useScope: e(),
			scopeName: e.scopeName
		}));
		return function(e) {
			let r = n.reduce((t, { useScope: n, scopeName: r }) => {
				let i = n(e)[`__scope${r}`];
				return {
					...t,
					...i
				};
			}, {});
			return a.useMemo(() => ({ [`__scope${t.scopeName}`]: r }), [r]);
		};
	};
	return n.scopeName = t.scopeName, n;
}
//#endregion
//#region ../../node_modules/@radix-ui/react-collection/node_modules/@radix-ui/react-slot/dist/index.mjs
/* @__NO_SIDE_EFFECTS__ */
function eW(e) {
	let t = /* @__PURE__ */ tW(e), n = a.forwardRef((e, n) => {
		let { children: i, ...o } = e, s = a.Children.toArray(i), c = s.find(rW);
		if (c) {
			let e = c.props.children, i = s.map((t) => t === c ? a.Children.count(e) > 1 ? a.Children.only(null) : a.isValidElement(e) ? e.props.children : null : t);
			return /* @__PURE__ */ r(t, {
				...o,
				ref: n,
				children: a.isValidElement(e) ? a.cloneElement(e, void 0, i) : null
			});
		}
		return /* @__PURE__ */ r(t, {
			...o,
			ref: n,
			children: i
		});
	});
	return n.displayName = `${e}.Slot`, n;
}
/* @__NO_SIDE_EFFECTS__ */
function tW(e) {
	let t = a.forwardRef((e, t) => {
		let { children: n, ...r } = e;
		if (a.isValidElement(n)) {
			let e = aW(n), i = iW(r, n.props);
			return n.type !== a.Fragment && (i.ref = t ? Mt(t, e) : e), a.cloneElement(n, i);
		}
		return a.Children.count(n) > 1 ? a.Children.only(null) : null;
	});
	return t.displayName = `${e}.SlotClone`, t;
}
var nW = Symbol("radix.slottable");
function rW(e) {
	return a.isValidElement(e) && typeof e.type == "function" && "__radixId" in e.type && e.type.__radixId === nW;
}
function iW(e, t) {
	let n = { ...t };
	for (let r in t) {
		let i = e[r], a = t[r];
		/^on[A-Z]/.test(r) ? i && a ? n[r] = (...e) => {
			let t = a(...e);
			return i(...e), t;
		} : i && (n[r] = i) : r === "style" ? n[r] = {
			...i,
			...a
		} : r === "className" && (n[r] = [i, a].filter(Boolean).join(" "));
	}
	return {
		...e,
		...n
	};
}
function aW(e) {
	let t = Object.getOwnPropertyDescriptor(e.props, "ref")?.get, n = t && "isReactWarning" in t && t.isReactWarning;
	return n ? e.ref : (t = Object.getOwnPropertyDescriptor(e, "ref")?.get, n = t && "isReactWarning" in t && t.isReactWarning, n ? e.props.ref : e.props.ref || e.ref);
}
//#endregion
//#region ../../node_modules/@radix-ui/react-collection/dist/index.mjs
function oW(e) {
	let t = e + "CollectionProvider", [n, i] = QU(t), [a, s] = n(t, {
		collectionRef: { current: null },
		itemMap: /* @__PURE__ */ new Map()
	}), c = (e) => {
		let { scope: t, children: n } = e, i = o.useRef(null), s = o.useRef(/* @__PURE__ */ new Map()).current;
		return /* @__PURE__ */ r(a, {
			scope: t,
			itemMap: s,
			collectionRef: i,
			children: n
		});
	};
	c.displayName = t;
	let l = e + "CollectionSlot", u = /* @__PURE__ */ eW(l), d = o.forwardRef((e, t) => {
		let { scope: n, children: i } = e;
		return /* @__PURE__ */ r(u, {
			ref: Nt(t, s(l, n).collectionRef),
			children: i
		});
	});
	d.displayName = l;
	let f = e + "CollectionItemSlot", p = "data-radix-collection-item", m = /* @__PURE__ */ eW(f), h = o.forwardRef((e, t) => {
		let { scope: n, children: i, ...a } = e, c = o.useRef(null), l = Nt(t, c), u = s(f, n);
		return o.useEffect(() => (u.itemMap.set(c, {
			ref: c,
			...a
		}), () => void u.itemMap.delete(c))), /* @__PURE__ */ r(m, {
			[p]: "",
			ref: l,
			children: i
		});
	});
	h.displayName = f;
	function g(t) {
		let n = s(e + "CollectionConsumer", t);
		return o.useCallback(() => {
			let e = n.collectionRef.current;
			if (!e) return [];
			let t = Array.from(e.querySelectorAll(`[${p}]`));
			return Array.from(n.itemMap.values()).sort((e, n) => t.indexOf(e.ref.current) - t.indexOf(n.ref.current));
		}, [n.collectionRef, n.itemMap]);
	}
	return [
		{
			Provider: c,
			Slot: d,
			ItemSlot: h
		},
		g,
		i
	];
}
//#endregion
//#region ../../node_modules/@radix-ui/react-roving-focus/node_modules/@radix-ui/react-context/dist/index.mjs
function sW(e, t = []) {
	let n = [];
	function i(t, i) {
		let o = a.createContext(i), s = n.length;
		n = [...n, i];
		let c = (t) => {
			let { scope: n, children: i, ...c } = t, l = n?.[e]?.[s] || o, u = a.useMemo(() => c, Object.values(c));
			return /* @__PURE__ */ r(l.Provider, {
				value: u,
				children: i
			});
		};
		c.displayName = t + "Provider";
		function l(n, r) {
			let c = r?.[e]?.[s] || o, l = a.useContext(c);
			if (l) return l;
			if (i !== void 0) return i;
			throw Error(`\`${n}\` must be used within \`${t}\``);
		}
		return [c, l];
	}
	let o = () => {
		let t = n.map((e) => a.createContext(e));
		return function(n) {
			let r = n?.[e] || t;
			return a.useMemo(() => ({ [`__scope${e}`]: {
				...n,
				[e]: r
			} }), [n, r]);
		};
	};
	return o.scopeName = e, [i, cW(o, ...t)];
}
function cW(...e) {
	let t = e[0];
	if (e.length === 1) return t;
	let n = () => {
		let n = e.map((e) => ({
			useScope: e(),
			scopeName: e.scopeName
		}));
		return function(e) {
			let r = n.reduce((t, { useScope: n, scopeName: r }) => {
				let i = n(e)[`__scope${r}`];
				return {
					...t,
					...i
				};
			}, {});
			return a.useMemo(() => ({ [`__scope${t.scopeName}`]: r }), [r]);
		};
	};
	return n.scopeName = t.scopeName, n;
}
//#endregion
//#region ../../node_modules/@radix-ui/react-roving-focus/node_modules/@radix-ui/react-slot/dist/index.mjs
/* @__NO_SIDE_EFFECTS__ */
function lW(e) {
	let t = /* @__PURE__ */ uW(e), n = a.forwardRef((e, n) => {
		let { children: i, ...o } = e, s = a.Children.toArray(i), c = s.find(fW);
		if (c) {
			let e = c.props.children, i = s.map((t) => t === c ? a.Children.count(e) > 1 ? a.Children.only(null) : a.isValidElement(e) ? e.props.children : null : t);
			return /* @__PURE__ */ r(t, {
				...o,
				ref: n,
				children: a.isValidElement(e) ? a.cloneElement(e, void 0, i) : null
			});
		}
		return /* @__PURE__ */ r(t, {
			...o,
			ref: n,
			children: i
		});
	});
	return n.displayName = `${e}.Slot`, n;
}
/* @__NO_SIDE_EFFECTS__ */
function uW(e) {
	let t = a.forwardRef((e, t) => {
		let { children: n, ...r } = e;
		if (a.isValidElement(n)) {
			let e = mW(n), i = pW(r, n.props);
			return n.type !== a.Fragment && (i.ref = t ? Mt(t, e) : e), a.cloneElement(n, i);
		}
		return a.Children.count(n) > 1 ? a.Children.only(null) : null;
	});
	return t.displayName = `${e}.SlotClone`, t;
}
var dW = Symbol("radix.slottable");
function fW(e) {
	return a.isValidElement(e) && typeof e.type == "function" && "__radixId" in e.type && e.type.__radixId === dW;
}
function pW(e, t) {
	let n = { ...t };
	for (let r in t) {
		let i = e[r], a = t[r];
		/^on[A-Z]/.test(r) ? i && a ? n[r] = (...e) => {
			let t = a(...e);
			return i(...e), t;
		} : i && (n[r] = i) : r === "style" ? n[r] = {
			...i,
			...a
		} : r === "className" && (n[r] = [i, a].filter(Boolean).join(" "));
	}
	return {
		...e,
		...n
	};
}
function mW(e) {
	let t = Object.getOwnPropertyDescriptor(e.props, "ref")?.get, n = t && "isReactWarning" in t && t.isReactWarning;
	return n ? e.ref : (t = Object.getOwnPropertyDescriptor(e, "ref")?.get, n = t && "isReactWarning" in t && t.isReactWarning, n ? e.props.ref : e.props.ref || e.ref);
}
//#endregion
//#region ../../node_modules/@radix-ui/react-roving-focus/node_modules/@radix-ui/react-primitive/dist/index.mjs
var hW = [
	"a",
	"button",
	"div",
	"form",
	"h2",
	"h3",
	"img",
	"input",
	"label",
	"li",
	"nav",
	"ol",
	"p",
	"select",
	"span",
	"svg",
	"ul"
].reduce((e, t) => {
	let n = /* @__PURE__ */ lW(`Primitive.${t}`), i = a.forwardRef((e, i) => {
		let { asChild: a, ...o } = e, s = a ? n : t;
		return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ r(s, {
			...o,
			ref: i
		});
	});
	return i.displayName = `Primitive.${t}`, {
		...e,
		[t]: i
	};
}, {}), gW = a.createContext(void 0);
function _W(e) {
	let t = a.useContext(gW);
	return e || t || "ltr";
}
//#endregion
//#region ../../node_modules/@radix-ui/react-roving-focus/dist/index.mjs
var vW = "rovingFocusGroup.onEntryFocus", yW = {
	bubbles: !1,
	cancelable: !0
}, bW = "RovingFocusGroup", [xW, SW, CW] = oW(bW), [wW, TW] = sW(bW, [CW]), [EW, DW] = wW(bW), OW = a.forwardRef((e, t) => /* @__PURE__ */ r(xW.Provider, {
	scope: e.__scopeRovingFocusGroup,
	children: /* @__PURE__ */ r(xW.Slot, {
		scope: e.__scopeRovingFocusGroup,
		children: /* @__PURE__ */ r(kW, {
			...e,
			ref: t
		})
	})
}));
OW.displayName = bW;
var kW = a.forwardRef((e, t) => {
	let { __scopeRovingFocusGroup: n, orientation: i, loop: o = !1, dir: s, currentTabStopId: c, defaultCurrentTabStopId: l, onCurrentTabStopIdChange: u, onEntryFocus: d, preventScrollOnEntryFocus: f = !1, ...p } = e, m = a.useRef(null), h = Nt(t, m), g = _W(s), [_, v] = cz({
		prop: c,
		defaultProp: l ?? null,
		onChange: u,
		caller: bW
	}), [y, b] = a.useState(!1), x = kt(d), S = SW(n), C = a.useRef(!1), [w, T] = a.useState(0);
	return a.useEffect(() => {
		let e = m.current;
		if (e) return e.addEventListener(vW, x), () => e.removeEventListener(vW, x);
	}, [x]), /* @__PURE__ */ r(EW, {
		scope: n,
		orientation: i,
		dir: g,
		loop: o,
		currentTabStopId: _,
		onItemFocus: a.useCallback((e) => v(e), [v]),
		onItemShiftTab: a.useCallback(() => b(!0), []),
		onFocusableItemAdd: a.useCallback(() => T((e) => e + 1), []),
		onFocusableItemRemove: a.useCallback(() => T((e) => e - 1), []),
		children: /* @__PURE__ */ r(hW.div, {
			tabIndex: y || w === 0 ? -1 : 0,
			"data-orientation": i,
			...p,
			ref: h,
			style: {
				outline: "none",
				...e.style
			},
			onMouseDown: ez(e.onMouseDown, () => {
				C.current = !0;
			}),
			onFocus: ez(e.onFocus, (e) => {
				let t = !C.current;
				if (e.target === e.currentTarget && t && !y) {
					let t = new CustomEvent(vW, yW);
					if (e.currentTarget.dispatchEvent(t), !t.defaultPrevented) {
						let e = S().filter((e) => e.focusable);
						FW([
							e.find((e) => e.active),
							e.find((e) => e.id === _),
							...e
						].filter(Boolean).map((e) => e.ref.current), f);
					}
				}
				C.current = !1;
			}),
			onBlur: ez(e.onBlur, () => b(!1))
		})
	});
}), AW = "RovingFocusGroupItem", jW = a.forwardRef((e, t) => {
	let { __scopeRovingFocusGroup: n, focusable: i = !0, active: o = !1, tabStopId: s, children: c, ...l } = e, u = oz(), d = s || u, f = DW(AW, n), p = f.currentTabStopId === d, m = SW(n), { onFocusableItemAdd: h, onFocusableItemRemove: g, currentTabStopId: _ } = f;
	return a.useEffect(() => {
		if (i) return h(), () => g();
	}, [
		i,
		h,
		g
	]), /* @__PURE__ */ r(xW.ItemSlot, {
		scope: n,
		id: d,
		focusable: i,
		active: o,
		children: /* @__PURE__ */ r(hW.span, {
			tabIndex: p ? 0 : -1,
			"data-orientation": f.orientation,
			...l,
			ref: t,
			onMouseDown: ez(e.onMouseDown, (e) => {
				i ? f.onItemFocus(d) : e.preventDefault();
			}),
			onFocus: ez(e.onFocus, () => f.onItemFocus(d)),
			onKeyDown: ez(e.onKeyDown, (e) => {
				if (e.key === "Tab" && e.shiftKey) {
					f.onItemShiftTab();
					return;
				}
				if (e.target !== e.currentTarget) return;
				let t = PW(e, f.orientation, f.dir);
				if (t !== void 0) {
					if (e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
					e.preventDefault();
					let n = m().filter((e) => e.focusable).map((e) => e.ref.current);
					if (t === "last") n.reverse();
					else if (t === "prev" || t === "next") {
						t === "prev" && n.reverse();
						let r = n.indexOf(e.currentTarget);
						n = f.loop ? IW(n, r + 1) : n.slice(r + 1);
					}
					setTimeout(() => FW(n));
				}
			}),
			children: typeof c == "function" ? c({
				isCurrentTabStop: p,
				hasTabStop: _ != null
			}) : c
		})
	});
});
jW.displayName = AW;
var MW = {
	ArrowLeft: "prev",
	ArrowUp: "prev",
	ArrowRight: "next",
	ArrowDown: "next",
	PageUp: "first",
	Home: "first",
	PageDown: "last",
	End: "last"
};
function NW(e, t) {
	return t === "rtl" ? e === "ArrowLeft" ? "ArrowRight" : e === "ArrowRight" ? "ArrowLeft" : e : e;
}
function PW(e, t, n) {
	let r = NW(e.key, n);
	if (!(t === "vertical" && ["ArrowLeft", "ArrowRight"].includes(r)) && !(t === "horizontal" && ["ArrowUp", "ArrowDown"].includes(r))) return MW[r];
}
function FW(e, t = !1) {
	let n = document.activeElement;
	for (let r of e) if (r === n || (r.focus({ preventScroll: t }), document.activeElement !== n)) return;
}
function IW(e, t) {
	return e.map((n, r) => e[(t + r) % e.length]);
}
var LW = OW, RW = jW;
//#endregion
//#region ../../node_modules/@radix-ui/react-tabs/node_modules/@radix-ui/react-slot/dist/index.mjs
/* @__NO_SIDE_EFFECTS__ */
function zW(e) {
	let t = /* @__PURE__ */ BW(e), n = a.forwardRef((e, n) => {
		let { children: i, ...o } = e, s = a.Children.toArray(i), c = s.find(HW);
		if (c) {
			let e = c.props.children, i = s.map((t) => t === c ? a.Children.count(e) > 1 ? a.Children.only(null) : a.isValidElement(e) ? e.props.children : null : t);
			return /* @__PURE__ */ r(t, {
				...o,
				ref: n,
				children: a.isValidElement(e) ? a.cloneElement(e, void 0, i) : null
			});
		}
		return /* @__PURE__ */ r(t, {
			...o,
			ref: n,
			children: i
		});
	});
	return n.displayName = `${e}.Slot`, n;
}
/* @__NO_SIDE_EFFECTS__ */
function BW(e) {
	let t = a.forwardRef((e, t) => {
		let { children: n, ...r } = e;
		if (a.isValidElement(n)) {
			let e = WW(n), i = UW(r, n.props);
			return n.type !== a.Fragment && (i.ref = t ? Mt(t, e) : e), a.cloneElement(n, i);
		}
		return a.Children.count(n) > 1 ? a.Children.only(null) : null;
	});
	return t.displayName = `${e}.SlotClone`, t;
}
var VW = Symbol("radix.slottable");
function HW(e) {
	return a.isValidElement(e) && typeof e.type == "function" && "__radixId" in e.type && e.type.__radixId === VW;
}
function UW(e, t) {
	let n = { ...t };
	for (let r in t) {
		let i = e[r], a = t[r];
		/^on[A-Z]/.test(r) ? i && a ? n[r] = (...e) => {
			let t = a(...e);
			return i(...e), t;
		} : i && (n[r] = i) : r === "style" ? n[r] = {
			...i,
			...a
		} : r === "className" && (n[r] = [i, a].filter(Boolean).join(" "));
	}
	return {
		...e,
		...n
	};
}
function WW(e) {
	let t = Object.getOwnPropertyDescriptor(e.props, "ref")?.get, n = t && "isReactWarning" in t && t.isReactWarning;
	return n ? e.ref : (t = Object.getOwnPropertyDescriptor(e, "ref")?.get, n = t && "isReactWarning" in t && t.isReactWarning, n ? e.props.ref : e.props.ref || e.ref);
}
//#endregion
//#region ../../node_modules/@radix-ui/react-tabs/node_modules/@radix-ui/react-primitive/dist/index.mjs
var GW = [
	"a",
	"button",
	"div",
	"form",
	"h2",
	"h3",
	"img",
	"input",
	"label",
	"li",
	"nav",
	"ol",
	"p",
	"select",
	"span",
	"svg",
	"ul"
].reduce((e, t) => {
	let n = /* @__PURE__ */ zW(`Primitive.${t}`), i = a.forwardRef((e, i) => {
		let { asChild: a, ...o } = e, s = a ? n : t;
		return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ r(s, {
			...o,
			ref: i
		});
	});
	return i.displayName = `Primitive.${t}`, {
		...e,
		[t]: i
	};
}, {}), KW = "Tabs", [qW, JW] = XU(KW, [TW]), YW = TW(), [XW, ZW] = qW(KW), QW = a.forwardRef((e, t) => {
	let { __scopeTabs: n, value: i, onValueChange: a, defaultValue: o, orientation: s = "horizontal", dir: c, activationMode: l = "automatic", ...u } = e, d = _W(c), [f, p] = cz({
		prop: i,
		onChange: a,
		defaultProp: o ?? "",
		caller: KW
	});
	return /* @__PURE__ */ r(XW, {
		scope: n,
		baseId: oz(),
		value: f,
		onValueChange: p,
		orientation: s,
		dir: d,
		activationMode: l,
		children: /* @__PURE__ */ r(GW.div, {
			dir: d,
			"data-orientation": s,
			...u,
			ref: t
		})
	});
});
QW.displayName = KW;
var $W = "TabsList", eG = a.forwardRef((e, t) => {
	let { __scopeTabs: n, loop: i = !0, ...a } = e, o = ZW($W, n);
	return /* @__PURE__ */ r(LW, {
		asChild: !0,
		...YW(n),
		orientation: o.orientation,
		dir: o.dir,
		loop: i,
		children: /* @__PURE__ */ r(GW.div, {
			role: "tablist",
			"aria-orientation": o.orientation,
			...a,
			ref: t
		})
	});
});
eG.displayName = $W;
var tG = "TabsTrigger", nG = a.forwardRef((e, t) => {
	let { __scopeTabs: n, value: i, disabled: a = !1, ...o } = e, s = ZW(tG, n), c = YW(n), l = aG(s.baseId, i), u = oG(s.baseId, i), d = i === s.value;
	return /* @__PURE__ */ r(RW, {
		asChild: !0,
		...c,
		focusable: !a,
		active: d,
		children: /* @__PURE__ */ r(GW.button, {
			type: "button",
			role: "tab",
			"aria-selected": d,
			"aria-controls": u,
			"data-state": d ? "active" : "inactive",
			"data-disabled": a ? "" : void 0,
			disabled: a,
			id: l,
			...o,
			ref: t,
			onMouseDown: ez(e.onMouseDown, (e) => {
				!a && e.button === 0 && e.ctrlKey === !1 ? s.onValueChange(i) : e.preventDefault();
			}),
			onKeyDown: ez(e.onKeyDown, (e) => {
				[" ", "Enter"].includes(e.key) && s.onValueChange(i);
			}),
			onFocus: ez(e.onFocus, () => {
				let e = s.activationMode !== "manual";
				!d && !a && e && s.onValueChange(i);
			})
		})
	});
});
nG.displayName = tG;
var rG = "TabsContent", iG = a.forwardRef((e, t) => {
	let { __scopeTabs: n, value: i, forceMount: o, children: s, ...c } = e, l = ZW(rG, n), u = aG(l.baseId, i), d = oG(l.baseId, i), f = i === l.value, p = a.useRef(f);
	return a.useEffect(() => {
		let e = requestAnimationFrame(() => p.current = !1);
		return () => cancelAnimationFrame(e);
	}, []), /* @__PURE__ */ r(fB, {
		present: o || f,
		children: ({ present: n }) => /* @__PURE__ */ r(GW.div, {
			"data-state": f ? "active" : "inactive",
			"data-orientation": l.orientation,
			role: "tabpanel",
			"aria-labelledby": u,
			hidden: !n,
			id: d,
			tabIndex: 0,
			...c,
			ref: t,
			style: {
				...e.style,
				animationDuration: p.current ? "0s" : void 0
			},
			children: n && s
		})
	});
});
iG.displayName = rG;
function aG(e, t) {
	return `${e}-trigger-${t}`;
}
function oG(e, t) {
	return `${e}-content-${t}`;
}
var sG = QW, cG = eG, lG = nG, uG = iG, dG = sG, fG = a.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ r(cG, {
	ref: n,
	className: z("inline-flex h-10 items-center justify-center rounded-lg bg-muted p-1 text-muted-foreground", e),
	...t
}));
fG.displayName = cG.displayName;
var pG = a.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ r(lG, {
	ref: n,
	className: z("inline-flex items-center justify-center whitespace-nowrap rounded-md px-3 py-1.5 text-sm font-medium font-body ring-offset-background transition-all", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2", "disabled:pointer-events-none disabled:opacity-50", "data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-sm", e),
	...t
}));
pG.displayName = lG.displayName;
var mG = a.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ r(uG, {
	ref: n,
	className: z("mt-2 ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2", e),
	...t
}));
mG.displayName = uG.displayName;
//#endregion
//#region src/styles/globals.module.css
var hG = "_visible_4w25o_1", gG = "_absolute_4w25o_1", _G = "_fixed_4w25o_1", vG = "_relative_4w25o_1", yG = "_block_4w25o_1", bG = "_flex_4w25o_1", xG = "_grid_4w25o_1", SG = "_transform_4w25o_1", CG = "_rounded_4w25o_1", wG = "_border_4w25o_1", TG = "_uppercase_4w25o_1", EG = "_italic_4w25o_1", DG = "_antialiased_4w25o_1", OG = "_outline_4w25o_1", kG = "_peer_4w25o_1", AG = "_exit_4w25o_1", jG = "_enter_4w25o_1", MG = "_dark_4w25o_8";
//#endregion
export { ZR as AreaChart, mn as Avatar, gn as AvatarFallback, hn as AvatarImage, xn as Badge, QR as BarChart, Cn as Button, JR as CHART_COLORS, Tn as Card, kn as CardContent, On as CardDescription, An as CardFooter, En as CardHeader, Dn as CardTitle, XR as ChartContainer, YR as ChartTooltip, KH as Dialog, YH as DialogClose, ZH as DialogContent, tU as DialogDescription, $H as DialogFooter, QH as DialogHeader, XH as DialogOverlay, JH as DialogPortal, eU as DialogTitle, qH as DialogTrigger, t as HelloServer, e as HelloServerView, nU as Input, sU as Label, $R as LineChart, mU as Separator, gU as Stat, VU as Switch, HU as Table, WU as TableBody, YU as TableCaption, JU as TableCell, GU as TableFooter, qU as TableHead, UU as TableHeader, KU as TableRow, dG as Tabs, mG as TabsContent, fG as TabsList, pG as TabsTrigger, gG as absolute, DG as antialiased, bn as badgeVariants, yG as block, wG as border, Sn as buttonVariants, wn as cardVariants, z as cn, MG as dark, jG as enter, AG as exit, _G as fixed, bG as flex, xG as grid, EG as italic, OG as outline, kG as peer, vG as relative, CG as rounded, hU as statVariants, SG as transform, TG as uppercase, hG as visible };
