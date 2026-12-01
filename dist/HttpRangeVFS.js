import { FacadeVFS as e } from "wa-sqlite/src/FacadeVFS.js";
import * as t from "wa-sqlite";
import { SimpleBlockProvider as n } from "./BlockLayer/SimpleBlockProvider.js";
import { SimpleChunkBlockProvider as r } from "./BlockLayer/ChunkBlockProvider.js";
// src/HttpRangeVFS.ts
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
var i = class i extends e {
	mapIdToFile = /* @__PURE__ */ new Map();
	static async create(e, t, a) {
		let o = a.serverMode === "full" ? await n.create(a) : await r.create(a), s = new i(e, t, o);
		return await s.isReady(), s;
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
export { i as HttpRangeVFS };
