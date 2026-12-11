 /*****************************************************************
 *
 * reveal.js-appearance for Reveal.js 
 * Version 1.4.6
 * 
 * @link
 * https://github.com/martinomagnifico/reveal.js-appearance
 * 
 * @author: Martijn De Jongh (Martino), martijn.de.jongh@gmail.com
 * https://github.com/martinomagnifico
 *
 * @license 
 * MIT
 * 
 * Copyright (C) 2026 Martijn De Jongh (Martino)
 *
 ******************************************************************/


// node_modules/reveal.js-plugintoolkit/dist/plugintoolkit.mjs
var e = Object.defineProperty, t = (t, n) => {
	let r = {};
	for (var i in t) e(r, i, {
		get: t[i],
		enumerable: !0
	});
	return n || e(r, Symbol.toStringTag, { value: "Module" }), r;
}, n = /* @__PURE__ */ t({
	isJSON: () => r,
	mergeDeep: () => s,
	toJSONString: () => i
}), r = (e) => {
	try {
		return JSON.parse(e) && !!e;
	} catch {
		return !1;
	}
}, i = (e) => {
	if (e == null) return "";
	if (r(e)) return e;
	if (typeof e == "object") return JSON.stringify(e, null, 2);
	if (typeof e == "string") {
		let t = e.replace(/[“”]/g, "\"").replace(/[‘’]/g, "'");
		if (r(t)) return t;
		let n = t.trim().replace(/'/g, "\"");
		return n.charAt(0) === "{" ? n : `{${n}}`;
	}
	return "";
}, a = (e) => {
	if (typeof e != "object" || !e) return !1;
	let t = Object.getPrototypeOf(e);
	return t === Object.prototype || t === null;
}, o = /* @__PURE__ */ new Set([
	"__proto__",
	"constructor",
	"prototype"
]), s = (...e) => {
	let t = {};
	for (let n of e) if (a(n)) for (let e of Object.keys(n)) {
		if (o.has(e)) continue;
		let r = n[e];
		t[e] = a(r) ? s(t[e], r) : r;
	}
	return t;
}, c = [
	".js",
	".min.js",
	".mjs"
], l = (() => {
	let e = import.meta;
	if (typeof e?.url == "string" && e.url !== "") return e.url;
	let t = typeof document < "u" ? document.currentScript : null;
	return t && "src" in t && t.src ? t.src : "";
})(), u = (e) => {
	let t = e.lastIndexOf("/");
	return t === -1 ? "" : e.slice(0, t + 1);
}, d = (e) => {
	let t = e.split(/[?#]/)[0];
	return t.slice(t.lastIndexOf("/") + 1);
}, f = (e, t) => c.some((n) => e === `${t}${n}`), ee = [
	/\/@fs\//,
	/\/@id\//,
	/\/\.vite\/deps\//,
	/[?&][vt]=/
], te = (e) => ee.some((t) => t.test(e)), p = (e) => {
	if (typeof document < "u") {
		let t = c.map((t) => `script[src$="${e}${t}"]`).join(", "), n = document.querySelector(t)?.getAttribute("src");
		if (n) return { directory: u(n) };
	}
	return l && !te(l) && f(d(l), e) ? { directory: u(l) } : { directory: null };
}, m = (e) => p(e).directory !== null, h = /* @__PURE__ */ new Map(), g = (e = "") => {
	let t = h.get(e);
	if (t) return t;
	let n = typeof window < "u", r = typeof document < "u", i = import.meta, a = !1;
	try {
		a = typeof module < "u" && !!module?.hot;
	} catch {}
	let o = !1;
	try {
		o = !!i?.hot;
	} catch {}
	let s = a || o, c = !1;
	try {
		c = i?.env?.DEV === !0;
	} catch {}
	let l = e !== "" && m(e), u = {
		hasResolvableSource: l,
		hasWindow: n,
		hasDocument: r,
		isBundled: !l,
		isDevelopment: s || c,
		hasHMR: s,
		isViteDev: c
	};
	return h.set(e, u), u;
}, _ = class {
	defaultConfig;
	pluginInit;
	pluginId;
	mergedConfig = null;
	userConfigData = null;
	data = {};
	constructor(e, t, n) {
		typeof e == "string" ? (this.pluginId = e, this.pluginInit = t, this.defaultConfig = n || {}) : (this.pluginId = e.id, this.pluginInit = e.init, this.defaultConfig = e.defaultConfig || {});
	}
	initializeConfig(e) {
		let t = this.defaultConfig, n = e.getConfig()[this.pluginId] || {};
		this.userConfigData = n, this.mergedConfig = s(t, n);
	}
	getCurrentConfig() {
		if (!this.mergedConfig) throw Error("Plugin configuration has not been initialized");
		return this.mergedConfig;
	}
	getData() {
		return Object.keys(this.data).length > 0 ? this.data : void 0;
	}
	get userConfig() {
		return this.userConfigData || {};
	}
	getEnvironmentInfo = () => g(this.pluginId);
	init(e) {
		if (this.initializeConfig(e), this.pluginInit) return this.pluginInit(this, e, this.getCurrentConfig());
	}
	createInterface(e = {}) {
		return {
			id: this.pluginId,
			init: (e) => this.init(e),
			getConfig: () => this.getCurrentConfig(),
			getData: () => this.getData(),
			...e
		};
	}
}, v = "data-css-id", y = (e, t) => new Promise((n, r) => {
	let i = document.createElement("link");
	i.rel = "stylesheet", i.href = t, i.setAttribute(v, e);
	let a = setTimeout(() => {
		i.parentNode && i.parentNode.removeChild(i), r(/* @__PURE__ */ Error(`[${e}] Timeout loading CSS from: ${t}`));
	}, 5e3);
	i.onload = () => {
		clearTimeout(a), n();
	}, i.onerror = () => {
		clearTimeout(a), i.parentNode && i.parentNode.removeChild(i), r(/* @__PURE__ */ Error(`[${e}] Failed to load CSS from: ${t}`));
	}, document.head.appendChild(i);
}), b = (e) => document.querySelectorAll(`[${v}="${e}"]`).length > 0, x = 1e4, S = (e) => new Promise((t) => {
	if (C(e)) return t(!0);
	if (typeof MutationObserver > "u") return t(!1);
	let n = !1, r = (e) => {
		n || (n = !0, i.disconnect(), clearTimeout(o), window.removeEventListener("load", a), t(e));
	}, i = new MutationObserver(() => {
		C(e) && r(!0);
	});
	i.observe(document.documentElement, {
		childList: !0,
		subtree: !0,
		attributeFilter: ["href", "rel"]
	});
	let a = () => requestAnimationFrame(() => r(C(e)));
	document.readyState === "complete" ? a() : window.addEventListener("load", a, { once: !0 });
	let o = setTimeout(() => r(C(e)), x);
}), C = (e) => {
	if (b(e)) return !0;
	try {
		return window.getComputedStyle(document.documentElement).getPropertyValue(`--cssimported-${e}`).trim() !== "";
	} catch {
		return !1;
	}
}, w = ((e) => new Proxy(e, { get: (e, t) => {
	if (t in e) return e[t];
	let n = t.toString();
	if (typeof console[n] == "function") return (...t) => {
		e.debugLog(n, ...t);
	};
} }))(new class {
	debugMode = !1;
	label = "DEBUG";
	groupDepth = 0;
	pending = null;
	emit(e, t) {
		if (this.pending) {
			this.pending.push([e, t]);
			return;
		}
		let n = typeof e == "function" ? e : console[e];
		typeof n == "function" && n.call(console, ...t);
	}
	flush() {
		let e = this.pending;
		if (this.pending = null, e) for (let [t, n] of e) this.emit(t, n);
	}
	initialize(e, t = "DEBUG") {
		this.debugMode = e, this.label = t;
	}
	group = (...e) => {
		this.debugMode && this.groupDepth === 0 && !this.pending && (this.pending = []), this.debugLog("group", ...e), this.groupDepth++;
	};
	groupCollapsed = (...e) => {
		this.debugMode && this.groupDepth === 0 && !this.pending && (this.pending = []), this.debugLog("groupCollapsed", ...e), this.groupDepth++;
	};
	groupEnd = () => {
		this.groupDepth > 0 && (this.groupDepth--, this.debugLog("groupEnd"), this.groupDepth === 0 && this.flush());
	};
	error = (...e) => {
		let t = this.debugMode;
		this.debugMode = !0, this.formatAndLog(console.error, e), this.debugMode = t;
	};
	table = (e, t, n) => {
		if (this.debugMode) try {
			typeof e == "string" && t !== void 0 && typeof t != "string" ? (this.groupDepth === 0 ? this.emit("log", [`[${this.label}]: ${e}`]) : this.emit("log", [e]), n ? this.emit("table", [t, n]) : this.emit("table", [t])) : (this.groupDepth === 0 && this.emit("log", [`[${this.label}]: Table data`]), typeof t == "object" && Array.isArray(t) ? this.emit("table", [e, t]) : this.emit("table", [e]));
		} catch (t) {
			this.emit("error", [`[${this.label}]: Error showing table:`, t]), this.emit("log", [`[${this.label}]: Raw data:`, e]);
		}
	};
	formatAndLog = (e, t) => {
		if (this.debugMode) try {
			this.groupDepth > 0 ? this.emit(e, t) : t.length > 0 && typeof t[0] == "string" ? this.emit(e, [`[${this.label}]: ${t[0]}`, ...t.slice(1)]) : this.emit(e, [`[${this.label}]:`, ...t]);
		} catch (e) {
			this.emit("error", [`[${this.label}]: Error in logging:`, e]), this.emit("log", [`[${this.label}]: Original log data:`, ...t]);
		}
	};
	debugLog(e, ...t) {
		let n = console[e];
		!this.debugMode && e !== "error" || typeof n != "function" || (e === "group" || e === "groupCollapsed" ? t.length > 0 && typeof t[0] == "string" ? this.emit(e, [`[${this.label}]: ${t[0]}`, ...t.slice(1)]) : this.emit(e, [`[${this.label}]:`, ...t]) : e === "groupEnd" ? this.emit(e, []) : e === "table" ? t.length === 1 ? this.table(t[0]) : t.length === 2 ? (t[0], this.table(t[0], t[1])) : t.length >= 3 && this.table(t[0], t[1], t[2]) : this.groupDepth > 0 ? this.emit(e, t) : t.length > 0 && typeof t[0] == "string" ? this.emit(e, [`[${this.label}]: ${t[0]}`, ...t.slice(1)]) : this.emit(e, [`[${this.label}]:`, ...t]));
	}
}()), T = /* @__PURE__ */ new Set(), E = (e, t) => {
	let n = `${e}::${t}`;
	T.has(n) || (T.add(n), console.warn(`[${e}] ${t}`));
}, ne = (e) => [`dist/plugin/${e}/${e}.css`, `plugin/${e}/${e}.css`], D = (e) => typeof e == "string" && e.trim() !== "", O = async (e, t) => {
	let { cssautoload: n, csspath: r, debug: i = !1 } = t;
	if (n === !1 || r === !1) return i && console.log(`[${e}] CSS loading is switched off`), { status: "skipped" };
	if (D(r)) {
		let t = r.trim(), n = C(e), a = n && !!document.querySelector(`[data-css-id="${e}"]`);
		try {
			return await y(e, t), i && console.log(`[${e}] CSS loaded from: ${t}`), n && E(e, `Loaded CSS from ${t}, but a stylesheet for this plugin was already on the page (${a ? "a tagged <link>" : "an import or inline <style>"}) — csspath adds one, it cannot remove one. Both are live and the cascade decides. Remove the other import or <link>, or drop csspath.`), {
				status: "loaded",
				path: t
			};
		} catch {
			return console.warn(`[${e}] Could not load CSS from: ${t}`), {
				status: "failed",
				path: t
			};
		}
	}
	if (C(e)) return i && console.log(`[${e}] CSS is already imported, skipping`), { status: "present" };
	let { directory: a } = p(e);
	if (a !== null || n === !0) {
		let t = [...a === null ? [] : [`${a}${e}.css`], ...ne(e)].filter((e, t, n) => n.indexOf(e) === t);
		for (let n of t) try {
			return await y(e, n), i && console.log(`[${e}] CSS loaded from: ${n}`), {
				status: "loaded",
				path: n
			};
		} catch {
			i && console.log(`[${e}] No CSS at: ${n}`);
		}
		return console.warn(`[${e}] Could not load CSS. Tried: ${t.join(", ")}. Import the stylesheet yourself, or set csspath to where it is.`), { status: "failed" };
	}
	return S(e).then((t) => {
		t || E(e, `CSS could not be autoloaded here, because the plugin is part of a bundle. Import it once in your own code: import 'reveal.js-${e}/${e}.css'`);
	}), { status: "advised" };
};
async function re(e, t) {
	if ("getEnvironmentInfo" in e && t) {
		let n = e, r = n.userConfig, i = "cssautoload" in r && r.cssautoload !== "auto" ? t.cssautoload : void 0;
		return O(n.pluginId, {
			...t,
			cssautoload: i
		});
	}
	let { id: n, cssautoload: r, csspath: i, debug: a } = e;
	return O(n, {
		cssautoload: r === "auto" ? void 0 : r,
		csspath: i,
		debug: a
	});
}
var k = /* @__PURE__ */ t({
	SectionType: () => A,
	getSectionType: () => oe,
	getStack: () => ae,
	isHorizontal: () => ie,
	isSection: () => j,
	isStack: () => M,
	isVertical: () => N
}), A = /* @__PURE__ */ function(e) {
	return e.HORIZONTAL = "horizontal", e.STACK = "stack", e.VERTICAL = "vertical", e.INVALID = "invalid", e;
}({}), j = (e) => e instanceof HTMLElement && e.tagName === "SECTION", M = (e) => j(e) ? Array.from(e.children).some((e) => e instanceof HTMLElement && e.tagName === "SECTION") : !1, N = (e) => j(e) ? e.parentElement instanceof HTMLElement && e.parentElement.tagName === "SECTION" : !1, ie = (e) => j(e) && !N(e) && !M(e), ae = (e) => {
	if (!j(e)) return null;
	if (N(e)) {
		let t = e.parentElement;
		if (t instanceof HTMLElement && M(t)) return t;
	}
	return null;
}, oe = (e) => j(e) ? N(e) ? "vertical" : M(e) ? "stack" : "horizontal" : "invalid", se = /* @__PURE__ */ t({
	copyDataAttributes: () => ce,
	createNode: () => le
}), ce = (e, t, n) => {
	for (let r of Array.from(e.attributes)) r.nodeName.startsWith("data") && (!n || r.nodeName !== n) && t.setAttribute(r.nodeName, r.nodeValue || "");
}, le = (e) => document.createRange().createContextualFragment(e).firstElementChild, P = /* @__PURE__ */ t({
	ENTRANCE_ATTRIBUTE: () => L,
	IN_EVENT: () => I,
	SHOWN_EVENT: () => F,
	announce: () => ue,
	markPending: () => W,
	pendingAround: () => G,
	reset: () => de,
	stateOf: () => V,
	whenShown: () => fe
}), F = "entranceshown", I = "entrancein", L = "data-entrance", R = {
	pending: 0,
	shown: 1,
	in: 2
}, z = Symbol.for("reveal.js-plugintoolkit.entranceTimers"), B = () => typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
function V(e) {
	let t = e.getAttribute(L);
	return t === "pending" || t === "shown" || t === "in" ? t : null;
}
function H(e, t) {
	if (e.setAttribute(L, t), t === "pending") return;
	let n = {
		element: e,
		state: t
	};
	e.dispatchEvent(new CustomEvent(t === "shown" ? F : I, {
		bubbles: !0,
		detail: n
	}));
}
function U(e) {
	for (let t of e[z] ?? []) window.clearTimeout(t);
	delete e[z];
}
function W(e) {
	U(e), H(e, "pending");
}
function ue(e, t) {
	U(e);
	let n = Math.max(0, t.delay ?? 0), r = Math.max(0, t.duration), i = Number.parseFloat(e.dataset.entranceAt ?? ""), a = Number.isFinite(i) ? Math.min(1, Math.max(0, i)) : .5;
	H(e, "pending"), e[z] = [window.setTimeout(() => H(e, "shown"), n + r * a), window.setTimeout(() => {
		V(e) === "pending" && H(e, "shown"), H(e, "in"), delete e[z];
	}, n + r)];
}
function de(e) {
	W(e);
}
function G(e, t = "shown") {
	let n = [];
	for (let r = e; r && r.tagName !== "SECTION"; r = r.parentElement) {
		let e = V(r);
		e && R[e] < R[t] && n.push(r);
	}
	return n;
}
function fe(e, t = "shown", n) {
	if (n?.aborted) return Promise.resolve(!1);
	if (B()) return Promise.resolve(!0);
	let r = G(e, t);
	return r.length ? new Promise((i) => {
		let a = () => {
			G(e, t).length || (s(), i(!0));
		}, o = () => {
			s(), i(!1);
		}, s = () => {
			for (let e of r) e.removeEventListener(F, a), e.removeEventListener(I, a);
			n?.removeEventListener("abort", o);
		};
		for (let e of r) e.addEventListener(F, a), e.addEventListener(I, a);
		n?.addEventListener("abort", o);
	}) : Promise.resolve(!0);
}
// src/plugin/js/config.ts
var pe = {
	baseclass: "animate__animated",
	hideagain: !0,
	delay: 300,
	appearevent: "slidetransitionend",
	autoappear: !1,
	autoelements: !1,
	appearparents: !1,
	initdelay: 0,
	cssautoload: !0,
	csspath: "",
	compatibility: !1,
	compatibilitybaseclass: "animated"
};
// src/plugin/js/consts.ts
function me(e, t, n) {
	let r = {
		baseclass: e,
		compatibilitybaseclass: t,
		fragmentSelector: ".fragment",
		fragmentClass: "fragment",
		speedClasses: [
			"slower",
			"slow",
			"fast",
			"faster"
		],
		animatecss: "[class^=\"animate__\"],[class*=\" animate__\"]",
		eventnames: [
			"ready",
			"slidechanged",
			"slidetransitionend",
			"autoanimate",
			"overviewhidden"
		]
	};
	return r.speedClasses = [...r.speedClasses, ...r.speedClasses.map((e) => `animate__${e}`)], n && (r.animatecss = ".backInDown, .backInLeft, .backInRight, .backInUp, .bounceIn, .bounceInDown, .bounceInLeft, .bounceInRight, .bounceInUp, .fadeIn, .fadeInDown, .fadeInDownBig, .fadeInLeft, .fadeInLeftBig, .fadeInRight, .fadeInRightBig, .fadeInUp, .fadeInUpBig, .fadeInTopLeft, .fadeInTopRight, .fadeInBottomLeft, .fadeInBottomRight, .flipInX, .flipInY, .lightSpeedInRight, .lightSpeedInLeft, .rotateIn, .rotateInDownLeft, .rotateInDownRight, .rotateInUpLeft, .rotateInUpRight, .jackInTheBox, .rollIn, .zoomIn, .zoomInDown, .zoomInLeft, .zoomInRight, .zoomInUp, .slideInDown, .slideInLeft, .slideInRight, .slideInUp, .skidLeft, .skidLeftBig, .skidRight, .skidRightBig, .shrinkIn, .shrinkInBlur", r.baseclass = t), r;
}
// src/plugin/js/functions/parse-auto-elements.ts
var he = (e) => {
	let t = document.createElement("textarea");
	return t.innerHTML = e, t.value;
}, K = (e, t = !1) => {
	if (!e) return null;
	if (typeof e == "object" && e && !Array.isArray(e)) return e;
	if (typeof e == "boolean") return null;
	if (typeof e == "string") try {
		let r = t ? he(e) : e;
		return JSON.parse(n.toJSONString(r));
	} catch (t) {
		return w.log(`Error parsing autoelements: ${t} (${e})`), null;
	}
	return null;
}, ge = (e) => typeof e == "object" && !!e, _e = (e, t, r) => {
	let i = null, a = null;
	if (t.autoappear && t.autoelements && (a = K(t.autoelements, !1)), e instanceof HTMLElement && e.hasAttribute("data-autoappear")) {
		let t = e.dataset.autoappear;
		if (t === "auto" || t === "" || t === "true") i = a;
		else {
			let e = K(t || "", !0);
			i = a && e ? {
				...a,
				...e
			} : e || a;
		}
	} else a && (i = a);
	if (i) try {
		let t = JSON.parse(n.toJSONString(i));
		for (let [n, i] of Object.entries(t)) {
			let t = Array.from(e.querySelectorAll(n)).filter((e) => {
				if (r.includes(e)) return !1;
				for (let t of r) if (t.contains(e) && t !== e) return !1;
				return !0;
			});
			if (t.length === 0) continue;
			let a = null, o = 0;
			for (let e = 0; e < t.length; e++) {
				let n = t[e], s = n.parentElement;
				s !== a && (a = s, o = 0), r.push(n);
				let c = [], l = null, u = !1, d = null, f = null;
				if (Array.isArray(i)) c = String(i[0]).split(/[ ,]+/), l = i[1] === void 0 ? null : String(i[1]);
				else if (typeof i == "string") c = i.split(/[ ,]+/);
				else if (ge(i)) {
					if (i.class || i.animation) {
						let e = i.animation || i.class;
						c = String(e).split(/[ ,]+/);
					}
					i.speed && (u = String(i.speed), u.includes("animate__") || (u = `animate__${u}`)), i.delay !== void 0 && (l = String(i.delay)), i.split !== void 0 && (d = String(i.split)), i["container-delay"] !== void 0 && (f = String(i["container-delay"]));
				}
				c.length > 0 && n.classList.add(...c), u && n.classList.add(u), n instanceof HTMLElement && (d ? (l && (n.dataset.delay = l), f && (n.dataset.containerDelay = f), n.dataset.split = d) : f && o === 0 ? n.dataset.delay = f : l && o > 0 && !n.dataset.delay && (n.dataset.delay = l)), o++;
			}
		}
	} catch (e) {
		w.log(t, `Error processing auto animations: ${e}`);
	}
};
// src/plugin/js/functions/add-base-class.ts
function ve(e, t) {
	e.classList.contains(t.baseclass) || e.classList.add(t.baseclass), e.classList.contains(t.fragmentClass) && e.classList.add("custom");
}
// src/plugin/js/functions/add-delay.ts
function ye(e, t) {
	let n = 0;
	e.forEach((e, r) => {
		if (!(e instanceof HTMLElement && e.style.animationDelay) && (r === 0 && e instanceof HTMLElement && e.dataset.delay || r !== 0)) {
			let r = t.delay;
			if (e instanceof HTMLElement && e.dataset && e.dataset.delay) {
				let t = Number.parseInt(e.dataset.delay, 10);
				Number.isNaN(t) || (r = t);
			}
			n += r, e instanceof HTMLElement && (e.style.setProperty("animation-delay", `${n}ms`), e.removeAttribute("data-delay"));
		}
	});
}
// src/plugin/js/functions/convert-to-spans.ts
function be(e, t) {
	let n = !1, r = " ";
	if (e.textContent?.trim() && (t === "words" ? n = e.textContent.trim().split(/\s+/) || [] : t === "letters" && (n = e.textContent.trim().split("") || [], r = ""), n && n.length > 0)) {
		let t = Array.from(e.classList).filter((e) => e.startsWith("animate__")), i = n.map((n, r) => {
			let i = document.createElement("span");
			i.textContent = n === " " ? "\xA0" : n, e.dataset.delay && r !== 0 && (i.dataset.delay = e.dataset.delay), e.dataset.containerDelay && r === 0 && (i.dataset.delay = e.dataset.containerDelay);
			for (let e = 0; e < t.length; e++) i.classList.add(t[e]);
			return i.outerHTML;
		}).join(r);
		e.classList.add("wordchargroup");
		for (let n = 0; n < t.length; n++) e.classList.remove(t[n]);
		e.removeAttribute("data-delay"), e.removeAttribute("data-split"), e.removeAttribute("data-container-delay"), e.innerHTML = i;
	}
}
// src/plugin/js/functions/fix-list-item.ts
function q(e, t) {
	let n = e.parentNode;
	if (n) {
		for (let t of Array.from(n.children)) if (t !== e && t.dataset.appearParent) return;
		n instanceof Element && (n.classList.value = e.classList.value, se.copyDataAttributes(e, n, "data-appear-parent"), n.innerHTML = e.innerHTML, t && n.classList.add(t));
	}
}
function xe(e, t, n) {
	let r = n.baseclass;
	e.hasAttribute("data-appear-parent") && q(e, r), t.appearparents && e.parentNode && e.parentNode instanceof Element && e.tagName === "SPAN" && e.parentNode.tagName === "LI" && e.outerHTML.length === e.parentNode.innerHTML.length && q(e);
}
// src/plugin/js/functions/get-appearance-arrays.ts
var Se = (e, t, n) => Array.from(n.querySelectorAll(`.${e}`)).filter((e) => !e.closest(`.${t}`)), Ce = (e, t, n) => Array.from(n.querySelectorAll(`.${e}`)).filter((e) => e.closest(`.${t}`) === n), we = (e, t, n) => {
	if (!t) return !1;
	let r = [Se(t, n, e), ...Array.from(e.querySelectorAll(`.${n}`)).map((e) => Ce(t, n, e))];
	return r.some((e) => e.length > 0) ? r : !1;
}, { reset: Te } = P;
function Ee(e) {
	return {
		from: e.fromSlide || e.previousSlide || null,
		to: e.toSlide || e.currentSlide || null
	};
}
function De(e, t) {
	e.dataset.appearevent && e.dataset.appearevent === "auto" && (e.dataset.appearevent = "autoanimate");
	let n = t.appearevent;
	return n === "auto" && (n = "autoanimate"), e.dataset.appearevent || n;
}
function J(e) {
	let t = [e, e.parentElement?.matches("section.stack") ? e.parentElement : null].flatMap((e) => e ? e.getAnimations() : []).filter((e) => e.playState === "running");
	return Promise.all(t.map((e) => e.finished.catch(() => void 0)));
}
function Y(e, t, n) {
	let r = e?.dataset.transition ?? n, i = r.split(" ").find((e) => e.endsWith(`-${t}`));
	return i ? i.slice(0, -t.length - 1) : r;
}
function Oe(e, t) {
	let n = String(t.getConfig().transition ?? "slide");
	return Y(e.to, "in", n) === "none" && Y(e.from, "out", n) === "none";
}
function X(e, t) {
	t.hideagain && e.from?.dataset.appearanceCanStart && e.from.removeAttribute("data-appearance-can-start");
}
function Z(e, t, n) {
	if (t.hideagain && e?.from) {
		let t = e.from.querySelectorAll(n.animatecss);
		if (t) for (let e of t) e.classList.remove("animationended"), e instanceof HTMLElement && e.dataset.entrance && Te(e);
		let r = e.from.querySelectorAll(".fragment.visible");
		if (r) for (let e of r) e.classList.remove("animationended");
	}
}
function ke(e, t, n, r, i) {
	let a = r.getViewportElement().classList.contains("reveal-scroll"), o = e.type, s = Ee(e);
	if (s.to) {
		if (o === "ready") {
			let e = s.to.dataset.initdelay ? parseInt(s.to.dataset.initdelay, 10) : t.initdelay || 0;
			i.value && e > 0 ? setTimeout(() => {
				s.to && (s.to.dataset.appearanceCanStart = "true"), i.value = !1;
			}, e) : (s.to.dataset.appearanceCanStart = "true", i.value = !1);
		}
		let c = De(s.to, t), l = o === "slidetransitionend" || o === "slidechanged" && !a && Oe(s, r);
		if (o === c || l && (c === "slidetransitionend" || c === "autoanimate")) {
			let e = s.to;
			l ? J(e).then(() => {
				r.getCurrentSlide() === e && (e.dataset.appearanceCanStart = "true");
			}) : e.dataset.appearanceCanStart = "true";
		}
		a && o === "slidechanged" && (X(s, t), Z(s, t, n), setTimeout(() => {
			s.to && (s.to.dataset.appearanceCanStart = "true");
		}, t.delay)), l && (X(s, t), Z(s, t, n)), o === "slidechanged" && document.body.dataset.exitoverview ? (X(s, t), s.to.dataset.appearanceCanStart = "true") : o === "overviewhidden" && (document.body.dataset.exitoverview = "true", setTimeout(() => {
			document.body.removeAttribute("data-exitoverview");
		}, 500), e.currentSlide && (X(s, t), s.to.dataset.appearanceCanStart = "true"));
	}
}
// src/plugin/js/main.ts
var { announce: Q, markPending: Ae, reset: je } = P, Me = (e) => e.endsWith("ms") ? Number.parseFloat(e) : Number.parseFloat(e) * 1e3 || 0, Ne = class e {
	deck;
	viewport;
	slides;
	options;
	consts;
	sections;
	regularSections;
	appearances;
	isInitialLoad;
	constructor(e, t) {
		this.deck = e, this.options = t, this.isInitialLoad = !0, this.viewport = e.getViewportElement(), this.slides = e.getSlidesElement(), this.consts = me(t.baseclass, t.compatibilitybaseclass, t.compatibility), this.sections = this.slides.querySelectorAll("section"), this.regularSections = Array.from(this.sections).filter((e) => !k.isStack(e)), this.appearances = [], /receiver/i.test(window.location.search) && this.viewport.classList.add("sv");
	}
	async prepareElements() {
		this.appearances = Array.from(this.slides.querySelectorAll(this.consts.animatecss));
		for (let e of this.regularSections) _e(e, this.options, this.appearances);
		for (let e of this.appearances) xe(e, this.options, this.consts), ve(e, this.consts), e instanceof HTMLElement && !this.viewport.classList.contains("sv") && Ae(e), e instanceof HTMLElement && e.dataset.split && be(e, e.dataset.split);
		for (let e of this.regularSections) {
			let t = we(e, this.consts.baseclass, this.consts.fragmentClass);
			if (t) for (let e of t) ye(e, this.options);
		}
	}
	setupEventListeners() {
		w.log("Options:", this.options), w.log("Setting up event listeners");
		let e = { value: this.isInitialLoad };
		for (let t of this.consts.eventnames) w.log(`Adding listener for ${t} event`), this.deck.on(t, (t) => {
			ke(t, this.options, this.consts, this.deck, e), this.isInitialLoad = e.value;
		});
		this.viewport.addEventListener("animationstart", (e) => {
			let t = e.target;
			t instanceof HTMLElement && t.classList.contains(this.consts.baseclass) && Q(t, { duration: Me(getComputedStyle(t).animationDuration) });
		}), this.viewport.addEventListener("animationend", (e) => {
			e.target.classList.add("animationended");
		}), this.viewport.addEventListener("autoanimate", (e) => {
			w.log("Autoanimate event triggered:", e);
			let t = e.toSlide?.querySelectorAll(`.${this.consts.baseclass}[data-auto-animate-target]:not([data-auto-animate-target="unmatched"])`);
			for (let e of t ?? []) e.dataset.entrance && Q(e, { duration: 0 });
		}), this.viewport.addEventListener("fragmenthidden", (e) => {
			let t = e;
			if (t.fragment) {
				t.fragment.classList.remove("animationended");
				let e = t.fragment.querySelectorAll(".animationended");
				for (let t of e) t.classList.remove("animationended");
				for (let e of [t.fragment, ...t.fragment.querySelectorAll(this.consts.animatecss)]) e.dataset.entrance && je(e);
			}
		});
	}
	static async create(t, n) {
		let r = new e(t, n);
		return await r.prepareElements(), r.setupEventListeners(), r;
	}
}, $ = "appearance", Pe = async (e, t, n) => {
	w && n.debug && w.initialize(!0, $), await re(e, n), await Ne.create(t, n);
}, Fe = () => new _($, Pe, pe).createInterface();
export { Fe as default };
