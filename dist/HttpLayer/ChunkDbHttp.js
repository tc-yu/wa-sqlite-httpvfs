import { BaseHttpLayer as e, normalizeUrl as t } from "./BaseHttp.js";
// src/HttpLayer/ChunkDbHttp.ts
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
var n = class n extends e {
	#e;
	#t;
	constructor(e, t) {
		super(), this.#e = e, this.#t = t;
	}
	static async create(e) {
		let r = t(e.urlPrefix).href, i = new n(e, r), a = new URL(`${r}${"0".repeat(e.suffixLength)}`);
		return await i.checkDB(a), i;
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
};
export { n as ChunkDbHttpLayer };
