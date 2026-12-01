import { BaseHttpLayer as e, normalizeUrl as t } from "./BaseHttp.js";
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
var n = class n extends e {
	url;
	constructor(e) {
		super(), this.url = e;
	}
	static async create(e) {
		let r = t(e), i = new n(r);
		return await i.checkDB(r), i;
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
};
export { n as FullDbHttpLayer };
