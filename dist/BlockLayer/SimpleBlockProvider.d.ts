import type { FullDbConfig } from "../HttpRangeVFS.ts";
import { FullDbHttpLayer } from "../HttpLayer";
import type { BlockProvider } from "./BaseBlockProvider.ts";
export declare class SimpleBlockProvider implements BlockProvider {
    #private;
    constructor(httpLayer: FullDbHttpLayer);
    static create(dbConfig: FullDbConfig): Promise<SimpleBlockProvider>;
    get fileSize(): number;
    get pageSize(): number;
    openDb(): Promise<void>;
    getBlock(iOffset: number, byteLength: number): Promise<Uint8Array>;
}
