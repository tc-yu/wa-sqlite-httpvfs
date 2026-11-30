import type { ChunkedDbConfig } from "../HttpRangeVFS.ts";
import type { BlockProvider } from "./BaseBlockProvider.ts";
import { ChunkDbHttpLayer } from "../HttpLayer";
export declare class SimpleChunkBlockProvider implements BlockProvider {
    #private;
    constructor(httpLayer: ChunkDbHttpLayer);
    static create(dbConfig: ChunkedDbConfig): Promise<SimpleChunkBlockProvider>;
    get fileSize(): number;
    get pageSize(): number;
    openDb(): Promise<void>;
    getBlock(iOffset: number, byteLength: number): Promise<Uint8Array>;
}
