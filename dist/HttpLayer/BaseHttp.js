// src/HttpLayer/BaseHttp.ts
var e = class {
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
function t(e, t = globalThis.location?.origin) {
	if (!e || !e.trim()) throw Error("URL input must not be empty.");
	try {
		return new URL(e);
	} catch {}
	if (!e.startsWith("/")) throw Error(`Invalid URL "${e}": must be an absolute URL or an absolute path starting with "/".`);
	if (t && t !== "null") return new URL(e, t);
	throw Error(`Invalid URL "${e}" and no valid base origin available.`);
}
export { e as BaseHttpLayer, t as normalizeUrl };
