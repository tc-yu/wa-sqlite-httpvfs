import { FacadeVFS as e } from "wa-sqlite/src/FacadeVFS.js";
import * as t from "wa-sqlite";
// node_modules/.pnpm/lru-cache@11.5.4/node_modules/lru-cache/dist/esm/browser/index.min.js
var n = { hasSubscribers: !1 }, r = n, i = n, a = typeof performance == "object" && performance && typeof performance.now == "function" ? performance : Date, o = () => r.hasSubscribers || i.hasSubscribers, s = /* @__PURE__ */ new Set(), c = typeof process == "object" && process ? process : {}, l = (e, t, n, r) => {
	typeof c.emitWarning == "function" ? c.emitWarning(e, t, n, r) : console.error(`[${n}] ${t}: ${e}`);
}, u = (e) => !s.has(e), d = (e) => !!e && e === Math.floor(e) && e > 0 && isFinite(e), f = (e) => d(e) ? e <= 256 ? Uint8Array : e <= 2 ** 16 ? Uint16Array : e <= 2 ** 32 ? Uint32Array : e <= 2 ** 53 - 1 ? p : null : null, p = class extends Array {
	constructor(e) {
		super(e), this.fill(0);
	}
}, m = class e {
	heap;
	length;
	static #e = !1;
	static create(t) {
		let n = f(t);
		if (!n) return [];
		e.#e = !0;
		let r = new e(t, n);
		return e.#e = !1, r;
	}
	constructor(t, n) {
		if (!e.#e) throw TypeError("instantiate Stack using Stack.create(n)");
		this.heap = new n(t), this.length = 0;
	}
	push(e) {
		this.heap[this.length++] = e;
	}
	pop() {
		return this.heap[--this.length];
	}
}, h = class e {
	#e;
	#t;
	#n;
	#r;
	#i;
	#a;
	#o;
	#s;
	get perf() {
		return this.#s;
	}
	ttl;
	ttlResolution;
	ttlAutopurge;
	updateAgeOnGet;
	updateAgeOnHas;
	allowStale;
	noDisposeOnSet;
	noUpdateTTL;
	maxEntrySize;
	sizeCalculation;
	noDeleteOnFetchRejection;
	noDeleteOnStaleGet;
	allowStaleOnFetchAbort;
	allowStaleOnFetchRejection;
	ignoreFetchAbort;
	backgroundFetchSize;
	#c;
	#l = 0;
	#u;
	#d;
	#f;
	#p;
	#m;
	#h;
	#g;
	#_;
	#v;
	#y;
	#b;
	#x;
	#S;
	#C;
	#w;
	#T;
	#E;
	#D;
	static unsafeExposeInternals(e) {
		return {
			starts: e.#x,
			ttls: e.#S,
			autopurgeTimers: e.#C,
			sizes: e.#b,
			keyMap: e.#d,
			keyList: e.#f,
			valList: e.#p,
			next: e.#m,
			prev: e.#h,
			get head() {
				return e.#g;
			},
			get tail() {
				return e.#_;
			},
			free: e.#v,
			isBackgroundFetch: (t) => e.#G(t),
			backgroundFetch: (t, n, r, i) => e.#W(t, n, r, i),
			moveToTail: (t) => e.#Z(t),
			indexes: (t) => e.#L(t),
			rindexes: (t) => e.#R(t),
			isStale: (t) => e.#M(t)
		};
	}
	get max() {
		return this.#e;
	}
	get maxSize() {
		return this.#t;
	}
	get calculatedSize() {
		return this.#u;
	}
	get size() {
		return this.#c;
	}
	get fetchMethod() {
		return this.#a;
	}
	get memoMethod() {
		return this.#o;
	}
	get dispose() {
		return this.#n;
	}
	get onInsert() {
		return this.#r;
	}
	get disposeAfter() {
		return this.#i;
	}
	constructor(t) {
		let { max: n = 0, ttl: r, ttlResolution: i = 1, ttlAutopurge: o, updateAgeOnGet: c, updateAgeOnHas: p, allowStale: h, dispose: g, onInsert: _, disposeAfter: v, noDisposeOnSet: y, noUpdateTTL: b, maxSize: x = 0, maxEntrySize: S = 0, sizeCalculation: C, fetchMethod: w, memoMethod: T, noDeleteOnFetchRejection: E, noDeleteOnStaleGet: D, allowStaleOnFetchRejection: O, allowStaleOnFetchAbort: k, ignoreFetchAbort: A, backgroundFetchSize: j = 1, perf: M } = t;
		if (j !== 0 && !d(j)) throw TypeError("backgroundFetchSize must be a nonnegative integer");
		if (this.backgroundFetchSize = j, M !== void 0 && typeof M?.now != "function") throw TypeError("perf option must have a now() method if specified");
		if (this.#s = M ?? a, n !== 0 && !d(n)) throw TypeError("max option must be a nonnegative integer");
		let N = n ? f(n) : Array;
		if (!N) throw Error("invalid max value: " + n);
		if (this.#e = n, this.#t = x, this.maxEntrySize = S || this.#t, this.sizeCalculation = C, this.sizeCalculation) {
			if (!this.#t && !this.maxEntrySize) throw TypeError("cannot set sizeCalculation without setting maxSize or maxEntrySize");
			if (typeof this.sizeCalculation != "function") throw TypeError("sizeCalculation set to non-function");
		}
		if (T !== void 0 && typeof T != "function") throw TypeError("memoMethod must be a function if defined");
		if (this.#o = T, w !== void 0 && typeof w != "function") throw TypeError("fetchMethod must be a function if specified");
		if (this.#a = w, this.#T = !!w, this.#d = /* @__PURE__ */ new Map(), this.#f = Array.from({ length: n }).fill(void 0), this.#p = Array.from({ length: n }).fill(void 0), this.#m = new N(n), this.#h = new N(n), this.#g = 0, this.#_ = 0, this.#v = m.create(n), this.#c = 0, this.#u = 0, typeof g == "function" && (this.#n = g), typeof _ == "function" && (this.#r = _), typeof v == "function" ? (this.#i = v, this.#y = []) : (this.#i = void 0, this.#y = void 0), this.#w = !!this.#n, this.#D = !!this.#r, this.#E = !!this.#i, this.noDisposeOnSet = !!y, this.noUpdateTTL = !!b, this.noDeleteOnFetchRejection = !!E, this.allowStaleOnFetchRejection = !!O, this.allowStaleOnFetchAbort = !!k, this.ignoreFetchAbort = !!A, this.maxEntrySize !== 0) {
			if (this.#t !== 0 && !d(this.#t)) throw TypeError("maxSize must be a positive integer if specified");
			if (!d(this.maxEntrySize)) throw TypeError("maxEntrySize must be a positive integer if specified");
			this.#N();
		}
		if (this.allowStale = !!h, this.noDeleteOnStaleGet = !!D, this.updateAgeOnGet = !!c, this.updateAgeOnHas = !!p, this.ttlResolution = d(i) || i === 0 ? i : 1, this.ttlAutopurge = !!o, this.ttl = r || 0, this.ttl) {
			if (!d(this.ttl)) throw TypeError("ttl must be a positive integer if specified");
			this.#O();
		}
		if (this.#e === 0 && this.ttl === 0 && this.#t === 0) throw TypeError("At least one of max, maxSize, or ttl is required");
		if (!this.ttlAutopurge && !this.#e && !this.#t) {
			let t = "LRU_CACHE_UNBOUNDED";
			u(t) && (s.add(t), l("TTL caching without ttlAutopurge, max, or maxSize can result in unbounded memory consumption.", "UnboundedCacheWarning", t, e));
		}
	}
	getRemainingTTL(e) {
		return this.#d.has(e) ? 1 / 0 : 0;
	}
	#O() {
		let e = new p(this.#e), t = new p(this.#e);
		this.#S = e, this.#x = t;
		let n = this.ttlAutopurge ? Array.from({ length: this.#e }) : void 0;
		this.#C = n, this.#j = (n, i, a = this.#s.now()) => {
			t[n] = i === 0 ? 0 : a, e[n] = i, r(n, i);
		}, this.#k = (n) => {
			t[n] = e[n] === 0 ? 0 : this.#s.now(), r(n, e[n]);
		};
		let r = this.ttlAutopurge ? (e, t) => {
			if (n?.[e] && (clearTimeout(n[e]), n[e] = void 0), t && t !== 0 && n) {
				let i = Math.min(t + 1, 0x7fffffff), a = setTimeout(() => {
					this.#M(e) ? (this.#Q(this.#f[e], "expire"), n[e] = void 0) : r(e, o(e) || 1);
				}, i);
				a.unref && a.unref(), n[e] = a;
			}
		} : () => {};
		this.#A = (n, r) => {
			if (e[r]) {
				let o = e[r], s = t[r];
				if (!o || !s) return;
				n.ttl = o, n.start = s, n.now = i || a(), n.remainingTTL = o - (n.now - s);
			}
		};
		let i = 0, a = () => {
			let e = this.#s.now();
			if (this.ttlResolution > 0) {
				i = e;
				let t = setTimeout(() => i = 0, this.ttlResolution);
				t.unref && t.unref();
			}
			return e;
		};
		this.getRemainingTTL = (e) => {
			let t = this.#d.get(e);
			return t === void 0 ? 0 : o(t);
		};
		let o = (n) => {
			let r = e[n], o = t[n];
			return !r || !o ? 1 / 0 : r - ((i || a()) - o);
		};
		this.#M = (n) => {
			let r = t[n], o = e[n];
			return !!o && !!r && (i || a()) - r > o;
		};
	}
	#k = () => {};
	#A = () => {};
	#j = () => {};
	#M = () => !1;
	#N() {
		let e = new p(this.#e);
		this.#u = 0, this.#b = e, this.#P = (t) => {
			this.#u -= e[t], e[t] = 0;
		}, this.#I = (e, t, n, r) => {
			if (!d(n)) {
				if (this.#G(t)) return this.backgroundFetchSize;
				if (r) {
					if (typeof r != "function") throw TypeError("sizeCalculation must be a function");
					if (n = r(t, e), !d(n)) throw TypeError("sizeCalculation return invalid (expect positive integer)");
				} else throw TypeError("invalid size value (must be positive integer). When maxSize or maxEntrySize is used, sizeCalculation or size must be set.");
			}
			return n;
		}, this.#F = (t, n, r) => {
			if (e[t] = n, this.#t) {
				let n = this.#t - e[t];
				for (; this.#u > n;) this.#V(!0);
			}
			this.#u += e[t], r && (r.entrySize = n, r.totalCalculatedSize = this.#u);
		};
	}
	#P = (e) => {};
	#F = (e, t, n) => {};
	#I = (e, t, n, r) => {
		if (n || r) throw TypeError("cannot set size without setting maxSize or maxEntrySize on cache");
		return 0;
	};
	*#L({ allowStale: e = this.allowStale, once: t = !0 } = {}) {
		if (this.#c) {
			let n = this.#l, r = [], i;
			for (let a = this.#_; this.#z(a);) {
				let o = !1;
				if (t && (i === void 0 && n !== this.#l && (i = new Set(r)), i === void 0 ? r.push(a) : i.has(a) ? o = !0 : i.add(a)), o || !e && this.#M(a) || (yield a), a === this.#g) break;
				a = this.#h[a];
			}
		}
	}
	*#R({ allowStale: e = this.allowStale, once: t = !0 } = {}) {
		if (this.#c) {
			let n = this.#l, r = [], i;
			for (let a = this.#g; this.#z(a);) {
				let o = !1;
				if (t && (i === void 0 && n !== this.#l && (i = new Set(r)), i === void 0 ? r.push(a) : i.has(a) ? o = !0 : i.add(a)), o || !e && this.#M(a) || (yield a), a === this.#_) break;
				a = this.#m[a];
			}
		}
	}
	#z(e) {
		return e !== void 0 && this.#d.get(this.#f[e]) === e;
	}
	*entries() {
		for (let e of this.#L()) this.#p[e] !== void 0 && this.#f[e] !== void 0 && !this.#G(this.#p[e]) && (yield [this.#f[e], this.#p[e]]);
	}
	*rentries() {
		for (let e of this.#R()) this.#p[e] !== void 0 && this.#f[e] !== void 0 && !this.#G(this.#p[e]) && (yield [this.#f[e], this.#p[e]]);
	}
	*keys() {
		for (let e of this.#L()) {
			let t = this.#f[e];
			t !== void 0 && !this.#G(this.#p[e]) && (yield t);
		}
	}
	*rkeys() {
		for (let e of this.#R()) {
			let t = this.#f[e];
			t !== void 0 && !this.#G(this.#p[e]) && (yield t);
		}
	}
	*values() {
		for (let e of this.#L()) this.#p[e] !== void 0 && !this.#G(this.#p[e]) && (yield this.#p[e]);
	}
	*rvalues() {
		for (let e of this.#R()) this.#p[e] !== void 0 && !this.#G(this.#p[e]) && (yield this.#p[e]);
	}
	[Symbol.iterator]() {
		return this.entries();
	}
	[Symbol.toStringTag] = "LRUCache";
	find(e, t = {}) {
		for (let n of this.#L()) {
			let r = this.#p[n], i = this.#G(r) ? r.__staleWhileFetching : r;
			if (i !== void 0 && e(i, this.#f[n], this)) return this.#Y(this.#f[n], t);
		}
	}
	forEach(e, t = this) {
		for (let n of this.#L()) {
			let r = this.#p[n], i = this.#G(r) ? r.__staleWhileFetching : r;
			i !== void 0 && e.call(t, i, this.#f[n], this);
		}
	}
	rforEach(e, t = this) {
		for (let n of this.#R()) {
			let r = this.#p[n], i = this.#G(r) ? r.__staleWhileFetching : r;
			i !== void 0 && e.call(t, i, this.#f[n], this);
		}
	}
	purgeStale() {
		let e = !1;
		for (let t of this.#R({
			allowStale: !0,
			once: !1
		})) this.#M(t) && (this.#Q(this.#f[t], "expire"), e = !0);
		return e;
	}
	info(e) {
		let t = this.#d.get(e);
		if (t === void 0) return;
		let n = this.#p[t], r = this.#G(n) ? n.__staleWhileFetching : n;
		if (r === void 0) return;
		let i = { value: r };
		if (this.#S && this.#x) {
			let e = this.#S[t], n = this.#x[t];
			e && n && (i.ttl = e - (this.#s.now() - n), i.start = Date.now());
		}
		return this.#b && (i.size = this.#b[t]), i;
	}
	dump() {
		let e = [];
		for (let t of this.#L({ allowStale: !0 })) {
			let n = this.#f[t], r = this.#p[t], i = this.#G(r) ? r.__staleWhileFetching : r;
			if (i === void 0 || n === void 0) continue;
			let a = { value: i };
			if (this.#S && this.#x) {
				a.ttl = this.#S[t];
				let e = this.#s.now() - this.#x[t];
				a.start = Math.floor(Date.now() - e);
			}
			this.#b && (a.size = this.#b[t]), e.unshift([n, a]);
		}
		return e;
	}
	load(e) {
		this.clear();
		for (let [t, n] of e) {
			let e = { ...n };
			if (e.start) {
				let t = Date.now() - e.start;
				e.start = this.#s.now() - t;
			}
			this.#B(t, n.value, e);
		}
	}
	set(e, t, n = {}) {
		let { status: i = r.hasSubscribers ? {} : void 0 } = n;
		i && (i.op = "set", i.key = e, t !== void 0 && (i.value = t), i.cache = this);
		let a = this.#B(e, t, n, void 0, i);
		return i && r.hasSubscribers && r.publish(i), a;
	}
	#B(e, t, n, r, i = n.status) {
		let { ttl: a = this.ttl, start: o, noDisposeOnSet: s = this.noDisposeOnSet, sizeCalculation: c = this.sizeCalculation } = n, l = this.#G(t);
		if (t === void 0) return i && (i.set = "deleted"), this.delete(e), this;
		let { noUpdateTTL: u = this.noUpdateTTL } = n;
		i && !l && (i.value = t);
		let d = this.#I(e, t, n.size || 0, c, i);
		if (this.maxEntrySize && d > this.maxEntrySize) return this.#Q(e, "set"), i && (i.set = "miss", i.maxEntrySizeExceeded = !0), this;
		let f = this.#c === 0 ? void 0 : this.#d.get(e);
		if (f === void 0) f = this.#c === 0 ? this.#_ : this.#v.length === 0 ? this.#c === this.#e ? this.#V(!1) : this.#c : this.#v.pop(), this.#f[f] = e, this.#p[f] = t, this.#d.set(e, f), this.#m[this.#_] = f, this.#h[f] = this.#_, this.#_ = f, this.#c++, this.#F(f, d, i), i && (i.set = "add"), u = !1, this.#D && !l && this.#r?.(t, e, "add");
		else {
			this.#Z(f);
			let n = this.#p[f];
			if (t !== n) {
				if (this.#G(n)) {
					if (n !== r && n.__abortController.abort(/* @__PURE__ */ Error("replaced")), !s) {
						let { __staleWhileFetching: r } = n;
						r !== void 0 && r !== t && (this.#w && this.#n?.(r, e, "set"), this.#E && this.#y?.push([
							r,
							e,
							"set"
						]));
					}
				} else s || (this.#w && this.#n?.(n, e, "set"), this.#E && this.#y?.push([
					n,
					e,
					"set"
				]));
				if (this.#P(f), this.#F(f, d, i), this.#p[f] = t, !l) {
					let r = n && this.#G(n) ? n.__staleWhileFetching : n, a = r === void 0 ? "add" : t === r ? "update" : "replace";
					i && (i.set = a, r !== void 0 && (i.oldValue = r)), this.#D && this.onInsert?.(t, e, a);
				}
			} else l || (this.#P(f), this.#F(f, d, i), i && (i.set = "update"), this.#D && this.onInsert?.(t, e, "update"));
		}
		if (a !== 0 && !this.#S && this.#O(), this.#S && (u || this.#j(f, a, o), i && this.#A(i, f)), this.#E && this.#y) {
			let e = this.#y, t;
			for (; t = e?.shift();) this.#i?.(...t);
		}
		return this;
	}
	pop() {
		try {
			for (; this.#c;) {
				let e = this.#p[this.#g];
				if (this.#V(!0), this.#G(e)) {
					if (e.__staleWhileFetching !== void 0) return e.__staleWhileFetching;
				} else if (e !== void 0) return e;
			}
		} finally {
			if (this.#E && this.#y) {
				let e = this.#y, t;
				for (; t = e?.shift();) this.#i?.(...t);
			}
		}
	}
	#V(e) {
		let t = this.#g;
		this.#l++;
		let n = this.#f[t], r = this.#p[t], i = this.#G(r);
		i && r.__abortController.abort(/* @__PURE__ */ Error("evicted"));
		let a = i ? r.__staleWhileFetching : r;
		return (this.#w || this.#E) && a !== void 0 && (this.#w && this.#n?.(a, n, "evict"), this.#E && this.#y?.push([
			a,
			n,
			"evict"
		])), this.#P(t), this.#C?.[t] && (clearTimeout(this.#C[t]), this.#C[t] = void 0), e && (this.#f[t] = void 0, this.#p[t] = void 0, this.#v.push(t)), this.#c === 1 ? (this.#g = this.#_ = 0, this.#v.length = 0) : this.#g = this.#m[t], this.#d.delete(n), this.#c--, t;
	}
	has(e, t = {}) {
		let { status: n = r.hasSubscribers ? {} : void 0 } = t;
		n && (n.op = "has", n.key = e, n.cache = this);
		let i = this.#H(e, t, n);
		return r.hasSubscribers && r.publish(n), i;
	}
	#H(e, t = {}, n = t.status) {
		let { updateAgeOnHas: r = this.updateAgeOnHas } = t, i = this.#d.get(e);
		if (i !== void 0) {
			let e = this.#p[i];
			if (this.#G(e) && e.__staleWhileFetching === void 0) return !1;
			if (this.#M(i)) n && (n.has = "stale", this.#A(n, i));
			else return r && this.#k(i), n && (n.has = "hit", this.#A(n, i)), !0;
		} else n && (n.has = "miss");
		return !1;
	}
	peek(e, t = {}) {
		let { status: n = o() ? {} : void 0 } = t;
		n && (n.op = "peek", n.key = e, n.cache = this);
		let i = this.#U(e, t, n);
		return r.hasSubscribers && r.publish(n), i;
	}
	#U(e, t, n = t.status) {
		let { allowStale: r = this.allowStale } = t, i = this.#d.get(e);
		if (i === void 0 || !r && this.#M(i)) {
			n && (n.peek = i === void 0 ? "miss" : "stale");
			return;
		}
		let a = this.#p[i], o = this.#G(a) ? a.__staleWhileFetching : a;
		return n && (o === void 0 ? n.peek = "miss" : (n.peek = "hit", n.value = o)), o;
	}
	#W(e, t, n, r) {
		let i = t === void 0 ? void 0 : this.#p[t];
		if (this.#G(i)) return i;
		let a = new AbortController(), { signal: o } = n, s = () => a.abort(o?.reason), c, l = () => {
			o?.removeEventListener("abort", s), c && a.signal.removeEventListener("abort", c);
		};
		o?.aborted ? a.abort(o.reason) : o?.addEventListener("abort", s);
		let u = {
			signal: a.signal,
			options: n,
			context: r
		}, d = (r, i = !1) => {
			l();
			let { aborted: o } = a.signal, s = n.ignoreFetchAbort && r !== void 0, c = n.ignoreFetchAbort || !!(n.allowStaleOnFetchAbort && r !== void 0);
			if (n.status && (o && !i ? (n.status.fetchAborted = !0, n.status.fetchError = a.signal.reason, s && (n.status.fetchAbortIgnored = !0)) : n.status.fetchResolved = !0), o && !s && !i) return p(a.signal.reason, c);
			let d = g, f = this.#p[t];
			return (f === g || f === void 0 && s && i) && (r === void 0 ? d.__staleWhileFetching === void 0 ? this.#Q(e, "fetch") : this.#p[t] = d.__staleWhileFetching : (n.status && (n.status.fetchUpdated = !0), this.#B(e, r, u.options, d))), r;
		}, f = (e) => (l(), n.status && (n.status.fetchRejected = !0, n.status.fetchError = e), p(e, !1)), p = (r, i) => {
			let { aborted: o } = a.signal, s = o && n.allowStaleOnFetchAbort, c = s || n.allowStaleOnFetchRejection, l = c || n.noDeleteOnFetchRejection, u = g;
			if (this.#p[t] === g && (!l || u.__staleWhileFetching === void 0 && !(i && s) ? this.#Q(e, "fetch") : s || (this.#p[t] = u.__staleWhileFetching)), c) return n.status && u.__staleWhileFetching !== void 0 && (n.status.returnedStale = !0), u.__staleWhileFetching;
			if (u.__returned === u) throw r;
		}, m = () => {
			if (this.#p[t] !== g) return;
			let r = g;
			(n.noDeleteOnFetchRejection || n.allowStaleOnFetchRejection) && r.__staleWhileFetching !== void 0 ? this.#p[t] = r.__staleWhileFetching : this.#Q(e, "fetch");
		}, h = (t, r) => {
			let o = this.#a?.(e, i, u);
			c = () => {
				l(), (!n.ignoreFetchAbort || n.allowStaleOnFetchAbort) && (t(void 0), n.allowStaleOnFetchAbort && (t = (e) => d(e, !0), r = m));
			};
			let s = c;
			a.signal.addEventListener("abort", s), a.signal.aborted && s(), o && o instanceof Promise ? o.then((e) => t(e === void 0 ? void 0 : e), (e) => r(e)) : t(o === void 0 ? void 0 : o);
		};
		n.status && (n.status.fetchDispatched = !0);
		let g = new Promise(h).then(d, f), _ = Object.assign(g, {
			__abortController: a,
			__staleWhileFetching: i,
			__returned: void 0
		});
		return t === void 0 ? (this.#B(e, _, {
			...u.options,
			status: void 0
		}), t = this.#d.get(e)) : this.#p[t] = _, _;
	}
	#G(e) {
		if (!this.#T) return !1;
		let t = e;
		return !!t && t instanceof Promise && Object.hasOwn(t, "__staleWhileFetching") && t.__abortController instanceof AbortController;
	}
	fetch(e, t = {}) {
		let n = i.hasSubscribers, { status: r = o() ? {} : void 0 } = t;
		r && t.context && (r.context = t.context);
		let a = this.#K(e, t, r);
		return r && n && (r.trace = !0, i.tracePromise(() => a, r).catch(() => {})), a;
	}
	async #K(e, t = {}, n = t.status) {
		let { allowStale: r = this.allowStale, updateAgeOnGet: i = this.updateAgeOnGet, noDeleteOnStaleGet: a = this.noDeleteOnStaleGet, ttl: o = this.ttl, noDisposeOnSet: s = this.noDisposeOnSet, size: c = 0, sizeCalculation: l = this.sizeCalculation, noUpdateTTL: u = this.noUpdateTTL, noDeleteOnFetchRejection: d = this.noDeleteOnFetchRejection, allowStaleOnFetchRejection: f = this.allowStaleOnFetchRejection, ignoreFetchAbort: p = this.ignoreFetchAbort, allowStaleOnFetchAbort: m = this.allowStaleOnFetchAbort, context: h, forceRefresh: g = !1, signal: _ } = t;
		if (n && (n.op = "fetch", n.key = e, g && (n.forceRefresh = !0), n.cache = this), !this.#T) return n && (n.fetch = "get"), this.#Y(e, {
			allowStale: r,
			updateAgeOnGet: i,
			noDeleteOnStaleGet: a,
			status: n
		});
		let v = {
			allowStale: r,
			updateAgeOnGet: i,
			noDeleteOnStaleGet: a,
			ttl: o,
			noDisposeOnSet: s,
			size: c,
			sizeCalculation: l,
			noUpdateTTL: u,
			noDeleteOnFetchRejection: d,
			allowStaleOnFetchRejection: f,
			allowStaleOnFetchAbort: m,
			ignoreFetchAbort: p,
			status: n,
			signal: _
		}, y = this.#d.get(e);
		if (y === void 0) {
			n && (n.fetch = "miss");
			let t = this.#W(e, y, v, h);
			return t.__returned = t;
		}
		{
			let t = this.#p[y];
			if (this.#G(t)) {
				let e = r && t.__staleWhileFetching !== void 0;
				return n && (n.fetch = "inflight", e && (n.returnedStale = !0)), e ? t.__staleWhileFetching : t.__returned = t;
			}
			let a = this.#M(y);
			if (!g && !a) return n && (n.fetch = "hit"), this.#Z(y), i && this.#k(y), n && this.#A(n, y), t;
			let o = this.#W(e, y, v, h), s = o.__staleWhileFetching !== void 0 && r;
			return n && (n.fetch = a ? "stale" : "refresh", s && a && (n.returnedStale = !0)), s ? o.__staleWhileFetching : o.__returned = o;
		}
	}
	forceFetch(e, t = {}) {
		let n = i.hasSubscribers, { status: r = o() ? {} : void 0 } = t;
		r && t.context && (r.context = t.context);
		let a = this.#q(e, t, r);
		return r && n && (r.trace = !0, i.tracePromise(() => a, r).catch(() => {})), a;
	}
	async #q(e, t = {}, n = t.status) {
		let r = await this.#K(e, t, n);
		if (r === void 0) throw Error("fetch() returned undefined");
		return r;
	}
	memo(e, t = {}) {
		let { status: n = r.hasSubscribers ? {} : void 0 } = t;
		n && (n.op = "memo", n.key = e, t.context && (n.context = t.context), n.cache = this);
		let i = this.#J(e, t, n);
		return n && (n.value = i), r.hasSubscribers && r.publish(n), i;
	}
	#J(e, t = {}, n = t.status) {
		let r = this.#o;
		if (!r) throw Error("no memoMethod provided to constructor");
		let { context: i, status: a = n, forceRefresh: o, ...s } = t;
		a && o && (a.forceRefresh = !0);
		let c = this.#Y(e, s), l = o || c === void 0;
		if (a && (a.memo = l ? "miss" : "hit", l || (a.value = c)), !l) return c;
		let u = r(e, c, {
			options: s,
			context: i
		});
		return a && (a.value = u), this.#B(e, u, s), u;
	}
	get(e, t = {}) {
		let { status: n = r.hasSubscribers ? {} : void 0 } = t;
		n && (n.op = "get", n.key = e, n.cache = this);
		let i = this.#Y(e, t, n);
		return n && (i !== void 0 && (n.value = i), r.hasSubscribers && r.publish(n)), i;
	}
	#Y(e, t = {}, n = t.status) {
		let { allowStale: r = this.allowStale, updateAgeOnGet: i = this.updateAgeOnGet, noDeleteOnStaleGet: a = this.noDeleteOnStaleGet } = t, o = this.#d.get(e);
		if (o === void 0) {
			n && (n.get = "miss");
			return;
		}
		let s = this.#p[o], c = this.#G(s);
		return n && this.#A(n, o), this.#M(o) ? c ? (n && (n.get = "stale-fetching"), r && s.__staleWhileFetching !== void 0 ? (n && (n.returnedStale = !0), s.__staleWhileFetching) : void 0) : (a || this.#Q(e, "expire"), n && (n.get = "stale"), r ? (n && (n.returnedStale = !0), s) : void 0) : (n && (n.get = c ? "fetching" : "hit"), this.#Z(o), i && this.#k(o), c ? s.__staleWhileFetching : s);
	}
	#X(e, t) {
		this.#h[t] = e, this.#m[e] = t;
	}
	#Z(e) {
		e !== this.#_ && (this.#l++, e === this.#g ? this.#g = this.#m[e] : this.#X(this.#h[e], this.#m[e]), this.#X(this.#_, e), this.#_ = e);
	}
	delete(e) {
		return this.#Q(e, "delete");
	}
	#Q(e, t) {
		r.hasSubscribers && r.publish({
			op: "delete",
			delete: t,
			key: e,
			cache: this
		});
		let n = !1;
		if (this.#c !== 0) {
			let r = this.#d.get(e);
			if (r !== void 0) {
				if (this.#C?.[r] && (clearTimeout(this.#C[r]), this.#C[r] = void 0), n = !0, this.#l++, this.#c === 1) this.#$(t);
				else {
					this.#P(r);
					let n = this.#p[r], i = this.#G(n);
					i && n.__abortController.abort(/* @__PURE__ */ Error("deleted"));
					let a = i ? n.__staleWhileFetching : n;
					if (a !== void 0 && (this.#w || this.#E) && (this.#w && this.#n?.(a, e, t), this.#E && this.#y?.push([
						a,
						e,
						t
					])), this.#d.delete(e), this.#f[r] = void 0, this.#p[r] = void 0, r === this.#_) this.#_ = this.#h[r];
					else if (r === this.#g) this.#g = this.#m[r];
					else {
						let e = this.#h[r];
						this.#m[e] = this.#m[r];
						let t = this.#m[r];
						this.#h[t] = this.#h[r];
					}
					this.#c--, this.#v.push(r);
				}
			}
		}
		if (this.#E && this.#y?.length) {
			let e = this.#y, t;
			for (; t = e?.shift();) this.#i?.(...t);
		}
		return n;
	}
	clear() {
		return this.#$("delete");
	}
	#$(e) {
		this.#l++;
		for (let t of this.#R({ allowStale: !0 })) {
			let n = this.#p[t], r = this.#G(n);
			r && n.__abortController.abort(/* @__PURE__ */ Error("deleted"));
			let i = r ? n.__staleWhileFetching : n;
			if (i !== void 0) {
				let n = this.#f[t];
				this.#w && this.#n?.(i, n, e), this.#E && this.#y?.push([
					i,
					n,
					e
				]);
			}
		}
		if (this.#d.clear(), this.#p.fill(void 0), this.#f.fill(void 0), this.#S && this.#x) {
			this.#S.fill(0), this.#x.fill(0);
			for (let e of this.#C ?? []) e !== void 0 && clearTimeout(e);
			this.#C?.fill(void 0);
		}
		if (this.#b && this.#b.fill(0), this.#g = 0, this.#_ = 0, this.#v.length = 0, this.#u = 0, this.#c = 0, this.#E && this.#y) {
			let e = this.#y, t;
			for (; t = e?.shift();) this.#i?.(...t);
		}
	}
}, g = class {
	#e;
	#t;
	#n;
	set fileSize(e) {
		this.#e = e;
	}
	get fileSize() {
		if (this.#e === void 0) throw Error("File size not properly discoverd");
		return this.#e;
	}
	set pageSize(e) {
		this.#t = e;
	}
	get pageSize() {
		if (this.#t === void 0) throw Error("Page size not properly discoverd");
		return this.#t;
	}
	set totalDbPages(e) {
		this.#n = e;
	}
	get totalDbPages() {
		if (this.#n === void 0) throw Error("Total DB pages not properly discoverd");
		return this.#n;
	}
};
function _(e, t = globalThis.location?.origin) {
	if (!e || !e.trim()) throw Error("URL input must not be empty.");
	try {
		return new URL(e);
	} catch {}
	if (!e.startsWith("/")) throw Error(`Invalid URL "${e}": must be an absolute URL or an absolute path starting with "/".`);
	if (t && t !== "null") return new URL(e, t);
	throw Error(`Invalid URL "${e}" and no valid base origin available.`);
}
// src/HttpLayer/FullDbHttp.ts
/*!
* Copyright (c) 2026 T.C YU
* Licensed under the BSD-3-Clause License.
*
* Contains code derived from sql.js-httpvfs:
* Copyright (c) phiresky
* Licensed under Apache-2.0 (see Third-Party-License/Apache-License-2.0).
*
* * Modifications:
* - Convert the XHR requests to fetch API
* - Dynamic discover of DB size and page size
*
* SPDX-License-Identifier: BSD-3-Clause AND Apache-2.0
*/
var v = class e extends g {
	url;
	constructor(e) {
		super(), this.url = e;
	}
	static async create(t) {
		let n = _(t), r = new e(n);
		return await r.checkDB(n), r;
	}
	async checkDB(e) {
		let t = await fetch(e, { method: "HEAD" });
		if (!(t.status >= 200 && t.status < 300 || t.status === 304)) throw Error("Couldn't load " + e + ". Status: " + t.status);
		let n = t.headers.get("content-length"), r = n ? parseInt(n, 10) : 0;
		this.fileSize = r;
	}
	async openDb() {
		let e = this.url, t = await (await fetch(e, { headers: { Range: "bytes=0-99" } })).arrayBuffer(), n = new Uint8Array(t), r = n[16] << 8 | n[17];
		this.pageSize = r;
		let i = n[28] << 24 | n[29] << 16 | n[30] << 8 | n[31];
		return this.fileSize = i * r, this.totalDbPages = i, i === 0 ? console.warn("in-header database size is 0, this db is likely a pre-3.7.0 SQLite DB, consider populating headers with a newer version of SQLite") : r * i !== this.fileSize && console.warn("Page count * page size not matching remote content-length, consider checking DB integrity, using remote content-length as filesize"), n;
	}
	async getPage(e, t = 1) {
		let n = e * this.pageSize, r = n + this.pageSize - 1, i = await (await fetch(this.url, { headers: { Range: `bytes=${n}-${r}` } })).arrayBuffer();
		return new Uint8Array(i, 0, this.pageSize);
	}
}, y = class e extends g {
	#e;
	#t;
	constructor(e, t) {
		/*!
		* Copyright (c) 2026 T.C YU
		* Licensed under the BSD-3-Clause License.
		*
		* Contains code derived from sql.js-httpvfs:
		* Copyright (c) phiresky
		* Licensed under Apache-2.0 (see Third-Party-License/Apache-License-2.0).
		*
		* * Modifications:
		* - Convert the XHR requests to fetch API
		* - Dynamic discover of DB size and page size
		*
		* SPDX-License-Identifier: BSD-3-Clause AND Apache-2.0
		*/
		super(), this.#e = e, this.#t = t;
	}
	static async create(t) {
		let n = _(t.urlPrefix).href, r = new e(t, n), i = new URL(`${n}${"0".repeat(t.suffixLength)}`);
		return await r.checkDB(i), r;
	}
	async checkDB(e) {
		let t = await fetch(e, { method: "HEAD" });
		if (!(t.status >= 200 && t.status < 300 || t.status === 304)) throw Error("Couldn't load " + e + ". Status: " + t.status);
		let n = t.headers.get("content-length"), r = n ? parseInt(n, 10) : 0;
		r !== this.#e.serverChunkSize && (console.warn(`Remote file size is ${r}, not matching provided serverChunkSize: ${this.#e.serverChunkSize}, using discovered value instead`), this.#e.serverChunkSize = r);
	}
	async openDb() {
		let e = new URL(`${this.#t}${"0".repeat(this.#e.suffixLength)}`), t = await (await fetch(e, { headers: { Range: "bytes=0-99" } })).arrayBuffer(), n = new Uint8Array(t), r = n[16] << 8 | n[17];
		this.pageSize = r;
		let i = n[28] << 24 | n[29] << 16 | n[30] << 8 | n[31];
		return this.totalDbPages = i, this.fileSize = i * r, i === 0 ? console.warn("in-header database size is 0, this db is likely a pre-3.7.0 SQLite DB, consider populating headers with a newer version of SQLite") : r * i !== this.fileSize && console.warn("Page count * page size not matching remote content-length, consider checking DB integrity, using remote content-length as filesize"), n;
	}
	computeUrl(e) {
		let t = this.#e.serverChunkSize / this.pageSize, n = Math.floor(e / t), r = String(n).padStart(this.#e.suffixLength, "0");
		return new URL(`${this.#t}${r}`);
	}
	async getPage(e, t = 1) {
		let n = e * this.pageSize % this.#e.serverChunkSize, r = (this.#e.serverChunkSize - n) / this.pageSize, i = Math.min(t, this.totalDbPages - e, r), a = n + i * this.pageSize - 1;
		console.log(n, a);
		let o = await (await fetch(this.computeUrl(e), { headers: { Range: `bytes=${n}-${a}` } })).arrayBuffer();
		return {
			buffer: new Uint8Array(o, 0, this.pageSize * i),
			totalPages: i
		};
	}
}, b = class e {
	#e;
	#t;
	#n;
	constructor(e) {
		let t = {
			max: 500,
			ttl: 3e5,
			allowStale: !1,
			updateAgeOnGet: !0,
			updateAgeOnHas: !1
		};
		this.#e = new h(t), this.#t = new h({
			max: 3,
			ttl: 3e5
		}), this.#n = e;
	}
	static async create(t) {
		let n = await y.create(t);
		return new e(n);
	}
	get fileSize() {
		return this.#n.fileSize;
	}
	get pageSize() {
		return this.#n.pageSize;
	}
	async openDb() {
		await this.#n.openDb();
	}
	async getBlock(e, t) {
		let n = Math.floor(e / this.pageSize), r = e % this.pageSize, i = this.#e.get(n);
		if (i !== void 0) return i.subarray(r, r + t);
		{
			let e = this.#t.get(n);
			console.log(e);
			let i = e === void 0 ? 0 : Math.min(e, 2), a = 2 ** i, { buffer: o, totalPages: s } = await this.#n.getPage(n, a);
			console.log(`This page: ${n}, Next page: ${n + s}`), s === a && this.#t.set(n + s, Math.min(2, i + 1)), console.log(this.#t.get(n + s));
			for (let e = 0; e < s; e++) this.#e.set(n + e, o.subarray(this.pageSize * e, this.pageSize * (e + 1)));
			return o.subarray(r, r + t);
		}
	}
}, x = class e {
	#e;
	#t;
	constructor(e) {
		let t = {
			max: 500,
			ttl: 3e5,
			allowStale: !1,
			updateAgeOnGet: !0,
			updateAgeOnHas: !1
		};
		this.#e = new h(t), this.#t = e;
	}
	static async create(t) {
		let n = t.url, r = await v.create(n);
		return new e(r);
	}
	get fileSize() {
		return this.#t.fileSize;
	}
	get pageSize() {
		return this.#t.pageSize;
	}
	async openDb() {
		await this.#t.openDb();
	}
	async getBlock(e, t) {
		let n = Math.floor(e / this.pageSize), r = e % this.pageSize, i = this.#e.get(n);
		if (i !== void 0) return i.subarray(r, r + t);
		{
			let i = await this.#t.getPage(n);
			return this.#e.set(n, i), t === this.pageSize ? i : i.subarray(e, r + t);
		}
	}
}, S = class n extends e {
	mapIdToFile = /* @__PURE__ */ new Map();
	static async create(e, t, r) {
		/*!
		* Copyright (c) 2026 T.C YU
		* Licensed under the BSD-3-Clause License.
		*
		* Modified from example VFS code from wa-sqlite:
		* Copyright (c) 2024 Roy T. Hashimoto
		* Licensed under the MIT License.
		*
		* SPDX-License-Identifier: BSD-3-Clause AND MIT
		*/
		let i = r.serverMode === "full" ? await x.create(r) : await b.create(r), a = new n(e, t, i);
		return await a.isReady(), a;
	}
	#e;
	constructor(e, t, n) {
		super(e, t), this.#e = n;
	}
	async close() {
		for (let e of this.mapIdToFile.keys()) this.jClose(e);
	}
	async jOpen(e, n, r, i) {
		try {
			await this.#e.openDb();
		} catch {
			return t.SQLITE_CANTOPEN;
		}
		return i.setInt32(0, r | t.SQLITE_OPEN_READONLY, !0), t.SQLITE_OK;
	}
	async jClose(e) {
		return t.SQLITE_OK;
	}
	async jRead(e, n, r) {
		if (r >= this.#e.fileSize) return t.SQLITE_IOERR_SHORT_READ;
		try {
			let e = await this.#e.getBlock(r, n.byteLength);
			n.set(e);
		} catch (e) {
			return console.error("Network error during xRead:", e), t.SQLITE_IOERR_READ;
		}
		return t.SQLITE_OK;
	}
	async jFileSize(e, n) {
		let r = this.#e.fileSize;
		return n.setBigInt64(0, BigInt(r), !0), t.SQLITE_OK;
	}
	async jAccess(e, n, r) {
		return (e.endsWith("-journal") || e.endsWith("-wal") || n === t.SQLITE_ACCESS_READWRITE) && r.setInt32(0, 0, !0), t.SQLITE_OK;
	}
};
export { g as BaseHttpLayer, y as ChunkDbHttpLayer, v as FullDbHttpLayer, S as HttpRangeVFS };
