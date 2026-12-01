import { LRUCache as e } from "lru-cache";
import { FullDbHttpLayer as t } from "../HttpLayer/FullDbHttp.js";
// src/BlockLayer/SimpleBlockProvider.ts
var n = class n {
	#e;
	#t;
	constructor(t) {
		let n = {
			max: 500,
			ttl: 3e5,
			allowStale: !1,
			updateAgeOnGet: !0,
			updateAgeOnHas: !1
		};
		this.#e = new e(n), this.#t = t;
	}
	static async create(e) {
		let r = e.url, i = await t.create(r);
		return new n(i);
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
};
export { n as SimpleBlockProvider };
