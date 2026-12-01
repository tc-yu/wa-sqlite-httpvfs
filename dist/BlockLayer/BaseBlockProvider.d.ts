export interface BlockProvider {
    openDb(): Promise<void>;
    getBlock(index: number, byteLength: number): Promise<Uint8Array>;
}
