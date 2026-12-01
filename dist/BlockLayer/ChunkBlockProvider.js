import { LRUCache as e } from "lru-cache";
import { ChunkDbHttpLayer as t } from "../HttpLayer/ChunkDbHttp.js";
// src/BlockLayer/ChunkBlockProvider.ts
var n = class n {
	#e;
	#t;
	#n;
	constructor(t) {
		let n = {
			max: 500,
			ttl: 3e5,
			allowStale: !1,
			updateAgeOnGet: !0,
			updateAgeOnHas: !1
		};
		this.#e = new e(n), this.#t = new e({
			max: 3,
			ttl: 3e5
		}), this.#n = t;
	}
	static async create(e) {
		let r = await t.create(e);
		return new n(r);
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
};
export { n as SimpleChunkBlockProvider };
